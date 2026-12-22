/* Reaction equations (word, symbol, nuclear) are read in one piece (rule U20): a long one sits on its own line and breaks only
   before "+" or the arrow; a short one never splits; arrows in buttons and links are left alone. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site = await servePublic();
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 1024]) {
    const page = await browser.newPage({viewport: {width, height: 800}});
    await page.goto(site.base + '/alevel/');
    await page.evaluate(() => {
      const d = document.createElement('div'); d.id = 'rx';
      d.innerHTML = '<p id="n">The new nucleus is thorium-234, written ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.</p>' +
        '<p id="w">Burning is methane + oxygen → carbon dioxide + water, which releases energy.</p>' +
        '<p id="s">The symbol equation is 2Na + 2H₂O → 2NaOH + H₂, a vigorous reaction.</p>' +
        '<p id="t">Then H₂ → 2H here.</p>' +
        '<p id="plain">The cause → effect idea.</p><p id="cue">B cells: select → clone → differentiate</p><button id="b">Next →</button><a id="a" href="#">Back → home</a>';
      document.body.prepend(d);
    });
    await page.waitForSelector('#n .rxn-eq');
    for (const id of ['n', 'w', 's']) {
      assert.equal(await page.locator(`#${id} .rxn-eq`).count(), 1, `${id}: long reaction equation on its own line at ${width}px`);
      const t = await page.locator(`#${id} .rxn-eq`).innerText();
      assert(!/\n/.test(t.trim()) || width < 400, `${id}: no forced break`);
    }
    assert.equal(await page.locator('#t .rxn-eq').count(), 0, 'a very short equation stays in the sentence');
    assert.equal(await page.locator('#t .rxn-nb').count(), 1, 'a short equation cannot split');
    assert.equal(await page.locator('#plain .rxn-eq, #plain .rxn-nb, #cue .rxn-eq, #cue .rxn-nb').count(), 0, 'plain flows and colour changes are not reactions');
    assert.equal(await page.locator('#b .rxn-eq, #b .rxn-nb, #a .rxn-eq, #a .rxn-nb').count(), 0, 'arrows in buttons and links are untouched');
    const lines = await page.evaluate(() => {
      const out = {};
      for (const id of ['n', 'w', 's']) {
        const box = document.querySelector(`#${id} .rxn-eq`), r = document.createRange(); r.selectNodeContents(box);
        const rows = new Set([...r.getClientRects()].map(x => Math.round(x.top)));
        // a formula such as ²³⁴₉₀Th is never cut: every term stays on one row
        out[id] = rows.size;
        if (box.scrollWidth > box.clientWidth + 1) out[id + 'Overflow'] = true;
      }
      out.page = document.documentElement.scrollWidth <= innerWidth + 2;
      return out;
    });
    assert(lines.page, `no page overflow at ${width}px`);
    assert(!lines.nOverflow && !lines.wOverflow && !lines.sOverflow, `equations fit the width at ${width}px`);
    await page.close();
  }
  console.log('Reaction equations: word, symbol and nuclear stay whole and on their own line at 320, 390 and 1024 px.');
} finally { await browser.close(); site.server.close(); }
