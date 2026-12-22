#!/usr/bin/env node
// Browser check for the polymerase chain reaction model (/teaching/simulations/gene-technologies/).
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
  await page.goto(site.base + PAGE);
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
  await check(page); assert.match(await feedback(page), /Not yet\. Press Start PCR/);
  await page.locator('#gt-hintb').click(); assert.match(await page.locator('#gt-hint').innerText(), /Hint:/);
  for (let n = 1; n <= 10; n++) {
    assert.match(await page.locator('#gt-task h3').innerText(), new RegExp(`Task ${n} of 10`, 'i'));
    if (answers[n]) {
      assert.equal(await page.locator('#gt-task input[type=radio]').count(), 4, 'four options in task ' + n);
      if (n === 2) { await choose(page, 'RNA polymerase'); await check(page); assert.match(await feedback(page), /Not yet\..*transcription/s); }
      if (n === 4) { await choose(page, 'hydrolyses'); await check(page); assert.match(await feedback(page), /Not yet\..*broken by heating/s); }
      if (n === 10) { await choose(page, 'has been used up.'); }
      await choose(page, answers[n]);
    } else await doing[n]();
    await check(page);
    assert.match(await feedback(page), /^Correct\./, 'Core task ' + n);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'gt-fb', 'feedback takes focus');
    if (n < 10) await next(page);
  }
  // ---- Investigate further ----
  await page.locator('#gt-areas').getByRole('button', { name: 'Investigate further' }).click();
  await check(page); assert.match(await feedback(page), /Not yet\. Leave the primers out/);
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
  const marks = await page.locator('#gt-task ol').innerText();
  assert.match(marks, /DNA polymerase, DNA nucleotides and primers/);
  assert.match(marks, /Heat to 95 °C to break the hydrogen bonds/);
  assert.match(marks, /Reduce the temperature so that primers bind/);
  assert.match(marks, /Increase the temperature so that DNA polymerase joins nucleotides/);
  assert.equal(await page.locator('#gt-task ol li').count(), 4);
  await next(page);
  await page.locator('#gt-task summary').click();
  assert.match(await page.locator('#gt-task ol').innerText(), /doubles each cycle.*no more nucleotides or primers/s);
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
  }
  await page.close();

  assert.deepEqual(errors, [], 'no console errors');
  console.log('Gene technologies: PCR tube contents, temperature order, one cycle, doubling and levelling off, missing ingredients, 17 tasks, keyboard, reduced motion, 1280 px and 320 px passed.');
} finally {
  await browser.close();
  site.server.close();
}
