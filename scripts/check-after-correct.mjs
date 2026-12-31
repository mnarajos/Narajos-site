// One rule in every course (owner decision, 31 December 2026): after a right answer the next task is the one
// filled button, it is the first button after the result, and nothing says "Try again".
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
async function leadsOn(page,course,result){
 await page.locator(result).first().waitFor();
 const state=await page.evaluate(selector=>{
  const seen=[...document.querySelectorAll('main button, main a.button, main a.btn, main a[class*="primary"]')].filter(e=>e.offsetParent&&!e.disabled&&!e.matches('.context-vocabulary-term')&&e.innerText.trim());
  const box=document.querySelector(selector),after=seen.filter(e=>box.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING);
  const filled=e=>/(^|\s)(primary|btn-primary|school-primary|osm-primary|learning-primary)(\s|$)/.test(e.className);
  return {again:seen.filter(e=>/^try (this )?(answer |one )?again/i.test(e.innerText.trim())).length,filled:seen.filter(filled).map(e=>e.innerText.trim()),first:after[0]?.innerText.trim()||''};
 },result);
 assert.equal(state.again,0,`${course}: no Try again after a right answer`);
 assert.equal(state.filled.length,1,`${course}: one filled button, found ${JSON.stringify(state.filled)}`);
 assert.match(state.filled[0],/^(Continue|Next|Finish|See|Return)/,course);
 assert.equal(state.first,state.filled[0],`${course}: the next task comes first after the result`);
 console.log(`${course}: "${state.filled[0]}" leads on after a right answer.`);
}
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const open=async(path,before)=>{const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;});if(before)await page.addInitScript(before);await page.goto(base+path);return page;};
 // GCSE and A-level Revise share one engine shape: use the first multiple-choice question of a lesson.
 for(const [course,path] of [['GCSE Revise','/gcse/#lesson-b1-cells'],['A-level Revise','/alevel/#lesson-a2-osmosis']]){
  const page=await open(path);await page.locator('#qf').waitFor();
  if(course==='GCSE Revise')await page.evaluate(()=>window.__k.ev("L.queue.sort((a,b)=>(b.t==='mcq')-(a.t==='mcq'));L.i=0;L.phase='q';showQ()"));
  assert.equal(await page.evaluate(()=>window.__k.cur().q.t),'mcq',course+' opens a multiple-choice question');
  const answer=await page.evaluate(()=>window.__k.cur().q.a);
  await page.locator(`input[name="a"][value="${answer}"]`).press('Space');
  if(!await page.locator('#fb [data-learning-feedback="correct"]').isVisible())await page.locator('#act').press('Enter');
  await leadsOn(page,course,'#fb');await page.close();
 }
 {const page=await open('/ks3/lesson/?topic=fair-tests&route=revise');await page.locator('input[name=answer]').first().waitFor();
  const n=await page.locator('input[name=answer]').count();
  for(let i=0;i<n&&!await page.locator('[data-verdict="correct"]').count();i++){await page.locator('input[name=answer]').nth(i).check();await page.getByRole('button',{name:'Check',exact:true}).click();}
  await leadsOn(page,'KS3 Revise','[data-verdict="correct"]');await page.close();}
 {const page=await open('/human-biology/#challenge/f170/a1',()=>{localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{}}));});
  const correct=await page.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells').correct);
  await page.locator(`input[name="kchoice"][value="${correct}"]`).check();await page.getByRole('button',{name:'Check',exact:true}).click();
  await leadsOn(page,'Human Biology Revise','[data-learning-feedback="correct"]');await page.close();}
 {const page=await open('/alevel/#practical-3?route=challenge&task=challenge-loss');await page.locator('input[value="loss"]').check();await page.getByRole('button',{name:'Check answer'}).click();
  await leadsOn(page,'A-level and OCR Challenge','.osm-feedback[data-outcome="correct"]');await page.close();}
}finally{await browser?.close();await new Promise(done=>server.close(done));}
