import { chromium } from 'playwright';
const b = await chromium.launch();
const out = {};
for (const [tag, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: tag === 'mob', hasTouch: tag === 'mob' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 80)));
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 30000 });
  await p.waitForTimeout(2500);
  const top = await p.evaluate(() => Math.round(document.querySelector('#hidden').getBoundingClientRect().top + scrollY));
  await p.evaluate(y => window.scrollTo({ top: y + 600, behavior: 'instant' }), top);
  await p.waitForTimeout(1000);
  out[tag] = await p.evaluate(() => {
    const s = document.querySelector('#hidden'); const tr = s.querySelector('.hz-track'); const it = s.querySelector('.hz-item');
    const m = getComputedStyle(tr).transform; let tx = 0; if (m !== 'none') { const q = m.match(/matrix\(([^)]+)\)/); if (q) tx = Math.round(parseFloat(q[1].split(',')[4])); }
    return { secTop: Math.round(s.getBoundingClientRect().top), secH: Math.round(s.getBoundingClientRect().height), vh: innerHeight, itemBottom: Math.round(it.getBoundingClientRect().bottom), tx, pinned: getComputedStyle(s).position, scrollable: (() => { const a = tr.scrollLeft; tr.scrollLeft = 500; const c = tr.scrollLeft; tr.scrollLeft = 0; return c > a; })() };
  });
  out[tag].errs = errs;
  await p.screenshot({ path: `/downloads/europa/fix2-${tag}.png` });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
