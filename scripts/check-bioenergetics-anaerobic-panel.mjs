import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{const original=CanvasRenderingContext2D.prototype.fillText;window.canvasText=[];CanvasRenderingContext2D.prototype.fillText=function(text,...args){if(this.canvas.id==='viz')window.canvasText.push(String(text));return original.call(this,text,...args);};});
    await page.goto(base+'/teaching/simulations/bioenergetics/',{waitUntil:'domcontentloaded'});
    await page.locator('[data-top="anaerobic"]').click();
    for(const [variant,acceptor] of [['anaer-plant','Ethanal'],['anaer-animal','Pyruvate']]) {
      await page.locator(`[data-sub="${variant}"]`).click();
      await page.evaluate(()=>window.canvasText=[]);
      await page.waitForFunction(name=>window.canvasText.includes('reduced NAD. '+name),acceptor);
      assert.ok(await page.evaluate(()=>window.canvasText.includes('accepts hydrogen instead.')));
      assert.equal(await page.locator(`[data-sub="${variant}"]`).getAttribute('aria-pressed'),'true');
      assert.match(await page.locator('#full-controls').innerText(),new RegExp(acceptor,'i'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('Anaerobic pathway panels identify the correct hydrogen acceptors.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
