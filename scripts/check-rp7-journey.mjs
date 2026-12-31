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
 const act=name=>page.locator(`#journey .rt-row [data-act="${name}"]`);
 await act('teach').click();assert.match(await page.locator('#journey .rt-box:visible').innerText(),/mobile phase/);await page.locator('#journey .rt-box:visible [data-act="teach"]').click();
 assert.equal(await page.locator('#journey .rt-box:visible').count(),0);assert.equal(await page.locator('input[name=prediction][value=no]').isChecked(),true);assert.equal(await act('ans').count(),0,'running the method settles a prediction');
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
 await page.locator('#spot-choice').selectOption(spot.p);
 await page.locator('#rf-answer').fill('0.1');assert.equal(await act('ans').isVisible(),false);await act('hint').click();await act('ans').click({timeout:15000});
 assert.match(await page.locator('#journey .rt-box:visible').innerText(),new RegExp((spot.d/run.front).toFixed(2).replace('.','\\.')));assert.equal(await page.locator('#rf-answer').inputValue(),'0.1');
 await page.locator('#rf-answer').fill((spot.d/run.front).toFixed(2));await page.locator('[data-journey=check-rf]').click();assert.match(await page.locator('#journey').innerText(),/Correct/);assert.equal(await act('ans').count(),0);assert.equal(await act('teach').isVisible(),true);
 await page.locator('[data-journey=interpret]').click();assert.match(await page.locator('#journey').innerText(),/does not prove/);
 await page.reload();assert.match(await page.locator('#journey').innerText(),/does not prove/);
 await page.locator('#csetup summary').first().click();await page.locator('#method-choice').selectOption('above');assert.match(await page.locator('#journey').innerText(),/solvent starts above the line/);
 for(const method of await page.locator('#method-choice option').evaluateAll(o=>o.filter(x=>!x.disabled).map(x=>x.value))){await page.locator('#method-choice').selectOption(method);await act('teach').click();assert.ok((await page.locator('#journey .rt-box:visible').innerText()).length>120,method);assert.equal(await act('hint').isVisible(),true,method);}
 await page.locator('#method-choice').selectOption('above');
 await page.locator('input[name=prediction][value=no]').check();await page.locator('#cstart').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Running');await page.waitForFunction(()=>parseFloat(document.querySelector('#cfront').textContent)>=40,null,{timeout:15000});await page.locator('#cremove').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Removed');await page.locator('#cmark').click();await page.locator('#journey summary').click();assert.match(await page.locator('#journey').innerText(),/washes into the solvent/);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 console.log('RP7 focused journey, saved work, submerged-origin variant and mobile width passed.');
}finally{await browser.close();server.close();}
