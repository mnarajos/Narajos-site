import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// The dihybrid step lesson shows an open worked example (different values) above its posed
// question, and keeps that question's own working closed behind "Show the working".
const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/alevel/#catchup-a7-dihybrid`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /^(See worked example|Start step by step)$/ }).press('Enter');
    const steps = await page.evaluate(() => window.ALevelTeachingFamilies.dihybrid.model.length);
    let found = false;
    for (let step = 0; step < steps && !found; step++) {
      if (await page.locator('.al-step-example').count()) { found = true; break; }
      await page.getByRole('button', { name: 'Next step', exact: true }).click();
    }
    assert(found, 'a step has the worked example');
    const example = page.locator('.al-step-example');
    assert(await example.isVisible(), 'the example is visible without opening anything');
    assert.equal(await example.locator('xpath=ancestor::details').count(), 0, 'the example is not in a disclosure');
    // It sits above the question's label and prompt.
    const order = await page.evaluate(() => {
      const ex = document.querySelector('.al-step-example');
      const label = document.querySelector('.al-step-check-label');
      return Boolean(ex.compareDocumentPosition(label) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    assert(order, 'the example comes before the question');
    // Different values: it must not give away this lesson's own answer.
    const text = await example.innerText();
    assert(/Worked example/.test(text) && /96 offspring/.test(text));
    assert(!/160|round|green/i.test(text), 'the example does not reuse the question values');
    // The question's own working is a separate, closed control.
    const working = page.locator('.al-step-worked');
    assert.equal(await working.count(), 1);
    assert.equal(await working.evaluate(el => el.open), false);
    assert.equal(await working.locator('summary').innerText(), 'Show the working');
    if (width === 1280) await page.screenshot({ path: process.env.SHOT || '/tmp/step-example.png', fullPage: false });
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('A-level step lesson: open worked example above the question, working closed, passed at 320 and 1280 px.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
