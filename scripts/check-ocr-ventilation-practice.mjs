import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [390,1280]) {
    const page=await browser.newPage({viewport:{width,height:844}}), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400) errors.push(`${r.status()} ${r.url()}`);});
    await page.goto(`${base}/ocr-biology-a/module3/ventilation/practice/`);
    await page.locator('[data-ip-v="tv"]').first().waitFor({state:'attached'});
    await page.waitForTimeout(250);
    for(const set of ['A','B','C']) {
      await page.goto(`${base}/ocr-biology-a/module3/ventilation/practice/?set=${set}`);
      const v=await page.evaluate(s=>window.NARAJOS_IP.derive(s),set);
      assert.equal(Number(v.pvr),Number((Number(v.tv)*Number(v.br)).toFixed(1)));
      assert.equal(Number(v.tvEx),Number((Number(v.pvrEx)/Number(v.brEx)).toFixed(1)));
      assert.equal(Number(v.inc),Math.round((Number(v.pvrEx)-Number(v.pvr))/Number(v.pvr)*100));
      assert.equal(Number(await page.locator('[data-ip-v="tv"]').first().textContent()),Number(v.tv));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    }
    await page.getByRole('button',{name:"I've written my answers"}).first().click();
    assert(await page.getByText('Diaphragm (muscles) contract',{exact:false}).first().isVisible());
    assert.deepEqual(errors,[]);await page.close();
    console.log(`Independent practice: all three generated sets and marking at ${width}px passed.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
