import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

const source=readFileSync('public/alevel/index.html','utf8');
const teachingPredicate=source.match(/function topicLessonRestorable\(L\)\{[^\n]+/)[0];
assert.doesNotMatch(teachingPredicate,/pass6|ebeyond/,'teaching navigation is not expanded');
const courseKey='keystone-aqa-alevel-biology-v1';
const savedBest={'a1:sugars':{FH:87,checkedIndependent:{FH:87}}};
const saved={tier:'FH',tierSet:true,big:false,guided:false,sound:false,best:savedBest,slop:{}};
const lessons=[
 {route:'a6-pass6',warm:'From GCSE: what is the junction between two neurones called?',warmAnswer:'A synapse',
  secondAnswer:'Vesicles fusing with the presynaptic membrane',
  target:'The company says the trial',wrong:'41 of 60 is over two thirds of the patients, so this proves the toxin works',
  correct:'The passage does not report a placebo group, so the result alone cannot show the cause',why:/does not say whether a placebo group was used/i},
 {route:'p3w-ebeyond',warm:'When should you start adding beyond-spec knowledge to essays?',warmAnswer:'Only once the five checks are secure',
  secondAnswer:'Acetylcholine is hydrolysed more slowly, so it can stimulate receptors for longer',
  target:'Using card 1: how can nerve agents',wrong:'Nerve agents block acetylcholine receptors, so no depolarisation can occur at all',
  correct:'Acetylcholine is hydrolysed more slowly, so it can stimulate receptors for longer',why:/effect on contraction depends on the conditions/i}
];

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
const errors=[];
async function newPage(width,random){
 const context=await browser.newContext({viewport:{width,height:850},reducedMotion:'no-preference'});
 if(random!=null)await context.addInitScript(value=>{Math.random=()=>value;},random);
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
 await page.goto(`${base}/alevel/`);
 await page.evaluate(({key,data})=>localStorage.setItem(key,JSON.stringify(data)),{key:courseKey,data:saved});
 await page.reload();
 return {context,page};
}
async function preservedProgress(page){
 const stored=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),courseKey);
 assert.deepEqual(stored.best['a1:sugars'],savedBest['a1:sugars'],'unrelated saved course progress remains intact');
}
async function answer(page,text){
 const input=page.locator('#qf').getByText(text,{exact:true}).locator('..').locator('input');
 await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());return input;
}
async function openLesson(page,route){
 await page.goto(`${base}/alevel/#lesson-${route}`);
 if(await page.locator('#go').count())await page.locator('#go').press('Enter');
 await page.locator('#qf legend').waitFor();
}
async function check(page){await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});}
async function next(page){await page.locator('#act').press('Enter');}
async function expectQuestion(page,part){await page.locator('#qf legend').filter({hasText:part}).waitFor();}
async function noOverflow(page){
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'page fits the viewport');
 const bad=await page.locator('#qf legend,#qf label,#fb').evaluateAll(nodes=>nodes.filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.innerText));
 assert.deepEqual(bad,[],'question and feedback fit their containers');
}
async function browserBack(page,part){
 await page.goBack();await expectQuestion(page,part);
}
async function skipUntil(page,part){
 for(let i=0;i<100;i++){
  if(await page.locator('#rtgo').count()){await page.locator('#rtgo').press('Enter');continue;}
  assert(await page.locator('#qf').count(),`lesson ended before ${part}`);
  if(await page.locator('#qf legend').filter({hasText:part}).isVisible()&&await page.locator('#fb').isHidden())return;
  if(await page.locator('#fb').isVisible()){await next(page);continue;}
  await page.locator('#idk').press('Enter');await next(page);
 }
 assert.fail(`retry not reached: ${part}`);
}
async function revealToFinish(page){
 for(let i=0;i<100;i++){
  if(await page.locator('#rtgo').count()){await page.locator('#rtgo').press('Enter');continue;}
  if(!(await page.locator('#qf').count()))return;
  if(await page.locator('#fb').isHidden()){
   await page.locator('#idk').press('Enter');
  }
  await next(page);
 }
 assert.fail('lesson did not finish');
}
async function saveDraft(page){
 const num=page.locator('#numin');
 if(await num.count()){await num.fill('12.5');return {kind:'num',value:'12.5'};}
 const input=page.locator('#qf input[type="radio"]:not(:disabled)').first();
 assert(await input.count(),'quick check has an editable response');
 const name=await input.getAttribute('name'),value=await input.getAttribute('value');
 await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());return {kind:'radio',name,value};
}
async function assertDraft(page,draft){
 assert(await page.locator('#fb').isHidden(),'draft is still unchecked');
 if(draft.kind==='num')assert.equal(await page.locator('#numin').inputValue(),draft.value);
 else assert(await page.locator(`#qf input[name="${draft.name}"][value="${draft.value}"]`).isChecked());
}

