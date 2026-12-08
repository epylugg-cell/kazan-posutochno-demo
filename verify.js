const { chromium } = require('/home/agent/agent/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/home/agent/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome', headless: true, args: ['--no-sandbox'] });
  const errors = [];
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, locale: 'ru-RU' });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.goto('file://' + __dirname + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(1200);

  const title = await page.title();
  const h1 = await page.locator('.hero h1').innerText();
  const cards = await page.locator('.card').count();
  const imgs = await page.locator('.card-media img').count();
  const imgsLoaded = await page.evaluate(() => Array.from(document.querySelectorAll('.card-media img')).filter(i => i.naturalWidth > 0).length);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const countText = await page.locator('#count').innerText();

  // interact: click "Студия" chip
  await page.locator('.chip[data-rooms="0"]').click();
  await page.waitForTimeout(200);
  const countAfter = await page.locator('#count').innerText();

  // mobile overflow
  const mctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, locale: 'ru-RU' });
  const mp = await mctx.newPage();
  await mp.goto('file://' + __dirname + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await mp.waitForTimeout(800);
  const mOverflow = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

  console.log(JSON.stringify({ title, h1, cards, imgs, imgsLoaded, overflow, mOverflow, countText, countAfter, errors }, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
