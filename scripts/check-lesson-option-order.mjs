// The correct option must not sit in a predictable place in the lessons. Reads what the student
// sees: every A-level lesson Challenge choice question, the A-level Learn step questions, and a
// sample of GCSE and Key Stage 3 Learn lessons. Also checks the order is the same on every visit.
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server, base} = await servePublic();
const browser = await chromium.launch();
const spread = (name, places, most) => {
  const count = {}; places.forEach(n => { count[n] = (count[n] || 0) + 1; });
  console.log(name, places.length, JSON.stringify(count));
  assert.ok(places.length >= 20, `${name}: enough questions were read`);
  assert.ok(Math.max(...Object.values(count)) / places.length <= most, `${name}: no single place holds most correct options`);
};
try {
  const page = await browser.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${base}/alevel/`);
  const tasks = await page.evaluate(() => window.ALevelLessonChallenges.list().flatMap(([t, id]) => {
    const set = window.ALevelLessonChallenges.set(t, id);
    return set.ids.filter(k => set.tasks[k].kind === 'choice').map(k => ({t, id, task: k, answer: set.tasks[k].answer, prompt: set.tasks[k].prompt}));
  }));
  const shown = async q => {
    await page.goto(`${base}/alevel/#challenge-${q.t}-${q.id}?task=${q.task}`);
    await page.waitForFunction(p => { const host = document.createElement('div'); host.innerHTML = p; return document.querySelector('#lesson-challenge-pilot .osm-task legend')?.textContent === host.textContent; }, q.prompt);
    return page.locator('#lesson-challenge-pilot .osm-choice input').evaluateAll(inputs => inputs.map(i => i.value));
  };
  const places = [];
  for (const q of tasks) { const order = await shown(q); assert.ok(order.includes(q.answer), `${q.t}-${q.id} ${q.task}: the answer is offered`); places.push(order.indexOf(q.answer) + 1); }
  spread('A-level lesson Challenges', places, 0.5);
  const again = await shown(tasks[0]), other = await shown(tasks[1]);
  await page.reload();
  assert.deepEqual(await shown(tasks[1]), other, 'the order is the same after a reload');
  assert.deepEqual(await shown(tasks[0]), again, 'the order is the same on a second visit');

  const steps = await page.evaluate(() => {
    const out = [], seen = new Set();
    const walk = o => {
      if (!o || typeof o !== 'object' || seen.has(o)) return;
      seen.add(o);
      if (o.kind === 'choice' && Array.isArray(o.options?.[0]) && Number.isInteger(o.answer)) out.push(window.NarajosOptionOrder.stable(o.options.map(x => x[0]), o.prompt).indexOf(o.answer) + 1);
      Object.values(o).forEach(walk);
    };
    walk(window.ALevelTeachingFamilies);
    return out;
  });
  spread('A-level Learn step questions', steps, 0.5);

  const read = async url => {
    await page.goto(url);
    await page.locator('.ks3-choices button[data-correct]').first().waitFor({state: 'attached'});
    return page.locator('.ks3-choices').evaluateAll(lists => lists.map(l => [...l.querySelectorAll('button')].findIndex(b => b.hasAttribute('data-correct')) + 1).filter(Boolean));
  };
  const gcse = [...new Set(readdirSync('public/assets').filter(f => /^gcse-learn-questions-/.test(f)).flatMap(f => [...readFileSync('public/assets/' + f, 'utf8').matchAll(/["']([bcp]\d{1,2}-[a-z0-9-]+)["']\s*:/g)].map(m => m[1])))].filter((_, i) => i % 8 === 0);
  const learn = [];
  for (const id of gcse) learn.push(await read(`${base}/science-catch-up/lesson/?generic=1&topic=${id}&title=T&code=B1&year=10&from=gcse`));
  spread('GCSE Learn', learn.flat(), 0.5);
  assert.ok(new Set(learn.map(String)).size > learn.length / 2, 'GCSE Learn: lessons do not share one pattern of answers');
  await page.goto(`${base}/ks3/`);
  await page.locator('a[href*="topic="]').first().waitFor({state: 'attached'});
  const ids = await page.locator('a[href*="topic="]').evaluateAll(links => [...new Set(links.map(a => new URL(a.href).searchParams.get('topic')))]);
  const ks3 = [];
  for (const id of ids) { await page.goto(`${base}/ks3/lesson/?topic=${id}`); await page.locator('h1').first().waitFor(); await page.waitForTimeout(300); ks3.push(...await page.locator('.ks3-choices').evaluateAll(lists => lists.map(l => [...l.querySelectorAll('button')].findIndex(b => b.hasAttribute('data-correct')) + 1).filter(Boolean))); }
  spread('Key Stage 3 Learn', ks3, 0.5);
  assert.ok(ks3.filter(n => n === 3).length >= ks3.length / 6, 'Key Stage 3 Learn: the third place is used too');
  assert.deepEqual(errors, [], 'no page errors');
  console.log('PASS: correct options are spread across places in the lessons.');
} finally { await browser.close(); server.close?.(); }
