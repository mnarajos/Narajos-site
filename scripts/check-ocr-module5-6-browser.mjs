import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const c of [{module:'module5',slug:'homeostasis',id:'homeo',topic:'a6',title:/homeostasis/i},{module:'module6',slug:'biomass',id:'biomass',topic:'a5',title:/biomass/i}])for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const path=`/ocr-biology-a/${c.module}/${c.slug}/`;await p.goto(base+path);
  assert.equal(await p.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');assert.doesNotMatch(await p.locator('main').innerText(),/In development/);assert.match(await p.locator('#lesson').innerText(),c.title);assert((await p.locator('#lesson figure').count())>=2);if(c.slug==='homeostasis')assert.equal(await p.locator('#lesson').getByText('Two feedback patterns',{exact:true}).count(),1);
  await p.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1','{"sentinel":true}'));
  await p.addScriptTag({content:axe.source});assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  await p.getByRole('button',{name:/^Challenge/}).click();await p.locator('.osm-task').waitFor();assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  await p.goto(base+path);await p.getByRole('button',{name:/^Revise/}).click();await p.waitForURL(url=>url.searchParams.get('lesson')===c.slug&&url.hash===`#lesson-${c.topic}-${c.id}`);await p.waitForSelector('#qf',{timeout:45000});await p.addScriptTag({content:axe.source});assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  assert.equal(await p.locator('#ocr-back').getAttribute('href'),path);assert.equal(await p.evaluate(()=>localStorage.getItem('keystone.alevel.exam-skills.v1')),'{"sentinel":true}');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);await p.close();console.log(`OCR ${c.slug} Learn, Challenge and Revise entry passed at ${width}px.`);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
