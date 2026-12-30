#!/usr/bin/env node
// Browser check for the barn owl model (/teaching/simulations/barn-owls/), Level 1 (what limits a population) and Level 2 (chance)
// It walks all five steps and the Apply questions, tries a wrong answer, Hint, Reteach and Show answer,
// checks that the model's results point the way the teaching says, that work is restored after a reload,
// that every term in a step's word list has a meaning, and that the page fits and passes axe at 320 and 1280 px.
// See docs/barn-owl-simulation.md.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const PAGE = '/teaching/simulations/barn-owls/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
const open = async (viewport = { width: 390, height: 844 }, { stay, ...options } = {}) => {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce', ...options });
  page.on('pageerror', e => errors.push(e.message));
  // The shared simulation styles ask for a web font. It is blocked here so the check does not depend on the network.
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.(?:googleapis|gstatic)\.com/.test(m.location().url || '')) errors.push(m.text()); });
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  await page.goto(site.base + PAGE);
  if (!stay) await page.locator('#levels button[data-level="0"]').click(); // a new visitor lands on Play; most parts of this check start from Level 1
  return page;
};
const text = (page, sel) => page.locator(sel).innerText();
const run = page => page.locator('#run').click();
const set = (page, name, value) => page.locator(`button[data-set="${name}"][data-val="${value}"]`).click();
const pick = (page, i) => page.locator(`#q-${i}`).check();
const check = page => page.locator('#check').click();
const answer = async (page, i) => { await pick(page, i); await check(page); };
const next = page => page.locator('#next').click();
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const scan = async (page, label) => {
  await page.addScriptTag({ content: axe.source });
  const found = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + ': ' + v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')));
  assert.deepEqual(found, [], 'axe at ' + label);
};

