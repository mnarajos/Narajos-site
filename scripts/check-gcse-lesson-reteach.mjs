import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Every GCSE Revise lesson question offers Reteach. A question with its own reviewed teaching link keeps #question-learn.
// Any other question gets #lesson-learn, which opens the lesson's Learn page in the question dialog and returns to the question.
const lessons = [
  ['b1-pro', 'Eukaryotes, prokaryotes, and cell size'], ['b3-defence', 'Human defence systems'], ['b4-glucose', 'Uses of glucose'],
  ['b6-fossils', 'Evidence for evolution: fossils and extinction'], ['b7-adapt', null], ['c2-giantcov', 'Giant covalent structures and carbon'],
  ['c3-limiting', 'Limiting reactants'], ['c4-strong', 'Strong and weak acids'], ['c9-today', null], ['c10-waste', null],
  ['p1-resources', 'Energy resources'], ['p5-newton3', null], ['p6-types', null], ['p7-fields', 'Magnetic fields']
];
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:320,height:800}, hasTouch:true, reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  await page.addInitScript(() => { window.name = 'kstest'; });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [id, title] of lessons) {
    await page.goto(base + '/gcse/#lesson-' + id, {waitUntil:'domcontentloaded'});
    await page.locator('#qf').waitFor();
    const own = await page.locator('#question-learn').count();
    const lesson = await page.locator('#lesson-learn').count();
    assert.equal(own + lesson, 1, id + ' has exactly one Reteach button on its first question');
    const button = page.locator(own ? '#question-learn' : '#lesson-learn');
    assert.equal((await button.innerText()).trim(), 'Reteach', id + ' button says Reteach');
    await button.click();
    const dialog = page.locator('dialog#gcse-learn-dialog[open]');
    await dialog.waitFor();
    const heading = (await dialog.locator('#gcse-learn-title').innerText()).trim();
    assert(heading.startsWith('Learn: '), id + ' dialog is a Learn page: ' + heading);
    if (title && !own) assert.equal(heading, 'Learn: ' + title, id + ' opens its own lesson');
    const frame = dialog.locator('iframe');
    if (await frame.count()) {
      const src = await frame.getAttribute('src');
      assert.match(src, /returnToQuestion=1/, id + ' marks the return to the question');
      if (!own && /generic=1/.test(src)) {
        const inner = page.frameLocator('#gcse-learn-dialog iframe');
        await inner.locator('h2', {hasText: 'Key idea'}).waitFor();
        assert.equal(await inner.locator('h2', {hasText: 'Key idea'}).count(), 1, id + ' generic Learn page shows its written text');
      }
    }
    await dialog.getByRole('button', {name:'Return to question'}).click();
    assert.equal(await page.locator('#qf').count(), 1, id + ' returns to the same question');
    assert.equal(await page.locator('dialog#gcse-learn-dialog').count(), 0, id + ' dialog closes');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert(overflow <= 1, id + ' has no sideways scrolling at 320px: ' + overflow);
  }
  // Every question in the 24 mixed Exam traps sets opens the Learn page of the lesson it tests.
  // The one exception asks what the command word 'evaluate' means, which no lesson teaches.
  const traps = JSON.parse(await page.evaluate(() => window.__k.ev(`JSON.stringify(Object.keys(DATA).filter(t=>DATA[t].byId.traps).flatMap(t=>DATA[t].byId.traps.qs.map((q,i)=>{
    const at=(q.learn||'').indexOf('-'),target=at>0&&DATA[q.learn.slice(0,at)]?.byId[q.learn.slice(at+1)];
    return {topic:t,n:i+1,q:q.q,tier:q.tier,learn:q.learn||null,title:target?target.title:null,targetTier:target?target.tier||'':null,written:!!(target&&GCSE_WRITTEN_LEARN.has(q.learn))};
  })))`)));
  assert.equal(new Set(traps.map(q => q.topic)).size, 24, '24 mixed Exam traps sets');
  assert.deepEqual(traps.filter(q => !q.learn).map(q => q.q), ['In an exam question, what does the command word ‘evaluate’ mean you must do?']);
  const opened = new Set();
  for (const q of traps.filter(q => q.learn)) {
    const name = `${q.topic} exam trap ${q.n}`;
    assert(q.written, name + ': its lesson has a written Learn page');
    assert(q.targetTier !== 'HT' || q.tier === 'HT', name + ': a Foundation question does not open a Higher tier lesson');
    if (!opened.has(q.topic)) await page.goto(base + '/gcse/#lesson-' + q.topic + '-traps', {waitUntil:'domcontentloaded'});
    await page.locator('#qf').waitFor();
    await page.evaluate(i => window.__k.ev(`L.queue=[L.c.qs[${i}]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`), q.n - 1);
    const button = page.locator('#question-learn');
    assert.equal(await button.getAttribute('aria-label'), 'Reteach: ' + q.title, name);
    if (opened.has(q.topic)) continue;
    opened.add(q.topic);
    await button.click();
    const inner = page.frameLocator('#gcse-learn-dialog iframe');
    await inner.getByRole('heading', {name: q.title, exact: true}).waitFor();
    await inner.locator('h2', {hasText: 'Key idea'}).waitFor();
    await page.getByRole('button', {name: 'Return to question', exact: true}).click();
    await page.locator('#gcse-learn-dialog').waitFor({state: 'detached'});
    assert(await button.evaluate(el => el === document.activeElement), name + ': focus returns to Reteach');
  }
  // A "choose two" question stored without a pick count takes it from its answers and can be marked.
  await page.goto(base + '/gcse/?course=triple#lesson-c1-transition', {waitUntil:'domcontentloaded'});
  await page.locator('#qf').waitFor();
  await page.evaluate(() => window.__k.ev('L.queue=[L.c.qs.find(q=>q.t==="multi"&&!q.n)];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()'));
  assert.equal((await page.locator('#qf .hint').first().innerText()).trim(), 'Select 2.');
  // The options are shuffled, so tick the right answers by their stored index, not by position.
  for (const i of await page.evaluate(() => window.__k.ev('L.queue[0].a'))) await page.locator(`#qf input[name=a][value="${i}"]`).check();
  await page.locator('#act').click();
  await page.locator('#qf .opt.right').first().waitFor();
  assert.equal(await page.locator('#qf .opt.wrong').count(), 0, 'Both ticked answers are marked right');
  // Show answer on a gap question writes each word into its own box.
  await page.evaluate(() => window.__k.ev('L.queue=[L.c.qs.find(q=>q.t==="cloze")];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ();showAnswerHelp()'));
  const filled = await page.evaluate(() => window.__k.ev('Array.from(document.querySelectorAll("#qf select.gap")).every((s,g)=>s.value===L.cur.gaps[g]&&s.disabled)'));
  assert.equal(filled, true);
  assert.equal(await page.locator('#qf .dgap:not(.full)').count(), 0);
  assert.deepEqual(errors, [], 'No page errors');
  console.log('GCSE lesson Reteach: ' + lessons.length + ' lessons open their Learn page and return to the question at 320px.');
} finally {
  await browser?.close();
  server.close();
}
