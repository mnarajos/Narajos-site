// Teachers' assessment: the mark scheme is published only locked; the page opens it with the right
// password, refuses a wrong one, prints it on its own and prints answer lines for the questions.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';
import { lock, unlock } from './lock-mark-scheme.mjs';

const path = '/human-biology/independent-practice/asthma-copd/teachers/';
const dir = 'public' + path;
const html = await readFile(dir + 'index.html', 'utf8');
const locked = JSON.parse(await readFile(dir + 'mark-scheme.locked.json', 'utf8'));
assert.deepEqual(Object.keys(locked).sort(), ['data', 'iterations', 'iv', 'salt'], 'only the locked form is published');
assert.ok(locked.iterations >= 600000, 'the password is slow to guess');
assert.deepEqual((await readdir(dir)).sort(), ['index.html', 'mark-scheme.locked.json'], 'no readable mark scheme beside the page');
const marks = [...html.matchAll(/data-marks="(\d+)"/g)].map(m => Number(m[1]));
assert.equal(marks.reduce((a, b) => a + b, 0), 30, 'the questions total 30 marks');
assert.equal(350 - 280, 70); assert.equal(70 / 280, 0.25); assert.equal(350 / 400, 0.875);
assert.equal((72 - 45) / 72, 0.375); assert.equal(40 / 200, 0.2); assert.equal(6 / 200, 0.03);

// A made-up scheme and password, so that the real ones are never needed to test the page.
const sample = { total: 1, parts: [{ id: '1a', marks: 1, points: [{ short: 'Test point', small: 'Reject: nothing.' }], model: 'A **test** answer.' }] };
const test = await lock(JSON.stringify(sample), 'test-test-test', 1000);
assert.deepEqual(JSON.parse(await unlock(test, 'TEST test test')), sample);
await assert.rejects(unlock(test, 'wrong'));

const { server, base } = await servePublic();
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/mark-scheme.locked.json', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify(test) }));
  await page.goto(base + path, { waitUntil: 'load' });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'fits a narrow phone');
  assert.equal(await page.locator('#ta-scheme').isVisible(), false);
  await page.fill('#ta-password', 'wrong');
  await page.click('#ta-form button');
  await page.getByText('did not open').waitFor();
  assert.equal(await page.locator('#ta-scheme').isVisible(), false, 'a wrong password shows nothing');
  await page.fill('#ta-password', 'Test-Test-Test');
  await page.click('#ta-form button');
  await page.getByText('Test point').waitFor();
  await page.addScriptTag({ content: axe.source });
  assert.deepEqual(await page.evaluate(async () => (await axe.run()).violations.map(v => v.id)), [], 'accessibility');

  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('#ta-scheme').isVisible(), false, 'the browser print shows questions only');
  assert.equal(await page.locator('.ip-part:visible').count(), marks.length);
  assert.equal(await page.locator('.ip-lines:visible').count(), 0);
  await page.evaluate(() => document.documentElement.classList.add('ip-print-lines'));
  assert.equal(await page.locator('.ip-lines:visible').count(), marks.length);
  assert.equal(await page.locator('.ip-name').isVisible(), true);
  await page.evaluate(() => { document.documentElement.classList.remove('ip-print-lines'); document.documentElement.classList.add('ta-print-scheme'); });
  assert.equal(await page.locator('#ta-scheme').isVisible(), true);
  assert.equal(await page.locator('.ip-part:visible').count(), 0);
  assert.deepEqual(errors, []);
  console.log("Teachers' assessment passed: locked mark scheme, password, printing and 320px accessibility.");
} finally {
  await browser.close();
  server.close();
}
