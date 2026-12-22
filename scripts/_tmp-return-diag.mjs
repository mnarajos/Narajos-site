import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

const { server, base } = await servePublic();
const options = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {};
const browser = await chromium.launch(options);
try {
  for (const width of [320, 1280]) for (const viaRecap of [false, true]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__hwLog=[];var __hw0=hintWait;hintWait=function(r){var d0=L&&L.cur&&L.cur.hwDeadline;var out=__hw0(r);window.__hwLog.push({at:Date.now(),resume:!!r,before:d0,after:L&&L.cur&&L.cur.hwDeadline,phase:L&&L.phase});return out;};window.__diagL=()=>({now:Date.now(),phase:L&&L.phase,deadline:L&&L.cur&&L.cur.hwDeadline,hwI:L&&L.cur&&L.cur.hwI,log:window.__hwLog.slice(-5)});window.__mixedMemoryAudit=()=>{const c=DATA.a2.byId.humoral;startLesson('a2',c);L.queue=[c.qs.filter(q=>/immune memory/.test(q.q))[0],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => window.name = 'kstest');
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-humoral`);
    const question = await page.evaluate(() => window.__mixedMemoryAudit());
    assert.equal(question.teaching, '#immunity-humoral?route=learn&task=learn-memory');
    for (const step of [0, 1]) {
      const name = step ? 'b' : 'a';
      await page.locator(`input[name="${name}"][value="1"]`).press('Space');
      for (let i = 0; i < 8 && await page.locator('#hint').isVisible(); i++) {
        await page.clock.fastForward(10001);
        await page.locator('#hint').press('Enter');
      }
      const snapshot = await page.evaluate(name => ({
        checked: [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(e => e.value),
        disabled: [...document.querySelectorAll(`input[name="${name}"]:disabled`)].map(e => e.value),
        hint: document.querySelector('#hintbox').innerHTML,
      }), name);
      await page.locator('.q-reteach').press('Enter');
      await page.locator('#immunity-pilot #osm-task-heading').waitFor();
      const returnLink = page.getByRole('link', { name: 'Return to your question', exact: true });
      assert(await returnLink.isVisible(), 'Targeted memory teaching must return to the mixed question');
      const teaching = await page.locator('#immunity-pilot').innerText();
      assert.match(teaching, /Memory B cells specific to an antigen[\s\S]*plasma cells/);
      assert.match(teaching, /same antigen/);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
      if (width === 320 && !viaRecap && step === 0) await page.screenshot({ path: '/tmp/mixed-memory-teaching-320.png', fullPage: true });
      if (viaRecap) {
        await page.getByRole('link', { name: 'Review B lymphocytes and antibodies key ideas', exact: true }).press('Enter');
        await page.locator('#immunity-pilot').waitFor({ state: 'detached' });
        await returnLink.waitFor();
      }
      await returnLink.press('Enter');
      await page.locator('#qf').waitFor();
      await page.waitForFunction(({ name, snapshot }) =>
        JSON.stringify([...document.querySelectorAll(`input[name="${name}"]:checked`)].map(e => e.value)) === JSON.stringify(snapshot.checked), { name, snapshot });
      const restored = await page.evaluate(name => ({
        checked: [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(e => e.value),
        disabled: [...document.querySelectorAll(`input[name="${name}"]:disabled`)].map(e => e.value),
        hint: document.querySelector('#hintbox').innerHTML,
      }), name);
      assert.deepEqual(restored, snapshot);
      await page.locator(`input[name="${name}"][value="${step ? question.a2 : question.a}"]`).press('Space');
      await page.locator('#act').press('Enter');
      console.log(JSON.stringify({ width, step, viaRecap, responseAndHintsRetained: true }));
    }
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    if (!viaRecap && await page.locator('.q-reteach').isVisible()) {
      const feedback = await page.locator('#fb').innerText();
      await page.locator('.q-reteach').press('Enter');
      await page.locator('#immunity-pilot #osm-task-heading').waitFor();
      await page.getByRole('link', { name: 'Return to your question', exact: true }).press('Enter');
      await waitForGood(page,30000);
      assert.equal(await page.locator('#fb').innerText(), feedback);
      console.log(JSON.stringify({ width, checkedFeedbackRetained: true }));
    }
    if (!viaRecap) {
      await page.evaluate(() => window.__mixedMemoryAudit());
      const st = []; const mark = async label => st.push([label, await page.evaluate(() => window.__diagL())]);
      await mark('afterAudit');
      await page.locator('input[name="a"][value="1"]').press('Space');
      assert(await page.locator('#hint').isDisabled());
      await page.locator('.q-reteach').press('Enter');
      await page.locator('#immunity-pilot #osm-task-heading').waitFor();
      await mark('onTeaching');
      await page.clock.fastForward(5000);
      await mark('afterFF');
      await page.getByRole('link', { name: 'Return to your question', exact: true }).press('Enter');
      await page.locator('#qf').waitFor();
      await mark('returned');
      assert(await page.locator('input[name="a"][value="1"]').isChecked());
      assert(await page.locator('#hint').isDisabled());
      assert(!await page.locator('#hintbox').isVisible());
      await page.clock.runFor(5151); // Run each availability poll across the original deadline.
      {
        const probe = () => page.evaluate(() => { const h = document.querySelector('#hint'); return { now: Date.now(), disabled: h?.disabled, cls: h?.className, deadline: (typeof L !== 'undefined' && L && L.cur) ? L.cur.hwDeadline : null, phase: (typeof L !== 'undefined' && L) ? L.phase : null, interval: (typeof L !== 'undefined' && L && L.cur) ? L.cur.hwI : null, inDom: !!h && document.body.contains(h) }; });
        await mark('afterRunFor');
        const first = await probe();
        if (first.disabled) {
          await new Promise(r => setTimeout(r, 400)); const later = await probe();
          await page.clock.runFor(300); const afterRun = await probe();
          console.log('DIAG ' + JSON.stringify({ width, first, later, afterRun }));
          console.log('DIAGST ' + JSON.stringify(st));
        }
        assert(!first.disabled, 'Teaching return preserves the original silent-wait deadline');
      }
      console.log(JSON.stringify({ width, immediateTeaching: true, waitDeadlineRetained: true }));
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
