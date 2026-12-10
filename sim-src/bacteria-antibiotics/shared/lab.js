/* ================= Practical: the aseptic bench =================
//@@ alevel
 Steps follow the AQA handbook (RP6 Part A): disinfect the work sheet and light the Bunsen (roaring flame);
//@@ human
 Steps follow standard school aseptic technique: disinfect the work sheet and light the Bunsen (roaring flame);
//@@ end
 flame the neck of the McCartney bottle and add 2 to 3 drops with a sterile pipette, lid lifted only at an angle;
//@@ alevel
 spread with a sterile spreader and rest the lawn; press the multi-disc ring flat with forceps; two pieces of tape and
//@@ human
 spread with a sterile spreader and rest the lawn; place three antibiotic discs and a control disc with sterile forceps; two pieces of tape and
//@@ end
 label the base; invert and incubate at 25 °C for 48 hours. Used pipettes and spreaders go straight into disinfectant. */
//@@ alevel
const STEPS=[["bunsen","Disinfect the work sheet and light the Bunsen"],["drop","Flame the neck of the bottle and add 2 to 3 drops"],["spread","Spread the drops with a sterile spreader"],["ring","Press the multi-disc ring flat with forceps"],["tape","Two pieces of tape; label the base"],["inc","Invert the plate and incubate at 25 °C"]];
//@@ human
const STEPS=[["bunsen","Disinfect the work sheet and light the Bunsen"],["drop","Flame the neck of the bottle and add 2 to 3 drops"],["spread","Spread the drops with a sterile spreader"],["ring","Place the four discs with sterile forceps"],["tape","Two pieces of tape; label the base"],["inc","Invert the plate and incubate at 25 °C"]];
//@@ end
const DUR=[2.2,4.2,4,3.2,2.6,3.2];
let cRuns=[],cId=0,cr=null,showRun=null;
let labT=performance.now(),labKey="";
function labOp(){if(RM.matches||window.__labHold)return 1;const e=(performance.now()-labT)/1000;return e<5?1:e<6.2?1-(e-5)/1.2:0;}
function labShow(){labT=performance.now();}
function cNew(){labShow();cr={step:0,anim:null,flame:0,plate:null,speed:1,seed:(cId+1)*7919+hash("rp6")};}
function cApply(){cNew();ST.plateSeen=0;if(typeof plReset==="function")plReset();if(typeof renderTasks==="function")renderTasks();cSync();}
const cmatch=(s,n)=>!n||!n.ev||s.ev===n.ev||(n.ev==="lawn"&&s.ev==="plate");
const cdesc=()=>"a fresh agar plate and a broth culture of E. coli K-12";
const cshort=s=>s&&s.ev?({lawn:"your lawn",plate:"your plate"}[s.ev]||s.ev):"";
function addRun(ev,data){cId++;const r={id:cId,s:{ev},d:data};cRuns.push(r);save();onRun("x",r);}
function doStep(){if(cr.anim||cr.step>5)return;labShow();cr.anim={k:cr.step,t:0,dur:DUR[cr.step]};cSync();}
function finishAnim(){const k=cr.anim.k;cr.anim=null;cr.step=k+1;if(k===0)cr.flame=1;
 if(k===2)addRun("lawn",{});
 if(k===5){cr.plate=makePlate(cr.seed);addRun("plate",{seed:cr.seed});plStartIncubation();say("The plate is incubating. Open the Plate tab.");}
 cSync();}
/* phones: the bench view zooms to the part of the scene that matters for each step (same aspect ratio throughout) */
const VBF=[0,0,560,440],VBS=[[30,40,500,394],[100,78,460,362],[110,86,450,354],[180,100,380,299],[40,125,400,315],[200,95,360,283]];
const isPh=()=>matchMedia("(max-width:560px)").matches;
let VB=null;
function vbTarget(){if(!cr||!isPh())return VBF;const k=cr.anim?cr.anim.k:cr.step;return VBS[Math.min(5,Math.max(0,k))];}
function vbStr(){if(!VB)VB=vbTarget().slice();return VB.map(v=>v.toFixed(1)).join(" ");}
function vbTick(dt){const T=vbTarget();if(!VB){VB=T.slice();return;}let d=0;for(let i=0;i<4;i++){const q=RM.matches?1:Math.min(1,dt*4);VB[i]+= (T[i]-VB[i])*q;d+=Math.abs(T[i]-VB[i]);}if(d<.3)VB=T.slice();const b=$("#bench");if(b)b.setAttribute("viewBox",vbStr());}
function cStep(dt){vbTick(dt);if(cr&&!cr.anim&&!RM.matches&&!window.__labHold){const e=performance.now()-labT;if(e>4900&&e<6400)cDraw();}if(!cr||!cr.anim)return;const a=cr.anim;a.t+=dt*(RM.matches?3:cr.speed);if(a.t>=a.dur){finishAnim();return;}cDraw();}

