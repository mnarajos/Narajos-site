import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage();await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;window.__ksNoResume=true;});
 await page.route('**/ocr-biology-a/module3/**/revise/**',async route=>{
  if(!route.request().isNavigationRequest())return route.continue();
  const response=await route.fetch(),html=await response.text(),marker='if(window.name==="kstest")window.__k={';assert(html.includes(marker));
  const hook='progressKey:function(){return KEY;},saveMarker:function(name){S.best={[name]:1};save();},';
  return route.fulfill({response,body:html.replace(marker,marker+hook)});
 });
 for(const lesson of ['heart','haemo','bohr','cardiac-coordination','carbon-dioxide-transport','xylem','phloem','leafgas']){
  await page.goto(`${base}/ocr-biology-a/module3/${lesson}/revise/`);
  await page.waitForFunction(()=>window.__k?.progressKey);
  assert.equal(await page.evaluate(()=>window.__k.progressKey()),`narajos-ocr-module3-${lesson}-revise-v1`);
  await page.evaluate(lesson=>window.__k.saveMarker(lesson),lesson);
 }
 for(const lesson of ['heart','haemo','bohr','cardiac-coordination','carbon-dioxide-transport','xylem','phloem','leafgas']){
  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),`narajos-ocr-module3-${lesson}-revise-v1`);
  assert.deepEqual(saved.best,{[lesson]:1},`${lesson} progress must remain separate`);
 }
 await page.close();console.log('Eight OCR revision lessons save progress under separate keys.');
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
