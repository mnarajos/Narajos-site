/* Summation and inhibitory synapses: one shared model for every course that needs it.
   The page sets the course: <main data-board="aqa" data-store="...">. The drawing, the graph and the steps are the same for
   every exam board; BOARDS holds only the words that differ. See docs/summation-simulation.md before adding a board. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const ez=t=>t*t*(3-2*t);
const n1=v=>Math.round(v*10)/10;
const RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const MAIN=$("main"),BOARD=MAIN.dataset.board||"aqa",KEY=MAIN.dataset.store||"narajos-summation-"+BOARD;

const C={ach:"#aa4554",achS:"#6e2230",na:"#1f5fa8",naS:"#143f70",cl:"#a8327e",clS:"#6d1c50",nt:"#b5702a",ntS:"#6f3f0f",glow:"#e8a317",ink:"#14232b",trace:"#1f5a75"};

/* ---------- what each step shows ---------- */
/* An event is one impulse: n is the neurone, t is when it starts. One impulse takes 1 unit to cross; the graph runs for SPAN units. */
const SPAN=2.8,UNIT=2600;                       /* UNIT: milliseconds of animation for 1 unit */
const STEPS=[
 {t:"One impulse",ev:[["A",0]],c:"One impulse arrives in neurone A. Acetylcholine is released and sodium ions enter the postsynaptic neurone. Too few enter to reach the threshold, so there is no action potential.",tip:"Write \u201cthe threshold is not reached\u201d, not \u201ca weak action potential\u201d."},
 {t:"Temporal summation",ev:[["A",0],["A",.5],["A",1]],c:"Neurone A sends three impulses in quick succession. Enough acetylcholine is released in a short time for sodium ions to reach the threshold. There is an action potential.",tip:"Temporal: one presynaptic neurone, many impulses in a short time. Say what builds up and that the threshold is reached."},
 {t:"Spatial summation",ev:[["A",0],["B",0]],c:"Neurones A and B each send one impulse at the same time. Together they release enough acetylcholine for sodium ions to reach the threshold. There is an action potential.",tip:"Spatial: several presynaptic neurones, one postsynaptic neurone."},
 {t:"An inhibitory synapse",ev:[["C",0]],c:"Neurone C releases a different neurotransmitter. It opens chloride ion channels and chloride ions enter. The inside becomes more negative than the resting potential: the membrane is hyperpolarised.",tip:"The threshold does not change. The membrane potential moves further from it."},
 {t:"Excitation and inhibition together",ev:[["A",0],["B",0],["C",0]],c:"Neurones A, B and C each send one impulse at the same time. Chloride ions make the inside more negative, so more sodium ions must enter to reach the threshold. There is no action potential.",tip:"Write \u201cmore sodium ions must enter to reach the threshold\u201d. Students often leave this out."}
];
STEPS.forEach(s=>{s.dur=SPAN*UNIT;});
/* Prediction questions, asked before the step that answers them (Test yourself). Option 0 is correct; order is the order on screen. */
const QS={
 1:{id:"q-temp",stem:"One impulse in neurone A did not reach the threshold. Neurone A now sends three impulses in quick succession. What happens?",order:[1,0,3,2],opts:[
  ["Enough acetylcholine is released in a short time to reach the threshold.","Each impulse arrives before the membrane is back at its resting potential, so more sodium ions enter in a short time. This is temporal summation."],
  ["Each impulse has the same small effect, so the threshold is not reached.","The second impulse arrives before the membrane is back at its resting potential, so its effect is added to the first."],
  ["Each impulse causes a small action potential in the postsynaptic neurone.","Below the threshold there is no action potential at all. Action potentials are all-or-nothing."],
  ["Sodium ions keep entering, so the postsynaptic membrane is hyperpolarised.","Sodium ions are positive. When they enter, the inside becomes less negative: the membrane is depolarised."]]},
 2:{id:"q-spat",stem:"Neurones A and B now each send one impulse at the same time. What happens?",order:[2,3,0,1],opts:[
  ["The threshold is reached. This is spatial summation.","Two presynaptic neurones release acetylcholine onto the same postsynaptic neurone, so enough sodium ions enter to reach the threshold."],
  ["The threshold is reached. This is temporal summation.","The threshold is reached, but temporal summation is several impulses from one presynaptic neurone. Here there are two neurones."],
  ["The threshold is not reached, because each neurone sends only one impulse.","The two effects add together, because both neurones form a synapse with the same postsynaptic neurone."],
  ["The threshold is not reached, because the two impulses cancel out.","Both synapses let sodium ions in, so both depolarise the membrane. Their effects add together."]]},
 3:{id:"q-inh",stem:"Neurone C releases a neurotransmitter that opens chloride ion channels. What happens in the postsynaptic neurone?",order:[3,1,0,2],opts:[
  ["Chloride ions enter and the inside becomes more negative.","Chloride ions are negative, so the inside becomes more negative than the resting potential. The membrane is hyperpolarised."],
  ["Chloride ions enter and the inside becomes less negative.","Chloride ions do enter, but they are negative, so the inside becomes more negative."],
  ["Chloride ions leave and the inside becomes more negative.","Chloride ions enter here. If negative ions left, the inside would become less negative."],
  ["Chloride ions enter and the threshold becomes more negative.","The threshold does not change. The membrane potential moves further from it."]]},
 4:{id:"q-both",stem:"Neurones A, B and C now each send one impulse at the same time. What happens?",order:[0,2,1,3],opts:[
  ["The threshold is not reached, because more sodium ions would have to enter.","Chloride ions make the inside more negative, so the sodium ions that enter are not enough to reach the threshold."],
  ["The threshold is not reached, because no sodium ions can enter.","Sodium ions still enter at the synapses with A and B. Chloride ions entering at C offset their effect."],
  ["The threshold is reached, because A and B outnumber C.","It depends on the ions that enter, not on the number of neurones. Here the chloride ions keep the membrane below the threshold."],
  ["The threshold is reached, because chloride ions add to the depolarisation.","Chloride ions are negative, so they work against the depolarisation."]]}
};
/* Words that differ between exam boards: BOARDS.<board>={tips:{<step index>:"..."}}. AQA uses the words above. */
const BOARDS={aqa:{}};
const words=BOARDS[BOARD]||{};
if(words.tips)Object.keys(words.tips).forEach(k=>{STEPS[k].tip=words.tips[k];});

