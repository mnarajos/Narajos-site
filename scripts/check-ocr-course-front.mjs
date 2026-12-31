// OCR A course front, its screens, the maths skills page and the links at the top of each lesson.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import axe from 'axe-core';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
const root='/ocr-biology-a/';
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const [width,colorScheme] of [[320,'light'],[390,'light'],[390,'dark'],[1280,'dark']]){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.clock.setFixedTime(new Date('2026-12-31T09:00:00Z'));
  const sound=async where=>{
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),where+' fits the screen');
   await page.addScriptTag({content:axe.source});
   assert.deepEqual(await page.evaluate(async()=>(await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])),[],where);
  };
  await page.goto(base+root);
  assert.equal(await page.locator('.cf-photo').getAttribute('data-cf-photo'),'pink-flower');
  assert.equal(await page.locator('a.cf-flash').getAttribute('href'),root+'flashcards/');
  assert.deepEqual(await page.locator('.cf-row a').allInnerTexts(),['Practicals','Exam Skills','By paper']);
  assert.deepEqual(await page.locator('.ocr-home .exam-panel-date').allInnerTexts(),['Mon 7 Jun','Mon 14 Jun','Fri 18 Jun']);
  for(const name of ['Narajos homepage','Science Dictionary'])assert.equal(await page.locator('header').getByRole('link',{name}).count(),1);
  assert.equal(await page.locator('header summary[aria-label="Settings"]').count(),1);
  await sound(`Front at ${width}px, ${colorScheme}`);
  await page.fill('.study-finder input','enzymes');
  assert.equal(await page.locator('.study-finder a[href="/ocr-biology-a/module2/enzymes/"]').count(),1);
  for(const hash of ['#practicals','#papers','#module-2']){
   await page.goto(base+root+hash);await page.locator(hash).waitFor();assert(await page.locator('.ocr-home').isHidden());
   for(const href of await page.locator(hash+' a[href^="/ocr-biology-a/"]').evaluateAll(a=>a.map(x=>x.pathname)))assert(existsSync('public'+href+'index.html'),href);
   await sound(`${hash} at ${width}px, ${colorScheme}`);
  }
  await page.goto(base+root+'#module-2');await page.locator('#module-2 .lesson-icon').first().waitFor();
  for(const row of await page.locator('#module-2 .lesson-list li').all())assert.equal(await row.locator('.lesson-icon[data-icon="challenge"]').count(),1);
  for(const kind of ['video','practice','practical','simulation','maths'])assert(await page.locator(`#module-2 .lesson-icon[data-icon="${kind}"]`).count()>0,kind);
  for(const path of ['exam-skills/','independent-practice/microscopy/']){await page.goto(base+root+path);await page.locator('h1').waitFor();await sound(`${path} at ${width}px, ${colorScheme}`);}
  await page.goto(base+root+'maths/');await page.locator('a[href^="#practice-"]').first().waitFor();
  const skills=await page.locator('a[href^="#practice-"]').evaluateAll(a=>a.map(x=>x.hash.slice(10)));assert.equal(skills.length,10);
  await sound(`Maths skills at ${width}px, ${colorScheme}`);
  if(width===390&&colorScheme==='light')for(const lesson of ['cells/microscopy','module2/tests','module2/chromatography','module2/nucleic','module2/atp','module2/enzyme-factors','module2/enzyme-inhibitors','module2/osmosis','module2/model-cell','module2/mitindex','module2/meiosis']){
   await page.goto(base+root+lesson+'/');
   assert.match(await page.locator('.ocr-back a').first().innerText(),/Module 2: Foundations/);
   assert.equal(await page.locator('header summary[aria-label="Settings"]').count(),1,lesson);
   const maths=page.locator('.ocr-more a[href^="/ocr-biology-a/maths/"]');
   if(lesson==='module2/atp'){assert.equal(await maths.count(),0);continue;}
   await maths.click();await page.locator('#tryone').waitFor();
   assert(skills.includes(new URL(page.url()).hash.slice(10)));
   assert.equal(await page.locator('#ocr-back').getAttribute('href'),root+lesson+'/');
  }
  assert.deepEqual(errors,[]);await page.close();console.log(`OCR course front, maths skills and lesson links passed at ${width}px, ${colorScheme}.`);
 }
 // Every Module 2 page opens in the course's own colours and header, as AQA's do. Simulations keep the shared simulation header.
 const {readdirSync}=await import('node:fs');
 const pages=readdirSync('public/ocr-biology-a/module2',{recursive:true}).map(String).filter(f=>f.endsWith('index.html')).map(f=>root+'module2/'+f.slice(0,-10));
 pages.push(root+'flashcards/',root+'maths/',root+'exam-skills/',root+'independent-practice/microscopy/',root+'cells/revise/?lesson=osmosis');
 const view=await browser.newPage({viewport:{width:390,height:844}});
 for(const path of pages){
  await view.goto(base+path);
  if(await view.locator('header.top:visible').count())continue;
  await view.waitForFunction(()=>getComputedStyle(document.body).backgroundColor==='rgb(250, 246, 236)',null,{timeout:10000});
  if(/revise|maths/.test(path))assert.equal(await view.locator('.ocr-prototype-head').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)',path);
  else{await view.locator('header.ocr-bar, header.topbar .course-brand').first().waitFor();assert.match(await view.locator('body > header').innerText(),/OCR A-level Biology A/i,path);}
 }
 // Every module opens, and every Revise button reaches a question.
 await view.goto(base+root);
 const buttons=await view.locator('.course-module .ocr-pill[href*="revise"]').evaluateAll(links=>[...new Set(links.map(link=>link.getAttribute('href')))]);
 for(let module=1;module<=6;module++)assert(await view.locator(`#module-${module} .lesson-list li`).count()>0,`Module ${module} has a lesson`);
 assert(buttons.length>=30,'Revise buttons');
 for(const href of buttons){await view.goto('about:blank');await view.goto(base+href);await view.locator('#qf, .osm-task form').first().waitFor({timeout:30000});}
 await view.goto(base+root+'cells/revise/?lesson=osmosis');
 assert.deepEqual(await view.locator('.ocr-routes a').allInnerTexts(),['Learn','Revise','Challenge']);
 assert.equal(await view.locator('.ocr-routes a').last().getAttribute('href'),root+'module2/osmosis/#challenge');
}finally{await browser?.close();await new Promise(done=>server.close(done));}
