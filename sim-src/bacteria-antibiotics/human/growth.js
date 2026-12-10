/* ================= Growth: a broth culture, binary fission and the growth curve =================
 Model (illustrative): 1000 bacteria per cm³ at the start; a lag of about 4 hours; then doubling every 30 minutes
 (logistic growth to a maximum of 2 × 10⁹ per cm³); a stationary phase; from 24 hours the number falls tenfold every 8 hours.
 The panel keeps the id "close" used by the engine. */
const GN0=1e3,GK=2e9,GG=.5,GT=40,GDEATH=24;
const GLAG=4,GEXP=13,gte=t=>Math.log(1+Math.exp(3*(t-GLAG)))/3;               // effective growing time (smooth end to the lag)
function gN(t){const r=Math.LN2/GG,e=gte(t),n=GK/(1+(GK/GN0-1)*Math.exp(-r*e));return t>GDEATH?n*Math.pow(10,-(t-GDEATH)/8):n;}
const gGen=t=>gte(t)/GG;
const PH=[[0,GLAG,"Lag"],[GLAG,GEXP,"Exponential"],[GEXP,GDEATH,"Stationary"],[GDEATH,GT,"Death"]];
const phaseAt=t=>PH.find(p=>t>=p[0]&&t<p[1])||PH[3];
const PHTXT={Lag:"<b>Lag phase.</b> The bacteria are adjusting to the new broth: making the enzymes they need. Few are dividing yet, so the number hardly changes.",
 Exponential:"<b>Exponential phase.</b> Plenty of nutrients and space: the birth rate is far greater than the death rate. The number doubles every generation (30 minutes here).",
 Stationary:"<b>Stationary phase.</b> Nutrients are running low and toxic waste is building up. The birth rate equals the death rate, so the number stays about the same.",
 Death:"<b>Death phase.</b> Nutrients are used up and toxic waste has built up. The death rate is greater than the birth rate, so the number falls."};