/* ---------- membrane potential ---------- */
const REST=-70,THR=-55,AMP={A:8.5,B:8.5,C:-7},ON=.62,PEAK=.78,TAU=.9;
/* the change in potential from one impulse, u units after it starts */
function psp(u){return u<=ON?0:u<PEAK?ez((u-ON)/(PEAK-ON)):Math.exp(-(u-PEAK)/TAU);}
const summed=(ev,t)=>REST+ev.reduce((s,e)=>s+AMP[e[0]]*psp(t-e[1]),0);
function crossing(ev){for(let t=0;t<=SPAN;t+=.002)if(summed(ev,t)>=THR)return t;return null;}
STEPS.forEach(s=>{s.fire=crossing(s.ev);});
/* once the threshold is reached, an action potential takes over from the summed potential */
const SPK=[[0,THR],[.05,40],[.13,-76],[.45,REST]];
function mv(k,t){
 const s=STEPS[k];
 if(s.fire==null||t<s.fire)return summed(s.ev,t);
 const u=t-s.fire;
 for(let i=1;i<SPK.length;i++)if(u<=SPK[i][0]){const a=SPK[i-1],b=SPK[i];return lerp(a[1],b[1],(u-a[0])/(b[0]-a[0]));}
 return REST;
}

/* ---------- geometry (viewBox 0 0 620 620) ---------- */
const VBFULL="0 0 620 620",VBPIN="0 0 620 338";
const X={A:112,B:308,C:504},HW=66,SY0=68,BY=106,PY=194,FY=236;     /* centres, bulb half width, top of the axon, bulb top, presynaptic face, postsynaptic face */
const bulb=x=>`M${x-13} ${SY0}V${BY-8}C${x-13} ${BY+6} ${x-HW} ${BY+2} ${x-HW} ${BY+44}V${PY-18}Q${x-HW} ${PY} ${x-HW+18} ${PY}H${x+HW-18}Q${x+HW} ${PY} ${x+HW} ${PY-18}V${BY+44}C${x+HW} ${BY+2} ${x+13} ${BY+6} ${x+13} ${BY-8}V${SY0}`;
const POST=`M640 262H602C592 262 590 ${FY} 574 ${FY}H42Q18 ${FY} 18 260V308Q18 332 42 332H574C590 332 592 306 602 306H640`;
const NOTCH=22,CHW=42;                                              /* receptor pocket spacing and receptor half width */
/* graph */
const GX=112,GW=496,GT=374,VT=-45,VB=-80,SC=5.6;
const gy=v=>GT+(VT-v)*SC,gx=t=>GX+GW*t/SPAN;

