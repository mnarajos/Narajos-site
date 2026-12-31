import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const cases = [0,2,3,7,9,11].map(index=>({id:'sugar-choice-'+index,topic:'a1',bank:'sugars',index}));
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
    // Hint wording is under test here, not the 10 s wait: switch the wait off (see hintWait in the app).
    await page.addInitScript(() => window.__hintWaitOff = true);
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
        await pressHint(page);
        await waitForHint(page);
        const hint = await page.locator('#hintbox').innerText();
        console.log(JSON.stringify({ width, id: c.id, step, hint }));
        assert(hint.trim(), 'Hint contains support');
        assert(hint.includes(q.hintPrompt));
        assert(!/___|Memory cue:|Cover the options|Which reason explains/.test(hint));
        if(c.index===0)assert(!/glucose/i.test(hint));
        if(c.index===2)assert(!/glycosidic/i.test(hint));
        if(c.index===3)assert(!/Molecule [XY]|above|below|OH/i.test(hint), 'Diagram hint withholds identity and assessed orientation');
        if(c.index===7)assert(!/C.?12|H.?22|O.?11/.test(hint), 'Calculated formula concealed');
        if(c.index===9)assert(!/isomers/i.test(hint));
        if(c.index===11)assert(!/\b(?:blue|brick|red|hydroly\w*)\b/i.test(hint), 'Observation and reason not stated');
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
        if(c.index===3)await page.screenshot({path:`/tmp/sugar-diagram-${width}-${step}.png`,fullPage:true});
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
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, id: c.id, retainedAndCompleted: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
