#!/usr/bin/env node
// Browser check for the Gene mutations section of the Topic 8 simulation (/teaching/simulations/gene-expression-mutation/).
// Each task mutation is one recorded in the human beta-globin gene; the expected results below were worked out independently.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const PAGE = '/teaching/simulations/gene-expression-mutation/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
// The page has three modes (/assets/sim-modes.js). Guided shows the Core tasks, Practice shows Investigate further and Apply,
// and Explore (the mode a plain address opens) shows the model with no tasks.
const open = async (query = '?mode=guided', viewport = { width: 1280, height: 900 }) => {
  const page = await browser.newPage({ viewport });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(site.base + PAGE + query);
  return page;
};
const type = (page, name) => page.locator('#mu-types').getByRole('button', { name, exact: true }).click();
const base = (page, b) => page.locator('#mu-opts').getByRole('button', { name: b, exact: true }).click();
// Only a few triplets are on screen at a time: step along the gene with the arrow buttons until the triplet is shown.
const bring = async (page, triplet) => {
  for (let i = 0; i < 12 && !(await page.locator(`#mu-orig .mu-t[data-t="${triplet}"]`).count()); i++) {
    const first = Number(await page.locator('#mu-orig .mu-t').first().getAttribute('data-t'));
    await page.locator(triplet < first ? '#mu-back' : '#mu-fwd').click();
  }
};
const tap = async (page, triplet, n) => { await bring(page, triplet); await page.locator(`#mu-orig button[data-pos="${(triplet - 1) * 3 + n - 1}"]`).click(); };
const result = async page => (await page.locator('#mu-result').innerText()).replace(/\s+/g, ' ');
const after = (page, triplet) => page.locator(`#mu-after .mu-t[data-t="${triplet}"]`);
const squash = t => t.replace(/Triplet|Template DNA|mRNA|\s+/g, '');   // drops the screen-reader labels
const tripletText = async (page, triplet) => squash(await after(page, triplet).innerText());