let cl={t:0,play:false,log:false,done:false};
function sup(n){return String(n).split("").map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]||(c==="-"?"⁻":c)).join("");}
function sci(v){if(v<1e4)return String(Math.round(v));const e=Math.floor(Math.log10(v)),m=v/Math.pow(10,e);return`${m.toFixed(1)} × 10${sup(e)}`;}
/* broth flask */
function flaskSVG(t){const N=gN(t),cl0=Math.min(1,N/GK),tur=Math.pow(cl0,.6);
 let s=`<rect width="200" height="230" fill="#f4f1e8"/><rect x="0" y="196" width="200" height="34" fill="#cdbfa0"/>`;
 s+=`<rect x="22" y="188" width="156" height="14" rx="3" fill="#7d8a93"/><rect x="30" y="202" width="140" height="6" fill="#5d686f"/>`;
 s+=`<path d="M84 40 V92 L40 172 Q36 186 52 188 H148 Q164 186 160 172 L116 92 V40 Z" fill="#eef4f6" stroke="#8fa3ae" stroke-width="1.6"/>`;
 s+=`<path d="M64 136 L44 172 Q41 184 54 185 H146 Q159 184 156 172 L136 136 Z" fill="rgb(${Math.round(244-26*tur)},${Math.round(236-38*tur)},${Math.round(200-90*tur)})" opacity="${(.75+.25*tur).toFixed(2)}"/>`;
 if(tur>.05)for(let i=0;i<Math.round(40*tur);i++){const R=rng(i*7+3),x=56+R()*88,y=142+R()*40;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".9" fill="#a8925a" opacity=".5"/>`;}
 s+=`<path d="M80 26 Q100 18 120 26 L118 44 H82 Z" fill="#f7f5ef" stroke="#cfc8b4"/><path d="M84 30 q6 -4 12 0 q6 4 12 0 q6 -4 10 0" stroke="#dcd6c4" fill="none"/>`;
 s+=`<path d="M92 50 V88" stroke="#fff" stroke-width="3" opacity=".6"/>`;
 s+=`<text x="100" y="222" text-anchor="middle" class="lab-s">shaking incubator</text>`;
 return s;}
/* binary fission: one large cell (DNA copied, then split) above a strip that doubles 1 > 2 > 4 > 8 > 16 */
function fisG(t){return gGen(Math.min(t,GEXP));}                       // generations so far: dividing stops when the broth runs out
function rodPath(L,w,sept){const R=w/2,neck=R*(1-.9*sept);return`M${(-L/2+R).toFixed(1)} ${-R} H${(-neck*.2).toFixed(1)} Q0 ${(-neck).toFixed(1)} ${(neck*.2).toFixed(1)} ${-R} H${(L/2-R).toFixed(1)} A${R} ${R} 0 0 1 ${(L/2-R).toFixed(1)} ${R} H${(neck*.2).toFixed(1)} Q0 ${neck.toFixed(1)} ${(-neck*.2).toFixed(1)} ${R} H${(-L/2+R).toFixed(1)} A${R} ${R} 0 0 1 ${(-L/2+R).toFixed(1)} ${-R}Z`;}
function bigCell(x,y,len,w,u,op){// u: progress through one cell cycle 0..1 (DNA copies at .35 to .65, septum from .8)
 const L=len*(1+u),sept=u>.8?(u-.8)/.2:0,R=w/2,two=u>=.35,dx=two?L*.2*Math.min(1,(u-.35)/.3):0;
 let s=`<g transform="translate(${x.toFixed(1)},${y})" opacity="${op}"><path d="${rodPath(L,w,sept)}" fill="#cde3b8" stroke="#4f7a3a" stroke-width="1.4"/>`;
 for(const sg of two?[-1,1]:[0])s+=`<ellipse cx="${(sg*dx).toFixed(1)}" cy="0" rx="${(R*.52).toFixed(1)}" ry="${(R*.36).toFixed(1)}" fill="none" stroke="#2f5d8a" stroke-width="2"/>`;
 return s+`</g>`;}
function miniCells(x,y,n,col){// n small rods in a 4 x 4 grid inside a box 36 wide
 const cols=n>=16?4:n>=4?Math.min(4,n):n,rows=Math.ceil(n/cols);let s="";
 for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols),cx=x+18+(c-(cols-1)/2)*8.4,cy=y+22+(r-(rows-1)/2)*8.6;s+=`<rect x="${(cx-3.6).toFixed(1)}" y="${(cy-2.1).toFixed(1)}" width="7.2" height="4.2" rx="2.1" fill="${col}" stroke="#4f7a3a" stroke-width=".7"/>`;}
 return s;}
function fissionSVG(t){const g=fisG(t),n=Math.floor(g),u=g-n,len=54,w=32;
 let s=`<rect width="200" height="230" fill="#f4f8f1" rx="10"/>`;
 // the large cell: after a split, the left daughter slides to the centre and the right one slides away and fades
 const k=u<.3?ease(u/.3):1,xc=lerp(100-len/2,100,k);
 s+=bigCell(xc,52,len,w,u,1);
 if(g>=1&&u<.3)s+=bigCell(100+len/2+26*k,52,len,w,0,(1-k).toFixed(2));
 s+=`<text x="100" y="98" text-anchor="middle" class="lab-s">${u<.35?"grows":u<.65?"copies its DNA":u<.8?"DNA moves apart":"splits in two"}</text>`;
 // the doubling strip: 1, 2, 4, 8, 16 cells (n = 0 to 4); further doublings are counted but not drawn
 for(let i=0;i<5;i++){const x=2+i*39.2,on=Math.min(n,4)===i,past=i<Math.min(n,4),num=Math.pow(2,i);
  s+=`<rect x="${x.toFixed(1)}" y="112" width="36" height="44" rx="6" fill="${on?"#e3f0d6":"#fbfdf9"}" stroke="${on?"#4f7a3a":"#b5c3ad"}" stroke-width="${on?2.2:1}" opacity="${on||past?1:.5}"/>`+miniCells(x,112,num,on||past?"#cde3b8":"#e9efe4")+`<text x="${(x+18).toFixed(1)}" y="170" text-anchor="middle" class="rnum ax" style="font-size:11px">${num}</text>`;
  if(i<4)s+=`<path d="M${(x+37.2).toFixed(1)} 134 h1.6" stroke="#4f7a3a" stroke-width="1.6"/>`;}
 s+=`<text x="100" y="196" text-anchor="middle" class="lab-s" style="font-size:13px">n = ${n} division${n===1?"":"s"}</text><text x="100" y="218" text-anchor="middle" class="lab-s" style="font-size:15px;font-weight:700">2${sup(n)} = ${(Math.pow(2,n)).toLocaleString("en-GB").replace(/,/g,"\u202f")} cell${n?"s":""}</text>`;
 return s;}
/* graph */
const GX=t=>52+t/GT*330,GYL=v=>200-v/2.5e9*180,GYG=v=>200-(Math.log10(Math.max(v,100))-2)/8*180;
function graphSVG(t){const Y=cl.log?GYG:GYL;let s=`<rect width="400" height="240" class="gbg"/>`;
 PH.forEach(([a,b,nm],k)=>{s+=`<rect x="${GX(a).toFixed(1)}" y="20" width="${(GX(b)-GX(a)).toFixed(1)}" height="180" class="pb pb${k}"/><text x="${((GX(a)+GX(b))/2).toFixed(1)}" y="34" text-anchor="middle" class="rnum ph" style="font-size:10px">${nm}</text>`;});
 if(cl.log){for(let e=2;e<=10;e++){const y=GYG(Math.pow(10,e));s+=`<path d="M52 ${y.toFixed(1)} H382" class="ggrid"/><text x="46" y="${(y+4).toFixed(1)}" text-anchor="end" class="rnum ax">10${sup(e)}</text>`;}}
 else{for(let k=0;k<=5;k++){const v=k*.5e9,y=GYL(v);s+=`<path d="M52 ${y.toFixed(1)} H382" class="ggrid"/><text x="46" y="${(y+4).toFixed(1)}" text-anchor="end" class="rnum ax">${k?(k*.5).toFixed(1):"0"}</text>`;}s+=`<text x="54" y="16" class="rnum ax">× 10⁹</text>`;}
 for(let h=0;h<=GT;h+=8)s+=`<text x="${GX(h).toFixed(1)}" y="216" text-anchor="middle" class="rnum ax">${h}</text>`;
 s+=`<path d="M52 20 V200 H382" class="gaxis"/><text x="217" y="234" text-anchor="middle" class="rnum ax">Time / hours</text><text transform="translate(12,110) rotate(-90)" text-anchor="middle" class="rnum ax">Bacteria per cm³${cl.log?" (log scale)":""}</text>`;
 let d="";for(let x=0;x<=t+1e-9;x+=.1)d+=(d?"L":"M")+GX(x).toFixed(1)+" "+Y(gN(x)).toFixed(1);
 s+=`<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="2.6" class="gcurve"/>`;
 s+=`<circle cx="${GX(t).toFixed(1)}" cy="${Y(gN(t)).toFixed(1)}" r="5" class="gpt"/>`;
 return s;}
