// Browser check for the falling object and parachute simulation (/teaching/simulations/falling-and-parachutes/), AQA GCSE Physics.
// Two modes (/assets/sim-modes.js), a trial of the owner's decision of 1 January 2027 that a simulation is not the place for
// questions. Guided: one prediction, then each part of the fall plays whole, then its explanation, where pressing a line sets the
// picture to that moment. Explore: the model with no questions; More controls adds the weight, the parachute size and a landing goal.
// The questions are in the Revise lessons, which the page links to.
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
// Anything that asks for an answer and marks it.
const marked = page => page.locator('#work [data-check], #work input, #work textarea, #work .fb, #wfb').count();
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
    const main = () => buttons(page, '#xctl button');
    assert.equal(await pressed(page), 'explore', 'a plain address opens in Explore');
    assert.deepEqual(await page.locator('#sim-modes button').evaluateAll(bs => bs.map(b => [b.querySelector('b').textContent, b.querySelector('span').textContent])), [['Explore', 'Try the model'], ['Guided', 'Predict, watch, explain']], 'two modes, and no Practice');
    assert.match(await now(), /^Explore: Press Jump\. Watch the two force arrows\. Press Open the parachute when you choose\.$/);
    assert.deepEqual(await buttons(page), ['Jump', 'More controls'], 'Explore starts with the key controls only');
    assert.equal(await page.locator('[data-x="more"]').getAttribute('aria-expanded'), 'false');
    await inView(page, '#pic, [data-x="go"]', 'the model and Jump at ' + width);
    // two seconds at a press (reduced motion), until the fall is over
    const fall = async seconds => { for (let n = 0; n < seconds / 2 && await page.locator('[data-x="go"]').count(); n++) await page.click('[data-x="go"]'); };
    await fall(2);
    assert.deepEqual(await main(), ['Fall for 2 more seconds', 'Open the parachute', 'Reset'], 'every button says what it does');
    await fall(18);
    let e = await page.evaluate(() => { const t = window.__fall; return { t: t.E.t, v: t.E.path.at(-1).v, drag: t.E.path.at(-1).drag }; });
    assert.ok(e.t === 20 && Math.abs(e.v - 50) < .3 && Math.abs(e.drag - 800) < 8, 'the first terminal velocity is 50 m/s');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /parachute closed after 20 seconds\. Velocity 50 metres per second/);
    await page.click('[data-x="open"]');   // opens the parachute and carries on
    assert.equal(await page.locator('[data-x="open"]').count(), 0, 'the parachute opens once');
    await fall(14);
    e = await page.evaluate(() => { const t = window.__fall; return { t: t.E.t, open: t.E.open, land: t.E.land, v: t.E.path.at(-1).v, min: Math.min(...t.E.path.slice(1).map(p => p.v)) }; });
    assert.ok(e.open === 20 && e.t === 36 && e.land === null && Math.abs(e.v - 6) < .1 && e.min > 0, 'the second terminal velocity is 6 m/s, the skydiver never moves upwards, and there is no ground without More controls');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /parachute open after 36 seconds\. Velocity 6 metres per second/);
    await fall(4);
    assert.match(await page.locator('#xctl').innerText(), /The model stops after 40 seconds\./);
    assert.deepEqual(await main(), ['Reset']);
    await page.click('[data-x="again"]');
    assert.deepEqual(await main(), ['Jump']);
    assert.equal(await page.locator('#work [data-pick], #work [data-skip]').count() + await marked(page), 0, 'Explore never asks a question');
    await fits(page, 'explore ' + width);

    // ---- More controls: weight, parachute size and a landing goal. Nothing is marked. ----
    await page.click('[data-x="more"]');
    assert.match(await now(), /^Explore: Choose a weight and a parachute size\. Press Jump\. Try to land at 7 m\/s or less\.$/);
    assert.equal(await page.locator('[data-x="more"]').innerText(), 'Fewer controls'); assert.equal(await page.locator('[data-x="more"]').getAttribute('aria-expanded'), 'true');
    assert.deepEqual(await buttons(page, '[role=group][aria-label="Skydiver weight"] button'), ['600 N', '800 N', '1000 N']);
    assert.deepEqual(await buttons(page, '[role=group][aria-label="Parachute size"] button'), ['Small', 'Medium', 'Large']);
    assert.deepEqual(await page.locator('#xmore [aria-pressed="true"]').allInnerTexts(), ['800 N', 'Medium'], 'the extra controls start at the values of the simple model');
    assert.match(await page.locator('#xctl').innerText(), /Goal: land at 7 m\/s or less\. The jump starts 1200 m above the ground\.\s+Height above the ground: 1200 m/);
    // no parachute: the ground ends the fall
    await fall(40);
    assert.match(await page.locator('#xctl').innerText(), /Landed at 50 m\/s\. Too fast: a safe landing is 7 m\/s or less\.\s+The parachute did not open\./);
    assert.deepEqual(await main(), ['Reset']);
    assert.equal(await page.locator('#xmore button:disabled').count(), 6, 'the extra controls wait for Reset');
    assert.match(await page.locator('#xmore').innerText(), /Press Reset to change these\./);
    await page.click('[data-x="again"]');
    // a heavier skydiver falls faster, and is named on the picture
    await page.click('[data-x="w1000"]'); await fall(20);
    e = await page.evaluate(() => window.__fall.E.path.at(-1));
    assert.ok(Math.abs(e.v - 55.9) < .3 && Math.abs(e.drag - 1000) < 10, 'a heavier skydiver has a higher terminal velocity');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /Weight 1000 newtons down/); assert.match(await page.locator('#pic').innerHTML(), /weight 1000 N/);
    await page.click('[data-x="again"]');
    // a parachute opened in time: the steady fall is left out, and the landing is reported
    for (const [weight, chute, text] of [[800, 1, /falls at a steady 6 m\/s and lands \d+ seconds later\.\s+Landed at 6 m\/s\. A safe landing\.\s+The parachute opened \d+ m above the ground\. Try to open it lower and still land safely\./],
      [800, 0, /Landed at 8\.5 m\/s\. Too fast: a safe landing is 7 m\/s or less\./], [1000, 2, /Landed at 4\.8 m\/s\. A safe landing\./]]) {
      await page.click(`[data-x="w${weight}"]`); await page.click(`[data-x="c${chute}"]`);
      await fall(10); await page.click('[data-x="open"]'); await fall(12);
      assert.match(await page.locator('#xctl').innerText(), text, `${weight} N with parachute ${chute}`);
      assert.equal(await page.locator('#xh').count(), 0, 'the height line goes when the fall is over');
      await inView(page, '#xctl', 'the landing at ' + width);
      await page.click('[data-x="again"]');
    }
    assert.equal(await page.locator('#work [data-pick], #work [data-skip]').count() + await marked(page), 0, 'More controls asks no question');
    await fits(page, 'more controls ' + width);
    await page.click('[data-x="more"]');
    assert.ok(await page.evaluate(() => { const E = window.__fall.E; return !E.more && E.w === 800 && E.chute === 1 && E.t === 0; }), 'Fewer controls goes back to the simple model');
    assert.deepEqual(await buttons(page), ['Jump', 'More controls']);

    // ---- Guided: predict, then each part of the fall plays whole, then its explanation ----
    await page.click('button[data-sim-mode="guided"]');
    assert.match(page.url(), /\?mode=guided$/, 'the mode is kept in the address');
    assert.match(await now(), /^Guided: Predict first\. Then press Watch the fall\. The explanation comes after the fall\.$/);
    assert.equal(await page.locator('[data-go]').count(), 0, 'predict before the fall');
    assert.match(await page.locator('#work .q').innerText(), /^Predict: /);
    assert.equal(await page.locator('[data-skip]').innerText(), 'Skip the prediction');
    await inView(page, '#pic', 'picture with the prediction at ' + width);
    await page.click('[data-pick="0"]');
    const parts = await page.evaluate(() => window.__fall.GUIDED.map(p => ({ go: p.go, look: p.look, title: p.title, from: p.from, end: p.end, steps: p.steps })));
    assert.deepEqual(parts.map(p => [p.go, p.steps.length]), [['Watch the fall', 6], ['Open the parachute', 4]]);
    // the first part waits for its button: one line says what to watch, and nothing asks for an answer
    assert.deepEqual(await buttons(page), ['Watch the fall'], 'one button');
    assert.ok((await page.locator('#work .task').innerText()).includes(parts[0].look), 'one line says what to watch');
    assert.equal(await time(page), 0);
    await inView(page, '#pic, [data-go]', 'before the fall at ' + width);
    await page.click('[data-go]');
    for (const [i, part] of parts.entries()) {
      assert.equal(await time(page), part.end, 'the whole part plays on one press');
      if (i === 0) assert.match(await page.locator('#work').innerText(), /Your prediction: .*✓/, 'the prediction is settled when the first part has been watched');
      assert.equal(await page.locator('#why-h').innerText(), part.title);
      assert.deepEqual(await page.locator('.why span').allInnerTexts(), part.steps.map(s => s.line), 'the explanation, in order');
      assert.deepEqual(await page.locator('.why small').allInnerTexts(), part.steps.map(s => when(s.to)));
      assert.equal(await page.locator('.why[aria-pressed="true"]').count(), 0);
      assert.equal(await page.locator('#work [data-pick], #work [data-skip]').count() + await marked(page), 0, 'nothing is asked after the prediction');
      for (const [k, st] of part.steps.entries()) {
        await page.click(`[data-see="${k}"]`);
        assert.equal(await time(page), st.to, 'pressing a line sets the picture to its moment');
        assert.deepEqual(await page.locator('.why').evaluateAll(bs => bs.map(b => b.getAttribute('aria-pressed') === 'true').indexOf(true)), k);
        assert.equal(await page.evaluate(() => document.activeElement.dataset.see), String(k), 'the focus stays on the line');
        const box = await page.locator(`[data-see="${k}"]`).boundingBox(); assert.ok(box.height >= 44, 'a line is at least 44 px tall');
      }
      // the picture stays on screen while the lines are read
      await page.locator('.why').last().scrollIntoViewIfNeeded();
      assert.ok(await page.evaluate(() => { const r = document.querySelector('#work .pic').getBoundingClientRect(); return r.top >= -1 && r.bottom > 40; }), 'the picture stays in view beside the explanation');
      // Replay is the icon alone, with its name; it plays the whole part again
      const replay = page.locator('[data-replay]');
      assert.equal(await replay.getAttribute('aria-label'), 'Replay'); assert.equal((await replay.innerText()).trim(), '');
      await replay.click(); assert.equal(await time(page), part.end); assert.equal(await page.locator('.why[aria-pressed="true"]').count(), 0);
      assert.deepEqual(await buttons(page, '#work .nav button'), i === 0 ? ['', 'Open the parachute'] : ['', 'Reset', 'Next: Explore']);
      assert.equal(await page.locator('#work .btn.primary').count(), 1, 'one filled button, and it names where it goes');
      await fits(page, `guided part ${i + 1} at ${width}`);
      if (i === 0) await page.click('[data-part]');   // the button plays the next part
    }
    await page.click('[data-way="explore"]');
    assert.equal(await pressed(page), 'explore'); assert.doesNotMatch(page.url(), /mode=/, 'Explore is the plain address');
    // the questions are in Revise
    assert.deepEqual(await page.locator('nav.after a').evaluateAll(as => as.map(a => a.getAttribute('href'))), ['/gcse/#lesson-p5-terminal', '/gcse/#lesson-p5-terminalgraphs']);
    for (const a of await page.locator('nav.after a').all()) assert.ok((await a.boundingBox()).height >= 44, 'a Revise link is at least 44 px tall');
    await page.context().close();
  }

  // Guided: the prediction can be skipped, and a skipped prediction is not judged.
  let page = await open(390, 700, 'reduce', '?mode=guided');
  assert.equal(await pressed(page), 'guided', 'the address opens the mode it names');
  await page.click('[data-skip]'); await page.click('[data-go]');
  assert.doesNotMatch(await page.locator('#work').innerText(), /Your prediction|Not yet|Correct/);
  await page.click('[data-part]'); await page.click('[data-again]');
  assert.match(await page.locator('#work .q').innerText(), /^Predict: /, 'Reset goes back to the prediction');
  // Keyboard: the modes are buttons in one group, and the chosen one is pressed.
  await page.focus('button[data-sim-mode="explore"]'); await page.keyboard.press('Enter');
  assert.equal(await pressed(page), 'explore');
  assert.equal(await page.locator('#sim-modes').getByRole('group', { name: 'How to use this simulation' }).count(), 1);
  await page.context().close();
  // An old link to the question sets opens the model, not an error.
  page = await open(390, 700, 'reduce', '?mode=practice');
  assert.equal(await pressed(page), 'explore'); assert.deepEqual(await buttons(page), ['Jump', 'More controls']);
  await page.context().close();

  // With motion allowed the guided fall takes time, and nothing asks for an answer while the skydiver is falling.
  page = await open(390, 700, 'no-preference', '?mode=guided');
  await page.click('[data-pick="0"]');
  await page.click('[data-go]');
  await inView(page, '#pic, [data-go]', 'while falling');
  for (const steps of [10, 60, 100]) {   // 1, 7 and 17 seconds into the fall: it passes 3 and 6 seconds without stopping
    await page.evaluate(n => { for (let i = 0; i < n; i++) window.__fall.step(.05); }, steps);
    assert.equal(await page.locator('#work [data-pick], #work [data-see], #work [data-skip]').count(), 0, 'no question and no explanation during the fall');
    assert.equal(await page.locator('[data-go]').isDisabled(), true); assert.equal(await page.locator('[data-go]').innerText(), 'Falling…');
    assert.equal(await page.evaluate(() => window.__fall.S.running), true);
  }
  // Leaving in the middle of a fall and coming back starts that part of the fall again.
  await page.click('button[data-sim-mode="explore"]'); await page.click('button[data-sim-mode="guided"]');
  assert.equal(await page.locator('[data-go]').isDisabled(), false); assert.equal(await page.locator('[data-go]').innerText(), 'Watch the fall'); assert.equal(await time(page), 0);
  await page.click('[data-go]'); await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 19); assert.equal(await page.locator('.why').count(), 6);
  // Replay from a line: the lines wait while the fall replays, then the picture shows the end of the part.
  await page.click('[data-see="1"]'); assert.equal(await time(page), 3);
  await page.click('[data-replay]'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__fall.step(.05); });
  assert.equal(await page.locator('.why:not(:disabled)').count(), 0, 'the lines wait while the fall replays');
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 19); assert.equal(await page.locator('.why:disabled').count(), 0);
  // The next part plays from its button without a second press.
  await page.click('[data-part]');
  assert.equal(await page.evaluate(() => window.__fall.S.running), true); assert.ok((await page.locator('#work .task').innerText()).includes('Watch the upward arrow, then the velocity.'));
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 34); assert.equal(await page.locator('.why').count(), 4);
  // Explore with motion: the fall can be paused, and the parachute opened, at any moment.
  await page.click('button[data-sim-mode="explore"]'); await page.click('[data-x="go"]');
  assert.deepEqual(await buttons(page, '#xctl button'), ['Open the parachute', 'Pause']);
  assert.equal(await page.locator('[data-x="more"]').isDisabled(), true, 'More controls waits while the skydiver is falling');
  await page.evaluate(() => { for (let i = 0; i < 50; i++) window.__fall.step(.05); });
  await page.click('[data-x="pause"]');
  assert.deepEqual(await buttons(page, '#xctl button'), ['Carry on', 'Open the parachute', 'Reset']);
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.t) - 5) < 1e-6, 'the fall plays at twice real speed and stops where it was paused');
  await page.click('[data-x="go"]'); await page.evaluate(() => { for (let i = 0; i < 30; i++) window.__fall.step(.05); });
  await page.click('[data-x="open"]');
  assert.deepEqual(await buttons(page, '#xctl button'), ['Pause'], 'the parachute opens while the fall carries on');
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.open) - 8) < 1e-6, 'the parachute opens at the moment the button is pressed');
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.ok(await page.evaluate(() => { const t = window.__fall; return Math.abs(t.E.path.at(-1).v - 6) < .2 && t.S.running; }), 'a parachute opened early still ends at 6 m/s');
  // With More controls and motion, a landing stops the fall by itself.
  await page.click('[data-x="pause"]'); await page.click('[data-x="more"]'); await page.click('[data-x="go"]');
  await page.evaluate(() => { for (let i = 0; i < 400; i++) window.__fall.step(.05); });
  assert.ok(await page.evaluate(() => { const t = window.__fall; return !t.S.running && t.E.land && t.E.land.wait === 0 && Math.abs(t.E.path.at(-1).d - t.H0) < 3; }), 'the ground is 1200 m down');
  assert.match(await page.locator('#xctl').innerText(), /Landed at 50 m\/s\./);
  await page.context().close();

  // The ways in: the list of simulations opens Explore, and the falling objects lessons open Guided.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  for (const topic of ['p5-terminal', 'p5-terminalgraphs']) {
    await list.goto(site.base + `/science-catch-up/lesson/?generic=1&topic=${topic}&title=Falling%20objects&code=P5&year=10&from=gcse`);
    await list.locator(`.hub-more a[href="${PAGE}?mode=guided"]`).first().waitFor();
  }
  // The Revise links open the two lessons: the first starts its questions, and the second is the Triple lesson.
  await list.goto(site.base + '/gcse/#lesson-p5-terminal'); await list.waitForFunction(() => /Falling objects and terminal velocity[\s\S]*Question 1 of \d+/.test(document.body.innerText));
  await list.goto(site.base + '/gcse/#lesson-p5-terminalgraphs'); await list.getByRole('heading', { name: 'Terminal velocity graphs' }).first().waitFor();
  // The way back to the lesson opens the lesson, not the course front page.
  await list.goto(site.base + PAGE); await list.click('.sim-utility-nav a >> nth=0');
  await list.getByRole('heading', { name: 'Falling objects and terminal velocity' }).first().waitFor();
  assert.deepEqual(errors, []);
  console.log('Falling and parachutes: model, Explore with its simple and extra controls and the landing goal, the guided fall in two parts with its explanation and no question after the prediction, Replay, the address of each mode, the Revise links and the ways in checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
