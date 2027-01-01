// Browser check for the acceleration practical simulation (/teaching/simulations/acceleration-practical/), AQA GCSE Physics RP7, Combined RP19.
// Three modes (/assets/sim-modes.js). Explore: the rig with any masses and no questions. Guided: the two investigations (change
// the force, change the mass), each a prediction, five results and two questions that can be skipped. Practice: four sets of
// questions (set up, repeat readings, the method, exam checks).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/acceleration-practical/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, height = 700, motion = 'reduce', query = '') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // Time only moves when the test moves it.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(site.base + PAGE + query); await page.waitForFunction(() => window.__trolley); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
const inView = (page, q, what) => page.evaluate(q => [...document.querySelectorAll(q)].every(e => { const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; }), q).then(ok => assert.ok(ok, what + ': in view'));
const pressed = page => page.locator('#sim-modes [aria-pressed="true"]').getAttribute('data-sim-mode');
const now = page => page.locator('#sim-now').innerText();
// The right answer to the question on screen.
const right = page => page.evaluate(() => { const t = window.__trolley, m = t.S.mode, st = t.RUNS[m] ? t.RUNS[m].ask[t.run[m].step] : t.LISTS[m][t.at[m].item].steps[t.at[m].step]; return st && { opt: st.opts && st.opts.findIndex(o => !o[1]), wrong: st.opts && st.opts.findIndex(o => o[1]), ans: st.ans }; });
async function solve(page, what) {
  const a = await right(page);
  if (a.opt === undefined) { await page.fill('#wn', '999'); await page.click('[data-check]'); } else await page.click(`[data-pick="${a.wrong}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Not yet\.\s+\S/, what + ': a wrong answer is explained');
  await inView(page, '#work .q, #work .choices, #work .enter', what + ' after a wrong answer');
  if (a.opt === undefined) { await page.fill('#wn', String(a.ans)); await page.press('#wn', 'Enter'); } else await page.click(`[data-pick="${a.opt}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Correct/, what);
}
try {
  for (const width of [320, 390, 1280]) {
    // ---- Explore: the address with no mode. Any masses, any number of runs, and nothing asks for an answer. ----
    const page = await open(width);
    assert.equal(await pressed(page), 'explore', 'a plain address opens in Explore');
    assert.match(await now(page), /^Explore: Choose the masses\. Press Release the trolley\. Read the acceleration on the data logger\.$/);
    assert.equal(await page.locator('#modes').isHidden(), true, 'Explore has no parts to choose between');
    assert.deepEqual(await page.locator('#xctl .q').allInnerTexts(), ['Masses on the holder', 'Extra mass on the trolley (kg)'], 'each row of buttons is named');
    assert.equal(await page.locator('table.res').count(), 0, 'no results before the first run');
    await inView(page, '#rig, #xctl .picks', 'the rig and the masses to choose at ' + width);
    await page.click('#xctl [data-go]');
    await inView(page, '#rig, #xctl [data-go]', 'the reading on the rig and Release the trolley at ' + width);
    await page.click('[data-x="hang"][data-v="4"]'); await page.click('[data-x="extra"][data-v="1"]');
    assert.match(await page.locator('#xctl .n').innerText(), /^Force 3\.92 N\. Total mass 2\.00 kg\.$/);
    await page.click('#xctl [data-go]'); await page.click('#xctl [data-go]');   // the same run twice is one row
    assert.deepEqual(await page.locator('table.res tbody tr').evaluateAll(r => r.map(x => [...x.children].map(c => c.textContent))), [['0.98', '1.00', '0.98'], ['3.92', '2.00', '1.96']], 'acceleration is force ÷ total mass');
    assert.match(await page.locator('#rig').getAttribute('aria-label') || '', /\S/);
    assert.equal(await page.locator('#work [data-pick], #work [data-check], #work [data-skip]').count(), 0, 'Explore never asks a question');
    await fits(page, 'explore ' + width);
    await page.click('[data-x="clear"]');
    assert.equal(await page.locator('table.res').count(), 0, 'Clear the results empties the table');

    // ---- Guided: Force, then Mass ----
    await page.click('button[data-sim-mode="guided"]');
    assert.match(page.url(), /\?mode=guided$/, 'the mode is kept in the address');
    assert.match(await now(page), /^Guided: Do Force, then Mass\. Each time: predict, take 5 results, then answer 2 questions\. You can skip a question\.$/);
    assert.deepEqual(await page.locator('#modes button').evaluateAll(bs => bs.map(b => b.dataset.mode)), ['force', 'mass']);
    for (const mode of ['force', 'mass']) {
      assert.equal(await page.locator(`#modes [data-mode="${mode}"]`).getAttribute('aria-pressed'), 'true', mode + ' is the part on screen');
      assert.equal(await page.locator('[data-go]').count(), 0, mode + ': predict before running');
      assert.match(await page.locator('#work .q').innerText(), /^Predict: /);
      assert.equal(await page.locator('[data-skip]').innerText(), 'Skip the prediction');
      await page.click('[data-pick="0"]');
      for (let i = 0; i < 5; i++) { await page.click(`[data-sel="${i}"]`); await page.click('[data-go]'); }
      // Five results: every point is plotted and tabled, and each acceleration is force ÷ total mass.
      assert.equal(await page.locator('#gr .pt').count(), 5);
      const rows = await page.locator('table.res tbody tr').evaluateAll(r => r.map(x => [...x.children].map(c => +c.textContent)));
      assert.equal(rows.length, 5);
      for (const [x, a] of rows) assert.ok(Math.abs(a - (mode === 'force' ? x / 1 : 1.96 / x)) < .006, `${mode} row ${x} ${a}`);
      const steps = await page.evaluate(m => window.__trolley.RUNS[m].ask.length, mode);
      for (let k = 0; k < steps; k++) {
        assert.equal(await page.locator('#work .n').last().innerText(), `Question ${k + 1} of ${steps}`);
        assert.equal(await page.locator('[data-skip]').innerText(), 'Skip this question');
        await solve(page, `${mode} question ${k + 1} at ${width}`);
      }
      assert.match(await page.locator('#work').innerText(), mode === 'force' ? /Your prediction: it doubles\. ✓/ : /Your prediction: it doubles\. ✗/);
      await fits(page, mode + ' ' + width);
      // the one filled button after an investigation names where it goes
      if (mode === 'force') { assert.equal(await page.locator('#work [data-mode="mass"]').innerText(), 'Next: Mass'); await page.click('#work [data-mode="mass"]'); }
      else assert.equal(await page.locator('#work [data-way="practice"]').innerText(), 'Go to Practice');
    }

    // ---- Practice: four sets of questions ----
    await page.click('#work [data-way="practice"]');
    assert.equal(await pressed(page), 'practice'); assert.match(page.url(), /\?mode=practice$/);
    assert.match(await now(page), /^Practice: Choose a set of questions\. Answer the questions in order\.$/);
    const sets = ['setup', 'repeat', 'method', 'exam'];
    assert.deepEqual(await page.locator('#modes button').evaluateAll(bs => bs.map(b => b.dataset.mode)), sets);
    for (const [s, mode] of sets.entries()) {
      await page.click(`#modes [data-mode="${mode}"]`);
      const parts = await page.evaluate(m => window.__trolley.LISTS[m].map(p => p.steps.length), mode);
      for (const [i, n] of parts.entries()) {
        // Repeat readings: the questions wait for three releases; one reading is the anomaly.
        if (mode === 'repeat' && i === 0) {
          assert.equal(await page.locator('[data-pick]').count(), 0);
          for (let r = 0; r < 3; r++) { await inView(page, '#rig, [data-go]', `release ${r + 1} at ${width}`); await page.click('[data-go]'); }
          assert.deepEqual(await page.locator('table.res tbody tr td:last-child').allTextContents(), ['2.91', '2.97', '2.14']);
        }
        if (mode === 'repeat' && i === 1) assert.equal(await page.locator('.plot .pt').count(), 5);
        for (let k = 0; k < n; k++) {
          assert.equal(await page.locator('#work .n').last().innerText(), `Question ${k + 1} of ${n}`);
          await solve(page, `${mode} ${i + 1}.${k + 1} at ${width}`);
        }
        await fits(page, mode + ' ' + width);
        if (i < parts.length - 1) await page.click('[data-item="1"]');
      }
      const next = page.locator('#work [data-mode]');
      if (s < sets.length - 1) assert.match(await next.innerText(), /^Next: /, 'the way on from a finished set is named');
      else assert.equal(await next.count(), 0);
    }
    await page.context().close();
  }
  // Guided: the prediction and both questions can be skipped, and a skipped question is not marked.
  const skip = await open(390, 700, 'reduce', '?mode=guided');
  assert.equal(await pressed(skip), 'guided', 'the address opens the mode it names');
  await skip.click('[data-skip]');
  for (let i = 0; i < 5; i++) { await skip.click(`[data-sel="${i}"]`); await skip.click('[data-go]'); }
  await skip.click('[data-skip]'); await skip.click('[data-skip]');
  assert.doesNotMatch(await skip.locator('#work').innerText(), /Your prediction|Not yet|Correct/);
  assert.equal(await skip.locator('#work [data-mode="mass"]').innerText(), 'Next: Mass');
  // Keyboard: the modes are buttons in one group, and Explore is the plain address.
  await skip.focus('button[data-sim-mode="explore"]'); await skip.keyboard.press('Enter');
  assert.equal(await pressed(skip), 'explore'); assert.doesNotMatch(skip.url(), /mode=/);
  await skip.context().close();
  // A run takes real time when motion is allowed: the result appears only when the trolley reaches gate B.
  const page = await open(390, 700, 'no-preference', '?mode=guided');
  await page.click('[data-pick="0"]'); await page.click('[data-go]');
  await inView(page, '#rig, [data-go], [data-sel]', 'releasing the trolley');
  await page.evaluate(() => { for (let i = 0; i < 20; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res tbody tr').count(), 0); assert.equal(await page.locator('[data-go]').isDisabled(), true);
  await page.evaluate(() => { for (let i = 0; i < 20; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  // Leaving the investigation and coming back keeps the results, whether for its other part or for another mode.
  await page.click('#modes [data-mode="mass"]'); await page.click('#modes [data-mode="force"]');
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  await page.click('button[data-sim-mode="practice"]'); await page.click('button[data-sim-mode="guided"]');
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  // Explore with motion: the result is added only when the trolley reaches gate B, and the buttons wait until then.
  await page.click('button[data-sim-mode="explore"]'); await page.click('#xctl [data-go]');
  await page.evaluate(() => { for (let i = 0; i < 20; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res').count(), 0); assert.equal(await page.locator('#xctl [data-go]').isDisabled(), true);
  await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  await page.context().close();
  // The ways in: the list of simulations opens Explore, and the practical lesson opens Guided.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  await list.goto(site.base + '/science-catch-up/lesson/?generic=1&topic=p5-accelrp&title=Acceleration%20practical&code=P5&year=10&from=gcse');
  await list.locator(`.hub-more a[href="${PAGE}?mode=guided"]`).first().waitFor();
  assert.deepEqual(errors, []);
  console.log('Acceleration practical: Explore, both guided investigations (answered and skipped), four practice sets, the address of each mode and the ways in checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
