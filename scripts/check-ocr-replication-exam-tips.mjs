import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    page.setDefaultNavigationTimeout(90000);
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + '/ocr-biology-a/module2/replication/');
    await page.locator('[data-exam-traps]').click();
    const box = page.locator('.exam-traps'); await box.waitFor({ state: 'visible' });
    await box.locator('input[value="1"]').check();
    await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /Not quite/);
    await box.locator('[data-et="hint"]').click();
    assert(await box.locator('.et-hint').isVisible());
    await box.locator('input[value="0"]').check();
    await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /Correct/);
    await box.locator('[data-et="next"]').click();
    assert.match(await box.innerText(), /Which word is scientifically incorrect/);
    await box.locator('input[value="1"]').check();
    await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /hydrogen bonds are broken, not hydrolysed/i);
    assert.match(await page.evaluate(() => window.OcrExamTraps[window.OcrExamTrapKey][1].from), /AQA/);
    assert.doesNotMatch(await box.innerText(), /AQA/);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`Replication exam support passed at ${width}px.`);
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
