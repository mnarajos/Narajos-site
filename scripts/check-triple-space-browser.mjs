import assert from 'node:assert/strict';import {chromium} from 'playwright';import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
for(const width of [390,1200]){
 const context=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
 await page.goto(base+'/gcse/#flashcards-p');await page.locator('#kr-topics').waitFor();assert.equal(await page.locator('a.kr-deck[href="#cards-p8"]').count(),0,'Combined hides Space deck');
 await page.goto(base+'/gcse/?course=triple&tier=foundation#cards-p8');await page.locator('.kr-review-card').waitFor();
 const active=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-gcse-fc-active-v1')));assert(active.queue.length>0&&active.queue.every(id=>id.startsWith('p8-')),'actual Space deck opens');assert(!active.original.includes('p8-019')&&!active.original.includes('p8-020'),'Foundation excludes the two Higher-only cards');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Space flashcards fit viewport');assert.deepEqual(errors,[]);await context.close();
}
console.log('Space flashcards: actual deck hidden in Combined, available in Triple Foundation, Higher cards excluded, at 390 and 1200 px.');
}finally{await browser?.close();server.close();}