try {
  // 1. Opening state, tabs and the original gene
  let page = await open();
  assert.equal(await page.locator('h1').innerText(), 'Gene expression and mutation');
  assert.deepEqual(await page.locator('#tabs .tab').allInnerTexts(), ['Gene mutations', 'Control of gene expression', 'Cancer']);
  assert.equal(await page.locator('#tabs .on').innerText(), 'Gene mutations', 'the page opens on Gene mutations');
  assert.equal(await page.locator('#mut').isVisible(), true);
  assert.equal(await page.locator('.main').isHidden(), true, 'the canvas model is hidden on the mutations tab');
  // cognitive load: one short line of the gene at a time, with its row labels; the whole gene only on request
  const shown = await page.locator('#mu-orig .mu-t').count();
  assert.ok(shown >= 3 && shown <= 6, `between 3 and 6 triplets are shown at once (${shown})`);
  assert.match(await page.locator('#mu-where').innerText(), new RegExp(`^Triplets 2 to ${1 + shown} of 24$`), 'the first task brings its triplet into view, with one unchanged triplet before it');
  assert.equal(await page.locator('#mu-orig .mu-t[data-t="3"]').count(), 1);
  assert.deepEqual((await page.locator('#mu-orig .mu-legend').innerText()).split('\n').filter(Boolean), ['Template DNA', 'mRNA', 'Amino acid']);
  assert.equal(await page.locator('#mu-allwrap').getAttribute('open'), null, 'the whole gene is closed to start with');
  await page.locator('#mu-allwrap summary').click();
  assert.equal(await page.locator('#mu-all-orig .mu-t').count(), 24, '24 triplets of the gene');
  assert.equal(await page.locator('#mu-all-orig .mu-line').count(), await page.locator('#mu-all-orig .mu-legend').count(), 'every line of the whole gene starts with its row labels');
  assert.ok(await page.locator('#mu-all-orig .mu-line').count() >= 3);
  const dna = (await page.locator('#mu-all-orig .mu-t .mu-b3:nth-child(2) .mu-b').allInnerTexts()).join('');
  assert.equal(dna, 'TACCACGTGGACTGAGGACTCCTCTTCAGACGGCAATGACGGGACACCCCGTTCCACTTGCACCTACTTCAA', 'DNA row is the template strand of the beta-globin gene');
  await bring(page, 7);
  assert.equal(squash(await page.locator('#mu-orig .mu-t[data-t="7"]').innerText()), '7CTCGAGGlu', 'triplet 7: template CTC, codon GAG, Glu');
  await bring(page, 1);
  assert.equal(await page.locator('#mu-orig button[data-pos="0"]').isDisabled(), true, 'the start triplet cannot be changed');
  assert.equal(await page.locator('#mu-back').isDisabled(), true);
  assert.match(await result(page), /Choose a type of mutation/);
  // wide screens keep the tasks beside the model; a scrollable task column must be reachable by keyboard only through its controls
  // (measured at the top of the page: further down, the task column stays in view while the model scrolls)
  assert.equal(await page.evaluate(() => { window.scrollTo(0, 0); const m = document.getElementById('mu-model').getBoundingClientRect(), s = document.getElementById('mu-side').getBoundingClientRect(); return s.left >= m.right && Math.abs(s.top - m.top) < 40; }), true, 'tasks sit beside the model at 1280 px');

  // 2. Substitutions: same amino acid, one amino acid changed, stop codon
  await type(page, 'Substitution'); await base(page, 'A'); await tap(page, 3, 3);
  assert.equal(await tripletText(page, 3), '3GTACAUHis(changed)');
  assert.match(await result(page), /72 bases before, 72 bases after\. The number of bases is unchanged\./);
  assert.match(await result(page), /still codes for His\. The sequence of amino acids is unchanged\. .* degenerate/);
  await tap(page, 7, 2);
  assert.equal(await tripletText(page, 7), '7CACGUGVal(changed)', 'sickle cell substitution: Glu to Val');
  assert.match(await result(page), /one amino acid in the sequence is changed: Glu to Val\. There is no frame shift/);
  assert.equal(await page.locator('#mu-all-after .mu-t.chg').count(), 1, 'only one triplet is marked as changed');
  await base(page, 'T'); await tap(page, 16, 2);
  assert.match(await tripletText(page, 16), /^16ATCUAGstop/);
  assert.match(await result(page), /UAG, is a stop codon, so translation stops here\. The polypeptide is shorter: 15 amino acids/);
  assert.equal(await page.locator('#mu-all-after .mu-t.untr').count(), 8, 'triplets after the stop codon are not translated');
  await base(page, 'C'); await tap(page, 7, 1);
  assert.match(await result(page), /already C/, 'replacing a base with itself is refused');

  // 3. Deletions: one base (frame shift and early stop), three bases (no frame shift)
  await type(page, 'Deletion'); await tap(page, 7, 2);
  let r = await result(page);
  assert.match(r, /72 bases before, 71 bases after\. 1 base fewer\./);
  assert.match(r, /Frame shift\. From triplet 7 onwards .* the sequence of amino acids after this point is changed\./);
  assert.match(r, /A stop codon now appears at triplet 19/);
  assert.equal(await page.locator('#mu-after .mu-t.fs').first().getAttribute('data-t'), '7', 'the frame shift is outlined from triplet 7');
  assert.equal(await page.locator('#mu-after .mu-t[data-t="6"].chg').count(), 0, 'the triplet before the deletion is unchanged');
  assert.deepEqual((await page.locator('#mu-all-after .mu-aa').allInnerTexts()).slice(6, 19).map(x => x.replace(/\s.*$/s, '')),
    ['Gly', 'Arg', 'Ser', 'Leu', 'Pro', 'Leu', 'Leu', 'Pro', 'Cys', 'Gly', 'Ala', 'Arg', 'stop'], 'amino acids after deleting one base from triplet 7');
  await page.locator('#mu-n').selectOption('3'); await tap(page, 7, 1);
  r = await result(page);
  assert.match(r, /72 bases before, 69 bases after\. 3 bases fewer\./);
  assert.match(r, /No frame shift: .* one amino acid fewer, and no other amino acid is changed\./);
  assert.equal(await page.locator('#mu-all-after .mu-t').count(), 23);
  assert.equal(await page.locator('#mu-all-after .mu-t.chg').count(), 0, 'no triplet is changed after an in-frame deletion of one triplet');
  await tap(page, 7, 2);   // the same amino acid is lost when the three bases span triplets 7 and 8
  assert.match(await result(page), /one amino acid fewer, and no other amino acid is changed/);

  // 4. Year 13 mutations
  await type(page, 'Addition'); await base(page, 'C'); await tap(page, 9, 3);   // template C added: the recorded +G mutation (coding strand)
  r = await result(page);
  assert.match(r, /72 bases before, 73 bases after\. 1 base more\./);
  assert.match(r, /Frame shift\. From triplet 10 onwards/);
  assert.match(r, /stop codon now appears at triplet 23/);
  await type(page, 'Duplication'); await page.locator('#mu-n').selectOption('3'); await tap(page, 5, 1);
  r = await result(page);
  assert.match(r, /75 bases after\. 3 bases more\./);
  assert.match(r, /No frame shift: .* one amino acid more, and no other amino acid is changed/);
  await type(page, 'Inversion'); await tap(page, 5, 1);
  r = await result(page);
  assert.match(r, /72 bases before, 72 bases after\. The number of bases is unchanged\./);
  assert.match(r, /No frame shift, because the number of bases is unchanged\. 2 triplets are changed, in the inverted section only\./);
  await type(page, 'Translocation'); await tap(page, 5, 1);
  r = await result(page);
  assert.match(r, /68 bases after\. 4 bases fewer\./);
  assert.match(r, /a section of bases leaves this DNA and is inserted into a different chromosome/);
  assert.match(r, /Frame shift/);
  await page.getByRole('button', { name: /Start again/ }).click();
  assert.match(await result(page), /Choose a type of mutation/);

  // 5. Year 12 shows substitution and deletion only
  await page.getByRole('button', { name: 'Year 12', exact: true }).click();
  assert.deepEqual(await page.locator('#mu-types button').allInnerTexts(), ['Substitution', 'Deletion']);
  assert.match(await page.locator('#mu-task h3').innerText(), /Task 1 of 9/i, 'Year 12 Core has nine tasks');
  await page.getByRole('button', { name: 'Year 13', exact: true }).click();
  assert.equal(await page.locator('#mu-types button').count(), 6);
  assert.match(await page.locator('#mu-task h3').innerText(), /Task 1 of 10/i);

  // 6. Keyboard: arrow keys move along the DNA, Enter makes the mutation, one tab stop
  await type(page, 'Substitution'); await base(page, 'A');
  assert.ok(await page.locator('#mu-orig button[tabindex="0"]').count() <= 1, 'the DNA row is at most one tab stop');
  await bring(page, 5); await page.locator('#mu-orig button[data-pos]:not([disabled])').first().focus();
  for (let i = 0; i < 80; i++) await page.keyboard.press('ArrowLeft');   // back to the first base that can be changed; the line follows
  assert.equal(await page.evaluate(() => document.activeElement.dataset.pos), '3');
  for (let i = 0; i < 16; i++) await page.keyboard.press('ArrowRight');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.pos), '19');
  await page.keyboard.press('Enter');
  assert.match(await result(page), /Glu to Val/);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.pos), '19', 'focus stays on the chosen base');
  assert.match(await page.locator('#mu-orig button[data-pos="19"]').getAttribute('aria-label'), /Triplet 7, base 2, T, changed by the mutation/);
  for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowLeft');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.pos), '3', 'arrow keys stop before the start triplet');
  for (let i = 0; i < 70; i++) await page.keyboard.press('ArrowRight');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.pos), '71', 'arrow keys reach the last base, moving the line along');
  assert.match(await page.locator('#mu-where').innerText(), /to 24 of 24$/);

  // 7. Tasks: Check, Hint, wrong then right, and the whole Core route
  const task = page.locator('#mu-task');
  await task.getByRole('button', { name: 'Check' }).press('Enter');
  assert.match(await task.locator('#mu-fb').innerText(), /Not quite\. Make the change in triplet 3\./);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'mu-fb', 'focus moves to the feedback');
  await task.getByRole('button', { name: 'Hint', exact: true }).press('Enter');
  assert.match(await task.locator('#mu-hint').innerText(), /^Hint: Open the genetic code/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'mu-hint');
  assert.equal(await task.locator('#mu-hintb').getAttribute('aria-expanded'), 'true');
  const make = [null, () => tap(page, 3, 3), async () => { await tap(page, 7, 2); }, null,
    async () => { await type(page, 'Deletion'); await tap(page, 7, 1); }, null,
    async () => { await page.locator('#mu-n').selectOption('3'); await tap(page, 7, 1); }, null,
    async () => { await type(page, 'Substitution'); await base(page, 'T'); await tap(page, 16, 3); }, null, null];
  for (let n = 1; n <= 10; n++) {
    assert.match(await task.locator('h3').innerText(), new RegExp(`Task ${n} of 10`, 'i'));
    if (n === 8) assert.equal(await page.locator('#mu-orig .mu-t[data-t="16"]').count(), 1, 'task 8 brings triplet 16 into view');
    if (make[n]) await make[n]();
    else {
      // multiple choice: a wrong answer gives its own feedback, then the right one is accepted
      await task.locator('input[type=radio][value="1"]').check();
      await task.getByRole('button', { name: 'Check' }).click();
      assert.match(await task.locator('#mu-fb').innerText(), /^Not quite\. \S/);
      await task.locator('input[type=radio][value="0"]').check();
    }
    await task.getByRole('button', { name: 'Check' }).click();
    assert.match(await task.locator('#mu-fb').innerText(), /^Correct\. \S/, `Core task ${n}`);
    if (n < 10) await task.getByRole('button', { name: /Next task/ }).click();
  }
  // Investigate further: the mystery mutation hides its explanation until it is identified
  await page.locator('button[data-sim-mode="practice"]').click();
  assert.deepEqual(await page.locator('#mu-areas button').allInnerTexts(), ['Investigate further', 'Apply'], 'Practice offers the two longer sets');
  await page.getByRole('button', { name: 'Investigate further', exact: true }).click();
  for (let n = 1; n < 5; n++) await task.getByRole('button', { name: /Next task/ }).click();
  await task.getByRole('button', { name: 'Show the mutated gene' }).click();
  assert.match(await result(page), /72 bases before, 71 bases after\. Compare the two genes/);
  assert.doesNotMatch(await result(page), /Frame shift/);
  await task.locator('input[type=radio][value="0"]').check();
  await task.getByRole('button', { name: 'Check' }).click();
  assert.match(await task.locator('#mu-fb').innerText(), /^Correct\./);
  assert.match(await result(page), /Frame shift\. From triplet 12 onwards/);
  // Apply: written answers are not marked; marking points open on request
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  assert.equal(await task.locator('textarea').count(), 1);
  assert.equal(await task.getByRole('button', { name: 'Check' }).count(), 0, 'written answers are not marked automatically');
  await task.getByText('Compare with the marking points').click();
  assert.match(await task.locator('details').innerText(), /Hydrogen, ionic or disulfide bonds form in different places/);
  await page.close();

  // 7b. Explore: the model with no tasks, at full width; changing mode keeps the mutation that was made
  page = await open('');
  assert.equal(await page.locator('button[data-sim-mode="explore"]').getAttribute('aria-pressed'), 'true', 'a plain address opens in Explore');
  assert.match(await page.locator('#sim-now').innerText(), /^Explore: Use the models\. Nothing asks for an answer\.$/);
  assert.equal(await page.locator('#mu-side').isHidden() && await page.locator('#mu-now').isHidden(), true, 'no task is shown in Explore');
  await type(page, 'Substitution'); await base(page, 'A'); await tap(page, 7, 2);
  assert.match(await result(page), /Glu to Val/);
  await page.locator('button[data-sim-mode="guided"]').click();
  assert.match(await page.locator('#mu-task h3').innerText(), /Task 1 of 10/i, 'Guided brings the Core tasks back');
  assert.match(page.url(), /\?mode=guided$/, 'the mode is kept in the address');
  assert.match(await result(page), /Glu to Val/);
  await page.locator('#tabs').getByRole('button', { name: 'Control of gene expression' }).click();
  assert.match(await page.locator('#sim-now').innerText(), /^Guided: This part has no tasks\. Use the model\.$/);
  await page.close();

  // 8. Links: Year 12 setting, gene expression tab and views
  page = await open('?tab=mutation&year=12');
  assert.equal(await page.getByRole('button', { name: 'Year 12', exact: true }).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#mu-types button').count(), 2);
  await page.close();
  page = await open('?tab=genex');
  assert.equal(await page.locator('#tabs .on').innerText(), 'Control of gene expression');
  assert.equal(await page.locator('#mut').isHidden(), true);
  assert.equal(await page.locator('#cv').isVisible(), true);
  assert.equal(await page.locator('#sel-view').inputValue(), '1');
  await page.locator('#tabs').getByRole('button', { name: 'Gene mutations' }).click();
  assert.equal(await page.locator('#mut').isVisible(), true);
  assert.equal(await page.locator('#cv').isHidden(), true);
  await page.close();
  page = await open('?view=tf');
  assert.equal(await page.locator('#sel-view').inputValue(), '3');
  await page.close();

  // 9. Phone width: no sideways scrolling, targets large enough
  // Polypeptide bar: two rows of beads, one above the other, one bead for each amino acid
  page = await open();
  const pp = async () => page.evaluate(() => { const row = id => { const r = document.getElementById(id); return r ? [...r.children].map(b => ({ c: b.className.replace('mu-pb', '').trim() || 'same', x: Math.round(b.getBoundingClientRect().left), y: Math.round(b.getBoundingClientRect().top) })) : null; };
    const a = document.getElementById('mu-pp-after'); return { orig: row('mu-pp-orig'), after: row('mu-pp-after'), made: a && +a.dataset.made, diff: a && +a.dataset.diff, label: document.querySelector('.mu-pp-grid').getAttribute('aria-label') }; });
  const kinds = (r, k) => r.filter(b => b.c === k).length;
  const setType = async (k, n) => { await page.locator('#mu-reset').click(); await page.locator(`#mu-types [data-type="${k}"]`).click(); if (n) await page.locator('#mu-n').selectOption(String(n)); };
  let bar = await pp();
  assert.equal(bar.orig.length, 24); assert.equal(bar.after, null, 'only the original polypeptide before a mutation');
  assert.match(bar.label, /Original polypeptide: 24 amino acids\. No mutation yet\./);
  // sickle cell substitution: one different amino acid, in the same column as the one it replaces
  await setType('sub'); await base(page, 'A'); await tap(page, 7, 2);
  bar = await pp();
  assert.deepEqual([bar.made, bar.diff, bar.after.length], [24, 1, 24]);
  assert.equal(bar.after.findIndex(b => b.c === 'chg'), 6, 'amino acid 7 is marked');
  assert.ok(bar.after.every((b, i) => b.x === bar.orig[i].x && b.y > bar.orig[i].y), 'each bead is directly under the amino acid it replaces');
  assert.match(bar.label, /After the mutation: 24 amino acids, 1 of them different/);
  assert.match(await page.locator('.mu-pp-key').textContent(), /same amino acid.*different amino acid.*not made/);
  // a substitution that changes no amino acid
  await setType('sub'); await base(page, 'A'); await tap(page, 3, 3);
  bar = await pp(); assert.deepEqual([bar.made, bar.diff], [24, 0]);
  // a stop codon at triplet 16: fifteen amino acids, the rest not made
  await setType('sub'); await base(page, 'T'); await tap(page, 16, 2);
  bar = await pp(); assert.deepEqual([bar.made, bar.diff, kinds(bar.after, 'none')], [15, 0, 9]);
  // one base deleted: frame shift, every amino acid after it different until the new stop codon at triplet 19
  await setType('del', 1); await tap(page, 7, 2);
  bar = await pp(); assert.equal(bar.made, 18);
  assert.ok(bar.after.slice(0, 6).every(b => b.c === 'same') && bar.diff >= 10 && kinds(bar.after, 'none') >= 6, 'unchanged before the deletion, different after it, then not made');
  // three bases deleted in step with the triplets: one amino acid not made, and nothing after it marked
  await setType('del', 3); await tap(page, 7, 1);
  bar = await pp(); assert.deepEqual([bar.made, bar.diff, kinds(bar.after, 'none'), bar.after.findIndex(b => b.c === 'none'), kinds(bar.orig, 'gap'), bar.after.length], [23, 0, 1, 6, 0, 24]);
  // three bases repeated: one extra amino acid, with a gap above it in the original
  await page.locator('#mu-y13').click(); await setType('dup', 3); await tap(page, 7, 1);
  bar = await pp(); assert.deepEqual([bar.made, bar.diff, kinds(bar.orig, 'gap'), bar.after.length], [25, 1, 1, 25]);
  await page.close();

  page = await open('?mode=guided', { width: 320, height: 700 });
  await type(page, 'Deletion'); await tap(page, 7, 2);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'no sideways scrolling at 320 px');
  assert.match(await page.locator('#mu-now').innerText(), /^Task: Triplet 3 codes for His/, 'the current task is repeated above the model on a phone');
  assert.equal(await page.locator('#mu-orig .mu-t').count(), 3, 'three triplets fit on a 320 px screen');
  assert.equal(await page.locator('#mu-pp').evaluate(e => e.scrollWidth > e.clientWidth), false, 'the polypeptide bar fits at 320 px');
  assert.equal(await page.locator('#mu-pp-orig .mu-pb').count(), 24);
  assert.equal(await page.locator('#mu-orig').evaluate(e => e.scrollWidth > e.clientWidth), false, 'the line is not cut off');
  const small = await page.locator('#mut button.act').evaluateAll(bs => bs.filter(b => b.offsetParent && b.getBoundingClientRect().height < 44).map(b => b.textContent));
  assert.deepEqual(small, [], 'buttons are at least 44 px tall');
  await page.close();

  assert.deepEqual(errors, [], 'no console errors');
  console.log('Gene mutations: model results for seven recorded mutations and three modelled ones, Year 12 and 13 settings, keyboard, 17 tasks, the polypeptide bar, links and 320 px passed.');
} finally {
  await browser.close();
  site.server.close();
}
