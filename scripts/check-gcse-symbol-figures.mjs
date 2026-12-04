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
    for (const [level,count] of [[0,14],[2,12]]) {
      for (let i=0;i<count;i++) {
        await page.waitForTimeout(300);
        const q=await page.evaluate(({level,count,i})=>window.__k.ev(`startSlop(skById('circsym'),${level});var savedRandom=Math.random,first=true;Math.random=function(){if(first){first=false;return ${(i+.1)/count}}return .5};var q=LEVELS.circsym[${level}].gen();Math.random=savedRandom;L.queue=[q];L.i=0;showQ();L.cur.q`),{level,count,i});
        const figure=page.locator('svg.cssym');
        assert.equal(await figure.count(),1);
        assert.equal(await figure.getAttribute('aria-hidden'),null);
        const alt=await figure.getAttribute('aria-label');
        const expected=await page.evaluate(name=>window.__k.ev(`'Circuit symbol: '+CS[${JSON.stringify(name)}][1]`),q.fig.slice(4));
        assert.equal(alt,expected);
        assert.equal(q.opts.length,4);
        await page.locator(`label.opt[data-i="${q.a}"] input`).focus();
        await page.keyboard.press('Space');
        await page.getByRole('button',{name:'Check',exact:true}).click();
        assert.ok((await page.locator('body').innerText()).includes(q.why));
      }
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('GCSE circuit-symbol figure alternatives and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
