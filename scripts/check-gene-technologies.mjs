#!/usr/bin/env node
// Browser check for the Gene technologies page (/teaching/simulations/gene-technologies/): the polymerase chain
// reaction model, the gel electrophoresis and genetic fingerprinting model, the recombinant DNA model, and the DNA probes model.
// The expected molecule numbers and the order of events follow AQA specification 3.8.4.1 and the mark scheme
// for A-level Biology Paper 2, June 2021 question paper (autumn 2021 series), question 08.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const PAGE = '/teaching/simulations/gene-technologies/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
const open = async (viewport = { width: 1280, height: 900 }, options = {}) => {
  const page = await browser.newPage({ viewport, ...options });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  // Guided mode shows the Core tasks; Practice shows Investigate further and Apply (see /assets/sim-modes.js).
  await page.goto(site.base + PAGE + '?mode=guided');
  return page;
};
const NEEDED = ['DNA fragment', 'Primers', 'DNA nucleotides', 'DNA polymerase'];
const item = (page, name) => page.locator('#pc-shelf').getByRole('button', { name, exact: true });
const fill = async (page, names) => { for (const n of names) await item(page, n).click(); };
const temp = (page, t) => page.locator(`#pc-temps [data-temp="${t}"]`).click();
const result = page => page.locator('#pc-result').innerText();
const reset = page => page.locator('#pc-reset').click();
const sr = page => page.locator('#pc-dna .sr-only').textContent();
const check = page => page.locator('#gt-check').click();
const feedback = page => page.locator('#gt-fb').innerText();
const next = page => page.locator('#gt-next').click();
const choose = (page, text) => page.locator('#gt-task label').filter({ hasText: text }).first().click();

