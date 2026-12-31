import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic({supportWait:true});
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
    // Hint waits ten seconds after the question appears, greyed out, with nothing counting down.
    const waiting = page.locator('#hint');
    assert(await waiting.isDisabled(), 'Hint waits when the question appears');
    assert.equal((await waiting.innerText()).trim(), 'Hint');
    assert.equal(await waiting.getAttribute('title'), null, 'No countdown in the tooltip');
    await page.clock.fastForward(9999);
    assert(await waiting.isDisabled(), 'Hint still waits just before ten seconds');
    await page.clock.fastForward(1);
    assert(await waiting.isEnabled(), 'Hint is available after ten seconds');
  }
  const tapGraph = 'A student plotted her osmosis results. Tap the anomalous result.';
  const numeric = 'Use the line of best fit. At what sugar concentration is there no change in the mass of the potato?';
  const rootHair = 'Root hair cells grow underground. Why do they have no chloroplasts?';
  const hint = () => page.getByRole('button', {name:'Hint', exact:true});
  const help = () => page.getByRole('button', {name:'Show answer', exact:true});
  const checkChloroplastLookup = async allowed => {
    await page.getByRole('button', {name:'Glossary', exact:true}).press('Enter');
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
    assert(!(await help().isVisible()), 'Show answer waits ten seconds after Hint');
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
  // Multiple choice: Try again is the one filled action, and Continue is not offered until the answer is corrected or shown.
  assert.equal(await page.getByRole('button', {name:'Try this answer again'}).count(), 0);
  assert.equal(await page.getByRole('button', {name:'Continue', exact:true}).filter({visible:true}).count(), 0, 'A wrong answer cannot be skipped');
  await page.getByRole('button', {name:'Try again', exact:true}).press('Enter');
  assert(await page.locator('input[name=a][value="2"]').isChecked(), 'Try again keeps the earlier choice');
  assert.match(await page.locator('.opt.wrong .mark').innerText(), /Not this one/);
  await checkChloroplastLookup(false);
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(), 1);
  await checkChloroplastLookup(true);

  await load('b1','cells',rootHair);
  await page.getByRole('button', {name:'Reteach: Animal and plant cells', exact:true}).press('Enter');
  const teaching = page.getByRole('dialog', {name:'Learn: Animal and plant cells', exact:true});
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
  // Show answer on multiple choice is a recorded reveal: the answer and explanation appear, and the question returns.
  // It needs two wrong attempts, then Hint and ten seconds.
  await hint().press('Enter');
  await page.clock.fastForward(20000);
  assert(!(await help().isVisible()), 'Show answer needs two wrong attempts, not one');
  await page.locator('#act').press('Enter');
  await page.locator('input[name=a][value="1"]').press('Space');
  await page.locator('#act').press('Enter');
  await page.clock.fastForward(1);
  assert(await help().isVisible(), 'Show answer appears after two wrong attempts');
  await help().tap();
  assert.match(await page.locator('#fb').innerText(), /^Explanation/);
  assert.match(await page.locator('.opt.right').innerText(), /Correct answer/, 'Show answer gives the answer');
  assert.equal(await page.locator('.opt.right').count(), 1, 'Show answer marks the correct option');
  assert.equal(await page.locator('#fb [data-learning-feedback]').count(), 0, 'A shown answer is not praised as checked');
  assert.equal(await page.evaluate(() => NarajosAssessment.lessonEvidence(window.__k.L()).independent), 0, 'A shown answer earns no independent credit');
  assert.equal(await page.evaluate(() => window.__k.L().queue.filter(q => q.q === 'Root hair cells grow underground. Why do they have no chloroplasts?').length), 2, 'A question whose answer was shown returns');
  assert.equal(await page.getByRole('button', {name:'Try again', exact:true}).count(), 0);

  await load('b1','cells',rootHair);
  await page.locator('input[name=a][value="2"]').press('Space');
  await page.locator('#act').press('Enter');
  // A wrong multiple-choice answer stays on the question: pressing the filled action is Try again, not Continue.
  assert.equal((await page.locator('#act').innerText()).trim(), 'Try again');
  await checkChloroplastLookup(false);
  await page.locator('#act').press('Enter');
  assert(await page.locator('#fb').isHidden(), 'Try again returns to the same question');
  assert.match(await page.locator('#qf legend').innerText(), /Root hair cells/);
  await checkChloroplastLookup(false);

  // Every lesson multiple-choice question uses the agreed pattern, with its general hint where it has no reviewed one.
  const osmosisAnswer = 'Movement of water from a higher to a lower water concentration through a partially permeable membrane';
  await load('b1','osmosis','Which is the correct definition of osmosis?');
  assert.equal(await page.locator('#question-help').count(), 0, 'The "Hint and answer" fold-out is not used');
  assert.equal(await page.locator('#dk').count(), 0);
  await hint().press('Enter');
  const generalHint = await page.locator('#hintbox').innerText();
  assert(generalHint.replace(/^Hint\s*/, '').trim().length > 20, 'A general hint is shown');
  assert(!generalHint.includes(osmosisAnswer), 'The general hint does not state the answer');
  await page.clock.fastForward(20000);
  assert(!(await help().isVisible()), 'Show answer on multiple choice also needs two wrong attempts');
  await page.locator('input[name=a][value="3"]').press('Space');
  await page.locator('#act').press('Enter');
  const wrongFeedback = await page.locator('#fb').innerText();
  assert.match(wrongFeedback, /^Not quite\./);
  assert.match(wrongFeedback, /needs no energy from respiration/, 'The note about the chosen option is shown');
  assert.match(wrongFeedback, /come back at the end of the lesson/);
  assert.doesNotMatch(wrongFeedback, /Osmosis is only about water/, 'The explanation waits for a corrected or shown answer');
  assert.equal(await page.locator('.opt.right').count(), 0, 'The correct option stays hidden');
  assert.equal((await page.locator('#act').innerText()).trim(), 'Try again');
  await page.clock.fastForward(1);
  assert(!(await help().isVisible()), 'One wrong attempt is not enough for Show answer');
  await page.locator('#act').press('Enter');
  assert(await page.locator('input[name=a][value="3"]').isChecked() && await page.locator('input[name=a][value="3"]').isEnabled());
  await page.locator('input[name=a][value="0"]').press('Space');
  await page.locator('#act').press('Enter');
  assert.equal(await page.locator('#fb [data-learning-feedback]').count(), 1, 'A corrected answer is checked');
  assert.equal(await page.evaluate(() => window.__k.L().queue.filter(q => q.q === 'Which is the correct definition of osmosis?').length), 2, 'The question returns at the end');
  assert.equal((await page.locator('#act').innerText()).trim(), 'Continue');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Phone layout fits viewport');
  assert.deepEqual(errors, []);
  console.log('GCSE support: silent Hint wait, reviewed and general multiple-choice questions, Try again, continuation, feedback and history.');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
