import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Independent one-based positions in the 9a33b8a audit. The UI uses prompt and tier.
const approved = {
  'ruler-drop': { nervous: [8, 15] },
  'reflex-response': { nervous: [2, 4, 5, 6, 7, 9, 10, 11], traps: [1, 5, 11] },
  'glucose-control': { glucose: [1, 2, 5, 8, 9, 10, 11], traps: [3, 6, 9, 10, 2, 12] },
  'reproductive-hormones': { repro: [1, 3, 5], traps: [7] }
};
// Contraception, Treating infertility, Homeostasis and The endocrine system have their own written Learn lessons, so no question in them is
// matched to a shared lesson. The shared lesson still links to their question sets at its end.
const endLinksOnly = { 'reproductive-hormones': ['endocrine', 'contra', 'fertility'], 'reflex-response': ['homeo'] };
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, reducedMotion: 'reduce'});
  await context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  await page.addInitScript(() => { window.name = 'kstest'; });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const state = expression => page.evaluate(code => window.__k.ev(code), expression);
  // Jump within the learner's tier-filtered, ordered queue using the authored question.
  async function reach(position) {
    const index = await state(`L.queue.indexOf(L.c.qs[${position - 1}])`);
    assert(index >= 0, 'Question must be available in this tier');
    await state(`L.i = ${index}; showQ()`);
  }
  const close = page.getByRole('button', {name: 'Return to question', exact: true});
  const frame = page.frameLocator('#gcse-learn-dialog iframe');
  const dialog = page.locator('#gcse-learn-dialog');
  const learn = page.locator('#question-learn');
  await page.goto(base + '/gcse/#topic-b5');
  const actual = await state(`DATA.b5.concepts.flatMap(c => c.qs.flatMap((q,i) => {
    const pair = questionLearnPair("b5", c.id, q, q);
    return pair ? [[pair.id, c.id, i + 1, pair.focus || ""]] : [];
  }))`);
  const expected = [];
  for (const [topic, sets] of Object.entries(approved)) {
    for (const [set, positions] of Object.entries(sets)) {
      for (const i of positions) {
        const higher = (set === 'glucose' && i >= 10) || (set === 'traps' && [2,12].includes(i));
        expected.push([topic, set, i, higher ? 'higher' : '']);
      }
    }
  }
  assert.deepEqual(actual.sort(), expected.sort());

  for (const [id, sets] of Object.entries(approved)) {
    await page.goto(base + '/science-catch-up/?year=10&topic=B5');
    const yearLink = page.locator(`a[href="/science-catch-up/lesson/?topic=${id}&year=10"]`).first();
    await yearLink.click();
    await page.locator('.school-breadcrumb[href="/science-catch-up/?year=10"]').waitFor();
    assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'), '/science-catch-up/?year=10');
    const revise = new URL(page.url());
    revise.searchParams.set('route','revise');
    await page.goto(revise.href);
    await page.locator(".school-b1-routes").waitFor();
    const destinations = await page.locator('.school-b1-routes a').evaluateAll(links => links.map(a => a.getAttribute('href')));
    assert.deepEqual(destinations.sort(), [...Object.keys(sets).filter(set=>set!=='traps'), ...(endLinksOnly[id] || [])].map(set => '/gcse/#lesson-b5-' + set).sort());
  }

  const prompt = 'Required practical: some catchers watch the dropper’s hand and guess when the ruler will fall. How can this be improved?';
  for (const mode of ['touch', 'keyboard']) {
    const chosenTier = mode === 'touch' ? 'F' : 'FH';
    await page.goto(base + '/gcse/');
    await page.locator('#gear > summary').press('Enter');
    await page.getByRole('radio',{name:chosenTier==='F'?'Foundation only':'Higher',exact:true}).check();
    await page.keyboard.press('Escape');
    await page.goto(base + '/gcse/#lesson-b5-repro');
    await reach(5);
    assert.equal(await learn.getAttribute('aria-label'), 'Reteach: Hormones and the menstrual cycle');
    const activate = (control, key = 'Enter') => mode === 'touch' ? control.tap() : control.press(key);
    await page.goto(base + '/gcse/#topic-b5');
    await activate(page.getByRole('link', {name:/(^|\. )Learn: Reaction time$/}));
    await page.getByRole('heading', {name: 'Reaction time', exact: true}).waitFor();
    await activate(page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise: The nervous system and reflexes', exact: true}));
    await page.waitForURL('**/gcse/#lesson-b5-nervous');
    await reach(8);
    assert.equal(await page.getByRole('button', {name: /^Reteach:/}).count(), 1);
    assert.equal(await learn.getAttribute('aria-label'), 'Reteach: Reaction time');
    await reach(15);
    const legend = page.locator('#qf legend');
    assert((await legend.innerText()).includes(prompt));
    const before = await legend.innerText();
    assert.equal(await state('L.tier'), chosenTier);
    const first = page.locator('#p1 input[value="0"]'), second = page.locator('#p2 input[value="1"]');
    await activate(first, 'Space');
    await activate(page.locator('#act'));
    await activate(second, 'Space');
    const mark = page.locator('#p1 .right .mark');
    assert.equal(await mark.innerText(), '✓ Your answer');
    await activate(learn);
    await frame.getByRole('heading', {name: 'Reaction time', exact: true}).waitFor();
    await activate(close);
    await dialog.waitFor({state: 'detached'});
    assert.equal(await legend.innerText(), before);
    assert.equal(await state('L.tier'), chosenTier);
    assert(await first.isChecked() && await second.isChecked());
    assert.equal(await mark.innerText(), '✓ Your answer');
    assert(await second.isEnabled());
    assert(await learn.evaluate(el => el === document.activeElement));
  }
  await page.goto(base + '/gcse/#lesson-b5-glucose');
  await reach(10);
  const higherPrompt = await page.locator('#qf legend').innerText();
  assert.match(higherPrompt, /What does glucagon do/);
  const selected = page.locator('input[name=a][value="0"]');
  await selected.press('Space');
  await page.locator('#act').press('Enter');
  const feedback = await page.locator('#fb').innerText();
  assert(feedback.trim());
  await learn.press('Enter');
  await frame.getByText(/The pancreas releases glucagon\. Liver cells/).waitFor({state:'visible'});
  const higherSummary = frame.getByText('Higher Tier', {exact: true});
  async function assertHigherInView() {
    assert(await higherSummary.evaluate(el => {
      const {top, bottom} = el.getBoundingClientRect();
      return el.parentElement.open && bottom > 0 && top < innerHeight;
    }), 'The open Higher explanation is in the lesson viewport');
  }
  await assertHigherInView();
  await close.press('Enter');
  await dialog.waitFor({state:'detached'});
  assert.equal(await page.locator('#qf legend').innerText(), higherPrompt);
  assert.equal(await state('L.tier'), 'FH');
  assert(await selected.isChecked());
  assert.equal(await page.locator('#fb').innerText(), feedback);
  // The two lessons with their own Learn page: the topic row, the Learn tab and Reteach all open that page.
  for (const [set, title] of [['contra', 'Contraception'], ['fertility', 'Treating infertility']]) {
    await page.goto(base + '/gcse/#topic-b5');
    const row = page.locator(`[data-lesson="b5-${set}"] a.hub-row-title`);
    assert.match(await row.getAttribute('href'), new RegExp('generic=1&topic=b5-' + set + '&'));
    await page.goto(base + '/gcse/#lesson-b5-' + set);
    await reach(1);
    assert.equal(await learn.count(), 0, set + ': no question is matched to a shared lesson');
    const lessonLearn = page.locator('#lesson-learn');
    assert.equal(await lessonLearn.getAttribute('aria-label'), 'Reteach: ' + title);
    await lessonLearn.press('Enter');
    await frame.getByRole('heading', {name: title, exact: true}).waitFor();
    await frame.getByRole('heading', {name: 'An ethical issue', exact: true}).waitFor();
    await close.press('Enter');
    await dialog.waitFor({state: 'detached'});
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.close();
}
console.log('B5 audited routes, phone return journeys and Higher glucose feedback passed.');
