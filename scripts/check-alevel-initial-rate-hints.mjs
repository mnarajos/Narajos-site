import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const c of [
    { index: 6 }, { index: 7 }, { index: 8 }, { index: 6, retry: true }, { index: 7, retry: true },
  ]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    await p.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      const state = `window.__biochemNumericState=()=>{const q=L.cur.q,q0=L.cur.q0;return {q:{t:q.t,q:q.q,a:q.a,unit:q.unit,hintPrompt:q.hintPrompt},q0:{t:q0.t,g:q0.g,alt:q0.alt}};};`;
      html = html.replace(marker, state + `window.__biochemNumericAudit=()=>{const c=DATA.a1.byId.enzfactors;startLesson('a1',c);let entry;if(${c.index}===8)entry=c.qs[8];else{const old=Math.random;try{Math.random=()=>${c.index === 6 ? 0 : 0.999};entry=qsFor(c).find(q=>q.alt==='fx2');}finally{Math.random=old;}if(entry!==c.qs[${c.index}])throw Error('Wrong actual alternative');if(entry._sib.length!==1)throw Error('Missing numeric sibling');}L.queue=${c.retry ? '[entry]' : '[entry,DATA.a1.byId.sugars.qs[0]]'};L.i=0;L.total=L.queue.length;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return window.__biochemNumericState();};` + marker);
      await route.fulfill({ response, body: html });
    });
    await p.addInitScript(() => window.name = 'kstest');
    await p.clock.install();
    await p.goto(`${base}/alevel/#lesson-a1-enzfactors`);
    let state = await p.evaluate(() => window.__biochemNumericAudit());
    if (c.retry) {
      const first = state.q.q;
      await p.locator('#numin').fill('1');
      await p.locator('#act').press('Enter');
      await p.getByRole('button', { name: 'Continue', exact: true }).press('Enter');
      if (/Quick reteach/.test(await p.locator('main').innerText())) await p.getByRole('button', { name: 'Continue', exact: true }).press('Enter');
      state = await p.evaluate(() => window.__biochemNumericState());
      assert.notEqual(state.q.q, first, 'Actual retry changes the calibration alternative');
      assert(state.q.q.includes(c.index === 6 ? '30 cm³' : 'tangent drawn at time 0'));
    }
    const { q, q0 } = state;
    let expected;
    if(c.index===8){assert.equal(q0.g,'arate');const m=q.q.match(/after (\d+) s/);assert(m);expected=1/Number(m[1]);}
    else expected=q.q.includes('30 cm³')?30/20:40/20;
    assert(Math.abs(q.a-expected)<1e-9,'Independent rate calculation');
    await p.locator('#numin').fill('11');
    const hints = [];
    for (let i = 0; i < 8 && await p.locator('#hint').isVisible(); i++) {
      await p.clock.fastForward(10001);
      // Availability is polled by the page. A deadline can elapse before its next poll.
      await p.waitForFunction(() => document.querySelector('#hint')?.disabled === false);
      await p.locator('#hint').press('Enter');
      hints.push(await p.locator('#hintbox').innerText());
      assert.equal(await p.locator('#numin').inputValue(), '11');
    }
    if(c.index===8)assert(hints.some(h=>/Mean\s+rate\s*=/.test(h)), 'mean rate stays together on its equation line');
    if(c.index!==8){assert(hints[0].includes(q.hintPrompt), JSON.stringify({width, ...c, expectedHint:q.hintPrompt, hints}));assert(hints.some(h=>/gradient of the tangent[.\s]+Initial\s+rate\s*=\s*change in volume\s+change in time/.test(h)));assert(!/Which equation|___/.test(hints.join(' ')));}
    const hintHTML = await p.locator('#hintbox').innerHTML();
    await p.locator('.q-reteach').press('Enter');
    await p.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await p.locator('#numin').waitFor();
    await p.waitForFunction(() => document.querySelector('#numin')?.value === '11');
    assert.equal(await p.locator('#hintbox').innerHTML(), hintHTML);
    await p.locator('#numin').fill(String(Math.round(expected * 1e9) / 1e9));
    await p.locator('#act').press('Enter');
    assert(await p.locator('#fb.good').isVisible());
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({width,...c,q,q0,expected,hints,retainedAndCompleted:true}));
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
