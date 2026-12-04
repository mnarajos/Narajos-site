import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// The descriptions describe the marks, without identifying the correct answer.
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
    for (let index = 0; index < 6; index++) {
      await page.waitForTimeout(1200);
      const q = await page.evaluate(index => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t='c2';L.c=DATA.c2.byId.covalent2;L.queue=[L.c.qs.filter(q=>q.dc&&q.dc[0].k==='cov')[${index}],DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase='q';showQ();L.cur.q`), index);
      const alternatives = [];
      for (let i = 0; i < q.dc.length; i++) {
        const label = page.locator(`label.opt[data-i="${i}"]`);
        const alt = await label.locator('svg').getAttribute('aria-label');
        assert.equal(alt, q.opts[i]);
        assert.equal(await label.locator('.sr-only').innerText(), alt);
        assert.equal(await label.locator('svg').getAttribute('aria-hidden'), 'true');
        assert.equal(await page.getByRole('radio', {name:alt, exact:true}).count(), 1);
        alternatives.push(alt);
      }
      assert.equal(new Set(alternatives).size, q.dc.length, q.q);
      if (index === 1) {
        assert.equal(await page.locator('label.opt[data-i="0"] path.dc-x').count(), 5);
        assert.equal(await page.locator('label.opt[data-i="3"] path.dc-x').count(), 7);
      }
      if (index === 5) {
        assert.equal(await page.locator('label.opt[data-i="2"] path.dc-x').count(), 5);
        assert.equal(await page.locator('label.opt[data-i="2"] circle.dc-o').count(), 5);
      }
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button', {name:'Check', exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes(q.why));
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('GCSE covalent choice descriptions, electron marks and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
