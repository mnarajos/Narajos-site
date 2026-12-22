import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

const cases = [
  { bank: 'euk', index: 2, kind: 'sort' },
  { bank: 'active', index: 1, kind: 'sort' },
  { bank: 'micro', index: 3, kind: 'sort' },
  { bank: 'micro', index: 15, kind: 'tick' },
].filter(c => !process.env.HINT_GRID_KIND || c.kind === process.env.HINT_GRID_KIND);
const { server, base } = await servePublic();
const launchOptions = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {};
const browser = await chromium.launch(launchOptions);
try {
  for (const width of [320, 1280]) for (const { bank, index, kind } of cases) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__gridAudit=()=>{const c=DATA.a2.byId[${JSON.stringify(bank)}];startLesson('a2',c);L.queue=[c.qs[${index}],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => window.name = 'kstest');
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-${bank}`);
    const question = await page.evaluate(() => window.__gridAudit());
    assert.equal(question.t, kind);
    const draftInput = page.locator(`input[name="${kind === 'sort' ? 's' : 't'}1"][value="0"]`);
    await draftInput.focus();
    await page.keyboard.press('Space');
    assert(await draftInput.isChecked());
    const hints = [];
    for (let i = 0; i < 8 && await page.locator('#hint').isVisible(); i++) {
      await page.clock.fastForward(10001);
      await page.locator('#hint').press('Enter');
      hints.push(await page.locator('#hintbox').innerText());
      assert(!/One of them:|One row:/.test(hints.at(-1)), 'Hint must not supply an assessed placement or complete tick row');
      assert(await draftInput.isChecked(), 'Hint preserves partial response');
    }
    assert(hints.length > 0, 'Reasoning support remains available');
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', { name: 'Return to your question', exact: true }).press('Enter');
    await draftInput.waitFor();
    await page.waitForFunction(({ kind }) => document.querySelector(`input[name="${kind === 'sort' ? 's' : 't'}1"][value="0"]`)?.checked, { kind });
    if (kind === 'sort') {
      for (const [i, item] of question.items.entries()) {
        await page.locator(`input[name="s${i}"][value="${item[1]}"]`).focus();
        await page.keyboard.press('Space');
      }
    } else {
      for (const [i, row] of question.rows.entries()) for (let j = 0; j < question.cols.length; j++) {
        const box = page.locator(`input[name="t${i}"][value="${j}"]`);
        if (await box.isChecked() !== row[1].includes(j)) {
          await box.focus();
          await page.keyboard.press('Space');
        }
      }
    }
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, bank, index, hints, retained: true, correct: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
