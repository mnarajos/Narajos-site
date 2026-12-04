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
    for (const route of ['exam-a7mono', 'catchup-a7-genterms']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#${route}`, { waitUntil: 'domcontentloaded' });
      const worked = page.getByRole('button', { name: 'See worked example' });
      await worked.focus();
      await page.keyboard.press('Enter');
      for (let step = 0; step < 3; step++) {
        const svg = page.locator('figure').filter({ hasText: 'A monohybrid cross' }).first().locator('svg');
        assert.ok((await svg.boundingBox()).width <= 320);
        assert.match(await svg.getAttribute('aria-label'), /Punnett grid for two heterozygous parents/);
        assert.ok(await page.getByText('The diagram uses A and a for the same cross pattern as T and t in the worked example.').isVisible());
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
  console.log('A-level monohybrid worked diagram and navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
