import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try{
 // Lesson hub (13 December 2026): a topic page has no Skills practice fold-out. Each maths skill is linked from the
 // lesson that uses it (calculator icon on the lesson's box, and the "More:" line on the lesson page).
 const skillLessons=[['Genetic ratios and probabilities','#practice-gratio','genterms'],['Calculating chi-squared','#practice-chi','chisq'],['Hardy–Weinberg','#practice-hw','hardy'],['Mark–release–recapture','#practice-mrr','mrrc']];
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/alevel/#topic-a7');await page.locator('main li.lesson-row').first().waitFor();
  assert.equal(await page.locator('details.topic-skills').count(),0,'no Skills practice fold-out on the topic page');
  for(const [name,hash,lesson] of skillLessons){
   const box=page.locator('main li.lesson-row').filter({has:page.locator(`a.lesson-row-title[href="#catchup-a7-${lesson}"]`)});
   const icon=box.locator('.lesson-icon[data-icon="skill"]');
   assert.equal(await icon.getAttribute('data-tip'),'Maths skill: '+name,name+' is shown on its lesson');
   assert.equal(await icon.getAttribute('href'),hash);
  }
  if(width===320||width===1280){
   await page.addScriptTag({content:axe.source});
   const violations=await page.evaluate(async()=>(await window.axe.run('main',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id));
   assert.deepEqual(violations,[],`Topic page accessibility at ${width}px`);
  }
  const cards=page.locator('a.lesson-icon[href^="/alevel/inheritance-carrier/#"]');assert.equal(await cards.count(),8);
  for(const link of await cards.all())assert.match(await link.getAttribute('aria-label'),/^Independent Practice: /);
  assert.equal(await page.locator('main li.lesson-row').filter({hasText:'Genetic terms and monohybrid crosses'}).locator('a.lesson-icon[data-icon="practice"]').getAttribute('href'),'/alevel/inheritance-carrier/#mono');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Topic page overflow at ${width}px`);
  if(width===1280){
   await page.goto(base+'/alevel/#catchup-a7-genterms');
   await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Maths skill: Genetic ratios and probabilities'}).press('Enter');
   await page.getByRole('heading',{name:'Genetic ratios and probabilities'}).first().waitFor();
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 const other=await browser.newPage({viewport:{width:390,height:850},reducedMotion:'reduce'});
 await other.goto(base+'/alevel/#topic-a1');await other.locator('main li.lesson-row').first().waitFor();
 assert.equal(await other.locator('details.topic-skills').count(),0,'Other topics follow the same rule');
 // The Paper 3 view of a topic follows the same rule.
 await other.goto(base+'/alevel/#topic-a1?paper=p3');await other.locator('main details.topic-content').waitFor();
 assert.equal(await other.locator('.topic-skills').count(),0);
 await other.goto(base+'/alevel/#catchup-a2-active');
 const cotransport=other.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Independent Practice/});
 assert.equal(await cotransport.getAttribute('href'),'/alevel/independent-practice/co-transport/');
 await other.close();
 const enlarged=await browser.newPage({viewport:{width:640,height:850}});
 await enlarged.goto(base+'/alevel/#topic-a7');await enlarged.locator('main li.lesson-row').first().waitFor();await enlarged.evaluate(()=>document.body.style.zoom='2');
 assert(await enlarged.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Topic page overflows at enlarged text');
 await enlarged.close();
 console.log('Maths skills are linked from their lessons; topic pages have no Skills fold-out; desktop, mobile and enlarged-content checks passed.');
}finally{await browser.close();server.close();}
