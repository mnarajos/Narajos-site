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
    for (const route of ['exam-a7pedigree', 'catchup-a7-sexlink']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#${route}`, { waitUntil: 'domcontentloaded' });
      // Step-by-step lesson: every step has a checked question and phone-width figures.
      const worked = page.getByRole('button', { name: /^(See worked example|Start step by step)$/ });
      await worked.focus();
      await page.keyboard.press('Enter');
      const steps = await page.evaluate(() => window.ALevelTeachingFamilies.a7pedigree.model.length);
      for (let step = 0; step < steps; step++) {
        assert.equal(await page.locator('.al-model .al-step-check').count(), 1, 'every step has a check');
        for (const svg of await page.locator('.al-model figure svg').all()) {
          assert.ok((await svg.boundingBox()).width <= 320);
          assert.ok((await svg.getAttribute('aria-label')).length > 40);
        }
        if (step < steps - 1) {
          await page.getByRole('button', { name: 'Next step', exact: true }).focus();
          await page.keyboard.press('Enter');
        }
      }
      // The affected-son cross is the posed question, with its worked example closed until needed.
      assert.match(await page.locator('.al-model').innerText(), /son/);
      await page.getByRole('button', { name: 'Previous step', exact: true }).focus();
      await page.keyboard.press('Enter');
      const example = page.locator('.al-step-worked');
      assert.equal(await example.count(), 1);
      assert.equal(await example.evaluate(el => el.open), false);
      const cross = page.locator('figure').filter({ hasText: 'A sex-linked cross' }).first().locator('svg');
      assert.match(await cross.getAttribute('aria-label'), /carrier mother/);
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level inheritance probability worked diagram and navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
