import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({headless:true, ...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
  for (const width of [320,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/gcse/#practice-circsym',{waitUntil:'domcontentloaded'});
    for(let i=0;i<14;i++) {
      await page.waitForTimeout(350);
      const q=await page.evaluate(i=>window.__k.ev(`startSlop(skById('circsym'),1);var savedRandom=Math.random,first=true;Math.random=function(){if(first){first=false;return ${(i+.1)/14}}return .5};var q=LEVELS.circsym[1].gen();Math.random=savedRandom;L.queue=[q];L.i=0;showQ();L.cur.q`),i);
      assert.equal(q.dc.length,4);
      const names=[];
      for(let j=0;j<4;j++) {
        const label=page.locator(`label.opt[data-i="${j}"]`);
        const description=await label.locator('.sr-only').innerText();
        assert.equal(await label.locator('svg').getAttribute('aria-hidden'),'true');
        assert.equal(await page.getByRole('radio',{name:description,exact:true}).count(),1);
        names.push(description);
      }
      assert.equal(new Set(names).size,4);
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button',{name:'Check',exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes(q.why));
    }
    // The same symbol also appears as a standalone question figure. Its description remains exposed.
    const q=await page.evaluate(()=>window.__k.ev(`startSlop(skById('circsym'),0);var save=Math.random;Math.random=function(){return .1};var q=LEVELS.circsym[0].gen();Math.random=save;L.queue=[q];L.i=0;showQ();L.cur.q`));
    const figure=page.locator('svg.cssym');
    assert.equal(await figure.count(),1);
    assert.equal(await figure.getAttribute('aria-hidden'),null);
    assert.ok((await figure.getAttribute('aria-label')).startsWith('Circuit symbol:'));
    assert.ok(q.q.includes('Which component'));
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('GCSE circuit-symbol choice descriptions and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
