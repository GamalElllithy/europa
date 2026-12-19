import { chromium } from 'playwright';
const b = await chromium.launch();
const out = {};
for (const [tag, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
  for (const lang of ['en', 'ar']) {
    const ctx = await b.newContext({ viewport: vp, isMobile: tag === 'mob', hasTouch: tag === 'mob' });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 80)));
    await p.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 30000 });
    await p.waitForTimeout(2500);
    if (lang === 'ar') {
      await p.locator('header button').filter({ hasText: /EN \| AR/ }).first().click();
      await p.waitForTimeout(1600);
    }
    const st = await p.evaluate(() => {
      const s = document.querySelector('#hidden'); const tr = s.querySelector('.hz-track');
      return { top: Math.round(s.getBoundingClientRect().top + scrollY), D: Math.max(0, tr.scrollWidth - innerWidth + 40), dir: document.documentElement.dir };
    });
    const shots = {};
    for (const f of [0, 0.5, 1]) {
      await p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(st.top + f * st.D));
      await p.waitForTimeout(900);
      shots[f] = await p.evaluate(() => {
        const s = document.querySelector('#hidden'); const tr = s.querySelector('.hz-track');
        const m = getComputedStyle(tr).transform; let tx = 0; if (m !== 'none') { const q = m.match(/matrix\(([^)]+)\)/); if (q) tx = Math.round(parseFloat(q[1].split(',')[4])); }
        const items = [...s.querySelectorAll('.hz-item')].map(i => { const r = i.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; });
        const counter = s.querySelector('.hz-num')?.textContent;
        return { tx, first: items[0], last: items[items.length - 1], counter, vw: innerWidth };
      });
      if (f === 0.5 || f === 1) await p.screenshot({ path: `/downloads/europa/rtl-${tag}-${lang}-${f}.png` });
    }
    out[`${tag}-${lang}`] = { st, shots, errs };
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out, null, 0));
