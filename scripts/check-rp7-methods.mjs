import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 const cases=[['leaf','leaf','shade'],['solvent','solv','prop'],['ink','origin','ink'],['above','level','above'],['large','spot','large'],['faint','spot','faint'],['open','lid',false],['touch','touch',true]];
 await Promise.all(cases.map(async ([id,key,value])=>{const page=await browser.newPage({viewport:{width:900,height:800},reducedMotion:'reduce'});try{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'/alevel/chromatography/');await page.locator('#csetup summary').first().click();await page.locator('#method-choice').selectOption(id);await page.locator('input[name=prediction][value=yes]').check();await page.locator('input[name=cspeed][value=fast]').evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});await page.locator('#cstart').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Running');await page.waitForFunction(()=>parseFloat(document.querySelector('#cfront').textContent)>=70,null,{timeout:25000});await page.locator('#cremove').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Removed');await page.locator('#cmark').click();await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Finished');const run=await page.evaluate(()=>JSON.parse(localStorage.getItem('kst-rp7-v2')).cRuns.at(-1));assert.equal(run.s[key],value);if(id==='ink')assert.equal(run.ink,true);if(id==='above')assert.equal(run.pool,true);if(id==='solvent'||id==='large')assert.equal(run.overlap,true);if(id==='faint')assert(run.spots.every(s=>s.a<=.3));assert.deepEqual(errors,[]);
 }finally{await page.close();}}));
 console.log('All eight alternative methods produced the selected model conditions.');
}finally{await browser.close();server.close();}
