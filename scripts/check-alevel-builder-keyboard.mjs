import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [
  { topic: 'a2', bank: 'humoral', kind: 'pairs' },
  { topic: 'a1', bank: 'sugars', kind: 'pairs' },
  { topic: 'a1', bank: 'sugars', kind: 'build', pattern: 'formation of maltose' },
  { topic: 'a1', bank: 'sugars', kind: 'build', pattern: 'hydrolysis of lactose' },
].filter(c => !process.env.BUILDER_KIND || c.kind === process.env.BUILDER_KIND);
const keys = ['Enter', 'Space'].filter(k => !process.env.BUILDER_KEY || k === process.env.BUILDER_KEY);
const { server, base } = await servePublic({ supportWait: true });
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const c of cases) for (const key of keys) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    await p.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__builderKeyboardAudit=()=>{const c=DATA[${JSON.stringify(c.topic)}].byId[${JSON.stringify(c.bank)}];startLesson(${JSON.stringify(c.topic)},c);const q=c.qs.find(q=>q.t===${JSON.stringify(c.kind)}&&(!${JSON.stringify(c.pattern || '')}||q.q.includes(${JSON.stringify(c.pattern || '')})));if(!q)throw Error('Missing actual question');L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await p.addInitScript(() => window.name = 'kstest');
    await p.clock.install();
    await p.goto(`${base}/alevel/#lesson-${c.topic}-${c.bank}`);
    const q = await p.evaluate(() => window.__builderKeyboardAudit());
    const draft = () => c.kind === 'pairs'
      ? p.locator('.ptile[data-l="2"]').evaluate(e => e.disabled && e.classList.contains('right'))
      : p.evaluate(()=>JSON.stringify({tokens:[...document.querySelectorAll('#bline .tile')].map(e=>e.textContent),used:[...document.querySelectorAll('.chips .tile:disabled')].map(e=>e.dataset.b)}));
    if (c.kind === 'pairs') {
      await p.locator('.ptile[data-l="2"]').press(key);
      await p.locator('.ptile[data-r="2"]').press(key);
      assert.equal(await draft(), true, `${key} must activate pair buttons instead of checking the form`);
    } else {
      await p.locator('.chips .tile[data-b="2"]').press(key);
      assert.equal(await draft(), JSON.stringify({tokens:[q.tiles[2]],used:['2']}), `${key} must place an equation tile instead of checking the form`);
    }
    assert.equal((await p.locator('#msg').innerText()).trim(), '');
    assert(await p.locator('#fb').isHidden());
    const original = await draft();
    for (let i = 0; i < 8 && await p.locator('#hint').isVisible(); i++) {
      await p.clock.fastForward(10001);
      await p.locator('#hint').press('Enter');
      assert.equal(await draft(), original);
    }
    const hintHTML = await p.locator('#hintbox').innerHTML();
    await p.locator('.q-reteach').press('Enter');
    await p.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await p.locator('#qf').waitFor();
    await p.waitForFunction(({ kind, original }) => kind === 'pairs'
      ? document.querySelector('.ptile[data-l="2"]')?.disabled === original
      : JSON.stringify({tokens:[...document.querySelectorAll('#bline .tile')].map(e=>e.textContent),used:[...document.querySelectorAll('.chips .tile:disabled')].map(e=>e.dataset.b)}) === original, { kind: c.kind, original });
    assert.equal(await draft(), original);
    assert.equal(await p.locator('#hintbox').innerHTML(), hintHTML);
    if (c.kind === 'pairs') {
      for (let i = 0; i < q.pairs.length; i++) if (i !== 2) {
        await p.locator(`.ptile[data-l="${i}"]`).press(key);
        await p.locator(`.ptile[data-r="${i}"]`).press(key);
      }
      await p.clock.fastForward(400);
    } else {
      await p.locator('#bline .tile').first().press(key);
      assert.equal(await p.locator('#bline .tile').count(), 0, 'Placed tile can also be removed by keyboard');
      for (let i = 0; i < q.tiles.length; i++) await p.locator(`.chips .tile[data-b="${i}"]`).press(key);
      await p.locator('#act').press('Enter');
    }
    assert(await p.locator('#fb.good').isVisible());
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, ...c, key, partialActivation: true, teachingRetention: true, completed: true }));
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
