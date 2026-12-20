// A-level Revise question controls: the real waits before Hint and Show answer (no test shortcut),
// Try again on a multiple-choice question with the correct option concealed, and the question returning.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic({supportWait:true});
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const mcq=site.base+'/alevel/#lesson-a2-euk?task=prerequisite-1';
const twoPart=site.base+'/alevel/#lesson-a5-chemios?task=proton-leak';

async function open(width,url){
 const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Keep the test clock paused between explicit advances, including while Playwright reads the controls.
 await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});
 await page.clock.pauseAt(new Date('2026-01-01T12:00:01Z'));
 await page.addInitScript(()=>{const key='keystone-aqa-alevel-biology-v1';const state=JSON.parse(localStorage.getItem(key)||'{}');state.quick=false;localStorage.setItem(key,JSON.stringify(state));});
 await page.goto(url);await page.locator('#qf legend').waitFor();
 return {page,errors};
}
const choice=(page,text)=>page.locator('#qf').getByText(text,{exact:true}).locator('..').locator('input');
async function choose(page,text){const input=choice(page,text);await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());return input;}
// The wait must not be shown: no fill, countdown, timer or changing label.
async function noVisibleTimer(page){
 const hint=page.locator('#hint');
 assert.equal((await hint.innerText()).trim(),'Hint');
 assert.equal(await hint.evaluate(el=>getComputedStyle(el).backgroundImage),'none','Hint has no fill while it waits');
 assert.equal(await page.locator('#qf .q-support [role="progressbar"],#qf .q-support progress,#qf .q-support [role="timer"]').count(),0);
 assert.doesNotMatch(await page.locator('#qf .q-support').innerText(),/\d\s*(s|sec|seconds)\b/i);
}
async function hintAfterTenSeconds(page){
 const hint=page.locator('#hint');
 assert(await hint.isVisible()&&await hint.isDisabled(),'Hint waits when the question appears');
 assert(await page.locator('#idk').isHidden(),'Show answer is not offered at the start');
 await noVisibleTimer(page);
 await page.clock.fastForward(9000);assert(await hint.isDisabled(),'Hint still waits at 9 seconds');await noVisibleTimer(page);
 // The control refreshes every 150 ms. Run those ticks across the deadline
 // instead of jumping over them with fastForward.
 await page.clock.runFor(1500);assert(await hint.isEnabled(),'Hint is available after 10 seconds');
}

