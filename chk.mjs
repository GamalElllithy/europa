import { chromium } from 'playwright';
const b = await chromium.launch();
const out = {};
const cases = [
  ['1440x900-en', { width: 1440, height: 900 }, false, 'en', false],
  ['1440x900-ar', { width: 1440, height: 900 }, false, 'ar', false],
  ['1280x720-en-bigfont', { width: 1280, height: 720 }, false, 'en', true],
  ['1536x730-ar', { width: 1536, height: 730 }, false, 'ar', false],
  ['390x844-ar', { width: 390, height: 844 }, true, 'ar', false],
];
for (const [tag, vp, mob, lang, big] of cases) {
  const ctx = await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 30000 });
  await p.waitForTimeout(2000);
  if (big) await p.evaluate(() => { document.documentElement.style.fontSize = '20px'; });
  if (lang === 'ar') { await p.locator('header button').filter({ hasText: /EN \| AR/ }).first().click(); await p.waitForTimeout(1300); }
  await p.evaluate(() => window.scrollTo({ top: document.querySelector('#hidden').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await p.waitForTimeout(800);
  out[tag] = await p.evaluate(() => {
    const s = document.querySelector('#hidden'); const tr = s.querySelector('.hz-track');
    const items = [...s.querySelectorAll('.hz-item')];
    const r = items.map(i => i.getBoundingClientRect());
    return { n: items.length, trackH: Math.round(tr.getBoundingClientRect().height), secH: Math.round(s.getBoundingClientRect().height), vh: innerHeight,
      firstH: Math.round(r[0].height), firstTop: Math.round(r[0].top), firstBottom: Math.round(r[0].bottom), allVisibleHeight: r.every(x => x.height > 60),
      inViewport: r[0].top < innerHeight && r[0].bottom > 0, counter: s.querySelector('.hz-num')?.textContent };
  });
  await p.screenshot({ path: `/downloads/europa/chk-${tag}.png` });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
