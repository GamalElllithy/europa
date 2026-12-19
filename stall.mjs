import { chromium } from 'playwright';
const URL = 'https://gamalelllithy.github.io/europa/';
const b = await chromium.launch();
const out = {};
for (const [tag, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
  for (const lang of ['en', 'ar']) {
    const ctx = await b.newContext({ viewport: vp, isMobile: tag === 'mob', hasTouch: tag === 'mob' });
    const p = await ctx.newPage();
    await p.goto(URL, { waitUntil: 'load', timeout: 60000 });
    await p.waitForTimeout(2500);
    if (lang === 'ar') { await p.locator('header button').filter({ hasText: /EN \| AR/ }).first().click(); await p.waitForTimeout(1500); }
    await p.mouse.move(vp.width / 2, vp.height / 2);
    const trail = [];
    let stalls = [];
    let prev = 0, same = 0;
    for (let i = 0; i < 55; i++) {
      await p.mouse.wheel(0, 350);
      await p.waitForTimeout(130);
      const s = await p.evaluate(() => ({ y: Math.round(scrollY), doc: document.documentElement.scrollHeight, at: (() => { const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return el ? el.tagName + '.' + (el.className || '').toString().slice(0, 40) : 'none'; })(), overlay: !!document.querySelector('.modal, .lb') }));
      if (Math.abs(s.y - prev) < 4) { same++; if (same === 3) stalls.push({ i, y: s.y, at: s.at, overlay: s.overlay }); }
      else { same = 0; }
      if (i % 8 === 0) trail.push([i, s.y, s.doc, s.at, s.overlay]);
      prev = s.y;
    }
    const fin = await p.evaluate(() => ({ y: Math.round(scrollY), doc: document.documentElement.scrollHeight, vh: innerHeight }));
    out[`${tag}-${lang}`] = { trail, stalls: stalls.slice(0, 4), fin, reachedEnd: fin.y + fin.vh >= fin.doc - 4 };
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out));
