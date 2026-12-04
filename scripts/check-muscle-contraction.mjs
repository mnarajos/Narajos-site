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
   const link=page.getByRole('link',{name:/Open muscle contraction model/});await link.waitFor();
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
 // The normal stopping sequence recycles choline, not both hydrolysis products.
 await page.evaluate(()=>window.__mc.aStepTo(8,1));
 assert.match(await page.locator('#scap').innerText(),/Choline can be taken back into the neurone and reused to make ACh/);
 assert.doesNotMatch(await page.locator('#scap').innerText(),/products diffuse back/);
 await page.reload();
 assert((await page.evaluate(()=>window.__mc.runs())).some(r=>r.s.ev==='A3'));
 await page.locator('#nav [data-area="revise"]').click();
 await page.getByText('The I-band',{exact:true}).click();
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
 assert(await page.evaluate(()=>document.querySelector('#fA').getBoundingClientRect().top < document.querySelector('#tasks').getBoundingClientRect().top));
 await page.addScriptTag({content:axe.source});
 const audit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
 assert.deepEqual(audit,[]);
 await page.emulateMedia({colorScheme:"dark"});
 await page.waitForTimeout(300);
 const darkAudit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
 assert.deepEqual(darkAudit,[]);assert.deepEqual(errors,[]);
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
 console.log('Muscle topic links, step model, saved observations, questions, live stimulation, mobile, accessibility and storage warning passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
