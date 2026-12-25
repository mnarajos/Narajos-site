import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { gcseLearnText } from '../public/assets/gcse-learn-text.js';
import { gcseLearnQuestions } from '../public/assets/gcse-learn-questions.js';
import { gcseLearnTriple } from '../public/assets/gcse-learn-triple.js';

// Static rules from the question-writing standards.
const banned = /\b(all of the above|none of the above|none of them|true or false)\b/i;
const negativeStem = /\b(NOT|EXCEPT)\b|\bWhich [^.?]*\b(is|are|does|do) not\b[^.?]*\?$/;
function check(entry, where) {
  const [prompt, answer, why, ...wrong] = entry;
  assert.equal(wrong.length, 3, where + ': needs exactly 3 wrong options');
  const labels = [answer, ...wrong.map(w => w[0])];
  assert.equal(new Set(labels).size, 4, where + ': options must differ');
  assert.ok(/\?( \([^)]*\))?$/.test(prompt), where + ': prompt is a question');
  assert.ok(!banned.test(prompt) && !negativeStem.test(prompt), where + ': no negative stems');
  labels.forEach(l => assert.ok(!/^(all|none) of/i.test(l), where + ': no all/none option'));
  for (const [label, feedback] of wrong) {
    assert.ok(feedback && feedback.length > 15, where + ': wrong option needs feedback: ' + label);
    assert.ok(!/^incorrect/i.test(feedback), where + ': feedback should not start with Incorrect');
  }
  assert.ok(why.length > 15, where + ': needs an explanation');
  const longest = Math.max(...wrong.map(w => w[0].length));
  assert.ok(answer.length <= longest + 8, where + ': correct answer must not stand out as the longest (' + answer.length + ' vs ' + longest + ')');
}
const ids = Object.keys(gcseLearnQuestions);
for (const id of ids) {
  assert.ok(gcseLearnText[id], id + ': no lesson text');
  const bank = gcseLearnQuestions[id];
  assert.equal(bank.parts.length, gcseLearnText[id].parts.length, id + ': one question per teaching part');
  check(bank.prior, id + ' prior');
  bank.parts.forEach((q, i) => check(q, id + ' part ' + i));
  check(bank.apply, id + ' apply');
}
// Triple-only parts follow the same question rules, and belong to a written lesson.
for (const [id, parts] of Object.entries(gcseLearnTriple)) {
  assert.ok(gcseLearnQuestions[id], id + ': Triple parts need a written lesson');
  parts.forEach((part, i) => { assert.equal(part.teach.length, 2, id + ' Triple teaching ' + i); assert.ok(part.hint, id + ' Triple hint ' + i); check(part.question, id + ' Triple part ' + i); });
}
console.log('Question rules passed for', ids.length, 'lessons');

