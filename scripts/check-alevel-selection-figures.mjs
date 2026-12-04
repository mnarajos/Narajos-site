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
      const selection = page.locator('figure').filter({ hasText: 'Selection can change allele frequency' }).first();
      await selection.waitFor();
      const svg = selection.locator('svg');
      assert.match(await svg.getAttribute('aria-label'), /three eighths to five eighths/);
      assert.equal(await svg.evaluate(element => element.style.maxWidth), route === 'catchup-a7-traps7' ? '' : '320px');
      if (route !== 'catchup-a7-traps7') {
        assert.ok((await svg.boundingBox()).width <= 320);
        const inheritance = page.locator('figure').filter({ hasText: 'From parental genotypes to offspring' }).first();
        const inheritanceSvg = inheritance.locator('svg');
        assert.ok((await inheritanceSvg.boundingBox()).width <= 320);
        assert.match(await inheritanceSvg.getAttribute('aria-label'), /AA zygote.*Aa zygote/);
        const worked = page.getByRole('button', { name: 'See worked example' });
        await worked.focus();
        await page.keyboard.press('Enter');
        assert.ok(await page.getByRole('heading', { name: 'Worked example', exact: true }).isVisible());
        for (let step = 0; step < 4; step++) {
          assert.ok(await page.getByText('This diagram shows a separate diploid population, not the bacteria in the worked example.', { exact: true }).isVisible());
          const workedFigure = page.locator('figure').filter({ hasText: 'Selection can change allele frequency' }).first();
          assert.ok((await workedFigure.locator('svg').boundingBox()).width <= 320);
          if (step < 3) {
            await page.getByRole('button', { name: 'Next step', exact: true }).focus();
            await page.keyboard.press('Enter');
          }
        }
        await page.getByRole('button', { name: 'Previous step', exact: true }).focus();
        await page.keyboard.press('Enter');
        assert.ok(await page.getByText('3 of 4', { exact: true }).isVisible());
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level selection figure reuses and worked navigation passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
