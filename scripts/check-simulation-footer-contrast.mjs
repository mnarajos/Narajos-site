import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
  (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({ executablePath });
const slugs = ['molecular-biology', 'gene-expression-mutation', 'gene-technologies', 'bioenergetics',
  'cardiac-cycle', 'enzyme-inhibition', 'enzyme-kinetics', 'barn-owls', 'kidney', 'lac-operon', 'mitosis-apoptosis', 'gene-control'];
try {
  for (const width of [320, 1280]) for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, colorScheme: scheme, reducedMotion: 'reduce' });
    for (const slug of slugs) {
      await page.goto(`${base}/teaching/simulations/${slug}/`);
      await page.addScriptTag({ content: axe.source });
      const violations = await page.evaluate(async () => (await window.axe.run('footer.narajos-footer', {
        runOnly: ['color-contrast']
      })).violations);
      assert.deepEqual(violations, [], `${slug} footer contrast at ${width}px in ${scheme} mode`);
    }
    await page.goto(`${base}/alevel/respiration/`);
    await page.addScriptTag({ content: axe.source });
    const buttons = page.locator('#nav button[data-sec]');
    for (let i = 0; i < await buttons.count(); i++) {
      await buttons.nth(i).click();
      const violations = await page.evaluate(async () => (await window.axe.run('#nav', {
        runOnly: ['color-contrast']
      })).violations);
      assert.deepEqual(violations, [], `respiration navigation section ${i} at ${width}px in ${scheme} mode`);
    }
    await page.close();
  }
  console.log('Simulation footer and respiration navigation contrast passed in light and dark at 320/1280px.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