/* ---------- drawing ---------- */
const op=o=>o<1?` opacity="${n1(o*100)/100}"`:"";
const ion=(x,y,neg,o)=>`<path class="${neg?"cl":"na"}" d="M${n1(x)} ${n1(y-6)}L${n1(x+6)} ${n1(y)}L${n1(x)} ${n1(y+6)}L${n1(x-6)} ${n1(y)}Z" fill="${neg?C.cl:C.na}" stroke="${neg?C.clS:C.naS}" stroke-width="1"${op(o)}/>`;
/* neurotransmitter, drawn pointing down: acetylcholine is the slice used on the cholinergic synapse page; neurone C releases a round one */
function mol(x,y,c,o){
 if(c)return `<circle class="nt" cx="${n1(x)}" cy="${n1(y)}" r="8.5" fill="${C.nt}" stroke="${C.ntS}" stroke-width="1.6"${op(o)}/>`;
 return `<path class="ach" d="M${n1(x)} ${n1(y+10)}L${n1(x-9.5)} ${n1(y-6.5)}A19 19 0 0 1 ${n1(x+9.5)} ${n1(y-6.5)}Z" fill="${C.ach}" stroke="${C.achS}" stroke-width="1.6" stroke-linejoin="round"${op(o)}/>`;
}
function receptor(x,c,g){ /* two halves that move apart by g to open the channel */
 const top=FY-20,bot=FY+20,half=s=>{
  const a=x+s*(1+g),b=x+s*CHW,p=x+s*NOTCH,pocket=c?`L${p-s*10} ${top}A10 10 0 0 ${s>0?0:1} ${p+s*10} ${top}`:`L${p-s*11} ${top}L${p} ${top+19}L${p+s*11} ${top}`;
  return `<path d="M${n1(a)} ${bot}V${top}${pocket}L${b} ${top}V${bot}Z" fill="${c?"#f3dfc8":"#cfe9e4"}" stroke="${c?"#7a4a16":"#26786e"}" stroke-width="2.2" stroke-linejoin="round"/>`;};
 return `<rect x="${x-CHW}" y="${top+20}" width="${2*CHW}" height="20" fill="#fff"/>`+half(-1)+half(1);
}
const winF=(u,a,b,c,d)=>u<=a||u>=d?0:u<b?(u-a)/(b-a):u>c?(d-u)/(d-c):1;
const openF=u=>winF(u,.52,.6,.86,.94);
const MY=n=>n==="C"?FY-20.5:FY-13;                                  /* centre of a bound molecule */
/* where things are, u units after the impulse starts */
function vesicle(u){return lerp(BY+38,PY-24,ez(cl((u-.2)/.14)));}
function molAt(n,j,u){const s=j?1:-1,x=X[n],vy=vesicle(u),y0=vy;if(u<.36)return [x+s*10.5,y0,1];const q=ez(cl((u-.36)/.18));return [lerp(x+s*10.5,x+s*NOTCH,q),lerp(PY-24,MY(n),q),1-cl((u-.88)/.08)];}
function ionAt(n,j,u){
 const x=X[n],q=cl((u-.58-.05*j)/.22);
 if(u<.44)return null;
 const y=lerp(FY-32,FY+38+(j===1?10:0),q),end=x+[-24,0,24][j];
 return [q<.75?x:lerp(x,end,(q-.75)/.25),y,q<=0?0:1-cl((u-1.0)/.12),q];
}
function frame(k,p){
 const s=STEPS[k],t=p*SPAN,fired=s.fire!=null&&t>=s.fire;
 let pre="",post="",g="";
 const shown=k>=3?["A","B","C"]:["A","B"];
 for(const n of shown){
  const c=n==="C",x=X[n],us=s.ev.filter(e=>e[0]===n).map(e=>t-e[1]).filter(u=>u>=0),gl=Math.max(0,...us.map(u=>winF(u,0,.03,.26,.4)));
  pre+=`<path class="bulb" data-n="${n}" d="${bulb(x)}" fill="${c?"#f7e9da":"#ebe3f4"}" stroke="${c?"#8a5a24":"#79568a"}" stroke-width="3.2" stroke-linejoin="round"/>`;
  for(const u of us){const o=winF(u,0,.03,.26,.4);if(o>0){const h=cl(u/.2);pre+=`<path class="impulse" d="${bulb(x)}" fill="none" stroke="${C.glow}" stroke-width="6.5" stroke-linejoin="round" style="clip-path:inset(-4px -4px ${n1(100-100*h)}% -4px)"${op(o)}/>`;}}
  post+=receptor(x,c,9*Math.max(0,...us.map(openF)));
  /* one vesicle is always waiting; each impulse sends one down */
  const wait=!us.length||us.every(u=>u>.44);
  if(wait){const o=us.length?cl((Math.min(...us)-.44)/.06):1;pre+=`<g${op(o)}><circle cx="${x}" cy="${BY+38}" r="24" fill="#fff" stroke="${c?"#8a5a24":"#79568a"}" stroke-width="2.4"/>${mol(x-10.5,BY+38,c,1)}${mol(x+10.5,BY+38,c,1)}</g>`;}
  for(const u of us){
   if(u<.44){const y=vesicle(u),o=1-cl((u-.36)/.08);pre+=`<circle class="ves" cx="${x}" cy="${n1(y)}" r="24" fill="#fff" stroke="${c?"#8a5a24":"#79568a"}" stroke-width="2.4"${op(o)}/>`;}
   if(u<.97)for(let j=0;j<2;j++){const m=molAt(n,j,u);if(m[2]>0)g+=mol(m[0],m[1],c,m[2]);}
   for(let j=0;j<3;j++){const q=ionAt(n,j,u);if(q&&q[2]>0)g+=ion(q[0],q[1],c,q[2]);}
  }
  const io=Math.max(0,...us.map(u=>winF(u,.6,.66,1.0,1.12)));
  if(io>0)g+=`<text class="ionl" x="${x+44}" y="${FY+48}" fill="${c?C.clS:C.naS}"${op(io)}>${c?"Cl\u207b":"Na\u207a"}</text>`;
 }
 const ap=fired?winF(t-s.fire,0,.06,.3,.5):0;
 return {pre,post,g,ap,fired,t,shown};
}
const PATHS=STEPS.map((s,k)=>{const a=[];for(let i=0;i<=700;i++){const t=SPAN*i/700;a.push([t,mv(k,t)]);}return a;});
function tracePath(k,t){let d="";for(const q of PATHS[k]){if(q[0]>t+1e-9)break;d+=(d?"L":"M")+n1(gx(q[0]))+" "+n1(gy(q[1]));}return d;}
/* where the words "action potential" go: beside the peak, on the side away from the earlier rise */
const apLabel=k=>{const x=gx(STEPS[k].fire);return x>GX+230?[x-10,"end"]:[x+30,"start"];};

