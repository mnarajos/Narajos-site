/* Division sign: "A ÷ B" is shown as a stacked fraction wherever it appears, including text a script writes later. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {convert, allParts} = createRequire(import.meta.url)('../public/assets/fractions.js');
const show = r => r && r.map(p => typeof p === 'string' ? p : '[' + p.n + '/' + p.d + ']').join('');
const cases = [
  ['Speed = distance ÷ time', 'Speed = [distance/time]'],
  ['Compare like units: 1200 ÷ 80 = 15.', 'Compare like units: [1200/80] = 15.'],
  ['hits ÷ pins used × 100', '[hits/pins used] × 100'],
  ['(0.80 − 0.35) ÷ 0.35 × 100.', '[(0.80 − 0.35)/0.35] × 100.'],
  ['A is 10 ÷ 0.5 = 20 g/dm³.', 'A is [10/0.5] = 20 g/dm³.'],
  ['Gradient = 0.08 (0.16 ÷ 2)', 'Gradient = 0.08 ([0.16/2])'],
  ['Rf = distance moved by spot ÷ distance moved by solvent front', 'Rf = [distance moved by spot/distance moved by solvent front]'],
  ['12 × 4 ÷ 2 = 24', '[12 × 4/2] = 24'],
  ['light intensity ∝ 1 ÷ distance²', 'light intensity ∝ [1/distance²]'],
  ['p = F ÷ A', 'p = [F/A]'],
  ['. 9 ÷ 24 × 8 = ', '. [9/24] × 8 = '],
  ['Multiply first: 50 × 40, then ÷ 8.', null],
  ['No division here', null],
  ['The standard is 6 ÷ 10 of the total.', 'The standard is [6/10] of the total.'],
  ['Convert: then ÷ 1000 for dm³, or divide by 10.', null],
  ['Volume = 250 cm³ ÷ 1000 cm³ per dm³ is wrong', 'Volume = [250 cm³/1000 cm³] per dm³ is wrong'],
];
for (const [input, want] of cases) assert.equal(show(convert(input)), want, input);
const slashCases = [
  ['ρ = m/V', 'ρ = [m/V]'],
  ['The ratio V/I is 10 Ω in both readings.', 'The ratio [V/I] is 10 Ω in both readings.'],
  ['P(AB) = 1/4, so 7/16 × 480 = 210', 'P(AB) = [1/4], so [7/16] × 480 = 210'],
  ['Calculate 1/time for each result', 'Calculate [1/time] for each result'],
  ['50 kg × 10 N/kg = 500 N at 3 m/s', null],
  ['Question 3/10', null],
  ['an apple/an orange = a/an', null],
  ['Dated 12/10/2026 = today', null],
];
for (const [input, want] of slashCases) assert.equal(show(allParts(input)), want, input);
const site = await servePublic();
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
try {
  for (const width of [320, 390, 1024]) {
    const page = await (await browser.newContext({viewport: {width, height: 800}})).newPage();
    await page.route(/^https:\/\/fonts\./, r => r.abort());
    await page.goto(site.base + '/gcse/');
    await page.waitForFunction(() => document.body);
    // Text written after the page loaded (as hints and feedback are) is converted too.
    await page.evaluate(() => {
      const d = document.createElement('div'); d.id = 'frac-test';
      d.innerHTML = '<p id="a">Percentage change in mass = (final mass − initial mass) ÷ initial mass × 100</p><p id="b">Hint: 9.0 ÷ 1.5.</p><p id="c" data-no-frac>keep 6 ÷ 3 and 1/4 = 0.25</p><p id="eqlong">Simple dilution: C₁V₁ = C₂V₂. Volume of stock = ⟦final volume|dilution factor⟧; the rest is water.</p><p id="eqshort">So x = ⟦1|2⟧ here.</p><p id="eqkeep">Clue: Initial rate = the gradient of the tangent: ⟦change in volume|change in time⟧.</p><p id="e">Chance = 1/4 and m/s stays</p><p id="reaction">Example: 2H2 + O2 → 2H2O. The water forms.</p><p id="plain-eq">Then image size = actual size × magnification. Convert the units first.</p><p id="tight-eq">Use x=2. Continue.</p><p id="ratio-eq">Ratio = 54 : 27 = 2 : 1.</p><p id="mid-eq">Force: the weight of the hanging masses (W = m × g)</p><p id="mid-eq2">When the rate = zero the reaction has stopped.</p>';
      document.body.prepend(d);
    });
    /* What is left after an equation line joins it or loses its stray stop; a new sentence stays where it is. */
    await page.evaluate(() => {
      const d = document.createElement('div'); d.id = 'tails';
      d.innerHTML = '<p id="t1">Compare them: 1.4 ÷ 0.3 = 4.7 times faster.</p><p id="t2"><b>Change = 6 ÷ 2</b>. Then compare.</p><p id="t3">Work it out: 6 ÷ 3 = 2. A new sentence stays.</p>';
      document.body.prepend(d);
    });
    await page.waitForSelector('#t3 .frac-eq');
    await page.waitForFunction(() => /times faster/.test(document.querySelector('#t1 .frac-eq')?.textContent || ''));
    assert.equal((await page.locator('#t2').textContent()).includes('. Then'), false, 'no line starts with a full stop');
    assert.equal(/sentence/.test(await page.locator('#t3 .frac-eq').textContent()), false, 'a new sentence is not pulled into the equation');
    await page.evaluate(() => document.getElementById('tails').remove());
    await page.waitForSelector('#a .frac');
    await page.waitForSelector('#eqlong .frac');
    assert.equal(await page.locator('#eqlong .frac-eq').count(), 2, 'both equations sit on their own lines');
    assert.equal(await page.locator('#eqkeep .frac').count(), 1, 'a fraction after the equation words is never dropped');
    assert.equal(await page.locator('#eqshort .frac-eq').count(), 1, 'a short equation also has its own line');
    assert(!/[.,;:]$/.test((await page.locator('#eqlong .frac-eq').last().innerText()).trim()), 'equations have no attached punctuation');
    assert.equal(await page.locator('#reaction .rxn-eq').count(),1, 'reaction has its own line');
    assert(!/[.,;:]$/.test((await page.locator('#reaction .rxn-eq').innerText()).trim()), 'reaction has no attached punctuation');
    assert.equal(await page.locator('#plain-eq .frac-eq').count(),1, 'a plain equation has its own line');
    assert(!/[.,;:]$/.test((await page.locator('#plain-eq .frac-eq').innerText()).trim()), 'a plain equation has no attached punctuation');
    assert.equal(await page.locator('#tight-eq .frac-eq').innerText(),'x=2', 'an equation without surrounding spaces is also separated');
    assert.equal(await page.locator('#mid-eq .frac-eq, #mid-eq2 .frac-eq').count(), 0, 'an equals sign inside a sentence does not break the sentence');
    assert.equal((await page.locator('#ratio-eq').innerText()).replace(/\s/g,''),'Ratio=54:27=2:1','ratio colons survive equation layout');
    const row = await page.evaluate(() => {
      const eq = document.querySelector('#eqlong .frac-eq:has(.frac)'), f = eq.querySelector('.frac'), r = f.getBoundingClientRect();
      const nbs = eq.querySelectorAll('.frac-nb'), t = nbs[nbs.length - 1].firstChild, i = t.nodeValue.indexOf('='), rg = document.createRange(); rg.setStart(t, i); rg.setEnd(t, i + 1);
      const e = rg.getBoundingClientRect(), b = eq.getBoundingClientRect();
      return {nameWhole: nbs.length === 2 && nbs[0].textContent === 'Volume of stock' && nbs[0].getClientRects().length === 1, sameRow: e.top + e.height / 2 > r.top && e.top + e.height / 2 < r.bottom, ownLine: b.height >= r.height - 1, noOverflow: eq.scrollWidth <= eq.clientWidth + 1};
    });
    assert(row.nameWhole, 'the name before "=" is never split at ' + width);
    assert(row.sameRow, 'the = and its fraction stay on one row at ' + width);
    assert(row.noOverflow, 'equation fits its box at ' + width);
    assert.equal(await page.locator('#e .frac').count(), 1, 'one slash fraction, units left alone');
    assert.equal(await page.locator('#frac-test .frac').count(), 6, 'all fractions made');
    assert.equal(await page.locator('#c .frac').count(), 0, 'opt-out respected');
    assert.equal(await page.locator('#a .frac').getAttribute('aria-label'), '(final mass minus initial mass) over initial mass', 'the fraction is read aloud');
    const n = await page.locator('#a .frac > span:first-child').boundingBox(), dn = await page.locator('#a .frac > span:last-child').boundingBox();
    assert(dn.y > n.y, 'denominator sits under the numerator');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no sideways scroll at ' + width);
    if (width === 320) await page.locator('#frac-test').screenshot({path: '/tmp/fractions-320.png'});
    // A marker split by a power cannot be converted, but it must not freeze the page.
    const alive = await Promise.race([
      page.evaluate(() => new Promise(done => {
        const p = document.createElement('p'); p.innerHTML = '⟦1 × 10<sup>−10</sup>|1 × 10<sup>−14</sup>⟧'; document.body.append(p);
        setTimeout(() => { p.remove(); done(true); }, 300);
      })),
      new Promise(done => setTimeout(() => done(false), 5000))
    ]);
    assert.equal(alive, true, 'a split fraction marker must not freeze the page');
    // Check the real answer: a split R<sub>f</sub> label used to sit above its fraction.
    await page.goto(site.base + '/gcse/practicals/#chromatography');
    const answer = page.locator('article[data-vocabulary-topic="c8"] details');
    await answer.locator('summary').focus();
    await page.keyboard.press('Enter');
    await answer.locator('.frac').first().waitFor();
    assert.equal(await answer.locator('.frac').count(), 3, 'formula and one substitution per spot');
    const text = (await answer.innerText()).replace(/\s+/g, ' ');
    assert.match(text, /2\.0 cm spot: Rf = 2\.0 8\.0 = 0\.25/);
    assert.match(text, /6\.0 cm spot: Rf = 6\.0 8\.0 = 0\.75/);
    assert.match(text, /Rf has no units/);
    assert.doesNotMatch(text, /[÷⟦⟧]/);
    const equations = await answer.locator('.frac-eq').evaluateAll(eqs => eqs.map(eq => {
      const label = eq.querySelector('.frac-nb').firstChild;
      const range = document.createRange();
      range.setStart(label, 0); range.setEnd(label, label.nodeValue.indexOf('=') + 1);
      const r = range.getBoundingClientRect(), f = eq.querySelector('.frac').getBoundingClientRect();
      return {label: label.nodeValue, sameRow: r.top + r.height / 2 > f.top && r.top + r.height / 2 < f.bottom};
    }));
    assert.equal(equations.length, 3);
    assert(equations.every(eq => eq.label.includes('Rf =') && eq.sameRow), 'Rf = stays beside each fraction at ' + width);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'practical fits at ' + width);
    if (width === 320) await answer.screenshot({path: '/tmp/chromatography-rf-320.png'});
    await page.close();
  }
} finally { await browser.close(); site.server.close(); }
console.log('fractions ok');
