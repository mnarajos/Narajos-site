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
    for (const route of ['exam-a7codom', 'catchup-a7-codom']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#${route}`, { waitUntil: 'domcontentloaded' });
      const worked = page.getByRole('button', { name: 'See worked example' });
      await worked.focus();
      await page.keyboard.press('Enter');
      for (let step = 0; step < 3; step++) {
        assert.ok(await page.getByText('The diagram illustrates codominance in flowers; the worked cross uses ABO blood groups.', { exact: true }).isVisible());
        const svg = page.locator('figure').filter({ hasText: 'Codominance: both alleles expressed' }).first().locator('svg');
        assert.ok((await svg.boundingBox()).width <= 320);
        assert.match(await svg.getAttribute('aria-label'), /Both alleles are expressed/);
        if (step < 2) {
          await page.getByRole('button', { name: 'Next step', exact: true }).focus();
          await page.keyboard.press('Enter');
        }
      }
      await page.getByRole('button', { name: 'Previous step', exact: true }).focus();
      await page.keyboard.press('Enter');
      assert.ok(await page.getByText('2 of 3', { exact: true }).isVisible());
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level codominance worked diagram and navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
