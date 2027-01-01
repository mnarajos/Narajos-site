// Browser check for the falling object and parachute simulation (/teaching/simulations/falling-and-parachutes/), AQA GCSE Physics.
// Three modes (/assets/sim-modes.js). Explore: the model with no questions. Guided: one prediction, then each part of the fall
// plays whole, with no question while the skydiver falls, then its questions with the picture set to each moment (the owner's
// pattern of 1 January 2027). Practice: three sets of questions (explaining terminal velocity, the graph, exam checks).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/falling-and-parachutes/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, height = 700, motion = 'reduce', query = '') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // Time only moves when the test moves it.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(site.base + PAGE + query); await page.waitForFunction(() => window.__fall); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
const inView = (page, q, what) => page.evaluate(q => [...document.querySelectorAll(q)].every(e => { const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; }), q).then(ok => assert.ok(ok, what + ': in view'));
const pressed = page => page.locator('#sim-modes [aria-pressed="true"]').getAttribute('data-sim-mode');
const buttons = (page, q = '#work button') => page.locator(q).allInnerTexts();
const when = t => t === 0 ? 'the start' : `${t % 1 ? 'about ' : ''}${Math.round(t)} seconds`;
const time = page => page.evaluate(() => window.__fall.S.t);
// The right answer to the question on screen.
const right = page => page.evaluate(() => { const t = window.__fall, S = t.S, w = t.at[S.mode];
  const st = S.way === 'guided' ? (t.GD.guess === null ? t.PREDICT : t.GUIDED[t.GD.part].steps[t.GD.step]) : t.LISTS[S.mode][w.item].steps[w.step];
  return { opt: st.opts && st.opts.findIndex(o => !o[1]), wrong: st.opts && st.opts.findIndex(o => o[1]), ans: st.ans, line: st.line }; });
