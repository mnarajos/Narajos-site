/* ================= Close-up: diffusion from a disc into the agar =================
 Concentration relative to the disc: c(x,t) = erfc(x / (2√(Dt))), x in mm from the edge of the disc, t in hours.
 Bacteria are killed or cannot grow wherever c is above a threshold (0.3) before the lawn is established (10 hours);
 after that the dense lawn survives. In this model the two antibiotics are equally effective and differ only in how
 fast they diffuse (tetracycline D ≈ 3 mm² h⁻¹, colistin D ≈ 0.3 mm² h⁻¹): illustrative values chosen to give
 clear zones of 22 mm and 11 mm. */
const CLAB={H:{n:"tetracycline",D:2.98},C:{n:"colistin",D:.29}},CSTAR=.3,TCRIT=10;
function erfc(x){const t=1/(1+.3275911*Math.abs(x)),y=t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))))*Math.exp(-x*x);return x>=0?y:2-y;}
const conc=(x,t,D)=>t<=0?(x<=0?1:0):x<=0?1:erfc(x/(2*Math.sqrt(D*t)));
let cl={ab:"H",t:18,play:false};
const CX0=70,CPM=23,CY0=150,CAG=170;   // x of the disc edge (px), px per mm, top of agar, agar depth
const CR=(()=>{const r=rng(66),D=[];for(let i=0;i<420;i++)D.push({x:r()*20,y:r(),u:r(),j:r()*6.283});return D;})();
const CELLS=[...Array(26).keys()].map(i=>.4+i*.76);
function clSVG(){const D=CLAB[cl.ab].D,t=cl.t,tl=Math.min(t,TCRIT),g=1/(1+Math.exp(-(t-14)/3.2));
 let s=`<svg id="csvg" viewBox="0 0 560 360" role="img" aria-label="${esc(clAria())}"><rect width="560" height="360" fill="#f7f3e8"/>`;
 s+=`<rect x="0" y="${CY0}" width="560" height="${CAG}" fill="#e7d9a6"/><text class="lab-s" x="548" y="${CY0+CAG-10}" text-anchor="end">agar</text>`;
 // antibiotic molecules: shown with the density of the concentration at that point
 for(const d of CR){const c=conc(d.x,t,D);if(d.u<c*.9){const x=CX0+d.x*CPM+Math.sin(d.j+t*2)*2,y=CY0+6+d.y*(CAG-12)+Math.cos(d.j+t*2)*2;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" class="mol"/>`;}}
 for(let i=0;i<30;i++){const r=(i*37%97)/97;s+=`<circle cx="${(14+r*50).toFixed(1)}" cy="${(CY0+6+((i*53)%100)/100*(CAG-12)).toFixed(1)}" r="2.4" class="mol"/>`;}
 s+=`<rect x="4" y="${CY0-10}" width="${CX0-4}" height="10" rx="2" fill="#fbfaf4" stroke="#a49a7a"/>`;
 // bacteria on the surface
 let edge=null;
 for(const x of CELLS){const alive=conc(x,tl,D)<CSTAR,px=CX0+x*CPM;
  if(alive){if(edge==null)edge=x;const n=1+Math.round(3*g);for(let j=0;j<n;j++)s+=`<rect x="${(px-8+(j%2)*4).toFixed(1)}" y="${(CY0-7-j*7).toFixed(1)}" width="15" height="6.4" rx="3.2" class="cell"/>`;}
  else s+=`<rect x="${(px-7).toFixed(1)}" y="${CY0-7}" width="14" height="6.4" rx="3.2" class="dead"/>`;}
 if(edge!=null&&edge>.5){const ex=CX0+(edge-.38)*CPM;const R=ex>270,tx=(R?ex-8:ex+8).toFixed(1),an=R?' text-anchor="end"':'';s+=`<path d="M${ex.toFixed(1)} 52 V${CY0+4}" class="zedge"/><text class="lab-t" x="${tx}" y="62"${an}>edge of the clear zone</text><text class="lab-s" x="${tx}" y="84"${an}>too dilute here to stop growth</text>`;}
 s+=`<text class="lab-t" x="6" y="${CY0-18}">paper disc</text>`;
 s+=`<g transform="translate(16,${CY0+CAG+26})"><path d="M0 0 h${5*CPM}" class="sbar"/><path d="M0 -4 v8 M${5*CPM} -4 v8" class="sbar"/><text class="lab-s" x="${8+5*CPM}" y="5">5 mm</text></g>`;
 s+=`<rect class="t-disp" x="458" y="12" width="88" height="24" rx="4"/><text class="t-dtxt" x="502" y="29" text-anchor="middle">${Math.floor(t)} h</text>`;
 return s+`</svg>`;}
function clAria(){const D=CLAB[cl.ab].D;let e=null;for(const x of CELLS)if(conc(x,Math.min(cl.t,TCRIT),D)<CSTAR){e=x;break;}
 return`Cross-section of agar next to a paper disc of ${CLAB[cl.ab].n}, ${Math.floor(cl.t)} hours after incubation began. The antibiotic has diffused into the agar, most concentrated near the disc.`+(e!=null?` Bacteria are killed for about ${Math.max(0,e-.4).toFixed(0)} mm from the disc; beyond that a lawn grows.`:"");}
function clRender(){const el=$("#p-close");if(!el)return;el.innerHTML=`<div class="fig app"><div class="seg" role="group" aria-label="Antibiotic">${Object.entries(CLAB).map(([k,v])=>`<button type="button" class="chip${cl.ab===k?" sel":""}" data-ab="${k}">${k}: ${v.n}</button>`).join("")}</div><div id="clwrap">${clSVG()}</div><p class="tleg"><span><svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="4" class="mol"/></svg>${CLAB[cl.ab].n} molecule</span><span><svg viewBox="0 0 16 9" width="18" height="10" aria-hidden="true"><rect x="1" y="1" width="14" height="7" rx="3.5" class="cell"/></svg><i>E. coli</i> cell</span><span><svg viewBox="0 0 16 9" width="18" height="10" aria-hidden="true"><rect x="1" y="1" width="14" height="7" rx="3.5" class="dead"/></svg>killed</span></p>`+
 `<div class="row trow"><button type="button" class="btn small" id="clplay">${I("play",16)} ${cl.play?"Pause":"Play"}</button><label class="spec" for="clt">Time</label><input type="range" id="clt" min="0" max="48" step="1" value="${Math.floor(cl.t)}"><span class="spec" id="cltv">${Math.floor(cl.t)} h</span></div>`+
 `<p class="cap1">Near the disc the antibiotic is concentrated enough to kill the bacteria; further out it is too dilute. The clear zone ends where the concentration drops below that level.</p><p class="spec">Not to scale. Simulated: both antibiotics are equally effective here; only their diffusion speed differs.</p></div>`;}
function clDraw(){const w=$("#clwrap");if(w)w.innerHTML=clSVG();const r=$("#clt");if(r)r.value=Math.floor(cl.t);const v=$("#cltv");if(v)v.textContent=Math.floor(cl.t)+" h";}
function clStep(dt){if(!cl.play)return;cl.t+=dt*8;if(cl.t>=48){cl.t=48;cl.play=false;clRender();return;}clDraw();}
$("#p-close").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.ab){cl.ab=b.dataset.ab;clRender();return;}if(b.id==="clplay"){if(cl.t>=48)cl.t=0;cl.play=!cl.play;clRender();}});
$("#p-close").addEventListener("input",e=>{if(e.target.id==="clt"){cl.t=+e.target.value;cl.play=false;clDraw();}});
