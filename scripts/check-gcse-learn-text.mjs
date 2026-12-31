// Every unfinished GCSE Learn page (generic=1) shows written text, three take-home messages and no horizontal overflow.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { gcseLearnText } from '../public/assets/gcse-learn-text.js';
import { gcseLearnPhotos } from '../public/assets/gcse-learn-photos.js';
import { gcseLearnFigures } from '../public/assets/gcse-learn-figures.js';
import { gcseEquations } from '../public/assets/gcse-equations.js';

const photoRegistrySource = readFileSync(new URL('../public/assets/catchup-photos.js', import.meta.url), 'utf8');
const keys = Object.keys(gcseLearnText);
assert.ok(keys.length >= 129, 'expected text for all 129 generic lessons, got ' + keys.length);
for (const k of keys) {
  const t = gcseLearnText[k];
  assert.ok(t.idea && t.parts.length >= 2 && t.watch, k + ' needs idea, parts and watch');
  assert.equal(t.take.length, 3, k + ' needs three take-home messages');
  // Equation markers: each names a known equation, sits on its own line, and is in a lesson part, where the page can draw it.
  assert.ok(!/\[\[\w+:/.test([t.idea, t.watch, ...t.take].join('\n')), k + ' has an equation marker outside its parts');
  for (const [, text] of t.parts) for (const line of text.split('\n').filter(row => row.includes('[['))) {
    const marker = /^\[\[(equation|reminder|recall):(\w+)\]\]$/.exec(line);
    assert.ok(marker && Object.hasOwn(gcseEquations, marker[2]), k + ' has a wrong equation marker: ' + line);
  }
}
const {server,base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true,...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:320,height:700}});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // A lesson listed in gcse-learn-photos.js does not read gcse-learn-figures.js, so its drawings must be repeated there or they disappear.
  for (const k of Object.keys(gcseLearnFigures).filter(key => Object.hasOwn(gcseLearnPhotos, key))) {
    const shown = [].concat(gcseLearnPhotos[k]).map(entry => entry.build || entry.id || entry.animation);
    for (const entry of [].concat(gcseLearnFigures[k])) assert.ok(shown.includes(entry.build || entry.id || entry.animation), k + ' has a figure hidden by its photo entry');
  }
  for (const k of keys) {
    await page.goto(base + '/science-catch-up/lesson/?generic=1&topic=' + k + '&title=Test&code=4.1&year=10&from=gcse');
    await page.getByRole('heading', {name:'Key idea'}).waitFor();
    assert.ok(await page.getByRole('heading', {name:'Key idea'}).count() === 1, k + ' key idea');
    assert.equal(await page.getByText('unfinished draft').count(), 0, k + ' still draft');
    // The owner's rule: a division is a stacked fraction, never a division sign, in text and in drawings.
    await page.waitForFunction(() => !document.querySelector('main').textContent.includes('÷'), null, {timeout: 3000}).catch(() => {});
    assert.ok(!await page.evaluate(() => [...document.querySelectorAll('main *')].some(node => !/^(SCRIPT|STYLE)$/i.test(node.nodeName) && [...node.childNodes].some(child => child.nodeType === 3 && child.nodeValue.includes('÷')))), k + ' shows a division sign');
    assert.equal(await page.locator('.equation-card').count(), gcseLearnText[k].parts.reduce((sum, part) => sum + part[1].split('[[').length - 1, 0), k + ' equation cards');
    assert.ok(await page.locator('.context-vocabulary-term').count() >= 1, k + ' needs at least one glossary-linked key word');
    const wantsPhoto = Object.hasOwn(gcseLearnPhotos, k) && [].concat(gcseLearnPhotos[k]).some(entry => !entry.animation);
    const wantsFigure = Object.hasOwn(gcseLearnFigures, k);
    const figures = page.locator('figure.catchup-picture');
    const photoEntries = Object.hasOwn(gcseLearnPhotos, k) ? [].concat(gcseLearnPhotos[k]) : [];
    const animationEntries = photoEntries.filter(entry => entry.animation);
    const expectedFigures = wantsPhoto ? photoEntries.length - animationEntries.length : wantsFigure ? [].concat(gcseLearnFigures[k]).length : 0;
    for (const entry of animationEntries) assert.equal(await page.locator('lesson-animation[resource="' + entry.animation + '"]').count(), 1, k + ' animation ' + entry.animation);
    assert.equal(await figures.count(), expectedFigures, k + ' figure count');
    if (wantsFigure || photoEntries.some(entry => entry.build)) {
      const drawn = wantsPhoto ? photoEntries.filter(entry => entry.build).length : [].concat(gcseLearnFigures[k]).filter(entry => entry.build).length;
      const labels = await figures.locator('svg[role="img"], .catchup-drawing img').evaluateAll(list => list.map(s => (s.getAttribute('aria-label') || s.alt || '').length));
      assert.ok(labels.length >= drawn && labels.every(length => length > 30), k + ' drawn figure needs a text alternative');
    }
    // A lesson can have drawings only, so there is no picture file to credit or load.
    const photoFigures = figures.filter({has: page.locator('img')});
    if (wantsPhoto && (photoEntries.some(entry => !entry.animation && !entry.build) || await photoFigures.count())) {
      // The site owner's own photos (licence "own" in catchup-photos.js) carry no credit line.
      const ownPhoto = photoEntries.filter(entry => !entry.animation && !entry.build).every(entry => photoRegistrySource.includes('"' + entry.id + '": ["", "", "own"'));
      if (!ownPhoto) {
        const credit = await photoFigures.first().locator('figcaption small').innerText();
        assert.match(credit, /Public domain|CC BY|CC SA|Author's own photograph|Mr R Meade, with permission|Miss Gray, with permission/, k + ' needs a licence credit');
      }
      await photoFigures.first().scrollIntoViewIfNeeded(); await page.waitForFunction(() => document.querySelector('figure.catchup-picture img')?.complete, null, {timeout: 5000});
      assert.ok(await photoFigures.first().locator('img').evaluate(i => i.complete && i.naturalWidth > 0 && i.alt.length > 30), k + ' image loads with alt text');
    }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(over <= 0, k + ' overflows by ' + over);
  }
  assert.deepEqual(errors, []);
  console.log('GCSE Learn text checks passed for ' + keys.length + ' lessons');
} finally { await browser?.close(); server.close(); }
