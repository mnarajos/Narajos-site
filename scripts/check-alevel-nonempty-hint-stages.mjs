import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [
  { id: 'binary', topic: 'p3w', bank: 'eacc', index: 0, elimination: [false] },
  { id: 'three-options', topic: 'p3w', bank: 'ewhy', index: 0, elimination: [false] },
  { id: 'complete-set', topic: 'a2', bank: 'phago', index: 3, elimination: [false] },
  { id: 'two-three-options', topic: 'a2', bank: 'humoral', pattern: 'Which explanation describes how immune memory', elimination: [false, false] },
  { id: 'single-sentence', topic: 'a1', bank: 'proteins', index: 11, sentence: false },
  { id: 'four-options', topic: 'a2', bank: 'euk', pattern: 'fung', elimination: [true] },
  { id: 'eligible-multi', topic: 'a1', bank: 'proteins', index: 5, elimination: [true] },
  { id: 'two-stage', topic: 'a2', bank: 'hiv', pattern: 'Why are antibiotics', elimination: [false, true] },
  { id: 'multiple-sentences', topic: 'a2', bank: 'diffusion', index: 11, sentence: true },
].filter(c => !process.env.HINT_CASE || c.id === process.env.HINT_CASE);
const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const c of cases) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__nonemptyHintAudit=()=>{const c=DATA[${JSON.stringify(c.topic)}].byId[${JSON.stringify(c.bank)}];startLesson(${JSON.stringify(c.topic)},c);const q=${c.index === undefined ? `c.qs.find(q=>new RegExp(${JSON.stringify(c.pattern)},'i').test(q.q))` : `c.qs[${c.index}]`};if(!q)throw Error('Missing actual question');L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => window.name = 'kstest');
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-${c.topic}-${c.bank}`);
    const q = await page.evaluate(() => window.__nonemptyHintAudit());
    for (let step = 0; step < (q.t === 'two' ? 2 : 1); step++) {
      const name = step ? 'b' : 'a';
      if (q.t === 'pick') await page.locator('.tok').first().press('Enter');
      else await page.locator(`input[name="${name}"][value="${q.t === 'multi' ? 0 : 1}"]`).press('Space');
      const draft = () => q.t === 'pick' ? page.locator('.tok.sel').getAttribute('data-w')
        : page.locator(`input[name="${name}"]:checked`).evaluateAll(es => JSON.stringify(es.map(e => e.value)));
      const original = await draft();
      const hints = [];
      for (let i = 0; i < 8 && await page.locator('#hint').isVisible(); i++) {
        await page.clock.fastForward(10001);
        await page.locator('#hint').press('Enter');
        await page.waitForFunction(() => (document.querySelector('#hintbox')?.innerText || '').trim().split(/\s+/).length > 1, null, {timeout: 10000});
        const hint = await page.locator('#hintbox').innerText();
        console.log(JSON.stringify({ width, id: c.id, step, hint }));
        assert(hint.trim(), 'Hint contains support');
        if (hints.length) assert.notEqual(hint, hints.at(-1), 'Every offered Hint action adds support instead of repeating the existing prompt');
        hints.push(hint);
        assert.equal(await draft(), original);
      }
      assert(hints.length > 0);
      const disabled = q.t === 'pick' ? [] : await page.locator(`input[name="${name}"]:disabled`).evaluateAll(es => es.map(e => Number(e.value)));
      if (c.elimination) {
        assert.equal(disabled.length, c.elimination[step] ? 1 : 0);
        const correct = step ? q.a2 : q.a;
        assert(disabled.every(i => Array.isArray(correct) ? !correct.includes(i) : i !== correct), 'Correct options remain available');
      }
      if (c.sentence !== undefined) assert.equal(/The wrong word is in the (first|second|third|fourth|fifth|sixth) sentence\./.test(hints.join(' ')), c.sentence);
      // Paper 3's legacy Reteach route has no Return link; tracked separately.
      if (c.topic !== 'p3w') {
        const hintHTML = await page.locator('#hintbox').innerHTML();
        await page.locator('.q-reteach').press('Enter');
        await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
        await page.locator('#qf').waitFor();
        await page.waitForFunction(({ name, original, pick }) => pick
          ? document.querySelector('.tok.sel')?.dataset.w === original
          : JSON.stringify([...document.querySelectorAll(`input[name="${name}"]:checked`)].map(e => e.value)) === original, { name, original, pick: q.t === 'pick' });
        assert.equal(await page.locator('#hintbox').innerHTML(), hintHTML);
      }
      if (q.t === 'pick') await page.locator(`.tok[data-w="${q.asks[0][1].toLowerCase()}"]`).first().press('Enter');
      else if (q.t === 'multi') {
        for (const input of await page.locator('input[name="a"]:checked').all()) await input.uncheck();
        for (const answer of q.a) await page.locator(`input[name="a"][value="${answer}"]`).press('Space');
      } else await page.locator(`input[name="${name}"][value="${step ? q.a2 : q.a}"]`).press('Space');
      await page.locator('#act').press('Enter');
    }
    await page.locator('#fb.good').waitFor({state:'visible',timeout:10000});
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, id: c.id, retainedAndCompleted: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