/* ---------- drawing ---------- */
const BD=`<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3efe6"/><stop offset="1" stop-color="#e6dfd0"/></linearGradient>
<linearGradient id="benchg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6a72"/><stop offset="1" stop-color="#3e4a52"/></linearGradient>
<linearGradient id="sheet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8fa"/><stop offset="1" stop-color="#d9e4ea"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8790"/><stop offset=".35" stop-color="#e3e8ec"/><stop offset=".6" stop-color="#a9b3bb"/><stop offset="1" stop-color="#6b757e"/></linearGradient>
<linearGradient id="metalD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b545c"/><stop offset=".4" stop-color="#9aa4ac"/><stop offset="1" stop-color="#454d55"/></linearGradient>
<linearGradient id="hose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8873f"/><stop offset="1" stop-color="#b35a1f"/></linearGradient>
<linearGradient id="flameO" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3b63d8" stop-opacity=".95"/><stop offset=".6" stop-color="#86a9ff" stop-opacity=".55"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></linearGradient>
<linearGradient id="flameI" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1b3aa8"/><stop offset="1" stop-color="#5fd3ff"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe2ec" stop-opacity=".75"/><stop offset=".2" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="#e3eef4" stop-opacity=".35"/><stop offset=".85" stop-color="#d4e5ee" stop-opacity=".45"/><stop offset="1" stop-color="#b7cfdc" stop-opacity=".8"/></linearGradient>
<linearGradient id="broth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ead77f"/><stop offset="1" stop-color="#c9ad4a"/></linearGradient>
<linearGradient id="virkon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5cdf0"/><stop offset="1" stop-color="#c7a4dc"/></linearGradient>
<linearGradient id="etoh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef6fb"/><stop offset="1" stop-color="#d6e8f2"/></linearGradient>
<radialGradient id="agarT" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f0e4b4"/><stop offset="1" stop-color="#d8c784"/></radialGradient>
<linearGradient id="lidG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".5" stop-color="#e6f1f6" stop-opacity=".25"/><stop offset="1" stop-color="#ffffff" stop-opacity=".6"/></linearGradient>
<linearGradient id="incg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dee2"/><stop offset=".5" stop-color="#f4f6f7"/><stop offset="1" stop-color="#c9d0d5"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
const PX=300,PY=340;   // centre of the Petri dish on the bench
function dishBase(lawn,drops,ring){let s=`<ellipse cx="${PX}" cy="${PY+16}" rx="92" ry="22" fill="#000" opacity=".22" filter="url(#sh)"/>`;
 s+=`<path d="M${PX-92} ${PY} v10 a92 22 0 0 0 184 0 v-10" fill="#e9f2f6" fill-opacity=".6" stroke="#8fa3ae"/><ellipse cx="${PX}" cy="${PY}" rx="92" ry="22" fill="url(#agarT)" stroke="#8fa3ae"/><ellipse cx="${PX}" cy="${PY-1}" rx="86" ry="19" fill="none" stroke="#fff" stroke-opacity=".5"/>`;
 if(lawn>0)s+=`<ellipse cx="${PX}" cy="${PY}" rx="${(84*lawn).toFixed(1)}" ry="${(18*lawn).toFixed(1)}" fill="#d9c477" opacity=".55"/>`;
 if(drops>0)[[-24,-2],[0,4],[18,-4]].slice(0,Math.ceil(drops*3)).forEach(([dx,dy])=>s+=`<ellipse cx="${PX+dx}" cy="${PY+dy}" rx="6" ry="2.2" fill="#c9a943" opacity="${lawn>0?.9-lawn*.9:.9}"/>`);
//@@ alevel
 if(ring>0){const k=ring;s+=`<g opacity="${Math.min(1,k*2)}"><ellipse cx="${PX}" cy="${PY-1}" rx="40" ry="9" fill="none" stroke="#f6f2e6" stroke-width="5"/>`;
  for(let i=0;i<8;i++){const a=i/8*6.283,x=PX+60*Math.cos(a),y=PY-1+13*Math.sin(a);s+=`<path d="M${(PX+40*Math.cos(a)).toFixed(1)} ${(PY-1+9*Math.sin(a)).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#f6f2e6" stroke-width="3"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3" fill="#fbf8ef" stroke="#cfc6ad" stroke-width=".8"/>`;}
  s+=`</g>`;}
