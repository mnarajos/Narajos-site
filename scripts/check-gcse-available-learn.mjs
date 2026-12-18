import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {existsSync} from 'node:fs';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
let browser;
try {
 browser=await chromium.launch({...(!existsSync(chromium.executablePath())?{executablePath:'/usr/bin/chromium'}:{})});
 const page=await browser.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.name='kstest'});
 for(const width of [320,1280]) {
  await page.setViewportSize({width,height:900});
  for(const topic of ['c3','c4','c5','p3','p4','p5','p7','b2']) {
   await page.goto(base+'/gcse/#topic-'+topic);
   const links=await page.locator('a.hub-row-title, a.hub-row-also').evaluateAll(ns=>ns.map(n=>n.getAttribute('href')));
   assert(links.length,topic);
   for(const href of [...new Set(links)]) {
    await page.goto(base+'/gcse/#topic-'+topic);
    await page.locator('a.hub-row-title, a.hub-row-also').evaluateAll((ns,href)=>ns.find(n=>n.getAttribute('href')===href).click(),href);
    await page.waitForURL(base+(href.startsWith('/')?href:'/gcse/'+href));
    await page.locator('h1').waitFor();
    if(href.startsWith('/science-catch-up'))await page.locator('.school-lesson, .school-wrap, h1').first().waitFor();
    assert.equal(await page.getByRole('heading',{name:'Site in development',exact:true}).count(),0,href);
    assert(await page.locator('h1').innerText(),href);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),href);
   }
  }
 }
 assert.deepEqual(errors,[]);
 console.log('Existing GCSE teaching destinations open at 320 and 1280 px without development states or overflow.');
} finally {await browser?.close();server.close();}
