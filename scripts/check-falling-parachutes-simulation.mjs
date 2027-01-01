// Browser check for the falling object and parachute simulation (/teaching/simulations/falling-and-parachutes/), AQA GCSE Physics.
// Five stages: the fall, the parachute, explaining terminal velocity, reading the graph, exam checks.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/falling-and-parachutes/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, height = 700, motion = 'reduce') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // Time only moves when the test moves it.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(site.base + PAGE); await page.waitForFunction(() => window.__fall); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
const inView = (page, q, what) => page.evaluate(q => [...document.querySelectorAll(q)].every(e => { const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; }), q).then(ok => assert.ok(ok, what + ': in view'));
// The right answer to the question on screen.
const right = page => page.evaluate(() => { const t = window.__fall, m = t.S.mode, st = t.FALLS[m] ? t.FALLS[m].steps[t.fallAt[m].step] : t.LISTS[m][t.at[m].item].steps[t.at[m].step]; return { opt: st.opts && st.opts.findIndex(o => !o[1]), wrong: st.opts && st.opts.findIndex(o => o[1]), ans: st.ans }; });
async function solve(page, what) {
  const a = await right(page);
  if (a.opt === undefined) { await page.fill('#wn', '999'); await page.click('[data-check]'); } else await page.click(`[data-pick="${a.wrong}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Not yet\.\s+\S/, what + ': a wrong answer is explained');
  await inView(page, '#work .q, #work .choices, #work .enter', what + ' after a wrong answer');
  if (a.opt === undefined) { await page.fill('#wn', String(a.ans)); await page.press('#wn', 'Enter'); } else await page.click(`[data-pick="${a.opt}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Correct/, what);
}
try {
  // The model: nothing at the start, both terminal velocities, and never moving upwards.
  const model = await open();
  const m = await model.evaluate(() => { const t = window.__fall; return { start: t.state(0), before: t.state(19), peak: Math.max(...t.PATH.map(p => p.drag)), min: Math.min(...t.PATH.slice(1).map(p => p.v)), end: t.state(34) }; });
  assert.equal(m.start.v, 0); assert.ok(Math.abs(m.before.v - 50) < .2 && Math.abs(m.before.drag - 800) < 5);
  assert.ok(Math.abs(m.end.v - 6) < .1 && Math.abs(m.end.drag - 800) < 5); assert.ok(m.min > 0); assert.ok(m.peak > 1500);
  await model.context().close();
  for (const width of [320, 390, 1280]) {
    const page = await open(width);
    for (const mode of ['fall', 'chute']) {
      await page.click(`#modes [data-mode="${mode}"]`);
      if (mode === 'fall') {
        assert.equal(await page.locator('[data-go]').count(), 0, 'predict before jumping');
        await inView(page, '#pic', 'picture with the prediction at ' + width);
        await page.click('[data-pick="0"]');
      }
      // One press plays the whole fall. No question is asked until it has finished.
      assert.equal(await page.locator('[data-pick]').count(), 0, mode + ': no question before the fall');
      await inView(page, '#pic, [data-go]', `${mode} before falling at ${width}`);
      await page.click('[data-go]');
      assert.equal(await page.evaluate(m => window.__fall.S.t === window.__fall.FALLS[m].end, mode), true, mode + ': the fall runs to its end');
      assert.equal(await page.locator('[data-pick]').count(), 0, mode + ': no question until Next is pressed');
      if (mode === 'fall') assert.match(await page.locator('#work').innerText(), /Your prediction: .*✓/, 'prediction answered when the fall ends');
      await inView(page, '#pic, [data-ask]', `${mode} after falling at ${width}`);
      await page.click('[data-ask]');
      const count = await page.evaluate(m => window.__fall.FALLS[m].steps.length, mode);
      for (let k = 0; k < count; k++) {
        // The picture shows the moment the question asks about, and the fall can be watched again.
        assert.equal(await page.evaluate(m => { const t = window.__fall; return t.S.t === t.FALLS[m].steps[t.fallAt[m].step].to; }, mode), true, `${mode} question ${k + 1}: picture at its moment`);
        assert.equal(await page.locator('[data-go]').innerText(), 'Watch again');
        await inView(page, '#work .q, #work .choices', `${mode} step ${k + 1} at ${width}`);
        if (k === 1) { await page.click('[data-go]'); assert.equal(await page.evaluate(m => window.__fall.fallAt[m].step, mode), 1, 'watching again keeps the place'); }
        await solve(page, `${mode} question ${k + 1} at ${width}`);
      }
      await fits(page, mode + ' ' + width);
      if (mode === 'fall') assert.match(await page.locator('#work').innerText(), /Your prediction: .*✓/);
    }
    for (const mode of ['explain', 'graph', 'exam']) {
      await page.click(`#modes [data-mode="${mode}"]`);
      const parts = await page.evaluate(m => window.__fall.LISTS[m].map(p => p.steps.length), mode);
      for (const [i, n] of parts.entries()) {
        for (let k = 0; k < n; k++) await solve(page, `${mode} ${i + 1}.${k + 1} at ${width}`);
        await fits(page, mode + ' ' + width);
        if (i < parts.length - 1) await page.click('[data-item="1"]');
      }
    }
    await page.context().close();
  }
  // With motion allowed the fall takes time, and nothing interrupts it.
  const page = await open(390, 700, 'no-preference');
  await page.click('[data-pick="0"]');
  await page.click('[data-go]');
  await inView(page, '#pic, [data-go]', 'while falling');
  await page.evaluate(() => { for (let i = 0; i < 10; i++) window.__fall.step(.05); });
  assert.equal(await page.locator('[data-pick]').count(), 0); assert.equal(await page.locator('[data-go]').isDisabled(), true);
  // Leaving in the middle of a fall and coming back starts the fall again.
  await page.click('#modes [data-mode="exam"]'); await page.click('#modes [data-mode="fall"]');
  assert.equal(await page.locator('[data-go]').isDisabled(), false); assert.equal(await page.evaluate(() => window.__fall.S.t), 0);
  await page.click('[data-go]'); await page.evaluate(() => { for (let i = 0; i < 200; i++) window.__fall.step(.05); });
  assert.equal(await page.evaluate(() => window.__fall.S.t), 19); assert.equal(await page.locator('[data-pick]').count(), 0);
  await page.click('[data-ask]'); assert.ok(await page.locator('[data-pick]').count() > 1);
  await page.context().close();
  // The ways in: the list of simulations and the falling objects lessons.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  for (const topic of ['p5-terminal', 'p5-terminalgraphs']) {
    await list.goto(site.base + `/science-catch-up/lesson/?generic=1&topic=${topic}&title=Falling%20objects&code=P5&year=10&from=gcse`);
    await list.locator(`.hub-more a[href="${PAGE}"]`).first().waitFor();
  }
  assert.deepEqual(errors, []);
  console.log('Falling and parachutes: model, both falls, explanation, graph and exam checks checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
