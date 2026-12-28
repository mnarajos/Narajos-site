import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const c of [{module:'module5',slug:'homeostasis'},{module:'module6',slug:'biomass'}])for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:850}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>sessionStorage.setItem('narajos.alevel.microscopy-evidence.v1.microscope','{"sentinel":true}'));
  const path=`/ocr-biology-a/${c.module}/${c.slug}/`;await p.goto(base+path);const set=await p.evaluate(()=>window.OcrLessonCopy.challenge);let id=set.ids[0],seen=new Set();
  while(id){assert(!seen.has(id));seen.add(id);await p.goto(base+path+`#ocr-${c.slug}-challenge?route=challenge&task=`+id);await p.waitForSelector('.osm-task form');if(width===390){await p.addScriptTag({content:axe.source});assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[],`Challenge accessibility ${id}`);}const q=set.tasks[id];assert.equal(await p.locator('#osm-task-heading').innerText(),q.title);
   if(q.kind==='choice'){const wrong=q.choices.find(x=>x[0]!==q.answer)[0];await p.locator('.osm-task input[value="'+wrong+'"]').check();await p.getByRole('button',{name:'Check answer'}).click();assert.match(await p.locator('.osm-feedback').innerText(),/Not quite/);await p.locator('.osm-try-again').click();await p.locator('.osm-task input[value="'+q.answer+'"]').check();}
   else if(q.kind==='number'){await p.locator('#osmosis-answer').fill('999999');await p.getByRole('button',{name:'Check answer'}).click();assert.match(await p.locator('.osm-feedback').innerText(),/Not quite/);await p.locator('.osm-try-again').click();await p.locator('#osmosis-answer').fill(String(q.answer));}
   else await p.locator('#osmosis-answer').fill('My scientific explanation of the evidence.');
   await p.locator('.osm-task form button[type=submit]').click();const feedback=await p.locator('.osm-feedback').innerText();assert(q.kind==='written'?/not marked/.test(feedback):!/Not quite/.test(feedback));await p.reload();await p.waitForSelector('.osm-feedback');assert((await p.locator('.osm-feedback').innerText()).length>0);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));id=q.next;
  }
  assert.equal(seen.size,7);assert.equal(await p.evaluate(()=>sessionStorage.getItem('narajos.alevel.microscopy-evidence.v1.microscope')),'{"sentinel":true}');assert.deepEqual(errors,[]);await p.close();console.log(`OCR ${c.slug}: all seven Challenge tasks passed at ${width}px.`);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
