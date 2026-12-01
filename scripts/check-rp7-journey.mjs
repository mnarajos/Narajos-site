import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/alevel/chromatography/');
 assert.equal(await page.locator('#cremove').isVisible(),false);
 await page.locator('#cstart').click();assert.match(await page.locator('#journey-message').innerText(),/prediction/);
 await page.locator('input[name=prediction][value=no]').check();
 await page.locator('input[name=cspeed][value=fast]').evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.locator('#cstart').click();
 await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Running');
 await page.waitForFunction(()=>parseFloat(document.querySelector('#cfront').textContent)>=85,null,{timeout:20000});
 await page.reload();assert.equal(await page.locator('#cstate').innerText(),'Paused');
 await page.locator('#cstart').click();await page.locator('#cremove').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Removed');
 assert.equal(await page.locator('#cmark').isVisible(),true);await page.locator('#cmark').click();
 await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Finished');
 const run=await page.evaluate(()=>JSON.parse(localStorage.getItem('kst-rp7-v2')).cRuns.at(-1));
 assert(run.front);const spot=run.spots.find(o=>o.visible&&!o.overlap);assert(spot);
 await page.locator('#spot-choice').selectOption(spot.p);await page.locator('#rf-answer').fill((spot.d/run.front).toFixed(2));await page.locator('[data-journey=check-rf]').click();assert.match(await page.locator('#journey').innerText(),/Correct/);
 await page.locator('[data-journey=interpret]').click();assert.match(await page.locator('#journey').innerText(),/does not prove/);
 await page.reload();assert.match(await page.locator('#journey').innerText(),/does not prove/);
 await page.locator('#csetup summary').first().click();await page.locator('#method-choice').selectOption('above');assert.match(await page.locator('#journey').innerText(),/solvent starts above the line/);
 await page.locator('input[name=prediction][value=no]').check();await page.locator('#cstart').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Running');await page.waitForFunction(()=>parseFloat(document.querySelector('#cfront').textContent)>=40,null,{timeout:15000});await page.locator('#cremove').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Removed');await page.locator('#cmark').click();await page.locator('#journey summary').click();assert.match(await page.locator('#journey').innerText(),/washes into the solvent/);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 console.log('RP7 focused journey, saved work, submerged-origin variant and mobile width passed.');
}finally{await browser.close();server.close();}
