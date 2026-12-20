/* GCSE key-idea hints: every blanked word stays whole and neighbouring blanks cannot run together. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const site = await servePublic();
const browser = await chromium.launch();
try {
  const page = await (await browser.newContext({viewport: {width: 320, height: 800}})).newPage();
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.route(/^https:\/\/fonts\./, r => r.abort());
  await page.goto(site.base + '/gcse/#topic-b1');
  await page.waitForFunction(() => window.__k);
  const hints = await page.evaluate(() => window.__k.ev(`(function(){
    var out=[],keep=L;
    Object.keys(DATA).forEach(function(t){var T=DATA[t];if(!T||!T.byId)return;Object.keys(T.byId).forEach(function(id){
      var cc=T.byId[id];if(!cc||!cc.key)return;
      (cc.qs||[]).forEach(function(q){
        L={c:cc,slop:null,cur:{},i:0};
        try{var h=keyGapHint(q);if(h&&h.t)out.push(h.t);}catch(e){}
      });});});
    L=keep;return out;})()`));
  assert(hints.length > 1500, 'real key-idea hints were generated: ' + hints.length);
  let adjacent = 0, longest = {len: 0, text: ''};
  for (const raw of hints) {
    const t = raw.replace(/(?<=[A-Za-z0-9])_(?=[A-Za-z0-9{])/g, ''); // real subscripts such as A_r are not blanks
    assert(!/_[A-Za-z0-9_]/.test(t), 'letters inside a blank are joined by no-break spaces: ' + JSON.stringify(t));
    assert(!/_ +[A-Za-z0-9_]/.test(t), 'a blank is never followed straight by a word with no padding: ' + JSON.stringify(t));
    assert(!/[A-Za-z0-9,.;:)] _/.test(t), 'a blank is never preceded straight by a word with no padding: ' + JSON.stringify(t));
    assert(!/_[ \t\r\n]+_/.test(t), 'two blanks never touch: ' + JSON.stringify(t));
    if (/_\u2003 \u2003[A-Za-z_?]/.test(t)) adjacent++;
    for (const w of t.match(/\u2003[^\u2003 ]+\u2003/g) || []) if (w.length > longest.len) longest = {len: w.length, text: t};
  }
  assert(adjacent > 100, 'neighbouring blanked words are separated by padding on both sides: ' + adjacent);
  // The hint with the longest blanked word fits a 320 px screen with no sideways scroll.
  await page.goto(site.base + '/gcse/#lesson-b1-cells');
  await page.reload();
  await page.waitForFunction(() => window.__k && window.__k.L && window.__k.L() && window.__k.L().queue);
  await page.evaluate(() => { window.__k.jump(0); });
  await page.locator('#qf').waitFor();
  const fit = await page.evaluate(text => {
    const box = document.createElement('div');
    box.id = 'hintbox'; box.className = 'helpbox';
    box.textContent = text.replace('¶', ' ');
    (document.querySelector('#qf') || document.body).appendChild(box);
    return {inner: box.scrollWidth <= box.clientWidth + 1, page: document.documentElement.scrollWidth <= innerWidth};
  }, longest.text);
  assert(fit.inner && fit.page, 'longest blank fits at 320 px');
  console.log('hint spacing ok:', hints.length, 'hints,', adjacent, 'with neighbouring blanks');
} finally { await browser.close(); site.server.close(); }
