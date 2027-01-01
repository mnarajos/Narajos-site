// Browser check for the motion graphs simulation (/teaching/simulations/motion-graphs/), AQA GCSE Physics 6.5.4.1 (Combined numbering).
// Three modes (/assets/sim-modes.js). Explore: the free drive, with no questions. Guided: four journeys, each with two predictions
// that can be skipped. Practice: five sets of questions (read, describe, calculate, area and tangents, exam traps), one graph at a time.
// The exam trap questions: Reteach from the start, Show answer 10 seconds after Hint.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/motion-graphs/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, clock = false, query = '') {
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  // Time only moves when the test moves it, so real animation frames cannot add to a journey.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  if (clock) await page.clock.install();
  await page.goto(site.base + PAGE + query); await page.waitForFunction(() => window.__motion && window.__motion.TASKS); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
// Runs the model for some seconds without waiting for real time.
const run = (page, seconds) => page.evaluate(s => { const m = window.__motion; for (let i = 0; i < s * 20; i++) m.step(.05); return { t: m.S.t, v: m.S.v, d: m.S.d }; }, seconds);
const near = (a, b) => Math.abs(a - b) < .6;
const pressed = page => page.locator('#sim-modes [aria-pressed="true"]').getAttribute('data-sim-mode');
const now = page => page.locator('#sim-now').innerText();
try {
  for (const width of [320, 390, 1280]) {
    const page = await open(width);
    // ---- Explore: the address with no mode. The free drive, and nothing asks for an answer. ----
    assert.equal(await pressed(page), 'explore', 'a plain address opens in Explore');
    assert.match(await now(page), /^Explore: Press Speed up, Hold speed or Brake\. Watch both graphs as the car moves\.$/);
    assert.equal(await page.locator('#modes').isHidden(), true, 'the sets of questions belong to Practice');
    assert.equal(await page.locator('#predict').innerText(), '', 'no journey to choose and nothing to predict');
    assert.deepEqual(await page.locator('#ctl button').allInnerTexts(), ['Speed up', 'Hold speed', 'Brake', 'Pause', 'Start again'], 'every button says what it does');
    assert.equal(await page.locator('#ask').isHidden() && await page.locator('#work').innerText() === '', true, 'Explore never asks a question');
    // Speed up, hold, brake to rest, and the distance then stays the same.
    await page.click('#ctl [data-act="up"]'); let s = await run(page, 5); assert.ok(near(s.v, 10) && near(s.d, 25), JSON.stringify(s));
    await page.click('#ctl [data-act="hold"]'); s = await run(page, 4); assert.ok(near(s.v, 10) && near(s.d, 65), JSON.stringify(s));
    await page.click('#ctl [data-act="brake"]'); s = await run(page, 4); assert.ok(near(s.v, 0) && near(s.d, 77.5), JSON.stringify(s));
    s = await run(page, 20); assert.ok(near(s.t, 20) && near(s.d, 77.5), 'stops at 20 s'); assert.equal(await page.locator('#ctl [data-act="up"]').isDisabled(), true);
    await fits(page, 'free drive ' + width);
    // Pause works as soon as the car is moving.
    await page.click('[data-run="again"]'); await page.click('#ctl [data-act="up"]'); assert.equal(await page.locator('[data-run="pause"]').isDisabled(), false);

    // ---- Guided: each journey, predicting one graph at a time ----
    await page.click('button[data-sim-mode="guided"]');
    assert.match(page.url(), /\?mode=guided$/, 'the mode is kept in the address');
    assert.match(await now(page), /^Guided: Choose a journey\. Predict the shape of each graph\. Then press Drive it\. You can skip the predictions\.$/);
    assert.equal(await page.locator('.areas [data-task]').count(), 4, 'four journeys; the free drive is Explore');
    assert.equal(await page.locator('#ctl button').count(), 0, 'a journey drives itself');
    const names = await page.evaluate(() => window.__motion.PT.map(p => p.name));
    for (const [i, v, d, dist, speed] of [[0, 'up', 'steeper', 36, 12], [1, 'flat', 'line', 60, 10], [2, 'down', 'levels', 50, 0], [3, 'zero', 'flat', 40, 0]]) {
      await page.click(`.areas [data-task="${i}"]`); assert.equal(await page.locator('.shape[data-shape="d"]').count(), 0);
      assert.match(await page.locator('#predict .q').innerText(), /^Predict: which shape will the velocity–time graph be\?$/);
      assert.equal(await page.locator('#predict [data-skip]').innerText(), 'Skip the predictions');
      await page.click(`[data-shape="v"][data-key="${v}"]`); assert.equal(await page.locator('.shape[data-shape="v"]').count(), 0);
      await page.click(`[data-shape="d"][data-key="${d}"]`); await page.click('#predict [data-go]');
      const s = await run(page, 6.2); assert.ok(near(s.d, dist) && near(s.v, speed), `journey ${i}: ${JSON.stringify(s)}`);
      assert.match(await page.locator('#pfb').innerText(), /Both predictions correct/); await fits(page, 'drive ' + width);
      // the one filled button after a journey names where it goes
      assert.deepEqual(await page.locator('#result button').allInnerTexts(), ['Drive it again', i < 3 ? 'Next journey: ' + names[i + 1] : 'Go to Practice']);
    }
    // A journey can be driven without predicting: the graphs are explained, and nothing is marked.
    await page.click('.areas [data-task="1"]'); await page.click('#predict [data-skip]'); await run(page, 6.2);
    assert.match(await page.locator('#pfb').innerText(), /^What the graphs show/); assert.equal(await page.locator('#verdict').isHidden(), true);
    assert.doesNotMatch(await page.locator('#pfb').innerText(), /[✓✗]|correct/i);
    await page.click('.areas [data-task="3"]'); await page.click('[data-shape="v"][data-key="zero"]'); await page.click('[data-shape="d"][data-key="flat"]'); await page.click('#predict [data-go]'); await run(page, 6.2);

    // ---- Practice: five sets of questions ----
    await page.click('#result [data-way="practice"]');
    assert.equal(await pressed(page), 'practice'); assert.match(page.url(), /\?mode=practice$/);
    assert.match(await now(page), /^Practice: Choose a set of questions\. Answer the questions in order\.$/);
    assert.deepEqual(await page.locator('#modes button').evaluateAll(bs => bs.map(b => b.dataset.mode)), ['read', 'describe', 'calc', 'higher', 'traps']);
    assert.equal(await page.locator('#scenefig').isHidden() && await page.locator('#ctl button').count() === 0, true, 'the car is not on screen with the question sets');
    // The first four sets: every step of every graph, with one graph on screen and a wrong answer first.
    for (const stage of ['read', 'describe', 'calc', 'higher']) {
      await page.click(`[data-mode="${stage}"]`);
      const items = await page.evaluate(m => window.__motion.STAGES[m].map(it => ({ title: it.title, steps: it.steps.map(x => ({ ans: x.ans, right: x.opts && x.opts.findIndex(o => !o[1]), wrong: x.opts && x.opts.findIndex(o => o[1]) })) })), stage);
      for (const [n, it] of items.entries()) {
        for (const step of it.steps) {
          assert.equal(await page.locator('.pic:visible').count(), 1, `${stage} ${n}: one graph`);
          if (step.ans === undefined) { await page.click(`[data-pick="${step.wrong}"]`); assert.ok(await page.locator('#wfb.bad').isVisible()); await page.click(`[data-pick="${step.right}"]`); }
          else { await page.fill('#wn', '999'); await page.click('[data-check]'); assert.ok(await page.locator('#wfb.bad').isVisible()); await page.fill('#wn', String(step.ans)); await page.press('#wn', 'Enter'); }
          assert.ok(await page.locator('#wfb.good').isVisible(), `${stage} ${n}: ${it.title}`);
          assert.doesNotMatch(await page.locator('#work').innerText(), /[⟦⟧]/); await fits(page, `${stage} ${width}`);
        }
        if (n < items.length - 1) await page.click('#work [data-item="1"]');
      }
      assert.match(await page.locator('#work [data-next]').innerText(), /^Next set: /, 'the way on from a finished set is named');
    }
    // The last set is the exam trap questions.
    await page.click('#work [data-next]');
    assert.equal(await page.locator('#modes [data-mode="traps"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#ask').isVisible(), true);
    assert.match(await page.locator('#tasks .n').innerText(), /^Exam traps · Question 1 of 12$/);
    assert.equal(await page.locator('#tasks [data-area]').count(), 0, 'the exam trap questions are one list, with no sets inside the set');
    await fits(page, 'traps ' + width);
    await page.context().close();
  }
  // The answers agree with the graphs they are read from.
  const check = await open(390);
  const bad = await check.evaluate(() => {
    const at = (pts, t) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; if (t >= a[0] && t <= b[0]) return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } };
    return window.__motion.STAGES.read.filter(it => at(it.graph.pts, +/at (\d+)\s+s/.exec(it.title)[1]) !== it.steps[1].ans).map(it => it.title);
  });
  assert.deepEqual(bad, []); await check.context().close();
  // The questions.
  const page = await open(390, true, '?mode=practice'); await page.click('#modes [data-mode="traps"]');
  const tasks = await page.evaluate(() => window.__motion.TASKS.map(t => ({ id: t.id, area: t.area, type: t.type, ans: t.ans, opts: t.opts && t.opts.map(o => ({ ok: !!o.ok, t: o.t, fb: o.fb })), teach: !!window.__motion.TEACH[t.id] })));
  // One list: reading the graph, then calculating, then the Higher tier questions, which say so.
  {
    const ordered = ['core', 'further', 'higher'].flatMap(area => tasks.filter(x => x.area === area));
    assert.equal(ordered.length, 12);
    for (const [n, t] of ordered.entries()) {
      const q = page.locator('#tasks'); assert.ok(t.teach, t.id);
      assert.equal(await q.locator('.n').innerText(), `Exam traps · Question ${n + 1} of 12${t.area === 'higher' ? ' · Higher tier' : ''}`, t.id);
      assert.ok(await q.locator('#qfig polyline').count() === 1, t.id + ': has its graph');
      await q.locator('.rt-row [data-act="hint"]').click();
      if (t.type !== 'written') { const ans = q.locator('.rt-ans'); assert.equal(await ans.isVisible(), false); await page.clock.fastForward(10200); assert.ok(await ans.isVisible(), t.id + ': Show answer 10 s after Hint'); }
      if (t.type === 'mcq') {
        assert.equal(t.opts.length, 4); assert.equal(t.opts.filter(o => o.ok).length, 1);
        const wrong = t.opts.findIndex(o => !o.ok); await q.locator(`.opt:has(input[value="${wrong}"])`).click(); await q.locator('[data-act="check"]').click(); assert.ok((await q.locator('.fb.bad').innerText()).includes(t.opts[wrong].fb));
        await q.locator(`.opt:has(input[value="${t.opts.findIndex(o => o.ok)}"])`).click();
      } else if (t.type === 'num') {
        await q.locator('#num').fill('999'); await q.locator('[data-act="check"]').click(); assert.ok(await q.locator('.fb.bad').isVisible());
        await q.locator('#num').fill(String(t.ans));
      } else await q.locator('#wr').fill('My answer');
      await q.locator('[data-act="check"]').click();
      if (t.type !== 'written') assert.ok(await q.locator('.fb.good').isVisible(), t.id); else assert.equal(await q.locator('.pts input').count(), 4);
      assert.doesNotMatch(await q.innerText(), /[⟦⟧]/, t.id + ': fractions are drawn'); await fits(page, t.id);
      await q.locator('[data-act="next"]').click();
    }
    assert.match(await page.locator('#tasks').innerText(), /Answers checked: 12 of 12/);
  }
  await page.context().close();
  // On a short phone screen the question and its answer buttons are in view, when a stage opens and after a wrong answer.
  const phone = await open(390, false, '?mode=practice'); await phone.setViewportSize({ width: 390, height: 700 });
  const inView = what => phone.evaluate(() => [...document.querySelectorAll('#work .q, #work .enter, #work .choices')].every(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; })).then(ok => assert.ok(ok, what + ': question in view'));
  for (const stage of ['read', 'describe', 'calc', 'higher']) {
    await phone.click(`[data-mode="${stage}"]`); await inView(stage);
    if (await phone.locator('#wn').count()) { await phone.fill('#wn', '999'); await phone.click('[data-check]'); }
    else await phone.click(`[data-pick="${await phone.evaluate(m => window.__motion.STAGES[m][0].steps[0].opts.findIndex(o => o[1]), stage)}"]`);
    await inView(stage + ' after a wrong answer');
  }
  // After a journey, the ticks and both graphs are on screen together.
  await phone.click('button[data-sim-mode="guided"]'); await phone.click('.areas [data-task="0"]');
  await phone.click('[data-shape="v"][data-key="up"]'); await phone.click('[data-shape="d"][data-key="line"]'); await phone.click('#predict [data-go]');
  await phone.evaluate(() => window.__motion.step(7));
  assert.ok(await phone.evaluate(() => ['#verdict', '#gv', '#gd'].every(q => { const r = document.querySelector(q).getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; })), 'verdict and both graphs in view');
  assert.match(await phone.locator('#verdict').innerText(), /✓ Velocity–time\s*✗ Distance–time/);
  await phone.context().close();
  // The way in from the list of simulations opens Explore.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  // And both motion graph lessons open Guided.
  for (const topic of ['p5-dtgraph', 'p5-vtgraph']) {
    await list.goto(site.base + `/science-catch-up/lesson/?generic=1&topic=${topic}&title=Motion%20graphs&code=P5&year=10&from=gcse`);
    await list.locator(`.hub-more a[href="${PAGE}?mode=guided"]`).first().waitFor();
  }
  // Buttons in the exam-trap questions must not drive the car.
  await list.goto(site.base + PAGE + '?mode=practice');
  await list.click('#modes [data-mode="traps"]');
  await list.locator('#tasks button').filter({hasText: /^Check$/}).first().click();
  await list.waitForTimeout(600);
  assert.deepEqual(await list.evaluate(() => { const S = window.__motion.S; return [S.run, S.t, S.v, S.d]; }), [false, 0, 0, 0]);
  // The address opens the mode it names, and Explore is the plain address.
  assert.equal(await pressed(list), 'practice');
  await list.focus('button[data-sim-mode="explore"]'); await list.keyboard.press('Enter');
  assert.equal(await pressed(list), 'explore'); assert.doesNotMatch(list.url(), /mode=/);
  assert.match((await list.locator('#readout').innerText()).replace(/\s+/g, ' ').trim(), /^velocity 0 m\/s distance 0 m$/);
  assert.deepEqual(errors, []);
  console.log('Motion graphs: Explore (free drive), four guided journeys (predicted and skipped), five practice sets with the exam trap questions, the address of each mode and the ways in checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