async function ordinaryReturns(width,lesson){
 const {context,page}=await newPage(width);
 try{
  await openLesson(page,lesson.route);await expectQuestion(page,lesson.warm);
  const exit=await page.locator('a.exit').getAttribute('href');
  const first=await answer(page,lesson.warmAnswer);
  await page.locator('#qf .q-reteach').press('Enter');await page.goBack();await page.locator('#qf').waitFor();
  await expectQuestion(page,lesson.warm);assert(await first.isChecked());assert(await page.locator('#fb').isHidden());
  await check(page);
  assert(await page.locator('#fb [data-learning-feedback="correct"]').count());
  assert(await page.locator('#fb [data-feedback-animate]').count(),'first success can animate');
  const feedback=await page.locator('#fb').innerText();
  await page.locator('#qf .q-reteach').press('Enter');await page.goBack();await page.locator('#qf').waitFor();
  await expectQuestion(page,lesson.warm);assert(await first.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  assert.equal(await page.locator('#fb [data-feedback-animate]').count(),0,'teaching return does not replay feedback');
  await next(page);await page.locator('#qf legend').waitFor();
  const second=await page.locator('#qf legend').innerText(),draft=await saveDraft(page);
  await page.locator('#qback').press('Enter');await expectQuestion(page,lesson.warm);
  assert(await first.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  assert.equal(await page.locator('#fb [data-feedback-animate]').count(),0,'restored success does not replay');
  assert.equal(await page.locator('a.exit').getAttribute('href'),exit);
  await next(page);assert.equal(await page.locator('#qf legend').innerText(),second);await assertDraft(page,draft);
  await browserBack(page,lesson.warm);
  assert(await first.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  assert.equal(await page.locator('#fb [data-feedback-animate]').count(),0);
  await next(page);assert.equal(await page.locator('#qf legend').innerText(),second);await assertDraft(page,draft);
  await noOverflow(page);await preservedProgress(page);
  await page.screenshot({path:`/tmp/a6-answer-draft-${lesson.route}-${width}.png`,fullPage:true});
  await answer(page,lesson.secondAnswer);await check(page);await next(page);await revealToFinish(page);
  const score=await page.locator('.score').innerText(),m=score.match(/(\d+) of (\d+)/);
  assert(m,'the completed lesson reports its objective score');assert.equal(+m[1],2,'Back and forward do not duplicate an answer');
  const key=lesson.route.replace('-',':'),before=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),courseKey);
  assert.equal(before.best[key].checkedIndependent.FH,Math.round(200/(+m[2])));
  await preservedProgress(page);await page.reload();await preservedProgress(page);
  const after=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),courseKey);
  assert.deepEqual(after.best[key],before.best[key],'new lesson progress survives reload');
 }finally{await context.close();}
}

