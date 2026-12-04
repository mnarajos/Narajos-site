import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 768, 1280]) {
    for (const id of ['mono', 'diagram', 'codominance', 'sex-linkage', 'dihybrid', 'epistasis']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/inheritance-carrier/#${id}`, { waitUntil: 'domcontentloaded' });
      const disclosure = page.getByText('View a related visual', { exact: true });
      await disclosure.focus();
      await page.keyboard.press('Enter');
      const svg = page.locator('.scenario figure svg').first();
      assert.ok(await svg.isVisible());
      if (id === 'epistasis') assert.ok(await page.getByText('The visual shows a separate two-enzyme pathway. Its enzymes A and B are not the E and B alleles in this question.').isVisible());
      if (id === 'dihybrid') assert.ok(await page.getByText('The visual shows an AaBb parent as a separate example; use the parents given in this question.').isVisible());
      assert.ok((await svg.boundingBox()).width >= (width === 320 ? 235 : 299));
      assert.ok(await svg.getAttribute('aria-label'));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await disclosure.focus();
      await page.keyboard.press('Enter');
      assert.equal(await svg.isVisible(), false);
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('Genetic-crosses related visual layout and disclosure passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
