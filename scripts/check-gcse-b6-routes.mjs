import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Independent one-based audit positions, including the Punnett-square question added after the initial alleles array
// (the two build-it squares are Q13 and Q14 and the written question is Q15, so it is Q16).
const lessons = {
  'inheritance-cross': {year:11, sets:{alleles:[2,3,4,6,7,10,11,16], traps:[2,3,12]}},
  'selection-and-variation': {year:11, sets:{evolution:[1,2,3,5,6,8], traps:[5,6,11], resist:[12,13]}},
  'prevention-and-medicines': {year:10, sets:{resist:[5,10]}}
};
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:360,height:800},hasTouch:true,reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  await context.addInitScript(() => { window.name = 'kstest'; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const state = expression => page.evaluate(code => window.__k.ev(code), expression);
  const learn = page.locator('#question-learn');
  const dialog = page.locator('#gcse-learn-dialog');
  const frame = dialog.frameLocator('iframe');
  const close = dialog.getByRole('button',{name:'Return to question',exact:true});
  async function reach(set, position) {
    await page.goto(base + '/gcse/#lesson-b6-' + set);
    const index = await state(`L.queue.indexOf(L.c.qs[${position-1}])`);
    assert(index >= 0, 'Question is available in this tier');
    await state(`L.i=${index};showQ()`);
  }
  await page.goto(base + '/gcse/#topic-b6');
  const actual = await state(`DATA.b6.concepts.flatMap(c => c.qs.flatMap((q,i) => {
    const pair = questionLearnPair("b6",c.id,q,q);
    return pair ? [[pair.id,c.id,i+1,q.tier]] : [];
  }))`);
  const expected = [];
  for (const [id,{year,sets}] of Object.entries(lessons)) {
    for (const [set, positions] of Object.entries(sets)) {
      for (const i of positions) {
        const ht = (set === 'alleles' && i === 11) || (set === 'traps' && i === 3);
        expected.push([id,set,i,ht ? 'HT' : 'F']);
      }
      const path = '/science-catch-up/lesson/?topic=' + id + '&year=' + year;
      if (set !== 'traps') {
        assert.equal(await page.locator(`a[href="${path}&from=gcse&revise=${set}"]`).count(),1);
      } else {
        const extra=page.locator('.topic-more-practice').filter({hasText:'Exam technique'});
        assert.equal(await extra.locator('a[href="#lesson-b6-traps"]').count(),1);
        assert.equal(await page.locator(`a[href="${path}&from=gcse&revise=traps"]`).count(),0);
      }
    }
  }
  assert.deepEqual(actual.sort(),expected.sort());
  const mouseModels = await state('[["alleles",10],["alleles",11],["traps",12]].map(([set,n])=>DATA.b6.byId[set].qs[n-1])');
  for (const q of mouseModels) {
    assert.match(q.q,/model/i);
    assert.match(q.q,/mouse/i);
    assert.doesNotMatch(JSON.stringify(q),/\b(eyes?|eyed|child|children|person)\b/i);
  }

  for (const [id,{year,sets}] of Object.entries(lessons)) {
    await page.goto(base + '/science-catch-up/lesson/?topic=' + id + '&year=' + year + '&route=revise');
    await page.locator('.school-b1-routes').waitFor();
    await page.locator(`.school-breadcrumb[href="/science-catch-up/?year=${year}"]`).waitFor();
    assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'), '/science-catch-up/?year='+year);
    for (const set of Object.keys(sets).filter(set=>set!=='traps')) {
      assert.equal(await page.locator(`.school-b1-routes a[href="/gcse/#lesson-b6-${set}"]`).count(),1);
    }
  }
  // The Year 10 lesson serves both B3 and B6. From B6 its breadcrumb and
  // completion lead back into B6, even when the learner previously finished it.
  await page.evaluate(() => localStorage.setItem('narajos.catchup.v1.10.prevention-and-medicines', JSON.stringify({done:true,step:99})));
  await page.goto(base+'/gcse/#topic-b6');
  await page.getByRole('link',{name:/(^|\. )Learn: Preventing transmission and testing medicines$/}).tap();
  await page.locator('.resource-breadcrumb a[href="/gcse/#topic-b6"]').waitFor();
  await page.locator('.school-completion').getByRole('link',{name:'Revise: Resistant bacteria',exact:true}).press('Enter');
  await page.waitForURL('**/gcse/#lesson-b6-resist');

  // Inherited disorders and Selective breeding have their own written Learn lessons: the topic row and Reteach open them.
  for (const [set, title] of [['disorders', 'Inherited disorders and sex determination'], ['breeding', 'Selective breeding']]) {
    await page.goto(base + '/gcse/#topic-b6');
    assert.match(await page.locator(`[data-lesson="b6-${set}"] a.hub-row-title`).getAttribute('href'), new RegExp('generic=1&topic=b6-' + set + '&'));
    await reach(set, 1);
    assert.equal(await learn.count(), 0, set + ': no question is matched to a shared lesson');
    const lessonLearn = page.locator('#lesson-learn');
    assert.equal(await lessonLearn.getAttribute('aria-label'), 'Reteach: ' + title);
    await lessonLearn.tap();
    await frame.getByRole('heading', {name: title, exact: true}).waitFor();
    await close.tap();
    await dialog.waitFor({state: 'detached'});
  }

  await page.goto(base+'/gcse/');
  await page.locator('#gear > summary').press('Enter');
  await page.getByRole('radio',{name:'Foundation only',exact:true}).check();
  await reach('alleles',3);
  const legend = page.locator('#qf legend'), input = page.locator('#numin'), feedback = page.locator('#fb');
  const prompt = await legend.innerText();
  assert.match(prompt,/What percentage of the offspring are expected to have white fur/);
  for (const checked of [false,true]) {
    const response = checked ? '25' : '37';
    await input.fill(response);
    if (checked) await page.locator('#act').press('Enter');
    const before = checked ? await feedback.innerText() : '';
    if (checked) assert.match(before,/four boxes is bb/);
    else assert(await feedback.isHidden());
    await learn.press('Enter');
    await frame.getByRole('heading',{name:'Inheritance and genetic crosses',exact:true}).waitFor();
    await frame.getByText(/expected dominant-to-recessive phenotype ratio is 3:1/).first().waitFor();
    await close.press('Enter');
    await dialog.waitFor({state:'detached'});
    assert.equal(await legend.innerText(),prompt);
    assert.equal(await state('L.tier'),'F');
    assert.equal(await input.inputValue(),response);
    if (checked) assert.equal(await feedback.innerText(),before);
    else assert(await feedback.isHidden());
    assert(await learn.evaluate(el => el === document.activeElement), 'Keyboard focus returns to the initiating button');
  }
  await reach('alleles',16);
  assert.match(await legend.innerText(),/Select every offspring box that shows a mouse with black fur/);
  await learn.tap();
  await frame.getByRole('heading',{name:'Inheritance and genetic crosses',exact:true}).waitFor();
  await close.tap();
  await dialog.waitFor({state:'detached'});
  await reach('traps',13);
  assert.match(await legend.innerText(),/Ff × ff.*probability that a child will have cystic fibrosis/);
  assert.equal(await learn.count(),0);
  await reach('resist',7);
  assert.match(await legend.innerText(),/Explain how a strain of bacteria becomes resistant/);
  assert.equal(await learn.count(),0);
  assert.deepEqual(errors,[]);
} finally {
  await browser?.close();
  server.close();
}
console.log('B6 reviewed question links, cross-topic teaching and phone returns passed.');
