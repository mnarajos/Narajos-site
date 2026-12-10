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
    for (const route of ['exam-a7selection', 'catchup-a7-varsel', 'catchup-a7-traps7']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#${route}`, { waitUntil: 'domcontentloaded' });
      if (route === 'catchup-a7-traps7') {
        // The traps page reuses the original selection figure at full width.
        const selection = page.locator('figure').filter({ hasText: 'Selection can change allele frequency' }).first();
        await selection.waitFor();
        const svg = selection.locator('svg');
        assert.match(await svg.getAttribute('aria-label'), /three eighths to five eighths/);
        assert.equal(await svg.evaluate(element => element.style.maxWidth), '');
      } else {
        // Step lesson: every step has a check, and every figure fits a phone and has a description.
        await page.getByRole('button', { name: /^(See worked example|Start step by step)$/ }).focus();
        await page.keyboard.press('Enter');
        const steps = await page.evaluate(() => window.ALevelTeachingFamilies.a7selection.model.length);
        let sawFrequency = false;
        for (let step = 0; step < steps; step++) {
          assert.equal(await page.locator('.al-model .al-step-check').count(), 1, 'every step has a check');
          for (const svg of await page.locator('.al-model figure svg').all()) {
            assert.ok((await svg.boundingBox()).width <= 320);
            assert.ok((await svg.getAttribute('aria-label')).length > 40, 'figure has a text description');
            if (/three eighths to five eighths/.test(await svg.getAttribute('aria-label'))) sawFrequency = true;
          }
          if (step < steps - 1) {
            await page.getByRole('button', { name: 'Next step', exact: true }).focus();
            await page.keyboard.press('Enter');
          }
        }
        assert.ok(sawFrequency, 'the allele-frequency figure is used in a step');
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level selection figure reuse and step lesson passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
