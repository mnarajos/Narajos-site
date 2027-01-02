// Browser check for Guided on the cardiac cycle and enzyme inhibition simulations.
// The rules are in docs/learning-and-ui-standards.md, "The three modes of a simulation". Checked here: each guided question is asked
// under the controls that it names; the model shows what its answer says; the lines that explain the model (and so answer the
// question) are hidden; every question can be skipped; the last one leads to Practice or to the next view; Practice keeps its own
// questions; Explore gets its controls and settings back; and on a phone the model stays in view above the question.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
const open = async (path, width = 1280) => {
  const page = await (await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })).newPage();
  page.on('pageerror', e => errors.push(path + ': ' + e.message));
  await page.goto(site.base + '/teaching/simulations/' + path); await page.locator('#guide-box #qh').waitFor(); return page;
};
const slide = (page, id, value) => page.locator(id).evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input')); }, value);
// Choose a wrong answer, then the right one. Each wrong answer has its own feedback and is not repeated as "Correct".
const answer = async (page, right) => {
  const other = page.locator('#guide-box .opt').filter({ hasNotText: right }).first();
  await other.click(); await page.locator('#guide-box [data-act=check]').click();
  assert.match(await page.locator('#guide-box #fb').innerText(), /^Not yet\s+\S/, 'a wrong answer gets feedback');
  await page.locator('#guide-box .opt').filter({ hasText: right }).first().click(); await page.locator('#guide-box [data-act=check]').click();
  assert.match(await page.locator('#guide-box #fb').innerText(), /^Correct\s+\S/, 'the right answer: ' + right);
};
try {
  for (const board of ['', 'board=ocr&']) {
    // ---- cardiac cycle: two checks on the valves
    let page = await open(`cardiac-cycle/?${board}mode=guided`);
    for (const id of ['#status', '#hint', '#btn-ecg', '.level-group', '#s-hr', '#more']) assert.equal(await page.locator(id).isVisible(), false, id + ' is not shown in Guided');
    assert.match(await page.locator('#qh').innerText(), /Press Ventricular systole/);
    await page.getByRole('button', { name: 'Ventricular systole', exact: true }).click();
    await page.waitForFunction(() => /Atrioventricular valves SHUT\s*Semi-lunar valves OPEN/.test(document.getElementById('chips').innerText));
    await answer(page, 'Only the semi-lunar valves'); await page.locator('[data-act=next]').click();
    const at = await page.evaluate(() => ({ ...model(S.phi), running: S.running, shown: S.pressOnHeart }));
    assert.ok(at.avOpen && Math.round(at.pa) > Math.round(at.pv) && !at.running && at.shown, 'the picture is paused with the valve open and both pressures shown');
    await answer(page, 'Pressure in the atrium became higher than pressure in the ventricle');
    const on = page.locator('#guide-box [data-act=after]');
    assert.equal(await on.innerText(), board ? 'Next: Electrical conduction' : 'Go to Practice'); await on.click();
    if (board) assert.match(await page.locator('#qh').innerText(), /slider under the heart/); else assert.equal(await page.evaluate(() => document.body.dataset.simMode), 'practice');
    await page.context().close();

    // ---- cardiac cycle: two checks on the impulse, from the address that a lesson uses
    page = await open(`cardiac-cycle/?${board}view=conduction&mode=guided`);
    assert.ok(await page.locator('#s-cycle').isVisible(), 'the slider that the question names is shown');
    assert.equal(await page.locator('#ecg-panel').isVisible(), false);
    await slide(page, '#s-cycle', 10); await page.waitForTimeout(200); assert.equal(await page.locator('#phase-name').innerText(), 'AVN delay');
    await answer(page, 'Down the bundle of His, then up through the ventricle walls'); await page.locator('[data-act=next]').click();
    await answer(page, 'The AVN delays the impulse before it reaches the ventricles');
    assert.equal(await page.locator('#guide-box [data-act=after]').innerText(), 'Go to Practice');
    await page.locator('[data-sim-mode=explore]').click();
    assert.ok(await page.locator('#s-hr').isVisible() && await page.locator('.level-group').isVisible(), 'Explore has all its controls');
    assert.equal(await page.locator('#ecg-panel').isVisible(), !!board, 'the OCR view has its ECG back');
    await page.context().close();

    // ---- enzyme inhibition: three checks
    page = await open(`enzyme-inhibition/?${board}mode=guided`);
    for (const id of ['#coach', '#s-enz', '.level-group', '.nonrev', 'header .tabs']) assert.equal(await page.locator(id).isVisible(), false, id + ' is not shown in Guided');
    await page.locator('.inhtoggle [data-k=comp]').click(); await page.locator('#btn-run').click();
    await page.waitForFunction(() => S.enzymes.some(e => e.act && e.act.kind === 'comp')); await page.waitForFunction(() => S.mols.some(m => m.kind === 'comp' && m.cool > 0));
    await answer(page, 'It leaves the active site and can bind again'); await page.locator('[data-act=next]').click();
    const rate = async s => { await slide(page, '#s-sub', s); await page.waitForTimeout(1800); return +(await page.locator('#env-rate').innerText()); };
    const comp = await rate(50) - await rate(20);
    await page.locator('.inhtoggle [data-k=comp]').click(); await page.locator('.inhtoggle [data-k=non]').click();
    const non = await rate(50) - await rate(20);
    assert.ok(comp > 2 * non && non > 0, `the rate rises more with the competitive inhibitor (${comp.toFixed(2)} and ${non.toFixed(2)} AU)`);
    await page.locator('#guide-box .opt').filter({ hasText: /^Competitive$/ }).click(); await page.locator('#guide-box [data-act=check]').click();
    assert.match(await page.locator('#guide-box #fb').innerText(), /^Correct/); await page.locator('[data-act=next]').click();
    await answer(page, 'Its active site has changed shape, so it is not complementary to the substrate');
    await page.locator('#guide-box [data-act=after]').click();
    assert.equal(await page.evaluate(() => document.body.dataset.simMode), 'practice');
    assert.match(await page.locator('#ask-panel #qh').innerText(), /Look at where this inhibitor is bound/, 'Practice starts with its own first question');
    await page.context().close();
  }

  // ---- Explore keeps its level of detail after Guided, and every guided question can be skipped
  for (const path of ['cardiac-cycle/', 'enzyme-inhibition/']) {
    const page = await open(path + '?mode=guided');
    await page.locator('[data-sim-mode=explore]').click(); await page.locator('[data-level="2"]').click();
    await page.locator('[data-sim-mode=guided]').click(); assert.equal(await page.evaluate(() => S.level), 1);
    let n = 0; while (await page.getByRole('button', { name: 'Skip', exact: true }).count()) { await page.getByRole('button', { name: 'Skip', exact: true }).click(); n++; }
    assert.equal(n, path.startsWith('c') ? 2 : 3, path + ': every question can be skipped');
    await page.locator('[data-sim-mode=explore]').click(); assert.equal(await page.evaluate(() => S.level), 2, path + ': Explore is at its own level of detail again');
    await page.context().close();
  }

  // ---- on a phone the model stays in view above the question
  for (const [path, model] of [['cardiac-cycle/?mode=guided', '.heartbox'], ['cardiac-cycle/?view=conduction&mode=guided', '.heartbox'], ['enzyme-inhibition/?mode=guided', '.chamber-wrap']]) {
    const page = await open(path, 390);
    await page.locator('#qh').evaluate(e => e.scrollIntoView({ block: 'start' })); await page.waitForTimeout(150);
    const m = await page.locator(model).boundingBox(), q = await page.locator('#qh').boundingBox();
    assert.ok(m.y >= -1 && m.height >= 240 && q.y >= m.y + m.height - 1 && q.y < 500, `${path}: the model is above the question, and neither covers the other`);
    await page.context().close();
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log('Guided: cardiac cycle (4 checks) and enzyme inhibition (3 checks), AQA and OCR, the model behind each answer, skipping, Explore after Guided, and phone layout checked');
} finally { await browser.close(); site.server.close(); }
