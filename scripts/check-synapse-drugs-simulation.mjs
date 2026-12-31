// Drug effects at a cholinergic synapse (public/alevel/synapse-drugs/, public/assets/synapse-drugs.js): links, what each drug
// changes and leaves alone, the graph, the stages and questions, labels, no sideways scroll, axe.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
const PATH='/alevel/synapse-drugs/';
try{
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(base+'/teaching/simulations/');assert.equal(await page.locator(`a.sim-card[href="${PATH}"]`).count(),1);
 for(const p of ['/alevel/synapse/','/alevel/summation/']){await page.goto(base+p);assert(await page.locator(`a[href="${PATH}"]`).count()>=1,p);}
 await page.goto(base+PATH);await page.waitForFunction(()=>window.__drug);
 // Science: totals over each step (calcium ions entering, slices released, slices bound, time receptors are open, action potentials).
 const r=await page.evaluate(()=>{const Z=window.__drug;return Z.STEPS.map(s=>{const d=s.drug,o={ca:0,out:0,open:0,early:0,ap:Z.fires(d).length,hi:-99,split:0};
  for(let side=0;side<2;side++)for(let j=0;j<3;j++){const a=Z.caAt(d,side,j,0),b=Z.caAt(d,side,j,.75);if(Math.abs(b[0]-230)<140&&Math.abs(a[0]-230)>140)o.ca++;}
  for(let i=0;i<4;i++){if(Z.achAt(d,i,.95)[1]>178)o.out++;if(Z.achAt(d,i,2.79)[2]===0&&Math.abs(Z.achAt(d,i,2.79)[0]-230)<1)o.split++;}
  for(let t=0;t<Z.SPAN;t+=.01){for(let q=0;q<2;q++){o.open+=Z.rOpen(d,q,t)*.01;for(let j=0;j<3;j++){const n=Z.naAt(d,q,j,t);if(n&&n[1]>240&&Z.rOpen(d,q,t)===0&&n[1]<262&&n[2]>.2)o.early++;}}o.hi=Math.max(o.hi,Z.mv(d,t));}
  return o;});});
 const [none,A,B,C]=r;
 assert.deepEqual([none.ca,none.out,none.split,none.ap],[6,4,4,1],'no drug');
 assert.deepEqual([A.ca,A.out,A.ap],[3,2,0],'Drug A: fewer calcium ions, less acetylcholine released');
 assert.deepEqual([B.ca,B.out,B.split],[6,4,0],'Drug B: release is unchanged, nothing is broken down');assert(B.ap>none.ap&&B.open>none.open*1.5);
 assert.deepEqual([C.ca,C.out,C.ap],[6,4,0],'Drug C: release is unchanged');
 for(const q of [A,C]){assert(q.open<none.open*.7&&q.open>0,'fewer channels open, not none');assert(q.hi<-55&&q.hi>-66);}
 r.forEach((q,i)=>assert.equal(q.early,0,`step ${i+1}: no sodium ion passes a closed channel`));
 for(const width of [320,390]){
  await page.setViewportSize({width,height:844});
  const lab=await page.evaluate(()=>{const S=window.__drug,bad=new Set(),svg=document.querySelector('#ssvg');let small=99;
   for(let k=0;k<4;k++)for(let t=0;t<=S.SPAN;t+=.05){S.at(k,t/S.SPAN);small=parseFloat(getComputedStyle(svg).fontSize)*svg.getBoundingClientRect().width/620;
    const L=[...svg.querySelectorAll('text')].map(e=>{const r=e.getBoundingClientRect(),i=r.height*.16;return {t:e.textContent,x0:r.left,x1:r.right,y0:r.top+i,y1:r.bottom-i};});
    const hit=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1;
    L.forEach((a,i)=>L.slice(i+1).forEach(b=>hit(a,b)&&bad.add(a.t+' / '+b.t)));
    svg.querySelectorAll('#gmol path,#gmol circle').forEach(e=>{const r=e.getBoundingClientRect();L.forEach(a=>hit(a,{x0:r.left,x1:r.right,y0:r.top,y1:r.bottom})&&bad.add(k+1+' @'+t.toFixed(2)+': particle on '+a.t));});
    for(const id of ['#trace','#normal']){const tr=svg.querySelector(id);if(tr.style.display==='none')continue;const n=tr.getTotalLength(),m=tr.getScreenCTM();for(let i=0;i<=n;i+=6){const q=tr.getPointAtLength(i),x=q.x*m.a+m.e,y=q.y*m.d+m.f;if(q.y<384)continue;L.forEach(a=>x>a.x0&&x<a.x1&&y>a.y0&&y<a.y1&&bad.add('trace on '+a.t));}}}
   return {bad:[...bad],small,scroll:document.documentElement.scrollWidth-innerWidth};});
  assert.deepEqual(lab.bad,[],`labels clear at ${width}`);assert(lab.scroll<=0);if(width===390)assert(lab.small>=14);
 }
 await page.reload();await page.waitForFunction(()=>window.__drug);await page.evaluate(axe.source);
 const scan=async w=>assert.deepEqual(await page.evaluate(async()=>(await window.axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>v.id+': '+v.nodes.map(n=>n.target).join(' '))),[],w);
 for(let k=0;k<4;k++){await page.locator('#snext').click();assert.deepEqual(await page.evaluate(()=>[window.__drug.A.k,window.__drug.A.p]),[k,1]);assert.equal(await page.locator('#gate').isVisible(),false);}
 await scan('Learn');await page.locator('#totest').click();await page.locator('#snext').click();
 for(let k=1;k<4;k++){
  await page.locator('#snext').click();await page.locator('#gate').waitFor();assert.equal(await page.locator('#bt').innerText(),'Predict what happens next');
  await page.locator(`#gate input[value="${k===2?0:1}"]`).check();await page.locator('#gcheck').click();await page.locator(`#gfb .fb.${k===2?'good':'bad'}`).waitFor();
  if(k===1)await scan('answer checked');await page.locator('#gcont').click();
 }
 assert.equal(await page.locator('#checked li').count(),3);
 await page.reload();await page.waitForFunction(()=>window.__drug);assert.equal(await page.locator('#checked li').count(),3,'answers checked are remembered');
 assert.deepEqual(errors,[]);
 console.log('synapse drug effects simulation checks passed');
}finally{await browser.close();server.close();}