const TICKS=[-50,-60,-70,-80];
const SVGS=`<defs><clipPath id="plot"><rect x="${GX}" y="${GT}" width="${GW}" height="${(VT-VB)*SC}"/></clipPath></defs>`+
 `<path d="${POST}" fill="#dcedf4" stroke="#3a789b" stroke-width="3.2" stroke-linejoin="round"/><path id="apg" d="${POST}" fill="none" stroke="${C.glow}" stroke-width="6.5" stroke-linejoin="round" opacity="0"/><g id="gpost"></g><g id="gpre"></g><g id="gmol"></g><g id="glab"></g>`+
 `<text x="40" y="322" fill="#1f5a75">postsynaptic neurone</text>`+
 `<g id="graph"><path d="M${GX} ${gy(REST)}H${GX+GW}" stroke="#a9b4ba" stroke-width="1.4" stroke-dasharray="3 6"/><path d="M${GX} ${n1(gy(THR))}H${GX+GW}" stroke="#a3221a" stroke-width="2.2" stroke-dasharray="11 6"/>`+
 `<path d="M${GX} ${GT}V${gy(VB)}H${GX+GW}" fill="none" stroke="${C.ink}" stroke-width="2.4"/>`+
 TICKS.map(v=>`<path d="M${GX-7} ${n1(gy(v))}H${GX}" stroke="${C.ink}" stroke-width="2"/><text x="${GX-11}" y="${n1(gy(v)+10)}" text-anchor="end" fill="${C.ink}">\u2212${-v}</text>`).join("")+
 `<text id="thl" x="${GX+GW}" y="${n1(gy(THR)+27)}" text-anchor="end" fill="#a3221a">threshold</text><text x="${GX+GW/2}" y="${n1(gy(VB)+32)}" text-anchor="middle" fill="${C.ink}">time</text>`+
 `<text transform="translate(26 ${n1((GT+gy(VB))/2)}) rotate(-90)" text-anchor="middle" fill="${C.ink}">potential (mV)</text>`+
 `<path id="trace" fill="none" stroke="${C.trace}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" clip-path="url(#plot)"/><circle id="dot" r="6.5" fill="${C.trace}"/><text id="apl" fill="${C.ink}">action potential</text></g>`;