async function solve(page, what) {
  const a = await right(page);
  if (a.opt === undefined) { await page.fill('#wn', '999'); await page.click('[data-check]'); } else await page.click(`[data-pick="${a.wrong}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Not yet\.\s+\S/, what + ': a wrong answer is explained');
  await inView(page, '#work .q, #work .choices, #work .enter', what + ' after a wrong answer');
  if (a.opt === undefined) { await page.fill('#wn', String(a.ans)); await page.press('#wn', 'Enter'); } else await page.click(`[data-pick="${a.opt}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Correct/, what);
  return a;
}
try {
  // The model: nothing at the start, both terminal velocities, and never moving upwards.
  const model = await open();
  const m = await model.evaluate(() => { const t = window.__fall; return { start: t.state(0), before: t.state(19), peak: Math.max(...t.PATH.map(p => p.drag)), min: Math.min(...t.PATH.slice(1).map(p => p.v)), end: t.state(34) }; });
  assert.equal(m.start.v, 0); assert.ok(Math.abs(m.before.v - 50) < .2 && Math.abs(m.before.drag - 800) < 5);
  assert.ok(Math.abs(m.end.v - 6) < .1 && Math.abs(m.end.drag - 800) < 5); assert.ok(m.min > 0); assert.ok(m.peak > 1500);
  await model.context().close();

  for (const width of [320, 390, 1280]) {
    // ---- Explore: the address with no mode. The model runs and nothing asks for an answer. ----
    let page = await open(width);
    const now = () => page.locator('#sim-now').innerText();
    assert.equal(await pressed(page), 'explore', 'a plain address opens in Explore');
    assert.deepEqual(await page.locator('#sim-modes button b').allInnerTexts(), ['Explore', 'Guided', 'Practice']);
    assert.match(await now(), /^Explore: Press Jump\. Watch the two force arrows\. Press Open the parachute when you choose\.$/);
    assert.equal(await page.locator('#modes').isHidden(), true, 'the sets of questions belong to Practice');
    assert.deepEqual(await buttons(page), ['Jump'], 'one thing to do at the start');
    await inView(page, '#pic, [data-x="go"]', 'the model and Jump at ' + width);
    const fall = async seconds => { for (let n = 0; n < seconds / 2; n++) await page.click('[data-x="go"]'); };
    await fall(2);
    assert.deepEqual(await buttons(page), ['Fall for 2 more seconds', 'Open the parachute', 'Reset'], 'every button says what it does');
    await fall(18);
    let e = await page.evaluate(() => { const t = window.__fall; return { t: t.E.t, v: t.E.path.at(-1).v, drag: t.E.path.at(-1).drag }; });
    assert.ok(e.t === 20 && Math.abs(e.v - 50) < .3 && Math.abs(e.drag - 800) < 8, 'the first terminal velocity is 50 m/s');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /parachute closed after 20 seconds\. Velocity 50 metres per second/);
    await page.click('[data-x="open"]');   // opens the parachute and carries on
    assert.equal(await page.locator('[data-x="open"]').count(), 0, 'the parachute opens once');
    await fall(14);
    e = await page.evaluate(() => { const t = window.__fall; return { t: t.E.t, open: t.E.open, v: t.E.path.at(-1).v, min: Math.min(...t.E.path.slice(1).map(p => p.v)) }; });
    assert.ok(e.open === 20 && e.t === 36 && Math.abs(e.v - 6) < .1 && e.min > 0, 'the second terminal velocity is 6 m/s, and the skydiver never moves upwards');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /parachute open after 36 seconds\. Velocity 6 metres per second/);
    await fall(4);
    assert.match(await page.locator('#xctl').innerText(), /The model stops after 40 seconds\./);
    assert.deepEqual(await buttons(page), ['Reset']);
    await page.click('[data-x="again"]');
    assert.deepEqual(await buttons(page), ['Jump']);
    assert.equal(await page.locator('#work [data-pick], #work [data-check], #work [data-skip]').count(), 0, 'Explore never asks a question');
    await fits(page, 'explore ' + width);

    // ---- Guided: predict, then each part of the fall plays whole, then its questions ----
    await page.click('button[data-sim-mode="guided"]');
    assert.match(page.url(), /\?mode=guided$/, 'the mode is kept in the address');
    assert.match(await now(), /^Guided: Predict first\. Then press Watch the fall\. The questions come after the fall\. You can skip a question\.$/);
    assert.equal(await page.locator('[data-go]').count(), 0, 'predict before the fall');
    assert.match(await page.locator('#work .q').innerText(), /^Predict: /);
    assert.equal(await page.locator('[data-skip]').innerText(), 'Skip the prediction');
    await inView(page, '#pic', 'picture with the prediction at ' + width);
    await page.click('[data-pick="0"]');
    const parts = await page.evaluate(() => window.__fall.GUIDED.map(p => ({ go: p.go, look: p.look, from: p.from, end: p.end, to: p.steps.map(s => s.to) })));
    assert.deepEqual(parts.map(p => [p.go, p.to.length]), [['Watch the fall', 6], ['Open the parachute', 4]], 'the ten questions, in two parts');
    for (const [i, part] of parts.entries()) {
      // before the part is watched: one line says what to watch, one button plays it, and nothing asks for an answer
      assert.deepEqual(await buttons(page), [part.go], 'one button');
      assert.ok((await page.locator('#work .task').innerText()).includes(part.look), 'one line says what to watch');
      assert.equal(await time(page), part.from);
      await inView(page, '#pic, [data-go]', `part ${i + 1} before the fall at ${width}`);
      await page.click('[data-go]');
      assert.equal(await time(page), part.end, 'the whole part plays on one press');
      if (i === 0) assert.match(await page.locator('#work').innerText(), /Your prediction: .*✓/, 'the prediction is settled when the first part has been watched');
      assert.ok((await page.locator('#work').innerText()).includes(`Next: ${part.to.length} questions. The picture goes back to the moment each one asks about.`));
      assert.deepEqual(await buttons(page), ['Watch again', 'Next']);
      await page.click('[data-ask]');
      for (const [k, to] of part.to.entries()) {
        assert.equal(await page.locator('#work .n').innerText(), `Question ${k + 1} of ${part.to.length} · the picture shows ${when(to)}`);
        assert.equal(await time(page), to, 'the picture is set to the moment the question asks about');
        assert.equal(await page.locator('[data-skip]').innerText(), 'Skip this question');
        await inView(page, '#work .q, #work .choices', `guided question ${i + 1}.${k + 1} at ${width}`);
        if (k === 1) { await page.click('[data-go]'); assert.equal(await time(page), to, 'Watch again comes back to the same question'); assert.match(await page.locator('#work .n').innerText(), new RegExp(`^Question ${k + 1} of `)); }
        const a = await solve(page, `guided question ${i + 1}.${k + 1} at ${width}`);
        if (k < part.to.length - 1) assert.ok((await page.locator('#wfb').innerText()).includes(a.line), 'a right answer gives the point to remember');
      }
      // after the part's questions: what they showed, and the one filled button is the way on
      assert.equal(await page.locator('#work .done-list li').count(), part.to.length);
      assert.equal(await time(page), part.end);
      assert.deepEqual(await buttons(page), ['Watch again', 'Reset', i === 0 ? 'Next' : 'Go to Practice']);
      assert.equal(await page.locator('#work .btn.primary').count(), 1, 'one filled button');
      await fits(page, `guided part ${i + 1} at ${width}`);
      if (i === 0) await page.click('[data-part]');
    }

    // ---- Practice: three sets of questions, in any order ----
    await page.click('[data-way="practice"]');
    assert.equal(await pressed(page), 'practice'); assert.match(page.url(), /\?mode=practice$/);
    assert.match(await now(), /^Practice: Choose a set of questions\. Answer the questions in order\.$/);
    const sets = ['explain', 'graph', 'exam'];
    assert.deepEqual(await page.locator('#modes button').evaluateAll(bs => bs.map(b => b.dataset.mode)), sets);
    for (const [s, mode] of sets.entries()) {
      await page.click(`#modes [data-mode="${mode}"]`);
      const parts = await page.evaluate(m => window.__fall.LISTS[m].map(p => p.steps.length), mode);
      for (const [i, n] of parts.entries()) {
        for (let k = 0; k < n; k++) {
          assert.equal(await page.locator('#work .n').last().innerText(), `Question ${k + 1} of ${n}`);
          await solve(page, `${mode} ${i + 1}.${k + 1} at ${width}`);
        }
        await fits(page, mode + ' ' + width);
        if (i < parts.length - 1) await page.click('[data-item="1"]');
      }
      const next = page.locator('#work [data-mode]');
      if (s < sets.length - 1) assert.match(await next.innerText(), /^Next set: /, 'the way on from a finished set is named');
      else assert.equal(await next.count(), 0);
    }
    await page.context().close();
  }

  // Guided: the prediction and every question can be skipped, and a skipped question is not marked.
  let page = await open(390, 700, 'reduce', '?mode=guided');
  assert.equal(await pressed(page), 'guided', 'the address opens the mode it names');
  await page.click('[data-skip]');
  for (const n of [6, 4]) {
    await page.click('[data-go]');
    assert.doesNotMatch(await page.locator('#work').innerText(), /Your prediction/, 'a skipped prediction is not judged');
    await page.click('[data-ask]');
    for (let k = 0; k < n; k++) { assert.equal(await page.locator('#wfb').count(), 0); await page.click('[data-skip]'); }
    if (n === 6) await page.click('[data-part]');
  }
  assert.deepEqual(await buttons(page), ['Watch again', 'Reset', 'Go to Practice']);
  assert.doesNotMatch(await page.locator('#work').innerText(), /Your prediction|Not yet|Correct/);
  await page.click('[data-again]');
  assert.match(await page.locator('#work .q').innerText(), /^Predict: /, 'Reset goes back to the prediction');
  // Keyboard: the modes are buttons in one group, and the chosen one is pressed.
  await page.focus('button[data-sim-mode="practice"]'); await page.keyboard.press('Enter');
  assert.equal(await pressed(page), 'practice');
  assert.equal(await page.locator('#sim-modes').getByRole('group', { name: 'How to use this simulation' }).count(), 1);
  await page.context().close();
  page = await open(390, 700, 'reduce', '?mode=practice');
  assert.equal(await pressed(page), 'practice'); assert.equal(await page.locator('#modes').isVisible(), true);
  await page.click('button[data-sim-mode="explore"]');
  assert.doesNotMatch(page.url(), /mode=/, 'Explore is the plain address');
  await page.context().close();

  // With motion allowed the guided fall takes time, and nothing asks for an answer while the skydiver is falling.
  page = await open(390, 700, 'no-preference', '?mode=guided');
  await page.click('[data-pick="0"]');
  await page.click('[data-go]');
  await inView(page, '#pic, [data-go]', 'while falling');
  for (const steps of [10, 60, 100]) {   // 1, 7 and 17 seconds into the fall: it passes 3 and 6 seconds without stopping
    await page.evaluate(n => { for (let i = 0; i < n; i++) window.__fall.step(.05); }, steps);
    assert.equal(await page.locator('#work [data-pick], #work [data-ask], #work [data-skip]').count(), 0, 'no question and no Next during the fall');
    assert.equal(await page.locator('[data-go]').isDisabled(), true); assert.equal(await page.locator('[data-go]').innerText(), 'Falling…');
    assert.equal(await page.evaluate(() => window.__fall.S.running), true);
  }
  // Leaving in the middle of a fall and coming back starts that part of the fall again.
  await page.click('button[data-sim-mode="practice"]'); await page.click('button[data-sim-mode="guided"]');
  assert.equal(await page.locator('[data-go]').isDisabled(), false); assert.equal(await page.locator('[data-go]').innerText(), 'Watch the fall'); assert.equal(await time(page), 0);
  await page.click('[data-go]'); await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 19); assert.deepEqual(await buttons(page), ['Watch again', 'Next']);
  // Watch again from a question: the question is put away while the fall replays, then comes back.
  await page.click('[data-ask]'); await page.click('[data-skip]');
  assert.match(await page.locator('#work .n').innerText(), /^Question 2 of 6 · the picture shows 3 seconds$/);
  await page.click('[data-go]'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__fall.step(.05); });
  assert.equal(await page.locator('#work [data-pick]').count(), 0, 'the question waits while the fall replays');
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.match(await page.locator('#work .n').innerText(), /^Question 2 of 6 · the picture shows 3 seconds$/); assert.equal(await time(page), 3);
  assert.ok(await page.locator('[data-pick]').count() > 1);
  // Explore with motion: the fall can be paused, and the parachute opened, at any moment.
  await page.click('button[data-sim-mode="explore"]'); await page.click('[data-x="go"]');
  assert.deepEqual(await buttons(page), ['Open the parachute', 'Pause']);
  await page.evaluate(() => { for (let i = 0; i < 50; i++) window.__fall.step(.05); });
  await page.click('[data-x="pause"]');
  assert.deepEqual(await buttons(page), ['Carry on', 'Open the parachute', 'Reset']);
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.t) - 5) < 1e-6, 'the fall plays at twice real speed and stops where it was paused');
  await page.click('[data-x="go"]'); await page.evaluate(() => { for (let i = 0; i < 30; i++) window.__fall.step(.05); });
  await page.click('[data-x="open"]');
  assert.deepEqual(await buttons(page), ['Pause'], 'the parachute opens while the fall carries on');
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.open) - 8) < 1e-6, 'the parachute opens at the moment the button is pressed');
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.ok(await page.evaluate(() => { const t = window.__fall; return Math.abs(t.E.path.at(-1).v - 6) < .2 && t.S.running; }), 'a parachute opened early still ends at 6 m/s');
  await page.context().close();

  // The ways in: the list of simulations opens Explore, and the falling objects lessons open Guided.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  for (const topic of ['p5-terminal', 'p5-terminalgraphs']) {
    await list.goto(site.base + `/science-catch-up/lesson/?generic=1&topic=${topic}&title=Falling%20objects&code=P5&year=10&from=gcse`);
    await list.locator(`.hub-more a[href="${PAGE}?mode=guided"]`).first().waitFor();
  }
  assert.deepEqual(errors, []);
  console.log('Falling and parachutes: model, Explore, the guided fall in two parts with no question during a fall (answered, skipped and watched again), three practice sets, the address of each mode and the ways in checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
