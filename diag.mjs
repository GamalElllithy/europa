import { chromium } from 'playwright';
const URL = 'https://gamalelllithy.github.io/europa/';
const b = await chromium.launch();
const out = {};
for (const [tag, vp, mob, lang, theme] of [
  ['390-ar-light', { width: 390, height: 844 }, true, 'ar', 'light'],
  ['360x640-ar', { width: 360, height: 640 }, true, 'ar', 'light'],
  ['390-en-dark', { width: 390, height: 844 }, true, 'en', 'dark'],
  ['1440-en-light', { width: 1440, height: 900 }, false, 'en', 'light'],
]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(2200);
  if (lang === 'ar') { await p.locator('header button').filter({ hasText: /EN \| AR/ }).first().click(); await p.waitForTimeout(1400); }
  if (theme === 'dark') { await p.locator('header button.icon-btn').first().click().catch(() => {}); await p.waitForTimeout(800); }
  await p.evaluate(() => window.scrollTo({ top: document.querySelector('#hidden').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await p.waitForTimeout(900);
  out[tag] = await p.evaluate(() => {
    const s = document.querySelector('#hidden');
    const tr = s.querySelector('.hz-track');
    const head = s.querySelector('.wrap');
    const items = [...s.querySelectorAll('.hz-item')];
    const ir = items.map(i => { const r = i.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(r.width), Math.round(r.height)]; });
    const trr = tr.getBoundingClientRect();
    return {
      items: items.length,
      secH: Math.round(s.getBoundingClientRect().height),
      headBottom: Math.round(head.getBoundingClientRect().bottom),
      trackTop: Math.round(trr.top), trackH: Math.round(trr.height),
      trackOverflowY: getComputedStyle(tr).overflowY,
      firstItem: ir[0], allZero: ir.every(r => r[3] === 0),
      vh: innerHeight, docH: document.documentElement.scrollHeight,
      imgsLoaded: items.filter(i => i.querySelector('img')?.naturalWidth > 0).length,
    };
  });
  await p.screenshot({ path: `/downloads/europa/diag-${tag}.png` });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
