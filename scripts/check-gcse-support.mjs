import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.install();
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.goto(base + '/gcse/#lesson-b2-foodtests', {waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('#qf').count(), 1, 'Existing lesson direct link opens a question');
  const fixture = {t:'mcq', q:'Which gas is used by plants?', opts:['Carbon dioxide','Oxygen','Nitrogen'], a:0,
    why:'Carbon dioxide provides carbon for glucose.', fixed:true};
  async function load(q=fixture) {
    await page.evaluate(q => window.__k.ev(`L.queue=[${JSON.stringify(q)}]; L.i=0; L.first=new Map(); L.retried=new Set(); L.phase="q"; showQ()`), q);
  }
  const hint = () => page.getByRole('button', {name:'Hint', exact:true});
  const help = () => page.getByRole('button', {name:'Help (reveals and explains the answer)', exact:true});
  await load();
  assert(await hint().isVisible(), 'Hint is immediately visible');
  assert(await hint().isEnabled(), 'Hint is immediately available');
  assert.equal(await help().isVisible(), false, 'Help is unavailable before Hint');
  assert(await page.getByText('Reteach: lesson key ideas', {exact:true}).isVisible(), 'Lesson teaching remains accessible');
  assert.equal(await page.getByText(/I don.t know.*show me/i).count(), 0, 'No immediate reveal shortcut');
  await page.locator('input[name=a][value="1"]').tap();
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await hint().press('Enter');
  assert.match(await page.locator('#hintbox').innerText(), /question-specific hint is not yet available/i, 'Missing cues are identified honestly');
  assert(await page.locator('input[name=a][value="1"]').isChecked(), 'Hint preserves the answer');
  assert.equal(await page.locator('.opt.out').count(), 0, 'Hint does not eliminate options');
  assert.equal(await help().isVisible(), false);
  await page.clock.fastForward(9999);
  assert.equal(await help().isVisible(), false, 'Help waits ten seconds after Hint');
  await page.clock.fastForward(1);
  assert(await help().isVisible(), 'Help becomes available after ten seconds');
  await help().tap();
  assert.match(await page.locator('#qf').innerText(), /carbon dioxide provides carbon/i, 'Help explains the answer');
  assert.equal(await page.evaluate(() => window.__k.L().first.size), 0, 'Help alone does not check the question');
  await page.locator('input[name=a][value="0"]').tap();
  await page.locator('#act').tap();
  assert.equal(await page.evaluate(() => window.__k.L().first.get(window.__k.L().cur.q0)), 'revealed', 'A correct answer after Help is recorded as revealed');

  await load();
  await page.locator('input[name=a][value="1"]').press('Space');
  await page.locator('#act').press('Enter');
  assert(await page.locator('#fb').isVisible(), 'Incorrect check gives feedback');
  assert.doesNotMatch(await page.locator('#qf').innerText(), /carbon dioxide provides carbon|correct answer/i, 'Incorrect check does not reveal the answer or explanation');
  assert.equal(await page.locator('.opt[data-i="0"].right, .opt[data-i="0"].missed').count(), 0, 'Correct option is not marked after an incorrect check');
  await hint().press('Enter');
  await page.clock.fastForward(10000);
  await help().press('Enter');
  assert.equal(await page.evaluate(() => window.__k.L().first.get(window.__k.L().cur.q0)), 'incorrect', 'Help does not overwrite an incorrect check');
  assert(await page.evaluate(() => window.__k.L().answerReveals.has(window.__k.L().cur.q0)), 'Help records the answer reveal');
  await page.getByRole('button', {name:'Try this answer again'}).press('Enter');
  assert(await page.locator('input[name=a][value="1"]').isChecked(), 'Retry preserves the checked draft');
  assert(await page.locator('input[name=a][value="1"]').isEnabled(), 'Retry re-enables the draft');
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.equal(await page.locator('#fb [data-learning-feedback="corrected"]').count(), 1, 'Correct retry uses shared praise');
  await load();
  await page.locator('input[name=a][value="0"]').tap();
  await page.locator('#act').tap();
  assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(), 1, 'Checked correct answer uses shared praise');

  await load({t:'num', fig:'osmoAnom', q:'Use the line of best fit. At what sugar concentration is there no change in the mass of the potato?', a:0.4, unit:'mol/dm³', hint:'Find where the dashed line crosses the 0% line, then read down to the concentration axis.', why:'The line crosses 0% at 0.4 mol/dm³.'});
  await page.locator('#numin').fill('3');
  await hint().press('Enter');
  assert.equal(await page.locator('#numin').inputValue(), '3', 'Numeric draft survives Hint');
  assert.match(await page.locator('#hintbox').innerText(), /dashed line crosses the 0% line/i, 'Reviewed task-specific cue is shown');
  await load();
  await page.clock.fastForward(10000);
  assert.equal(await help().isVisible(), false, 'Previous question cannot unlock Help on a new question');
  await load({t:'two', q:'Choose a colour', opts:['Red','Blue'], a:0, q2:'Choose a shape', opts2:['Circle','Square'], a2:0, why:'Red and circle.'});
  await hint().press('Enter');
  await page.clock.fastForward(10000);
  assert.equal(await help().isVisible(), false, 'Unsupported first part does not fabricate an explanation');
  assert.match(await page.locator('#hintbox').innerText(), /Help is not yet available/i);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Phone layout fits viewport');
  assert.deepEqual(errors, []);
  console.log('GCSE support: Hint, delayed Help, feedback, keyboard and phone touch.');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
