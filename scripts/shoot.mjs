import { chromium } from 'playwright';
import fs from 'node:fs';

const OUT = '/downloads/europa';
const URL = process.env.URL || 'http://localhost:4173/';
const errors = [];

const run = async () => {
  const browser = await chromium.launch();
  const shot = async (name, opts, fn) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(name + ': ' + m.text()); });
    page.on('pageerror', (e) => errors.push(name + ' PAGEERROR: ' + e.message));
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3600);
    if (fn) await fn(page);
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
    await ctx.close();
  };

  const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
  const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

  await shot('01-hero-desktop-light', desktop);
  await shot('02-hero-desktop-dark', desktop, async (p) => {
    await p.click('button[aria-label="Switch colour mode"]');
    await p.waitForTimeout(1200);
  });
  await shot('03-hero-mobile-light', mobile);
  await shot('04-hero-mobile-ar', mobile, async (p) => {
    await p.click('button[aria-label="Switch language"]');
    await p.waitForTimeout(1400);
  });
  await shot('05-discover-desktop', desktop, async (p) => {
    await p.evaluate(() => document.getElementById('discover')?.scrollIntoView());
    await p.waitForTimeout(2200);
  });
  await shot('06-landmarks-desktop', desktop, async (p) => {
    await p.evaluate(() => document.getElementById('landmarks')?.scrollIntoView());
    await p.waitForTimeout(2400);
  });

  await browser.close();
  fs.writeFileSync('/tmp/shots-errors.txt', errors.join('\n') || 'no console errors');
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
};
run().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
