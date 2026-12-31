import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const { server, base } = await servePublic({ supportWait: true });
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const marker = 'if(window.name==="kstest")window.__k=';
      let html = await response.text();
      assert(html.includes(marker));
      html = html.replace(marker, `window.__osmosisWarmup=()=>{const c=DATA.a2.byId.osmchain;const q=c.qs.find(q=>q.q==='Which substance moves into or out of cells by osmosis?');if(!q)throw Error('Missing actual question');startLesson('a2',c);L.queue=[q,DATA.a2.byId.euk.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => window.name = 'kstest');
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-osmchain`);
    const q = await page.evaluate(() => window.__osmosisWarmup());
    assert.equal(q.opts[q.a], 'Water');
    // Keep an incorrect response while requesting support. Hint must neither
    // select the answer nor rule it out, including the later elimination stage.
    await page.locator('input[name="a"][value="1"]').press('Space');
    const hints = [];
    for (let i = 0; i < 8 && await page.locator('#hint').isVisible(); i++) {
      await page.clock.fastForward(10001);
      await pressHint(page);
      await waitForHint(page);
      hints.push(await page.locator('#hintbox').innerText());
      assert(hints.at(-1).includes(q.hintPrompt));
      assert(!/\bwater\b|___|Clue:|Memory cue:|Cover the options/i.test(hints.at(-1)));
      assert.equal(await page.locator('input[name="a"]:checked').inputValue(), '1');
      assert(await page.locator(`input[name="a"][value="${q.a}"]`).isEnabled());
      assert(await page.locator('#idk').isHidden(), 'MCQ answer requires wrong attempts as well as Hint');
    }
    assert.equal(hints.length, 2);
    assert.match(hints[1], /One wrong answer has been ruled out/);
    assert.equal(await page.locator('input[name="a"]:disabled').count(), 1);
    const hintHTML = await page.locator('#hintbox').innerHTML();
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await page.locator('#qf').waitFor();
    await page.waitForFunction(() => document.querySelector('input[name="a"]:checked')?.value === '1');
    assert.equal(await page.locator('#hintbox').innerHTML(), hintHTML);
    await page.locator(`input[name="a"][value="${q.a}"]`).press('Space');
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    if (width === 320) await page.screenshot({ path: '/tmp/osmosis-warmup-hint-320.png', fullPage: true });
    console.log(JSON.stringify({ width, stages: hints.length, retainedThroughTeaching: true, completed: true, hints }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
