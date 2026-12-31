// Teachers' assessment: the mark scheme is published only locked; the page opens it with the right
// password, refuses a wrong one, prints it on its own and prints answer lines for the questions.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';
import { lock, unlock } from './lock-mark-scheme.mjs';

const root = 'public/human-biology/independent-practice/';
const pages = [];
for (const slug of await readdir(root)) {
  if (!(await readdir(root + slug)).includes('teachers')) continue;
  const path = `/human-biology/independent-practice/${slug}/teachers/`, dir = 'public' + path;
  const html = await readFile(dir + 'index.html', 'utf8');
  const locked = JSON.parse(await readFile(dir + 'mark-scheme.locked.json', 'utf8'));
  assert.deepEqual(Object.keys(locked).sort(), ['data', 'iterations', 'iv', 'salt'], `${slug}: only the locked form is published`);
  assert.ok(locked.iterations >= 600000, `${slug}: the password is slow to guess`);
  assert.deepEqual((await readdir(dir)).sort(), ['index.html', 'mark-scheme.locked.json'], `${slug}: no readable mark scheme beside the page`);
  assert.ok((await readFile(root + slug + '/index.html', 'utf8')).includes('href="teachers/"'), `${slug}: the practice page links to it`);
  const marks = [...html.matchAll(/data-marks="(\d+)"/g)].map(m => Number(m[1]));
  assert.equal(marks.reduce((a, b) => a + b, 0), slug === 'asthma-copd' ? 39 : 30, `${slug}: total marks`);
  assert.ok(html.includes(slug === 'asthma-copd' ? '39 marks' : '30 marks'), `${slug}: the page says the total`);
  // F171 has a 6-mark and a 9-mark question. The teachers' set has the one that the student set does not.
  const student = [...(await readFile(root + slug + '/index.html', 'utf8')).matchAll(/class="ip-marks">\((\d) marks?\)/g)].map(m => Number(m[1]));
  const long = [...student, ...marks].filter(m => m > 5).sort();
  assert.deepEqual(long, html.includes('Human Biology F171') ? [6, 9] : [], `${slug}: long questions`);
  // Questions use only the command words in Appendix B of OCR's specification.
  const studentHtml = await readFile(root + slug + '/index.html', 'utf8');
  for (const [where, text] of [['practice', studentHtml], ['teachers', html]]) {
    const plain = text.replace(/<details class="answer">.*?<\/details>/gs, ' ').replace(/<\/?strong>/g, '');
    const asked = [...plain.matchAll(/<p>([^<]+)<\/p>/g)].map(m => m[1]);
    const wrong = asked.filter(p => /(^|[.?!”]\s+)(Name|Suggest|Evaluate|Predict|Justify|Define|Which|What|Why|How|Give(?! (your answer|the unit)))\b/.test(p));
    assert.deepEqual(wrong, [], `${slug} ${where}: use a command word from OCR's list`);
  }
  pages.push({ slug, path, marks });
}
assert.equal(pages.length, 9, 'four F170 topics and five F171 topics');
// Asthma and COPD
assert.equal(350 - 280, 70); assert.equal(70 / 280, 0.25); assert.equal(350 / 400, 0.875);
assert.equal((72 - 45) / 72, 0.375); assert.equal(40 / 200, 0.2); assert.equal(6 / 200, 0.03);
// F170: the sums the questions ask for
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is ${b}`);
near(600 / 10, 60); near(45 * 1000 / 30, 1500); near((105 - 60) / 60, 0.75); near(9 / 15, 0.6); near((180 - 1.8) / 180, 0.99);
near((36.8 - 34.4) / 40, 0.06); near(0.9 / 0.01, 90); near(0.9 / 0.6, 1.5); near((48 + 51 + 45) / 3, 48); near(60000 / 1000, 60);
// F171
assert.equal(Math.round(3.14 * 13 * 13), 531); near(40000 * 8 / 100, 3200); near((36.8 + 37.1 + 36.9) / 3 * 3, 110.8); near(36 / (36 + 54), 0.4);
assert.equal(36 + 54 + 4 + 906, 1000); near((64 + 70) / 2, 67); near(84 / 560, 0.15);

// A made-up scheme and password, so that the real ones are never needed to test the page.
const sample = { total: 1, parts: [{ id: '1a', marks: 1, points: [{ short: 'Test point', small: 'Reject: nothing.' }], model: 'A **test** answer.' }] };
const test = await lock(JSON.stringify(sample), 'test-test-test', 1000);
assert.deepEqual(JSON.parse(await unlock(test, 'TEST test test')), sample);
await assert.rejects(unlock(test, 'wrong'));

const { server, base } = await servePublic();
const browser = await chromium.launch({ headless: true });
try {
 for (const { slug, path, marks } of pages) {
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
  assert.deepEqual(errors, [], slug);
  await page.close();
 }
  console.log("Teachers' assessment passed: locked mark scheme, password, printing and 320px accessibility.");
} finally {
  await browser.close();
  server.close();
}
