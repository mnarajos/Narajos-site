import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]) for(const slug of ['microscopy','eukaryotic','prokaryotic']){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const root=`${base}/ocr-biology-a/cells/${slug}/`;await page.goto(root);
  const tasks=await page.evaluate(()=>window.OcrCellChallenge.tasks);assert.equal(Object.keys(tasks).length,7);
  for(const [id,task] of Object.entries(tasks)){
   assert(task.teaching?.includes('<li>'),id+' teaching');await page.goto(root+`#ocr-cell-challenge?route=challenge&task=${id}`);
   await page.waitForFunction(title=>document.querySelector('#osm-task-heading')?.textContent===title,task.title);
   const control=page.getByRole('button',{name:'Reteach',exact:true});await control.click();
   const expected=await page.evaluate(html=>{const d=document.createElement('div');d.innerHTML=html;return d.textContent;},task.teaching);
   assert.equal(await page.locator('#osm-teaching').textContent(),expected,id+' teaching');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await control.click();
  }
  assert.deepEqual(errors,[]);await page.close();console.log(`${slug}: seven targeted Reteach controls passed at ${width}px.`);
 }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
