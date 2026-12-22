import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForHint } from './alevel-test-waits.mjs';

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
      html = html.replace(marker, state + `window.__biochemNumericAudit=()=>{const c=DATA.a1.byId.tests;startLesson('a1',c);let entry;if(${c.index}===8)entry=c.qs[8];else{const old=Math.random;try{Math.random=()=>${c.index === 6 ? 0 : 0.999};entry=qsFor(c).find(q=>q.alt==='fx1');}finally{Math.random=old;}if(entry!==c.qs[${c.index}])throw Error('Wrong actual alternative');if(entry._sib.length!==1)throw Error('Missing numeric sibling');}L.queue=${c.retry ? '[entry]' : '[entry,DATA.a1.byId.sugars.qs[0]]'};L.i=0;L.total=L.queue.length;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return window.__biochemNumericState();};` + marker);
      await route.fulfill({ response, body: html });
    });
    await p.addInitScript(() => window.name = 'kstest');
    await p.clock.install();
    await p.goto(`${base}/alevel/#lesson-a1-tests`);
    let state = await p.evaluate(() => window.__biochemNumericAudit());
    if (c.retry) {
      const first = state.q.q;
      await p.locator('#numin').fill('1');
      await p.locator('#act').press('Enter');
      await p.getByRole('button', { name: 'Continue', exact: true }).press('Enter');
      if (/Quick reteach/.test(await p.locator('main').innerText())) await p.getByRole('button', { name: 'Continue', exact: true }).press('Enter');
      state = await p.evaluate(() => window.__biochemNumericState());
      assert.notEqual(state.q.q, first, 'Actual retry changes the calibration alternative');
      assert(state.q.q.includes(c.index === 6 ? '0.37' : '0.55'));
    }
    const { q, q0 } = state;
    let expected;
    if (c.index === 8) {
      assert.equal(q0.t, 'gen');
      assert.equal(q0.g, 'dil');
      const m = q.q.match(/starting from a ([\d.]+).*after (\d+) dilution/);
      assert(m, 'Actual bank entry selects the serial-dilution application');
      expected = Number(m[1]) / 10 ** Number(m[2]);
    } else {
      const m = q.q.match(/absorbance of (0\.\d+)/);
      assert(m);
      expected = (0.85 - Number(m[1])) / 0.06;
    }
    assert(Math.abs(q.a - expected) < 1e-9, 'Independent arithmetic matches the key');
    let graphMinFontPx = null;
    if(c.index!==8){
      const data=p.locator('details').filter({hasText:'Show data table'}).first();
      await data.locator('summary').press('Enter');
      assert(await data.evaluate(e=>e.open));
      assert.equal(await data.locator('tbody tr').count(),6);
      const rows=await data.locator('tbody tr').allTextContents();
      assert(rows.some(t=>t.includes('0.37')));
      graphMinFontPx=await p.locator('svg[aria-label^="Simulated calibration curve"] text').evaluateAll(es=>Math.min(...es.map(e=>parseFloat(getComputedStyle(e).fontSize)*Math.hypot(e.getScreenCTM().a,e.getScreenCTM().b))));
    }
    await p.locator('#numin').fill('11');
    const hints = [];
    for (let i = 0; i < 8 && await p.locator('#hint').isVisible(); i++) {
      await p.clock.fastForward(10001);
      await pressHint(p);
      await waitForHint(p);
      hints.push(await p.locator('#hintbox').innerText());
      assert.equal(await p.locator('#numin').inputValue(), '11');
    }
    if (c.index === 8) assert(hints.some(h => h.includes('Each tenfold') || h.includes('divide by 10 each step')));
    if(c.index!==8){assert(hints[0].includes(q.hintPrompt));assert(!/Which equation|\b(?:0\.55|0\.37|5|8)\b/.test(hints.join(' ')), 'Axis method without assessed reading');}
    if(c.index!==8)assert(Number.isFinite(graphMinFontPx)&&graphMinFontPx>0, 'Measured visible calibration text');
    const hintHTML = await p.locator('#hintbox').innerHTML();
    if (c.index !== 8) await p.screenshot({ path: `/tmp/biochem-calibration-${c.index}-${width}-${!!c.retry}.png`, fullPage: true });
    await p.locator('.q-reteach').press('Enter');
    await p.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await p.locator('#numin').waitFor();
    await p.waitForFunction(() => document.querySelector('#numin')?.value === '11');
    assert.equal(await p.locator('#hintbox').innerHTML(), hintHTML);
    if(c.index!==8)assert(await p.locator('details').filter({hasText:'Show data table'}).first().evaluate(e=>e.open), 'Data-table alternative remains open after teaching');
    await p.locator('#numin').fill(String(Math.round(expected * 1e9) / 1e9));
    await p.locator('#act').press('Enter');
    assert(await p.locator('#fb.good').isVisible());
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, ...c, question: q.q, q0, expected, hints, graphMinFontPx, retainedAndCompleted: true }));
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
