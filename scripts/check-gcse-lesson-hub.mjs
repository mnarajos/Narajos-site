// Lesson hub in GCSE (docs/learning-and-ui-standards.md): lesson boxes, topic buttons, no tabs, no concept counts.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const app=site.base+'/gcse/';
const browser=await chromium.launch();
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  // Topic cards and topic headers do not show a number of concepts.
  await page.goto(app+'#subject-biology');await page.locator('main a.topic').first().waitFor();
  assert.doesNotMatch(await page.locator('main').innerText(),/\d+ concepts?/);
  await page.goto(app+'#topic-p2');
  const rows=page.locator('main li.hub-row');await rows.first().waitFor();
  assert.equal(await page.locator('main p.spec').first().innerText(),'Physics Paper 1');
  assert.doesNotMatch(await page.locator('main').innerText(),/\d+ concepts?|\d+ questions/);
  // No topic-level tabs; Flashcards and Mixed practice are compact buttons on one line.
  assert.equal(await page.locator('main nav[aria-label="Learning routes"]').count(),0);
  const actions=page.getByRole('navigation',{name:'Whole-topic revision'}).locator('a');
  assert.deepEqual(await actions.evaluateAll(list=>list.map(a=>a.textContent.trim()+'>'+a.getAttribute('href'))),['Flashcards>#cards-p2','Mixed practice>#mix-p1-p2']);
  assert.equal(new Set(await actions.evaluateAll(list=>list.map(a=>Math.round(a.getBoundingClientRect().top)))).size,1);
  const data=await rows.evaluateAll(list=>list.map(li=>{
   const title=li.querySelector('.hub-row-title'),revise=li.querySelector('.hub-row-revise'),box=li.getBoundingClientRect(),r=revise.getBoundingClientRect();
   return {title:title.textContent.trim(),href:title.getAttribute('href'),revise:revise.getAttribute('href'),reviseName:revise.getAttribute('aria-label'),also:[...li.querySelectorAll('.hub-row-also')].map(a=>a.textContent.trim()),
    mid:Math.abs((r.top+r.bottom)/2-(box.top+box.bottom)/2),fits:box.right<=innerWidth+1,reviseHeight:r.height};
  }));
  assert.equal(data.length,7);
  for(const row of data){
   assert.match(row.href,/^(\/science-catch-up\/lesson\/\?|#subtopic-p2-)/,row.title+': the box opens Learn');
   assert.match(row.revise,/^#lesson-p2-/);assert.equal(row.reviseName,'Revise: '+row.title);
   assert(row.mid<=2&&row.reviseHeight>=44&&row.fits,row.title+': Revise sits in the middle of its side and the box fits');
  }
  // A lesson with a second Learn lesson names it as a link inside the box.
  assert.deepEqual(data.find(row=>row.title==='Series and parallel circuits').also,['The current–potential difference practical']);
  // Below the lessons: required practicals, then exam technique and skills.
  assert.deepEqual(await page.locator('main .hub-topic-more > details > summary').allInnerTexts(),['Required practicals','Exam technique and skills']);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  // A click on the empty part of a box opens the lesson; Revise opens the questions.
  const second=rows.nth(1);await second.scrollIntoViewIfNeeded();const box=await second.boundingBox();
  const target=data[1].href;await page.mouse.click(box.x+box.width/2,box.y+box.height-3);
  await page.waitForURL(url=>url.href.endsWith(target)||url.hash===target);
  await page.goto(app+'#topic-p2');await rows.first().waitFor();
  await rows.first().locator('.hub-row-revise').press('Enter');await page.locator('#qf').waitFor();
  // The earlier Revise address of a topic shows the same page; the Challenge address still opens.
  await page.goto(app+'#topic-p2?route=revise');await rows.first().waitFor();assert.equal(await rows.count(),7);
  await page.goto(app+'#topic-p2?route=challenge');await page.getByRole('heading',{name:'Site in development',exact:true}).waitFor();
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('GCSE lesson hub: lesson boxes, topic buttons, no tabs or concept counts, and earlier addresses passed at 320, 390 and 1280 px.');
}finally{await browser.close();site.server.close();}
