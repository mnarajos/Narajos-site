import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

const cases = [0,4,5,9,10,11,12,13].map(index=>({id:'biochem-choice-'+index,topic:'a1',bank:'tests',index}));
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
    for (let step = 0; step < (q.t === 'two' ? 2 : q.t==='pick' ? q.asks.length : 1); step++) {
      const name = step ? 'b' : 'a';
      if (q.t === 'pick') await page.locator('.tok').first().press('Enter');
      else await page.locator(`input[name="${name}"][value="${q.t === 'multi' ? 0 : 1}"]`).press('Space');
      const draft = () => q.t === 'pick' ? page.locator('.tok.sel').getAttribute('data-w')
        : page.locator(`input[name="${name}"]:checked`).evaluateAll(es => JSON.stringify(es.map(e => e.value)));
      const original = await draft();
      const hints = [];
      const hintButton = page.locator('#hint');
      for (let i = 0; i < 8 && await hintButton.isVisible(); i++) {
        // Run each unlock interval through the deadline instead of skipping ticks.
        await page.clock.runFor(10150);
        assert(await hintButton.isEnabled(), 'The Hint timer unlocks the control');
        await hintButton.press('Enter');
        const hintBox = page.locator('#hintbox');
        await hintBox.waitFor();
        const hint = await hintBox.innerText();
        console.log(JSON.stringify({ width, id: c.id, step, hint }));
        assert(hint.trim(), 'Hint contains support');
        assert(hint.includes(q.hintPrompt));
        assert(!/___|Memory cue:|Cover the options|Which reason explains/.test(hint));
        if(c.index===0)assert(!/iodine/i.test(hint));
        if(c.index===4)assert(!/hydroly|glycosidic|reducing monosaccharides/.test(hint));
        if(c.index===9)assert(!/emulsion|biuret|blue-black/i.test(hint));
        if(c.index===10)assert(hints.length===0||hint.includes(q.hint), 'Preserved inference clue retained after its first stage');
        // Empty legacy later actions are owned by #802.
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
      if (q.t === 'pick') await page.locator(`.tok[data-w="${q.asks[step][1].toLowerCase()}"]`).first().press('Enter');
      else if (q.t === 'multi') {
        for (const input of await page.locator('input[name="a"]:checked').all()) await input.uncheck();
        for (const answer of q.a) await page.locator(`input[name="a"][value="${answer}"]`).press('Space');
      } else {
        const correct = page.locator(`input[name="${name}"][value="${step ? q.a2 : q.a}"]`);
        await correct.press('Space');
        assert(await correct.isChecked(), `Part ${step + 1} has the selected answer before Check`);
      }
      await page.locator('#act').press('Enter');
      if (q.t === 'two' && !step) await page.locator('#p2').waitFor();
    }
    await waitForGood(page,30000);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, id: c.id, retainedAndCompleted: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
