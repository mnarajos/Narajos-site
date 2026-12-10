import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}) });
  // Use the last Revise question in each lesson (Moments has a follow-up).
  for (const [id, last] of [['journey-speed', 3], ['balanced-moments', 4]]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    await page.clock.install();
    await page.goto(`${base}/ks3/lesson/?topic=${id}&guided=1&route=revise&task=${last}`);
    const card = page.locator('.school-check');
    await card.getByRole('button', { name: 'Hint', exact: true }).click();
    await page.clock.fastForward(10000);
    await card.getByRole('button', { name: 'Show answer' }).click();
    const check = card.getByRole('button', { name: 'Check', exact: true });
    const onward = card.getByRole('button', { name: 'Return to KS3 topics', exact: true });
    assert(await check.evaluate(el => el.classList.contains('school-secondary')), `${id}: Check is secondary after Help`);
    assert(await onward.evaluate(el => el.classList.contains('school-primary')), `${id}: onward is primary after Help`);
    await page.reload();
    await card.getByRole('heading').first().waitFor();
    assert(await card.getByText(/^Answer:/).isVisible(), `${id}: shown answer restored`);
    assert(await check.evaluate(el => el.classList.contains('school-secondary') && !el.classList.contains('school-primary')), `${id}: Check remains secondary after reload`);
    assert(await onward.evaluate(el => el.classList.contains('school-primary')), `${id}: onward remains primary after reload`);
    assert.equal(await card.getByRole('radio', { checked: true }).count(), 0, `${id}: no response required`);
    assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 0, `${id}: Help did not mark success`);
    assert.equal((await card.locator('.school-check-feedback').innerText()).trim(), '', `${id}: Help did not create feedback`);
    const saved = await page.evaluate(id => JSON.parse(sessionStorage.getItem('narajos.ks3.routes.' + id)), id);
    assert.notEqual(saved[String(last)].correct, true, `${id}: Help did not record a correct answer`);
    await onward.click();
    assert.equal(new URL(page.url()).pathname, '/ks3/', `${id}: blank response can leave after Help`);
    await page.close();
  }
  console.log('KS3 Help restoration preserves onward priority and permits leaving without a checked answer.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