try {
  // ---- the page ----
  let page = await open();
  await page.getByRole('heading', { level: 1, name: 'Gene technologies' }).waitFor();
  await page.getByRole('heading', { level: 2, name: 'The polymerase chain reaction (PCR)' }).waitFor();
  assert.equal(await page.locator('#pc-shelf button').count(), 8, 'four things PCR needs and four it does not');
  assert.doesNotMatch(await page.locator('body').innerText(), /\boptional\b|\bLab\b/, 'house wording');
  // the two strands are complementary and are real text
  const strands = await page.locator('#pc-dna .pc-cells').evaluateAll(els => els.map(e => e.textContent));
  assert.deepEqual(strands.filter(s => s.length === 12), ['TGAGGACTCCTC', 'ACTCCTGAGGAG'], 'twelve base pairs of the beta-globin gene');

  // ---- something that is not needed is turned away, with what it really does ----
  await fill(page, [...NEEDED, 'RNA polymerase', 'Ligase']);
  await page.locator('#pc-start').click();
  let r = await result(page);
  assert.match(r, /RNA polymerase is not needed\..*transcription/s);
  assert.match(r, /Ligase is not needed\..*joins DNA fragments/s);
  assert.equal(await page.locator('#pc-temps button:disabled').count(), 3, 'PCR has not started');
  await fill(page, ['RNA polymerase', 'Ligase']);
  await page.locator('#pc-start').click();
  assert.match(await result(page), /The tube is ready/);

  // ---- wrong order explains itself ----
  await temp(page, 55); assert.match(await result(page), /Nothing changes.*Separate the strands first/s);
  await temp(page, 72); assert.match(await result(page), /Nothing changes.*not been separated/s);

  // ---- one cycle, in order ----
  await temp(page, 95);
  assert.match(await result(page), /hydrogen bonds between the complementary bases break, so the two strands separate/);
  assert.doesNotMatch(await result(page), /hydrolys/);
  assert.match(await sr(page), /two strands are separate/);
  await temp(page, 72); assert.match(await result(page), /primers have not bound yet: reduce the temperature first/);
  await temp(page, 55);
  assert.match(await result(page), /Reducing the temperature lets primers bind.*complementary to the base sequence/s);
  assert.deepEqual(await page.locator('#pc-dna .pc-b.primer').evaluateAll(els => els.map(e => e.textContent).join('')), 'ACTCCCTCGTCA', 'primers ACTC and CCTC, and one that does not stay');
  assert.match(await page.locator('.pc-wrong').innerText(), /does not stay bound/);
  await temp(page, 72);
  assert.match(await result(page), /DNA polymerase joins DNA nucleotides together.*phosphodiester bonds/s);
  await page.locator('#pc-cycles').waitFor({ state: 'visible', timeout: 8000 });
  assert.match(await result(page), /two DNA fragments\. Each has one original strand and one new strand/);
  // each new strand is complementary to its original strand
  const after = await page.locator('#pc-dna .pc-cells').evaluateAll(els => els.map(e => e.textContent));
  assert.deepEqual(after, ['TGAGGACTCCTC', 'ACTCCTGAGGAG', 'TGAGGACTCCTC', 'ACTCCTGAGGAG']);
  assert.equal(await page.locator('#pc-dna .pc-b.new').count(), 16, 'eight new nucleotides on each strand');
  assert.match(await page.locator('#pc-count').innerText(), /After 1 cycle: 2 DNA molecules/);

  // ---- doubling, then levelling off ----
  for (const [c, n] of [[2, '4'], [3, '8'], [4, '16'], [5, '32']]) {
    await page.locator('#pc-one').click();
    assert.match(await page.locator('#pc-count').innerText(), new RegExp(`After ${c} cycles: ${n} DNA molecules`));
  }
  assert.match(await result(page), /doubles each cycle.*exponential increase/s);
  assert.equal(await page.evaluate(() => PCR.amount(10)), 1024);
  assert.equal(await page.evaluate(() => PCR.amount(20)), 2 ** 20);
  await page.locator('#pc-all').click();
  assert.match(await result(page), /stopped rising.*nucleotides or primers have been used up/s);
  assert.equal(await page.evaluate(() => PCR.amount(30) === PCR.amount(27) && PCR.amount(26) > PCR.amount(25) && PCR.amount(26) < 2 * PCR.amount(25)), true, 'levels off at the end');
  assert.match(await page.locator('#pc-graph title').textContent(), /up to cycle 30/);
  await page.locator('#pc-cycles summary').click();
  assert.match(await page.locator('#pc-tablewrap').innerText(), /10\s+1,024/);

  // ---- missing ingredients fail at the right step ----
  const without = async (left, expected) => {
    await reset(page); await fill(page, NEEDED.filter(n => n !== left)); await page.locator('#pc-start').click();
    await temp(page, 95); await temp(page, 55); await temp(page, 72);
    assert.match(await result(page), expected, 'without ' + left);
    assert.equal(await page.locator('#pc-cycles').isHidden(), true);
  };
  await without('Primers', /No new strand is made\. DNA polymerase can only add nucleotides to the end of a primer/);
  await without('DNA nucleotides', /no DNA nucleotides in the tube for DNA polymerase to join/);
  await without('DNA polymerase', /with no DNA polymerase nothing joins them together/);
  await reset(page); await fill(page, NEEDED.slice(1)); await page.locator('#pc-start').click();
  assert.match(await result(page), /no DNA fragment in it, so there is nothing to copy/);
  await page.close();

  // ---- Core tasks: every one can be completed, wrong answers say why ----
  page = await open();
  const answers = { 2: 'DNA polymerase', 4: 'It breaks the hydrogen bonds between the two strands', 6: 'Its base sequence is complementary', 8: 'It joins DNA nucleotides together', 9: '32', 10: 'The nucleotides or primers have been used up' };
  const doing = { 1: async () => { await fill(page, NEEDED); await page.locator('#pc-start').click(); }, 3: () => temp(page, 95), 5: () => temp(page, 55),
    7: async () => { await temp(page, 72); await page.locator('#pc-cycles').waitFor({ state: 'visible', timeout: 8000 }); } };
  await check(page); assert.match(await feedback(page), /Not quite\. Press Start PCR/);
  await page.locator('#gt-hintb').click(); assert.match(await page.locator('#gt-hint').innerText(), /Hint:/);
  for (let n = 1; n <= 10; n++) {
    assert.match(await page.locator('#gt-task h3').innerText(), new RegExp(`Task ${n} of 10`, 'i'));
    if (answers[n]) {
      assert.equal(await page.locator('#gt-task input[type=radio]').count(), 4, 'four options in task ' + n);
      if (n === 2) { await choose(page, 'RNA polymerase'); await check(page); assert.match(await feedback(page), /Not quite\..*transcription/s); }
      if (n === 4) { await choose(page, 'hydrolyses'); await check(page); assert.match(await feedback(page), /Not quite\..*broken by heating/s); }
      if (n === 10) { await choose(page, 'has been used up.'); }
      await choose(page, answers[n]);
    } else await doing[n]();
    await check(page);
    assert.match(await feedback(page), /^Correct\./, 'Core task ' + n);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'gt-fb', 'feedback takes focus');
    if (n < 10) await next(page);
  }
  // ---- Investigate further ----
  await page.locator('button[data-sim-mode="practice"]').click();
  await page.locator('#gt-areas').getByRole('button', { name: 'Investigate further' }).click();
  await check(page); assert.match(await feedback(page), /Not quite\. Leave the primers out/);
  await reset(page); await fill(page, NEEDED.filter(n => n !== 'Primers')); await page.locator('#pc-start').click();
  await temp(page, 95); await temp(page, 55); await check(page); assert.match(await feedback(page), /^Correct\./);
  await next(page);
  await reset(page); await fill(page, NEEDED.filter(n => n !== 'DNA nucleotides')); await page.locator('#pc-start').click();
  await temp(page, 95); await temp(page, 55); await temp(page, 72); await check(page); assert.match(await feedback(page), /^Correct\./);
  for (const a of ['The two strands have different base sequences', 'So that primers can bind', 'The number of DNA molecules doubles in each cycle']) {
    await next(page); assert.equal(await page.locator('#gt-task input[type=radio]').count(), 4);
    await choose(page, a); await check(page); assert.match(await feedback(page), /^Correct\./);
  }
  // ---- Apply: written, never marked automatically, marking points follow the mark scheme ----
  await page.locator('#gt-areas').getByRole('button', { name: 'Apply' }).click();
  assert.equal(await page.locator('#gt-check').count(), 0);
  assert.match(await page.locator('#gt-task').innerText(), /\(4 marks\).*not saved or marked/s);
  await page.locator('#gt-task summary').click();
  const marks = await page.locator('#gt-task details ol').innerText();
  assert.match(marks, /DNA polymerase, DNA nucleotides and primers/);
  assert.match(marks, /Heat to 95 °C to break the hydrogen bonds/);
  assert.match(marks, /Reduce the temperature so that primers bind/);
  assert.match(marks, /Increase the temperature so that DNA polymerase joins nucleotides/);
  assert.equal(await page.locator('#gt-task details ol li').count(), 4);
  await next(page);
  await page.locator('#gt-task summary').click();
  assert.match(await page.locator('#gt-task details ol').innerText(), /doubles each cycle.*no more nucleotides or primers/s);
  // nothing is stored on the device
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, 'nothing saved on the device');
  await page.close();

  // ---- keyboard only ----
  page = await open();
  await item(page, 'DNA fragment').focus();
  for (const n of NEEDED) { await item(page, n).focus(); await page.keyboard.press('Enter'); assert.equal(await item(page, n).getAttribute('aria-pressed'), 'true'); assert.equal(await page.evaluate(() => document.activeElement.textContent.replace('✓ ', '')), n, 'focus stays on ' + n); }
  await page.locator('#pc-start').focus(); await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.temp), '95', 'focus moves to the first temperature');
  await page.keyboard.press('Space'); assert.match(await sr(page), /two strands are separate/);
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); assert.match(await sr(page), /primer is bound/);
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  await page.locator('#pc-cycles').waitFor({ state: 'visible', timeout: 8000 });
  await page.close();

  // ---- reduced motion: the new strands appear at once ----
  page = await open({ width: 1280, height: 900 }, { reducedMotion: 'reduce' });
  await fill(page, NEEDED); await page.locator('#pc-start').click(); await temp(page, 95); await temp(page, 55); await temp(page, 72);
  assert.equal(await page.locator('#pc-cycles').isVisible(), true);
  // two columns on a wide screen: tasks beside the model
  const [m, s] = await Promise.all(['#gt-model', '#gt-side'].map(q => page.locator(q).boundingBox()));
  assert.ok(s.x > m.x + m.width - 2 && Math.abs(s.y - m.y) < 40, 'tasks sit beside the model at 1280 px');
  await page.close();

  // ---- phone: 320 px wide ----
  page = await open({ width: 320, height: 640 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, 'no sideways scroll at 320 px');
  assert.equal(await page.locator('#gt-now').isVisible(), true, 'the current task is repeated above the model');
  await fill(page, NEEDED); await page.locator('#pc-start').click(); await temp(page, 95); await temp(page, 55); await temp(page, 72);
  await page.locator('#pc-cycles').waitFor({ state: 'visible', timeout: 8000 });
  await page.locator('#pc-all').click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, 'no sideways scroll after a full run');
  const small = await page.locator('#gt button:visible').evaluateAll(els => els.filter(e => e.getBoundingClientRect().height < 44).map(e => e.textContent));
  assert.deepEqual(small, [], 'every button is at least 44 px tall');
  await page.close();

  // ================= Gel electrophoresis and genetic fingerprinting =================
  // Wait for the result of an action before reading it (editing guide, browser-checks guidance).
  const until = (pg, sel, re) => pg.waitForFunction(([s, r, f]) => new RegExp(r, f).test(document.querySelector(s)?.innerText || ''), [sel, re.source, 's' + re.flags.replace('s', '')], { timeout: 8000 }).catch(e => { throw new Error(`waited for ${re} in ${sel}: ${e.message}`); });
  const gel = async (viewport = { width: 1280, height: 900 }, options = {}) => {
    const pg = await browser.newPage({ viewport, ...options });
    pg.on('pageerror', e => errors.push(e.message));
    pg.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await pg.goto(site.base + PAGE + '?tab=gel&mode=guided');
    return pg;
  };
  const lanes = pg => pg.locator('#ge-tablewrap tbody tr').evaluateAll(rows => Object.fromEntries(rows.map(r => [r.children[0].textContent, r.children[1].textContent])));
  const bandY = (pg, lane, n) => pg.locator('#ge-svg .ge-band').evaluateAll((b, [lane, n]) => {
    const xs = [...new Set(b.map(r => r.getAttribute('x')))]; return b.filter(r => r.getAttribute('x') === xs[lane]).map(r => +r.getAttribute('y'))[n];
  }, [lane, n]);
  const gcheck = pg => pg.locator('#ge-check').click();
  const gchoose = (pg, text) => pg.locator('#ge-task label').filter({ hasText: text }).first().click();
  const gfb = pg => pg.locator('#ge-fb').innerText();

  // ---- tabs ----
  page = await open();
  assert.equal(await page.locator('#ge').isHidden(), true, 'PCR opens first');
  await page.locator('#tabs [data-tab="gel"]').click();
  await page.getByRole('heading', { level: 2, name: 'Gel electrophoresis and genetic fingerprinting' }).waitFor();
  assert.equal(await page.locator('#gt').isHidden(), true);
  assert.match(page.url(), /[?&]tab=gel$/);
  await page.locator('#tabs [data-tab="pcr"]').click();
  await page.getByRole('heading', { level: 2, name: 'The polymerase chain reaction (PCR)' }).waitFor();
  assert.doesNotMatch(page.url(), /tab=/);
  await page.close();

  // ---- one VNTR in three people: fragment lengths follow the number of repeats ----
  page = await gel({ width: 1280, height: 900 }, { reducedMotion: 'reduce' });
  await page.getByRole('heading', { level: 2, name: 'Gel electrophoresis and genetic fingerprinting' }).waitFor();
  assert.doesNotMatch(await page.locator('#ge').innerText(), /\boptional\b|\bLab\b/, 'house wording');
  assert.match(await page.locator('#ge-vntr').innerText(), /3 repeats · 100 base pairs.*6 repeats · 160 base pairs.*4 repeats · 120.*8 repeats · 200.*5 repeats · 140.*5 repeats · 140/s);
  assert.match(await page.locator('#ge-tablewrap').textContent(), /Run the gel/);
  // nothing is chosen in advance: the student must decide where the wells go
  assert.equal(await page.locator('#ge-ends [aria-pressed="true"]').count(), 0);
  await page.locator('#ge-run').click(); await until(page, '#ge-result', /Choose which electrode the wells are nearest/);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.end), 'neg', 'focus moves to the choice');
  // wells at the wrong end: no bands
  await page.locator('#ge-ends [data-end="pos"]').click();
  await page.locator('#ge-run').click();
  await until(page, '#ge-result', /No bands form.*moves out of the gel/);
  assert.match(await page.locator('#ge-svg title').textContent(), /No bands/);
  assert.match(await page.locator('#ge-tablewrap').textContent(), /Run the gel/);
  await page.locator('#ge-reset').click();
  await until(page, '#ge-result', /The samples are in the wells/);
  // wells at the negative end: bands separate, shorter fragments further from the wells
  await page.locator('#ge-ends [data-end="neg"]').click(); await page.locator('#ge-run').click();
  await until(page, '#ge-result', /separated into bands.*negatively charged.*positive electrode.*Shorter fragments moved further/);
  assert.match(await page.locator('#ge-key').innerText(), /known lengths.*compare the position of its band with the ladder/);
  assert.deepEqual(await lanes(page), { Ladder: '100, 200, 300, 400, 500, 600, 800', 'Person A': '100, 160', 'Person B': '120, 200', 'Person C': '140' });
  assert.ok(await bandY(page, 2, 0) > await bandY(page, 2, 1) || await bandY(page, 2, 1) > await bandY(page, 2, 0), 'Person B has two bands apart');
  const [y100, y200, y800] = await page.evaluate(() => [100, 200, 800].map(GEL.yOf));
  assert.ok(y100 > y200 && y200 > y800, 'shorter fragments are drawn further from the wells');
  assert.equal(await page.locator('#ge-svg .ge-band').count(), 7 + 2 + 2 + 1, 'Person C has one band');
  // a gel that has been run stays run when the samples change
  await page.locator('#ge-gels [data-gel="family"]').click();
  await until(page, '#ge-about', /mother, her child, and two men/);
  const fam = await lanes(page);
  assert.equal(await page.locator('#ge-vntr').isHidden(), true);
  // every band of the child is in the mother's lane or Man 2's lane; Man 1 lacks one
  const set = k => new Set(fam[k].split(', '));
  const fromFather = [...set('Child')].filter(b => !set('Mother').has(b));
  assert.deepEqual(fromFather, ['300', '520', '700']);
  assert.ok(fromFather.every(b => set('Man 2').has(b)) && !fromFather.every(b => set('Man 1').has(b)));
  await page.locator('#ge-gels [data-gel="crime"]').click();
  await until(page, '#ge-about', /crime scene/);
  const crime = await lanes(page);
  assert.equal(crime['Suspect 3'], crime['Crime scene']);
  assert.ok(crime['Suspect 1'] !== crime['Crime scene'] && crime['Suspect 2'] !== crime['Crime scene']);
  await page.locator('#ge-gels [data-gel="pops"]').click();
  await until(page, '#ge-about', /two populations/);
  const pops = await lanes(page);
  assert.equal(new Set([pops.A1, pops.A2, pops.A3]).size, 2, 'population A is nearly uniform');
  assert.equal(new Set([pops.B1, pops.B2, pops.B3]).size, 3, 'population B varies');
  await page.close();

  // ---- Core tasks, each bringing its own samples into view ----
  page = await gel({ width: 1280, height: 900 }, { reducedMotion: 'reduce' });
  await gcheck(page); await until(page, '#ge-fb', /Not quite\. The fragments have not separated/);
  await page.locator('#ge-hintb').click(); await until(page, '#ge-hint', /Hint:/);
  await page.locator('#ge-ends [data-end="neg"]').click(); await page.locator('#ge-run').click(); await until(page, '#ge-result', /separated into bands/);
  await gcheck(page); await until(page, '#ge-fb', /^Correct\./);
  const ganswers = [null, null, 'DNA is negatively charged.', 'The shorter fragment, 120 base pairs long.', 'Compare the position of its band with the ladder', 'Their VNTRs have different numbers of repeats.', 'Both of Person C', 'Man 2', 'Every band in the child', 'Suspect 3', 'The sample contains very little DNA'];
  const gshown = { 7: 'family', 8: 'family', 9: 'crime', 10: 'crime' };
  for (let n = 2; n <= 10; n++) {
    await page.locator('#ge-next').click();
    await until(page, '#ge-task', new RegExp(`Task ${n} of 10`, 'i'));
    assert.equal(await page.locator('#ge-task input[type=radio]').count(), 4, 'four options in gel task ' + n);
    if (gshown[n]) assert.equal(await page.locator(`#ge-gels [data-gel="${gshown[n]}"]`).getAttribute('aria-pressed'), 'true', 'task ' + n + ' shows its samples');
    if (n === 7) { await gchoose(page, 'Man 1'); await gcheck(page); await until(page, '#ge-fb', /Not quite\..*700 base pairs/); }
    if (n === 9) { await gchoose(page, 'Suspect 2'); await gcheck(page); await until(page, '#ge-fb', /Not quite\..*All the bands must match/); }
    await gchoose(page, ganswers[n]); await gcheck(page);
    await until(page, '#ge-fb', /^Correct\./);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'ge-fb', 'feedback takes focus');
  }
  // ---- Investigate further ----
  await page.locator('button[data-sim-mode="practice"]').click();
  await page.locator('#ge-areas').getByRole('button', { name: 'Investigate further' }).click();
  await until(page, '#ge-task', /Task 1 of 4/i);
  await gcheck(page); await until(page, '#ge-fb', /Not quite\. Reset the gel/);
  await page.locator('#ge-reset').click(); await until(page, '#ge-result', /The samples are in the wells/);
  await page.locator('#ge-ends [data-end="pos"]').click(); await page.locator('#ge-run').click();
  await until(page, '#ge-result', /No bands form/);
  await gcheck(page); await until(page, '#ge-fb', /^Correct\./);
  for (const a of ['A genome has many VNTRs', 'Very little: unrelated people can share some bands', 'Population B']) {
    await page.locator('#ge-next').click();
    await page.locator('#ge-task input[type=radio]').first().waitFor();
    assert.equal(await page.locator('#ge-task input[type=radio]').count(), 4);
    await gchoose(page, a); await gcheck(page); await until(page, '#ge-fb', /^Correct\./);
  }
  assert.equal(await page.locator('#ge-gels [data-gel="pops"]').getAttribute('aria-pressed'), 'true');
  // ---- Apply ----
  await page.locator('#ge-areas').getByRole('button', { name: 'Apply' }).click();
  await until(page, '#ge-task', /\(3 marks\).*not saved or marked/);
  assert.equal(await page.locator('#ge-check').count(), 0);
  await page.locator('#ge-task summary').click();
  await until(page, '#ge-task details ol', /negatively charged.*positive electrode.*Shorter fragments move further.*fragments of known lengths/);
  await page.locator('#ge-next').click();
  await until(page, '#ge-task', /\(2 marks\)/);
  assert.equal(await page.locator('#ge-gels [data-gel="family"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, 'nothing saved on the device');
  // two columns on a wide screen
  const [gm, gs] = await Promise.all(['#ge-model', '#ge .gt-side'].map(q => page.locator(q).boundingBox()));
  assert.ok(gs.x > gm.x + gm.width - 2, 'gel tasks sit beside the model at 1280 px');
  await page.close();

  // ---- the gel animates when motion is allowed, and can be run by keyboard ----
  page = await gel();
  await page.locator('#ge-ends [data-end="neg"]').focus(); await page.keyboard.press('Enter');
  await page.locator('#ge-run').focus(); await page.keyboard.press('Enter');
  await until(page, '#ge-result', /The current is on/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'ge-reset', 'focus moves to a control that is still enabled');
  await until(page, '#ge-result', /separated into bands/);
  await page.close();

  // ---- phone: 320 px wide ----
  page = await gel({ width: 320, height: 640 }, { reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, 'gel tab: no sideways scroll at 320 px');
  assert.equal(await page.locator('#ge-now').isVisible(), true);
  await page.locator('#ge-ends [data-end="neg"]').click(); await page.locator('#ge-run').click(); await until(page, '#ge-result', /separated into bands/);
  for (const k of ['family', 'crime', 'pops']) {
    await page.locator(`#ge-gels [data-gel="${k}"]`).click();
    await page.waitForFunction(k => document.querySelector(`#ge-gels [data-gel="${k}"]`).getAttribute('aria-pressed') === 'true', k);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, k + ': no sideways scroll at 320 px');
  }
  const gsmall = await page.locator('#ge button:visible, #tabs button').evaluateAll(els => els.filter(e => e.getBoundingClientRect().height < 44).map(e => e.textContent));
  assert.deepEqual(gsmall, [], 'every gel button and tab is at least 44 px tall');
  await page.close();

  // Sequences that are to be compared sit one above the other, lined up base for base (Marco's review, 22 December 2026).
  const linedUp = async (pg, sel, what) => {
    const rows = await pg.locator(sel + ' .pq-row').evaluateAll(rs => rs.map(r => { const c = [...r.children].map(x => x.getBoundingClientRect()); return { text: [...r.children].map(x => x.textContent || ' ').join(''), xs: c.map(b => b.left), top: c[0].top, bottom: c[0].bottom }; }));
    for (let i = 1; i < rows.length; i++) {
      assert.ok(rows[i].xs.every((x, k) => Math.abs(x - rows[0].xs[k]) < 1), `${what}: row ${i + 1} is in the same columns as row 1`);
      assert.ok(rows[i].top >= rows[i - 1].bottom, `${what}: row ${i + 1} is below row ${i}`);
    }
    return rows;
  };
  // ================= Recombinant DNA =================
  const rec = async (viewport = { width: 1280, height: 900 }) => {
    const pg = await browser.newPage({ viewport });
    pg.on('pageerror', e => errors.push(e.message));
    pg.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await pg.goto(site.base + PAGE + '?tab=rec&mode=guided');
    await pg.getByRole('heading', { level: 2, name: 'Recombinant DNA' }).waitFor();
    return pg;
  };
  const rclick = (pg, sel) => pg.locator('#rc ' + sel).click();
  const rres = (pg, re) => until(pg, '#rc-result', re);
  const strip = pg => pg.locator('#rc-view .rc-piece').evaluateAll(ps => ps.map(p => p.querySelector('b').textContent + ': ' + [...p.querySelectorAll('.rc-col')].map(c => [...c.children].map(x => x.textContent || '-').join('/')).join(' ')));
  const rcheck = pg => pg.locator('#rc-check').click();
  const rchoose = (pg, text) => pg.locator('#rc-task label').filter({ hasText: text }).first().click();
  const startAgain = async pg => { await rclick(pg, '#rc-reset'); await rres(pg, /Start with Step 1/); };

  page = await rec();
  assert.equal(await page.locator('#gt').isHidden() && await page.locator('#ge').isHidden(), true, 'only the chosen tab shows');
  assert.doesNotMatch(await page.locator('#rc').innerText(), /\boptional\b|\bLab\b/, 'house wording');
  assert.equal(await page.locator('#rc-ligase').isDisabled() && await page.locator('#rc-mix').isDisabled() && await page.locator('#rc-select').isDisabled(), true, 'later steps wait for earlier ones');
  // Step 1: three ways to make the fragment
  await rclick(page, '[data-method="re"]'); await rres(page, /cut the insulin gene out of human DNA.*specific base sequence.*different points.*sticky ends.*contains introns/);
  // cutting the gene out is shown: both recognition sites marked on each strand, then the fragment with its sticky ends
  assert.equal(await page.locator('#rc-fragview').isVisible(), true);
  assert.equal(await page.locator('#rc-fragview .pc-b.cut').count(), 4, 'one cut mark on each strand at each site');
  const fv = await page.locator('#rc-fragview .rc-piece').evaluateAll(ps => ps.map(p => [...p.querySelectorAll('.rc-col')].map(c => [...c.children].map(x => x.textContent || '-').join('/')).join(' ')));
  assert.equal(fv[0], '…/… G/C A/T A/T T/A T/A C/G G/C A/T A/T T/A T/A C/G …/…');
  assert.equal(fv[1], '-/- -/- A/- A/- T/- T/- C/G G/C -/T -/T -/A -/A');
  // after cutting sits directly under before cutting, with every base in the column it came from
  const moved = await page.locator('#rc-fragview .rc-piece').evaluateAll(([before, after]) => {
    const list = el => [...el.querySelectorAll('.pc-b:not(.none):not(.dots)')].map(x => { const r = x.getBoundingClientRect(); return { b: x.textContent, x: r.left, row: x === x.parentElement.firstElementChild ? 'top' : 'bottom', y: r.top }; });
    const was = list(before); return { below: after.getBoundingClientRect().top > before.getBoundingClientRect().bottom, stray: list(after).filter(n => !was.some(o => o.b === n.b && o.row === n.row && Math.abs(o.x - n.x) < 1)).length };
  });
  assert.deepEqual(moved, { below: true, stray: 0 }, 'the fragment is drawn under the place it was cut from');
  assert.match(await page.locator('#rc-fragview').innerText(), /AATT at one end and TTAA at the other/);
  // the plasmid before cutting: both recognition sites, each strand marked where it will be cut
  assert.deepEqual(await strip(page), ['Recognition site 1: …/… G/C A/T A/T T/A T/A C/G …/…', 'Recognition site 2: …/… G/C G/C A/T T/A C/G C/G …/…', 'Fragment: A/- A/- T/- T/- C/G …/…']);
  assert.deepEqual(await page.locator('#rc-view .pc-b.cut').evaluateAll(xs => xs.map(x => x.textContent + (x === x.parentElement.firstElementChild ? ' top' : ' bottom'))), ['G top', 'A bottom', 'G top', 'G bottom']);
  const [site1, site2] = await page.locator('#rc-view .rc-piece').evaluateAll(ps => ps.slice(0, 2).map(p => p.getBoundingClientRect()));
  assert.ok(site2.top > site1.bottom && Math.abs(site2.left - site1.left) < 1, 'recognition site 2 is directly under recognition site 1');
  await rclick(page, '[data-method="gm"]'); await rres(page, /gene machine made the fragment from nucleotides.*no introns.*Sticky ends were then added/);
  assert.equal(await page.locator('#rc-fragview').isHidden(), true);
  await rclick(page, '[data-method="rt"]'); await rres(page, /Reverse transcriptase made cDNA from the mRNA.*no introns/);
  // Step 2
  await rclick(page, '[data-reg="promoter"]'); await rres(page, /RNA polymerase binds to the promoter/);
  await rclick(page, '[data-reg="terminator"]'); await rres(page, /Transcription stops at the terminator/);
  // Step 3: the wrong restriction endonuclease gives sticky ends that are not complementary
  await rclick(page, '[data-cut="B"]'); await rres(page, /recognition site 2, GGATCC\. Compare its sticky end with the fragment's/);
  assert.deepEqual(await strip(page), ['Before cutting: …/… G/C G/C A/T T/A C/G C/G …/…', 'After cutting: …/… G/C -/C -/T -/A -/G G/- A/- T/- C/- C/G …/…']);
  assert.deepEqual((await linedUp(page, '#rc-view', 'sticky ends, site 2')).map(r => r.text), ['AATT', 'CTAG']);
  assert.deepEqual(await page.locator('#rc-view .pq-row .diff').allInnerTexts(), ['A', 'T', 'C', 'G'], 'the first and last pairs are marked as not complementary');
  await until(page, '#rc-view', /marked in white are not complementary, so these sticky ends do not pair/);
  await rclick(page, '#rc-ligase'); await rres(page, /does not join the plasmid.*not complementary/);
  assert.equal(await page.locator('#rc-mix').isDisabled(), true);
  // the same restriction endonuclease: every overhanging base of the plasmid pairs with the fragment's
  await rclick(page, '[data-cut="A"]'); await rres(page, /recognition site 1, GAATTC\. Compare its sticky end with the fragment's/);
  await until(page, '#rc-view', /cut at recognition site 1.*not opposite each other.*sticky end.*Every base is complementary to the one below it/i);
  assert.deepEqual(await strip(page), ['Before cutting: …/… G/C A/T A/T T/A T/A C/G …/…', 'After cutting: …/… G/C -/T -/T -/A -/A A/- A/- T/- T/- C/G …/…']);
  assert.deepEqual(await page.locator('#rc-view .rc-piece').evaluateAll(ps => ps.map(p => p.querySelectorAll('.cut').length)), [2, 0], 'cut marks before, none after');
  // before is directly above after; the left cut end is in the columns it came from, and the right cut end has moved away
  const cutXs = await page.locator('#rc-view .rc-piece').evaluateAll(ps => ps.map(p => ({ top: p.getBoundingClientRect().top, xs: [...p.querySelectorAll('.rc-col')].map(c => c.getBoundingClientRect().left) })));
  assert.ok(cutXs[1].top > cutXs[0].top && cutXs[1].xs.slice(0, 6).every((x, k) => Math.abs(x - cutXs[0].xs[k]) < 1) && cutXs[1].xs[6] > cutXs[0].xs[7], 'after cutting lines up under before cutting');
  assert.deepEqual((await linedUp(page, '#rc-view', 'sticky ends, site 1')).map(r => r.text), ['AATT', 'TTAA']);
  assert.equal(await page.locator('#rc-view .pq-row .diff').count(), 0, 'every base is complementary');
  assert.equal(await page.locator('#rc-view .rc-map').getAttribute('aria-label'), 'promoter, insulin gene, terminator');
  const segs = await page.locator('#rc-view .rc-map .rc-seg').evaluateAll(xs => xs.map(x => [x.textContent, Math.round(x.getBoundingClientRect().left), Math.round(x.getBoundingClientRect().top)]));
  assert.deepEqual(segs.map(x => x[0]), ['promoter', 'insulin gene', 'terminator']);
  assert.ok(segs.every((x, k) => k === 0 || (x[1] > segs[k - 1][1] && x[2] === segs[0][2])), 'the map is one row, in order');
  await rclick(page, '#rc-ligase'); await rres(page, /Recombinant DNA.*hydrogen bonds between the bases.*Ligase then joins.*phosphodiester bonds/);
  assert.deepEqual(await strip(page), ['Plasmid and fragment, joined: …/… G/C A/T A/T T/A T/A C/G …/…']);
  assert.equal(await page.locator('#rc-view .rc-map').getAttribute('aria-label'), 'plasmid, promoter, insulin gene, terminator, plasmid');
  assert.equal(await page.locator('#rc-methods button:disabled').count(), 3, 'the fragment cannot be changed once joined');
  // Step 4
  await rclick(page, '#rc-mix'); await rres(page, /A few cells take up a plasmid: these are transformed/);
  assert.equal(await page.locator('#rc-cells .rc-cell').count(), 12); assert.equal(await page.locator('#rc-cells .rc-cell.has').count(), 3);
  await rclick(page, '#rc-select'); await rres(page, /agar containing the antibiotic.*Only the transformed bacteria grow.*marker gene.*make human insulin.*genetic code is universal.*amplified in vivo/);
  assert.equal(await page.locator('#rc-cells .rc-cell.dead').count(), 9);
  // what goes wrong: introns, no promoter, no terminator
  const through = async (method, regs) => { await startAgain(page); await rclick(page, `[data-method="${method}"]`); for (const r of regs) await rclick(page, `[data-reg="${r}"]`);
    await rclick(page, '[data-cut="A"]'); await rclick(page, '#rc-ligase'); await rres(page, /Recombinant DNA/); await rclick(page, '#rc-mix'); await rres(page, /transformed/); await rclick(page, '#rc-select'); };
  await through('re', ['promoter', 'terminator']); await rres(page, /it is not insulin.*contains introns.*cannot remove introns/);
  assert.match(await page.locator('#rc-view .rc-map').getAttribute('aria-label'), /insulin gene, with introns/);
  await through('gm', ['terminator']); await rres(page, /do not make insulin.*no promoter, so RNA polymerase cannot bind/);
  await through('rt', ['promoter']); await rres(page, /no terminator, so transcription does not stop/);
  await page.close();

  // ---- tasks ----
  page = await rec();
  await rcheck(page); await until(page, '#rc-fb', /Not quite\. Choose a way of making the fragment/);
  await page.locator('#rc-hintb').click(); await until(page, '#rc-hint', /Hint:/);
  // task 1 poses a problem: a fragment with introns is refused, either of the other two is accepted
  await rclick(page, '[data-method="re"]'); await rcheck(page); await until(page, '#rc-fb', /Not quite\. This fragment contains introns/);
  const rdo = { 1: () => rclick(page, '[data-method="gm"]'), 5: () => rclick(page, '[data-cut="A"]'), 7: () => rclick(page, '#rc-ligase'),
    9: async () => { await rclick(page, '#rc-mix'); await rres(page, /transformed/); await rclick(page, '#rc-select'); await rres(page, /Only the transformed/); } };
  const rans = { 2: 'The gene contains introns, and bacteria cannot remove introns.', 3: 'It makes cDNA from mRNA.', 4: 'It cuts DNA at a specific base sequence', 6: 'It produces sticky ends that are complementary', 8: 'It joins the fragment to the plasmid', 10: 'To detect the cells', 11: 'The genetic code is universal' };
  for (let n = 1; n <= 11; n++) {
    await until(page, '#rc-task', new RegExp(`Task ${n} of 11`, 'i'));
    if (rans[n]) {
      assert.equal(await page.locator('#rc-task input[type=radio]').count(), 4, 'four options in recombinant task ' + n);
      if (n === 8) { await rchoose(page, 'It forms hydrogen bonds'); await rcheck(page); await until(page, '#rc-fb', /Not quite\..*without an enzyme/); }
      await rchoose(page, rans[n]);
    } else await rdo[n]();
    await rcheck(page); await until(page, '#rc-fb', /^Correct\./);
    if (n < 11) await page.locator('#rc-next').click();
  }
  await page.locator('button[data-sim-mode="practice"]').click();
  await page.locator('#rc-areas').getByRole('button', { name: 'Investigate further' }).click();
  await until(page, '#rc-task', /Task 1 of 4/i);
  await rcheck(page); await until(page, '#rc-fb', /Not quite\. Cut the plasmid at recognition site 2/);
  await startAgain(page); await rclick(page, '[data-method="re"]'); await rclick(page, '[data-cut="B"]'); await rclick(page, '#rc-ligase'); await rres(page, /does not join/);
  await rcheck(page); await until(page, '#rc-fb', /^Correct\./);
  await page.locator('#rc-next').click(); await until(page, '#rc-task', /Task 2 of 4/i);
  await rclick(page, '[data-cut="A"]'); await rclick(page, '#rc-ligase'); await rres(page, /Recombinant DNA/); await rclick(page, '#rc-mix'); await rres(page, /transformed/); await rclick(page, '#rc-select'); await rres(page, /introns/);
  await rcheck(page); await until(page, '#rc-fb', /^Correct\./);
  await page.locator('#rc-next').click(); await until(page, '#rc-task', /Task 3 of 4/i);
  await startAgain(page); await rclick(page, '[data-method="gm"]'); await rclick(page, '[data-cut="A"]'); await rclick(page, '#rc-ligase'); await rres(page, /Recombinant DNA/); await rclick(page, '#rc-mix'); await rres(page, /transformed/); await rclick(page, '#rc-select'); await rres(page, /no promoter/);
  await rcheck(page); await until(page, '#rc-fb', /^Correct\./);
  for (const a of ['Amplifying the DNA in vivo.']) {
    await page.locator('#rc-next').click(); await page.locator('#rc-task input[type=radio]').first().waitFor();
    assert.equal(await page.locator('#rc-task input[type=radio]').count(), 4);
    await rchoose(page, a); await rcheck(page); await until(page, '#rc-fb', /^Correct\./);
  }
  await page.locator('#rc-areas').getByRole('button', { name: 'Apply' }).click();
  await until(page, '#rc-task', /\(4 marks\).*not saved or marked/);
  assert.equal(await page.locator('#rc-check').count(), 0);
  await page.locator('#rc-task summary').click();
  await until(page, '#rc-task details ol', /restriction endonuclease cuts the plasmid.*Ligase joins the fragment and the plasmid.*marker gene.*only cells that have taken up the plasmid survive/);
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, 'nothing saved on the device');
  const [rm, rs] = await Promise.all(['#rc-model', '#rc .gt-side'].map(q => page.locator(q).boundingBox()));
  assert.ok(rs.x > rm.x + rm.width - 2, 'recombinant tasks sit beside the model at 1280 px');
  await page.close();

  // ---- keyboard only, with focus always on a control that can be used ----
  page = await rec();
  await page.locator('#rc [data-method="rt"]').focus(); await page.keyboard.press('Enter'); await rres(page, /Reverse transcriptase made cDNA/);
  for (const sel of ['[data-reg="promoter"]', '[data-reg="terminator"]', '[data-cut="A"]', '#rc-ligase']) { await page.locator('#rc ' + sel).focus(); await page.keyboard.press('Enter'); }
  await rres(page, /Recombinant DNA/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'rc-mix');
  await page.keyboard.press('Enter'); await rres(page, /transformed/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'rc-select');
  await page.keyboard.press('Space'); await rres(page, /make human insulin/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'rc-reset');
  await page.close();

  // ---- phone: 320 px wide, at every stage ----
  page = await rec({ width: 320, height: 640 });
  const fits = async what => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, what + ': no sideways scroll at 320 px');
  await fits('start'); assert.equal(await page.locator('#rc-now').isVisible(), true);
  await rclick(page, '[data-method="re"]'); await rclick(page, '[data-reg="promoter"]'); await rclick(page, '[data-reg="terminator"]'); await rclick(page, '[data-cut="B"]'); await rres(page, /GGATCC/); await fits('cut');
  await rclick(page, '[data-cut="A"]'); await rclick(page, '#rc-ligase'); await rres(page, /Recombinant DNA/); await fits('joined');
  await rclick(page, '#rc-mix'); await rres(page, /transformed/); await rclick(page, '#rc-select'); await rres(page, /introns/); await fits('end');
  assert.deepEqual(await page.locator('#rc-methods button, #rc-cuts button, #rc-mix, #rc-select').allInnerTexts(), ['Reverse transcriptase', 'Restriction endonuclease', 'Gene machine', 'Recognition site 1', 'Recognition site 2', 'Add bacteria', 'Add the antibiotic']);
  assert.deepEqual(await page.locator('#rc-methods button, #rc-cuts button, #rc-mix, #rc-select').evaluateAll(els => els.filter(e => e.getBoundingClientRect().height > 50).map(e => e.textContent)), [], 'no button wraps onto two lines at 320 px');
  const rsmall = await page.locator('#rc button:visible').evaluateAll(els => els.filter(e => e.getBoundingClientRect().height < 44).map(e => e.textContent));
  assert.deepEqual(rsmall, [], 'every recombinant DNA button is at least 44 px tall');
  await page.close();

  // ================= DNA probes and genetic screening =================
  const prb = async (viewport = { width: 1280, height: 900 }) => {
    const pg = await browser.newPage({ viewport });
    pg.on('pageerror', e => errors.push(e.message));
    pg.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await pg.goto(site.base + PAGE + '?tab=probe&mode=guided');
    await pg.getByRole('heading', { level: 2, name: 'DNA probes and genetic screening' }).waitFor();
    return pg;
  };
  const qclick = (pg, sel) => pg.locator('#pq ' + sel).click();
  const qres = (pg, re) => until(pg, '#pq-result', re);
  const qcheck = pg => pg.locator('#pq-check').click();
  const qchoose = (pg, text) => pg.locator('#pq-task label').filter({ hasText: text }).first().click();
  const lit = pg => pg.locator('#pq-view .pq-people .pq-bar').evaluateAll(xs => xs.map(x => x.classList.contains('lit') ? '1' : '0').join('').match(/.{3}/g).join(' '));
  const screen = async (pg, probe, { label = true, heat = true } = {}) => {
    await qclick(pg, '#pq-reset'); await qres(pg, /Start with Step 1/);
    await qclick(pg, `[data-probe="${probe}"]`); if (label) await qclick(pg, '#pq-label'); if (heat) await qclick(pg, '#pq-heat');
    await qclick(pg, '#pq-add');
  };

  page = await prb();
  assert.doesNotMatch(await page.locator('#pq').innerText(), /\boptional\b|\bLab\b/, 'house wording');
  // the two alleles differ at one base; each probe button shows its own base sequence
  assert.deepEqual(await page.locator('#pq-alleles .pq-row').allInnerTexts().then(x => x.map(t => t.replace(/\s/g, ''))), ['CCTGAGGAG', 'CCTGTGGAG']);
  assert.deepEqual(await page.locator('#pq-alleles .pc-b.diff').allInnerTexts(), ['A', 'T']);
  const two = await linedUp(page, '#pq-alleles', 'the two alleles');
  assert.ok(two[1].top - two[0].bottom < 6, 'nothing comes between the two alleles');
  const [chA, chT] = await page.locator('#pq-alleles .pc-b.diff').evaluateAll(xs => xs.map(x => x.getBoundingClientRect().left));
  assert.ok(Math.abs(chA - chT) < 1, 'the changed base is in one column');
  assert.deepEqual(await page.locator('#pq-alleles .sq > b').allInnerTexts(), ['Normal allele', 'Sickle cell allele'], 'each sequence is named');
  assert.deepEqual(await page.evaluate(() => PRB.PROBES), { same: 'CCTGTGGAG', S: 'GGACACCTC', N: 'GGACTCCTC', short: 'CAC' });
  assert.deepEqual(await page.locator('#pq-probes button').allInnerTexts(), ['CCTGTGGAG', 'GGACACCTC', 'GGACTCCTC', 'CAC']);
  assert.equal(await page.locator('#pq-add').isDisabled() && await page.locator('#pq-wash').isDisabled(), true);
  // DNA not heated: the probe cannot bind
  await qclick(page, '[data-probe="S"]'); await qres(page, /Probe GGACACCTC chosen\. Compare it with each allele, base by base/);
  assert.doesNotMatch(await page.locator('#pq-result').innerText(), /complementary/, 'choosing a probe does not give the answer away');
  assert.deepEqual((await linedUp(page, '#pq-alleles', 'the alleles and the probe')).map(r => r.text), ['CCTGAGGAG', 'CCTGTGGAG', 'GGACACCTC']);
  await until(page, '#pq-view', /double-stranded: the bases are paired with each other/);
  const paired = await linedUp(page, '#pq-view', 'the two strands before heating');
  await qclick(page, '#pq-add'); await qres(page, /does not bind.*double-stranded.*not exposed/);
  assert.equal(await page.locator('#pq-wash').isDisabled(), true);
  await qclick(page, '#pq-heat'); await qres(page, /hydrogen bonds between its two strands break.*bases are exposed/);
  await until(page, '#pq-view', /strands have separated, so the bases are exposed/);
  const parted = await linedUp(page, '#pq-view', 'the two strands after heating');
  assert.ok(parted[1].top - parted[0].bottom > paired[1].top - paired[0].bottom + 10, 'heating moves the strands apart, and both stay on screen');
  // the right probe, labelled
  await qclick(page, '#pq-label'); await qres(page, /Label added/);
  await qclick(page, '#pq-add'); await qres(page, /binds to the sickle cell allele only.*DNA hybridisation/);
  await until(page, '#pq-view', /The probe does not bind\. The bases marked in white are not complementary\..*Normal allele.*Your probe.*The probe binds\. All of its bases are complementary\..*Sickle cell allele.*Your probe/);
  assert.deepEqual((await linedUp(page, '#pq-view', 'the probe under each allele')).map(r => r.text), ['CCTGAGGAG', 'GGACACCTC', 'CCTGTGGAG', 'GGACACCTC']);
  assert.deepEqual(await page.locator('#pq-view .pc-b.diff').allInnerTexts(), ['A', 'A'], 'only the base that is not complementary is marked');
  assert.equal(await lit(page), '111 111 111', 'before washing, labelled probe is everywhere');
  await qclick(page, '#pq-wash'); await qres(page, /Person 1: no label\. Person 2: label on one allele\. Person 3: label on both alleles\./);
  assert.equal(await lit(page), '000 010 110');
  assert.equal(await page.locator('#pq-probes button:disabled').count(), 4, 'the probe cannot be changed once added');
  // the other three probes, and no label
  await screen(page, 'N'); await qres(page, /binds to the normal allele only/); await qclick(page, '#pq-wash');
  await qres(page, /Person 1: label on both alleles\. Person 2: label on one allele\. Person 3: no label\./); assert.equal(await lit(page), '110 100 000');
  await screen(page, 'same'); await qres(page, /does not bind to either allele.*same as the sickle cell allele's, not complementary/); await qclick(page, '#pq-wash');
  await qres(page, /No label is seen in any of the three people/); assert.equal(await lit(page), '000 000 000');
  assert.equal(await page.locator('#pq-view .pc-b.diff').count(), 34, 'identical probe: 8 pairs marked with the normal allele and 9 with the sickle cell allele');
  await screen(page, 'short'); await qres(page, /many other places in the DNA.*three bases occurs many times/);
  assert.deepEqual((await linedUp(page, '#pq-view', 'the three-base probe under each allele')).map(r => r.text), ['CCTGAGGAG', '   CAC', 'CCTGTGGAG', '   CAC']); await qclick(page, '#pq-wash');
  await qres(page, /label is seen in all three people.*cannot show who has the sickle cell allele/); assert.equal(await lit(page), '001 011 111');
  await screen(page, 'S', { label: false }); await qres(page, /binds to the sickle cell allele only/); await qclick(page, '#pq-wash');
  await qres(page, /Nothing can be seen.*no label/); assert.equal(await lit(page), '000 000 000');
  await page.close();

  // ---- tasks: the first poses a problem and refuses each wrong probe with its own reason ----
  page = await prb();
  await qcheck(page); await until(page, '#pq-fb', /Not quite\. Choose a probe in Step 1/);
  for (const [k, re] of [['same', /Identical bases do not pair/], ['N', /complementary to the normal allele/], ['short', /Three bases are too few/], ['S', /no way to see it/]]) {
    await qclick(page, `[data-probe="${k}"]`); await qcheck(page); await until(page, '#pq-fb', new RegExp('Not quite\\..*' + re.source));
  }
  await qclick(page, '#pq-label'); await qcheck(page); await until(page, '#pq-fb', /^Correct\./);
  const qdo = { 3: async () => { await qclick(page, '#pq-heat'); await qclick(page, '#pq-add'); await qres(page, /hybridisation/); }, 5: async () => { await qclick(page, '#pq-wash'); await qres(page, /Person 2: label on one allele/); } };
  const qans = { 2: 'A short single strand of DNA with bases complementary', 4: 'So that its bases are exposed', 6: 'Person 2 has one sickle cell allele and one normal allele.', 7: 'So that the position of the bound probe can be detected.', 8: 'A sequence of three bases occurs in many places', 9: 'A genetic counsellor.' };
  for (let n = 2; n <= 9; n++) {
    await page.locator('#pq-next').click(); await until(page, '#pq-task', new RegExp(`Task ${n} of 9`, 'i'));
    if (qans[n]) {
      assert.equal(await page.locator('#pq-task input[type=radio]').count(), 4, 'four options in probe task ' + n);
      if (n === 2) { await qchoose(page, 'A primer that starts'); await qcheck(page); await until(page, '#pq-fb', /Not quite\..*used in PCR/); }
      await qchoose(page, qans[n]);
    } else { if (n === 5) { await qcheck(page); await until(page, '#pq-fb', /Not quite\. The label is still everywhere/); } await qdo[n](); }
    await qcheck(page); await until(page, '#pq-fb', /^Correct\./);
  }
  await page.locator('button[data-sim-mode="practice"]').click();
  await page.locator('#pq-areas').getByRole('button', { name: 'Investigate further' }).click();
  await until(page, '#pq-task', /Task 1 of 4/i);
  await screen(page, 'S', { heat: false }); await qres(page, /does not bind/); await qcheck(page); await until(page, '#pq-fb', /^Correct\./);
  await page.locator('#pq-next').click(); await until(page, '#pq-task', /Task 2 of 4/i);
  await qcheck(page); await until(page, '#pq-fb', /Not quite\. Use GGACTCCTC with a label/);
  await screen(page, 'N'); await qclick(page, '#pq-wash'); await qres(page, /Person 3: no label/); await qcheck(page); await until(page, '#pq-fb', /^Correct\./);
  for (const a of ['Person 3 has two sickle cell alleles.', 'Personalised medicine.']) {
    await page.locator('#pq-next').click(); await page.locator('#pq-task input[type=radio]').first().waitFor();
    assert.equal(await page.locator('#pq-task input[type=radio]').count(), 4);
    await qchoose(page, a); await qcheck(page); await until(page, '#pq-fb', /^Correct\./);
  }
  await page.locator('#pq-areas').getByRole('button', { name: 'Apply' }).click();
  await until(page, '#pq-task', /What is a DNA probe\?.*\(2 marks\).*not saved or marked/);
  assert.equal(await page.locator('#pq-check').count(), 0);
  await page.locator('#pq-task summary').click();
  await until(page, '#pq-task details ol', /single strand of DNA.*bases complementary/);
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, 'nothing saved on the device');
  const [qm, qs] = await Promise.all(['#pq-model', '#pq .gt-side'].map(q => page.locator(q).boundingBox()));
  assert.ok(qs.x > qm.x + qm.width - 2, 'probe tasks sit beside the model at 1280 px');
  await page.close();

  // ---- keyboard only ----
  page = await prb();
  for (const sel of ['[data-probe="S"]', '#pq-label', '#pq-heat', '#pq-add']) { await page.locator('#pq ' + sel).focus(); await page.keyboard.press('Enter'); }
  await qres(page, /hybridisation/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'pq-wash');
  await page.keyboard.press('Space'); await qres(page, /Person 2: label on one allele/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'pq-reset');
  await page.close();

  // ---- phone: 320 px wide, at every stage; all four tabs fit and no button wraps ----
  page = await prb({ width: 320, height: 640 });
  const qfits = async what => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, what + ': no sideways scroll at 320 px');
  await qfits('start'); assert.equal(await page.locator('#pq-now').isVisible(), true);
  await qclick(page, '[data-probe="short"]'); await qclick(page, '#pq-label'); await qclick(page, '#pq-heat'); await qfits('ready');
  await qclick(page, '#pq-add'); await qres(page, /many other places/); await qfits('added');
  await qclick(page, '#pq-wash'); await qres(page, /all three people/); await qfits('washed');
  assert.deepEqual(await page.locator('#tabs button').allInnerTexts(), ['PCR', 'Genetic fingerprinting', 'Recombinant DNA', 'DNA probes']);
  const qtall = await page.locator('#pq button:visible, #tabs button').evaluateAll(els => els.map(e => [e.textContent.trim(), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 44 || (x[1] > 50 && !/Next|Previous/.test(x[0]))));
  assert.deepEqual(qtall, [], 'probe buttons and tabs: at least 44 px tall and none wrapped');
  await page.close();

  // ---- links in ----
  page = await browser.newPage();
  await page.goto(site.base + '/teaching/simulations/');
  await page.locator('a.sim-card[href="/teaching/simulations/gene-technologies/"]').click();
  await page.getByRole('heading', { level: 1, name: 'Gene technologies' }).waitFor();
  await page.close();

  // ---- the two Topic 8 simulations point to each other, and catch-up and the lesson hub know the page ----
  page = await browser.newPage();
  await page.goto(site.base + '/teaching/simulations/gene-expression-mutation/');
  await page.locator('.related-note a').click();
  await page.getByRole('heading', { level: 1, name: 'Gene technologies' }).waitFor();
  await page.locator('.related-note a').click();
  await page.getByRole('heading', { level: 1, name: 'Gene expression and mutation' }).waitFor();
  for (const file of ['/alevel/lesson-hub.js', '/assets/catchup-visuals.js']) {
    const text = await (await page.request.get(site.base + file)).text();
    assert.match(text, /\/teaching\/simulations\/gene-technologies\//, file + ' links to the model');
    assert.match(text, /\/teaching\/simulations\/gene-technologies\/\?tab=gel/, file + ' links to the gel model');
    assert.match(text, /\/teaching\/simulations\/gene-technologies\/\?tab=rec/, file + ' links to the recombinant DNA model');
    assert.match(text, /\/teaching\/simulations\/gene-technologies\/\?tab=probe/, file + ' links to the DNA probes model');
  }
  await page.close();

  assert.deepEqual(errors, [], 'no console errors');
  console.log('Gene technologies: PCR (tube contents, temperature order, one cycle, doubling and levelling off, missing ingredients, 17 tasks) gel electrophoresis (wells at each end, four sets of samples, 16 tasks) and recombinant DNA (three fragment methods, both restriction endonucleases, three failures, 17 tasks) and DNA probes (four probes, heating, label, washing, 15 tasks), tabs, keyboard, reduced motion, 1280 px and 320 px passed.');
} finally {
  await browser.close();
  site.server.close();
}