/* ---------- state, saving ---------- */
const A={k:0,p:0,play:false,gate:false,mode:"learn"};
const runDone={};
let ST={checked:{}};
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.checked&&typeof r.checked==="object")ST={checked:r.checked};}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST));$("#save-warning").hidden=true;}catch(e){$("#save-warning").hidden=false;}}

/* ---------- questions ---------- */
let gateSel=-1,gateChecked=false;
function padPin(){document.documentElement.style.scrollPaddingTop=$("#pin").classList.contains("on")?($("#pin").offsetHeight+12)+"px":"";}
function pinCrop(on){$("#pin").classList.toggle("on",on);$("#ssvg").setAttribute("viewBox",on?VBPIN:VBFULL);$("#graph").style.display=on?"none":"";padPin();}
window.addEventListener("resize",padPin);
function showGate(){
 const q=A.mode==="test"?QS[A.k]:null,box=$("#gate");
 if(!A.gate||!q){box.hidden=true;box.innerHTML="";box.dataset.q="";pinCrop(false);return;}
 if(box.dataset.q===q.id&&!box.hidden)return;
 gateSel=-1;gateChecked=false;box.dataset.q=q.id;box.hidden=false;
 box.innerHTML=`<fieldset class="q"><legend><span class="badge">Predict first</span><br>${q.stem}</legend><div id="gopts">`+
  q.order.map(oi=>`<label class="opt"><input type="radio" name="gq" value="${oi}"><span class="otext">${q.opts[oi][0]}<span class="mark"></span></span></label>`).join("")+
  `</div><div class="row" id="grow"><button type="button" class="btn primary" id="gcheck" disabled>Check</button></div><div id="gfb" aria-live="polite"></div></fieldset>`;
 box.querySelectorAll("input").forEach(i=>i.addEventListener("change",()=>{gateSel=+i.value;$("#gcheck").disabled=gateChecked;}));
 $("#gcheck").onclick=checkGate;
 pinCrop(true);
}
function checkGate(){
 if(gateSel<0||gateChecked)return;const q=QS[A.k],ok=gateSel===0;gateChecked=true;
 ST.checked[q.id]=true;save();runDone[q.id]=true;
 $("#gate").querySelectorAll(".opt").forEach(l=>{const i=l.querySelector("input"),v=+i.value;l.classList.add("out");i.disabled=true;
  if(v===0){l.classList.add("right");l.querySelector(".mark").textContent="Correct answer";}
  if(v===gateSel&&v!==0){l.classList.add("wrong");l.querySelector(".mark").textContent="Your answer";}});
 $("#gfb").innerHTML=`<div class="fb ${ok?"good":"bad"} new"><h3>${ok?"Yes":"Not quite"}</h3><p>${q.opts[gateSel][1]}</p>${ok?"":`<p>${q.opts[0][1]}</p><p><a href="${MAIN.dataset.lesson}" target="_blank" rel="noopener noreferrer">Revise this in the lesson (opens in a new tab)</a></p>`}<p><button type="button" class="btn primary" id="gcont">Continue</button></p></div>`;
 $("#grow").hidden=true;$("#gcont").onclick=endGate;
 renderList();ui();
 try{$("#gcont").focus({preventScroll:true});}catch(e){}
}
function endGate(){
 A.gate=false;A.play=true;if(RM){A.p=1;A.play=false;}
 $("#gate").dataset.q="";refresh();
 try{$(".figcard").scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});$("#snext").focus({preventScroll:true});}catch(e){}
}
function renderList(){
 const ids=Object.keys(QS).map(k=>QS[k]).filter(q=>ST.checked[q.id]);
 $("#checked").innerHTML=ids.length?`<p><b>Answers checked:</b></p><ul>${ids.map(q=>`<li>${q.stem}</li>`).join("")}</ul>`:"";
}

