import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({headless:true, ...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width, height:900}, reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/gcse/#lesson-b1-cells', {waitUntil:'domcontentloaded'});
    for (const topic of ['c1', 'p4']) {
      await page.waitForTimeout(1200);
      const q = await page.evaluate(topic => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t=${JSON.stringify(topic)};L.c=DATA[L.t].byId.model;L.queue=[L.c.qs.filter(q=>q.dc&&q.dc[0].k==='amod')[0],DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase='q';showQ();L.cur.q`), topic);
      for (let i = 0; i < q.dc.length; i++) {
        const label = page.locator(`label.opt[data-i="${i}"]`);
        const description = await label.locator('.sr-only').innerText();
        assert.equal(await label.locator('svg').getAttribute('aria-hidden'), 'true');
        assert.equal(await page.getByRole('radio', {name:description, exact:true}).count(), 1);
      }
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button', {name:'Check', exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes(q.why));
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('GCSE atomic model choice descriptions and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
