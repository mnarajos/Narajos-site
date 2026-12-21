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
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 1024]) {
    const page = await (await browser.newContext({viewport: {width, height: 800}})).newPage();
    await page.route(/^https:\/\/fonts\./, r => r.abort());
    await page.goto(site.base + '/gcse/');
    await page.waitForFunction(() => document.body);
    // Text written after the page loaded (as hints and feedback are) is converted too.
    await page.evaluate(() => {
      const d = document.createElement('div'); d.id = 'frac-test';
      d.innerHTML = '<p id="a">Percentage change in mass = (final mass − initial mass) ÷ initial mass × 100</p><p id="b">Hint: 9.0 ÷ 1.5.</p><p id="c" data-no-frac>keep 6 ÷ 3 and 1/4 = 0.25</p><p id="e">Chance = 1/4 and m/s stays</p>';
      document.body.prepend(d);
    });
    await page.waitForSelector('#a .frac');
    assert.equal(await page.locator('#e .frac').count(), 1, 'one slash fraction, units left alone');
    assert.equal(await page.locator('#frac-test .frac').count(), 3, 'two fractions made');
    assert.equal(await page.locator('#c .frac').count(), 0, 'opt-out respected');
    assert.equal(await page.locator('#a .frac').getAttribute('aria-label'), '(final mass minus initial mass) over initial mass', 'the fraction is read aloud');
    const n = await page.locator('#a .frac > span:first-child').boundingBox(), dn = await page.locator('#a .frac > span:last-child').boundingBox();
    assert(dn.y > n.y, 'denominator sits under the numerator');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no sideways scroll at ' + width);
    if (width === 320) await page.locator('#frac-test').screenshot({path: '/tmp/fractions-320.png'});
    await page.close();
  }
} finally { await browser.close(); site.server.close(); }
console.log('fractions ok');