//@@ human
 if(ring>0){const k=ring;s+=`<g opacity="${Math.min(1,k*2)}">`;[[-40,-6],[40,-6],[40,8],[-40,8]].forEach(([dx,dy],i)=>{if(k*4>i)s+=`<ellipse cx="${PX+dx}" cy="${PY+dy}" rx="7" ry="3" fill="#fbf8ef" stroke="#cfc6ad" stroke-width=".8"/>`;});s+=`</g>`;}
//@@ end
 return s;}
function lidSVG(ang){return`<g transform="rotate(${ang.toFixed(1)} ${PX-88} ${PY-4})"><path d="M${PX-88} ${PY-4} v-9 a94 22 0 0 1 188 0 v9" fill="url(#lidG)" stroke="#7f95a1"/><ellipse cx="${PX+6}" cy="${PY-13}" rx="94" ry="22" fill="url(#lidG)" stroke="#7f95a1" stroke-width="1.2"/><path d="M${PX-60} ${PY-22} q60 -14 120 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></g>`;}
function spreaderSVG(x,y,ang){return`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M0 0 L34 -134" stroke="#f2f4f5" stroke-width="7" stroke-linecap="round"/><path d="M0 0 L34 -134" stroke="#aab6bd" stroke-width="1"/><path d="M-28 6 L12 0" stroke="#f2f4f5" stroke-width="7" stroke-linecap="round"/><path d="M-28 6 L12 0" stroke="#aab6bd" stroke-width="1"/></g>`;}
function pipetteSVG(x,y,ang,fill){return`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M0 0 L0 -96" stroke="#f4f8fb" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L0 -96" stroke="#9fb3bd" stroke-width=".8"/><ellipse cx="0" cy="-104" rx="5" ry="10" fill="#e9eef1" stroke="#9fb3bd"/>${fill?`<path d="M0 -2 L0 -30" stroke="#cdb04f" stroke-width="3"/>`:""}</g>`;}
function forcepsSVG(x,y,ang){return`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M-.8 0 C-2 -20 -7 -40 -7.5 -60 C-7.8 -78 -5 -92 0 -96 C5 -92 7.8 -78 7.5 -60 C7 -40 2 -20 .8 0 L.2 -6 C1.5 -24 4.6 -42 4.8 -60 C5 -76 3 -86 0 -89 C-3 -86 -5 -76 -4.8 -60 C-4.6 -42 -1.5 -24 -.2 -6 Z" fill="url(#metal)" stroke="#5b646c" stroke-width=".8"/>${[0,1,2,3,4].map(i=>`<path d="M${(-7.3).toFixed(1)} ${-52-i*4} h2.6 M4.7 ${-52-i*4} h2.6" stroke="#5b646c" stroke-width=".9"/>`).join("")}</g>`;}
//@@ alevel
function forcepsPos(p){const q=p;return[q<.3?lerp(220,PX,ease(q/.3)):q<.8?PX:lerp(PX,220,ease((q-.8)/.2)),q<.3?250:q<.8?PY-6:250];}
//@@ human
function forcepsPos(p){const D=[[-40,-6],[40,-6],[40,8],[-40,8]],j=Math.min(3,Math.floor(p*4)),u=p*4-j,[dx,dy]=D[j],[px,py]=j?D[j-1]:[-130,-60],m=ease(Math.min(1,u/.35));return[PX+lerp(px,dx,m),PY+lerp(py,dy,m)-6-(u<.35?Math.sin(m*Math.PI)*30:u>.75?(u-.75)/.25*30:0)];}
//@@ end
function bottleSVG(x,y,ang,cap){return`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M-20 -74 q0 -8 8 -10 h24 q8 2 8 10 v66 q0 8 -8 8 h-24 q-8 0 -8 -8z" fill="url(#glass)" stroke="#8fa3ae"/><path d="M-18 -52 h36 v44 q0 6 -6 6 h-24 q-6 0 -6 -6z" fill="url(#broth)" opacity=".92"/><ellipse cx="0" cy="-52" rx="18" ry="3" fill="#f1e29a"/><rect x="-11" y="-92" width="22" height="9" rx="2" fill="url(#glass)" stroke="#8fa3ae"/>${cap?`<rect x="-16" y="-104" width="32" height="20" rx="3" fill="#2f6fae" stroke="#1f4f80"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M${-13+k*4} -102 v16" stroke="#1f4f80" stroke-width=".8"/>`).join("")}`:""}<path d="M-14 -66 v52" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;}
function flameSVG(on){if(!on)return"";return`<g opacity="${on.toFixed(2)}"><path d="M88 196 C70 168 76 120 88 72 C100 120 106 168 88 196Z" fill="url(#flameO)"/><path d="M88 194 C80 178 81 160 88 138 C95 160 96 178 88 194Z" fill="url(#flameI)" opacity=".95"/></g>`;}
function incubatorSVG(p,plateIn){let s=`<g opacity="${Math.min(1,p*2).toFixed(2)}"><rect x="402" y="150" width="148" height="150" rx="8" fill="url(#incg)" stroke="#8d969c"/><rect x="414" y="170" width="124" height="100" rx="4" fill="#3c4650"/><path d="M414 220 h124" stroke="#6c7883" stroke-width="2"/><rect x="452" y="278" width="48" height="14" rx="3" fill="#20262b"/><text x="476" y="289" text-anchor="middle" class="lcd">25.0 °C</text>`;
 if(plateIn)s+=`<ellipse cx="476" cy="212" rx="40" ry="8" fill="#e6dcb0" stroke="#c0b38a"/><path d="M436 212 v-6 a40 8 0 0 1 80 0 v6" fill="#e9f2f6" fill-opacity=".5" stroke="#8fa3ae"/>`;
 return s+`</g>`;}
function benchSVG(){const a=cr.anim,k=a?a.k:-1,p=a?Math.min(1,a.t/a.dur):0,st=cr.step;
 const done=i=>st>i||(k===i&&p>=1);
 let s=`<svg id="bench" viewBox="${vbStr()}" role="img" aria-label="${esc(benchAria())}">${BD}<rect x="0" y="0" width="560" height="440" fill="url(#wall)"/><rect x="0" y="296" width="560" height="144" fill="url(#benchg)"/><path d="M0 296 H560" stroke="#7d8a92" stroke-width="2"/>`;
 // work sheet: wet with disinfectant before step 0, blotted after
 const wet=st===0?(k===0?1-ease(Math.min(1,p*2)):1):0;
 s+=`<path d="M150 322 L470 322 L500 392 L120 392 Z" fill="url(#sheet)" stroke="#9fb3bd"/><path d="M150 322 L470 322 L500 392 L120 392 Z" fill="#b9a2d6" opacity="${(wet*.35).toFixed(2)}"/><path d="M168 328 L300 328" stroke="#fff" stroke-width="3" opacity=".7"/>`;
 // heatproof mat, Bunsen, hose
 s+=`<ellipse cx="88" cy="334" rx="62" ry="12" fill="#000" opacity=".25" filter="url(#sh)"/><path d="M30 318 h118 l8 14 h-134 z" fill="#d9d2c3" stroke="#8f887a"/><path d="M22 332 h134 v5 h-134z" fill="#b8b0a0"/><path d="M40 312 C14 312 8 352 -10 366" fill="none" stroke="url(#hose)" stroke-width="9" stroke-linecap="round"/>`;
 s+=`<ellipse cx="88" cy="318" rx="34" ry="7" fill="url(#metalD)"/><rect x="54" y="306" width="68" height="12" rx="3" fill="url(#metalD)"/><rect x="38" y="304" width="22" height="8" rx="3" fill="url(#metalD)"/><rect x="80" y="196" width="16" height="112" fill="url(#metal)" stroke="#5f6870" stroke-width=".8"/><rect x="76" y="270" width="24" height="18" rx="2" fill="url(#metalD)"/><rect x="84" y="276" width="8" height="7" rx="1" fill="#2a2f34"/><path d="M78 196 h20 v4 h-20z" fill="#5f6870"/>`;
 s+=flameSVG(k===0?ease(Math.max(0,p*2-1)):cr.flame);
 if(cr.flame||k===0&&p>.5)for(const[x,y]of[[60,118],[122,104],[166,130]])s+=`<path d="M${x} ${y+44} q-8 -22 0 -44 q8 -22 0 -40" fill="none" stroke="#e07b39" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/><path d="M${x-5} ${y-36} l5 -10 5 10" fill="none" stroke="#e07b39" stroke-width="2" opacity=".7"/>`;
 // discard pot (disinfectant) and covered ethanol beaker, well away from the flame
 const tidy=k===5?Math.max(0,1-p*3):st>5?0:1;let pot=`<ellipse cx="500" cy="322" rx="30" ry="6" fill="#000" opacity=".22" filter="url(#sh)"/><path d="M472 236 h56 l-3 78 q0 6 -6 6 h-38 q-6 0 -6 -6z" fill="url(#glass)" stroke="#8fa3ae"/><path d="M474 262 h52 l-2 52 q0 5 -5 5 h-38 q-5 0 -5 -5z" fill="url(#virkon)" opacity=".85"/><path d="M469 236 h62" stroke="#8fa3ae" stroke-width="2"/>`;
 const usedPip=done(1),usedSpr=done(2);
 if(usedPip)pot+=pipetteSVG(498,300,8,false);
 if(usedSpr)pot+=spreaderSVG(512,304,-6);
 // bottle and discard pot are cleared away before the incubator appears
 if(tidy>0)s+=`<g opacity="${tidy.toFixed(2)}">${pot}${k===1?"":bottleSVG(420,318,0,true)}</g>`;
 const plateGone=k===5&&p>.55||st>5;
 // incubator appears for the last step
 if(k===5||st>5)s+=incubatorSVG(k===5?p:1,plateGone);
 if(!plateGone){
//@@ alevel
  const lawn=st>2?1:k===2?ease(p):0,drops=st>1?1:k===1&&p>.55?Math.min(1,(p-.55)/.3):0,ring=st>3?1:k===3&&p>.5?ease((p-.5)/.4):0;
//@@ human
  const lawn=st>2?1:k===2?ease(p):0,drops=st>1?1:k===1&&p>.55?Math.min(1,(p-.55)/.3):0,ring=st>3?1:k===3?Math.max(0,(p*4-.5)/4):0;
//@@ end
  let flip=k===5?ease(Math.min(1,p/.3)):0,slide=k===5?ease(Math.max(0,(p-.3)/.25)):0;
  let g=dishBase(lawn,drops,ring);
  const lift=k===1?(p>.35&&p<.85?1:0):k===2?(p<.9?1:0):k===3?(p>.25&&p<.85?1:0):0;
  g+=lidSVG(-26*lift);
  if(done(3)||k===4)g+=`<path d="M${PX-60} ${PY-18} l8 30 M${PX+52} ${PY-18} l-8 30" stroke="#fff" stroke-width="8" opacity=".45"/>`;
//@@ alevel
  if(done(4)||k===4&&p>.5)g+=`<text x="${PX-30}" y="${PY+28}" class="hand">E. coli K-12 · MN</text>`;
//@@ human
  if(done(4)||k===4&&p>.5)g+=`<text x="${PX-30}" y="${PY+28}" class="hand">E. coli K-12 · JB</text>`;
//@@ end
  if(flip||slide)g=`<g transform="translate(${(slide*176).toFixed(1)},${(-slide*122).toFixed(1)}) rotate(${(180*flip).toFixed(1)} ${PX} ${PY}) scale(${(1-slide*.55).toFixed(3)})" style="transform-origin:${PX}px ${PY}px">${g}</g>`;
  s+=g;}
 // moving tools for the current step
 if(k===1){const bx=p<.2?lerp(420,150,ease(p/.2)):p<.35?150:p<.55?lerp(150,420,ease((p-.35)/.2)):420,by=p<.35?318:318,ang=p<.2?lerp(0,-50,ease(p/.2)):p<.35?-50:p<.55?lerp(-50,0,ease((p-.35)/.2)):0;
  s+=bottleSVG(bx,by,ang,p<.05||p>.6);if(p>=.05&&p<=.6)s+=`<rect x="440" y="306" width="32" height="20" rx="3" fill="#2f6fae" stroke="#1f4f80"/>`;
  if(p>.15&&p<.35)s+=`<circle cx="112" cy="250" r="10" fill="#ffb347" opacity=".5"/>`;
  if(p>.35&&p<.95){const q=(p-.35)/.6;s+=pipetteSVG(q<.3?lerp(380,300,ease(q/.3)):q<.7?300:lerp(300,498,ease((q-.7)/.3)),q<.3?250:q<.7?318:lerp(318,300,ease((q-.7)/.3)),q<.7?0:8,q<.5);}}
 if(k===2&&p<.92){const q=p/.92,x=PX+20+Math.sin(q*Math.PI*6)*40,y=PY-2+Math.cos(q*Math.PI*6)*6;s+=spreaderSVG(x,y,0);}
 if(k===3){const[fx,fy]=forcepsPos(p);s+=forcepsSVG(fx,fy,10);}
 if(k===4&&p<.5)s+=`<rect x="${PX-70}" y="${PY-40-40*(1-p*2)}" width="26" height="10" fill="#fff" opacity=".7" transform="rotate(20 ${PX-60} ${PY-30})"/>`;
 // labels for the current step (leader lines touch the edge of the label block, never the text)
 s+=stepLabels(st,k);
 return s+`</svg>`;}
function lab(x0,y0,x1,y1,an,t,t2,light){const ph=matchMedia("(max-width:560px)").matches,ex=an==="start"?x1+(ph?16:12):x1-(ph?16:12),ey=y0>y1?y1+(t2?(ph?19:15):0)+(ph?8:5):y1-(ph?19:14),st=light?' style="fill:#eef2f4"':"";
 return`<path class="ldr" d="M${x0} ${y0} L${ex} ${ey}" stroke="${light?"#eef2f4":"#1f2a33"}" stroke-width="1"/><text class="lab-t" x="${x1}" y="${y1}" text-anchor="${an}"${st}>${t}</text>`+(t2?`<text class="lab-t" x="${x1}" y="${y1+(ph?19:15)}" text-anchor="${an}"${st}>${t2}</text>`:"");}
function stepLabels(st,k){const a=cr.anim,pp=a?Math.min(1,a.t/a.dur):0,key=[k>=0?k:st,cr.flame?1:0,a&&a.k===3&&pp>.3?1:0].join();if(key!==labKey){labKey=key;labShow();}
 const o=labOp();if(o<=0)return"";const s=stepLabels0(st,k);return o>=1?s:`<g opacity="${o.toFixed(2)}">${s}</g>`;}
function stepLabels0(st,k){const c=k>=0?k:st;let s="";
 if(c===0)s+=(cr.flame||cr.anim&&cr.anim.k===0&&cr.anim.t/cr.anim.dur>.5?lab(96,170,112,192,"start","Bunsen burner:","roaring blue flame"):lab(102,236,112,186,"start","Bunsen burner","(not lit yet)"))+`<text class="lab-t" x="486" y="368" text-anchor="end">Disinfected</text><text class="lab-t" x="486" y="${matchMedia("(max-width:560px)").matches?387:383}" text-anchor="end">work sheet</text>`;
 if(c===1)s+=lab(420,232,392,128,"start","Broth culture,","E. coli K-12")+lab(262,302,240,262,"end","Lid lifted only","at an angle");
 if(c===2)s+=lab(262,302,240,262,"end","Lid lifted only","at an angle")+lab(500,244,552,150,"end","Used pipette into","disinfectant");
//@@ alevel
 if(c===3){const a=cr.anim,pp=a&&a.k===3?Math.min(1,a.t/a.dur):1;if(a&&a.k===3){const[fx,fy]=forcepsPos(pp);s+=lab((fx+11).toFixed(1),(fy-62).toFixed(1),552,120,"end","Sterile forceps,","dipped in 70% ethanol");}if(pp>.55||!a)s+=lab(318,338,200,182,"start","Multi-disc ring");};
//@@ human
 if(c===3){const a=cr.anim,pp=a&&a.k===3?Math.min(1,a.t/a.dur):1;if(a&&a.k===3){const[fx,fy]=forcepsPos(pp);s+=lab((fx+11).toFixed(1),(fy-62).toFixed(1),552,120,"end","Sterile forceps,","dipped in 70% ethanol");}if(pp>.3||!a)s+=lab(340,342,200,182,"start","Discs: 3 antibiotics","and a control");};
//@@ end
 if(c===4)s+=lab(244,320,170,250,"end","Two pieces","of tape");
 
 if(cr.flame&&c>=1&&c<5)s+=`<text class="lab-t" x="150" y="40">Rising air near the flame</text><text class="lab-s" x="150" y="56">carries airborne microbes up, away from the plate</text>`;
 return s;}
//@@ alevel
function benchAria(){return["Bench before starting: a work sheet wet with disinfectant, an unlit Bunsen burner on a heatproof mat, a Petri dish of sterile nutrient agar, a McCartney bottle of broth culture and a pot of disinfectant.","Bunsen alight with a roaring blue flame. Next: flame the neck of the bottle and add drops of culture.","Drops of culture on the agar. Next: spread them.","Bacteria spread evenly over the agar. Next: add the multi-disc ring.","Ring pressed flat on the agar. Next: tape the lid and label the base.","Plate taped and labelled. Next: invert it and incubate.","The plate is in the incubator at 25 °C."][cr.step];}
//@@ human
function benchAria(){return["Bench before starting: a work sheet wet with disinfectant, an unlit Bunsen burner on a heatproof mat, a Petri dish of sterile nutrient agar, a McCartney bottle of broth culture and a pot of disinfectant.","Bunsen alight with a roaring blue flame. Next: flame the neck of the bottle and add drops of culture.","Drops of culture on the agar. Next: spread them.","Bacteria spread evenly over the agar. Next: add the discs.","Four discs on the agar: three antibiotics and a control. Next: tape the lid and label the base.","Plate taped and labelled. Next: invert it and incubate.","The plate is in the incubator at 25 °C."][cr.step];}
//@@ end

/* ---------- icons, stepper and caption ---------- */
//@@ alevel
const IC={bunsen:'<path d="M9 20h6M10 20l1-9h2l1 9M12 3c-2 3 0 5 0 6 1-1 2-3 0-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
//@@ human
const IC={curve:'<path d="M3 20h18M4 19c3 0 4-1 6-6s3-8 6-8h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',bunsen:'<path d="M9 20h6M10 20l1-9h2l1 9M12 3c-2 3 0 5 0 6 1-1 2-3 0-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
//@@ end
 drop:'<path d="M12 3v7M9 10h6l-1 4h-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 17c-1.5 2-1.5 3 0 3s1.5-1 0-3z" fill="currentColor"/>',
 spread:'<path d="M16 3L11 17M6 18h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 21c3-1 6 1 10 0s5-1 6-1" fill="none" stroke="currentColor" stroke-width="1.4"/>',
//@@ alevel
 ring:'<path d="M9 6h6l3 3v6l-3 3H9l-3-3V9z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="2.8" r="1.6" fill="currentColor"/><circle cx="21" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="21.2" r="1.6" fill="currentColor"/><circle cx="3" cy="12" r="1.6" fill="currentColor"/>',
//@@ human
 ring:'<circle cx="7" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2 2"/>',
//@@ end
 tape:'<ellipse cx="12" cy="12" rx="9" ry="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4v16M16 4v16" stroke="currentColor" stroke-width="2.6" opacity=".7"/>',
 inc:'<rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 13h10M9 9h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 ff:'<path d="M4 6 l7 6 -7 6 z M12 6 l7 6 -7 6 z" fill="currentColor"/>',
 play:'<path d="M7 5 l12 7 -12 7 z" fill="currentColor"/>',
 flask:'<path d="M9 3 h6 M10 3 v6 l-5 9 a2 2 0 0 0 2 3 h10 a2 2 0 0 0 2 -3 l-5 -9 V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.5 15 h9" stroke="currentColor" stroke-width="1.6"/>',
 dish:'<ellipse cx="12" cy="13" rx="9" ry="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 13v2a9 5 0 0 0 18 0v-2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="12.5" r="1.4" fill="currentColor"/><circle cx="14.5" cy="13.5" r="1" fill="currentColor"/>',
 chart:'<path d="M4 4 v16 h16" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 17 v-6 M12 17 v-9 M16 17 v-4" stroke="currentColor" stroke-width="2.4"/>',
 zoom:'<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14.5 14.5 L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 ruler:'<rect x="2" y="8" width="20" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4" stroke="currentColor" stroke-width="1.6"/>',
 turn:'<path d="M5 12a7 7 0 1 1 2 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M3 13l2 4 4-2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
 photo:'<rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12.5" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 6l1.4-2h5L16 6" fill="none" stroke="currentColor" stroke-width="1.6"/>',
 paper:'<path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12h7M9 16h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 lin:'<path d="M4 20h16M4 20L20 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 lg:'<path d="M4 4v16h16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 17c3 0 4-1 6-5s3-5 7-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 reset:'<path d="M5 12 a7 7 0 1 0 2 -5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 3 v5 h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'};
const I=(k,sz=22)=>`<svg class="inl" viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true">${IC[k]}</svg>`;
function stepperHTML(){let h=`<div class="stepper" role="group" aria-label="Method steps">`;
 STEPS.forEach((st,i)=>{const done=cr.step>i,cur=cr.step===i&&!cr.anim;
  h+=(i?`<span class="sline${cr.step>=i?" done":""}"></span>`:"")+`<button type="button" class="stp${done?" done":""}${cur?" cur":""}${cr.anim&&cr.anim.k===i?" watch":""}" data-step="${i}" title="${st[1]}" aria-label="${st[1]}${done?" (done)":""}"${cur?"":' tabindex="-1"'}>${I(st[0])}</button>`;});
 h+=`<button type="button" class="spd" id="spd" aria-label="Speed: times ${cr.speed}. Change speed">${I("ff",18)}×${cr.speed}</button><button type="button" class="spd icon" id="cnew" aria-label="Start again with a fresh plate" title="Start again">${I("reset",18)}</button></div>`;
 return h+`<p class="cap1" id="cap1" aria-live="polite">${capText()}</p>`;}
function capText(){const a=cr.anim;
//@@ alevel
 if(a)return["Disinfecting the work sheet, then lighting the Bunsen: air hole open for a roaring blue flame.","Lid off the bottle, neck through the flame, then 2 to 3 drops with a sterile pipette, the Petri dish lid lifted only at an angle. Pipette straight into disinfectant.","Spreading the drops evenly with a sterile spreader, lid lifted only at an angle. Spreader into disinfectant; the lawn rests for 5 to 10 minutes.","Forceps from 70% ethanol; the ring is placed on the agar and pressed flat. Forceps back into the ethanol.","Two pieces of tape hold the lid on: not sealed all round. Name, date and bacterium written on the base.","Plate upside down, into the incubator at 25 °C for 48 hours."][a.k];
//@@ human
 if(a)return["Disinfecting the work sheet, then lighting the Bunsen: air hole open for a roaring blue flame.","Lid off the bottle, neck through the flame, then 2 to 3 drops with a sterile pipette, the Petri dish lid lifted only at an angle. Pipette straight into disinfectant.","Spreading the drops evenly with a sterile spreader, lid lifted only at an angle. Spreader into disinfectant; the lawn rests for 5 to 10 minutes.","Forceps from 70% ethanol: three antibiotic discs and a control disc soaked in sterile water, spaced out and pressed gently. Forceps back into the ethanol.","Two pieces of tape hold the lid on: not sealed all round. Name, date and bacterium written on the base.","Plate upside down, into the incubator at 25 °C for 48 hours."][a.k];
//@@ end
 if(cr.step<6)return`Tap ${I(STEPS[cr.step][0],18)} to ${STEPS[cr.step][1].charAt(0).toLowerCase()+STEPS[cr.step][1].slice(1)}.`;
 return`The plate is incubating. Open the ${I("dish",18)} Plate tab.`;}

function cDraw(){if(!cr)return;$("#benchwrap").innerHTML=benchSVG();}
function cText(){const el=$("#stepbox");if(el)el.innerHTML=stepperHTML();}
function cSync(){cDraw();cText();if(typeof renderTabs==="function"&&panel)renderTabs();if(panel==="data")renderData();if(panel==="plate")plRender();}
$("#benchwrap").addEventListener("click",()=>{labShow();cDraw();});
$("#stepbox").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="spd"){cr.speed=cr.speed===1?3:cr.speed===3?10:1;cText();return;}
 if(b.id==="cnew"){cApply();return;}
 if(b.dataset.step!=null&&+b.dataset.step===cr.step)doStep();});