try {
  // 1. The model: results must point the way the teaching says.
  {
    const page = await open();
    const sim = o => page.evaluate(o => { const R = window.__sim(Object.assign({ place: 'far', road: false, screened: false }, o)); return { pairs: R.avg, road: R.roadTotal, young: R.youngTotal }; }, o);
    const today = await sim({ grass: 25, boxes: 0 }), boxes = await sim({ grass: 25, boxes: 6 });
    const grass = await sim({ grass: 150, boxes: 0 }), both = await sim({ grass: 150, boxes: 6 }), goal = await sim({ grass: 100, boxes: 4 });
    assert(today.pairs > 0.5 && today.pairs < 1.5, 'the land today supports about one pair, got ' + today.pairs);
    assert(boxes.pairs - today.pairs < 0.5, 'nest boxes alone change little');
    assert(grass.pairs < 2.5 && grass.pairs > today.pairs, 'rough grass alone is held back by nest sites');
    assert(both.pairs > grass.pairs + 2, 'grass and boxes together support far more pairs');
    assert(goal.pairs >= 3, '100 hectares and 4 boxes reach the goal of three pairs');
    const open0 = await sim({ grass: 100, boxes: 6, road: true }), near = await sim({ grass: 100, boxes: 6, road: true, place: 'near' });
    const screened = await sim({ grass: 100, boxes: 6, road: true, screened: true });
    assert(near.road > open0.road, 'boxes beside the road raise road deaths');
    assert(screened.road < 6 && screened.road < open0.road / 2, 'screening cuts road deaths by more than half');
    assert(open0.young / open0.road > 0.6, 'most owls killed on the road are in their first year');
    assert.equal(today.road, 0, 'no road deaths before the road opens');
    // every listed word has a meaning
    const missing = await page.evaluate(() => STEPS.flatMap(s => s.words || []).filter(w => !WORDS[w]));
    assert.deepEqual(missing, [], 'words without a meaning');
    await page.close();
  }

  // 2. The five steps and Apply, at phone width.
  const page = await open();
  assert(!(await page.locator('#result').isVisible()) && !(await page.locator('#after').isVisible()), 'the result and question panels stay hidden until the first run');
  assert.match(await text(page, 'h1'), /Barn owls of Hugglescote/);
  assert.equal(await page.locator('.sim-utility-nav a[href="/teaching/simulations/"]').count(), 1, 'route back to all simulations');
  assert.match(await text(page, '#task'), /Step 1 of 5/);
  assert.equal(await page.locator('#task input[type="radio"]').count(), 0, 'step 1 opens with a run, not a prediction');
  assert.equal(await page.locator('#task > p').count() <= 2, true, 'step 1 has little to read');
  await run(page);
  assert.match(await text(page, '#headline'), /about 0\.\d pairs|about 1\.\d pairs/);
  assert.match(await text(page, '#scenecap'), /After ten years: 1 of 2 nest sites in use/);
  assert.equal(await page.locator('#scene svg[role="img"]').count(), 1, 'the scene has a text alternative');
  assert.match(await text(page, '#after'), /Question 1 of 1/);
  // wrong answer: its own feedback, the question stays open
  await answer(page, 1);
  assert.match(await text(page, '#fb'), /Not yet\..*two, enough for two pairs.*Try again/s);
  assert.equal(await page.locator('#show').isHidden(), true, 'Show answer waits for Hint');
  await page.locator('#qhint').click();
  assert.match(await text(page, '#after'), /Hint\. What do barn owls eat/);
  await page.locator('#reteach').click();
  assert.match(await text(page, '#after'), /Reteach\. Every animal needs food/);
  assert.equal(await page.locator('#q-1').isChecked(), true, 'the chosen answer is kept when help opens');
  await answer(page, 0);
  assert.match(await text(page, '#after'), /too few voles to feed two pairs.*Answers checked: 1 of 1.*Key idea: Carrying capacity.*intraspecific competition/s);
  assert.equal(await page.locator('#after .learning-feedback').count(), 1, 'the shared praise component is used');
  await next(page);

  // step 2: no boxes gives a prompt, then six boxes change little
  assert.match(await text(page, '#task'), /Step 2 of 5/);
  assert.match(await text(page, '#task legend'), /^Predict: .*Run 10 years/s, 'the prediction says which control checks it');
  await page.locator('#pred-0').check();
  await run(page);
  assert.match(await text(page, '#compare'), /You predicted: rise to about 6/);
  assert.match(await text(page, '#after'), /Add some nest boxes, then run again/);
  await set(page, 'boxes', 6);
  await run(page);
  assert.match(await text(page, '#scenecap'), /1 of 8 nest sites in use/);
  assert.match(await text(page, '#after legend'), /Nest sites went from 2 to 8\. Pairs went from \d\.\d to \d\.\d\./);
  await answer(page, 0); await answer(page, 0);
  assert.match(await text(page, '#after'), /Key idea: Limiting factor/);
  await next(page);

  // step 3: the goal, the hint that names what is limiting, and the table
  await set(page, 'boxes', 0); await set(page, 'grass', 150);
  await page.locator('#hint').click();
  assert.match(await text(page, '#hintout'), /short of places to nest/);
  await set(page, 'grass', 100); await set(page, 'boxes', 6);
  await run(page);
  assert.match(await text(page, '#headline'), /Goal met/);
  assert.match(await text(page, '#compare'), /Last run .*This run:/s);
  assert.equal(await page.locator('#after table td').count(), 4, 'the four set-ups are compared in a table');
  await answer(page, 1); await answer(page, 0);
  assert.match(await text(page, '#after'), /Key idea: Interdependence/);
  await next(page);

  // step 4: the chicks graph and the vole years
  await run(page);
  assert.match(await text(page, '#chart'), /Chicks fledged each year/);
  await answer(page, 0); await answer(page, 0); await answer(page, 0);
  assert.match(await text(page, '#after'), /Key idea: Carrying capacity is not fixed/);
  await next(page);

  // step 5: the road, the map opens, screening meets the goal
  assert.match(await text(page, '#task'), /made up for this story.*Screening means tall hedges/s);
  await run(page);
  assert.match(await text(page, '#headline'), /Not yet.*killed on the road in ten years: \d+/s);
  assert.equal(await page.locator('#mapbox').evaluate(d => d.open), true, 'the map is open when the road matters');
  assert.match(await text(page, '#map'), /Hugglescote.*River Sence/s);
  await set(page, 'screened', true);
  await run(page);
  assert.match(await text(page, '#headline'), /Goal met/);
  await answer(page, 0); await answer(page, 0);
  assert.match(await text(page, '#after'), /Key idea: Human impact and conservation/);
  await next(page);

  // Apply: Show answer comes 10 seconds after Hint, with no countdown
  assert.match(await text(page, '#task'), /Apply the ideas/);
  await page.locator('#qhint').click();
  assert.equal(await page.locator('#show').isHidden(), true);
  await page.locator('#show').waitFor({ state: 'visible', timeout: 13000 });
  await page.locator('#show').click();
  assert.match(await text(page, '#fb'), /Answer shown\./);
  await answer(page, 0); await answer(page, 0); await answer(page, 0);
  assert.match(await text(page, '#after'), /Answers checked: 4 of 4.*end of Level 1/s);
  assert.doesNotMatch(await text(page, 'main'), /right first time|mastered|mastery/i);

  // work is restored after a reload, without replaying the celebration
  await page.locator('button[data-step="2"]').click();
  await page.reload();
  assert.match(await text(page, '#task'), /Step 3 of 5/);
  assert.match(await text(page, '#headline'), /Goal met/);
  assert.match(await text(page, '#after'), /Answers checked: 2 of 2/);
  assert.equal(await page.locator('[data-feedback-animate]').count(), 0);

  // Explore keeps every control open
  await page.locator('button[data-step="6"]').click();
  assert.equal(await page.locator('#task .seg').count(), 5, 'all five controls in Explore');
  await run(page);

  // start again clears this level only after a second press
  await page.locator('#restart').click();
  await page.locator('#restart-no').click();
  assert.match(await text(page, '#task'), /Every control is open/);
  await page.locator('#restart').click();
  await page.locator('#restart-yes').click();
  assert.match(await text(page, '#task'), /Step 1 of 5/);
  assert.equal(await page.locator('#steps .done').count(), 0);

  // keyboard: a control keeps focus after it redraws the scene
  await page.locator('button[data-step="2"]').click();
  await page.locator('button[data-set="grass"][data-val="50"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.dataset?.val), '50');
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-pressed')), 'true');
  await page.close();

  // 3. Layout and automated accessibility checks at 320 and 1280 px, light and dark.
  for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
    const p = await open({ width, height: 900 }, { colorScheme });
    assert.equal(await overflow(p), 0, `no sideways scrolling at ${width}px before a run`);
    await p.locator('button[data-step="4"]').click();
    await set(p, 'screened', true);
    await run(p);
    await pick(p, 1); await check(p);
    await p.locator('#qhint').click(); await p.locator('#reteach').click();
    await p.locator('details').evaluateAll(all => all.forEach(d => { d.open = true; }));
    assert.equal(await overflow(p), 0, `no sideways scrolling at ${width}px after a run`);
    await scan(p, `${width}px ${colorScheme}`);
    await p.close();
  }

  {
    const p = await open();
    assert.equal(await p.locator('#motion').isVisible(), false, 'no pause button is needed when nothing moves');
    assert.equal(await p.locator('#task .scene .sway').first().evaluate(e => getComputedStyle(e).animationName), 'none');
    assert.equal(await p.locator('#task .scene .fly').evaluate(e => getComputedStyle(e).display), 'none');
    await p.close();
  }
  // 7. Play: a new visitor starts here. Little reading, no prediction and no questions.
  {
    const p = await open(undefined, { stay: true });
    assert.match(await text(p, '#lead'), /Can you fill the land/);
    assert.match(await text(p, '#task-h'), /Round 1/);
    assert.equal(await p.locator('#task input[type="radio"]').count(), 0, 'the first round asks for no prediction');
    assert((await p.locator('#task p').first().innerText()).split(/\s+/).length < 45, 'the first round has only a few lines to read');
    assert.match(await text(p, '#points'), /Points left: 4 of 4/);
    // all the points on rough grass: plenty of food, nowhere extra to nest
    await p.locator('[data-pset="grass"][data-val="150"]').click();
    assert.match(await text(p, '#points'), /Points left: 0 of 4/);
    assert.equal(await p.locator('[data-pset="boxes"][data-val="6"]').getAttribute('aria-disabled'), 'true');
    await p.locator('[data-pset="boxes"][data-val="6"]').click({ force: true });
    assert.equal(await p.locator('[data-pset="boxes"][data-val="0"]').getAttribute('aria-pressed'), 'true', 'a choice that costs too much is refused');
    await run(p);
    assert.match(await text(p, '#result-h'), /Attempt 1/);
    assert.match(await text(p, '#headline'), /0 of 20 futures/);
    assert.match(await text(p, '#compare'), /Awards this round: 2 of 4.*Vole meadow.*New.*This award celebrates Charles Elton \(1900 to 1991, English ecologist\)/s);
    assert.equal(await p.locator('#after').isVisible(), false, 'no questions in Play');
    // rough grass and nest boxes together, with a point to spare
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click();
    await run(p);
    assert.match(await text(p, '#result-h'), /Attempt 2/);
    assert.match(await text(p, '#headline'), /16 of 20 futures \(80%\)/);
    assert.match(await text(p, '#compare'), /Awards this round: 4 of 4.*Georgina Mace \(1953 to 2020.*Your collection: 4 of 6/s);
    assert.equal(await p.locator('#chart circle').count(), 20);
    await p.reload();
    assert.match(await text(p, '#headline'), /16 of 20 futures/);
    await p.getByRole('button', { name: 'Next round' }).click();
    assert.match(await text(p, '#task-h'), /Round 2/);
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click(); await p.locator('[data-pset="screened"][data-val="true"]').click();
    await run(p);
    assert.match(await text(p, '#compare'), /Owls killed on the road in ten years: about 2.*Safe crossing/s);
    await p.locator('#steps button[data-step="2"]').click();
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click(); await p.locator('[data-pset="link"][data-val="true"]').click();
    await run(p);
    assert.match(await text(p, '#compare'), /Good neighbour.*Your collection: 6 of 6/s);
    await p.getByRole('button', { name: /Level 1: find out why/ }).click();
    assert.match(await text(p, '#task'), /Step 1 of 5/);
    await p.close();
    for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
      const q = await open({ width, height: 900 }, { colorScheme, stay: true });
      await q.locator('[data-pset="grass"][data-val="100"]').click(); await run(q);
      await q.locator('details').evaluateAll(all => all.forEach(d => { d.open = true; }));
      assert.equal(await overflow(q), 0, `Play: no sideways scrolling at ${width}px`);
      await scan(q, `Play ${width}px ${colorScheme}`);
      await q.close();
    }
  }

  // 5. Level 2: chance. Fixed seeds, so every number below is the same on every visit.
  {
    const p = await open();
    const sets = await p.evaluate(() => { const L = { grass: 100, boxes: 6, place: 'far' }, S = window.__chance.set;
      return { a: S(L, 400), big: S({ ...L, grass: 150 }, 600), small: S({ ...L, grass: 50 }, 400), cut: S({ ...L, imm: false }, 400) }; });
    assert(sets.a.min !== sets.a.max, 'chance makes runs of the same land differ');
    assert(sets.big.mean > sets.a.mean + 1, 'more rough grass raises the mean by more than chance does');
    assert(sets.small.lost > sets.big.lost, 'the small population ends with no pairs more often');
    assert(sets.cut.met < sets.a.met && sets.cut.lost > sets.a.lost, 'with no owls arriving the land does worse');
    await p.locator('#levels button[data-level="1"]').click();
    assert.match(await text(p, '#lead'), /Level 2/);
    assert.equal(await p.locator('#steps button').count(), 6);
    // step 1: three single runs are needed before the questions
    await run(p);
    assert.match(await text(p, '#after'), /Run it 2 more times/);
    assert.match(await text(p, '#headline'), /Run 1: .*5\.75 pairs/s);
    await run(p); await run(p);
    assert.equal(await p.locator('#compare .runs li').count(), 3);
    assert.match(await text(p, '#after'), /Question 1 of 2/);
    // options are shuffled the same way every time, and a wrong answer gets its own feedback
    const order = await p.locator('#after input[name="q"]').evaluateAll(all => all.map(i => i.id));
    assert.equal(order.length, 4);
    assert.notDeepEqual(await p.locator('button[data-step="1"]').click().then(() => run(p)).then(() => p.locator('#after input[name="q"]').evaluateAll(all => all.map(i => i.id))), ['q-0', 'q-1', 'q-2', 'q-3'], 'the correct answer is not always first');
    assert.match(await text(p, '#headline'), /16 of 20 runs \(80%\)/);
    assert.equal(await p.locator('#chart circle').count(), 20, 'one dot for each run');
    await pick(p, 1); await check(p);
    assert.match(await text(p, '#fb'), /Not yet\..*luckiest/s);
    await answer(p, 0);
    assert.equal(await p.locator('#fb').count(), 1);
    await pick(p, 1); await check(p);
    assert.equal(await p.locator('#fb').count(), 1, 'only one feedback box at a time');
    await answer(p, 0); await answer(p, 0);
    await next(p);
    // step 3: the same land twice, then more rough grass; the A-level note comes with the key idea
    await run(p);
    assert.equal(await p.locator('#chart circle').count(), 60);
    assert.match(await text(p, '#after'), /mean of 3\.9 pairs, then 3\.6.*difference of 0\.3/s);
    await answer(p, 0); await answer(p, 0);
    assert.match(await text(p, '#after'), /A-level: statistical tests/);
    await next(p);
    await run(p);
    assert.match(await text(p, '#headline'), /3 of 20.*50 hectares.*0 of 20/s);
    await answer(p, 0); await answer(p, 0); await next(p);
    await run(p);
    assert.match(await text(p, '#headline'), /16 of 20.*8 of 20/s);
    await answer(p, 0); await answer(p, 0); await next(p);
    for (let i = 0; i < 4; i++) await answer(p, 0);
    assert.match(await text(p, '#after'), /Answers checked: 4 of 4.*end of Level 2/s);
    // the level and step are restored, and each level keeps its own progress
    await p.reload();
    assert.match(await text(p, '#lead'), /Level 2/);
    assert.equal(await p.locator('#steps .done').count(), 5); // step 1's questions were left unanswered above
    await p.locator('#levels button[data-level="0"]').click();
    assert.match(await text(p, '#task'), /Step 1 of 5.*The land today/s);
    assert.equal(await p.locator('#steps .done').count(), 0);
    await p.locator('#levels button[data-level="1"]').click();
    await p.locator('#restart').click(); await p.locator('#restart-yes').click();
    assert.equal(await p.locator('#steps .done').count(), 0, 'start again clears this level');
    await p.close();
    for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
      const q = await open({ width, height: 900 }, { colorScheme });
      await q.locator('#levels button[data-level="1"]').click();
      await q.locator('button[data-step="4"]').click();
      await run(q); await pick(q, 1); await check(q);
      await q.locator('details').evaluateAll(all => all.forEach(d => { d.open = true; }));
      assert.equal(await overflow(q), 0, `Level 2: no sideways scrolling at ${width}px`);
      await scan(q, `Level 2 ${width}px ${colorScheme}`);
      await q.close();
    }
  }

  // 6. The time-lapse of a single run plays for people who have not asked for reduced motion, and can be skipped.
  {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await p.goto(site.base + PAGE);
    await p.locator('#levels button[data-level="1"]').click();
    await p.locator('#run').click();
    await p.waitForFunction(() => /Year 2 of 10/.test(document.querySelector('#scenecap').textContent));
    assert.equal(await p.locator('#headline').innerText(), '', 'the result waits until the years have played');
    assert.equal(await p.locator('#after').isVisible(), false);
    await p.locator('#run').click(); // pressing Run again while it plays does not start another run
    await p.locator('#skip').click();
    assert.match(await p.locator('#headline').innerText(), /Run 1: .*5\.75 pairs/s);
    assert.match(await p.locator('#after').innerText(), /Run it 2 more times/);
    await p.locator('#run').click();
    await p.locator('button[data-step="1"]').click(); // leaving the step stops the time-lapse
    await p.waitForTimeout(1500);
    assert.match(await p.locator('#task-h').innerText(), /Run it 20 times/);
    await p.locator('button[data-step="0"]').click();
    await p.reload();
    assert.equal(await p.locator('#compare .runs li').count(), 2, 'a run left part-way still counts and shows its result');
    // the scene moves, and Pause movement stops it and is remembered
    assert.notEqual(await p.locator('#task .scene .fly').evaluate(e => getComputedStyle(e).animationName), 'none');
    assert.equal(await p.locator('#task .scene .sway').first().evaluate(e => getComputedStyle(e).animationPlayState), 'running');
    await p.locator('#motion').click();
    assert.equal(await p.locator('#motion').innerText(), 'Play movement');
    assert.equal(await p.locator('#task .scene .sway').first().evaluate(e => getComputedStyle(e).animationPlayState), 'paused');
    await p.reload();
    assert.equal(await p.locator('#motion').getAttribute('aria-pressed'), 'true');
    assert.equal(await p.locator('#task .scene .fly').evaluate(e => getComputedStyle(e).animationPlayState), 'paused');
    assert.deepEqual(errors, []);
    await p.close();
  }

  // 4. Saving failure is reported.
  {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await p.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
    await p.goto(site.base + PAGE);
    await p.locator('#run').click();
    assert.equal(await p.locator('#save-warning').isVisible(), true, 'a failed save is reported');
    await p.close();
  }

  assert.deepEqual(errors, [], 'no page or console errors');
  console.log('Barn owl model: Play (three rounds, points, awards), Level 1 (model direction, five steps, Apply, help timing, restore, restart, keyboard), Level 2 (chance, sets of runs, shuffled options, own progress), 320/1280 px light and dark, axe and save warning all passed.');
} finally {
  await browser.close();
  await new Promise(resolve => site.server.close(resolve));
}
