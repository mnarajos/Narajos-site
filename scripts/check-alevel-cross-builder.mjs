import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// The monohybrid Learn lesson builds a Punnett square: the square rejects empty
// and wrong boxes, flags them without colour alone, and accepts the right square.
const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 375, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/alevel/#catchup-a7-genterms`);
    const host = page.locator('.al-catchup-journey');
    await host.getByRole('button', { name: /^(See worked example|Start step by step)$/ }).click();
    const checks = await page.evaluate(() => window.ALevelTeachingFamilies.a7mono.checks.map(c => c.kind));
    const squareStep = checks.indexOf('square');
    assert.ok(squareStep > 0, 'the lesson has a build-the-square step');
    for (let i = 0; i < squareStep; i++) await host.getByRole('button', { name: 'Next step' }).click();
    const box = host.locator('.al-step-check');
    const picks = box.locator('.gen-pick');
    assert.equal(await picks.count(), 4);
    // Empty boxes are not marked.
    await box.getByRole('button', { name: 'Check', exact: true }).click();
    assert.match(await box.locator('[role=status]').innerText(), /Fill every box/);
    // All boxes tt: wrong boxes are flagged in text and in the accessible name.
    for (let k = 0; k < 4; k++) for (let n = 0; n < 3; n++) await picks.nth(k).click();
    await box.getByRole('button', { name: 'Check', exact: true }).click();
    assert.match(await box.locator('[role=status]').innerText(), /marked ✗/);
    assert.equal(await box.locator('.gen-wrong').count(), 3);
    assert.match(await picks.first().getAttribute('aria-label'), /needs checking/);
    // The right square: TT, Tt, Tt, tt.
    const want = ['TT', 'Tt', 'Tt', 'tt'];
    for (let k = 0; k < 4; k++) {
      while (((await picks.nth(k).innerText()).replace(/\s*✗/, '').trim()) !== want[k]) await picks.nth(k).click();
    }
    await box.getByRole('button', { name: /^(Check|Try again)$/ }).click();
    assert.match(await box.locator('[role=status]').innerText(), /Each box joins/);
    assert.equal(await box.locator('.gen-pick:disabled').count(), 4, 'a correct square is locked');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `reflow at ${width}px`);
    // Colour is supplied by allele case: dominant and recessive letters differ.
    assert.equal(await box.locator('.gen-d1').count() > 0 && await box.locator('.gen-r1').count() > 0, true);
    assert.deepEqual(errors, []);
    await page.close();
  }
  // Dihybrid: four boxes are left to fill, one gene at a time.
  for (const width of [320, 375, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/alevel/#catchup-a7-dihybrid`);
    const host = page.locator('.al-catchup-journey');
    await host.getByRole('button', { name: /^(See worked example|Start step by step)$/ }).click();
    const kinds = await page.evaluate(() => window.ALevelTeachingFamilies.dihybrid.checks.map(c => c.kind));
    for (let i = 0; i < kinds.indexOf('square'); i++) await host.getByRole('button', { name: 'Next step' }).click();
    const box = host.locator('.al-step-check');
    const picks = box.locator('.gen-pick');
    assert.equal(await picks.count(), 8, 'four boxes, two genes each');
    assert.equal(await box.locator('.gen-given').count(), 24, 'twelve boxes are given');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `dihybrid reflow at ${width}px`);
    // Error markers must not widen the two-gene square or hide its last column.
    for (let k = 0; k < 8; k++) await picks.nth(k).press('Enter');
    await box.getByRole('button', { name: 'Check', exact: true }).press('Enter');
    assert.match(await box.locator('[role=status]').innerText(), /marked ✗/);
    assert.ok(await box.locator('.gen-wrong').count() > 0);
    await picks.first().focus();
    assert.ok(await box.locator('.gen-builder').evaluate(el => el.scrollWidth <= el.clientWidth + 1), `the wrong square fits its panel at ${width}px`);
    assert.ok(await picks.evaluateAll(els => els.every(el => el.getBoundingClientRect().height >= 44)), 'two-gene controls retain their height');
    const want = ['RR', 'yy', 'Rr', 'Yy', 'Rr', 'Yy', 'rr', 'YY'];
    for (let k = 0; k < 8; k++) {
      while (((await picks.nth(k).innerText()).replace(/\s*✗/, '').trim()) !== want[k]) await picks.nth(k).click();
    }
    await box.getByRole('button', { name: /^(Check|Try again)$/ }).click();
    assert.match(await box.locator('[role=status]').innerText(), /RRyy, RrYy, RrYy and rrYY/);
    const widest = await box.locator('.gen-builder').evaluate(el => el.scrollWidth <= el.clientWidth + 1);
    assert.ok(widest, `the square fits its panel at ${width}px`);
    assert.deepEqual(errors, []);
    await page.close();
  }
  // Sex linkage: gametes Xᴴ, Xʰ and Y, with boxes that can be XX or XY.
  for (const width of [320, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/alevel/#catchup-a7-sexlink`);
    const host = page.locator('.al-catchup-journey');
    await host.getByRole('button', { name: /^(See worked example|Start step by step)$/ }).click();
    const kinds = await page.evaluate(() => window.ALevelTeachingFamilies.a7pedigree.checks.map(c => c.kind));
    for (let i = 0; i < kinds.indexOf('square'); i++) await host.getByRole('button', { name: 'Next step' }).click();
    const box = host.locator('.al-step-check');
    const picks = box.locator('.gen-pick');
    assert.equal(await picks.count(), 4, 'four empty boxes');
    assert.match(await box.locator('.gen-legend').innerText(), /Dominant allele XH.*recessive allele Xh/);
    assert.match(await picks.first().getAttribute('aria-label'), /Row Xʰ, column Xᴴ: empty/);
    await box.getByRole('button', { name: 'Check', exact: true }).click();
    assert.match(await box.locator('[role=status]').innerText(), /Fill every box/);
    // The five choices in turn (innerText shows superscripts as plain letters).
    const seen = [];
    for (let n = 0; n < 5; n++) { await picks.first().click(); seen.push((await picks.first().innerText()).replace(/\s/g, '')); }
    assert.deepEqual(seen, ['XHXH', 'XHXh', 'XhXh', 'XHY', 'XhY']);
    // All four boxes wrong (XʰXʰ), then right: carriers (XᴴXʰ) in the top row, sons (XᴴY) in the bottom row.
    const cycleTo = async (pick, text) => { for (let n = 0; n < 7 && (await pick.innerText()).replace(/[\s✗]/g, '') !== text; n++) await pick.click(); };
    for (let k = 0; k < 4; k++) await cycleTo(picks.nth(k), 'XhXh');
    await box.getByRole('button', { name: 'Check', exact: true }).click();
    assert.match(await box.locator('[role=status]').innerText(), /marked ✗/);
    assert.equal(await box.locator('.gen-wrong').count(), 4);
    for (const [k, text] of [[0, 'XHXh'], [1, 'XHXh'], [2, 'XHY'], [3, 'XHY']]) await cycleTo(picks.nth(k), text);
    await box.getByRole('button', { name: /^(Check|Try again)$/ }).click();
    assert.match(await box.locator('[role=status]').innerText(), /carriers|XᴴXʰ/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `sex-linked reflow at ${width}px`);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('A-level cross builder: empty, wrong and right squares verified at phone and desktop widths.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
