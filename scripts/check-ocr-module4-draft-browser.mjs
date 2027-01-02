import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const lessons=(process.env.OCR_DRAFT_LESSONS||'pathogens,plant-defences,animal-defences,medicines,cellmed,humoral,vaccines').split(',');
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of (process.env.OCR_DRAFT_WIDTHS||'390,1280').split(',').map(Number)){
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url())});
  for(const slug of lessons){
   const ctx={window:{}};vm.runInNewContext(fs.readFileSync(`public/ocr-biology-a/module4/${slug}/lesson.js`,'utf8'),ctx);const d=ctx.window.OcrModule4Lesson,url=`${base}/ocr-biology-a/module4/${slug}/`;
   await page.goto(url);await page.locator('.osm-task').waitFor();
   if(d.family){await page.getByText('Further guided practice',{exact:true}).click();await page.locator('details[open] .al-exam').first().waitFor();assert((await page.locator('details[open] .al-exam').innerText()).length>100);}
   for(const [id,t]of Object.entries(d.tasks)){
    await page.evaluate(h=>location.hash=h,`#ocr-module4-${d.id}?route=${t.route}&task=${id}`);
    await page.waitForFunction(title=>document.querySelector('.osm-task h2')?.textContent===title,t.title);
    const reteach=page.locator('.osm-actions .osm-reteach');await reteach.click();await page.locator('.osm-teaching:not([hidden])').waitFor();assert((await page.locator('.osm-teaching').innerText()).length>20);await reteach.click();
    if(t.kind==='choice'){
     await page.locator(`input[name="osmosis-answer"][value="${t.choices.find(([v])=>v!==t.answer)[0]}"]`).check();await page.locator('.osm-task button[type="submit"]').click();assert.equal(await page.locator('.osm-feedback').getAttribute('data-outcome'),'retry',slug+' '+id);
     await page.locator(`input[name="osmosis-answer"][value="${t.answer}"]`).check();
    }else await page.locator('#osmosis-answer').fill(t.kind==='number'?String(t.answer):'My explanation for self-review.');
    await page.locator('.osm-task button[type="submit"]').click();assert.equal(await page.locator('.osm-feedback').getAttribute('data-outcome'),t.kind==='written'?'review':'correct',slug+' '+id);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,slug+' '+id+' overflow');
   }
   // Real route entry, not the internal test harness, must open a question.
   await page.getByRole('button',{name:'Revise',exact:true}).click();await page.locator('#qf').waitFor({timeout:45000});assert.equal(new URL(page.url()).hash,`#lesson-a3-${d.id}`);assert.equal(await page.locator('#ocr-back').getAttribute('href'),`/ocr-biology-a/module4/${slug}/`);
   assert.doesNotMatch(await page.locator('#ocr-course-label').innerText(),/undefined|AQA/);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   // Return to a checked response without losing it in this tab.
   await page.locator('#ocr-back').click();await page.locator('.osm-task').waitFor();
   await page.evaluate(h=>location.hash=h,`#ocr-module4-${d.id}?route=challenge&task=${d.challengeIds[0]}`);await page.waitForFunction(()=>document.querySelector('.osm-feedback')?.textContent.trim().length>0);
   await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[],slug+' accessibility scan');
   if(slug==='humoral')await page.screenshot({path:path.join(os.tmpdir(),`ocr-module4-humoral-${width}.png`),fullPage:true});
   console.log(`${slug}: all Learn/Challenge responses, Reteach, Revise entry and return passed at ${width}px.`);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
