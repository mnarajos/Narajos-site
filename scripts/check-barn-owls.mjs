#!/usr/bin/env node
// Browser check for the barn owl model (/teaching/simulations/barn-owls/): Play (three warden rounds), Level 1 (what limits a population) and Level 2 (chance).
// Play: it plays the rounds, checks the verdict, the awards, the graph of the ten years, the film controls and the rules over every set of choices.
// Levels 1 and 2: it walks the steps and the Apply questions, tries a wrong answer, Hint, Reteach and Show answer,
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

  // 7. Play: a new visitor starts here. Little reading, no prediction and no questions. (This part runs with reduced motion: nothing plays by itself.)
  {
    const p = await open(undefined, { stay: true });
    const got = () => p.locator('.awchip.got').evaluateAll(all => all.map(x => x.dataset.aw));
    assert.match(await text(p, '#lead'), /Can you fill the land/);
    assert.match(await text(p, '#task-h'), /Round 1/);
    assert.equal(await p.locator('#task input[type="radio"]').count(), 0, 'the first round asks for no prediction');
    assert((await p.locator('#task p').first().innerText()).split(/\s+/).length <= 25, 'the first round opens with two short sentences');
    assert.equal(await p.locator('#result').isVisible(), false, 'Play keeps everything in the round card');
    assert.equal(await p.locator('#after').isVisible(), false, 'no questions in Play');
    const runBox = await p.locator('#run').boundingBox();
    assert(runBox.y + runBox.height <= 844, 'Run is on the first screen of a phone');
    assert.doesNotMatch(await text(p, 'header.bo-top'), /AQA|Key Stage/, 'the specification codes are not at the top');
    assert.match(await p.locator('details.limits').nth(1).evaluate(d => d.textContent), /For teachers.*AQA GCSE Biology 4\.7\.1/s);
    assert.equal(await p.locator('#levels button[data-level="2"]').innerText(), 'Play');
    assert.equal(await p.locator('#levels button[data-level="0"]').getAttribute('aria-label'), 'Level 1: What limits a population');
    assert.match(await text(p, '#points'), /Points left:.*4 of 4/s);
    const gap = () => p.evaluate(() => Math.round(document.querySelector('#pside').getBoundingClientRect().top - document.querySelector('#pscene').getBoundingClientRect().bottom));
    assert(await gap() < 60, 'the choices start just under the picture, so a choice is seen to change it');
    // nothing chosen. The first ten years of a round wait for the student: each year stays until Next year is pressed
    await run(p);
    assert.equal(await p.locator('#verdict').count(), 0, 'the first ten years of a round do not jump to the result');
    assert.match(await text(p, '#pcap'), /^Year 1: .*1 pair\.$/);
    assert.match(await text(p, '#pbadge'), /^Year 1: 1 pair$/);
    assert.match(await text(p, '#pev'), /\+2 chicks.*−3 died over winter/s, 'a stepped year shows what happened in it');
    assert.equal(await p.evaluate(() => document.activeElement.id), 'fnext', 'focus moves to Next year');
    assert.deepEqual(await p.locator('#runbar button').allInnerTexts(), ['Next year', 'Play', 'Skip'], 'Next year comes first while the years wait');
    assert.equal(await p.locator('#fnext').evaluate(b => b.classList.contains('ghost')), false, 'Next year is the main button while the years wait');
    assert.equal(await p.locator('#fpause').getAttribute('aria-label'), 'Play the rest of the ten years');
    assert.deepEqual(await p.locator('#pgrid').evaluate(g => [g.classList.contains('stepping'), g.classList.contains('playing')]), [true, false]);
    // the graph of the ten years is never blurred or faded (owner, 31 December 2026). On a phone it sits under the picture while the years run
    const sharp = () => p.locator('#pbottom').evaluate(e => { const s = getComputedStyle(e); return [s.filter, s.opacity]; });
    const under = sel => p.evaluate(q => Math.round(document.querySelector(q).getBoundingClientRect().top - document.querySelector('#pscene').getBoundingClientRect().bottom), sel);
    const shape = () => p.locator('.ytab').evaluate(t => Math.round(t.getBoundingClientRect().height));
    assert.deepEqual(await sharp(), ['none', '1'], 'the graph is sharp while the years wait');
    assert.equal(await text(p, '#pbottom h3'), 'Pairs of owls, year by year');
    assert(await under('#pbottom') < await under('#pside'), 'while the years run the graph is under the picture, above the choices');
    const held = await under('#pbottom'), tall = await shape(); // the space between holds the year's line and its gains and losses
    for (let i = 0; i < 9; i++) { await p.locator('#fnext').click();
      assert.equal(await under('#pbottom'), held, 'the graph does not jump from year to year');
      assert.equal(await shape(), tall, 'the graph keeps its shape from year to year'); }
    assert.match(await text(p, '#pcap'), /^Year 10: .*1 pair\.$/);
    assert.equal(await p.locator('#fnext').innerText(), 'See the result');
    await p.locator('#fnext').click();
    assert(await gap() < await under('#pbottom'), 'after the ten years the choices are under the picture again');
    // a clear verdict, no awards, and no reason given yet
    assert.match(await text(p, '#verdict'), /Not yet\s*1 pair after 10 years/);
    assert.equal(await p.evaluate(() => document.activeElement.id), 'verdict', 'focus moves to the verdict');
    assert.match(await p.locator('#verdict details.sure').evaluate(d => d.textContent), /How sure is this\?.*one typical ten years.*3 pairs or more in 0 of 100 runs \(0%\)/s, 'rounds 1 and 2 say how often the choices reach the goal, as a count and a percentage');
    assert((await p.locator('#verdict details.sure summary').boundingBox()).height >= 44);
    assert.deepEqual(await got(), [], 'no award without the goal');
    await p.locator('#album summary').click();
    assert.match(await text(p, '#album'), /Full house.*Rounds 1, 2 and 3: reach the goal\..*Thrifty warden.*Rounds 1 and 3: reach the goal with points left over\..*Vole meadow.*Rounds 2 and 3: .*Safe crossing.*Round 2: reach the goal with 3 or fewer owls killed on the road\./s);
    assert.equal(await p.locator('.held').count(), 0, 'what held the owls back waits for a second miss');
    assert(await p.evaluate(() => document.querySelector('#pside').getBoundingClientRect().top - document.querySelector('#verdict').getBoundingClientRect().top) < 520, 'after a miss the choices are on the same screen as the verdict and the picture');
    assert(await gap() < 60);
    assert.match(await text(p, '#album summary'), /My awards: 0 of 6/);
    // all the points on rough grass: plenty of food, nowhere extra to nest
    await p.locator('[data-pset="grass"][data-val="150"]').click();
    assert.equal(await p.locator('#verdict').count(), 0, 'changing a choice clears the old result');
    assert.match(await text(p, '#points'), /0 of 4/);
    assert.equal(await p.locator('[data-pset="boxes"][data-val="6"]').getAttribute('aria-disabled'), 'true');
    await p.locator('[data-pset="boxes"][data-val="6"]').click({ force: true });
    assert.equal(await p.locator('[data-pset="boxes"][data-val="0"]').getAttribute('aria-pressed'), 'true', 'a choice that costs too much is refused');
    assert.equal(await p.locator('#pmsg').isVisible(), true, 'the refusal is shown to everyone');
    assert.match(await text(p, '#pmsg'), /Not enough points/);
    await run(p); // a later run in the same round: with reduced motion its result appears at once
    assert.match(await text(p, '#verdict'), /Not yet\s*2 pairs after 10 years/);
    assert.match(await text(p, '.held'), /Held back by too few places to nest/);
    assert.deepEqual(await got(), []);
    await p.locator('#pcount summary').click();
    assert.match(await text(p, '#pcount'), /\+83 chicks.*\+13 arrived.*−62 died over winter.*−15 moved away.*−19 found no nest site with enough food.*started with 4 owls and ended with 4\. Most young barn owls leave/s);
    assert.equal(await p.locator('.awchip').count(), 0, 'after a miss the result shows no awards; My awards says how to earn them');
    // rough grass and nest boxes together, with a point to spare
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click();
    await run(p);
    assert.match(await text(p, '#verdict'), /Goal met\s*4 pairs after 10 years/);
    assert.deepEqual(await got(), ['full', 'thrifty']);
    assert.equal(await p.locator('.awchip .pill').count(), 2, 'both awards are new');
    assert.equal(await p.locator('.ytab .prow td').nth(9).locator('svg').count(), 4, 'the graph stacks one owl face for each pair');
    // the graph reads without a key: the goal is written on its line, each stack has its number under it, and the voles are drawn as voles
    assert.equal(await text(p, '.ytab .gl'), 'Goal: 3', 'the goal is written on its line');
    const cols = await p.locator('.ytab .prow td').evaluateAll(tds => tds.map(td => { const b = td.querySelector('b'), k = td.querySelector('.stk').getBoundingClientRect();
      return [td.querySelectorAll('.stk svg').length, +b.textContent, Math.round(b.getBoundingClientRect().top - k.bottom), b.getBoundingClientRect().height]; }));
    assert.equal(cols.length, 10);
    assert(cols.every(([faces, n]) => faces === n), 'the number under each stack counts its owl faces');
    assert(cols.every(([, , below, h]) => below >= 0 && h >= 14), 'each number is written under its stack, clear of the goal line');
    // the two lines are borders, one piece in each column, so they are the same thickness in every column
    const line = await p.locator('.ytab .prow td').nth(9).evaluate(td => { const stk = td.querySelector('.stk'), f = [...stk.querySelectorAll('svg')].map(x => x.getBoundingClientRect());
      const before = getComputedStyle(stk, '::before'), floor = stk.getBoundingClientRect().bottom - parseFloat(getComputedStyle(stk).borderBottomWidth), goal = floor - parseFloat(before.bottom);
      return { gap: f[2].top - goal, fourth: f[3].bottom - goal }; }); // the faces are stacked from the base line, so f[2] is the third pair and f[3] the fourth; goal is the lower edge of the goal line
    assert(line.gap >= 0 && line.gap <= 2 && Math.abs(line.fourth) <= 1, 'the goal line runs along the top of the third pair: a stack that reaches it has met the goal');
    const pieces = await p.locator('.ytab .prow td .stk').evaluateAll(all => all.map(k => { const b = getComputedStyle(k, '::before'); return [getComputedStyle(k).borderBottomWidth, getComputedStyle(k).borderBottomStyle, b.borderTopWidth, b.borderTopStyle, b.bottom].join(' '); }));
    assert.deepEqual([pieces.length, [...new Set(pieces)]], [10, ['2px solid 2px solid 51px']], 'every column carries the same piece of the base line and of the goal line');
    const voles = await p.locator('.ytab .vrow td').evaluateAll(tds => tds.map(td => [td.querySelectorAll('.vm').length, td.querySelector('.sr-only').textContent]));
    assert(voles.every(([n, w]) => ['few', 'average', 'many'][n - 1] === w), 'each vole year is drawn as one, two or three voles, with its word for a screen reader');
    assert.equal(await p.locator('.ytab .vb').count(), 0, 'no bars to decode');
    assert.doesNotMatch(await text(p, '#pchart'), /1 pair|few or many/, 'the graph needs no key for pairs or voles');
    // what happens to owls: six pictures, each different, each with its words beside it
    const pics = await p.evaluate(() => ['chick', 'arrive', 'lost', 'lorry', 'leave', 'noplace'].map(k => window.__play.sym(k)));
    assert.equal(new Set(pics).size, 6, 'each thing that happens to an owl has its own picture');
    assert(pics[1].includes('sym wide') && pics[4].includes('sym wide') && !pics[0].includes('wide'), 'arriving and moving away are each a bird and a patch of ground, so they are wider');
    assert.match(await p.locator('.ytab').getAttribute('aria-label'), /goal: 3 pairs/);
    assert.equal(await p.locator('.ytab thead th[scope="col"]').count(), 10, 'the years are column headers');
    assert(await p.locator('.ytab .yrow').evaluate(r => r.getBoundingClientRect().top > document.querySelector('.ytab .wrow').getBoundingClientRect().top), 'the row of years is drawn at the foot of the table');
    assert(await p.locator('.ytab .prow th').evaluate(h => h.getBoundingClientRect().width) > 50, 'the first column is wide enough for its labels');
    assert.equal(await p.locator('.ytab .wrow .sym').count() > 0, true, 'wet and hard winters are marked');
    // with reduced motion the ten years do not play; they can be stepped through
    assert.equal(await p.locator('#fwatch').innerText(), 'Step through the ten years');
    await p.locator('#fwatch').click();
    assert.match(await text(p, '#pcap'), /^Year 1: /);
    assert.equal(await p.evaluate(() => document.activeElement.id), 'fnext');
    await p.locator('#fnext').click();
    assert.match(await text(p, '#pcap'), /^Year 2: /);
    assert.match(await text(p, '#pev'), /chick/);
    for (let i = 0; i < 8; i++) await p.locator('#fnext').click();
    assert.match(await text(p, '#pcap'), /^Year 10: .*4 pairs\.$/);
    assert.equal(await p.locator('#fnext').innerText(), 'See the result');
    await p.locator('#fnext').click();
    assert.match(await text(p, '#verdict'), /Goal met/);
    await p.reload();
    assert.match(await text(p, '#verdict'), /Goal met\s*4 pairs after 10 years/, 'a result is restored after a reload');
    assert.equal(await p.locator('.awchip .pill').count(), 0, 'an award is new only once');
    // round 2: the road
    await p.getByRole('button', { name: 'Next round' }).click();
    assert.match(await text(p, '#task-h'), /Round 2/);
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click(); await p.locator('[data-pset="screened"][data-val="true"]').click();
    await run(p);
    assert.match(await text(p, '#pcap'), /^Year 1: /, 'the first ten years of round 2 wait as well');
    await p.locator('#fskip').click();
    assert.match(await text(p, '#verdict'), /Goal met\s*4 pairs after 10 years/);
    assert.equal(await p.evaluate(() => document.activeElement.id), 'verdict', 'Skip moves focus to the verdict');
    assert.match(await p.locator('#verdict details.sure').evaluate(d => d.textContent), /3 pairs or more in \d+ of 100 runs \(\d+%\)/);
    assert.deepEqual(await got(), ['full', 'crossing']);
    await p.locator('.awchip[data-aw="meadow"]').click();
    assert.match(await text(p, '#awinfo'), /To earn it: reach the goal with 150 hectares of rough grass/, 'an award not yet earned says how to earn it');
    await p.locator('.awchip[data-aw="crossing"]').click();
    assert.match(await text(p, '#awinfo'), /Tall hedges make owls fly up and over the traffic/);
    await p.locator('#pcount summary').click();
    assert.match(await text(p, '#pcount'), /−2 killed on the road/);
    // round 3: cut off, and run 20 times
    await p.locator('#steps button[data-step="2"]').click();
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click(); await p.locator('[data-pset="link"][data-val="true"]').click();
    await run(p); // round 3 shows 20 runs at once, so nothing is stepped
    assert.match(await text(p, '#verdict'), /Goal met\s*3 pairs or more in 17 of 20 runs \(85%\).*No pairs were left in 1 of 20 runs/s);
    assert.equal(await p.locator('#verdict details.sure').count(), 0, 'round 3 shows its 20 runs instead of the fold');
    assert.equal(await p.locator('.tiles button').count(), 20);
    assert.equal(await p.locator('.tiles button.met').count(), 17);
    assert.equal(await p.locator('.tiles button.none').count(), 1);
    assert.deepEqual(await got(), ['full', 'thrifty', 'safe', 'neighbour']);
    await p.locator('.awchip[data-aw="safe"]').click();
    assert.match(await text(p, '#awinfo'), /This award celebrates Georgina Mace \(1953 to 2020, British conservation scientist\)/);
    assert.match(await text(p, '#album summary'), /My awards: 5 of 6/);
    await p.locator('[data-tile="19"]').click();
    assert.match(await text(p, '#pcap'), /Run 20 of 20/);
    assert.equal(await p.locator('[data-tile="19"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await p.locator('.ytab .prow td').nth(9).locator('svg').count(), 0, 'the chosen run ended with no pairs');
    await p.reload();
    assert.equal(await p.locator('[data-tile="19"]').getAttribute('aria-pressed'), 'true', 'the chosen run is restored');
    // the other way to win round 3 earns the last award
    await p.locator('[data-pset="link"][data-val="false"]').click(); await p.locator('[data-pset="grass"][data-val="150"]').click(); await p.locator('[data-pset="boxes"][data-val="6"]').click();
    await run(p);
    assert.match(await text(p, '#verdict'), /Goal met\s*3 pairs or more in 16 of 20 runs/);
    assert.deepEqual(await got(), ['full', 'meadow']);
    await p.locator('.awchip[data-aw="meadow"]').click();
    assert.match(await text(p, '#awinfo'), /This award celebrates Charles Elton \(1900 to 1991, English ecologist\)/);
    assert.match(await text(p, '#album summary'), /My awards: 6 of 6/);
    await p.locator('#album summary').click();
    assert.match(await text(p, '#album'), /Vole meadow.*Charles Elton.*Safe crossing.*Safe hands.*Georgina Mace.*Good neighbour/s, 'the album keeps every award and its person');
    assert.equal(await p.getByRole('button', { name: /Level 1: find out why it works/ }).count(), 1, 'the last round leads on to Level 1');
    // keyboard: the bar that holds Run never covers the control that has focus
    await p.evaluate(() => { scrollTo(0, 0); document.querySelector('#steps button').focus(); });
    for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab');
      const hit = await p.evaluate(() => { const a = document.activeElement, bar = document.querySelector('#runbar'); if (!a || !bar || !a.closest('#task') || bar.contains(a)) return null;
        const r = a.getBoundingClientRect(), b = bar.getBoundingClientRect(); return r.bottom > b.top + 1 && r.top < b.bottom ? (a.id || a.textContent.trim().slice(0, 30)) : null; });
      assert.equal(hit, null, 'a focused control is hidden behind the Run bar');
      if (await p.evaluate(() => document.activeElement.id === 'run')) break; }
    assert.equal(await p.evaluate(() => document.activeElement.id), 'run', 'Run is reached by Tab after the choices');
    // the 20 tiles are one stop for the Tab key, and the arrow keys move between them
    assert.equal(await p.locator('.tiles button[tabindex="0"]').count(), 1);
    await p.locator('.tiles button[tabindex="0"]').focus();
    const from = +(await p.evaluate(() => document.activeElement.dataset.tile));
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown');
    assert.equal(+(await p.evaluate(() => document.activeElement.dataset.tile)), from + 6);
    await p.keyboard.press('Home'); await p.keyboard.press('Enter');
    assert.equal(await p.locator('[data-tile="0"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await p.evaluate(() => document.activeElement.dataset.tile), '0', 'focus stays on the chosen tile');
    assert.match(await text(p, '#pcap'), /Run 1 of 20/);
    // starting Play again clears its choices, results and awards, after a second press
    await p.locator('#restart').click();
    assert.match(await text(p, '#again'), /clears your choices, results and awards in Play/);
    await p.locator('#restart-yes').click();
    assert.match(await text(p, '#task-h'), /Round 1/);
    assert.match(await text(p, '#album summary'), /My awards: 0 of 6/);
    assert.equal(await p.locator('#verdict').count(), 0);
    assert.equal(await p.locator('[data-pset="grass"][data-val="25"]').getAttribute('aria-pressed'), 'true');
    await p.getByRole('button', { name: 'Level 1: What limits a population' }).click();
    assert.match(await text(p, '#task'), /Step 1 of 5/);
    await p.close();
    // layout, label size and automated accessibility checks, with a result on show
    for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
      const q = await open({ width, height: 900 }, { colorScheme, stay: true });
      await q.locator('[data-pset="grass"][data-val="100"]').click(); await q.locator('[data-pset="boxes"][data-val="4"]').click(); await run(q);
      assert.equal(await overflow(q), 0, `Play: no sideways scrolling at ${width}px in the first stepped year`);
      await scan(q, `Play, first stepped year, ${width}px ${colorScheme}`);
      await q.locator('#fskip').click();
      await q.locator('.awchip').first().click(); await q.locator('#fwatch').click(); await q.locator('#fnext').click();
      assert.equal(await overflow(q), 0, `Play: no sideways scrolling at ${width}px while stepping`);
      await scan(q, `Play, stepping, ${width}px ${colorScheme}`);
      await q.locator('#fskip').click();
      await q.locator('details').evaluateAll(all => all.forEach(d => { d.open = true; }));
      assert.equal(await overflow(q), 0, `Play: no sideways scrolling at ${width}px`);
      const small = await q.evaluate(() => { const out = new Set(), w = document.createTreeWalker(document.querySelector('#task'), NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const e = w.currentNode.parentElement; if (!w.currentNode.nodeValue.trim() || e.closest('.sr-only')) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 14) out.add(e.className + ' ' + f); }
        return [...out]; });
      assert.deepEqual(small, [], `Play: every label is at least 14px at ${width}px`);
      await scan(q, `Play ${width}px ${colorScheme}`);
      await q.locator('#steps button[data-step="2"]').click();
      await q.locator('[data-pset="link"][data-val="true"]').click(); await run(q); await q.locator('[data-tile="3"]').click();
      assert.equal(await overflow(q), 0, `Play round 3: no sideways scrolling at ${width}px`);
      const tile = await q.locator('.tiles button').first().boundingBox();
      assert(tile.width >= 44 && tile.height >= 44, `Play round 3: tiles are at least 44px at ${width}px, got ${tile.width} by ${tile.height}`);
      await scan(q, `Play round 3 ${width}px ${colorScheme}`);
      await q.close();
    }
  }

  // 8. Play's rules, checked over every set of choices a student can afford.
  {
    const p = await open(undefined, { stay: true });
    const all = await p.evaluate(() => { const P = window.__play, out = [], base = { grass: 25, boxes: 0, place: 'far', screened: false, link: false };
      P.steps.forEach((st, i) => { const lists = st.controls.map(k => Object.keys(P.cost[k]).map(v => v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v));
        const walk = (j, c) => { if (j < st.controls.length) { for (const v of lists[j]) walk(j + 1, Object.assign({}, c, { [st.controls[j]]: v })); return; }
          const cost = st.controls.reduce((t, k) => t + P.cost[k][c[k]], 0); if (cost > st.budget) return;
          const R = P.eval(i, Object.assign({}, base, c)); out.push({ round: i + 1, c, cost, met: R.met, won: R.won, last: R.typ.last, road: R.typ.road, wins: R.wins, noneLeft: R.noneLeft, runs: R.runs }); };
        walk(0, {}); });
      return out; });
    const round = r => all.filter(x => x.round === r);
    assert.deepEqual([1, 2, 3].map(r => round(r).length), [10, 38, 22], 'sets of choices within the points');
    assert(all.every(x => x.met || x.won.length === 0), 'an award needs the goal');
    assert(all.every(x => !x.met || x.won.includes('full')), 'reaching the goal earns Full house');
    assert(round(1).concat(round(2)).every(x => x.runs === 100 && x.met === (x.last >= 3)), 'rounds 1 and 2 judge the typical ten years of 100 runs');
    assert(round(3).every(x => x.runs === 20 && x.met === (x.wins >= 15)), 'round 3 judges 20 runs');
    for (const [r, ids] of [[1, ['full', 'thrifty']], [2, ['full', 'crossing', 'meadow']], [3, ['full', 'thrifty', 'meadow', 'safe', 'neighbour']]]) for (const id of ids) assert(round(r).some(x => x.won.includes(id)), `round ${r}: ${id} can be earned`);
    const r1 = (g, b) => round(1).find(x => x.c.grass === g && x.c.boxes === b);
    assert(!r1(25, 0).met && !r1(25, 4).met && !r1(25, 6).met, 'nest boxes without food do not reach the goal');
    assert(!r1(50, 0).met && !r1(100, 0).met && !r1(150, 0).met, 'rough grass without nest boxes does not reach the goal');
    assert(r1(100, 4).met && r1(100, 6).met, 'rough grass and nest boxes together reach the goal');
    assert(round(2).filter(x => x.won.includes('crossing')).every(x => x.c.screened && x.c.place === 'far'), 'Safe crossing needs tall hedges and boxes far from the road');
    assert(round(2).every(x => !(x.won.includes('crossing') && x.won.includes('meadow'))), 'round 2 has two different ways to win');
    assert(round(3).filter(x => x.c.link).every(x => x.noneLeft <= round(3).find(y => !y.c.link && y.c.grass === x.c.grass && y.c.boxes === x.c.boxes).noneLeft), 'linked land never loses its owls more often');
    const wrong = await p.evaluate(() => { let wrong = 0; const P = window.__play, base = { grass: 25, boxes: 0, place: 'far', screened: false, link: false };
      for (const [i, c] of [[0, { grass: 100, boxes: 4 }], [0, { grass: 25, boxes: 0 }], [1, { grass: 150, boxes: 4, place: 'near' }], [1, { grass: 100, boxes: 4, screened: true }], [2, { grass: 100, boxes: 4, link: true }], [2, { grass: 25, boxes: 6 }]])
        for (const r of P.runs(i, Object.assign({}, base, c))) { let owls = 4;
          for (let y = 0; y < 10; y++) { owls += r.chicks[y] + r.arrived[y] - r.died[y] - r.roadYear[y] - r.left[y] - r.noPlace[y]; if (owls !== r.owls[y] || r.owls[y] < 2 * r.pairs[y]) wrong++; } }
      return wrong; });
    assert.equal(wrong, 0, 'in every year: owls before + chicks + arrived - died - killed on the road - moved away - found no nest site with enough food = owls after');
    await p.close();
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
    assert.equal(await p.locator('#motion').count(), 0, 'no Pause movement button, because nothing moves by itself');
    assert.equal(await p.locator('.scene .sway, .scene .fly, .scene .scurry, .scene .tw, .scene .drift').count(), 0);
    assert.equal(await p.locator('#task .scene *').evaluateAll(all => all.filter(e => getComputedStyle(e).animationName !== 'none').length), 0, 'nothing in the scene moves while the page waits');
    assert.deepEqual(errors, []);
    await p.close();
  }

  // 9. Play with motion. The first ten years of a round wait for the student. Later ones play in the round's own picture, one year a second,
  // and can be paused, stepped and skipped. Nothing else moves.
  {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await p.goto(site.base + PAGE);
    const moving = () => p.locator('#task .scene *').evaluateAll(all => all.filter(e => getComputedStyle(e).animationName !== 'none').length);
    const year = async () => +(await p.locator('#pcap').innerText()).match(/^Year (\d+)/)[1];
    assert.equal(await moving(), 0, 'nothing moves while the page waits');
    assert.equal(await p.locator('#motion').count(), 0);
    await p.locator('#run').click();
    assert.equal(await p.locator('#fnext').isVisible(), true, 'the film controls take the place of Run');
    assert.equal(await p.locator('#run').count(), 0);
    assert.equal(await p.locator('#verdict').count(), 0, 'the verdict waits until the years are over');
    assert.equal(await year(), 1);
    await p.waitForTimeout(1500);
    assert.equal(await year(), 1, 'the first ten years of a round wait for Next year, with motion too');
    assert.match(await p.locator('#pev').innerText(), /chick|died|moved|arrived|nest site|No owls gained or lost/, 'a waiting year shows what happened in it');
    assert.equal(await p.locator('#pgrid').evaluate(g => g.classList.contains('playing')), false);
    await p.locator('#fnext').click();
    assert.equal(await year(), 2, 'Next year steps one year');
    // Play: the rest of the years play, one a second, with the year and the pairs written on the picture and the graph gaining a column under it
    await p.locator('#fpause').click();
    assert.equal(await p.locator('#fpause').innerText(), 'Pause');
    assert.deepEqual(await p.locator('#runbar button').allInnerTexts(), ['Pause', 'Next year', 'Skip']);
    assert.match(await p.locator('#pbadge').innerText(), /^Year 2: \d+ pairs?$/, 'Play holds the year on show before it goes on');
    const t1 = Date.now();
    await p.waitForFunction(() => /^Year 4/.test((document.querySelector('#pbadge') || {}).textContent || ''));
    assert(Date.now() - t1 > 1700, 'each year is held for about a second');
    assert.match(await p.locator('#pbadge').innerText(), /^Year \d+: \d+ pairs?$/, 'the year and its pairs are written on the picture');
    assert.equal(await p.locator('#pcap').innerText(), 'An owl face marks a nest site used by a pair.', 'the caption does not change while the years play');
    assert.equal(await p.locator('#pev').innerText(), '', 'nothing has to be read while the years play');
    assert.equal(await p.locator('#pgrid').evaluate(g => g.classList.contains('playing')), true);
    assert.deepEqual(await p.locator('#pbottom').evaluate(e => { const s = getComputedStyle(e); return [s.filter, s.opacity]; }), ['none', '1'], 'the graph is not blurred or faded while the years play');
    assert(await p.evaluate(() => +document.querySelector('#pbadge').textContent.match(/^Year (\d+)/)[1] === document.querySelectorAll('.ytab .prow td b:not(:empty)').length), 'the graph gains one column for each year played');
    assert.equal(await p.locator('.ytab .prow td .stk').count(), 10, 'the years still to come keep their piece of the base line and the goal line');
    assert.equal(await p.locator('#pslots, .goalrow .slots').count(), 0, 'the goal row does not change while the years play');
    const bar = await p.locator('#runbar').boundingBox();
    assert(bar.y + bar.height <= 845, 'the film controls stay in view');
    await p.locator('#fpause').click();
    assert.equal(await p.locator('#fpause').innerText(), 'Play');
    assert.equal(await p.locator('#pbottom').evaluate(e => getComputedStyle(e).filter), 'none', 'a paused graph is sharp');
    const at = await year(), cap = await p.locator('#pcap').innerText();
    assert.match(cap, /pairs?\.$/, 'a paused year is shown whole, with its pairs');
    await p.waitForTimeout(1300);
    assert.equal(await p.locator('#pcap').innerText(), cap, 'paused means paused');
    assert.match(await p.locator('#pev').innerText(), /chick|died|moved|arrived|nest site|No owls gained or lost/, 'a paused year shows what happened in it');
    await p.locator('#fnext').click();
    assert.equal(await year(), at + 1, 'Next year steps one year');
    assert.equal(await p.locator('.ytab .yrow th.now').innerText(), String(at + 1));
    await p.locator('#fpause').click();
    await p.waitForSelector('#verdict', { timeout: 20000 });
    assert.match(await p.locator('#verdict').innerText(), /Not yet/);
    assert.equal(await p.locator('#run').isVisible(), true);
    // a later run in the same round plays by itself: ten years, one a second. Then Skip
    await p.locator('[data-pset="grass"][data-val="100"]').click(); await p.locator('[data-pset="boxes"][data-val="4"]').click();
    const t0 = Date.now(); await p.locator('#run').click();
    assert.equal(await p.locator('#fpause').innerText(), 'Pause', 'a later run in the same round plays');
    await p.waitForSelector('#verdict', { timeout: 20000 });
    assert(Date.now() - t0 > 9000 && Date.now() - t0 < 14000, 'the ten years play in about ten seconds');
    assert.equal(await moving(), 0, 'nothing moves once the years have played');
    await p.locator('#fwatch').click(); await p.locator('#fskip').click();
    assert.match(await p.locator('#verdict').innerText(), /Goal met/);
    // leaving the round stops the film
    await p.locator('#fwatch').click(); await p.locator('#steps button[data-step="1"]').click();
    await p.waitForTimeout(1300);
    assert.match(await p.locator('#task-h').innerText(), /Round 2/);
    assert.equal(await p.locator('#fpause').count(), 0);
    assert.match(await p.locator('#pcap').innerText(), /^Now: /);
    // round 3: the 20 runs appear at once, and one run can be watched
    await p.locator('#steps button[data-step="2"]').click();
    await p.locator('#run').click();
    assert.equal(await p.locator('.tiles button').count(), 20);
    await p.locator('[data-tile="0"]').click(); await p.locator('#fwatch').click();
    await p.waitForFunction(() => /^Year 2/.test((document.querySelector('#pbadge') || {}).textContent || ''));
    assert.equal(await p.locator('.tiles button').count(), 20, 'the 20 runs stay on show while one plays');
    await p.locator('#fskip').click();
    assert.match(await p.locator('#pcap').innerText(), /Run 1 of 20/);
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

  // 10. A visit saved before this version keeps its choices and its Level 1 and Level 2 work, but its Play results and awards were judged by other rules and are cleared.
  {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await p.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1');
      localStorage.setItem('narajos-barn-owls-v1', JSON.stringify({ level: 2, at: [0, 0, 0], step: 0, play: { p1: { grass: 150, boxes: 0, place: 'far', screened: false, link: false } }, tries: { p1: 1 }, pran: { p1: true }, awards: { meadow: true, safe: true }, still: true, grass: 25, boxes: 0, place: 'far', road: false, screened: false, pred: {}, ran: {}, runs: {}, qa: { t1: { right: true } } })); } });
    await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await p.goto(site.base + PAGE);
    assert.equal(await p.locator('#verdict').count(), 0, 'an old result is not shown as if it had been judged by the new rules');
    assert.equal(await p.locator('[data-pset="grass"][data-val="150"]').getAttribute('aria-pressed'), 'true', 'the old choices are kept');
    const saved = await p.evaluate(() => { document.querySelector('[data-pset="boxes"][data-val="0"]').click(); return JSON.parse(localStorage.getItem('narajos-barn-owls-v1')); });
    assert.deepEqual([saved.ver, saved.awards, saved.pran, saved.still, saved.qa.t1.right], [2, {}, {}, undefined, true]);
    await p.close();
  }

  assert.deepEqual(errors, [], 'no page or console errors');
  console.log('Barn owl model: Play (three rounds, the first ten years of a round stepped, verdicts, awards only with the goal, the graph of the ten years, film controls, rules over every set of choices, an older saved visit), Level 1 (model direction, five steps, Apply, help timing, restore, restart, keyboard), Level 2 (chance, sets of runs, shuffled options, own progress), 320/1280 px light and dark, axe and save warning all passed.');
} finally {
  await browser.close();
  await new Promise(resolve => site.server.close(resolve));
}
