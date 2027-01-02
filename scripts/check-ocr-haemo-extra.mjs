import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const data={window:{}};vm.runInNewContext(readFileSync('public/ocr-biology-a/module3/haemo/lesson.js','utf8'),data);const extra=data.window.OcrHaemoCopy.additional;
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module3/haemo/');await page.getByRole('button',{name:'Compare haemoglobins'}).click();
  await page.locator('.osm-task').waitFor();assert.equal(await page.locator('.osm-task h2').innerText(),extra.tasks[extra.ids[0]].title);
  for(const id of extra.ids){const task=extra.tasks[id];await page.goto(`${base}/ocr-biology-a/module3/haemo/#ocr-haemo-challenge?route=challenge&task=${id}`);await page.locator('.osm-task').waitFor();assert.equal(await page.locator('.osm-task h2').innerText(),task.title);
   const reteach=page.locator('.osm-actions .osm-reteach');assert.equal(await reteach.getAttribute('aria-expanded'),'false');await reteach.click();assert.equal(await reteach.getAttribute('aria-expanded'),'true');const expected=await page.evaluate(html=>{const el=document.createElement('div');el.innerHTML=html;return el.textContent.trim();},task.teaching);assert.equal((await page.locator('.osm-teaching').innerText()).trim(),expected);await reteach.click();assert.equal(await reteach.getAttribute('aria-expanded'),'false');
   if(task.kind==='choice')await page.locator(`input[name="osmosis-answer"][value="${task.answer}"]`).check();
   else await page.locator('#osmosis-answer').fill(task.kind==='number'?String(task.answer):'My response.');
   await page.locator('.osm-task button[type="submit"]').click();assert.equal(await page.locator('.osm-feedback').getAttribute('data-outcome'),task.kind==='written'?'review':'correct');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  }
  assert.deepEqual(errors,[]);await page.close();console.log(`Five haemoglobin comparison tasks passed at ${width}px.`);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
