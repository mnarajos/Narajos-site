import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const root=base+'/ocr-biology-a/module2/model-cell/';await page.goto(root);
  assert.doesNotMatch(await page.locator('main').innerText(),/In development/);assert.equal(await page.getAttribute('meta[name=robots]','content'),'noindex, nofollow');
  assert.match(await page.locator('#lesson').innerText(),/indicator|agar/i);assert(await page.locator('#lesson figure').count());
  await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  await page.getByRole('button',{name:/^Exam traps/}).click();await page.locator('.exam-traps').waitFor({state:'visible'});assert.deepEqual(await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert.equal(await page.locator('.exam-traps input[type=radio]').count(),4);
  await page.goto(root);await page.getByRole('button',{name:/^Challenge/}).click();await page.locator('.osm-task form').waitFor();await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert.match(await page.locator('.osm-task').innerText(),/Which cube/);
  await page.goto(root);await page.getByRole('button',{name:/^Revise/}).click();await page.waitForURL(url=>url.searchParams.get('lesson')==='model-cell'&&url.hash==='#lesson-a3-sav');await page.waitForSelector('#qf',{timeout:45000});await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module2/model-cell/');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);await page.close();console.log(`OCR model-cell: Learn, exam support, Challenge and Revise passed at ${width}px.`);
 }
} finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
