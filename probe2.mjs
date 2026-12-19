import { chromium } from 'playwright';
const URL = 'https://gamalelllithy.github.io/europa/';
const b = await chromium.launch();
const out = {};
for (const [tag, vp, rm] of [['desk-reduce', { width: 1440, height: 900 }, 'reduce'], ['mob-reduce', { width: 390, height: 844 }, 'reduce'], ['mob-normal', { width: 390, height: 844 }, 'no-preference']]) {
  const ctx = await b.newContext({ viewport: vp, reducedMotion: rm, hasTouch: true, isMobile: tag.startsWith('mob') });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(2500);
  out[tag] = await p.evaluate(() => {
    const s = document.querySelector('#hidden');
    const tr = s.querySelector('.hz-track');
    const cs = getComputedStyle(tr);
    const before = tr.scrollLeft;
    tr.scrollLeft = 600;
    const after = tr.scrollLeft;
    return {
      pinned: s.parentElement.classList.contains('pin-spacer'),
      overflowX: cs.overflowX, scrollWidth: tr.scrollWidth, clientWidth: tr.clientWidth,
      canScroll: after > before, scrollLeft: after,
      secH: Math.round(s.getBoundingClientRect().height), vh: innerHeight,
    };
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
