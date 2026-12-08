const { chromium } = require('/home/agent/agent/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/home/agent/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome', headless: true, args: ['--no-sandbox'] });
  const url = 'file://' + __dirname + '/index.html';
  // desktop full-page
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, locale: 'ru-RU' });
  let page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'local-desktop.png', fullPage: true });
  await ctx.close();
  // mobile full-page
  ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, locale: 'ru-RU' });
  page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'local-mobile.png', fullPage: true });
  await ctx.close();
  // top preview (desktop hero) for telegram
  ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ru-RU' });
  page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'preview-top.png' });
  await ctx.close();
  await browser.close();
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
