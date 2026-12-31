import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
try {
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const concept of ['muscle','sliding','sliding2']) {
  for(const route of ['catchup','lesson']) {
   await page.goto(`${base}/alevel/#${route}-a6-${concept}`);
   // On the Learn page the model is the "Simulation" link in the "More:" line.
   const link=page.locator('main a[href="/alevel/muscle-contraction/"]').first();await link.waitFor();
   assert.equal(await link.getAttribute('href'),'/alevel/muscle-contraction/');
   assert.equal(await link.getAttribute('target'),'_blank');
  }
 }
 await page.goto(base+'/teaching/simulations/');
 assert.equal(await page.getByRole('link',{name:/Muscle contraction/}).getAttribute('href'),'/alevel/muscle-contraction/');
 await page.goto(base+'/alevel/muscle-contraction/');
 await page.getByRole('heading',{name:/Muscle contraction: from nerve impulse/}).waitFor();
 await page.locator('#tasks [data-act="adv"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Predict: the impulse arrives/);
 await page.locator(".model-options summary").click();
 await page.locator('input[name="spd"][value="fast"]').locator('..').click();
 await page.locator(".model-options summary").click();
 for(let i=0;i<3;i++){await page.locator('#snext').click();await page.waitForFunction(()=>!window.__mc.A.play,null,{timeout:10000});}
 assert.equal(await page.evaluate(()=>window.__mc.A.k),3);
 assert((await page.evaluate(()=>window.__mc.runs())).some(r=>r.s.ev==='A3'));
 assert.equal(await page.locator('#asvg path.i-ach').count(),9);
 assert.equal(await page.locator('#asvg .i-acetate, #asvg .i-cho').count(),0);
 // Trace both hydrolysis products through the actual drawn step sequence.
 const products=()=>page.evaluate(()=>({
  choline:[...document.querySelectorAll('#asvg circle.i-cho')].map(e=>({x:+e.getAttribute('cx'),y:+e.getAttribute('cy')})),
  acetate:[...document.querySelectorAll('#asvg rect.i-acetate')].map(e=>({x:+e.getAttribute('x')+(+e.getAttribute('width'))/2,y:+e.getAttribute('y')+(+e.getAttribute('height'))/2}))
 }));
 await page.evaluate(()=>window.__mc.aStepTo(8,.5));const start=await products();
 await page.evaluate(()=>window.__mc.aStepTo(8,1));const end=await products();
 assert.equal(start.choline.length,9);assert.equal(start.acetate.length,9);
 assert.equal(end.choline.length,9);assert.equal(end.acetate.length,9);
 end.choline.forEach((p,i)=>{assert(p.y<127);assert(p.y<start.choline[i].y);});
 end.acetate.forEach((p,i)=>{assert(p.y>=140);assert(Math.abs(p.x-start.acetate[i].x)>25);});
 await page.evaluate(()=>window.__mc.aStepTo(9,1));const next=await products();
 assert.deepEqual(next,end);
 await page.evaluate(()=>window.__mc.aStepTo(8,1));
 assert.match(await page.locator('#scap').innerText(),/Choline can be taken back into the neurone and reused to make ACh/);
 assert.match(await page.locator('#scap').innerText(),/acetate spreads into the surrounding fluid/);
 assert.doesNotMatch(await page.locator('#scap').innerText(),/products diffuse back/);
 assert.match(await page.locator('#fA .key').innerText(),/Intact ACh.*Choline → neurone.*Acetate → fluid/s);
 assert.match(await page.locator('#asvg').getAttribute('aria-label'),/choline can return.*acetate moves into the surrounding fluid/i);
 await page.reload();
 assert((await page.evaluate(()=>window.__mc.runs())).some(r=>r.s.ev==='A3'));
 await page.locator('#nav [data-area="revise"]').click();
 await page.locator('.otext').getByText('The I-band',{exact:true}).click();
 await page.locator('#tasks [data-act="check"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Spot on!/);
 await page.reload();
 assert.match(await page.locator('#tasks').innerText(),/Spot on!/);
 await page.locator('#nav [data-area="challenge"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Rigor mortis/);
 await page.getByRole('radio',{name:/Ca²⁺ exposes binding sites so heads attach/}).check();
 await page.locator('#task-h1 [data-act="check"]').click();
 await page.locator('#task-h1 [data-act="adv"]').click();
 const inhibitor=page.locator('#task-h2');
 assert.match(await inhibitor.innerText(),/mammalian neuromuscular junction/);
 assert.equal(await inhibitor.getByRole('radio').count(),3);
 await inhibitor.getByRole('radio',{name:/No ACh is released/}).check();
 await inhibitor.getByRole('button',{name:'Check',exact:true}).click();
 assert.match(await inhibitor.innerText(),/does not necessarily prevent ACh release/);
 assert.equal(await inhibitor.locator('.fb.bad.new').evaluate(el=>getComputedStyle(el).animationName),'none');
 await inhibitor.getByRole('button',{name:'Try this one again'}).click();
 await inhibitor.getByRole('radio',{name:/Ca²⁺ cannot be pumped back/}).check();
 await inhibitor.getByRole('button',{name:'Check',exact:true}).click();
 assert.match(await inhibitor.innerText(),/named target is acetylcholinesterase, not the SR calcium pump/);
 await inhibitor.getByRole('button',{name:'Try this one again'}).click();
 await page.setViewportSize({width:320,height:800});
 const correct=inhibitor.getByRole('radio',{name:/ACh is hydrolysed more slowly/});
 await correct.scrollIntoViewIfNeeded();await correct.focus();await page.keyboard.press('Space');
 assert(await correct.isChecked());
 await inhibitor.getByRole('button',{name:'Check',exact:true}).click();
 assert.match(await inhibitor.innerText(),/prolong depolarisation/);
 assert.match(await inhibitor.innerText(),/does not prove that the muscle keeps contracting/);
 assert.equal(await inhibitor.locator('.fb.good.new').evaluate(el=>getComputedStyle(el).animationName),'none');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.reload();
 assert.match(await page.locator('#task-h2').innerText(),/does not prove that the muscle keeps contracting/);
 assert.equal(await page.evaluate(()=>window.__mc.st().res.h2),'sup');
 await page.setViewportSize({width:1280,height:900});
 await page.locator('#vlive [data-v="A"]').click();
 const neuron=page.getByRole('button',{name:'Stimulate the motor neurone: one impulse'});
 assert(await neuron.isVisible());
 await neuron.focus(); await page.keyboard.press('Enter');
 // State updates before the next animation frame paints the impulse.
 await page.waitForFunction(()=>{
  const pulse=document.querySelector('#asvg .a-ap');
  return window.__mc.BL().aps.length>0 && pulse && getComputedStyle(pulse).stroke==='rgb(255, 228, 77)';
 },null,{timeout:5000});
 const firstCount=await page.evaluate(()=>window.__mc.BL().aps.length);
 await neuron.click();
 assert((await page.evaluate(()=>window.__mc.BL().aps.length))>firstCount);
 // In the live animation, only choline crosses into the terminal; acetate stays outside.
 await page.waitForFunction(()=>[...document.querySelectorAll('#asvg g')].some(g=>{
  const choline=g.querySelector('circle.i-cho'),acetate=g.querySelector('rect.i-acetate');
  if(!choline||!acetate)return false;
  return +choline.getAttribute('cy')<127&&+acetate.getAttribute('y')+(+acetate.getAttribute('height'))/2>=140&&+g.getAttribute('opacity')>=.9;
 }),null,{timeout:5000});
 await page.locator('#lone').click();
 await page.waitForFunction(()=>window.__mc.BL().aps.length>0,null,{timeout:5000});
 assert.match(await page.locator('#chart').getAttribute('aria-label'),/Attached cross-bridges/);
 assert.match(await page.locator('.chartfig').innerText(),/Attached cross-bridges/);
 assert.doesNotMatch(await page.locator('.chartfig').innerText(),/attached \(force\)/i);
 assert.match(await page.locator('.chartfig').innerText(),/count does not show force or cycling/);
 // Keep firing, remove ATP and wait for the existing heads to settle into rigor.
 await page.locator('#vlive [data-v="BC"]').click();
 await page.locator('input[name="fmode"][value="high"]').locator('..').click();
 await page.locator('#lfree').check();
 await page.waitForFunction(()=>window.__mc.BL().nA>0,null,{timeout:30000});
 await page.locator('input[name="atp"][value="off"]').locator('..').click();
 await page.waitForFunction(()=>{const s=window.__mc.BL();return s.locked&&s.nA>0&&s.nS===0&&s.ev.rigor;},null,{timeout:30000});
 assert.match(await page.locator('#chain').innerText(),/locked heads cannot detach without ATP/);
 assert.match(await page.locator('#lmsg').innerText(),/new cycles need ATP/);
 const rigor=await page.evaluate(()=>({attached:window.__mc.BL().nA,length:window.__mc.BL().s}));
 await page.waitForTimeout(800);
 const held=await page.evaluate(()=>({attached:window.__mc.BL().nA,length:window.__mc.BL().s,strokes:window.__mc.BL().nS}));
 assert.equal(held.attached,rigor.attached); assert.equal(held.length,rigor.length); assert.equal(held.strokes,0);
 await page.locator('#lfree').uncheck();
 await page.locator('input[name="atp"][value="on"]').locator('..').click();
 await page.waitForFunction(()=>!window.__mc.BL().locked,null,{timeout:15000});
 await page.locator('#vlive [data-v="A"]').click();
 await page.locator('#lplay').click();
 assert.match(await page.locator('#lplay').innerText(),/Play/);
 await page.setViewportSize({width:320,height:800});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert(await page.evaluate(()=>[...document.querySelectorAll('.top-inner a,#nav button')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.width>=44&&r.height>=44;})));
 assert(await page.evaluate(()=>document.querySelector('#fA').getBoundingClientRect().top < document.querySelector('#tasks').getBoundingClientRect().top));
 const key=page.locator('#fA .key');await key.scrollIntoViewIfNeeded();
 const overlap=await page.evaluate(()=>Math.max(0,document.querySelector('#fA .key').getBoundingClientRect().bottom-document.querySelector('#livebox').getBoundingClientRect().top+20));
 if(overlap)await page.evaluate(y=>window.scrollBy(0,y),overlap);
 assert(await page.evaluate(()=>{const k=document.querySelector('#fA .key').getBoundingClientRect(),b=document.querySelector('#livebox').getBoundingClientRect();return k.top>=0&&k.bottom<=innerHeight&&k.bottom<=b.top;}));
 await page.addScriptTag({content:axe.source});
 const audit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
 assert.deepEqual(audit,[]);
 await page.emulateMedia({colorScheme:"dark"});
 await page.waitForTimeout(300);
 const darkAudit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
 assert.deepEqual(darkAudit,[]);assert.deepEqual(errors,[]);
 // Keep normal feedback animations when the user has not requested reduced motion.
 const motion=await browser.newPage({reducedMotion:'no-preference'});
 await motion.goto(base+'/alevel/muscle-contraction/');
 await motion.locator('#nav [data-area="challenge"]').click();
 const rigorTask=motion.locator('#task-h1');
 await rigorTask.getByRole('radio',{name:/Without ATP, all the heads detach/}).check();
 await rigorTask.getByRole('button',{name:'Check',exact:true}).click();
 assert.equal(await rigorTask.locator('.fb.bad.new').evaluate(el=>getComputedStyle(el).animationName),'nudge');
 await rigorTask.getByRole('button',{name:'Try this one again'}).click();
 await rigorTask.getByRole('radio',{name:/Ca²⁺ exposes binding sites so heads attach/}).check();
 await rigorTask.getByRole('button',{name:'Check',exact:true}).click();
 assert.equal(await rigorTask.locator('.fb.good.new').evaluate(el=>getComputedStyle(el).animationName),'pop');
 await motion.close();
 // Enlarged text must wrap the header and route buttons without hiding their controls.
 const largeContext=await browser.newContext({viewport:{width:320,height:900},reducedMotion:'reduce',colorScheme:'dark',hasTouch:true});
 const large=await largeContext.newPage();await large.goto(base+'/alevel/muscle-contraction/');
 await large.addStyleTag({content:'html {font-size:150%}'});
 const largeFits=()=>large.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.top-inner a,#nav button')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.width>=44&&r.height>=44;}));
 assert(await largeFits());
 const challenge=large.locator('#nav [data-area="challenge"]');await challenge.focus();await large.keyboard.press('Enter');
 assert.equal(await challenge.getAttribute('aria-current'),'page');assert(await largeFits());
 await large.getByRole('radio',{name:/Ca²⁺ exposes binding sites so heads attach/}).tap();
 await large.locator('#task-h1 [data-act="check"]').tap();
 assert.match(await large.locator('#task-h1 .fb.good').innerText(),/without ATP they cannot detach/);
 await large.locator('#task-h1 [data-act="adv"]').tap();
 const longTask=large.locator('#task-h2');
 const textFits=selector=>large.evaluate(selector=>{
  const parent=document.querySelector(selector),box=parent.getBoundingClientRect(),walker=document.createTreeWalker(parent,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){if(!node.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(node);
   for(const r of range.getClientRects())if(r.left<box.left-1||r.right>Math.min(box.right,innerWidth)+1)return false;}
  return parent.scrollWidth<=parent.clientWidth+1;
 },selector);
 assert(await largeFits());assert(await textFits('#task-h2 legend'));
 assert(await large.evaluate(()=>[...document.querySelectorAll('#task-h2 .opt')].every(e=>e.getBoundingClientRect().height>=44)));
 assert(await large.evaluate(()=>['hydrolysed','stimulate'].every(word=>{
  const span=[...document.querySelectorAll('#task-h2 .otext')].find(e=>e.textContent.includes(word)),node=span.firstChild,start=node.textContent.indexOf(word),range=document.createRange();
  range.setStart(node,start);range.setEnd(node,start+word.length);return range.getClientRects().length===1;
 })));
 await longTask.getByRole('radio',{name:/Ca²⁺ cannot be pumped back/}).tap();
 await longTask.getByRole('button',{name:'Check',exact:true}).tap();
 assert.match(await longTask.locator('.fb.bad').innerText(),/acetylcholinesterase/);
 assert(await largeFits());assert(await textFits('#task-h2 legend'));assert(await textFits('#task-h2 .fb.bad'));
 await longTask.getByRole('button',{name:'Try this one again'}).tap();
 const largeCorrect=longTask.getByRole('radio',{name:/ACh is hydrolysed more slowly/});await largeCorrect.focus();await large.keyboard.press('Space');
 const largeCheck=longTask.getByRole('button',{name:'Check',exact:true});await largeCheck.focus();await large.keyboard.press('Enter');
 assert.match(await longTask.locator('.fb.good').innerText(),/prolong depolarisation/);assert(await largeFits());assert(await textFits('#task-h2 .fb.good'));
 await largeContext.close();
 // A result saved before the wording change still refers to the same keyed option.
 const saved=await browser.newPage();
 await saved.addInitScript(()=>localStorage.setItem('nj-muscle-v1',JSON.stringify({st:{area:'challenge',sec:5,res:{h1:'ind',h2:'ind'},adv:{h1:true},pick:{'h2:0':0}},runs:[],cid:0})));
 await saved.goto(base+'/alevel/muscle-contraction/');
 assert(await saved.locator('#task-h2').getByRole('radio',{name:/ACh is hydrolysed more slowly/}).isChecked());
 assert.match(await saved.locator('#task-h2').innerText(),/prolong depolarisation/);
 assert.equal(await saved.evaluate(()=>window.__mc.st().res.h2),'ind');
 await saved.close();
 const blocked=await browser.newPage();await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw Error('blocked');};});
 await blocked.goto(base+'/alevel/muscle-contraction/');assert(await blocked.locator('#save-warning').isVisible());await blocked.close();
 // Explicit route URLs override the saved area without clearing answers/runs.
 for(const width of [320,1280]){
  const direct=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await direct.goto(base+'/alevel/muscle-contraction/');
  await direct.evaluate(()=>{const state=window.__mc.st();state.area='learn';state.sec=0;state.txt.h6='Keep this explanation';});
  await direct.goto(base+'/alevel/muscle-contraction/?route=challenge');
  await direct.getByRole('heading',{name:'Challenge: unfamiliar situations',exact:true}).waitFor();
  assert.equal(await direct.locator('#nav [aria-current="page"]').innerText(),'Challenge');
  assert.equal(await direct.evaluate(()=>document.activeElement.tagName),'H2');
  assert(await direct.locator('#tasks h2').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}));
  const task=direct.locator('#task-h1');
  await task.getByRole('radio',{name:/Without ATP, all the heads detach/}).check();
  await task.getByRole('button',{name:'Check',exact:true}).click();
  assert(await task.locator('.fb.bad').isVisible());
  await task.getByRole('button',{name:'Try this one again'}).click();
  await task.getByRole('radio',{name:/Ca²⁺ exposes binding sites/}).check();
  await task.getByRole('button',{name:'Check',exact:true}).click();
  assert(await task.locator('.fb.good').isVisible());
  await direct.reload();assert(await direct.locator('#task-h1 .fb.good').isVisible());
  assert.equal(await direct.evaluate(()=>window.__mc.st().txt.h6),'Keep this explanation');
  assert(await direct.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await direct.screenshot({path:`/tmp/muscle-direct-${width}.png`,fullPage:true});
  for(const concept of ['muscle','sliding','sliding2']){
   await direct.goto(base+'/alevel/#lesson-a6-'+concept);await direct.locator('#qf').waitFor();
   // Muscle structure begins with diagram labelling; the two sliding lessons use MCQs.
   let chosen=null;
   if(concept!=='muscle'){
    const radios=direct.locator('#qf input[type="radio"]'),groups=new Set();
    for(const radio of await radios.all()){const group=await radio.getAttribute('name');if(!groups.has(group)){await radio.press("Space");groups.add(group);}}
    chosen=await direct.locator('#qf input:checked').evaluateAll(inputs=>inputs.map(input=>input.value));
   }
   const link=direct.locator('main a[href*="/muscle-contraction/?route=challenge"]').first();
   assert.equal(await link.getAttribute('target'),'_blank');
   const popupPromise=direct.waitForEvent('popup');await link.click();const popup=await popupPromise;
   await popup.locator('#nav [aria-current="page"]').waitFor();
   assert.equal(await popup.locator('#nav [aria-current="page"]').innerText(),'Challenge');
   await popup.close();
   await direct.locator('#qf').waitFor();if(chosen!==null)assert.deepEqual(await direct.locator('#qf input:checked').evaluateAll(inputs=>inputs.map(input=>input.value)),chosen);
   if(concept!=='muscle'){
    await direct.locator('#act').click();
    await direct.locator('#fb').waitFor();
    const feedback=await direct.locator('#fb').innerText();
    const reviewedPopupPromise=direct.waitForEvent('popup');await link.click();const reviewedPopup=await reviewedPopupPromise;
    await reviewedPopup.locator('#tasks h2').waitFor();await reviewedPopup.close();
    assert.equal(await direct.locator('#fb').innerText(),feedback);
    assert.deepEqual(await direct.locator('#qf input:checked').evaluateAll(inputs=>inputs.map(input=>input.value)),chosen);
   }
   await direct.goto(base+'/alevel/#challenge-a6-'+concept);
   await direct.waitForURL('**/muscle-contraction/?route=challenge');
  }
  await direct.locator('#nav [data-area=revise]').click();
  await direct.reload();
  assert.equal(await direct.locator('#nav [aria-current=page]').innerText(),'Revise');
  await direct.goto(base+'/alevel/muscle-contraction/?route=invalid&from=https://example.com');
  assert.equal(await direct.locator('#topic-return').getAttribute('href'),'/alevel/#topic-a6');
  await direct.close();
 }
 console.log('Muscle topic links, step model, saved observations, questions, live stimulation, mobile, accessibility and storage warning passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