function clAria(){const t=cl.t;return`Growth curve, ${cl.log?"log":"linear"} scale, drawn up to ${Math.floor(t)} hours. Now: ${sci(gN(t))} bacteria per cm³, ${phaseAt(t)[2].toLowerCase()} phase.`;}
function clRender(){const el=$("#p-close");if(!el)return;const t=cl.t;
 el.innerHTML=`<div class="fig app"><div class="grow2"><div><h3 class="figh">Broth culture</h3><svg id="gflask" class="gsv" viewBox="0 0 200 230" role="img" aria-label="Conical flask of nutrient broth with a cotton-wool plug, on a shaking incubator. It gets cloudier as the bacteria multiply.">${flaskSVG(t)}</svg></div>`+
 `<div><h3 class="figh">Binary fission</h3><svg id="gfis" class="gsv" viewBox="0 0 200 230" role="img" aria-label="One bacterium grows, copies its circular DNA and splits into two identical cells. A strip below shows the number of cells doubling with each division: 1, 2, 4, 8, 16.">${fissionSVG(t)}</svg></div></div>`+
 `<div class="seg fit" role="group" aria-label="Graph scale"><button type="button" class="chip${cl.log?"":" sel"}" data-gs="lin" title="Linear scale" aria-label="Linear scale">${I("lin",18)} Linear</button><button type="button" class="chip${cl.log?" sel":""}" data-gs="log" title="Log scale" aria-label="Log scale">${I("lg",18)} Log</button></div>`+
 `<svg id="ggraph" class="gsv wide" viewBox="0 0 400 240" role="img" aria-label="${esc(clAria())}">${graphSVG(t)}</svg>`+
 `<div class="row trow"><button type="button" class="btn small icon" id="clplay" title="${cl.play?"Pause":t>=GT?"Replay":"Grow"}" aria-label="${cl.play?"Pause":t>=GT?"Replay":"Grow"}">${I(cl.play?"pause":t>=GT?"reset":"play",22)}</button><input type="range" id="clt" aria-label="Time in hours" min="0" max="${GT}" step="0.5" value="${t}"><span class="spec" id="cltv">${t.toFixed(1)} h</span></div>`+
 `<p class="read" id="gread">${sci(gN(t))} bacteria per cm³</p><p class="cap1" id="gcap">${PHTXT[phaseAt(t)[2]]}</p></div>`;}
function clDraw(){const t=cl.t,a=$("#gflask"),b=$("#gfis"),c=$("#ggraph");if(a)a.innerHTML=flaskSVG(t);if(b)b.innerHTML=fissionSVG(t);if(c){c.innerHTML=graphSVG(t);c.setAttribute("aria-label",clAria());}
 const r=$("#clt");if(r)r.value=t;const v=$("#cltv");if(v)v.textContent=t.toFixed(1)+" h";const g=$("#gread");if(g)g.textContent=sci(gN(t))+" bacteria per cm³";const p=$("#gcap");if(p)p.innerHTML=PHTXT[phaseAt(t)[2]];}
function clStep(dt){if(!cl.play)return;cl.t=Math.min(GT,cl.t+dt*(cl.t<6?1.2:3));if(cl.t>=GT){cl.play=false;if(!cl.done){cl.done=true;addRun("growth",{});}clRender();return;}clDraw();}
$("#p-close").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.gs){cl.log=b.dataset.gs==="log";clRender();if(cl.log)addRun("logview",{});return;}
 if(b.id==="clplay"){if(cl.t>=GT)cl.t=0;cl.play=!cl.play;if(RM.matches&&cl.play){cl.t=GT;cl.play=false;if(!cl.done){cl.done=true;addRun("growth",{});}}clRender();}});
$("#p-close").addEventListener("input",e=>{if(e.target.id==="clt"){cl.t=+e.target.value;cl.play=false;if(cl.t>=GT&&!cl.done){cl.done=true;addRun("growth",{});}clDraw();}});