try{
 for(const width of [320,1280]){
  // 1. Wrong answer, Try again, corrected answer, and the question returns.
  {
   const {page,errors}=await open(width,mcq);
   assert.deepEqual(await page.locator('#qf .actions button:visible').allInnerTexts(),['Check'],'Check is the one filled action');
   await hintAfterTenSeconds(page);
   await page.locator('#hint').press('Enter');
   assert(await page.locator('#hintbox').isVisible());assert.equal((await page.locator('#hint').innerText().catch(()=>'Hint')).trim(),'Hint','Hint keeps its name');
   await page.clock.fastForward(11000);
   assert(await page.locator('#idk').isHidden(),'Show answer on a multiple-choice question also needs two wrong attempts');
   const wrong=await choose(page,'Cell membrane');
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   const feedback=await page.locator('#fb').innerText();
   assert.match(feedback,/^Not quite\./);assert.match(feedback,/come back at the end of the lesson/);
   assert.equal(await page.locator('#qf label.opt.right').count(),0,'the correct option is not marked');
   assert.doesNotMatch(feedback,/Correct answer/i);
   assert.deepEqual(await page.locator('#qf .actions button:visible').allInnerTexts(),['Try again']);
   assert(await page.locator('#qf .q-support a.q-reteach').isVisible(),'Reteach is offered after a wrong answer');
   assert.equal(await page.locator('#fb a').count(),0,'Reteach is not duplicated in the feedback');
   await page.clock.fastForward(50);
   assert(await page.locator('#idk').isHidden(),'One wrong attempt is not enough for Show answer');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'controls fit the page');
   const support=await page.locator('#qf .q-support .btn:visible').evaluateAll(bs=>bs.map(b=>b.getBoundingClientRect().toJSON()));
   assert(support.every(b=>Math.abs(b.y-support[0].y)<2&&b.height>=44),'Hint, Reteach and Show answer share one row of touch-sized buttons');
   assert.equal(await page.locator('#qf .q-support').evaluate(el=>getComputedStyle(el).position),'static','only Check stays in the sticky bar');
   await page.screenshot({path:`/tmp/alevel-revise-controls-wrong-${width}.png`,fullPage:true});
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   assert(await page.locator('#fb').isHidden());assert(await wrong.isChecked()&&await wrong.isEnabled(),'Try again keeps the earlier choice');
   assert.match(await page.locator('#qf label.opt.wrong .mark').innerText(),/Not this one/);
   // Unlimited attempts: a second wrong answer shows the same screen.
   await choose(page,'Cell wall').catch(async()=>{await wrong.focus();});
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   assert.match(await page.locator('#fb').innerText(),/^Not quite\./);assert.equal(await page.locator('#qf label.opt.right').count(),0);
   await page.clock.fastForward(50);assert(await page.locator('#idk').isVisible(),'Show answer follows two wrong attempts, Hint and the wait');
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   const right=await choose(page,'Nucleus');
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   await page.locator('#fb [data-learning-feedback="corrected"]').waitFor();
   assert(await right.isChecked());assert.equal(await page.locator('#qf label.opt.right').count(),1);
   await page.getByRole('button',{name:'Continue',exact:true}).press('Enter');
   if(await page.locator('#rtgo').count())await page.locator('#rtgo').press('Enter');
   assert.match(await page.locator('#qf h1').innerText(),/An earlier question/,'the question returns at the end');
   assert.equal(await page.locator('#qf label.opt.right,#qf label.opt.wrong').count(),0,'the returned question starts unmarked');
   assert.deepEqual(errors,[]);await page.close();
  }
  // 2. Attempt first, then Hint: Show answer waits 10 seconds after Hint, reveals the answer, and the question returns.
  {
   const {page,errors}=await open(width,mcq);
   await choose(page,'Cell membrane');
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   await page.clock.fastForward(30000);
   assert(await page.locator('#idk').isHidden(),'two wrong attempts alone do not offer Show answer');
   await page.locator('#hint').press('Enter');
   assert(await page.locator('#fb').isHidden()&&await page.locator('#hintbox').isVisible(),'Hint returns to the question with the hint open');
   await page.clock.fastForward(9000);assert(await page.locator('#idk').isHidden(),'Show answer still waits 9 seconds after Hint');
   await page.clock.fastForward(1500);assert(await page.locator('#idk').isVisible(),'Show answer appears 10 seconds after Hint');
   await page.locator('#idk').press('Enter');
   assert.match(await page.locator('#fb').innerText(),/Nucleus/,'Show answer gives the correct answer with its explanation');
   assert.equal(await page.locator('#fb [data-learning-feedback]').count(),0,'a shown answer is not praised as checked');
   await page.locator('#act').press('Enter');
   if(await page.locator('#rtgo').count())await page.locator('#rtgo').press('Enter');
   assert.match(await page.locator('#qf h1').innerText(),/An earlier question/,'a question whose answer was shown returns');
   assert.deepEqual(errors,[]);await page.close();
  }
  // 3. Other question types keep the present behaviour: Show answer needs Hint and the wait only, and a wrong attempt shows the answer.
  {
   const {page,errors}=await open(width,twoPart);
   await hintAfterTenSeconds(page);
   await page.locator('#hint').press('Enter');
   await page.clock.fastForward(9000);assert(await page.locator('#idk').isHidden());
   await page.clock.fastForward(1500);assert(await page.locator('#idk').isVisible(),'no attempt is needed where a checked attempt already reveals the answer');
   await page.locator('#qf input[name="a"]').first().focus();await page.keyboard.press('Space');
   await page.locator('#act').press('Enter');await page.locator('#p2').waitFor({state:'visible'});
   await page.locator('#qf input[name="b"][value="3"]').focus();await page.keyboard.press('Space');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.equal(await page.getByRole('button',{name:'Try again',exact:true}).count(),0,'two-part questions keep Continue');
   assert(await page.locator('#qf label.opt.right').count()>0,'the answer is shown after a wrong attempt');
   assert.deepEqual(errors,[]);await page.close();
  }
 }
 console.log('A-level Revise controls: silent 10 s Hint wait, gated Show answer, Try again with the answer concealed, and returning questions passed at 320/1280px.');
}finally{await browser.close();site.server.close();}
