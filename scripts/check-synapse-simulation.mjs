// Cholinergic synapse step-through (public/alevel/synapse/): links, the two stages (Learn, then Test yourself),
// the ten steps, the five prediction questions (Test stage only), what each step actually draws, that nothing in the
// drawing overlaps at any moment, the step banner and the pause between steps, the question card (one button), the
// layout (explanation inside the simulation box, drawing pinned while a question is open), saving, keyboard use,
// label size at phone widths, and no sideways scroll.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,executablePath});
const PATH='/alevel/synapse/';
const toTest=async p=>{await p.locator('#modes button[data-m="test"]').click();await p.waitForFunction(()=>window.__syn.A.mode==='test');};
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

 // The page: ten steps. It opens in Learn (no questions); "Test yourself" asks five questions along the way.
 await page.goto(base+PATH);
 await page.getByRole('heading',{name:/Cholinergic synapse: step by step/}).waitFor();
 await page.waitForFunction(()=>window.__syn);
 const S=await page.evaluate(()=>({n:window.__syn.STEPS.length,titles:window.__syn.STEPS.map(x=>x.t),gates:Object.keys(window.__syn.QS).map(Number)}));
 assert.equal(S.n,10);assert.deepEqual(S.gates,[2,3,6,7,8],'five prediction questions, each before the step that answers it');
 const WANT=[/synaptic knob/,/depolarises the presynaptic membrane/,/diffuse into the synaptic knob/,/Calcium ions bind to the vesicles.*fuse with, the presynaptic membrane/,/released from the vesicles into the synaptic cleft/,/diffuses across the synaptic cleft/,/receptors on the postsynaptic membrane/,/Sodium ions diffuse into the postsynaptic neurone/,/hydrolysed into acetyl and choline/,/Choline is taken back into the presynaptic neurone.*acetyl-CoA/];
 // Two stages: a segmented control, Learn selected, with a line saying what each stage does.
 assert.deepEqual(await page.locator('#modes button').allInnerTexts(),['Learn','Test yourself']);
 assert.equal(await page.locator('#modes button[data-m="learn"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('#modes button[data-m="test"]').getAttribute('aria-pressed'),'false');
 assert.match(await page.locator('#mnote').innerText(),/Watch each step/);
 // The explanation, the controls and the questions are inside the simulation box (split attention).
 const inBox=await page.evaluate(()=>{const f=document.querySelector('.figcard');return ['#ssvg','#banner','#stepbox','#scap','#gate'].map(s=>f.contains(document.querySelector(s)));});
 assert.deepEqual(inBox,[true,true,true,true,true],'drawing, banner, controls, explanation and question card are all in one box');
 assert.match(await page.locator('#scap').innerText(),/Step 1 of 10/);
 assert.equal(await page.locator('#bn').innerText(),'Step 1 of 10');assert.equal(await page.locator('#bt').innerText(),'The structures');
 assert.equal(await page.locator('#bar i').count(),10,'a ten-part progress bar');
 assert.equal(await page.locator('#banner').getAttribute('aria-hidden'),'true','the banner repeats the caption heading, so it is hidden from screen readers');
 // Learn: no question ever stops the student, and the explanation is shown in full.
 for(let k=0;k<10;k++){
  if(k>0)await page.locator('#snext').click();
  await page.waitForFunction(k=>window.__syn.A.k===k&&window.__syn.A.p>=1,k);
  assert.equal(await page.locator('#gate').isVisible(),false,`Learn shows no question at step ${k+1}`);
  assert.equal(await page.locator('#snext').isDisabled(),k===9);
  assert.match(await page.locator('#scap').innerText(),new RegExp(`Step ${k+1} of 10`));
  assert.match(await page.locator('#scap').innerText(),WANT[k],`step ${k+1} wording`);
  assert.equal(await page.locator('#bt').innerText(),S.titles[k]);
  assert.equal(await page.locator('#bar i.on').count(),k,'steps already done are filled in the bar');
  assert.equal(await page.locator('#totest').count(),k===9?1:0,'"Test yourself" is offered at the end of the last step only');
 }
 assert.equal(await page.locator('#checked li').count(),0,'looking through Learn lists no answers as checked');
 // The end of Learn leads to the Test stage, which starts again at step 1 with no question showing.
 await page.locator('#totest').click();
 assert.equal(await page.locator('#modes button[data-m="test"]').getAttribute('aria-pressed'),'true');
 assert.match(await page.locator('#mnote').innerText(),/Predict what happens next/);
 assert.equal(await page.evaluate(()=>[window.__syn.A.k,window.__syn.A.mode].join(',')),'0,test');
 assert.equal(await page.locator('#gate').isVisible(),false);
 const VB=await page.locator('#ssvg').getAttribute('viewBox');assert.equal(VB,'0 0 620 600');
 for(let k=0;k<10;k++){
  const gated=S.gates.includes(k);
  if(k>0){
   await page.locator('#snext').click();
   if(gated){
    // The caption must not give the answer away while the question is waiting.
    assert.equal(await page.locator('#gate').isVisible(),true,`question before step ${k+1}`);
    assert.equal(await page.locator('#snext').isDisabled(),true);
    assert.doesNotMatch(await page.locator('#scap').innerText(),WANT[k]);
    // The banner says a prediction is next and does not name the step, so it does not give the answer away.
    assert.equal(await page.locator('#bn').innerText(),`Step ${k+1} of 10`);assert.equal(await page.locator('#bt').innerText(),'Predict what happens next');
    // One button before answering: no hint, reteach or skip buttons.
    assert.deepEqual(await page.locator('#gate button').allInnerTexts(),['Check']);
    assert.equal(await page.locator('#gate a').count(),0,'no link before answering');
    // The drawing is pinned to the top of the screen and cropped to the part the question is about, so the student
    // can read the question without losing sight of the simulation.
    assert.equal(await page.locator('#pin').evaluate(e=>e.classList.contains('on')&&getComputedStyle(e).position==='sticky'),true,'the drawing is pinned while a question is open');
    assert.equal(await page.locator('#ssvg').getAttribute('viewBox'),k<=3?'0 60 620 330':'0 200 620 330');
    await page.locator('#gate input[value="0"]').check();
    await page.locator('#gcheck').click();
    await page.locator('#gfb .fb.good').waitFor();
    assert.equal(await page.locator('#gate .opt.right').count(),1);
    assert.equal(await page.locator('#gfb a').count(),0,'a correct answer shows no revise link');
    // The tag after the option text starts on its own line, so it cannot push a word of the answer onto a new line.
    assert.equal(await page.locator('#gate .opt.right .mark').evaluate(e=>getComputedStyle(e).display),'block');
    assert.equal(await page.locator('#gate .opt:not(.right) .mark').first().evaluate(e=>getComputedStyle(e).display),'none','an empty tag takes no space');
    assert.equal(await page.locator('#gcont').innerText(),'Continue','the button says only Continue');
    await page.locator('#gcont').click();
    assert.equal(await page.locator('#gate').isVisible(),false);
    assert.equal(await page.locator('#pin').evaluate(e=>e.classList.contains('on')),false,'the drawing is released when the question is done');
    assert.equal(await page.locator('#ssvg').getAttribute('viewBox'),'0 0 620 600','the whole drawing comes back');
   }
  }
  await page.waitForFunction(k=>window.__syn.A.k===k&&window.__syn.A.p>=1,k);
  assert.match(await page.locator('#scap').innerText(),new RegExp(`Step ${k+1} of 10`));
  assert.match(await page.locator('#scap').innerText(),WANT[k],`step ${k+1} wording`);
  assert.equal(await page.locator('#bn').innerText(),`Step ${k+1} of 10`);
  assert.equal(await page.locator('#bt').innerText(),S.titles[k]);
  assert.equal(await page.locator('#bar i.on').count(),k,'steps already done are filled in the bar');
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
 assert.equal(await page.evaluate(()=>window.__syn.A.mode),'learn','the page always opens in Learn');

 // What each step draws (a pure function of the step and its progress).
 const geo=await page.evaluate(()=>{
  const Z=window.__syn,out={};
  const doc=h=>{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.innerHTML=h;return d;};
  const f=(k,p)=>{const r=Z.frame(k,p);return {g1:doc(r.g1),g2:doc(r.g2),lb:doc(r.lb)};};
  const cnt=(svg,sel)=>svg.querySelectorAll(sel).length;
  const paths=(svg,c)=>[...svg.querySelectorAll('path')].filter(e=>e.getAttribute('fill')===c);
  // an ion is a small diamond (four corners); an arrow head is a triangle in the same colour
  const dia=(svg,c)=>paths(svg,c).filter(e=>((e.getAttribute('d')||'').match(/L/g)||[]).length===3).map(e=>{const n=(e.getAttribute('d').match(/-?[\d.]+/g)).map(Number);return {x:n[0],y:n[3],h:n[2]-n[0]};});
  const heads=(svg,c)=>paths(svg,c).filter(e=>((e.getAttribute('d')||'').match(/L/g)||[]).length===2).length;
  const domes=svg=>[...svg.querySelectorAll('path')].filter(p=>(p.getAttribute('d')||'').includes('Q')&&p.getAttribute('stroke')==='#79568a').length;
  const T=(k,p)=>k+p;
  // 1: resting. Closed channels, no calcium. Two slices in the static vesicle and four in the two that will fuse.
  let a=f(0,1);out.rest={ca:dia(a.g1,'#2f8a3e').length,vesSlices:paths(a.g1,'#aa4554').length,ach:paths(a.g2,'#aa4554').length,glow:cnt(a.g1,'.glow-pre')};
  // 3: channels open and short curly arrows (not long straight ones) lead calcium ions into the knob.
  a=f(2,1);out.ca={dots:dia(a.g1,'#2f8a3e'),arrows:heads(a.g1,'#2f8a3e'),glow:cnt(a.g1,'.glow-pre')};
  const arrow=[...a.g1.querySelectorAll('path')].filter(e=>e.getAttribute('stroke')==='#2f8a3e'&&e.getAttribute('fill')==='none');
  out.caArrowLen=arrow.map(e=>Math.round(e.getTotalLength?e.getTotalLength():0));
  // 4: the calcium ions bind around the vesicle (a ring just outside the membrane), then the vesicles fuse.
  out.bind=[0,1].map(d=>{const c=Z.vesicleCentre(d,3.49);return [0,1,2].map(j=>{const q=Z.caAt(d,j,3.49);return q?Math.round(Math.hypot(q[0]-c[0],q[1]-c[1])*10)/10:null;});});
  a=f(3,1);out.fused={domes:domes(a.g1),ca:dia(a.g1,'#2f8a3e').length,f:[Z.fuse(0,4),Z.fuse(1,4)]};
  // 5-7: acetylcholine moves down the cleft and ends up bound to the receptors, point down in the pockets.
  out.released=[0,1,2,3].map(i=>Z.achPos(i,T(4,1))[1]);
  a=f(6,1);out.boundN=paths(a.g2,'#aa4554').length;
  out.bound=[0,1,2,3].map(i=>{const q=Z.achPos(i,T(6,1)),ang=((Z.achAng(i,T(6,1))%360)+360)%360;return {x:Math.round(q[0]),y:Math.round(q[1]*10)/10,ang:Math.round(ang),rx:Z.RX.map(r=>Math.abs(r-q[0])).sort((x,y)=>x-y)[0]};});
  // the receptors stand up out of the face of the postsynaptic membrane into the cleft
  window.__syn.at(6,1);
  out.rcpt=[...document.querySelectorAll('#d2 g[transform^="translate("]')].filter(g=>g.querySelector('path[fill="#cfe9e4"]')).map(g=>{const bb=g.getBBox();return {up:Math.round(-bb.y),w:Math.round(bb.width)};});
  // 8: sodium ions (diamonds of their own colour) go through the receptors and end up inside the postsynaptic neurone.
  a=f(7,1);out.na=dia(a.g2,'#1f5fa8').map(c=>c.y);out.naArrows=heads(a.g2,'#1f5fa8');out.glowPost=cnt(a.g2,'.glow-post');
  // 9: the first slice sits in the mouth of the enzyme (active site), then every slice is cut into a small triangle
  // (acetyl) and a larger bucket piece (choline).
  {const t=Z.TA(0),q=Z.achPos(0,t),P=Z.enz(t),Q=Z.mouthPt(P,Z.MC[0]-Z.E[0]),ang=(((Z.achAng(0,t)-P.a)%360)+360)%360;out.docked={dx:Math.round(Math.hypot(q[0]-Q[0],q[1]-Q[1])*10)/10,ang:Math.round(ang)%360,cutLater:Z.achPos(0,Z.TS(0)+.05)===null};}
  a=f(8,1);out.split={ach:paths(a.g2,'#aa4554').length,cho:paths(a.g2,'#c7881b').length,ace:paths(a.g2,'#6c7a90').length};
  out.activeSite=cnt(f(8,1).g2,'path[stroke="#2b6cc4"]');
  out.piecesAtRest={cho:[0,1,2,3].map(i=>Z.piecePos(i,true,9).p[1]),ace:[0,1,2,3].map(i=>Z.piecePos(i,false,9).p[1])};
  const lab=h=>[...f(8,1).lb.querySelectorAll('text')].map(t=>t.textContent);
  out.labels8=lab();
  // 10: back to the start, with new vesicles and no domes.
  a=f(9,1);out.VR=Z.VR;out.end={vesicles:cnt(a.g1,'circle[r="'+Z.VR+'"]'),domes:domes(a.g1),ca:dia(a.g1,'#2f8a3e').length};
  // The neurones are wider at the cleft than elsewhere (sampled inside the drawn outlines).
  const ps=[...document.querySelectorAll('#ssvg > path')],pre=ps[0],post=ps[1];
  const inside=(p,x,y)=>p.isPointInFill(new DOMPoint(x,y));
  out.shape={preWide:inside(pre,180,150)&&inside(pre,440,150),preStalk:inside(pre,310,10)&&!inside(pre,200,10),postWide:inside(post,170,360)&&inside(post,450,360),postNeck:inside(post,310,560)&&!inside(post,200,560)&&!inside(post,420,560)};
  out.vb=document.querySelector('#ssvg').getAttribute('viewBox');
  return out;});
 assert.equal(geo.rest.ca,0);assert.equal(geo.rest.glow,0);assert.equal(geo.rest.vesSlices,2);assert.equal(geo.rest.ach,4,'four acetylcholine slices (two per vesicle) are in the two vesicles that will fuse');
 assert.equal(geo.vb,'0 0 620 600');
 assert.equal(geo.ca.dots.length,6,'three calcium ions enter at each channel');
 geo.ca.dots.forEach(d=>{assert(d.y>120&&d.y<195,'calcium ions are inside the synaptic knob');assert(d.h<=5,'a calcium ion is a small diamond, much smaller than an acetylcholine slice');});
 assert.equal(geo.ca.arrows,2,'one curly arrow at each channel');
 geo.caArrowLen.forEach(l=>assert(l<=110,`the calcium arrows are short (${l} units), not long straight lines like radiation`));
 assert.equal(geo.ca.glow,1,'presynaptic membrane is shown depolarised');
 geo.bind.flat().forEach(d=>assert(d!==null&&d>=geo.VR+4&&d<=geo.VR+8,`calcium ions sit on the vesicle membrane before the vesicles move (${d})`));
 // Step 4 goes in turn: the ions bind (T 3 to 3.42), a short pause, the vesicles move down (3.54 to 3.82), then fuse (3.83 to 3.97).
 const order=await page.evaluate(()=>{const Z=window.__syn,out={};
  const still=T=>[0,1].every(d=>Math.hypot(Z.vesicleCentre(d,T)[0]-Z.VSTART[d][0],Z.vesicleCentre(d,T)[1]-Z.VSTART[d][1])<.01);
  const bound=T=>[0,1].every(d=>{const c=Z.vesicleCentre(d,T);return [0,1,2].every(j=>{const q=Z.caAt(d,j,T);return q&&Math.abs(Math.hypot(q[0]-c[0],q[1]-c[1])-(Z.VR+6))<1.5;});});
  out.ionsBoundBeforeMove=bound(3.43)&&still(3.43);
  out.pause=still(3.5)&&bound(3.5)&&[0,1].every(d=>Z.fuse(d,3.5)===0);
  out.movesThenFuses=[0,1].every(d=>Z.vesicleCentre(d,3.7)[1]>Z.VSTART[d][1]+1&&Z.fuse(d,3.7)===0);
  out.fusedAtEnd=[0,1].every(d=>Z.fuse(d,3.995)>.99);
  out.slow=Z.STEPS[3].dur>=5500;
  return out;});
 assert.deepEqual(order,{ionsBoundBeforeMove:true,pause:true,movesThenFuses:true,fusedAtEnd:true,slow:true},'step 4: the calcium ions arrive first, then the vesicles move, then they fuse');
 assert.equal(geo.fused.domes,2);assert.deepEqual(geo.fused.f,[1,1],'both vesicles have fused completely by the end of step 4');
 assert.equal(geo.fused.ca,0,'the calcium ions are not drawn once the vesicles have fused');
 assert(geo.released.every(y=>y>205),'released acetylcholine is in the cleft');
 assert.equal(geo.boundN,4);
 assert.equal(geo.bound.length,4,'four acetylcholine slices are bound, two to each receptor');
 geo.bound.forEach(b=>{assert(b.rx<=25,'a bound slice is over one of the two pockets of a receptor');assert.equal(b.ang,270,'a bound slice sits point down in its pocket');assert(b.y>306&&b.y<327,`a bound slice sits in the pocket, below the top of the receptor (${b.y})`);});
 assert.equal(geo.rcpt.length,2);geo.rcpt.forEach(r=>{assert(r.up>=30,`each receptor stands at least 30 units above the membrane (${r.up})`);assert(r.w>=70,'wide enough for two pockets and a pore');});
 assert.equal(geo.na.length,6);assert(geo.na.every(y=>y>350),'sodium ions end up inside the postsynaptic neurone');assert.equal(geo.naArrows,2,'one short curly arrow through each receptor');
 assert.equal(geo.glowPost,1);
 assert(geo.docked.dx<1,'the first slice sits in the mouth of the drifting enzyme before it is cut');assert.equal(geo.docked.ang,0,'it enters point first');assert.equal(geo.docked.cutLater,true);
 assert.deepEqual(geo.split,{ach:0,cho:4,ace:4},'each of the four slices gives one choline and one acetyl');
 assert.equal(geo.activeSite,1,'the active site of the enzyme is drawn as a blue line along the mouth');
 assert(geo.piecesAtRest.cho.every(y=>y===230)&&geo.piecesAtRest.ace.every(y=>y===256),'choline and acetyl rest in two tidy rows');
 const recycling=await page.evaluate(()=>({start:window.__syn.piecePos(0,false,9).p,end:window.__syn.piecePos(0,false,9.7).p,choline:window.__syn.piecePos(0,true,9.7).p}));
 assert.deepEqual(recycling.end,recycling.start,'acetyl does not return to the presynaptic neurone');
 assert(recycling.choline[1]<recycling.start[1],'choline returns to the presynaptic neurone');
 assert.deepEqual(geo.labels8.filter(t=>t!=='Na\u207a').sort(),['acetyl','choline'],'the products are named acetyl and choline');
 assert.equal(geo.end.domes,0);assert.equal(geo.end.ca,0);assert.equal(geo.end.vesicles,3);
 assert.deepEqual(geo.shape,{preWide:true,preStalk:true,postWide:true,postNeck:true},'both neurones are wider at the synaptic cleft');

 // Nothing overlaps at any moment: samples every 0.02 of the animation from the channels opening to the end.
 const clash=await page.evaluate(()=>{
  const S=window.__syn,out=[],D=Math.PI/180,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
  const WR=S.WR,RCUT=.56*WR,TIPC=2*RCUT*Math.cos(Math.PI/6)/3,CRC=15;
  const slicePoly=(cx,cy,rot,sc)=>{const R=WR*sc,u=rot*D,ax=cx-.45*R*Math.cos(u),ay=cy-.45*R*Math.sin(u),pts=[[ax,ay]];for(let k=0;k<=6;k++){const a=u+(-30+10*k)*D;pts.push([ax+R*Math.cos(a),ay+R*Math.sin(a)]);}return pts;};
  const xf=(pts,cx,cy,a,sc)=>pts.map(p=>{const x=(p[0]-cx)*sc,y=(p[1]-cy)*sc,c=Math.cos(a*D),s=Math.sin(a*D);return [cx+x*c-y*s,cy+x*s+y*c];});
  const cholPoly=(cx,cy,a,sc)=>{const ax=cx-CRC,c=Math.cos(Math.PI/6),xi=ax+RCUT*c,pts=[[xi,cy-RCUT/2]];for(let k=0;k<=6;k++){const t=(-30+10*k)*D;pts.push([ax+WR*Math.cos(t),cy+WR*Math.sin(t)]);}pts.push([xi,cy+RCUT/2]);return xf(pts,cx,cy,a,sc);};
  const acePoly=(cx,cy,a,sc)=>{const ax=cx-TIPC,x=ax+RCUT*Math.cos(Math.PI/6),h=RCUT/2;return xf([[ax,cy],[x,cy-h],[x,cy+h]],cx,cy,a,sc);};
  const proj=(poly,ax)=>{let mn=1e9,mx=-1e9;for(const p of poly){const d=p[0]*ax[0]+p[1]*ax[1];mn=Math.min(mn,d);mx=Math.max(mx,d);}return [mn,mx];};
  const overlap=(A,B,gap)=>{for(const P of [A,B])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];let n=[-(b[1]-a[1]),b[0]-a[0]];const l=Math.hypot(n[0],n[1]);if(!l)continue;n=[n[0]/l,n[1]/l];const pa=proj(A,n),pb=proj(B,n);if(pa[1]+gap<pb[0]||pb[1]+gap<pa[0])return false;}return true;};
  const E=S.E,ER=S.ER;
  const inBody=(pts,P)=>{for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];for(let k=0;k<=8;k++){const x=lerp(a[0],b[0],k/8),y=lerp(a[1],b[1],k/8),dx=x-P.x,dy=y-P.y,r=Math.hypot(dx,dy),th=((Math.atan2(dy,dx)/D-P.a+180)%360+360)%360-180;if(r<ER-1.2&&Math.abs(th)>34)return true;}}return false;};
  const diamond=(x,y)=>[[x,y-S.CAR],[x+S.CAR,y],[x,y+S.CAR],[x-S.CAR,y]];
  const push=(T,w)=>out.push([+T.toFixed(2),w]);
  /* Label boxes come from the letters themselves (tallest letter .8 em above the baseline, a descender .28 em below it, otherwise .06 em) and are 5% wider than measured, not from the font's own box: system-ui is a different font on another computer, and its ascent and descent differ, which once made a slice appear to touch a label only in CI. */
  const labels=()=>[...document.querySelectorAll('#ssvg text')].map(t=>{const b=t.getBBox(),fs=parseFloat(getComputedStyle(t).fontSize),x=+t.getAttribute('x'),y=+t.getAttribute('y'),w=b.width*1.05,an=t.getAttribute('text-anchor'),x0=an==='end'?x-w:an==='middle'?x-w/2:x;return {x0,y0:y-.8*fs,x1:x0+w,y1:y+(/[gjpqy]/.test(t.textContent)?.28:.06)*fs,t:t.textContent,o:+(t.getAttribute('opacity')||1)};}).filter(b=>b.o>.5);
  const hitLabel=(pts,L,m=2)=>{for(const l of L)for(const p of pts)if(p[0]>l.x0-m&&p[0]<l.x1+m&&p[1]>l.y0-m&&p[1]<l.y1+m)return l.t;return null;};
  const ionGap=ions=>{for(let a=0;a<ions.length;a++)for(let b=a+1;b<ions.length;b++){const dx=Math.abs(ions[a].p[0]-ions[b].p[0]),dy=Math.abs(ions[a].p[1]-ions[b].p[1]);if(dx+dy<2*S.CAR+1.5)return ions[a].n+' touches '+ions[b].n;}return null;};
  for(let T=2.0;T<=10.0001;T+=.02){
   const k=Math.min(9,Math.floor(T-1e-9));S.at(k,Math.min(1,T-k));
   const L=labels(),objs=[],sc=1;
   for(let i=0;i<4;i++){const q=S.achPos(i,T);if(q&&T>=4.2)objs.push({n:'slice'+i,poly:slicePoly(q[0],q[1],S.achAng(i,T),sc),kind:'ach',i});}
   for(let i=0;i<4;i++){const fo=T<9.72?1:cl(1-(T-9.72)/.26);if(T>=10||fo<=0)continue;const c=S.piecePos(i,true,T),a=S.piecePos(i,false,T);if(c)objs.push({n:'choline'+i,poly:cholPoly(c.p[0],c.p[1],c.a,c.sc),kind:'piece',i});if(a)objs.push({n:'acetyl'+i,poly:acePoly(a.p[0],a.p[1],a.a,a.sc),kind:'piece',i});}
   for(const o of objs){
    if(inBody(o.poly,S.enz(T)))push(T,o.n+' overlaps the enzyme');
    const lb=hitLabel(o.poly,L);if(lb)push(T,o.n+' covers the label '+lb);
    if(o.kind==='ach'&&T>=S.tl(o.i)+.06&&T<=S.TA(o.i))for(const p of o.poly)if(S.RX.some(rx=>Math.abs(p[0]-rx)<39&&p[1]>304)){push(T,o.n+' dips into a receptor');break;}
    if(o.kind==='piece'&&T<9)for(const p of o.poly)if(S.RX.some(rx=>Math.abs(p[0]-rx)<39.5&&p[1]>304)){push(T,o.n+' dips into a receptor');break;}
   }
   for(let a=0;a<objs.length;a++)for(let b=a+1;b<objs.length;b++){const A=objs[a],B=objs[b];if(A.kind==='piece'&&B.kind==='piece'&&A.i===B.i&&(T<S.TS(A.i)+.05||T>9.4))continue;if(overlap(A.poly,B.poly,.5))push(T,A.n+' touches '+B.n);}
   // one size: every slice is drawn at its full radius and no piece is scaled, at every moment
   {const bad=[...document.querySelectorAll('#ssvg path')].filter(p=>p.getAttribute('fill')==='#aa4554'&&(p.getAttribute('d')||'').includes('A')).filter(p=>{const m=/A([\d.]+) /.exec(p.getAttribute('d'));return !m||Math.abs(+m[1]-WR)>.06;});
    if(bad.length)push(T,'a slice is not drawn at full size');
    if(document.querySelector('#d2 g[transform*="scale("]'))push(T,'a piece is drawn at a different size');}
   // vesicles keep clear of each other and of the labels; the slices in them keep clear of the walls and of each other
   if(T<=4.2){
    const vc=[{n:'static vesicle',c:S.V3}];for(let d=0;d<2;d++)vc.push({n:'vesicle'+d,c:S.vesicleCentre(d,T)});
    for(let a=0;a<vc.length;a++)for(let b=a+1;b<vc.length;b++)if(Math.hypot(vc[a].c[0]-vc[b].c[0],vc[a].c[1]-vc[b].c[1])<2*S.VR+6)push(T,vc[a].n+' touches '+vc[b].n);
    for(const v of vc)for(const l of L){const dx=Math.max(l.x0-v.c[0],0,v.c[0]-l.x1),dy=Math.max(l.y0-v.c[1],0,v.c[1]-l.y1);if(Math.hypot(dx,dy)<S.VR+2)push(T,v.n+' touches the label '+l.t);}
    const doms=[...document.querySelectorAll('#d1 path')].filter(e=>(e.getAttribute('d')||'').includes('Q')&&e.getAttribute('stroke')==='#79568a');
    for(let d=0;d<2;d++){
     const c=S.vesicleCentre(d,T),f=S.fuse(d,T),P=[2*d,2*d+1].map(i=>slicePoly(S.achPos(i,T)[0],S.achPos(i,T)[1],S.achAng(i,T),1));
     if(overlap(P[0],P[1],3))push(T,'the two slices in vesicle '+d+' are less than 3 units apart');
     if(f<.02)for(const poly of P)for(const p of poly)if(Math.hypot(p[0]-c[0],p[1]-c[1])>S.VR-3)push(T,'a slice is too close to the membrane of vesicle '+d);
     if(f>.98){const dm=doms.find(e=>Math.abs(e.getBBox().x+e.getBBox().width/2-S.DOMES[d])<2);if(!dm)push(T,'no opened vesicle '+d);else for(const poly of P)for(const p of poly)for(const [ox,oy] of [[0,0],[3,0],[-3,0],[0,-3]])if(!dm.isPointInFill(new DOMPoint(p[0]+ox,p[1]+oy)))push(T,'a slice is too close to the wall of opened vesicle '+d);}
    }
   }
   if(T>=4.2&&T<=5.6){
    const doms=[...document.querySelectorAll('#d1 path')].filter(e=>(e.getAttribute('d')||'').includes('Q')&&e.getAttribute('stroke')==='#79568a');
    const dpp=(w,poly)=>{let m=1e9;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?cl(((w.x-a[0])*dx+(w.y-a[1])*dy)/l):0;m=Math.min(m,Math.hypot(w.x-a[0]-t*dx,w.y-a[1]-t*dy));}return m;};
    for(const dm of doms){const len=dm.getTotalLength();for(let u=0;u<=len;u+=2){const w=dm.getPointAtLength(u);for(const o of objs)if(o.kind==='ach'&&dpp(w,o.poly)<2){push(T,o.n+' touches the wall of an opened vesicle');break;}}}
   }
   if(T>=2.05&&T<=3.97){
    const ions=[];for(let s=0;s<2;s++)for(let j=0;j<3;j++){const q=S.caAt(s,j,T);if(q)ions.push({n:'ca'+s+j,s,p:q});}
    const ves=[{n:'static vesicle',c:S.V3,own:-1}];for(let d=0;d<2;d++)ves.push({n:'vesicle'+d,c:S.vesicleCentre(d,T),own:d});
    for(const I of ions){for(const v of ves){if(v.own!==I.s&&Math.hypot(I.p[0]-v.c[0],I.p[1]-v.c[1])<S.VR+1.3+S.CAR*.7)push(T,I.n+' overlaps '+v.n);}
     const lb=hitLabel(diamond(I.p[0],I.p[1]),L);if(lb)push(T,I.n+' covers the label '+lb);}
    const g=ionGap(ions);if(g)push(T,g);
   }
   if(T>=7.2&&T<=9.4){
    const ions=[];for(let r=0;r<2;r++)for(let j=0;j<3;j++){const q=S.naAt(r,j,T);if(q)ions.push({n:'na'+r+j,p:q});}
    const g=ionGap(ions);if(g)push(T,g);
    for(const I of ions){const lb=hitLabel(diamond(I.p[0],I.p[1]),L);if(lb)push(T,I.n+' covers the label '+lb);}
   }
  }
  const insideConvex=(p,poly,tol)=>{let area=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];area+=a[0]*b[1]-b[0]*a[1];}const sg=area>0?1:-1;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(sg*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/l<-tol)return false;}return true;};
  for(let i=0;i<4;i++){
   const d=i<2?1:0,slot=1-(i&1),v=S.VSTART[d],sp=slicePoly(v[0]+S.COFF[slot][0],v[1]+S.COFF[slot][1],S.A0[slot],1);
   const c=S.piecePos(i,true,9.85);   /* only choline goes back; the acetyl point of the new slice comes from acetyl-CoA, which is not drawn */
   if(cholPoly(c.p[0],c.p[1],c.a,c.sc).some(p=>!insideConvex(p,sp,1.2)))push(9.85,'choline'+i+' does not fit into the new slice in the new vesicle');
  }
  return out;});
 assert.deepEqual([...new Set(clash.map(c=>c[1]))],[],`nothing overlaps while the model runs (first: ${clash.slice(0,4).map(c=>'T='+c[0]+' '+c[1]).join('; ')})`);

 // The enzyme drifts about and rocks a little at random, in every step; it never touches the membrane or a receptor,
 // it is drawn where the model says it is, and its label line always ends just inside its body.
 const wander=await page.evaluate(()=>{
  const S=window.__syn,D=Math.PI/180,out={xs:[],ys:[],as:[],clear:[1e9,1e9],speed:0,leader:[],drawn:0,n:0};
  const real=T=>{const k=Math.min(9,Math.floor(T-1e-9)),p=T-k;let s=0;for(let j=0;j<k;j++)s+=S.STEPS[j].dur;return (s+p*S.STEPS[k].dur)/1000;};
  let prev=null;
  for(let T=.001;T<=10.0001;T+=.01){
   const k=Math.min(9,Math.floor(T-1e-9));S.at(k,Math.min(1,T-k));
   const P=S.enz(T);out.n++;out.xs.push(P.x);out.ys.push(P.y);out.as.push(P.a);
   out.clear[0]=Math.min(out.clear[0],338.3-(P.y+S.ER+1.5));
   out.clear[1]=Math.min(out.clear[1],(S.RX[0]-39.5-1.2)-(P.x+S.ER+1.5));
   if(prev){out.speed=Math.max(out.speed,Math.hypot(P.x-prev.x,P.y-prev.y)/(real(T)-prev.t));}
   prev={t:real(T),x:P.x,y:P.y};
   const g=[...document.querySelectorAll('#d2 g[transform^="translate("]')].find(g=>g.querySelector('path[stroke="#2b6cc4"]'));
   const m=g&&/translate\(([-\d.]+) ([-\d.]+)\) rotate\(([-\d.]+)\)/.exec(g.getAttribute('transform'));
   if(m&&Math.hypot(+m[1]-P.x,+m[2]-P.y)<.1&&Math.abs(+m[3]-P.a)<.1)out.drawn++;
   const ld=document.querySelector('#dl path[stroke="#14232b"]'),e=ld&&/L([-\d.]+) ([-\d.]+)/.exec(ld.getAttribute('d'));
   if(e){const dx=+e[1]-P.x,dy=+e[2]-P.y,th=((Math.atan2(dy,dx)/D-P.a+180)%360+360)%360-180;out.leader.push(Math.hypot(dx,dy)<S.ER-3&&Math.abs(th)>45?1:0);}else out.leader.push(0);
  }
  return out;});
 const rng=a=>Math.max(...a)-Math.min(...a),turns=a=>{let n=0,pd=0;for(let i=1;i<a.length;i++){const d=a[i]-a[i-1];if(d&&pd&&Math.sign(d)!==Math.sign(pd))n++;if(d)pd=d;}return n;};
 assert(rng(wander.xs)>=12&&rng(wander.ys)>=8&&rng(wander.as)>=8,`the enzyme drifts and rocks (x ${rng(wander.xs).toFixed(1)}, y ${rng(wander.ys).toFixed(1)}, turn ${rng(wander.as).toFixed(1)})`);
 assert(turns(wander.xs)>=6&&turns(wander.ys)>=6&&turns(wander.as)>=6,'it changes direction again and again, so it does not run along a line');
 assert(wander.speed>1&&wander.speed<18,`it drifts slowly, not in a jitter (${wander.speed.toFixed(1)} units a second)`);
 assert(wander.clear[0]>=0,`the enzyme never touches the postsynaptic membrane (${wander.clear[0].toFixed(1)})`);assert(wander.clear[1]>=0,`the enzyme never touches a receptor (${wander.clear[1].toFixed(1)})`);
 assert.equal(wander.drawn,wander.n,'the enzyme is drawn where the model puts it, at every moment');
 assert(wander.leader.every(v=>v===1),'the label line always ends just inside the body of the enzyme, not in its mouth');

 // Back restores the exact picture of the earlier step.
 await page.evaluate(()=>window.__syn.at(5,1));
 const before=await page.locator('#d2').innerHTML();
 await page.evaluate(()=>window.__syn.at(6,1));
 await page.locator('#sback').click();
 assert.equal(await page.evaluate(()=>[window.__syn.A.k,window.__syn.A.p]).then(x=>x.join(',')),'5,1');
 assert.equal(await page.locator('#d2').innerHTML(),before);

 // Going straight to a step with the chips is allowed and is not listed as checked.
 await page.evaluate(()=>localStorage.clear());await page.reload();await page.waitForFunction(()=>window.__syn);
 await toTest(page);
 await page.locator('#jump button[data-k="2"]').click();
 assert.equal(await page.locator('#gate').isVisible(),false);
 assert.equal(await page.locator('#checked li').count(),0);
 // A wrong answer shows the right one, the explanation and a link to the lesson (the only link in the card).
 await page.locator('#jump button[data-k="1"]').click();await page.locator('#snext').click();
 await page.locator('#gate input[value="1"]').check();await page.locator('#gcheck').click();
 await page.locator('#gfb .fb.bad').waitFor();
 assert.equal(await page.locator('#gcheck').isVisible(),false,'Check goes once the answer is checked');
 const rev=page.locator('#gfb a');assert.equal(await rev.count(),1);
 assert.equal(await rev.getAttribute('href'),'/alevel/#catchup-a6-synapse');assert.equal(await rev.getAttribute('target'),'_blank');
 assert.match(await rev.innerText(),/opens in a new tab/);
 // The right answer is marked in the list, so the feedback does not say it again; it explains why it is right.
 assert.equal(await page.locator('#gate .opt.right .mark').innerText(),'Correct answer');
 {const fb=await page.locator('#gfb').innerText(),right=(await page.locator('#gate .opt.right .otext').innerText()).replace(/Correct answer\s*$/,'').trim();
  assert(!/Correct answer/.test(fb),'the feedback does not repeat "Correct answer"');
  assert(!fb.includes(right),'the feedback does not repeat the text of the right option');
  assert(fb.split(/\s+/).length<75,'wrong-answer feedback is shorter than before ('+fb.split(/\s+/).length+' words)');}
 assert.equal(await page.locator('#gate .opt.wrong .mark').innerText(),'Your answer');

 // A failed save says so.
 await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('full');};});
 await page.evaluate(()=>window.__syn.at(2,1));
 await page.locator('#snext').click();
 await page.locator('#gate input').first().check();await page.locator('#gcheck').click();
 await page.locator('#save-warning').waitFor({state:'visible'});

 // Keyboard only: Tab to Next step and press Enter; switch to Test yourself with the keyboard; choose an answer.
 await page.reload();await page.waitForFunction(()=>window.__syn);
 await page.locator('#snext').focus();
 await page.keyboard.press('Enter');
 assert.equal(await page.evaluate(()=>window.__syn.A.k),1);
 await page.locator('#modes button[data-m="test"]').focus();
 await page.keyboard.press('Enter');
 assert.equal(await page.evaluate(()=>window.__syn.A.mode),'test');
 await page.evaluate(()=>window.__syn.at(1,1));
 await page.locator('#snext').focus();await page.keyboard.press('Enter');
 await page.locator('#gate').waitFor();
 await page.locator('#gopts input').first().focus();await page.keyboard.press('Space');
 await page.locator('#gcheck').focus();await page.keyboard.press('Enter');
 await page.locator('#gfb .fb').waitFor();

 // Play and Next step with real timing. Each plays one step and stops at its end; nothing moves on by itself.
 // The exam tip stays hidden while the step runs and appears when it has finished.
 {
  const ctx2=await browser.newContext({viewport:{width:390,height:844}});
  const p2=await ctx2.newPage();
  await p2.goto(base+PATH);await p2.waitForFunction(()=>window.__syn);
  const tipOn=()=>p2.evaluate(()=>{const t=document.querySelector('#scap .tip');return !!t&&getComputedStyle(t).visibility==='visible'&&+getComputedStyle(t).opacity>.9;});
  const tipBox=()=>p2.evaluate(()=>{const t=document.querySelector('#scap .tip').getBoundingClientRect();return Math.round(t.height);});
  assert.equal(await tipOn(),true,'the first look at step 1 is a finished step, so its exam tip shows');
  // Next step: plays step 2 and stops at its end.
  await p2.locator('#snext').click();
  assert.equal(await p2.evaluate(()=>window.__syn.A.k),1);
  assert.equal(await p2.locator('#splay').innerText().then(t=>/Pause/.test(t)),true,'while a step plays the button reads Pause');
  await p2.waitForTimeout(600);
  assert.equal(await tipOn(),false,'the exam tip is hidden while the step runs');
  const h1=await tipBox();
  await p2.waitForFunction(()=>window.__syn.A.p>=1,null,{timeout:10000});
  await p2.waitForFunction(()=>{const t=document.querySelector('#scap .tip');return getComputedStyle(t).visibility==='visible'&&+getComputedStyle(t).opacity>.9;},null,{timeout:3000}).catch(()=>{});
  assert.equal(await tipOn(),true,'the exam tip shows when the step has finished');
  assert.equal(await tipBox(),h1,'the tip keeps its space while hidden, so nothing jumps when it appears');
  assert.match(await p2.locator('#splay').innerText(),/Play/);
  await p2.waitForTimeout(2500);
  assert.deepEqual(await p2.evaluate(()=>({k:window.__syn.A.k,play:window.__syn.A.play,p:window.__syn.A.p})),{k:1,play:false,p:1},'Learn: a finished step waits; the next one does not start by itself');
  // Play replays the step that is showing, and stops at its end.
  await p2.locator('#splay').click();
  assert.equal(await p2.evaluate(()=>window.__syn.A.p<.5&&window.__syn.A.play),true,'Play on a finished step plays it again from its start');
  assert.equal(await tipOn(),false,'the tip hides again while the step replays');
  await p2.waitForFunction(()=>window.__syn.A.p>=1,null,{timeout:10000});
  await p2.waitForTimeout(2500);
  assert.deepEqual(await p2.evaluate(()=>({k:window.__syn.A.k,play:window.__syn.A.play})),{k:1,play:false},'Learn: Play does not go on to step 3');
  // Pause part way, then Play carries on from there.
  await p2.locator('#snext').click();
  await p2.waitForTimeout(900);
  await p2.locator('#splay').click();
  const mid=await p2.evaluate(()=>({k:window.__syn.A.k,p:window.__syn.A.p,play:window.__syn.A.play}));
  assert.equal(mid.k,2);assert(mid.p>0&&mid.p<1&&!mid.play,'Pause stops the step part way');
  await p2.waitForTimeout(500);
  assert.equal(await p2.evaluate(()=>window.__syn.A.p),mid.p,'a paused step does not move');
  await p2.locator('#splay').click();
  await p2.waitForFunction(()=>window.__syn.A.p>=1,null,{timeout:10000});
  assert.equal(await p2.evaluate(()=>window.__syn.A.k),2);
  // Test yourself: Next step stops at the question; Play is off while a question is open.
  await toTest(p2);
  await p2.evaluate(()=>window.__syn.at(1,1));
  await p2.locator('#snext').click();
  await p2.locator('#gate').waitFor({timeout:5000});
  assert.equal(await p2.evaluate(()=>window.__syn.A.k),2);
  assert.equal(await p2.locator('#bt').innerText(),'Predict what happens next');
  assert.equal(await p2.locator('#splay').isDisabled(),true);
  await ctx2.close();
 }

 // Accessibility scan: the end of Learn, then Test yourself with a question open.
 await page.reload();await page.waitForFunction(()=>window.__syn);
 await page.evaluate(()=>window.__syn.at(9,1));await page.locator('#totest').waitFor();
 await page.addScriptTag({content:axe.source});
 const scan=()=>page.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa']})).then(res=>res.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(' | ')));
 assert.deepEqual(await scan(),[],'Learn');
 await toTest(page);
 await page.evaluate(()=>window.__syn.at(1,1));await page.locator('#snext').click();
 await page.locator('#gate').waitFor();
 assert.deepEqual(await scan(),[],'Test with a question open');
 assert.deepEqual(errors,[]);
 await page.close();

 // Phone widths: no sideways scroll, no enlarge button, every label 14 px or more and inside the drawing.
 for(const width of [320,360,390]) {
  const p=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'});
  await p.goto(base+PATH);await p.waitForFunction(()=>window.__syn);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,`no sideways scroll at ${width}px`);
  assert.equal(await p.locator('#ssvg button').count(),0,'the drawing itself holds no button');
  assert.deepEqual(await p.locator('.figcard button').evaluateAll(bs=>bs.map(b=>(b.textContent+' '+(b.getAttribute('aria-label')||'')).trim()).filter(t=>/enlarge|zoom|expand|full ?screen/i.test(t))),[],'a diagram has no enlarge button');
  const m=await p.evaluate(()=>{
   const svg=document.querySelector('#ssvg'),k=svg.getBoundingClientRect().width/620,bad=[],small=[];
   for(const family of ['system-ui', 'DejaVu Sans', 'Arial']) for(const [a,b] of [[0,1],[1,.5],[2,1],[3,1],[4,1],[5,.5],[6,1],[7,1],[8,.5],[8,1],[9,.5]]){
    svg.style.fontFamily=family;window.__syn.at(a,b);
    svg.querySelectorAll('text').forEach(t=>{const bb=t.getBBox(),px=parseFloat(getComputedStyle(t).fontSize)*k;
     if(px<14)small.push(t.textContent+' '+px.toFixed(1));
     if(bb.x<0||bb.x+bb.width>620||bb.y<0||bb.y+bb.height>600)bad.push(family+': '+t.textContent);});}
   return {small:[...new Set(small)],bad:[...new Set(bad)],px:+(29*k).toFixed(1)};});
  if(width>=360) {assert.deepEqual(m.small,[],`labels are at least 14 px at ${width}px (${m.px}px)`);}
  assert.deepEqual(m.bad,[],`all labels are inside the drawing at ${width}px`);
  // Test yourself, question open: the drawing stays in view above the question and the page does not scroll sideways.
  await toTest(p);
  await p.evaluate(()=>window.__syn.at(1,1));await p.locator('#snext').click();await p.locator('#gate').waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,`no sideways scroll with a question open at ${width}px`);
  await p.evaluate(()=>{document.querySelector('#gate').scrollIntoView({block:'center'});window.scrollBy(0,200);});
  const lay=await p.evaluate(()=>{const pin=document.querySelector('#pin').getBoundingClientRect(),opt=document.querySelector('#gopts .opt').getBoundingClientRect();return {pinTop:Math.round(pin.top),pinBottom:Math.round(pin.bottom),H:innerHeight,optTop:Math.round(opt.top)};});
  assert(Math.abs(lay.pinTop)<=1,`the drawing stays at the top of the screen while the question is scrolled (${lay.pinTop}) at ${width}px`);
  assert(lay.pinBottom<=lay.H*.45,`the pinned drawing leaves room for the question (${lay.pinBottom} of ${lay.H}) at ${width}px`);
  // A focused option is not hidden under the pinned drawing.
  await p.locator('#gopts input').first().focus();
  const foc=await p.evaluate(()=>{const f=document.activeElement.closest('.opt').getBoundingClientRect(),pin=document.querySelector('#pin').getBoundingClientRect();return {top:Math.round(f.top),pinBottom:Math.round(pin.bottom)};});
  assert(foc.top>=foc.pinBottom-1,`a focused answer is not hidden under the pinned drawing (${foc.top} v ${foc.pinBottom}) at ${width}px`);
  await p.close();
 }
 // OCR A (?board=ocr): the same ten steps with OCR A's header, tips and saved progress, and no AQA words or lesson links.
 {
  const ctx3=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),p3=await ctx3.newPage();
  await p3.goto(base+PATH+'?board=ocr');await p3.waitForFunction(()=>window.__syn);
  const text=[];for(let k=0;k<10;k++){await p3.evaluate(k=>window.__syn.at(k,1),k);text.push((await p3.locator('body').innerText()).replace('AQA',''));}
  assert.match(text[0],/5\.1\.3\(d\)/);assert.equal(await p3.locator('.board-seg a[aria-current="true"]').innerText(),'OCR A');assert(!/AQA/.test(text.join(' ')),'no AQA wording for OCR A');assert.match(text[4],/Exocytosis releases the neurotransmitter/);
  assert(!/AQA/.test(await p3.evaluate(()=>JSON.stringify(window.__syn.QS))),'no AQA wording in the OCR A feedback');
  assert.equal(await p3.locator('a[href^="/alevel/#"]:visible').count(),0);assert.equal(await p3.locator('a[href="/alevel/summation/?board=ocr"]:visible').count(),1);
  await toTest(p3);await p3.evaluate(()=>window.__syn.at(1,1));await p3.locator('#snext').click();await p3.locator('#gate input[value="1"]').check();await p3.locator('#gcheck').click();
  assert.equal(await p3.locator('#gfb a').count(),0);assert.deepEqual(await p3.evaluate(()=>[!!localStorage.getItem('nj-synapse-ocr-v1'),!!localStorage.getItem('nj-synapse-v1')]),[true,false]);
  await p3.locator('.board-seg a[data-board="aqa"]').click();await p3.waitForFunction(()=>window.__syn&&document.body.dataset.board==='aqa');assert.match(await p3.locator('.specrow').innerText(),/3\.6\.2\.2/);
  await ctx3.close();
 }
 console.log('synapse simulation checks passed');
} finally { await browser.close(); server.close(); }
