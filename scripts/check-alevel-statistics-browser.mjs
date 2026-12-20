import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => { window.name = 'kstest'; });
  for (const number of [1, 2, 3]) {
    await page.goto(base + '/alevel/#pskills-p' + number);
    await page.getByRole('heading', { name: 'Paper ' + number + ' Maths Skills' }).waitFor();
    assert(await page.locator('a[href="#lesson-p3s-stats"]').count());
    assert(await page.locator('a[href="#practice-stats"]').count());
  }
  await page.goto(base + '/alevel/#lesson-p3s-stats');
  await page.locator("#qf").waitFor();
  for (let i = 0; i < 7; i++) {
    await page.evaluate(index => window.__k.selectStats(index), i);
    if (i === 3 || i === 4) {
      assert.equal(await page.locator('table caption').innerText(), 'Upper critical values of χ²');
      assert.equal(await page.locator('tbody tr').count(), i === 3 ? 4 : 3);
    }
    assert.equal(await page.locator('#act').innerText(), 'Review answer');
    assert.equal(await page.locator('#ms').innerText(), '');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('#hint').click();
    await page.waitForFunction(() => (document.querySelector('#hintbox')?.innerText || '').trim().split(/\s+/).length > 1, null, {timeout: 10000});
        const hint = await page.locator('#hintbox').innerText();
    assert(!/t-test|7\.82|5\.99|reject|significant|negative/i.test(hint));
    await page.locator('#sa').fill('My response');
    await page.locator('#act').click();
    assert.match(await page.locator('#ms').innerText(), /Compare your answer/);
    await page.locator('#act').click();
  }
  assert.deepEqual(errors, []);
  console.log('Paper routes, written review, hint privacy and 320px layout passed.');
} finally {
  if (browser) await browser.close();
  server.close();
}
