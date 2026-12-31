// Summation and inhibitory synapses (public/alevel/summation/, shared model public/assets/synapse-summation.js):
// links, the science of each step (threshold reached or not, sign of the change), the two stages, one step at a time,
// the exam tip after the step, the prediction questions, saving, label size and overlap, no sideways scroll, axe.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
const PATH='/alevel/summation/';
try{
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 // Links: the Learn lesson (once, new tab), the simulations list and the cholinergic synapse page.
 await page.goto(`${base}/alevel/#catchup-a6-summation`);
 const link=page.locator(`main a[href="${PATH}"]`);await link.first().waitFor();
 assert.equal(await link.count(),1,'the Learn page links the model once');assert.equal(await link.getAttribute('target'),'_blank');
 await page.goto(base+'/teaching/simulations/');assert.equal(await page.locator(`a.sim-card[href="${PATH}"]`).count(),1);
 await page.goto(base+'/alevel/synapse/');assert(await page.locator(`a[href="${PATH}"]`).count()>=1);

 await page.goto(base+PATH);await page.waitForFunction(()=>window.__sum);
 // Science. Temporal and spatial summation reach the threshold; one impulse, inhibition alone and all three together do not.
 const sci=await page.evaluate(()=>{const S=window.__sum;return S.STEPS.map((s,k)=>{let hi=-1e9,lo=1e9,jump=0,prev=S.mv(k,0);const start=prev;for(let t=0;t<=S.SPAN;t+=.005){const v=S.mv(k,t);if(s.fire==null)jump=Math.max(jump,Math.abs(v-prev));prev=v;hi=Math.max(hi,v);lo=Math.min(lo,v);}
  return {start,hi,lo,jump,fires:s.fire!=null,two:k===1?Math.max(...Array.from({length:400},(_,i)=>S.summed(s.ev.slice(0,2),i*.007))):null};});});
 assert.deepEqual(sci.map(s=>s.fires),[false,true,true,false,false]);
 sci.forEach((s,k)=>{assert.equal(s.start,-70,`step ${k+1} starts at the resting potential`);assert(s.fires?s.hi>30:s.hi<-55,`step ${k+1} peak ${s.hi}`);assert(s.jump<2,'no jumps in the graph');});
 assert(sci[1].two<-55,'two impulses are not enough: the third reaches the threshold');
 assert.equal(sci[3].hi,-70);assert(sci[3].lo<-74&&sci[3].lo>-80,'the inhibitory synapse only makes the inside more negative');
 assert(sci[4].hi>-70,'with inhibition the excitatory synapses still depolarise the membrane');
 // Drawing: no ion moves before its channel opens; chloride only at C; ions go from the cleft into the neurone; C is hidden until step 4.
 const draw=await page.evaluate(()=>{const S=window.__sum,out={early:0,up:0,cl:[],bulbs:[]};
  for(const n of ['A','B','C'])for(let j=0;j<3;j++){let y=-1;for(let u=0;u<1.2;u+=.01){const q=S.ionAt(n,j,u);if(!q||q[2]<=0)continue;if(S.openF(u)<.3&&u<.7)out.early++;if(q[1]<y-.01)out.up++;y=q[1];}}
  for(let k=0;k<5;k++){S.at(k,.75/S.SPAN);out.cl.push([document.querySelectorAll('#gmol .na').length>0,document.querySelectorAll('#gmol .cl').length>0]);out.bulbs.push(document.querySelectorAll('.bulb').length);}
  return out;});
 assert.equal(draw.early,0);assert.equal(draw.up,0);
 assert.deepEqual(draw.cl,[[true,false],[true,false],[true,false],[false,true],[true,true]],'sodium at A and B, chloride at C');
 assert.deepEqual(draw.bulbs,[2,2,2,3,3]);
 // Labels: at least 14 px as displayed and never on top of one another or on an ion, at any moment.
 for(const width of [320,390]){
  await page.setViewportSize({width,height:844});
  const lab=await page.evaluate(()=>{const S=window.__sum,bad=new Set();let small=99;const svg=document.querySelector('#ssvg');
   for(let k=0;k<5;k++)for(let t=0;t<=S.SPAN;t+=.05){S.at(k,t/S.SPAN);const sc=svg.getBoundingClientRect().width/620;
    const L=[...svg.querySelectorAll('text')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),i=e.getAttribute('transform')?0:r.height*.16;return {t:e.textContent,x0:r.left,x1:r.right,y0:r.top+i,y1:r.bottom-i};});
    small=Math.min(small,parseFloat(getComputedStyle(svg).fontSize)*sc);
    const hit=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1;
    L.forEach((a,i)=>L.slice(i+1).forEach(b=>hit(a,b)&&bad.add(k+1+': '+a.t+' / '+b.t)));
    svg.querySelectorAll('#gmol path,#gmol circle').forEach(e=>{const r=e.getBoundingClientRect();L.forEach(a=>hit(a,{x0:r.left,x1:r.right,y0:r.top,y1:r.bottom})&&bad.add(k+1+': particle on '+a.t));});
    const tr=svg.querySelector('#trace'),n=tr.getTotalLength(),m=tr.getScreenCTM();for(let i=0;i<=n;i+=4){const q=tr.getPointAtLength(i),x=q.x*m.a+m.e,y=q.y*m.d+m.f;if(q.y<374)continue;L.forEach(a=>x>a.x0&&x<a.x1&&y>a.y0&&y<a.y1&&bad.add(k+1+': trace on '+a.t));}}
   return {bad:[...bad],small,scroll:document.documentElement.scrollWidth-innerWidth};});
  assert.deepEqual(lab.bad,[],`labels clear at ${width}`);assert(lab.scroll<=0,'no sideways scroll');
  if(width===390)assert(lab.small>=14,`labels ${lab.small}px`);
 }
 await page.reload();await page.waitForFunction(()=>window.__sum);
 // Learn: five steps, no questions, "Test yourself" at the end.
 for(let k=0;k<5;k++){await page.locator('#snext').click();assert.deepEqual(await page.evaluate(()=>[window.__sum.A.k,window.__sum.A.p]),[k,1]);assert.equal(await page.locator('#gate').isVisible(),false);assert.equal(await page.locator('#totest').count(),k===4?1:0);}
 assert.equal(await page.locator('#snext').isDisabled(),true);
 await page.evaluate(axe.source);
 const scan=async w=>{const r=await page.evaluate(async()=>(await window.axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>v.id+': '+v.nodes.map(n=>n.target).join(' ')));assert.deepEqual(r,[],w);};
 await scan('Learn');
 // Test yourself: a question before steps 2 to 5; the caption does not give the answer away.
 await page.locator('#totest').click();await page.locator('#snext').click();
 for(let k=1;k<5;k++){
  await page.locator('#snext').click();await page.locator('#gate').waitFor();
  assert.equal(await page.locator('#splay').isDisabled(),true);assert.equal(await page.locator('#bt').innerText(),'Predict what happens next');
  assert.equal(await page.locator('#gate .opt').count(),4);assert.equal(await page.locator('#graph').isVisible(),false);
  if(k===1)await scan('question open');
  const right=k%2===0;await page.locator(`#gate input[value="${right?0:1}"]`).check();await page.locator('#gcheck').click();
  await page.locator(`#gfb .fb.${right?'good':'bad'}`).waitFor();
  assert.equal(await page.locator('#gate .opt.right .mark').innerText(),'Correct answer');
  assert.equal(await page.locator('#gfb a').count(),right?0:1);
  if(k===1)await scan('answer checked');
  await page.locator('#gcont').click();assert.equal(await page.locator('#gate').isVisible(),false);
 }
 assert.equal(await page.locator('#checked li').count(),4);
 await page.reload();await page.waitForFunction(()=>window.__sum);assert.equal(await page.locator('#checked li').count(),4,'answers checked are remembered');
 assert.equal(await page.evaluate(()=>!!localStorage.getItem('narajos-alevel-summation')),true,'progress is kept under the course\u2019s own key');
 await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('full');};});
 await page.locator('#modes button[data-m="test"]').click();await page.evaluate(()=>window.__sum.at(0,1));await page.locator('#snext').click();
 await page.locator('#gate input').first().check();await page.locator('#gcheck').click();await page.locator('#save-warning').waitFor({state:'visible'});
 // Real timing: Play plays one step and waits; the tip shows only when the step has finished; Pause holds.
 const p2=await browser.newPage({viewport:{width:390,height:844}});await p2.goto(base+PATH);await p2.waitForFunction(()=>window.__sum);
 const tip=()=>p2.evaluate(()=>document.querySelector('#scap .tip').classList.contains('on'));
 assert.equal(await tip(),false);await p2.locator('#splay').click();await p2.waitForTimeout(900);
 assert.equal(await tip(),false);await p2.locator('#splay').click();const at=await p2.evaluate(()=>window.__sum.A.p);assert(at>0&&at<1);await p2.waitForTimeout(300);assert.equal(await p2.evaluate(()=>window.__sum.A.p),at);
 await p2.locator('#splay').click();await p2.waitForFunction(()=>window.__sum.A.p>=1,null,{timeout:25000});assert.equal(await tip(),true);
 await p2.waitForTimeout(1200);assert.deepEqual(await p2.evaluate(()=>[window.__sum.A.k,window.__sum.A.play]),[0,false],'the next step does not start by itself');
 // OCR A (?board=ocr): same model, its own header, tips and saved progress; no AQA words or lesson links; a data question at the end.
 const p3=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p3.on('pageerror',e=>errors.push(e.message));
 await p3.goto(base+PATH+'?board=ocr');await p3.waitForFunction(()=>window.__sum);
 assert.match(await p3.locator('.specrow').innerText(),/5\.1\.3\(d\)/);assert.equal(await p3.locator('.board-seg a[aria-current="true"]').innerText(),'OCR A');assert.match(await p3.locator('a.brand').innerText(),/OCR A Biology/);
 const seen=[];for(let k=0;k<5;k++){await p3.evaluate(k=>window.__sum.at(k,1),k);seen.push((await p3.locator('body').innerText()).replace('AQA',''));}
 assert(!/AQA/.test(seen.join(' ')),'no AQA wording for OCR A');assert.match(seen[3],/GABA/);
 assert.equal(await p3.locator('a[href^="/alevel/#"]:visible').count(),0,'no AQA lesson links for OCR A');
 await p3.locator('#totest').click();await p3.evaluate(()=>window.__sum.at(0,1));await p3.locator('#snext').click();await p3.locator('#gate input[value="1"]').check();await p3.locator('#gcheck').click();
 assert.equal(await p3.locator('#gfb a').count(),0);
 assert.deepEqual(await p3.evaluate(()=>[!!localStorage.getItem('narajos-ocr-a-summation'),!!localStorage.getItem('narajos-alevel-summation')]),[true,false]);
 await p3.evaluate(()=>window.__sum.at(4,1));await p3.locator('#toafter').click();await p3.locator('#data table').waitFor();
 assert.equal(await p3.locator('#data tbody tr').count(),5);assert.equal(await p3.locator('#data .opt').count(),4);
 assert(await p3.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p3.evaluate(axe.source);assert.deepEqual(await p3.evaluate(async()=>(await window.axe.run('#data',{runOnly:['wcag2a','wcag2aa']})).violations.map(v=>v.id)),[]);
 await p3.locator('#data input[value="2"]').check();await p3.locator('#dcheck').click();assert.match(await p3.locator('#dfb').innerText(),/Look at recording 3/);assert.equal(await p3.locator('#data .right .mark').innerText(),'Correct answer');
 await page.goto(base+PATH);await page.waitForFunction(()=>window.__sum);await page.evaluate(()=>window.__sum.at(4,1));assert.equal(await page.locator('#toafter').count(),0,'the data question is for OCR A');assert(!/OCR/.test((await page.locator('body').innerText()).replace('OCR A','')));
 // The switch changes the board both ways.
 await page.locator('.board-seg a[data-board="ocr"]').click();await page.waitForFunction(()=>window.__sum&&window.__sum.BOARD==='ocr');await page.locator('.board-seg a[data-board="aqa"]').click();await page.waitForFunction(()=>window.__sum&&window.__sum.BOARD==='aqa');assert.equal(await page.locator('.board-seg a[aria-current="true"]').innerText(),'AQA');
 assert.deepEqual(errors,[]);
 console.log('summation simulation checks passed');
}finally{await browser.close();server.close();}