/* ---------- controls: Play and Next step each play one step, then wait ---------- */
function refresh(){draw();say();showGate();ui();}
function run(){A.play=true;if(RM){A.p=1;A.play=false;}}
function arrive(k){
 A.k=k;A.p=0;const q=A.mode==="test"?QS[k]:null;
 if(q&&!runDone[q.id]){A.gate=true;A.play=false;}else{A.gate=false;run();}
}
function toNext(){
 if(A.gate)return;
 if(A.p===0&&!A.play)run();
 else if(A.p<1){A.p=1;A.play=false;}
 else if(A.k<STEPS.length-1)arrive(A.k+1);
 refresh();
}
function toBack(){
 A.play=false;
 if(!A.gate&&A.p>0&&(A.p<1||A.k===0))A.p=0;else if(A.k>0){A.k--;A.p=1;}
 A.gate=false;refresh();
}
function toPlay(){if(A.gate)return;if(A.play)A.play=false;else{if(A.p>=1)A.p=0;run();}refresh();}
function restart(){A.k=0;A.p=0;A.play=false;A.gate=false;for(const id in runDone)delete runDone[id];}
function toReset(){restart();refresh();}
function jump(k){A.k=k;A.p=1;A.play=false;A.gate=false;refresh();}
function setMode(m){
 if(m===A.mode)return;
 A.mode=m;restart();refresh();
 try{$(".figcard").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"});}catch(e){}
}
function ui(){
 const b=$("#splay");b.innerHTML=`<span class="pi" aria-hidden="true">${A.play?"\u23f8":"\u25b6"}</span>${A.play?"Pause":"Play"}`;b.setAttribute("aria-label",A.play?"Pause":"Play");
 b.disabled=A.gate;
 $("#sback").disabled=A.k===0&&A.p===0;
 $("#snext").disabled=A.gate||(A.k===STEPS.length-1&&A.p>=1);
 document.querySelectorAll("#jump button").forEach((x,i)=>x.setAttribute("aria-current",i===A.k?"step":"false"));
 document.querySelectorAll("#modes button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===A.mode?"true":"false"));
 $("#mnote").textContent=A.mode==="learn"?"Watch each step and read what it shows.":"Predict what happens next, then watch it.";
}
let lastCap="",lastBan="";
function say(){
 const s=STEPS[A.k],n=`Step ${A.k+1} of ${STEPS.length}`,t=A.gate?"Predict what happens next":s.t,end=A.mode==="learn"&&A.k===STEPS.length-1&&A.p>=1;
 const html=A.gate?`<h3 class="sr-only">${n}: predict what happens next</h3>`:`<h3 class="sr-only">${n}: ${s.t}</h3><p>${s.c}</p><p class="tip"><b>Exam tip:</b> ${s.tip}</p>`+(end?`<p class="endcta"><button type="button" class="btn primary" id="totest">Test yourself</button></p>`:"");
 $("#scap").classList.toggle("short",A.gate);
 if(html!==lastCap){lastCap=html;$("#scap").innerHTML=html;}
 const tp=$("#scap .tip");if(tp)tp.classList.toggle("on",A.p>=1);
 $("#bn").textContent=n;$("#bt").textContent=t;
 const bars=$("#bar").children;for(let i=0;i<bars.length;i++)bars[i].className=i<A.k?"on":i===A.k?"cur":"";
 const key=n+t;if(lastBan&&key!==lastBan&&!RM){const b=$("#banner");b.classList.remove("flash");void b.offsetWidth;b.classList.add("flash");}lastBan=key;
 $("#ssvg").setAttribute("aria-label",A.gate?`Synapses on one postsynaptic neurone, step ${A.k+1} of ${STEPS.length}: waiting for your prediction.`:`Synapses on one postsynaptic neurone with a graph of its membrane potential, step ${A.k+1} of ${STEPS.length}: ${s.t}.`);
}
function draw(){
 const f=frame(A.k,A.p);
 $("#gpre").innerHTML=f.pre;$("#gpost").innerHTML=f.post;$("#gmol").innerHTML=f.g;$("#apg").setAttribute("opacity",n1(f.ap*100)/100);
 $("#glab").innerHTML=f.shown.map(n=>{const c=n==="C",col=c?"#6b4112":"#4d3566";return `<text x="${X[n]}" y="28" text-anchor="middle" fill="${col}">neurone ${n}</text><text x="${X[n]}" y="58" text-anchor="middle" fill="${col}">${c?"inhibitory":"excitatory"}</text>`;}).join("");
 $("#trace").setAttribute("d",tracePath(A.k,f.t));
 const v=mv(A.k,f.t),d=$("#dot");d.setAttribute("cx",n1(gx(f.t)));d.setAttribute("cy",n1(gy(v)));d.setAttribute("opacity",v>VT||v<VB?0:1);
 const l=$("#apl");if(f.fired){const q=apLabel(A.k);l.setAttribute("x",n1(q[0]));l.setAttribute("text-anchor",q[1]);l.setAttribute("y",GT+24);l.style.display="";}else l.style.display="none";
}
let last=0;
function tick(ts){
 const dt=last?Math.min(ts-last,100):0;last=ts;
 if(A.play&&A.p<1){A.p=Math.min(1,A.p+dt/STEPS[A.k].dur);if(A.p>=1){A.play=false;say();ui();}draw();}
 requestAnimationFrame(tick);
}
function build(){
 $("#ssvg").innerHTML=SVGS;
 $("#bar").innerHTML=STEPS.map(()=>"<i></i>").join("");
 $("#jump").innerHTML=STEPS.map((s,i)=>`<li><button type="button" class="chip" data-k="${i}" aria-label="Go to step ${i+1}: ${s.t}">${i+1}</button></li>`).join("");
 document.querySelectorAll("#jump button").forEach(b=>b.onclick=()=>jump(+b.dataset.k));
 document.querySelectorAll("#modes button").forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 $("#scap").addEventListener("click",e=>{if(e.target&&e.target.id==="totest")setMode("test");});
 $("#sback").onclick=toBack;$("#snext").onclick=toNext;$("#splay").onclick=toPlay;$("#sreset").onclick=toReset;
 renderList();refresh();requestAnimationFrame(tick);
}
window.__sum={A,STEPS,QS,SPAN,REST,THR,X,mv,summed,molAt,ionAt,openF,BOARD,at:(k,p)=>{A.k=k;A.p=p;A.play=false;A.gate=false;refresh();}};
build();
})();
