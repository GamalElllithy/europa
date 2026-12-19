import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public/photos');
fs.mkdirSync(OUT, { recursive: true });
const MANIFEST = 'src/data/photos.json';

const UA = 'EuropaCulturalProject/1.0 (portfolio build; nodejs)';

const SUBJECTS = JSON.parse(fs.readFileSync('scripts/subjects.json', 'utf8'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA, Accept: 'application/json' } });
    if (r.status === 429) {
      await sleep(2500 * (i + 1));
      continue;
    }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }
  throw new Error('rate limited');
}

function chunk(a, n) {
  const out = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
}

// ---- 1. resolve lead images, batched by 45 titles ----
const titleToSlug = new Map();
for (const [slug, titles] of SUBJECTS) titles.forEach((t) => titleToSlug.set(t, slug));

const resolved = {}; // slug -> {title, url, file}
const allTitles = [...titleToSlug.keys()];

async function resolveBatch(titles) {
  for (const group of chunk(titles, 45)) {
    const u =
      'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name|thumbnail&pithumbsize=2000&titles=' +
      encodeURIComponent(group.join('|'));
    let j;
    try {
      j = await getJSON(u);
    } catch (e) {
      console.log('batch fail', e.message);
      await sleep(3000);
      continue;
    }
    const pages = j.query && j.query.pages ? Object.values(j.query.pages) : [];
    const norm = (j.query && j.query.normalized) || [];
    const redir = (j.query && j.query.redirects) || [];
    for (const p of pages) {
      if (!p.thumbnail || !p.thumbnail.source) continue;
      // map back to a slug: match by title, or by normalized/redirect chain
      let t = p.title;
      const back = redir.find((r) => r.to === t);
      const back2 = norm.find((r) => r.to === (back ? back.from : t));
      const candidates = [t, back && back.from, back2 && back2.from].filter(Boolean);
      let slug = null;
      for (const c of candidates) if (titleToSlug.has(c)) slug = titleToSlug.get(c);
      if (!slug) {
        // fallback: case-insensitive compare
        for (const c of candidates) {
          for (const [k, v] of titleToSlug) if (k.toLowerCase() === c.toLowerCase()) slug = v;
        }
      }
      if (slug && !resolved[slug]) resolved[slug] = { title: p.title, url: p.thumbnail.source, file: p.pageimage };
    }
    await sleep(1200);
  }
}

await resolveBatch(allTitles);
console.log('resolved', Object.keys(resolved).length, 'of', SUBJECTS.length);

// ---- 2. license metadata, batched ----
const files = [...new Set(Object.values(resolved).map((r) => r.file).filter(Boolean))];
const meta = {};
for (const group of chunk(files, 45)) {
  const u =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&titles=' +
    encodeURIComponent(group.map((f) => 'File:' + f).join('|'));
  let j;
  try {
    j = await getJSON(u);
  } catch (e) {
    console.log('meta fail', e.message);
    await sleep(3000);
    continue;
  }
  const pages = j.query && j.query.pages ? Object.values(j.query.pages) : [];
  for (const p of pages) {
    const ii = p.imageinfo && p.imageinfo[0];
    if (!ii) continue;
    const m = ii.extmetadata || {};
    const clean = (s) => (s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    meta[p.title.replace(/^File:/, '')] = {
      license: clean(m.LicenseShortName && m.LicenseShortName.value),
      licenseUrl: clean(m.LicenseUrl && m.LicenseUrl.value),
      artist: clean(m.Artist && m.Artist.value),
      credit: clean(m.Credit && m.Credit.value),
      page: ii.descriptionurl,
    };
  }
  await sleep(1200);
}

// ---- 3. download ----
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
let n = 0;
for (const [slug, info] of Object.entries(resolved)) {
  const dest = path.join(OUT, slug + '.jpg');
  if (fs.existsSync(dest) && fs.statSync(dest).size > 40000 && manifest[slug]) continue;
  let buf = null;
  for (let a = 0; a < 5 && !buf; a++) {
    try {
      const r = await fetch(info.url, { headers: { 'User-Agent': UA } });
      if (r.status === 429) { await sleep(4000 * (a + 1)); continue; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      buf = Buffer.from(await r.arrayBuffer());
    } catch (e) { await sleep(3000); }
  }
  if (!buf) { console.log('DL-FAIL', slug, '429 exhausted'); await sleep(1000); continue; }
  try {
    fs.writeFileSync(dest, buf);
    manifest[slug] = { article: info.title, file: info.file, bytes: buf.length, ...(meta[info.file] || {}) };
    n++;
    console.log('ok', slug, Math.round(buf.length / 1024) + 'kB', (meta[info.file] || {}).license);
  } catch (e) {
    console.log('DL-FAIL', slug, e.message);
  }
  await sleep(1100);
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
const missing = SUBJECTS.filter(([s]) => !manifest[s]).map(([s]) => s);
console.log('\ndownloaded', n, '| total in manifest', Object.keys(manifest).length, '| missing:', missing.join(',') || 'none');
