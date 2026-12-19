import { chromium } from 'playwright';
const b = await chromium.launch();
const out = {};
for (const [tag, vp, rm] of [['desk', { width: 1440, height: 900 }, 'no-preference'], ['mob', { width: 390, height: 844 }, 'no-preference'], ['desk-rm', { width: 1440, height: 900 }, 'reduce'], ['mob-rm', { width: 390, height: 844 }, 'reduce']]) {
  const ctx = await b.newContext({ viewport: vp, reducedMotion: rm, isMobile: tag.startsWith('mob'), hasTouch: tag.startsWith('mob') });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 30000 });
  await p.waitForTimeout(2500);
  const base = await p.evaluate(() => {
    const s = document.querySelector('#hidden'); const tr = s.querySelector('.hz-track');
    const item = s.querySelector('.hz-item'); const r = s.getBoundingClientRect(); const ir = item.getBoundingClientRect();
    const before = tr.scrollLeft; tr.scrollLeft = 700; const after = tr.scrollLeft; tr.scrollLeft = 0;
    return { secH: Math.round(r.height), vh: innerHeight, itemH: Math.round(ir.height), itemBottomRel: Math.round(ir.bottom - r.top), scrollable: after > before, scrollWidth: tr.scrollWidth, pinned: s.parentElement.classList.contains('pin-spacer') };
  });
  // scroll to pin and check item fits
  await p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), await p.evaluate(() => Math.round(document.querySelector('#hidden').getBoundingClientRect().top + scrollY)));
  await p.waitForTimeout(900);
  const atPin = await p.evaluate(() => {
    const s = document.querySelector('#hidden'); const item = s.querySelector('.hz-item'); const ir = item.getBoundingClientRect();
    const tr = s.querySelector('.hz-track');
    return { secTop: Math.round(s.getBoundingClientRect().top), itemTop: Math.round(ir.top), itemBottom: Math.round(ir.bottom), vh: innerHeight, trackPadBottom: Math.round(innerHeight - tr.getBoundingClientRect().bottom) };
  });
  out[tag] = { base, atPin };
  await p.screenshot({ path: `/downloads/europa/fix-${tag}.png` });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
