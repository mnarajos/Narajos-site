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
    const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base+'/gcse/#practice-ws', {waitUntil:'domcontentloaded'});
    for (let variant=0; variant<4; variant++) {
      await page.waitForTimeout(1200);
      const q=await page.evaluate(variant => window.__k.ev(`var save=Math.random;Math.random=function(){return .2};startSlop(skById('ws'),1);var rs=[.2,${(variant+.1)/4}];Math.random=function(){return rs.length?rs.shift():.5};var targetQuestion=LEVELS.ws[1].gen();Math.random=save;L.queue=[targetQuestion];L.i=0;showQ();L.cur.q`),variant);
      assert.equal(q.a,variant);
      assert.equal(q.dc.length,4);
      for (let i=0;i<4;i++) {
        const label=page.locator(`label.opt[data-i="${i}"]`);
        const description=await label.locator('.sr-only').innerText();
        assert.equal(await label.locator('svg').getAttribute('aria-hidden'),'true');
        assert.equal(await page.getByRole('radio',{name:description,exact:true}).count(),1);
        assert.equal(await label.locator('svg g[transform]').count(),5);
      }
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button',{name:'Check',exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes('Precise = close together'));
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('GCSE accuracy and precision targets: descriptions and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
