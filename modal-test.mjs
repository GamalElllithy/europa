import { chromium } from 'playwright';
const b = await chromium.launch();
const out = {};
for (const [tag, vp, lang] of [['desk-en', { width: 1440, height: 900 }, 'en'], ['mob-ar', { width: 390, height: 844 }, 'ar']]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: tag.startsWith('mob'), hasTouch: tag.startsWith('mob') });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 90)));
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 30000 });
  await p.waitForTimeout(2200);
  if (lang === 'ar') { await p.locator('header button').filter({ hasText: /EN \| AR/ }).first().click(); await p.waitForTimeout(1500); }
  // scroll to stories
  await p.evaluate(() => document.querySelector('#stories')?.scrollIntoView({ block: 'start' }));
  await p.waitForTimeout(1200);
  const before = await p.evaluate(() => Math.round(scrollY));
  // open a story card
  await p.locator('.story').nth(2).click();
  await p.waitForTimeout(900);
  const opened = await p.evaluate(() => ({ modal: !!document.querySelector('.modal'), bodyOverflow: document.body.style.overflow, y: Math.round(scrollY) }));
  await p.mouse.move(vp.width / 2, vp.height / 2);
  for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 400); await p.waitForTimeout(160); }
  const locked = await p.evaluate(() => Math.round(scrollY));
  const base2 = opened.y;
  await p.keyboard.press('Escape');
  await p.waitForTimeout(700);
  const closed = await p.evaluate(() => ({ modal: !!document.querySelector('.modal'), bodyOverflow: document.body.style.overflow }));
  for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 400); await p.waitForTimeout(160); }
  const after = await p.evaluate(() => Math.round(scrollY));
  // keep scrolling to the end
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 700); await p.waitForTimeout(90); }
  const end = await p.evaluate(() => ({ y: Math.round(scrollY), doc: document.documentElement.scrollHeight, vh: innerHeight }));
  out[tag] = { before, opened, locked, movedWhileModal: locked - base2, closed, after, resumed: after - locked, end, reachedEnd: end.y + end.vh >= end.doc - 6, errs };
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
