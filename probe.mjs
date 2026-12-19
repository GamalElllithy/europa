import { chromium } from 'playwright';
const URL = 'https://gamalelllithy.github.io/europa/';
const browser = await chromium.launch();
const report = {};
async function probe(w, h, tag) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message.slice(0, 100)));
  await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3500);
  const base = await page.evaluate(() => {
    const s = document.querySelector('#hidden');
    if (!s) return { found: false };
    const tr = s.querySelector('.hz-track');
    const par = s.parentElement;
    const nxt = s.nextElementSibling;
    const r = s.getBoundingClientRect();
    return {
      found: true,
      top: Math.round(r.top + scrollY), h: Math.round(r.height),
      trackScrollWidth: tr.scrollWidth, innerW: innerWidth,
      parentClass: par.className, parentH: Math.round(par.getBoundingClientRect().height),
      nextTop: nxt ? Math.round(nxt.getBoundingClientRect().top + scrollY) : null,
      nextTag: nxt ? nxt.tagName + '#' + (nxt.id || '') : null,
      sectionPos: getComputedStyle(s).position,
      docH: document.documentElement.scrollHeight,
    };
  });
  const D = Math.max(0, base.trackScrollWidth - w + 40);
  const samples = [];
  for (const f of [-0.15, 0, 0.2, 0.5, 0.8, 1, 1.15]) {
    const y = Math.round(base.top + f * D);
    await page.evaluate(yy => window.scrollTo({ top: yy, behavior: 'instant' }), y);
    await page.waitForTimeout(700);
    const s = await page.evaluate(() => {
      const sec = document.querySelector('#hidden');
      const tr = sec.querySelector('.hz-track');
      const m = getComputedStyle(tr).transform;
      let tx = 0;
      if (m && m !== 'none') { const p = m.match(/matrix\(([^)]+)\)/); if (p) tx = Math.round(parseFloat(p[1].split(',')[4])); }
      const r = sec.getBoundingClientRect();
      const trr = tr.getBoundingClientRect();
      return { sy: Math.round(scrollY), secTop: Math.round(r.top), secPos: getComputedStyle(sec).position, tx, trackRight: Math.round(trr.right), trackLeft: Math.round(trr.left) };
    });
    samples.push({ f, want: y, ...s });
    if (f === 0 || f === 0.5 || f === 1 || f === 1.15) await page.screenshot({ path: `/downloads/europa/probe-${tag}-${String(f).replace('.', '_')}.png` });
  }
  // wheel-driven test at the pin start
  await page.evaluate(yy => window.scrollTo({ top: yy, behavior: 'instant' }), base.top - 400);
  await page.waitForTimeout(600);
  const wheel = [];
  for (let i = 0; i < 14; i++) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(260);
    wheel.push(await page.evaluate(() => {
      const tr = document.querySelector('#hidden .hz-track');
      const m = getComputedStyle(tr).transform; let tx = 0;
      if (m && m !== 'none') { const p = m.match(/matrix\(([^)]+)\)/); if (p) tx = Math.round(parseFloat(p[1].split(',')[4])); }
      return [Math.round(scrollY), tx];
    }));
  }
  report[tag] = { base, D, samples, wheel, errs };
  await ctx.close();
}
await probe(1440, 900, 'desk');
await probe(390, 844, 'mob');
await browser.close();
console.log(JSON.stringify(report).slice(0, 4000));
