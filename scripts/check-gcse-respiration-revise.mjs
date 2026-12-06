import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {})});
const url = base + '/science-catch-up/lesson/?topic=respiration-exercise&year=10';
const key = 'narajos.catchup.v1.10.respiration-exercise';
const first = 'Which substance is used in aerobic respiration and is not needed for anaerobic respiration?';
const second = 'Which anaerobic product is formed by muscles?';
const errors = [];
async function checkCurrentRoute(page, current, other) {
  const routes = page.getByRole('navigation', {name: 'Learning routes'});
  const active = routes.getByRole('link', {name: current, exact: true});
  const inactive = routes.getByRole('link', {name: other, exact: true});
  assert.equal(await active.getAttribute('aria-current'), 'page');
  assert.equal(await inactive.getAttribute('aria-current'), null);
  const [activeStyle, inactiveStyle] = await Promise.all([active, inactive].map(link => link.evaluate(node => {
    const style = getComputedStyle(node);
    return {background: style.backgroundColor, decoration: style.textDecorationLine, weight: Number(style.fontWeight)};
  })));
  assert.notEqual(activeStyle.background, inactiveStyle.background, `${current} route has a distinct background`);
  assert.match(activeStyle.decoration, /underline/, `${current} route is underlined`);
  assert(activeStyle.weight > inactiveStyle.weight, `${current} route is emphasised`);
}
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.install();
  await page.goto(url + '&task=1');
  const task = page.locator('.school-check');
  await task.getByRole('heading', {name: first}).waitFor();
  assert(await page.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Learn', exact: true}).isVisible(), 'Learn is available before an attempt');
  const reteach = task.locator('.school-b4-teaching');
  const reteachOffer = task.locator('.school-b4-teaching-offer');
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1, 'A single quiet Reteach action is available before an attempt');
  assert(await reteach.locator('summary').isVisible());
  assert.equal(await reteachOffer.isVisible(), false, 'No teaching prompt before an attempt');
  assert.equal(await task.getByRole('button', {name: "Show answer", exact: true }).isVisible(), false);
  await task.getByRole('radio', {name: 'Glucose', exact: true}).check();
  await task.getByText('Reteach', {exact: true}).press('Enter');
  await task.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert(await task.getByRole('heading', {name: first}).evaluate(e => e === document.activeElement));
  await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  const feedback = task.locator('.school-check-feedback');
  const wrongFeedback = await feedback.innerText();
  assert.match(wrongFeedback, /not quite.*glucose is used in both/i);
  assert(await reteachOffer.isVisible(), 'An incorrect response offers targeted teaching');
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1, 'The offer uses the existing Reteach action');
  await reteach.locator('summary').press('Enter');
  assert.match(await reteach.innerText(), /aerobic respiration uses glucose and oxygen/i);
  await reteach.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert.equal(await feedback.innerText(), wrongFeedback, 'Returning from teaching preserves incorrect feedback');
  await page.goto(url + '&task=2');
  await page.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert.equal(await feedback.innerText(), wrongFeedback);
  assert(await reteachOffer.isVisible(), 'Back restores the teaching offer after an incorrect response');
  await task.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
  assert.equal(await task.getByRole('button', {name: "Show answer", exact: true }).isVisible(), false);
  await page.clock.fastForward(10000);
  await task.getByRole('button', {name: "Show answer", exact: true }).press('Enter');
  assert.match(await task.innerText(), /Answer: Oxygen/);
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0);
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1);
  assert(await reteachOffer.isVisible(), 'Help offers targeted teaching');
  await reteach.locator('summary').press('Enter');
  await reteach.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert.equal(await feedback.innerText(), wrongFeedback, 'Returning after Help preserves feedback');
  assert.match(await task.locator('.school-b4-help').innerText(), /Answer: Oxygen/, 'Returning preserves the answer explanation');
  await task.getByRole('radio', {name: 'Oxygen', exact: true}).check();
  await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  assert.match(await feedback.innerText(), /aerobic respiration uses oxygen/i);
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
  assert.equal(await reteachOffer.isVisible(), false, 'Success has no duplicate teaching prompt');
  assert.equal(await task.getByText('Reteach', {exact: true}).count(), 1, 'Quiet Reteach remains available after success');
  assert.doesNotMatch(await feedback.innerText(), /reteach|another explanation/i);
  assert.match(await task.getByRole('button', {name: 'Continue', exact: true}).getAttribute('class'), /school-primary/);
  const correctFeedback = await feedback.innerText();
  await reteach.locator('summary').press('Enter');
  await reteach.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await task.getByRole('radio', {name: 'Oxygen', exact: true}).isChecked());
  assert.equal(await feedback.innerText(), correctFeedback, 'Returning from teaching preserves successful feedback');
  await page.reload();
  assert(await task.getByRole('radio', {name: 'Oxygen', exact: true}).isChecked());
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute('data-feedback-animate'), null);
  assert.equal(await reteachOffer.isVisible(), false, 'Reloaded success does not show the teaching prompt');
  assert(await reteach.locator('summary').isVisible(), 'Quiet teaching remains available after reload');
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
  assert.match(await page.locator('main').innerText(), /educator.*optional contribution.*neither requested nor accepted from students/i);
  await page.getByRole('link', {name: 'Back to Revise'}).press('Enter');
  await task.getByRole('heading', {name: /During a fast run/}).waitFor();
  await page.close();

  // Help alone should offer teaching, without requiring a previous wrong check.
  const helpOnly = await browser.newPage();
  await helpOnly.clock.install();
  await helpOnly.goto(url + '&task=1');
  const helpCard = helpOnly.locator('.school-check');
  await helpCard.getByRole('radio', {name: 'Glucose', exact: true}).check();
  await helpCard.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
  await helpOnly.clock.fastForward(10000);
  await helpCard.getByRole('button', {name: "Show answer", exact: true }).press('Enter');
  assert(await helpCard.locator('.school-b4-teaching-offer').isVisible(), 'Help alone offers Reteach');
  assert.equal(await helpCard.getByText('Reteach', {exact: true}).count(), 1);
  await helpCard.locator('.school-b4-teaching summary').press('Enter');
  await helpCard.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await helpCard.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
  assert.equal(await helpCard.locator('.school-check-feedback').innerText(), '');
  assert.match(await helpCard.locator('.school-b4-help').innerText(), /Answer: Oxygen/);
  await helpOnly.close();

  // Completing Revise must not report the distinct Learn checks as complete.
  const completion = await browser.newPage();
  const answers = ['Oxygen', 'Lactic acid', 'Carbon dioxide', 'Glucose is only partly broken down.', 'To deliver more oxygen to working muscles'];
  for (let index = 0; index < answers.length; index++) {
    await completion.goto(url + '&task=' + (index + 1));
    const card = completion.locator('.school-check');
    await card.getByRole('radio', {name: answers[index], exact: true}).check();
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1);
  }
  await completion.reload();
  assert(await completion.locator('.school-check').getByRole('radio', {name: answers.at(-1), exact: true}).isChecked());
  const completedRecord = await completion.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  assert.notEqual(completedRecord.done, true, 'Revise must not mark the Learn checks complete');
  await completion.goto(url + '&route=learn');
  assert.equal(await completion.getByText('Guided checks complete', {exact: true}).count(), 0);
  assert(await completion.getByText('Trace oxygen from the lungs to a working muscle').first().isVisible());
  await completion.close();

  // Learn and Revise ask related questions, but the learner must make a fresh
  // retrieval attempt in Revise even after answering or opening Help in Learn.
  for (const learnAction of ['checked', 'explained', 'advanced']) {
    const transfer = await browser.newPage();
    await transfer.goto(url + '&route=learn');
    await transfer.locator('.school-current-stage').getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const learn = transfer.locator('.school-check-inline');
    await learn.getByRole('heading', {name: first}).waitFor();
    if (learnAction !== 'explained') {
      await learn.getByRole('radio', {name: 'Oxygen', exact: true}).check();
      await learn.getByRole('button', {name: 'Check', exact: true}).press('Enter');
      assert.equal(await learn.locator('[data-learning-feedback="correct"]').count(), 1);
      if (learnAction === 'advanced') {
        await learn.getByRole('button', {name: 'Continue', exact: true}).press('Enter');
        assert(await transfer.getByText('Step 2 of 3', {exact: true}).isVisible());
      }
    } else {
      await learn.getByText('Hint and answer', {exact: true}).press('Enter');
      await learn.getByRole('button', {name: 'I don’t know — explain it'}).press('Enter');
      assert(await learn.locator('.school-check-explanation').isVisible());
    }
    await transfer.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Revise', exact: true}).click();
    await transfer.waitForLoadState('load');
    const revise = transfer.locator('.school-check-inline');
    await revise.getByRole('heading', {name: first}).waitFor();
    assert.equal(await revise.locator('input:checked').count(), 0, `${learnAction}: no Learn choice in Revise`);
    assert.equal(await revise.locator('.school-check-feedback').innerText(), '', `${learnAction}: no checked feedback in Revise`);
    assert.equal(await revise.locator('.school-b4-help').innerText(), '', `${learnAction}: no revealed Help in Revise`);
    assert(await revise.getByRole('button', {name: 'Check', exact: true}).isVisible());
    // An actual Revise attempt still survives Back.
    await revise.getByRole('radio', {name: 'Glucose', exact: true}).check();
    await revise.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const reviseFeedback = await revise.locator('.school-check-feedback').innerText();
    await transfer.locator('.school-b4-task-chooser summary').press('Enter');
    await transfer.getByRole('link', {name: second}).press('Enter');
    await transfer.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
    assert(await revise.getByRole('radio', {name: 'Glucose', exact: true}).isChecked());
    assert.equal(await revise.locator('.school-check-feedback').innerText(), reviseFeedback);
    await transfer.close();
  }

  const legacy = await browser.newPage();
  await legacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({step: 0, open: true, selected: 'Glucose', correct: false, feedback: 'Incorrect.', draft: 'My old draft', notes: {0: ['My old note']}})), key);
  await legacy.goto(url);
  assert.equal(await legacy.locator('.school-check input:checked').count(), 0, 'Earlier Learn answers are not Revise attempts');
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
    await checkCurrentRoute(capture, 'Revise', 'Learn');
    const panel = capture.locator('.school-check');
    await panel.getByRole('heading', {name: first}).waitFor();
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} initial page overflow`);
    await capture.screenshot({path: `/tmp/narajos-respiration-${name}-question.png`, fullPage: true});
    await panel.getByRole('radio', {name: 'Oxygen', exact: true}).check();
    await panel.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} feedback page overflow`);
    await capture.screenshot({path: `/tmp/narajos-respiration-${name}-feedback.png`, fullPage: true});
    await capture.addScriptTag({content: axe.source});
    const violations = await capture.evaluate(async () => (await window.axe.run({runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']}})).violations.filter(rule => ['serious', 'critical'].includes(rule.impact)).map(rule => ({id: rule.id, targets: rule.nodes.map(node => node.target)})));
    assert.deepEqual(violations, [], `${name} feedback accessibility`);
    await capture.goto(url + '&route=learn');
    await checkCurrentRoute(capture, 'Learn', 'Revise');
    await capture.close();
  }
  const glossary = await browser.newPage({viewport: {width: 390, height: 844}});
  for (const n of [3, 4]) {
    await glossary.goto(url + '&task=' + n);
    const card = glossary.locator('.school-check');
    await card.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
    const term = card.locator('button.context-vocabulary-term[data-vocabulary-term="gcse-anaerobic-respiration"]');
    await term.press('Enter');
    const dialog = glossary.locator('dialog.vocabulary-panel[open]');
    await dialog.locator('.vocabulary-meaning').waitFor();
    await glossary.keyboard.press('Escape');
    assert(await term.evaluate(el => el === document.activeElement), 'Closing the glossary returns keyboard focus');
    await glossary.addScriptTag({content: axe.source});
    const violations = await glossary.evaluate(async () => (await window.axe.run({runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']}})).violations.filter(rule => ['serious', 'critical'].includes(rule.impact)).map(rule => rule.id));
    assert.deepEqual(violations, [], `Task ${n} hint accessibility`);
  }
  await glossary.close();
  assert.deepEqual(errors, []);
  console.log('Respiration Revise direct links, feedback, support, restoration, legacy work, routes and responsive checks passed.');
} finally { await browser.close(); server.close(); }
