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
  await page.goto(base + '/gcse/#lesson-b1-osmosis', {waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('#qf').count(), 1, 'Existing direct link opens a lesson');
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  // Use real question objects without altering their fields or content. Keep a next
  // question in the queue so Help-only continuation can be exercised.
  async function load(topic, concept, prompt) {
    await page.evaluate(({topic, concept, prompt}) => window.__k.ev(`LIVE=null; RV=null; L.over=false; L.rvMode=false; L.t=${JSON.stringify(topic)}; L.c=DATA[L.t].byId[${JSON.stringify(concept)}]; L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)}), DATA.b1.byId.cells.qs[0]]; L.i=0; L.total=2; L.first=new Map(); L.retried=new Set(); L.corrections=new Set(); L.answerReveals=new Set(); L.past=[]; L.phase="q"; showQ()`), {topic, concept, prompt});
    assert.equal(await page.locator('#qf').count(), 1);
  }
  const tapGraph = 'A student plotted her osmosis results. Tap the anomalous result.';
  const numeric = 'Use the line of best fit. At what sugar concentration is there no change in the mass of the potato?';
  const rootHair = 'Root hair cells grow underground. Why do they have no chloroplasts?';
  const hint = () => page.getByRole('button', {name:'Hint', exact:true});
  const help = () => page.getByRole('button', {name:'Help (reveals and explains the answer)', exact:true});
  const checkChloroplastLookup = async allowed => {
    await page.getByRole('button', {name:'Word help', exact:true}).press('Enter');
    const panel = page.locator('dialog.vocabulary-panel[open]');
    await panel.getByRole('searchbox', {name:'Find a science term'}).fill('chloroplast');
    assert.equal(await panel.getByRole('button', {name:'Chloroplast', exact:true}).count(), allowed ? 1 : 0, 'Answer-bearing word help follows assessment state');
    await panel.getByRole('button', {name:'Close word help'}).press('Enter');
  };
  const useHelp = async () => {
    assert(await hint().isVisible());
    await hint().press('Enter');
    assert(!(await help().isVisible()));
    await page.clock.fastForward(9999);
    assert(!(await help().isVisible()), 'Help waits ten seconds after Hint');
    await page.clock.fastForward(1);
    assert(await help().isVisible());
    await help().tap();
    assert(await page.locator('#helpbox').isVisible());
  };
  const onePrimaryContinue = async () => {
    const buttons = page.getByRole('button', {name:'Continue', exact:true});
    assert.equal(await buttons.count(), 1, 'There is one Continue action');
    assert(await buttons.isVisible());
    assert.match(await buttons.getAttribute('class'), /\bprimary\b/, 'Continue is prominent');
  };
  for (const draft of ['', '0.']) {
    await load('b1','osmosis2',numeric);
    await page.evaluate(() => window.__k.ev('L.run=4'));
    if (draft) await page.locator('#numin').fill(draft);
    await useHelp();
    await onePrimaryContinue();
    assert.match(await page.locator('#hintbox').innerText(), /dashed line crosses the 0% line/i);
    assert.equal(await page.locator('#numin').inputValue(), draft, 'Help preserves empty or partial draft');
    assert.equal(await page.evaluate(() => window.__k.L().first.size), 0, 'Help is not a checked answer');
    assert(await page.evaluate(() => window.__k.L().answerReveals.has(window.__k.L().cur.q0)), 'Help records the reveal');
    assert.equal(await page.evaluate(() => window.__k.L().run), 0, 'Help resets the independent success streak');
    await page.getByRole('button', {name:'Continue', exact:true}).press('Enter');
    assert.equal(await page.evaluate(() => window.__k.L().first.size), 0, 'Continuing after Help does not credit an answer');
    assert.equal(await page.evaluate(() => window.__k.L().answerReveals.size), 1, 'Reveal remains in history after continuing');
    assert.equal(await page.evaluate(() => window.__k.L().i), 1, 'Help-only continuation advances to the next task');
    assert.equal(await page.evaluate(() => window.__k.L().queue.length), 2, 'Help-only continuation does not force a retry');
    await page.evaluate(() => window.__k.jump(0));
    await page.locator('#numin').fill('0.4');
    await page.locator('#act').press('Enter');
    assert.equal(await page.evaluate(() => window.__k.L().first.get(window.__k.L().cur.q0)), 'revealed', 'A later correct answer retains reveal status');
    assert.equal(await page.evaluate(() => NarajosAssessment.lessonEvidence(window.__k.L()).independent), 0, 'A revealed answer earns no independent credit');
  }
  await load('b1','osmosis2',numeric);
  await page.evaluate(() => window.__k.ev('L.queue=[L.queue[0]]; L.total=1'));
  await useHelp();
  await page.getByRole('button', {name:'Continue', exact:true}).press('Enter');
  assert.match(await page.locator('main').innerText(), /No objective answers were checked/i, 'Help on the final question completes without a forced check');
  assert.match(await page.locator('main').innerText(), /Answers revealed: 1/i, 'Completion records the reveal');
  await load('b1','osmosis',tapGraph);
  await page.locator('.tgt[data-k="0"]').tap();
  await hint().press('Enter');
  assert.match(await page.locator('#hintbox').innerText(), /furthest from the line of best fit/i);
  assert.equal(await page.locator('.tgt[aria-pressed="true"]').count(), 1, 'Hint preserves selected point');
  await page.locator('#act').press('Enter');
  assert(await page.locator('#fb').isVisible());
  assert.equal(await page.locator('.tgt[data-k="4"].right').count(), 0, 'Incorrect answer does not reveal the correct point');
  await page.getByRole('button', {name:'Try this answer again'}).press('Enter');
  await page.locator('.tgt[data-k="4"]').tap();
  await page.locator('#act').press('Enter');
  assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(), 1, 'Correct retry receives shared unqualified praise');
  assert.equal(await page.evaluate(() => window.__k.L().first.get(window.__k.L().cur.q0)), 'incorrect', 'Correction does not erase first attempt');

  await load('p5','springs','Tap the anomalous result on the graph.');
  await useHelp();
  assert.match(await page.locator('#hintbox').innerText(), /furthest from the line of best fit/i);
  assert.match(await page.locator('#helpbox').innerText(), /4 N.*above the line/i, 'Spring graph Help explains its answer');

  await load('b1','cells',rootHair);
  assert(await hint().isEnabled());
  await hint().press('Enter');
  assert.match(await page.locator('#hintbox').innerText(), /what do chloroplasts do/i);
  await page.locator('input[name=a][value="2"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.match(await page.locator('#fb').innerText(), /mitochondria use glucose in respiration/i, 'Safe option-specific feedback is retained');
  assert.doesNotMatch(await page.locator('#fb').innerText(), /no light underground/i, 'Incorrect check does not reveal the correct option');
  assert.equal(await page.locator('.opt[data-i="0"].right').count(), 0);
  await checkChloroplastLookup(false);
  await page.getByRole('button', {name:'Try this answer again'}).press('Enter');
  await checkChloroplastLookup(false);
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(), 1);
  await checkChloroplastLookup(true);

  await load('b1','cells',rootHair);
  await page.getByRole('button', {name:'Reteach: Cell structures', exact:true}).press('Enter');
  const teaching = page.getByRole('dialog', {name:'Learn: Cell structures', exact:true});
  await teaching.getByRole('button', {name:'Return to question', exact:true}).press('Enter');
  await page.waitForFunction(() => window.__k.L().cur.hinted === true);
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.equal(await page.evaluate(() => window.__k.L().first.get(window.__k.L().cur.q0)), 'supported', 'Opening Reteach records a supported answer');

  await load('b1','osmosis2',numeric);
  await page.locator('#numin').fill('0.2');
  await useHelp();
  await onePrimaryContinue();
  await page.getByRole('button', {name:'Continue', exact:true}).press('Enter');
  await page.getByRole('button', {name:'Previous question'}).press('Enter');
  assert.equal(await page.locator('#numin').inputValue(), '0.2', 'Back restores the numeric draft');
  assert(await page.locator('#helpbox').isVisible(), 'Back restores the explanation');
  assert.match(await page.locator('#helpbox').innerText(), /0\.4/);

  await load('b1','cells',rootHair);
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  const praise = page.locator('#fb [data-learning-feedback="correct"]');
  const praisedText = await praise.innerText();
  await page.locator('#act').press('Enter');
  await page.getByRole('button', {name:'Previous question'}).press('Enter');
  assert(await page.locator('input[name=a][value="0"]').isChecked(), 'Back restores the checked option');
  assert(await page.locator('#fb').isVisible(), 'Back restores checked feedback');
  assert.equal(await praise.innerText(), praisedText, 'Back preserves shared praise');
  assert.equal(await praise.getAttribute('data-feedback-animate'), null, 'Back does not replay praise');

  await load('b1','cells',rootHair);
  await page.locator('input[name=a][value="2"]').press('Space');
  await page.locator('#act').press('Enter');
  await useHelp();
  await onePrimaryContinue();

  await load('b1','cells',rootHair);
  await page.locator('input[name=a][value="2"]').press('Space');
  await page.locator('#act').press('Enter');
  await page.locator('#act').press('Enter');
  await page.getByRole('button', {name:'Previous question'}).press('Enter');
  assert(await page.locator('#fb').isVisible(), 'Back restores incorrect feedback');
  await checkChloroplastLookup(false);
  await page.getByRole('button', {name:'Try this answer again'}).press('Enter');
  await checkChloroplastLookup(false);

  // An unreviewed item keeps the earlier support interface and is not falsely
  // counted as hinted when the new interaction is unavailable.
  await load('b1','osmosis','Which is the correct definition of osmosis?');
  assert.equal(await help().count(), 0, 'Unreviewed item retains legacy support');
  await page.locator('#question-help summary').press('Enter');
  assert(await page.locator('#hint').isDisabled(), 'Legacy hint is initially unavailable');
  await page.locator('#hint').evaluate(button => button.click());
  assert.equal(await page.evaluate(() => Boolean(window.__k.L().cur.hinted)), false);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Phone layout fits viewport');
  assert.deepEqual(errors, []);
  console.log('GCSE support: reviewed real questions, continuation, feedback, history and legacy flow.');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
