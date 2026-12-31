import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}) });
  // Use the last Revise question in each lesson (each topic has ten): a put-in-order question and a multiple-choice one.
  for (const [id, last] of [['journey-speed', 10], ['balanced-moments', 10]]) {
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
  // The typed-number and put-in-order questions: empty, wrong, right, and kept after a reload.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const card = page.locator('.school-check'), verdict = () => card.locator('.school-check-feedback').getAttribute('data-verdict');
  const check = () => card.getByRole('button', { name: 'Check', exact: true }).click();
  await page.goto(`${base}/ks3/lesson/?topic=journey-speed&guided=1&route=revise&task=4`);
  await check();
  assert.equal(await verdict(), null, 'an empty number is not marked');
  const box = card.getByLabel('Type your answer');
  await box.fill('670'); await check();
  assert.equal(await verdict(), 'incorrect', 'wrong number');
  assert.match(await card.locator('.school-check-feedback').innerText(), /You multiplied/, 'a likely mistake has its own feedback');
  await box.fill('6.70'); await check();
  assert.equal(await verdict(), 'correct', 'right number');
  await page.reload();
  assert.equal(await box.inputValue(), '6.70', 'number kept after reload');
  await page.goto(`${base}/ks3/lesson/?topic=journey-speed&guided=1&route=revise&task=10`);
  const steps = ['10 m in 10 s', '10 m in 5 s', '10 m in 4 s', '10 m in 2 s'];
  const tap = name => card.locator('.ks3-order-bank').getByRole('button', { name, exact: true }).click();
  await tap(steps[0]); await check();
  assert.equal(await verdict(), null, 'an unfinished order is not marked');
  for (const step of [steps[2], steps[1], steps[3]]) await tap(step);
  await check();
  assert.match(await card.locator('.school-check-feedback').innerText(), /The first step is right/, 'says how many steps are right');
  for (let i = 0; i < 3; i++) await card.locator('.ks3-order-list button').nth(1).click();
  for (const step of steps.slice(1)) await tap(step);
  await check();
  assert.equal(await verdict(), 'correct', 'right order');
  await page.close();
  console.log('KS3 Help restoration preserves onward priority and permits leaving without a checked answer.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
