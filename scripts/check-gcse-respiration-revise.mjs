import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {})});
const url = base + '/science-catch-up/lesson/?topic=respiration-exercise&year=10';
const key = 'narajos.catchup.v1.10.respiration-exercise';
const first = 'Which substance is used in aerobic respiration and is not needed for anaerobic respiration?';
const second = 'Which anaerobic product is formed by muscles?';
const errors = [];
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.install();
  await page.goto(url + '&task=1');
  const task = page.locator('.school-check');
  await task.getByRole('heading', {name: first}).waitFor();
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1);
  assert.equal(await task.getByRole('button', {name: 'Help (shows answer explanation)'}).isVisible(), false);
  await task.getByRole('radio', {name: 'Glucose', exact: true}).check();
  await task.getByText('Reteach', {exact: true}).press('Enter');
  await task.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert(await task.getByRole('heading', {name: first}).evaluate(e => e === document.activeElement));
  await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  const feedback = task.locator('.school-check-feedback');
  const wrongFeedback = await feedback.innerText();
  assert.match(wrongFeedback, /not quite.*glucose is used in both/i);
  await page.goto(url + '&task=2');
  await page.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert.equal(await feedback.innerText(), wrongFeedback);
  await task.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
  assert.equal(await task.getByRole('button', {name: 'Help (shows answer explanation)'}).isVisible(), false);
  await page.clock.fastForward(10000);
  await task.getByRole('button', {name: 'Help (shows answer explanation)'}).press('Enter');
  assert.match(await task.innerText(), /Help: Oxygen/);
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0);
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1);
  await task.getByRole('radio', {name: 'Oxygen', exact: true}).check();
  await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  assert.match(await feedback.innerText(), /aerobic respiration uses oxygen/i);
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
  assert.match(await task.getByRole('button', {name: 'Continue', exact: true}).getAttribute('class'), /school-primary/);
  await page.reload();
  assert(await task.getByRole('radio', {name: 'Oxygen', exact: true}).isChecked());
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute('data-feedback-animate'), null);
  await task.getByRole('button', {name: 'Continue', exact: true}).press('Enter');
  await task.getByRole('heading', {name: second}).waitFor();
  await page.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Oxygen', exact: true}).isChecked());
  await task.getByRole('button', {name: 'Try again', exact: true}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Oxygen', exact: true}).isChecked());
  await page.goto(url + '&task=5');
  await task.getByRole('heading', {name: /During a fast run/}).waitFor();
  await task.getByRole('radio', {name: 'To deliver more oxygen to working muscles'}).check();
  await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  assert.match(await feedback.innerText(), /aerobic respiration.*energy for contraction/i);
  await page.goto(url + '&route=learn');
  assert(await page.getByText('Trace oxygen from the lungs to a working muscle').first().isVisible());
  assert(await page.getByText('Higher Tier', {exact: true}).first().isVisible());
  await page.goto(url + '&route=challenge');
  assert(await page.getByRole('heading', {name: 'Site in development'}).isVisible());
  assert.match(await page.locator('main').innerText(), /adult.*optional contribution/i);
  await page.getByRole('link', {name: 'Back to Revise'}).press('Enter');
  await task.getByRole('heading', {name: /During a fast run/}).waitFor();
  await page.close();

  const legacy = await browser.newPage();
  await legacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({step: 0, open: true, selected: 'Glucose', correct: false, feedback: 'Incorrect.', draft: 'My old draft', notes: {0: ['My old note']}})), key);
  await legacy.goto(url);
  assert(await legacy.locator('.school-check').getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  await legacy.getByText('Saved notes from the earlier activity').press('Enter');
  assert(await legacy.getByText('My old draft').isVisible());
  assert(await legacy.getByText('My old note').isVisible());
  const saved = await legacy.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  assert.equal(saved.draft, 'My old draft');
  assert.deepEqual(saved.notes[0], ['My old note']);
  await legacy.close();

  const blocked = await browser.newPage();
  await blocked.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === 'narajos.catchup.v1.10.respiration-exercise') throw new Error('blocked');
      return original.call(this, key, value);
    };
  });
  await blocked.goto(url + '&task=1');
  const blockedTask = blocked.locator('.school-check');
  await blockedTask.getByRole('radio', {name: 'Glucose', exact: true}).check();
  assert.match(await blocked.locator('.school-storage-note').innerText(), /could not be saved/i);
  await blocked.goto(url + '&task=2');
  await blocked.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  // Full navigations lose volatile state, as the warning explains; within the
  // activity navigation must retain the response when writes are blocked.
  await blockedTask.getByRole('radio', {name: 'Glucose', exact: true}).check();
  await blockedTask.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
  await blocked.locator('.school-b4-task-chooser summary').press('Enter');
  await blocked.getByRole('link', {name: second}).press('Enter');
  await blocked.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await blockedTask.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  await blocked.close();

  for (const [name, width, height] of [['desktop',1280,900], ['phone',390,844], ['narrow',320,760]]) {
    const capture = await browser.newPage({viewport: {width,height}, reducedMotion: 'reduce'});
    capture.on('pageerror', error => errors.push(error.message));
    await capture.goto(url + '&task=1');
    const panel = capture.locator('.school-check');
    await panel.getByRole('heading', {name: first}).waitFor();
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} initial page overflow`);
    await capture.screenshot({path: `/tmp/respiration-${name}-question.png`, fullPage: true});
    await panel.getByRole('radio', {name: 'Oxygen', exact: true}).check();
    await panel.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} feedback page overflow`);
    await capture.screenshot({path: `/tmp/respiration-${name}-feedback.png`, fullPage: true});
    await capture.close();
  }
  assert.deepEqual(errors, []);
  console.log('Respiration Revise direct links, feedback, support, restoration, legacy work, routes and responsive checks passed.');
} finally { await browser.close(); server.close(); }
