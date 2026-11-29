import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {})});
const url = base + '/science-catch-up/lesson/?topic=salt-electrolysis&year=10';
const key = 'narajos.catchup.v1.10.salt-electrolysis';
const first = 'Why does solid sodium chloride not conduct electricity?';
const second = 'In molten sodium chloride, where do sodium ions move?';
const answers = [
  'Its ions cannot move through the solid.', 'To the negative electrode.', 'Chlorine.',
  'Water is present and can supply hydrogen.',
  'Hydrogen at the negative electrode and chlorine at the positive electrode.', 'Copper.', 'Oxygen.'
];
const errors = [];
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.install();
  await page.goto(url + '&route=revise&task=1');
  const card = page.locator('.school-check');
  const feedback = card.locator('.school-check-feedback');
  const reteach = card.locator('.school-b4-teaching');
  await card.getByRole('heading', {name: first}).waitFor();
  assert.equal(await card.getByText('Reteach', {exact: true}).count(), 1);
  assert(await card.getByRole('button', {name: 'Hint', exact: true}).isEnabled());
  assert(!(await card.getByRole('button', {name: 'Help (shows answer explanation)'}).isVisible()));
  const wrong = card.getByRole('radio', {name: 'It has no ions.', exact: true});
  await wrong.check();
  await reteach.locator('summary').press('Enter');
  await reteach.getByRole('button', {name: 'Return to question'}).press('Enter');
  assert(await wrong.isChecked(), 'Reteach preserves the selected response');
  assert(await card.getByRole('heading', {name: first}).evaluate(e => e === document.activeElement), 'Returning focuses the question');
  await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  const incorrect = await feedback.innerText();
  assert.match(incorrect, /not quite.*contains ions/i);
  await page.locator('.school-b4-task-chooser summary').press('Enter');
  await page.getByRole('link', {name: second, exact: true}).press('Enter');
  await page.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await wrong.isChecked());
  assert.equal(await feedback.innerText(), incorrect, 'Back restores answer and feedback');
  await card.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
  assert(!(await card.getByRole('button', {name: 'Help (shows answer explanation)'}).isVisible()));
  await page.clock.fastForward(10000);
  await card.getByRole('button', {name: 'Help (shows answer explanation)'}).press('Enter');
  assert.match(await card.locator('.school-b4-help').innerText(), /ions cannot move/i);
  assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0, 'Help is not a checked answer');
  assert(await wrong.isChecked());
  await card.getByRole('radio', {name: answers[0], exact: true}).check();
  await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  assert.match(await feedback.innerText(), /fixed positions/i);
  const praise = feedback.locator('[data-learning-feedback="correct"]');
  assert.equal(await praise.count(), 1, 'Checked success uses shared feedback');
  const expected = await page.evaluate(() => {
    const template = document.createElement('template');
    template.innerHTML = window.KeystoneFeedback.markup('correct', {key: 'salt-electrolysis:1'});
    return template.content.textContent.trim();
  });
  assert.equal((await praise.innerText()).trim(), expected);
  assert.doesNotMatch(await feedback.innerText(), /correct (with support|after help|after another try)/i);
  assert.equal(await card.locator('.school-b4-help').innerText(), '', 'Checked success closes the revealed Help explanation');
  await page.reload();
  assert(await card.getByRole('radio', {name: answers[0], exact: true}).isChecked());
  assert.equal(await praise.getAttribute('data-feedback-animate'), null, 'Restored praise does not replay');
  assert.equal(await card.locator('.school-b4-help').innerText(), '', 'Reloaded success keeps Help closed');
  await card.getByRole('button', {name: 'Continue', exact: true}).press('Enter');
  await card.getByRole('heading', {name: second}).waitFor();
  await page.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  await card.getByRole('button', {name: 'Try again', exact: true}).press('Enter');
  assert(await card.getByRole('radio', {name: answers[0], exact: true}).isChecked());
  await page.goto(url + '&route=learn');
  assert(await page.getByText('Mobile ions', {exact: true}).first().isVisible(), 'Existing teaching remains accessible');
  await page.goto(url + '&route=challenge');
  assert(await page.getByRole('heading', {name: 'Site in development'}).isVisible());
  await page.getByRole('link', {name: 'Back to Revise'}).press('Enter');
  await card.getByRole('heading', {name: first}).waitFor();
  await page.close();

  const complete = await browser.newPage();
  for (let n = 1; n <= answers.length; n++) {
    await complete.goto(url + '&route=revise&task=' + n);
    const task = complete.locator('.school-check');
    await task.getByRole('radio', {name: answers[n - 1], exact: true}).check();
    await task.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    assert.equal(await task.locator('[data-learning-feedback="correct"]').count(), 1, `Task ${n} checks the expected answer`);
  }
  assert(await complete.locator('.school-check').getByRole('button', {name: 'Return to C4 revision'}).isVisible());
  const record = await complete.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  assert.notEqual(record.done, true, 'Revise does not mark Learn complete');
  assert.equal(Object.keys(record.electrolysisRevise.tasks).length, answers.length);
  await complete.close();

  const blocked = await browser.newPage();
  await blocked.addInitScript(key => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(name, value) {
      if (name === key) throw new Error('blocked');
      return original.call(this, name, value);
    };
  }, key);
  await blocked.goto(url + '&route=revise&task=1');
  await blocked.locator('.school-check').getByRole('radio', {name: 'It has no ions.', exact: true}).check();
  assert.match(await blocked.locator('.school-storage-note').innerText(), /could not be saved/i);
  await blocked.locator('.school-b4-task-chooser summary').press('Enter');
  await blocked.getByRole('link', {name: second, exact: true}).press('Enter');
  await blocked.locator('.school-current-stage').getByRole('button', {name: 'Back', exact: true}).press('Enter');
  assert(await blocked.locator('.school-check').getByRole('radio', {name: 'It has no ions.', exact: true}).isChecked(), 'In-page draft survives blocked storage');
  let warning = '';
  blocked.once('dialog', async dialog => { warning = dialog.message(); await dialog.dismiss(); });
  await blocked.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Learn', exact: true}).click();
  assert.match(warning, /could not be saved.*lose/i, 'Leaving an unsaved response warns of actual loss');
  assert(await blocked.locator('.school-check').getByRole('radio', {name: 'It has no ions.', exact: true}).isChecked(), 'Cancelling navigation retains the draft');
  await blocked.close();

  for (const [n, term, answer] of [[2, 'gcse-ion', 'negative electrode'], [6, 'gcse-reactivity-series', 'copper']]) {
    const glossary = await browser.newPage();
    await glossary.goto(url + '&route=revise&task=' + n);
    const task = glossary.locator('.school-check');
    assert.equal(await task.locator(`button.context-vocabulary-term[data-vocabulary-term="${term}"]`).count(), 0, 'No glossary link reveals support before Hint');
    await task.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
    const entry = task.locator(`button.context-vocabulary-term[data-vocabulary-term="${term}"]`);
    await entry.press('Enter');
    const dialog = glossary.locator('dialog.vocabulary-panel[open]');
    const meaning = dialog.locator('.vocabulary-meaning');
    await meaning.waitFor();
    assert(!(await meaning.innerText()).toLowerCase().includes(answer), 'Glossary definition does not reveal the answer');
    await glossary.keyboard.press('Escape');
    assert(await entry.evaluate(e => e === document.activeElement), 'Glossary close restores keyboard focus');
    assert.equal(await task.locator('[data-learning-feedback="correct"]').count(), 0);
    await glossary.close();
  }

  for (const [n, term, choice] of [[2, 'gcse-ion', 'To the positive electrode.'], [6, 'gcse-reactivity-series', 'Hydrogen.']]) {
    const phone = await browser.newPage({viewport: {width: 320, height: 760}, hasTouch: true, isMobile: true});
    await phone.goto(url + '&route=revise&task=' + n);
    const task = phone.locator('.school-check');
    const selected = task.getByRole('radio', {name: choice, exact: true});
    await selected.tap();
    await task.getByRole('button', {name: 'Hint', exact: true}).tap();
    const entry = task.locator(`button.context-vocabulary-term[data-vocabulary-term="${term}"]`);
    const box = await entry.boundingBox();
    assert(box && box.width >= 44 && box.height >= 44, `Task ${n} glossary touch target is at least 44px in each dimension`);
    await entry.tap();
    const panel = phone.locator('dialog.vocabulary-panel[open]');
    await panel.locator('.vocabulary-meaning').waitFor();
    await panel.getByRole('button', {name: 'Close word help'}).tap();
    assert(!(await panel.isVisible()), 'Touch closes the glossary');
    assert(await selected.isChecked(), 'Opening and closing the glossary preserves the response');
    assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'Glossary hint reflows on a narrow phone');
    await phone.close();
  }

  // The same stable topic URL works in both year contexts. Learn is the
  // default; an explicit task link opens the exact Revise question.
  for (const year of [10, 11]) for (const [width, height] of [[1280, 900], [390, 844]]) {
    const routePage = await browser.newPage({viewport: {width, height}});
    const routeUrl = base + '/science-catch-up/lesson/?topic=salt-electrolysis&year=' + year;
    await routePage.goto(routeUrl);
    const routes = routePage.getByRole('navigation', {name: 'Learning routes'});
    assert.equal(await routes.getByRole('link', {name: 'Learn', exact: true}).getAttribute('aria-current'), 'page');
    assert(await routePage.getByText('Mobile ions', {exact: true}).first().isVisible());
    const topic = routePage.getByRole('link', {name: 'GCSE Chemistry · C4'}).first();
    assert.match(await topic.getAttribute('href'), /^\/gcse\/#topic-c4$/);
    assert(await routePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `Year ${year} Learn reflows`);
    await routePage.goto(routeUrl + '&task=2');
    const task = routePage.locator('.school-check');
    await task.getByRole('heading', {name: second}).waitFor();
    assert.equal(await routes.getByRole('link', {name: 'Revise', exact: true}).getAttribute('aria-current'), 'page');
    assert.match(routePage.url(), /[?&]route=revise(?:&|$)/, 'An active task URL names its route');
    await routePage.locator('.school-b4-task-chooser summary').press('Enter');
    const firstTaskLink = routePage.getByRole('link', {name: first, exact: true});
    assert.match(await firstTaskLink.getAttribute('href'), /[?&]route=revise(?:&|$)/, 'A copyable task link names its route');
    assert.match(await firstTaskLink.getAttribute('href'), /[?&]task=1(?:&|$)/);
    assert(await routePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `Year ${year} Revise reflows`);
    await routes.getByRole('link', {name: 'Challenge (in development)', exact: true}).click();
    await routePage.getByRole('heading', {name: 'Site in development'}).waitFor();
    assert.equal(await routes.getByRole('link', {name: 'Challenge (in development)', exact: true}).getAttribute('aria-current'), 'page');
    const routeTargets = await routes.getByRole('link').evaluateAll(links => links.map(link => {
      const {top, width, height} = link.getBoundingClientRect();
      return {top, width, height};
    }));
    assert.equal(routeTargets.length, 3);
    assert(routeTargets.every(({top, width, height}) => top === routeTargets[0].top && width >= 44 && height >= 44),
      'The route group stays on one row with touch-sized links');
    assert.match(await routePage.getByRole('link', {name: 'GCSE Chemistry · C4'}).last().getAttribute('href'), /^\/gcse\/#topic-c4$/);
    await routePage.getByRole('link', {name: 'Back to Revise'}).click();
    await routePage.locator('.school-check').getByRole('heading', {name: first}).waitFor();
    await routePage.goto(routeUrl + '&task=999');
    assert.equal(await routes.getByRole('link', {name: 'Learn', exact: true}).getAttribute('aria-current'), 'page', 'Invalid task-only entry opens Learn');
    await routePage.close();
  }
  assert.deepEqual(errors, []);
  console.log('Electrolysis Revise support, feedback, restoration, routes and all seven answers passed.');
} finally { await browser.close(); server.close(); }
