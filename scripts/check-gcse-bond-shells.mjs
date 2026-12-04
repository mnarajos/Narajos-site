import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/gcse/#practice-bond',{waitUntil:'domcontentloaded'});
    for(const [z,charge,count,correct] of [[3,'+',0,true],[3,'+',2,true],[3,'+',8,false],[11,'+',8,true],[11,'+',2,false],[12,'2+',8,true]]){
      await page.evaluate(z=>window.__k.ev(`startSlop(skById('bond'),0);L.queue=[dxQOuter([[${z},${z===12?2:1}]])];L.i=0;L.phase='q';showQ();`),z);
      if(count){await page.locator('[data-dx="addsh"]').click();for(let i=0;i<count;i++)await page.getByRole('button',{name:'Add an electron to shell 1'}).click();}
      await page.locator('#dxbr').check();await page.locator(`input[name="dxch"][value="${charge}"]`).check();
      await page.locator('#act').click();
      assert.equal(await page.locator('#fb').evaluate(e=>e.classList.contains('good')),correct,`z=${z}, count=${count}`);
      if(!correct) assert.ok((await page.locator('#fb').innerText()).includes('Recheck')||(await page.locator('#fb').innerText()).includes('full shell of'));
    }
    await page.evaluate(()=>window.__k.ev(`startSlop(skById('bond'),1);L.queue=[dxQOuter([[3,1],[9,-1]],"lithium fluoride, LiF")];L.i=0;L.phase='q';showQ();`));
    await page.locator('[data-dx="addsh"]').click();
    for(let i=0;i<2;i++)await page.getByRole('button',{name:'Add an electron to shell 1'}).click();
    await page.locator('#dxbr').check();await page.locator('input[name="dxch"][value="+"]').check();
    await page.getByText('Fluoride ion',{exact:true}).click();await page.locator('[data-dx="addsh"]').click();
    for(let i=0;i<7;i++)await page.getByRole('button',{name:'Add an electron to shell 1'}).click();
    await page.locator('input[name="dxm"][value="o"]').check();await page.getByRole('button',{name:'Add an electron to shell 1'}).click();
    await page.locator('#dxbr').check();await page.locator('input[name="dxch"][value="−"]').check();await page.locator('#act').click();
    assert.ok(await page.locator('#fb').evaluate(e=>e.classList.contains('good')),'LiF with a two-electron Li shell should be accepted');
    for(const expr of ['dxQOuter([[3,1]])','dxQOuter([[3,1],[9,-1]],"lithium fluoride, LiF")']){
      await page.evaluate(expr=>window.__k.ev(`startSlop(skById('bond'),0);L.queue=[${expr}];L.i=0;L.phase='q';showQ();`),expr);
      await page.locator('#question-help summary').click();await page.locator('#dk').click();
      const text=await page.locator('#fb').innerText();assert.ok(text.includes('full shell of 2'));assert.ok(!text.includes('full shell of 8 underneath'));
    }
    await page.close();
  }
  console.log('GCSE bonding ion shell answers and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
