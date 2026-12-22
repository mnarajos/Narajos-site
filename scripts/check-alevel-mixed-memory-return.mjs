import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

const { server, base } = await servePublic();
const options = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {};
const browser = await chromium.launch(options);
// The Hint wait is off for the pages that check retained answers and hints. Playwright 1.56.1 can lose a
// fake-clock jump while one of its real-time ticks is in flight (measured on CI, 22 December 2026:
// the page's Date.now() fell back by the 5 s just added), so this script uses no fake clock at all.
// The wait itself is checked further down in real time, with the 10 s wait on.
async function openLesson(width, { hintWait }) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.route('**/alevel/', async route => {
    const response = await route.fetch();
    let html = await response.text();
    const marker = 'if(window.name==="kstest")window.__k=';
    assert(html.includes(marker));
    html = html.replace(marker, `window.__mixedMemoryAudit=()=>{const c=DATA.a2.byId.humoral;startLesson('a2',c);L.queue=[c.qs.filter(q=>/immune memory/.test(q.q))[0],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q;};` + marker);
    await route.fulfill({ response, body: html });
  });
  await page.addInitScript(() => window.name = 'kstest');
  if (!hintWait) await page.addInitScript(() => window.__hintWaitOff = true);
  await page.goto(`${base}/alevel/#lesson-a2-humoral`);
  return page;
}

try {
  for (const width of [320, 1280]) for (const viaRecap of [false, true]) {
    const page = await openLesson(width, { hintWait: false });
    const question = await page.evaluate(() => window.__mixedMemoryAudit());
    assert.equal(question.teaching, '#immunity-humoral?route=learn&task=learn-memory');
    for (const step of [0, 1]) {
      const name = step ? 'b' : 'a';
      await page.locator(`input[name="${name}"][value="1"]`).press('Space');
      for (let i = 0; i < 8 && await page.locator('#hint').isVisible(); i++) {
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
      // Real time, 10 s wait on: a visit to teaching must not restart the Hint wait.
      const live = await openLesson(width, { hintWait: true });
      const shownAt = await live.evaluate(() => { window.__mixedMemoryAudit(); return performance.now(); });
      await live.locator('input[name="a"][value="1"]').press('Space');
      assert(await live.locator('#hint').isDisabled());
      await live.locator('.q-reteach').press('Enter');
      await live.locator('#immunity-pilot #osm-task-heading').waitFor();
      await live.waitForTimeout(6000);
      // Times are taken inside the page, so a slow test runner cannot blur them.
      await live.evaluate(() => {
        const seen = window.__hintReturn = {};
        new MutationObserver(() => {
          const hint = document.querySelector('#hint');
          if (!hint) return;
          if (seen.back === undefined) seen.back = performance.now();
          if (!hint.disabled && seen.enabled === undefined) seen.enabled = performance.now();
        }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled'] });
      });
      await live.getByRole('link', { name: 'Return to your question', exact: true }).press('Enter');
      await live.locator('#qf').waitFor();
      assert(await live.locator('input[name="a"][value="1"]').isChecked());
      assert(!await live.locator('#hintbox').isVisible());
      await live.waitForFunction(() => window.__hintReturn.enabled !== undefined, null, { timeout: 15000 });
      const { back, enabled } = await live.evaluate(() => window.__hintReturn);
      const expected = Math.max(0, 10000 - (back - shownAt));   // what is left of the original 10 s
      const waited = enabled - back;
      assert(back - shownAt >= 5000, `The teaching visit should use at least 5 s of the wait, but used ${Math.round(back - shownAt)} ms`);
      assert(waited <= expected + 1500,
        `Teaching return preserves the original silent-wait deadline: Hint came ${Math.round(waited)} ms after the return, expected about ${Math.round(expected)} ms`);
      assert(waited >= expected - 500,
        `Hint must not arrive before the original 10 s: it came ${Math.round(waited)} ms after the return, expected about ${Math.round(expected)} ms`);
      console.log(JSON.stringify({ width, immediateTeaching: true, waitDeadlineRetained: true, waitedMs: Math.round(waited), expectedMs: Math.round(expected) }));
      await live.close();
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
