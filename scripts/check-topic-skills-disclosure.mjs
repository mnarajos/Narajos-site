import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/alevel/#topic-a7');
  const skills=page.locator('details.topic-skills'),summary=skills.locator('summary');
  assert.equal(await summary.innerText(),'Skills practice');
  assert.equal(await skills.evaluate(el=>el.open),false,'Skills start collapsed');
  assert(await skills.getByRole('link',{name:'Genetic ratios and probabilities'}).isHidden());
  assert((await summary.boundingBox()).height>=44,'The disclosure has a touch-friendly target');
  await summary.focus();await page.keyboard.press('Space');
  assert(await skills.evaluate(el=>el.open),'Keyboard opens the disclosure');
  if(width===320||width===1280){
   await page.addScriptTag({content:axe.source});
   const violations=await skills.evaluate(async el=>(await window.axe.run(el,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id));
   assert.deepEqual(violations,[],`Skills disclosure accessibility at ${width}px`);
  }
  for(const [name,hash] of [['Genetic ratios and probabilities','#practice-gratio'],['Calculating chi-squared','#practice-chi'],['Hardy–Weinberg','#practice-hw'],['Mark–release–recapture','#practice-mrr']]){
   const link=skills.getByRole('link',{name,exact:true});assert(await link.isVisible());assert.equal(await link.getAttribute('href'),hash);
  }
  await summary.press('Enter');assert.equal(await skills.evaluate(el=>el.open),false,'Keyboard closes the disclosure');
  const cards=page.locator('a[href^="/alevel/inheritance-carrier/#"]');assert.equal(await cards.count(),8);
  for(const link of await cards.all()){
   assert.equal((await link.innerText()).trim(),'Independent Practice');
   assert.match(await link.getAttribute('aria-label'),/^Independent Practice: genetic crosses — /);
  }
  const first=page.getByRole('link',{name:'Independent Practice: genetic crosses — Build a cross from evidence',exact:true});
  assert.equal(await first.getAttribute('href'),'/alevel/inheritance-carrier/#mono');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Topic page overflow at ${width}px`);
  if(width===1280){await summary.press('Enter');await skills.getByRole('link',{name:'Genetic ratios and probabilities'}).press('Enter');await page.getByRole('heading',{name:'Genetic ratios and probabilities'}).first().waitFor();}
  assert.deepEqual(errors,[]);await page.close();
 }
 const other=await browser.newPage({viewport:{width:390,height:850},reducedMotion:'reduce'});
 await other.goto(base+'/alevel/#topic-a1');
 const otherSkills=other.locator('details.topic-skills');
 assert.equal(await otherSkills.count(),1,'Other topics use the same disclosure');
 assert.equal(await otherSkills.evaluate(el=>el.open),false);
 await otherSkills.locator('summary').press('Enter');
 assert(await otherSkills.getByRole('link').first().isVisible());
 await other.goto(base+'/alevel/#catchup-a2-active');
 // Lesson hub pilot: Independent Practice sits in the "More for this lesson" line under the route tabs.
 const cotransport=other.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Independent Practice/});
 assert.equal(await cotransport.getAttribute('href'),'/alevel/independent-practice/co-transport/');
 await other.close();
 const enlarged=await browser.newPage({viewport:{width:640,height:850}});
 await enlarged.goto(base+'/alevel/#topic-a7');await enlarged.evaluate(()=>document.body.style.zoom='2');
 const summary=enlarged.locator('.topic-skills summary');await summary.press('Enter');
 assert(await enlarged.locator('.topic-skills a[href="#practice-gratio"]').isVisible());
 assert(await enlarged.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Topic page overflows at enlarged text');
 await enlarged.close();
 console.log('Topic skills disclosure and concise practice links passed desktop, mobile, keyboard and enlarged-content checks.');
}finally{await browser.close();server.close();}
