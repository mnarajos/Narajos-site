// Browser check for the falling object and parachute simulation (/teaching/simulations/falling-and-parachutes/), AQA GCSE Physics.
// A trial of the owner's decision of 1 January 2027 that a simulation is not the place for questions. Two modes
// (/assets/sim-modes.js), Guided first. Guided: one prediction, then each part of the fall plays whole, then what happened, one
// moment at a time. Explore: a jump with a landing, one big button at a time; More controls adds the weight and the parachute size.
// The picture and the graph are separate boxes, with the resultant force worked out under the picture. The questions are in Revise.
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
const time = page => page.evaluate(() => window.__fall.S.t);
// Anything that asks for an answer and marks it.
const marked = page => page.locator('#work [data-check], #work input, #work textarea, #work .fb, #wfb').count();
const caption = page => page.locator('#rf').innerText().then(t => t.replace(/\s+/g, ' ').trim());
try {
  // The model: nothing at the start, both terminal velocities, and never moving upwards.
  const model = await open();
  const m = await model.evaluate(() => { const t = window.__fall; return { start: t.state(0), before: t.state(26), peak: Math.max(...t.PATH.map(p => p.drag)), min: Math.min(...t.PATH.slice(1).map(p => p.v)), end: t.state(40) }; });
  assert.equal(m.start.v, 0); assert.ok(Math.abs(m.before.v - 67) < .2 && Math.abs(m.before.drag - 800) < 5, 'the first terminal velocity is 67 m/s');
  assert.ok(Math.abs(m.end.v - 6) < .1 && Math.abs(m.end.drag - 800) < 5); assert.ok(m.min > 0); assert.ok(m.peak > 1500);
  await model.context().close();

  for (const width of [320, 390, 1280]) {
    // ---- Guided is first, and a plain address opens it ----
    let page = await open(width);
    assert.equal(await pressed(page), 'guided', 'a plain address opens Guided');
    assert.deepEqual(await page.locator('#sim-modes button').evaluateAll(bs => bs.map(b => [b.querySelector('b').textContent, b.querySelector('span').textContent])), [['Guided', 'Predict, watch, explain'], ['Explore', 'Try the model']], 'Guided first, then Explore, and no Practice');
    assert.equal(await page.locator('#sim-now').isVisible(), false, 'no extra line of instructions');
    assert.equal(await page.locator('[data-go]').count(), 0, 'predict before the fall');
    assert.match(await page.locator('#work .q').innerText(), /^Predict: .*before the parachute opens\?$/, 'the prediction says which part of the fall it is about');
    assert.equal(await page.locator('[data-skip]').innerText(), 'Skip the prediction');
    assert.equal(await page.locator('#graph').isVisible(), false, 'the graph waits until the prediction is made');
    await inView(page, '#pic, #work .q', 'picture and prediction at ' + width);
    // the picture: each force has its name and size beside its arrow, with no arrow sign in the words, at 14 px or more
    const words = await page.locator('#pic text').evaluateAll(ts => ts.map(t => [t.textContent, t.getBoundingClientRect().height]));
    assert.deepEqual(words.map(w => w[0]), ['air resistance', '0 N', 'weight', '800 N']);
    assert.doesNotMatch(await page.locator('#pic').innerHTML(), /[↑↓]/);
    assert.equal(await caption(page), 'Resultant force 800 N − 0 N = 800 N downwards');
    const right = await page.evaluate(() => window.__fall.PREDICT.right);
    assert.equal(await page.locator(`[data-pick="${right}"]`).innerText(), 'Speeds up at first, then reaches a constant speed');
    await page.click(`[data-pick="${right}"]`);
    const parts = await page.evaluate(() => window.__fall.GUIDED.map(p => ({ go: p.go, look: p.look, from: p.from, end: p.end, steps: p.steps })));
    assert.deepEqual(parts.map(p => [p.go, p.steps.length]), [['Watch the fall', 4], ['Open the parachute', 3]]);
    for (const part of parts) assert.equal(new Set(part.steps.map(s => s.to)).size, part.steps.length, 'each step of the explanation is a different moment');
    // the first part waits for its button: one line says what to watch, and nothing asks for an answer
    assert.deepEqual(await buttons(page), ['Watch the fall'], 'one button');
    assert.ok((await page.locator('#work .task').innerText()).includes(parts[0].look), 'one line says what to watch');
    assert.equal(await page.locator('#graph').isVisible(), true);
    // the picture and the graph are separate boxes that do not overlap
    const boxes = await page.locator('.scene > .pic').evaluateAll(fs => fs.map(f => { const r = f.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }));
    assert.equal(boxes.length, 2); assert.ok(boxes[1][1] >= boxes[0][3] || boxes[1][0] >= boxes[0][2], 'two separate boxes');
    for (const size of await page.locator('.scene text').evaluateAll(ts => ts.map(t => parseFloat(getComputedStyle(t).fontSize) * t.ownerSVGElement.getBoundingClientRect().width / t.ownerSVGElement.viewBox.baseVal.width)))
      assert.ok(size >= 13.5, `labels are at least 14 px at ${width}: ${size}`);
    await page.click('[data-go]');
    for (const [i, part] of parts.entries()) {
      // the whole part has played; the explanation starts at its first moment
      for (const [k, st] of part.steps.entries()) {
        assert.equal(await time(page), st.to, 'the picture shows the moment of the step');
        assert.equal(await page.locator('#why-h').innerText(), `${st.when} ${k + 1} of ${part.steps.length}`); assert.ok((await page.locator('.explain').innerText()).includes(st.text));
        assert.equal(await page.locator('#work [data-pick], #work [data-skip]').count() + await marked(page), 0, 'nothing is asked after the prediction');
        assert.equal(await page.locator('#work .btn.primary').count(), 1, 'one filled button');
        assert.match(await caption(page), /^Resultant force(: zero, so this is terminal velocity)? \d+ N − \d+ N = \d+ N( upwards| downwards)?$/);
        await inView(page, '#pic, .explain .primary', `step ${k + 1} of part ${i + 1} at ${width}`);
        if (k < part.steps.length - 1) { assert.equal(await page.locator('.explain .primary').innerText(), 'Next'); await page.click('[data-step="1"]'); }
      }
      assert.match(await caption(page), /^Resultant force: zero, so this is terminal velocity 800 N − 800 N = 0 N$/, 'each part ends at a terminal velocity');
      if (i === 0) assert.match(await page.locator('.explain').innerText(), /✓ As you predicted\./, 'the prediction is settled where the graph shows the answer');
      // Back goes to the step before; Replay is the icon alone and plays the whole part again, then returns to the step
      await page.click('[data-step="-1"]'); assert.equal(await time(page), part.steps.at(-2).to);
      const replay = page.locator('[data-replay]');
      assert.equal(await replay.getAttribute('aria-label'), 'Replay'); assert.equal((await replay.innerText()).trim(), '');
      await replay.click(); assert.equal(await time(page), part.steps.at(-2).to);
      await page.click('[data-step="1"]');
      assert.deepEqual(await buttons(page, '#work .nav button'), ['Back', '', i === 0 ? 'Open the parachute' : 'Next: Explore']);
      await fits(page, `guided part ${i + 1} at ${width}`);
      if (i === 0) await page.click('[data-part]');   // the button plays the next part
    }

    // ---- Explore: a jump with a landing, one big button at a time. Nothing asks for an answer. ----
    await page.click('[data-way="explore"]');
    assert.equal(await pressed(page), 'explore'); assert.match(page.url(), /\?mode=explore$/, 'Explore is named in the address');
    const main = () => buttons(page, '#xctl button');
    assert.deepEqual(await buttons(page), ['Jump', 'More controls'], 'Explore starts with one button');
    assert.match(await page.locator('#xctl').innerText(), /Land at a safe speed\. Get down as fast as you can\./);
    assert.match(await page.locator('#graph').innerHTML(), /safe to land: 7 m\/s or less/, 'the graph shows the safe landing speed');
    assert.match(await page.locator('#pic').innerHTML(), /height <tspan[^>]*>1200 m/, 'the height is on the picture');
    await inView(page, '#pic, [data-x="go"]', 'the model and Jump at ' + width);
    // two seconds at a press (reduced motion), until the skydiver lands
    const fall = async seconds => { for (let n = 0; n < seconds / 2 && await page.locator('[data-x="go"]').count() && !await page.evaluate(() => !!window.__fall.E.land); n++) await page.click('[data-x="go"]'); };
    const landed = () => page.evaluate(() => { const E = window.__fall.E; return E.land && { v: E.land.v, wait: E.land.wait, done: E.land.done, t: E.t, best: E.best, d: E.path.at(-1).d }; });
    await fall(2);
    assert.deepEqual(await main(), ['Fall 2 more seconds', 'Open parachute', 'Reset'], 'every button says what it does');
    // no parachute: the ground ends the fall at the first terminal velocity
    await fall(60);
    let L = await landed();
    assert.ok(L.done && L.wait === 0 && Math.abs(L.v - 67) < 1 && Math.abs(L.d - 1200) < 3 && L.best === null, 'without a parachute the skydiver lands at about 67 m/s, 1200 m down');
    assert.match(await page.locator('#pic').innerHTML(), /Too fast<\/text><text[^>]*>6\d(\.\d)? m\/s · \d+ s/, 'the landing is shown on the picture');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /has landed at 6\d(\.\d)? metres per second after \d+ seconds\. Too fast for a safe landing\./);
    assert.equal(await page.locator('#pic').evaluate(el => /air resistance|weight/.test(el.textContent)), false, 'no falling forces on the ground');
    assert.deepEqual(await buttons(page), ['Jump again', 'More controls']);
    // a parachute opened in time: the second terminal velocity is held on the graph, then the rest of the way down is played fast
    await page.click('[data-x="go"]'); await fall(8); await page.click('[data-x="open"]'); await fall(60);
    L = await landed();
    assert.ok(L.done && Math.abs(L.v - 6) < .1 && L.wait > 20, 'a steady fall at 6 m/s to the ground');
    const flat = await page.evaluate(() => { const E = window.__fall.E; return E.path.filter(p => p.t > E.t - 3.9).every(p => Math.abs(p.v - 6) < .2); });
    assert.ok(flat, 'the graph shows about 4 seconds at the second terminal velocity');
    assert.match(await page.locator('#pic').innerHTML(), /Safe landing<\/text><text[^>]*>6 m\/s · \d+ s/);
    assert.match(await page.locator('#xctl').innerText(), /Fastest safe landing so far: \d+ s/);
    assert.equal(L.best, Math.round(L.t + L.wait));
    await inView(page, '#pic, #xctl .btn', 'the landing at ' + width);
    assert.equal(await page.locator('#work [data-pick], #work [data-skip]').count() + await marked(page), 0, 'Explore never asks a question');
    await fits(page, 'explore ' + width);

    // ---- More controls: weight and parachute size, between jumps only ----
    await page.click('[data-x="more"]');
    assert.equal(await page.locator('[data-x="more"]').innerText(), 'Fewer controls'); assert.equal(await page.locator('[data-x="more"]').getAttribute('aria-expanded'), 'true');
    assert.deepEqual(await buttons(page, '[role=group][aria-label="Skydiver weight"] button'), ['600 N', '800 N', '1000 N']);
    assert.deepEqual(await buttons(page, '[role=group][aria-label="Parachute size"] button'), ['Small', 'Medium', 'Large']);
    assert.deepEqual(await page.locator('#xmore [aria-pressed="true"]').allInnerTexts(), ['800 N', 'Medium']);
    await page.click('[data-x="w1000"]'); await page.click('[data-x="go"]'); await fall(2);
    assert.equal(await page.locator('#xmore').count(), 0, 'the set-up is off the screen during a fall');
    await fall(60);
    L = await landed(); assert.ok(Math.abs(L.v - 74.9) < 1.5, 'a heavier skydiver has a higher terminal velocity');
    assert.match(await page.locator('#pic').getAttribute('aria-label'), /landed at 7\d/);
    for (const [weight, chute, v, ok] of [[800, 0, 8.5, false], [1000, 2, 4.7, true], [1000, 1, 6.7, true]]) {
      await page.click(`[data-x="w${weight}"]`); await page.click(`[data-x="c${chute}"]`);
      assert.deepEqual(await main(), ['Jump'], 'changing the set-up gets a new jump ready');
      await page.click('[data-x="go"]'); await fall(6); await page.click('[data-x="open"]'); await fall(60);
      L = await landed(); assert.ok(L.done && Math.abs(L.v - v) < .15, `${weight} N with parachute ${chute} lands at ${v} m/s: ${L.v}`);
      assert.match(await page.locator('#pic').innerHTML(), ok ? /Safe landing/ : /Too fast/);
    }
    await fits(page, 'more controls ' + width);
    await page.click('[data-x="more"]');
    assert.ok(await page.evaluate(() => { const E = window.__fall.E; return !E.more && E.w === 800 && E.chute === 1 && E.t === 0; }), 'Fewer controls goes back to the simple model');
    assert.deepEqual(await buttons(page), ['Jump', 'More controls']);

    // ---- the questions are in Revise: two plain links, and the second says Triple only ----
    assert.deepEqual(await page.locator('nav.after a').evaluateAll(as => as.map(a => a.getAttribute('href'))), ['/gcse/#lesson-p5-terminal', '/gcse/#lesson-p5-terminalgraphs']);
    assert.equal(await page.locator('nav.after h2').innerText(), 'Practise later');
    assert.equal(await page.locator('nav.after .triple-only').innerText(), 'Triple only');
    assert.doesNotMatch(await page.locator('main').innerText(), /(physics|chemistry|biology) only/i, 'Triple content is called Triple only');
    for (const a of await page.locator('nav.after a').all()) assert.ok((await a.boundingBox()).height >= 44, 'a Revise link is at least 44 px tall');
    await page.context().close();
  }

  // Guided: the prediction can be skipped or wrong, and only a prediction that was made is judged.
  let page = await open(390, 700, 'reduce');
  await page.click('[data-skip]'); await page.click('[data-go]');
  for (let k = 0; k < 3; k++) await page.click('[data-step="1"]');
  assert.doesNotMatch(await page.locator('#work').innerText(), /predicted/);
  await page.context().close();
  page = await open(390, 700, 'reduce', '?mode=guided');
  assert.equal(await pressed(page), 'guided', 'a lesson link that names Guided opens it');
  await page.click('[data-pick="0"]'); await page.click('[data-go]');
  for (let k = 0; k < 3; k++) await page.click('[data-step="1"]');
  assert.match(await page.locator('.explain').innerText(), /✗ Not as you predicted: the speed stops increasing\./);
  // Keyboard: the modes are buttons in one group, and the chosen one is pressed.
  await page.focus('button[data-sim-mode="explore"]'); await page.keyboard.press('Enter');
  assert.equal(await pressed(page), 'explore'); assert.match(page.url(), /mode=explore/);
  await page.focus('button[data-sim-mode="guided"]'); await page.keyboard.press('Space');
  assert.equal(await pressed(page), 'guided'); assert.doesNotMatch(page.url(), /mode=/, 'Guided is the plain address');
  assert.equal(await page.locator('#sim-modes').getByRole('group', { name: 'How to use this simulation' }).count(), 1);
  await page.context().close();
  // An old link to the question sets opens the page, not an error.
  page = await open(390, 700, 'reduce', '?mode=practice');
  assert.equal(await pressed(page), 'guided');
  await page.context().close();

  // With motion allowed the guided fall takes time, and nothing asks for an answer while the skydiver is falling.
  page = await open(390, 700, 'no-preference');
  await page.click('[data-pick="1"]');
  await page.click('[data-go]');
  await inView(page, '#pic, [data-go]', 'while falling');
  for (const steps of [10, 60, 100]) {
    await page.evaluate(n => { for (let i = 0; i < n; i++) window.__fall.step(.05); }, steps);
    assert.equal(await page.locator('#work [data-pick], #work [data-step], #work [data-skip]').count(), 0, 'no question and no explanation during the fall');
    assert.equal(await page.locator('[data-go]').isDisabled(), true); assert.equal(await page.locator('[data-go]').innerText(), 'Falling…');
    assert.equal(await page.evaluate(() => window.__fall.S.running), true);
  }
  // the clouds go past faster as the skydiver speeds up
  const cloud = () => page.locator('#pic ellipse').first().evaluate(e => +e.getAttribute('cy'));
  // Leaving in the middle of a fall and coming back starts that part of the fall again.
  await page.click('button[data-sim-mode="explore"]'); await page.click('button[data-sim-mode="guided"]');
  assert.equal(await page.locator('[data-go]').isDisabled(), false); assert.equal(await page.locator('[data-go]').innerText(), 'Watch the fall'); assert.equal(await time(page), 0);
  await page.click('[data-go]');
  const moved = [];
  for (const n of [20, 100]) { await page.evaluate(k => { for (let i = 0; i < k; i++) window.__fall.step(.05); }, n); const a = await cloud(); await page.evaluate(() => window.__fall.step(.02)); const b = await cloud(); moved.push(((a - b) % 270 + 270) % 270); }
  assert.ok(moved[0] > .3 && moved[1] > moved[0] * 1.5, 'the clouds go past faster when the skydiver is faster: ' + moved);
  await page.evaluate(() => { for (let i = 0; i < 300; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 0, 'the explanation starts at the start'); assert.equal(await page.locator('.stepno').innerText(), '1 of 4');
  // Replay: the buttons wait while the fall replays.
  await page.click('[data-step="1"]'); await page.click('[data-replay]'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__fall.step(.05); });
  assert.equal(await page.locator('.explain button:not(:disabled)').count(), 0, 'the buttons wait while the fall replays');
  await page.evaluate(() => { for (let i = 0; i < 300; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 4); assert.equal(await page.locator('.explain button:disabled').count(), 0);
  // The next part plays from its button without a second press.
  await page.click('[data-step="1"]'); await page.click('[data-step="1"]'); await page.click('[data-part]');
  assert.equal(await page.evaluate(() => window.__fall.S.running), true); assert.ok((await page.locator('#work .task').innerText()).includes('Watch the upward arrow, then the velocity.'));
  await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await time(page), 29); assert.equal(await page.locator('.stepno').innerText(), '1 of 3');
  // Explore with motion: one big button at a time, and the fall can be paused.
  await page.click('button[data-sim-mode="explore"]'); await page.click('[data-x="go"]');
  assert.deepEqual(await buttons(page, '#xctl button'), ['Open parachute', '']);
  assert.equal(await page.locator('[data-x="pause"]').getAttribute('aria-label'), 'Pause');
  assert.equal(await page.locator('[data-x="more"]').count(), 0, 'the set-up is off the screen during a fall');
  await page.evaluate(() => { for (let i = 0; i < 50; i++) window.__fall.step(.05); });
  await page.click('[data-x="pause"]');
  assert.deepEqual(await buttons(page, '#xctl button'), ['Carry on', 'Open parachute', 'Reset']);
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.t) - 5) < 1e-6, 'the fall plays at twice real speed and stops where it was paused');
  await page.click('[data-x="go"]'); await page.evaluate(() => { for (let i = 0; i < 30; i++) window.__fall.step(.05); });
  await page.click('[data-x="open"]');
  assert.deepEqual(await buttons(page, '#xctl button'), [''], 'once the parachute is open only Pause is left');
  assert.ok(Math.abs(await page.evaluate(() => window.__fall.E.open) - 8) < 1e-6, 'the parachute opens at the moment the button is pressed');
  // the steady fall is held for 4 seconds, then played fast to the ground, which comes up under the skydiver
  await page.evaluate(() => { for (let i = 0; i < 120; i++) window.__fall.step(.05); });
  assert.ok(await page.evaluate(() => { const t = window.__fall; return t.S.running && !!t.E.skip && t.E.land && !t.E.land.done; }), 'the rest of the way down is played fast');
  assert.match(await page.locator('#xctl').innerText(), /Steady fall\. Skipping ahead to the landing\./); assert.equal(await page.locator('#xctl button').count(), 0);
  await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__fall.step(.05); });
  assert.ok(await page.evaluate(() => { const t = window.__fall; return !t.S.running && t.E.land.done; }));
  assert.match(await page.locator('#pic').innerHTML(), /fill="#6aa84f"[\s\S]*Safe landing/, 'the ground and the landing are on the picture');
  assert.deepEqual(await buttons(page), ['Jump again', 'More controls']);
  await page.click('[data-x="go"]');
  assert.ok(await page.evaluate(() => { const t = window.__fall; return t.S.running && t.E.land === null && t.E.open === null; }), 'Jump again starts a new jump');
  await page.context().close();

  // The ways in: the list of simulations has the page, and the falling objects lessons open Guided.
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
  console.log('Falling and parachutes: model, the guided fall in two parts with its step-by-step explanation and no question after the prediction, Explore with its landing, fast steady fall and More controls, the separate picture and graph, the address of each mode, the Revise links and the ways in checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
