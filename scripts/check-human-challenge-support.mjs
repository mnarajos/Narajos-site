import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";
import { existsSync } from "node:fs";

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const width of [1280,390,320]){
  const page=await browser.newPage({viewport:{width,height:844}});
  try{
   await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});
   await page.addInitScript(()=>{
    const id='warm-f170-cells';
    localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:[id],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()}));
   });
   await page.goto(base+'/human-biology/#challenge/f170/a1');
   const q=await page.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells'));
   const hint=page.getByRole('button',{name:'Hint',exact:true});
   assert(await hint.isVisible()&&await hint.isEnabled());
   assert.equal(await page.locator('[data-k-action="skip"]').count(),0);
   assert(await page.getByRole('link',{name:'Reteach'}).isVisible());
   const radios=page.locator('input[name="kchoice"]');
   const correct=radios.locator(`xpath=self::input[@value="${q.correct}"]`);
   // Show answer needs one checked attempt as well as Hint.
   await page.locator(`input[name="kchoice"]:not([value="${q.correct}"])`).first().check();
   await page.getByRole('button',{name:'Check',exact:true}).click();
   assert.equal(await page.getByRole('heading',{name:'Not quite.'}).count(),1);
   assert.equal(await page.locator('.k-foot-actions [data-k-action="next"]').count(),0,'a wrong answer does not offer Continue');
   assert(await page.locator('.k-foot-actions').getByRole('link',{name:'Reteach'}).isVisible(),'Reteach sits in the action row');
   // Question box layout shared with the other courses (owner decision, 23 December 2026): the main action spans the row; Hint and Reteach share the line under it.
   {const row=await page.locator('.k-foot-actions').evaluate(el=>{const box=s=>{const e=el.querySelector(s);return e&&e.offsetParent?e.getBoundingClientRect().toJSON():null;};return {width:el.getBoundingClientRect().width,main:box('.button.primary'),hint:box('.k-hint-button'),reteach:box('.k-reteach-button')};});
    assert(row.main.width>=row.width-2,'the main action spans the action row');
    assert(row.reteach.y>=row.main.y+row.main.height-1,'Reteach sits under the main action');
    if(row.hint)assert(Math.abs(row.hint.y-row.reteach.y)<4&&Math.abs(row.hint.width-row.reteach.width)<4,'Hint and Reteach share one line at equal width');
    assert(row.reteach.height>=44,'Reteach is at least 44 px to touch');}
   await page.getByRole('button',{name:'Try again',exact:true}).click();
   await correct.check();
   await hint.focus();await page.keyboard.press('Enter');
   assert(await page.locator('[data-hint-content]').isVisible());
   // The hint opens under the help row, beside the button that was pressed (owner decision, 24 December 2026).
   assert(await page.evaluate(()=>document.querySelector('[data-hint-content]').getBoundingClientRect().top>=document.querySelector('.k-foot-actions').getBoundingClientRect().bottom-1),'hint opens under the help row');
   assert(await correct.isChecked(),'selection survives opening Hint');
   const help=page.locator('[data-k-action="help"]');
   assert(await help.isHidden());
   await page.clock.fastForward(9000);assert(await help.isHidden());
   await correct.focus();await page.keyboard.press('Space');
   // This jump needs Playwright 1.57.0 or later: 1.56.1 could lose it and leave Help hidden (see scripts/alevel-test-waits.mjs).
   await page.clock.fastForward(1010);assert(await help.isVisible(),'Help appears once the 10 s wait has passed');
   await help.focus();await page.keyboard.press('Enter');
   assert(await page.locator('[data-help-content]').isVisible());
   assert(await correct.isChecked());
   assert(await page.locator('[data-k-action="continue-help"]').evaluate(el=>el.classList.contains('primary')),'Continue is prominent after Help');
   assert(await page.getByRole('button',{name:'Check',exact:true}).evaluate(el=>el.classList.contains('secondary')),'Check remains available as a secondary action');
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   assert(await page.locator('[data-learning-feedback="correct"]').isVisible());
   assert.match(await page.locator('.k-feedback').innerText(),/Why it works:/);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`width ${width} overflow`);
   assert(await page.getByRole('link',{name:'Reteach'}).isVisible());
  } finally {await page.close();}
 }
 // A wrong check must not expose the model or explanation; retry preserves the selection.
 const page=await browser.newPage();
 try {
  await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});
  await page.addInitScript(()=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['warm-f170-cells','warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})));
  await page.goto(base+'/human-biology/#challenge/f170/a1');
  const q=await page.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells'));
  const wrong=page.locator(`input[name="kchoice"]:not([value="${q.correct}"])`).first();
  const wrongValue=await wrong.getAttribute('value');
  await wrong.check();await page.getByRole('button',{name:'Check',exact:true}).click();
  const feedback=page.locator('.k-feedback');
  assert(await feedback.isVisible());
  assert(!(await feedback.innerText()).includes(q.explain),'incorrect feedback must not show the full explanation');
  assert.equal(await feedback.locator('.k-model').count(),0,'incorrect feedback must not show the expected answer');
  await page.getByRole('button',{name:'Try again',exact:true}).click();
  assert(await page.locator(`input[name="kchoice"][value="${wrongValue}"]`).isChecked());
  await page.getByRole('button',{name:'Hint',exact:true}).click();
  await page.clock.fastForward(10010);
  await page.locator('[data-k-action="help"]').click();
  assert(await page.locator('[data-help-content]').isVisible());
  assert(await page.locator(`input[name="kchoice"][value="${wrongValue}"]`).isChecked(),'Help preserves the draft before continuing');
  await page.locator('[data-k-action="continue-help"]').click();
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
  assert.notEqual(saved.outcomes[0],'independent','viewing Help is not an independent correct answer');
  assert.notEqual(saved.outcomes[0],'supported','viewing Help alone is not a checked correct answer');
  assert.equal(saved.index,1,'Continue after Help advances without Check');
 } finally {await page.close();}
 for(const blocked of [false,true]){
  const reteachPage=await browser.newPage();
  try {
   await reteachPage.addInitScript(()=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['warm-f170-cells','warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})));
   await reteachPage.goto(base+'/human-biology/#challenge/f170/a1');
   const q=await reteachPage.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells'));
   if(blocked)await reteachPage.evaluate(()=>{window.originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('blocked');};});
   await reteachPage.locator(`input[name="kchoice"][value="${q.correct}"]`).check();
   await reteachPage.getByRole('link',{name:'Reteach',exact:true}).click();
   const dialog=reteachPage.locator('#leave-dialog');
   // The box appears only when this device could not save; saved work leaves without it.
   if(blocked){assert(await dialog.isVisible());assert.match(await dialog.innerText(),/could not be saved/i,'leave dialog must report blocked storage');await reteachPage.locator('#leave-confirm').click();}
   else assert(await dialog.isHidden());
   const back=reteachPage.locator('[data-hb-resume]');
   await back.waitFor({state:'visible'});
   await back.click();
   assert(await reteachPage.locator(`input[name="kchoice"][value="${q.correct}"]`).isChecked(),'Reteach round trip preserves the response');
   if(blocked)await reteachPage.evaluate(()=>{Storage.prototype.setItem=window.originalSetItem;});
   await reteachPage.getByRole('button',{name:'Check',exact:true}).click();
   assert(await reteachPage.locator('[data-learning-feedback="correct"]').isVisible());
   const saved=await reteachPage.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
   assert.equal(saved.outcomes[0],'supported','returning from Reteach records supported success');
  } finally {await reteachPage.close();}
 }
 // Cancelling the leave dialog is not a teaching visit and must not change support history.
 {
  const cancelPage=await browser.newPage();
  try {
   await cancelPage.addInitScript(()=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['warm-f170-cells','warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})));
   await cancelPage.goto(base+'/human-biology/#challenge/f170/a1');
   const q=await cancelPage.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells'));
   await cancelPage.locator(`input[name="kchoice"][value="${q.correct}"]`).check();
   await cancelPage.evaluate(()=>{window.originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('blocked');};});
   await cancelPage.getByRole('link',{name:'Reteach',exact:true}).click();
   // With saving blocked the box appears; staying is not a teaching visit.
   assert(await cancelPage.locator('#leave-dialog').isVisible());
   await cancelPage.locator('#leave-stay').click();
   await cancelPage.evaluate(()=>{Storage.prototype.setItem=window.originalSetItem;});
   assert(await cancelPage.locator(`input[name="kchoice"][value="${q.correct}"]`).isChecked());
   await cancelPage.getByRole('button',{name:'Check',exact:true}).click();
   const saved=await cancelPage.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
   assert.equal(saved.outcomes[0],'independent','cancelling Reteach does not count as opening teaching');
  } finally {await cancelPage.close();}
 }
 // A future question with no usable authored cue must identify that gap, not eliminate an option.
 {
  const fallbackPage=await browser.newPage();
  try {
   await fallbackPage.clock.install({time:new Date('2026-01-01T12:00:00Z')});
   await fallbackPage.addInitScript(()=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['warm-f170-cells','warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})));
   await fallbackPage.goto(base+'/human-biology/#challenge/f170/a1');
   await fallbackPage.evaluate(()=>{const q=window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells');delete q.hintCue;q.hints=[];});
   const choiceCount=await fallbackPage.locator('input[name="kchoice"]:enabled').count();
   await fallbackPage.getByRole('button',{name:'Hint',exact:true}).click();
   assert.match(await fallbackPage.locator('[data-hint-content]').innerText(),/question-specific hint is not available/i);
   assert.equal(await fallbackPage.locator('input[name="kchoice"]:enabled').count(),choiceCount,'fallback must not eliminate choices');
   assert(!/rule[ds]? out|eliminat/i.test(await fallbackPage.locator('[data-hint-content]').innerText()));
   await fallbackPage.clock.fastForward(10010);
   assert(await fallbackPage.locator('[data-k-action="help"]').isHidden(),'Show answer still needs a checked attempt after the fallback notice');
   const correct=await fallbackPage.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells').correct);
   await fallbackPage.locator(`input[name="kchoice"][value="${correct}"]`).check();
   await fallbackPage.getByRole('button',{name:'Check',exact:true}).click();
   const saved=await fallbackPage.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
   assert.equal(saved.outcomes[0],'independent','opening only the missing-hint notice does not count as support');
  } finally {await fallbackPage.close();}
 }
 // Hint offers reviewed, contextual word support without disclosing the answer.
 {
  const vocabPage=await browser.newPage();
  try {
   await vocabPage.addInitScript(()=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:['endo-neuron','warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})));
   await vocabPage.goto(base+'/human-biology/#challenge/f170/a1');
   const term=vocabPage.locator('.context-vocabulary-term[data-vocabulary-term="aaq-neurone"]');
   assert.equal(await term.count(),0,'contextual vocabulary stays closed until Hint');
   await vocabPage.getByRole('button',{name:'Hint',exact:true}).click();
   assert(await term.isVisible(),'Hint makes the relevant vocabulary term available');
   await term.focus();await vocabPage.keyboard.press('Enter');
   const panel=vocabPage.locator('.vocabulary-panel');
   assert(await panel.isVisible(),'vocabulary definition is keyboard accessible');
   assert.match(await panel.innerText(),/specialised cell that carries electrical impulses/i);
   assert(!/motor neurone|sensory neurone/i.test(await panel.innerText()),'definition does not disclose the answer');
  } finally {await vocabPage.close();}
 }
 for(const [id,expected,forbidden] of [
  ['p-micro-virus-foundation',/virus.*outer coat/i,/protein/i],
  ['p-endo-reflex-arc-foundation',/beginning.*pathway/i,/detect.*stimulus|stimulus.*detect/i],
  ['p-micro-culture-phases-foundation',/one division.*bacterium/i,/population.*death|two daughter/i],
  ['p-cell-stage-metaphase-foundation',/each new cell.*functions/i,/chromatid|complete set/i],
  ['p-health-bp-repeat-foundation',/body system.*blood-pressure cuff/i,/conditions.*compar|pressure in arteries/i]
 ]){
  const cuePage=await browser.newPage();
  try {
   await cuePage.addInitScript(id=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:[id,'warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})),id);
   await cuePage.goto(base+'/human-biology/#challenge/f170/a1');
   await cuePage.getByRole('button',{name:'Hint',exact:true}).click();
   const cue=await cuePage.locator('[data-hint-content]').innerText();
   assert.match(cue,expected,`${id} hint is relevant to its foundation question`);
   assert.doesNotMatch(cue,forbidden,`${id} hint must not give away the answer`);
  } finally {await cuePage.close();}
 }
 for(const id of ['warm-f170-cells','cell-organoid','phys-peakflow-technique']){
  const casePage=await browser.newPage();
  try {
   await casePage.clock.install({time:new Date('2026-01-01T12:00:00Z')});
   await casePage.addInitScript(id=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:[id,'warm-f170-cells'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})),id);
   await casePage.goto(base+'/human-biology/#challenge/f170/a1');
   if(id==='warm-f170-cells'){
    // Show answer needs one checked attempt as well as Hint.
    const right=await casePage.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells').correct);
    await casePage.locator(`input[name="kchoice"]:not([value="${right}"])`).first().check();
    await casePage.getByRole('button',{name:'Check',exact:true}).click();
    await casePage.getByRole('button',{name:'Try again',exact:true}).click();
    await casePage.getByRole('button',{name:'Hint',exact:true}).click();
    await casePage.clock.fastForward(10010);
    await casePage.locator('[data-k-action="help"]').click();
    await casePage.locator('[data-k-action="continue-help"]').click();
    const saved=await casePage.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
    assert.equal(saved.outcomes[0],'revealed','Help without Check records a reveal, not a correct response');
    assert.equal(saved.index,1);
   } else if(id==='cell-organoid'){
    await casePage.locator('#k-written').fill('An organoid does not contain the entire body.');
    await casePage.getByRole('button',{name:'Review answer',exact:true}).click();
    assert(await casePage.locator('.k-review-criteria').isVisible(),'written answers retain intentional self-review');
    assert.equal(await casePage.locator('[data-learning-feedback="correct"]').count(),0);
   } else {
    await casePage.getByRole('button',{name:'Hint',exact:true}).click();
    const hint=(await casePage.locator('[data-hint-content]').innerText()).toLowerCase();
    assert(!/tight seal|seal around|strong.{0,10}rapid|blow hard and fast/.test(hint),'peak-flow hint must not disclose the correct actions');
   }
  } finally {await casePage.close();}
 }
 // Graded support on a written question: Hint, then Another hint, then Sentence starters; the frame never appears before the hints.
 {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  try{
   await page.addInitScript(()=>{
    localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a2',route:'challenge/f170/a2',queue:['phys-ecg-explanation'],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()}));
   });
   await page.goto(base+'/human-biology/#challenge/f170/a2');
   await page.getByRole('button',{name:'Hint',exact:true}).click();
   assert.equal(await page.locator('[data-hint-content] p').count(),1,'first Hint shows one hint');
   assert.equal(await page.locator('.k-frame').count(),0,'no sentence starters on the first Hint');
   await page.getByRole('button',{name:'Another hint',exact:true}).click();
   await page.getByRole('button',{name:'Another hint',exact:true}).click();
   assert.equal(await page.locator('[data-hint-content] p:not(.k-frame-title)').count(),3,'three graded hints');
   assert.equal(await page.locator('.k-frame').count(),0,'sentence starters wait until the hints are used');
   await page.getByRole('button',{name:'Sentence starters',exact:true}).click();
   assert((await page.locator('.k-frame li').count())>=2,'sentence starters listed');
   assert.equal(await page.locator('[data-k-action="hint"]').count(),0,'no more hint buttons once everything is shown');
  } finally {await page.close();}
 }
 // Long Learn pages: contents list, rules between topics and a way back, without leaving the lesson route.
 {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  try{
   await page.goto(base+'/human-biology/#catchup/f171/2.1');
   await page.waitForSelector('.hb-contents');
   const links=page.locator('.hb-contents a');
   assert((await links.count())>=6,'contents lists the reading sections');
   assert.equal(await page.locator('hr.hb-seq-rule').count(),(await links.count())-1,'one rule between topics');
   assert.equal(await page.locator('[data-hb-back-to-contents]').count(),(await links.count())-1,'one way back per topic');
   await links.nth(4).click();
   assert.equal(await page.evaluate(()=>location.hash),'#catchup/f171/2.1','contents links keep the lesson route');
   await page.locator('[data-hb-back-to-contents]').nth(3).click();
   assert.equal(await page.evaluate(()=>location.hash),'#catchup/f171/2.1','back link keeps the lesson route');
   await page.goto(base+'/human-biology/#catchup/f170/1.1.3');
   await page.waitForSelector('main h1');
   assert.equal(await page.locator('.hb-contents').count(),0,'short lessons get no contents list');
   // Lesson questions share the question box layout: the main action spans the box, on phones and computers.
   for(const width of [390,1280]){
    await page.setViewportSize({width,height:844});
    await page.goto(base+'/human-biology/#catchup/f170/1.1.1');
    await page.locator('.hb-seq-card .hb-controls').first().waitFor();
    const narrow=await page.evaluate(()=>[...document.querySelectorAll('.hb-seq-card .hb-controls > .primary, .et-human .et-row:not(.et-nav) > .primary')]
     .filter(b=>b.offsetWidth).map(b=>b.offsetWidth-b.parentElement.clientWidth).filter(gap=>gap<-2).length);
    assert.equal(narrow,0,'every visible Check spans its question box at '+width+'px');
   }
  } finally {await page.close();}
 }
 console.log('Human challenge support passed: direct route, immediate Hint, timed Help, retry, honest Help continuation, keyboard, checked praise, Reteach and phone layouts.');
} finally {await browser.close();server.close();}
