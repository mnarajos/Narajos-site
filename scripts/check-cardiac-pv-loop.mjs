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
    await page.addInitScript(()=>{const original=CanvasRenderingContext2D.prototype.fillText;window.graphText=[];CanvasRenderingContext2D.prototype.fillText=function(text,...args){if(this.canvas.id==='graph')window.graphText.push(String(text));return original.call(this,text,...args);};});
    await page.goto(base+'/teaching/simulations/cardiac-cycle/',{waitUntil:'domcontentloaded'});
    const title=page.locator('#graph-title'), graph=page.locator('#graph');
    await page.locator('[data-level="3"]').click();
    await page.getByText('Show pressure–volume loop').click();
    await page.waitForFunction(()=>window.graphText.includes('filling →') && window.graphText.includes('← ejection'));
    assert.equal(await title.innerText(),'Ventricular pressure against volume');
    assert.match(await graph.getAttribute('aria-label'),/increases during filling and decreases during ejection/);
    await page.locator('[data-level="2"]').click();
    assert.equal(await title.innerText(),'Pressure & volume against time');
    assert.match(await graph.getAttribute('aria-label'),/pressure and volume traces/);
    await page.locator('[data-level="3"]').click();
    assert.equal(await title.innerText(),'Ventricular pressure against volume');
    await page.getByText('Show pressure–volume loop').click();
    assert.equal(await title.innerText(),'Pressure & volume against time');
    assert.match(await graph.getAttribute('aria-label'),/pressure and volume traces/);
    await page.getByText('Show pressure–volume loop').click();
    await page.locator('[data-scene="elec"]').click();
    await page.locator('[data-scene="mech"]').click();
    assert.equal(await title.innerText(),'Ventricular pressure against volume');
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('Cardiac pressure–volume loop direction and view descriptions passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
