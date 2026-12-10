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
    for (const route of ['exam-a7recapture', 'catchup-a7-mrrc']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#${route}`, { waitUntil: 'domcontentloaded' });
      // Step-by-step lesson: each step has a heading, a figure that fits a phone and a checked question.
      const worked = page.getByRole('button', { name: /^(See worked example|Start step by step)$/ });
      await worked.focus();
      await page.keyboard.press('Enter');
      const steps = await page.evaluate(() => window.ALevelTeachingFamilies.a7recapture.model.length);
      for (let step = 0; step < steps; step++) {
        assert.equal(await page.locator('.al-model .al-step-check').count(), 1, 'every step has a check');
        for (const svg of await page.locator('.al-model figure svg').all()) {
          assert.ok((await svg.boundingBox()).width <= 320);
          assert.ok((await svg.getAttribute('aria-label')).length > 40, 'figure has a text description');
        }
        if (step < steps - 1) {
          await page.getByRole('button', { name: 'Next step', exact: true }).focus();
          await page.keyboard.press('Enter');
        }
      }
      for (let step = steps - 1; step > 1; step--) {
        await page.getByRole('button', { name: 'Previous step', exact: true }).focus();
        await page.keyboard.press('Enter');
      }
      assert.ok(await page.locator('.al-model .al-step-heading').filter({ hasText: 'Why a different method' }).isVisible());
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level mark–release–recapture step lesson diagram and navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
