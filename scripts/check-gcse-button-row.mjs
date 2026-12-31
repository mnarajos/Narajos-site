/* GCSE button row, stages 1 and 2: every Revise question type shares the multiple-choice row (Check, Hint, Show answer). */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const site = await servePublic();
const browser = await chromium.launch();
const TWO_WRONG = new Set(['mcq', 'multi', 'match', 'order', 'cloze']);
const ROW = ['two', 'pick', 'multi', 'match', 'order', 'cloze', 'num', 'short', 'sort', 'tap', 'build', 'tick', 'square'];
try {
  const context = await browser.newContext({viewport: {width: 390, height: 844}});
  const page = await context.newPage();
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.route(/^https:\/\/fonts\./, route => route.abort());
  await page.goto(site.base + '/gcse/#topic-b1');
  await page.waitForFunction(() => window.__k);
  // One lesson that holds each type (a lesson with a written-answer or paired match is skipped).
  const found = await page.evaluate(types => window.__k.ev(`(function(types){
    var out={};
    Object.keys(DATA).forEach(function(t){var T=DATA[t];if(!T||!T.byId)return;Object.keys(T.byId).forEach(function(id){
      if(T.byId[id].triple)return; /* the default course is Combined, which does not open Triple lessons */
      (T.byId[id].qs||[]).forEach(function(q){
        if(types.indexOf(q.t)<0||(q.t==="match"&&q.tp))return;
        var list=out[q.t]=out[q.t]||[];
        if(list.length<40&&!list.some(function(x){return x[1]===id;}))list.push([t,id]);});});});
    return out;})(${JSON.stringify(types)})`), ROW);
  for (const type of ROW) assert(found[type], 'a lesson holds a ' + type + ' question');
  for (const type of ROW) {
    let index = -1;
    for (const [t, c] of found[type]) {
      await page.goto(site.base + '/gcse/#lesson-' + t + '-' + c);
      await page.reload();
      await page.waitForFunction(() => window.__k && window.__k.L && window.__k.L() && window.__k.L().queue);
      index = await page.evaluate(ty => window.__k.L().queue.findIndex(q => q.t === ty && !(q.t === 'match' && q.tp)), type);
      if (index >= 0) break;
    }
    assert(index >= 0, type + ' question is in a lesson queue');
    // The test site skips the Show answer wait; turn it back on to test the real rule.
    await page.evaluate(i => { window.__ksNoSupportWait = false; window.__k.jump(i); }, index);
    await page.locator('#qf').waitFor();
    assert.equal(await page.evaluate(() => window.__k.L().cur.supportStandard), true, type + ' uses the standard row');
    assert(await page.locator('#hint').isVisible(), type + ': Hint button shown');
    assert.equal(await page.locator('#help-answer').isHidden(), true, type + ': Show answer waits for Hint');
    await page.locator('#hint').click();
    assert(await page.locator('#hintbox').isVisible(), type + ': hint appears');
    assert((await page.locator('#hintbox').innerText()).length > 20, type + ': hint has text');
    // The hint opens under the help row, beside the button that was pressed (owner decision, 24 December 2026).
    assert(await page.evaluate(() => document.querySelector('#hintbox').getBoundingClientRect().top >= document.querySelector('#hint').parentElement.getBoundingClientRect().bottom - 1), type + ': hint opens under the help row');
    // Only Check stays in the bar at the bottom of the screen, so the bar covers little of a phone (docs/course-skin-standard.md).
    assert.equal(await page.locator('#qf .actions .help-hint').count(), 0, type + ': Hint, Reteach and Show answer are not in the bar');
    assert(await page.evaluate(() => document.querySelector('#qf > .actions').getBoundingClientRect().height) <= 90, type + ': the bar holds one button');
    assert.equal(await page.locator('#help-answer').isHidden(), true, type + ': Show answer not offered straight after Hint');
    await page.evaluate(two => { const cur = window.__k.L().cur; cur.hintAt = Date.now() - 11000; if (two) cur.wrongs = 2; window.__k.ev('offerAnswer(L.cur)'); }, TWO_WRONG.has(type));
    await page.locator('#help-answer').waitFor({state: 'visible', timeout: 4000});
    // Show answer arrives later than the other help, so it takes its own line under it (owner decision, 23 December 2026).
    const line = await page.evaluate(() => { const box = el => el && !el.hidden && el.offsetParent ? el.getBoundingClientRect().toJSON() : null; const row = document.querySelector('#help-answer').parentElement; return {row: row.getBoundingClientRect().toJSON(), answer: box(document.querySelector('#help-answer')), others: [...row.querySelectorAll('.help-hint')].filter(b => b.id !== 'help-answer').map(box).filter(Boolean)}; });
    assert(line.others.every(b => line.answer.y >= b.y + b.height - 1), type + ': Show answer sits on its own line under the other help');
    assert(line.answer.width >= line.row.width - 2, type + ': Show answer spans the row');
    await page.locator('#help-answer').click();
    assert(await page.locator('#helpbox').isVisible(), type + ': answer and explanation shown');
    assert(await page.locator('#continue-help').isVisible(), type + ': Continue shown after Show answer');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, type + ': no sideways scroll');
  }
  console.log('GCSE button row: ' + ROW.join(', ') + ' share Check, Hint and Show answer.');
} finally { await browser.close(); site.server.close(); }