async function wrongReteachAndRetry(width,lesson){
 const {context,page}=await newPage(width);
 try{
  await findQuestion(page,`${base}/alevel/#lesson-${lesson.route}`,page.locator('#qf legend').filter({hasText:lesson.target}));
  const wrong=await answer(page,lesson.wrong);await check(page);
  // A wrong choice conceals the correct option and its explanation; Try again leads to a corrected attempt.
  const reteach=page.locator('#qf .q-support a.q-reteach'),link=await reteach.getAttribute('href');
  assert.doesNotMatch(await page.locator('#fb').innerText(),lesson.why);assert.equal(await page.locator('#qf label.opt.right').count(),0);
  await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');assert(await wrong.isChecked(),'Try again keeps the earlier choice');
  const fixed=await answer(page,lesson.correct);await page.locator('#act').press('Enter');await page.locator('#fb [data-learning-feedback="corrected"]').waitFor();
  const feedback=await page.locator('#fb').innerText();
  assert.match(feedback,lesson.why);await next(page);await page.locator('#rtgo').waitFor();
  if(lesson.route==='p3w-ebeyond')await browserBack(page,lesson.target);
  else {await page.locator('#qback').press('Enter');await expectQuestion(page,lesson.target);}
  assert(await fixed.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  assert.equal(await reteach.getAttribute('href'),link,'existing teaching link is retained');
  await next(page);await page.locator('#rtgo').waitFor();await page.locator('#rtgo').press('Enter');
  await page.locator('#qf legend').waitFor();
  const quick=await page.locator('#qf legend').innerText(),draft=await saveDraft(page);
  await page.locator('#qback').press('Enter');await expectQuestion(page,lesson.target);
  assert(await fixed.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  await next(page);assert.equal(await page.locator('#qf legend').innerText(),quick);await assertDraft(page,draft);
  await skipUntil(page,lesson.target);
  const retry=await answer(page,lesson.correct);await check(page);
  assert(await retry.isChecked());assert(await page.locator('#fb [data-learning-feedback="corrected"]').count(),'retry is checked as a correction');
  assert.match(await page.locator('#fb').innerText(),lesson.why);
  await noOverflow(page);await preservedProgress(page);
  await page.screenshot({path:`/tmp/a6-answer-retry-${lesson.route}-${width}.png`,fullPage:true});
 }finally{await context.close();}
}

async function numericVariant(width,index){
 const {context,page}=await newPage(width,index===0?0:.999);
 const first=index===0?'calculate the percentage of patients whose pain was less severe':'In a second hypothetical trial, 36 of 48 patients';
 const retry=index===0?'In a second hypothetical trial, 36 of 48 patients':'calculate the percentage of patients whose pain was less severe';
 const expected=index===0?'75':'68.3';
 try{
  await findQuestion(page,`${base}/alevel/#lesson-a6-pass6`,page.locator('#qf legend').filter({hasText:first}));
  const original=await page.locator('#qf legend').innerText();await page.locator('#numin').fill('12.5');
  await page.locator('#qback').press('Enter');await page.locator('#qf legend').waitFor();
  assert(await page.locator('#fb').isVisible(),'the previous checked question is restored');
  await next(page);assert.equal(await page.locator('#qf legend').innerText(),original);
  assert.equal(await page.locator('#numin').inputValue(),'12.5');assert(await page.locator('#fb').isHidden());
  await page.locator('#numin').fill('0');await check(page);
  assert.match(await page.locator('#fb').innerText(),/not quite/i);await next(page);
  await skipUntil(page,retry);
  const rotated=await page.locator('#qf legend').innerText();await page.locator('#numin').fill(expected);
  await page.locator('#qback').press('Enter');assert(await page.locator('#fb').isVisible());
  await next(page);assert.equal(await page.locator('#qf legend').innerText(),rotated);
  assert.equal(await page.locator('#numin').inputValue(),expected);assert(await page.locator('#fb').isHidden());
  await check(page);assert(await page.locator('#fb [data-learning-feedback="corrected"]').count(),'rotated retry is accepted');
  assert.match(await page.locator('#fb').innerText(),index===0?/36 ÷ 48 × 100 = 75%/:/41 ÷ 60 × 100 = 68\.3%/);
  await noOverflow(page);await preservedProgress(page);
  await page.screenshot({path:`/tmp/a6-answer-numeric-${index+1}-${width}.png`,fullPage:true});
 }finally{await context.close();}
}

async function passageChoice(width){
 const {context,page}=await newPage(width),lesson=lessons[0];
 const setPassage=async(open)=>{
  const changed=await page.locator('#psg').evaluate((details,open)=>new Promise(resolve=>{
   if(details.open===open){resolve(details.open);return;}
   details.addEventListener('toggle',()=>resolve(details.open),{once:true});
   details.querySelector('summary').click();
  }),open);
  assert.equal(changed,open);
 };
 try{
  await openLesson(page,lesson.route);await answer(page,lesson.warmAnswer);await check(page);await next(page);
  await page.locator('#psg').waitFor();
  const q2=await page.locator('#qf legend').innerText();
  const chosen=await answer(page,lesson.secondAnswer);await check(page);
  const feedback=await page.locator('#fb').innerText();await next(page);
  await page.locator('#psg').waitFor();
  const q3=await page.locator('#qf legend').innerText(),draft=await saveDraft(page);
  await setPassage(false);await page.locator('#qback').press('Enter');await expectQuestion(page,q2);
  assert.equal(await page.locator('#psg').evaluate(d=>d.open),false,'Back keeps the latest closed passage');
  assert(await chosen.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
  await setPassage(true);await next(page);await expectQuestion(page,q3);
  assert.equal(await page.locator('#psg').evaluate(d=>d.open),true,'forward keeps the latest open passage');
  await assertDraft(page,draft);
  await setPassage(false);await browserBack(page,q2);
  assert.equal(await page.locator('#psg').evaluate(d=>d.open),false,'browser Back keeps the latest passage choice');
  assert(await chosen.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
 }finally{await context.close();}
}

try{
 for(const width of [320,1280]){
  for(const lesson of lessons){await ordinaryReturns(width,lesson);await wrongReteachAndRetry(width,lesson);}
  for(const index of [0,1])await numericVariant(width,index);
  await passageChoice(width);
 }
 assert.deepEqual(errors,[],'no page errors');
 console.log('Topic 6 lesson returns: answers, passage disclosure, browser Back, quick reteach, retries, numeric variants and stored progress passed at 320/1280px.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
