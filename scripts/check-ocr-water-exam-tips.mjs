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
    await page.goto(base + '/ocr-biology-a/module2/water/');
    await page.locator('[data-exam-traps]').click();
    const box = page.locator('.exam-traps'); await box.waitFor({ state: 'visible' });
    assert.match(await box.innerText(), /Which property of water helps maintain a continuous column/i);
    await box.locator('input[value="3"]').check(); await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /slows temperature change; it does not stop it/i);
    await box.locator('input[value="1"]').check(); await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /adhesion/i);
    await box.locator('input[value="2"]').check(); await box.locator('[data-et="check"]').click();
    assert.match(await box.innerText(), /continuous column of water/i);
    assert.match(await page.evaluate(() => window.OcrExamTraps[window.OcrExamTrapKey][0].from), /OCR H420/);
    assert.doesNotMatch(await box.innerText(), /OCR H420/);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    assert.deepEqual(errors, []); await page.close();
    console.log(`Water exam support passed at ${width}px.`);
  }
} finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