// The GCSE app lists the lessons that have a written Learn page, so their Learn tab is available.
const listed = JSON.parse(/GCSE_WRITTEN_LEARN=new Set\((\[.*?\])\)/.exec(readFileSync('public/gcse/index.html', 'utf8'))[1]);
assert.deepEqual([...listed].sort(), Object.keys(gcseLearnText).sort(), 'GCSE_WRITTEN_LEARN matches the written Learn text');

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true});
try {
  // Owner's rule (23 December 2026): every Learn page has a Revise lesson with 10 to 20 questions.
  {
    const context = await browser.newContext();
    await context.addInitScript(() => { window.name = 'kstest'; });
    const page = await context.newPage();
    await page.goto(base + '/gcse/');
    const sets = JSON.parse(await page.evaluate(() => window.__k.ev("JSON.stringify(Object.keys(DATA).flatMap(t => (DATA[t].concepts || []).map(c => [t + '-' + c.id, c.qs.length])))")));
    assert.ok(sets.length > 200, 'the GCSE Revise lessons are found');
    assert.deepEqual(sets.filter(([, n]) => n < 10 || n > 20).map(([id, n]) => id + ' has ' + n), [], 'every GCSE Revise lesson has 10 to 20 questions');
    await context.close();
  }
  for (const width of [320, 1100]) {
    const page = await (await browser.newContext({viewport: {width, height: 900}})).newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    for (const id of ids) {
      const n = gcseLearnText[id].parts.length + 2;
      await page.goto(`${base}/science-catch-up/lesson/?generic=1&topic=${id}&title=T&code=B1&year=10&from=gcse`);
      await page.getByRole('heading', {name: 'Key idea'}).waitFor();
      assert.equal(await page.locator('[data-catchup-check]:not([data-triple] *)').count(), n, id + ': question count');
      assert.equal(await page.locator('[data-triple] [data-catchup-check]').count(), gcseLearnTriple[id]?.length || 0, id + ': Triple question count');
      assert.equal(await page.locator('.school-step-notes:not([data-triple] *)').count(), n - 2, id + ': teaching sections');
      const first = page.locator('[data-catchup-check]').first();
      assert.ok((await first.locator('.ks3-question-label').textContent()).startsWith('Prior learning check'), id + ' prior label');
      assert.ok(await page.getByText('Watch out').count() === 1, id + ' watch out');
      assert.equal(await page.locator('.school-completion').count(), 1, id + ' completion');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + ' overflow at ' + width);
      const frame = page.locator('.school-question-frame');
      assert.equal(await frame.count(), 1, id + ': the last two questions share one frame');
      const pair = frame.locator('[data-catchup-check]');
      assert.equal(await pair.count(), 2, id + ': frame holds two questions');
      assert.equal(await pair.nth(0).isVisible(), true, id + ': first question of the frame is shown');
      assert.equal(await pair.nth(1).isVisible(), false, id + ': second question waits');
      assert.match(await pair.nth(0).locator('.ks3-question-label').innerText(), /^Question 1 of 2$/, id + ': frame count');
      assert.match(await pair.nth(1).locator('.ks3-question-label').innerText(), /^Try it yourself 2 of 2$/, id + ': final task label');
      if (id === ids[0]) {
        const next = pair.nth(0).getByRole('button', {name: 'Continue'});
        assert.equal(await next.isVisible(), false, 'Continue waits for a correct answer');
        await pair.nth(0).locator('button[data-correct]').click(); await pair.nth(0).locator('.ks3-check-button').click();
        await next.waitFor();
        await next.click();
        assert.equal(await pair.nth(1).isVisible(), true, 'Continue shows the next question');
        assert.equal(await pair.nth(0).isVisible(), false, 'the answered question is hidden');
        await pair.nth(1).getByRole('button', {name: 'Back'}).click();
        assert.equal(await pair.nth(0).isVisible(), true, 'Back returns to the first question');
      }
      if (id === ids[0]) {
        const card = first;
        const wrong = card.locator('button[data-feedback]:not([data-correct])').first();
        await wrong.click(); await card.locator('.ks3-check-button').click();
        assert.match(await card.locator('.ks3-feedback').innerText(), /Not quite/, 'wrong answer feedback');
        await card.locator('button[data-correct]').click(); await card.locator('.ks3-check-button').click();
        assert.ok((await card.locator('.ks3-feedback').innerText()).length > 5, 'correct feedback');
        assert.ok((await card.locator('a', {hasText: 'Reteach'}).getAttribute('href')).startsWith('#'), 'reteach anchor');
      }
    }
    for (const id of ['b1-pro', 'c6-rate', 'p5-newton3']) {
      const [t, c] = [id.split('-')[0], id.slice(id.indexOf('-') + 1)];
      await page.goto(`${base}/gcse/#subtopic-${t}-${c}?route=learn`);
      await page.locator('nav.learning-routes').waitFor();
      const learnTab = page.locator('nav.learning-routes a[data-route-icon="learn"]');
      assert.ok(!(await learnTab.innerText()).includes('In development'), id + ': Learn tab is available');
      const link = page.locator('.gcse-teaching-links a').first();
      await link.waitFor();
      assert.match(await link.getAttribute('href'), new RegExp('generic=1&topic=' + id), id + ': opens the written page');
    }
    assert.deepEqual(errors, [], 'page errors');
  }
  console.log('Question pages passed');
} finally { await browser.close(); server.close(); }
