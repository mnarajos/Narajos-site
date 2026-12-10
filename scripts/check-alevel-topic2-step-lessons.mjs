import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  const lessons = [['a2euk','euk','The nucleus'],['a2prok','prok','No nucleus, no membrane-bound organelles'],['a2mitosis','mitosis','Interphase'],['a2mitindex','mitindex','Why root tips'],['a2membrane','membrane','The phospholipid bilayer'],['a2diffusion','diffusion','Simple diffusion'],['a2phago','phago','Antigens']];
  for (const width of [320, 1280]) {
    for (const [family, route, first] of lessons) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#catchup-a2-${route}`, { waitUntil: 'domcontentloaded' });
      // Step-by-step lesson: one check per step, one figure at most, each figure described.
      await page.getByRole('button', { name: 'Start step by step' }).focus();
      await page.keyboard.press('Enter');
      const steps = await page.evaluate(id => window.ALevelTeachingFamilies[id].model.length, family);
      for (let step = 0; step < steps; step++) {
        assert.equal(await page.locator('.al-model .al-step-check').count(), 1, `${family}: every step has a check`);
        assert.ok(await page.locator('.al-model figure').count() <= 1, `${family}: one figure per step`);
        for (const svg of await page.locator('.al-model figure svg').all()) {
          assert.ok((await svg.getAttribute('aria-label')).length > 40, `${family}: figure has a text description`);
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
      assert.ok(await page.locator('.al-model .al-step-heading').filter({ hasText: first }).isVisible(), `${family}: back to first step`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${family}: no page overflow`);
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level Topic 2 step lessons: seven lessons, checks, figures and navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
