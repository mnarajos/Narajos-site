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
    await page.locator('.al-scroll-lesson').waitFor();
    // Sections appear in order: only the first question shows until it is answered or skipped.
    const heading = name => page.getByRole('heading', { name, exact: true });
    assert.equal(await heading('Gametes').isVisible(), false, 'later sections wait for the first question');
    const first = page.locator('.al-scroll-section:visible .al-step-check').first();
    await first.getByRole('radio', { name: '¼', exact: true }).check();
    await first.getByRole('button', { name: 'Check', exact: true }).click();
    await heading('Two genes at once').waitFor({ state: 'visible' });
    // No stepper controls on a one-page lesson; a question can be skipped to look ahead.
    for (const name of ['Next step', 'Previous step', 'Skip the worked example'])
      assert.equal(await page.getByRole('button', { name, exact: true }).count(), 0, name + ' is gone');
    assert(await page.getByRole('button', { name: 'Skip this question', exact: true }).first().isVisible());
    assert.equal(await page.locator('.al-step-example').isVisible(), false, 'the example waits for its section');
    while (!(await page.locator('.al-step-example').isVisible())) await page.locator('.al-scroll-skip:visible').first().click();
    const example = page.locator('.al-step-example');
    assert(await example.isVisible(), 'the example is visible without opening anything');
    assert.equal(await example.locator('xpath=ancestor::details').count(), 0, 'the example is not in a disclosure');
    // It sits above the question's label and prompt.
    const order = await page.evaluate(() => {
      const ex = document.querySelector('.al-step-example');
      const label = ex.closest('.al-step-check').querySelector('.al-step-check-label');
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
  console.log('One-page A-level lesson: questions in order, open worked example above the question, working closed, passed at 320 and 1280 px.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
