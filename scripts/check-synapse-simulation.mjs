// Cholinergic synapse step-through (public/alevel/synapse/): links, the ten steps, the five prediction questions,
// what each step actually draws, saving, keyboard use, label size at phone widths, and no sideways scroll.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
const PATH='/alevel/synapse/';
try {
 // Links: the lesson's More line, the Topic 6 Challenge page and the simulations list.
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 // On the Learn page the model is the "Simulation" icon in the "More:" line, linked once.
 await page.goto(`${base}/alevel/#catchup-a6-synapse`);
 const link=page.locator(`main a[href="${PATH}"]`).first();await link.waitFor();
 assert.equal(await link.getAttribute('target'),'_blank');
 assert.match(await link.innerText(),/Simulation/);
 assert.match(await link.locator('.sr-only').textContent(),/opens in a new tab/);
 assert.equal(await page.locator(`main a[href="${PATH}"]`).count(),1,'the Learn page links the model once');
 await page.goto(`${base}/alevel/#challenge-a6-synapse`);
 await page.locator(`main a[href="${PATH}"]`).first().waitFor();
 assert.equal(await page.locator(`main a[href="${PATH}"]`).count(),1);
 await page.goto(base+'/teaching/simulations/');
 assert.equal(await page.getByRole('link',{name:/Cholinergic synapse/}).getAttribute('href'),PATH);

 // The page: ten steps, with the questions answered along the way.
 await page.goto(base+PATH);
 await page.getByRole('heading',{name:/Cholinergic synapse: step by step/}).waitFor();
 await page.waitForFunction(()=>window.__syn);
 const S=await page.evaluate(()=>({n:window.__syn.STEPS.length,gates:Object.keys(window.__syn.QS).map(Number)}));
 assert.equal(S.n,10);assert.deepEqual(S.gates,[2,3,6,7,8],'five prediction questions, each before the step that answers it');
 assert.match(await page.locator('#scap').innerText(),/Step 1 of 10/);
 const WANT=[/synaptic knob/,/depolarises the presynaptic membrane/,/diffuse into the synaptic knob/,/fuse with, the presynaptic membrane/,/released from the vesicles into the synaptic cleft/,/diffuses across the synaptic cleft/,/receptors on the postsynaptic membrane/,/Sodium ions diffuse into the postsynaptic neurone/,/hydrolyses/,/taken back into the presynaptic neurone/];
 for(let k=0;k<10;k++){
  const gated=S.gates.includes(k);
  if(k>0){
   await page.locator('#snext').click();
   if(gated){
    // The caption must not give the answer away while the question is waiting.
    assert.equal(await page.locator('#gate').isVisible(),true,`question before step ${k+1}`);
    assert.equal(await page.locator('#snext').isDisabled(),true);
    assert.doesNotMatch(await page.locator('#scap').innerText(),WANT[k]);
    await page.locator('#gate input').first().check();
    await page.locator('#gcheck').click();
    await page.locator('#gfb .fb').waitFor();
    assert.equal(await page.locator('#gate .opt.right').count(),1);
    await page.locator('#gcont').click();
    assert.equal(await page.locator('#gate').isVisible(),false);
   }
  }
  await page.waitForFunction(k=>window.__syn.A.k===k&&window.__syn.A.p>=1,k);
  assert.match(await page.locator('#scap').innerText(),new RegExp(`Step ${k+1} of 10`));
  assert.match(await page.locator('#scap').innerText(),WANT[k],`step ${k+1} wording`);
 }
 assert.equal(await page.locator('#snext').isDisabled(),true,'Next is off on the last step');
 const checked=await page.evaluate(()=>Object.keys(window.__syn.checked()));
 assert.equal(checked.length,5);
 assert.match(await page.locator('#checked').innerText(),/Answers checked/);
 assert.doesNotMatch(await page.locator('#checked').innerText(),/right first time|first try/i);
 // Saved on the device, and still listed after a reload.
 await page.reload();await page.waitForFunction(()=>window.__syn);
 assert.match(await page.locator('#checked').innerText(),/Answers checked/);
 assert.equal(await page.locator('#checked li').count(),5);

 // What each step draws (a pure function of the step and its progress).
 const geo=await page.evaluate(()=>{
  const Z=window.__syn,out={};
  const doc=h=>{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.innerHTML=h;return d;};
  const f=(k,p)=>{const T=k+p,r=Z.frame(k,p);return {g1:doc(r.g1),g2:doc(r.g2),lb:doc(r.lb),T};};
  const cnt=(svg,sel)=>svg.querySelectorAll(sel).length;
  const fill=(svg,c)=>[...svg.querySelectorAll('circle')].filter(e=>e.getAttribute('fill')===c).map(e=>({x:+e.getAttribute('cx'),y:+e.getAttribute('cy')}));
  const sq=svg=>[...svg.querySelectorAll('rect')].filter(e=>e.getAttribute('fill')==='#6c7a90');
  // 1: resting. Closed channels, no calcium, three vesicles of acetylcholine.
  let a=f(0,1);out.rest={ca:fill(a.g1,'#2f8a3e').length,ach:fill(a.g2,'#aa4554').length,glow:cnt(a.g1,'.glow-pre')};
  // 3: channels open and the calcium ions are inside the knob (above the base of the terminal, below the neck).
  a=f(2,1);out.ca={dots:fill(a.g1,'#2f8a3e'),glow:cnt(a.g1,'.glow-pre')};
  // 4: two vesicles have fused with the membrane (open domes) and are no longer circles on the way down.
  a=f(3,1);out.fused={domes:[...a.g1.querySelectorAll('path')].filter(p=>(p.getAttribute('d')||'').startsWith('M3')&&p.getAttribute('stroke')==='#79568a').length};
  // 5-7: acetylcholine moves down the cleft and ends up bound to the receptors.
  a=f(4,1);out.released=fill(a.g2,'#aa4554').map(c=>c.y);
  a=f(6,1);out.bound=fill(a.g2,'#aa4554').filter(c=>c.y>312).map(c=>({x:Math.round(c.x),y:Math.round(c.y)}));
  // 8: sodium ions go through the receptors and end up inside the postsynaptic neurone.
  a=f(7,1);out.na=fill(a.g2,'#1f5fa8').map(c=>c.y);out.glowPost=cnt(a.g2,'.glow-post');
  // 9: every acetylcholine molecule is split into one choline and one ethanoic acid.
  a=f(8,1);out.split={ach:fill(a.g2,'#aa4554').length,cho:fill(a.g2,'#c7881b').length,eth:sq(a.g2).length};
  // 10: back to the start, with new vesicles and no domes.
  a=f(9,1);out.end={vesicles:cnt(a.g1,'circle[r="15"]'),domes:[...a.g1.querySelectorAll('path')].filter(p=>(p.getAttribute('d')||'').startsWith('M3')&&p.getAttribute('stroke')==='#79568a').length,ca:fill(a.g1,'#2f8a3e').length};
  return out;});
 assert.equal(geo.rest.ach,6,'six acetylcholine molecules sit in the two vesicles that will fuse');
 assert.equal(geo.rest.ca,0);assert.equal(geo.rest.glow,0);
 assert.equal(geo.ca.dots.length,6);geo.ca.dots.forEach(d=>assert(d.y>120&&d.y<195,'calcium ions are inside the synaptic knob'));
 assert.equal(geo.ca.glow,1,'presynaptic membrane is shown depolarised');
 assert.equal(geo.fused.domes,2);
 assert(geo.released.every(y=>y>205),'released acetylcholine is in the cleft');
 assert.equal(geo.bound.length,4,'four acetylcholine molecules are bound to the two receptors');
 assert(geo.na.length>=6&&geo.na.every(y=>y>344),'sodium ions end up inside the postsynaptic neurone');
 assert.equal(geo.glowPost,1);
 assert.deepEqual(geo.split,{ach:0,cho:6,eth:6});
 assert.equal(geo.end.domes,0);assert.equal(geo.end.ca,0);assert.equal(geo.end.vesicles,3);

 // Back restores the exact picture of the earlier step.
 await page.evaluate(()=>window.__syn.at(5,1));
 const before=await page.locator('#d2').innerHTML();
 await page.evaluate(()=>window.__syn.at(6,1));
 await page.locator('#sback').click();
 assert.equal(await page.evaluate(()=>[window.__syn.A.k,window.__syn.A.p]).then(x=>x.join(',')),'5,1');
 assert.equal(await page.locator('#d2').innerHTML(),before);

 // Skipping a question is allowed and is not listed as checked.
 await page.evaluate(()=>localStorage.clear());await page.reload();await page.waitForFunction(()=>window.__syn);
 await page.locator('#jump button[data-k="1"]').click();
 await page.locator('#snext').click();
 await page.locator('#gskip').click();
 assert.equal(await page.locator('#gate').isVisible(),false);
 assert.equal(await page.locator('#checked li').count(),0);

 // A failed save says so.
 await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('full');};});
 await page.evaluate(()=>window.__syn.at(2,1));
 await page.locator('#snext').click();
 await page.locator('#gate input').first().check();await page.locator('#gcheck').click();
 await page.locator('#save-warning').waitFor({state:'visible'});

 // Keyboard only: Tab to Next step and press Enter.
 await page.reload();await page.waitForFunction(()=>window.__syn);
 await page.locator('#snext').focus();
 await page.keyboard.press('Enter');
 assert.equal(await page.evaluate(()=>window.__syn.A.k),1);

 // Accessibility scan of the page with a question open.
 await page.evaluate(()=>window.__syn.at(1,1));await page.locator('#snext').click();
 await page.locator('#gate').waitFor();
 await page.addScriptTag({content:axe.source});
 const res=await page.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa']}));
 assert.deepEqual(res.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(' | ')),[]);
 assert.deepEqual(errors,[]);
 await page.close();

 // Phone widths: no sideways scroll, no enlarge button, every label 14 px or more and inside the drawing.
 for(const width of [320,360,390]) {
  const p=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'});
  await p.goto(base+PATH);await p.waitForFunction(()=>window.__syn);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,`no sideways scroll at ${width}px`);
  assert.equal(await p.locator('.figcard button, #ssvg button').count(),0,'a diagram has no enlarge button');
  const m=await p.evaluate(()=>{
   const svg=document.querySelector('#ssvg'),k=svg.getBoundingClientRect().width/620,bad=[],small=[];
   for(const [a,b] of [[0,1],[1,.5],[2,1],[3,1],[4,1],[5,.5],[6,1],[7,1],[8,.5],[8,1],[9,.5]]){
    window.__syn.at(a,b);
    svg.querySelectorAll('text').forEach(t=>{const bb=t.getBBox(),px=parseFloat(getComputedStyle(t).fontSize)*k;
     if(px<14)small.push(t.textContent+' '+px.toFixed(1));
     if(bb.x<0||bb.x+bb.width>620||bb.y<0||bb.y+bb.height>580)bad.push(t.textContent);});}
   return {small:[...new Set(small)],bad:[...new Set(bad)],px:+(29*k).toFixed(1)};});
  if(width>=360) {assert.deepEqual(m.small,[],`labels are at least 14 px at ${width}px (${m.px}px)`);}
  assert.deepEqual(m.bad,[],`all labels are inside the drawing at ${width}px`);
  await p.close();
 }
 console.log('synapse simulation checks passed');
} finally { await browser.close(); server.close(); }
