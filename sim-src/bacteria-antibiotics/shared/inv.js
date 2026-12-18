/* ================= Investigate further: interactive investigations =================
 Each widget draws into the task panel (tab "Activity"). Widgets: contam, mystery, dil, well, conc.
 Dish drawings: viewBox 240 × 240, 2.4 px per mm, dish radius 45 mm. */
//@@ human
function erfc(x){const t=1/(1+.3275911*Math.abs(x)),y=t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))))*Math.exp(-x*x);return x>=0?y:2-y;}
//@@ end
const WS=2.4,WC=120,WR=45*WS;
const wp=(x,y)=>[WC+x*WS,WC+y*WS];
const COLDEFS=`<radialGradient id="wec" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffbea"/><stop offset=".55" stop-color="#ece2bd"/><stop offset="1" stop-color="#c9ba86"/></radialGradient>
<radialGradient id="wmic" cx=".36" cy=".33" r=".72"><stop offset="0" stop-color="#fff6b8"/><stop offset=".45" stop-color="#f5cf2e"/><stop offset="1" stop-color="#c2920a"/></radialGradient>
<radialGradient id="wstw" cx=".36" cy=".33" r=".72"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f4f1e7"/><stop offset="1" stop-color="#cbc4ad"/></radialGradient>
<radialGradient id="wpen"><stop offset="0" stop-color="#2d5a50"/><stop offset=".5" stop-color="#4c8272"/><stop offset=".82" stop-color="#8fb6a6"/><stop offset="1" stop-color="#e6eee8"/></radialGradient>
<radialGradient id="wbac" cx=".45" cy=".45"><stop offset="0" stop-color="#e4dcc0"/><stop offset=".55" stop-color="#f3efe1"/><stop offset=".92" stop-color="#f6f3e9"/><stop offset="1" stop-color="#ddd5bb"/></radialGradient>
<pattern id="wgran" width="2.2" height="2.2" patternUnits="userSpaceOnUse"><circle cx=".6" cy=".7" r=".35" fill="#1f453d"/><circle cx="1.7" cy="1.6" r=".3" fill="#b9d3c7"/></pattern>
<filter id="wsoft"><feGaussianBlur stdDeviation=".5"/></filter><filter id="wfz" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
<filter id="wlobe" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="9"/><feDisplacementMap in="SourceGraphic" scale="3.6"/></filter>`;
function colSVG(c){const[x,y]=wp(c.x,c.y),r=(c.r||1.4)*WS,X=x.toFixed(1),Y=y.toFixed(1),R=rng(hash(c.k+c.x.toFixed(2)+c.y.toFixed(2))),op=c.dim?` opacity="${c.dim}"`:"";
 const sh=()=>`<ellipse cx="${(x+r*.15).toFixed(1)}" cy="${(y+r*.22).toFixed(1)}" rx="${(r*1.05).toFixed(1)}" ry="${(r*1.02).toFixed(1)}" fill="#5a4f2c" opacity=".18" filter="url(#wsoft)"/>`,hl=(k=.3)=>`<ellipse cx="${(x-r*.32).toFixed(1)}" cy="${(y-r*.36).toFixed(1)}" rx="${(r*k).toFixed(2)}" ry="${(r*k*.7).toFixed(2)}" fill="#fff" opacity=".75"/>`;
 if(c.k==="ec")return`<g${op}>${sh()}<circle cx="${X}" cy="${Y}" r="${r.toFixed(1)}" fill="url(#wec)" stroke="#b3a36c" stroke-width=".5"/>${hl(.22)}</g>`;
 if(c.k==="mic")return`<g${op}>${sh()}<circle cx="${X}" cy="${Y}" r="${r.toFixed(1)}" fill="url(#wmic)" stroke="#a87f08" stroke-width=".5"/>${hl()}</g>`;
 if(c.k==="stw")return`<g${op}>${sh()}<circle cx="${X}" cy="${Y}" r="${r.toFixed(1)}" fill="url(#wstw)" stroke="#b5ad94" stroke-width=".5"/>${hl()}</g>`;
 if(c.k==="bac"){const n=14;let d="";for(let i=0;i<=n;i++){const a=i/n*6.283,q=r*(.72+R()*.42);d+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1);}
  let w="";for(let i=0;i<9;i++){const a0=R()*6.283,q0=r*(.15+R()*.2),q1=r*(.5+R()*.25),m=(q0+q1)/2,b=a0+(R()-.5)*.6;w+=`M${(x+q0*Math.cos(a0)).toFixed(1)} ${(y+q0*Math.sin(a0)).toFixed(1)} Q${(x+m*Math.cos(b)).toFixed(1)} ${(y+m*Math.sin(b)).toFixed(1)} ${(x+q1*Math.cos(a0)).toFixed(1)} ${(y+q1*Math.sin(a0)).toFixed(1)}`;}
  return`<g${op}><g filter="url(#wlobe)"><path d="${d}Z" transform="translate(.6 .9)" fill="#6a5d33" opacity=".16"/><path d="${d}Z" fill="url(#wbac)" stroke="#d3caa9" stroke-width=".5"/></g><path d="${w}" fill="none" stroke="#cbbf98" stroke-width=".4" stroke-linecap="round" opacity=".55"/></g>`;}
 if(c.k==="pen"){let f="";for(let i=0;i<10;i++){const a=i/10*6.283+R()*.3;f+=`M${(x+r*.18*Math.cos(a)).toFixed(1)} ${(y+r*.18*Math.sin(a)).toFixed(1)} L${(x+r*.72*Math.cos(a)).toFixed(1)} ${(y+r*.72*Math.sin(a)).toFixed(1)}`;}
  return`<g${op}><g filter="url(#wfz)"><circle cx="${X}" cy="${Y}" r="${r.toFixed(1)}" fill="#f7f8f2" opacity=".95"/></g><circle cx="${X}" cy="${Y}" r="${(r*.8).toFixed(1)}" fill="url(#wpen)" filter="url(#wsoft)"/>${[...Array(40)].map(()=>{const a=R()*6.283,q=r*.7*Math.sqrt(R());return`<circle cx="${(x+q*Math.cos(a)).toFixed(1)}" cy="${(y+q*Math.sin(a)).toFixed(1)}" r="${(.2+R()*.3).toFixed(2)}" fill="${R()<.6?"#1f453d":"#bcd6ca"}" opacity=".6"/>`;}).join("")}<circle cx="${X}" cy="${Y}" r="${(r*.5).toFixed(1)}" fill="none" stroke="#2f5d53" stroke-width=".6" opacity=".55"/><path d="${f}" stroke="#244a42" stroke-width=".5" opacity=".35"/></g>`;}
 if(c.k==="asp"){let d="";for(let i=0;i<320;i++){const a=R()*6.283,q=r*.76*Math.pow(R(),.6);d+=`<circle cx="${(x+q*Math.cos(a)).toFixed(1)}" cy="${(y+q*Math.sin(a)).toFixed(1)}" r="${(.18+R()*.32).toFixed(2)}" fill="${R()<.75?"#151515":"#5a4e40"}"/>`;}
  return`<g${op}><g filter="url(#wfz)"><circle cx="${X}" cy="${Y}" r="${r.toFixed(1)}" fill="#fbfaf4"/></g><circle cx="${X}" cy="${Y}" r="${(r*.7).toFixed(1)}" fill="#3b342d" opacity=".55" filter="url(#wsoft)"/>${d}</g>`;}
 return"";}
/* o: {lawn 0..1, zones:[{x,y,d1,d2}], discs:[{x,y,t,well}], cols:[], drips:[], extra, label, t} */
function wDish(o){let s=`<defs><clipPath id="wclip"><circle cx="${WC}" cy="${WC}" r="${WR}"/></clipPath><mask id="wmask"><rect width="240" height="240" fill="#fff"/>${(o.zones||[]).filter(z=>z.d1).map(z=>{const[x,y]=wp(z.x,z.y);return`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(z.d1/2*WS).toFixed(1)}" ry="${(z.d2/2*WS).toFixed(1)}" fill="url(#wzf)"/>`;}).join("")}</mask>
 <radialGradient id="wzf"><stop offset=".86" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>${COLDEFS}
 <pattern id="wgrain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="2" r=".5" fill="#cdbf8d"/><circle cx="4" cy="4.4" r=".4" fill="#fff8dc"/></pattern>
 <radialGradient id="wwall" cx=".5" cy=".5" r=".5"><stop offset=".9" stop-color="#9aa3ab"/><stop offset=".95" stop-color="#e9eef2"/><stop offset="1" stop-color="#7c858d"/></radialGradient><filter id="wsh"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <rect width="240" height="240" fill="#3c4148"/><circle cx="${WC+4}" cy="${WC+6}" r="${WR+6}" fill="#000" opacity=".45" filter="url(#wsh)"/><circle cx="${WC}" cy="${WC}" r="${WR+6}" fill="url(#wwall)"/>
 <g clip-path="url(#wclip)"><rect width="240" height="240" fill="#b7ae8a"/>`;
 if(o.lawn)s+=`<g mask="url(#wmask)" opacity="${o.lawn.toFixed(2)}"><rect width="240" height="240" fill="#e6dcb0"/><rect width="240" height="240" fill="url(#wgrain)"/></g>`;
 (o.drips||[]).forEach(d=>{const[x0,y0]=wp(d.x,d.y),ang=Math.atan2(d.dy,d.dx)*180/Math.PI,L=Math.hypot(d.dx,d.dy)*WS,w=d.w*WS,cx=x0+Math.cos(ang*Math.PI/180)*L*.35,cy=y0+Math.sin(ang*Math.PI/180)*L*.35,R=rng(hash(d.x+":"+d.y));
  s+=`<g transform="rotate(${ang.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})"><g filter="url(#wlobe)"><ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(L*.55).toFixed(1)}" ry="${(w*1.3).toFixed(1)}" fill="#e6dcb0"/><ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(L*.55).toFixed(1)}" ry="${(w*1.3).toFixed(1)}" fill="url(#wgrain)"/></g><ellipse cx="${(cx-L*.1).toFixed(1)}" cy="${(cy-w*.5).toFixed(1)}" rx="${(L*.3).toFixed(1)}" ry="${(w*.35).toFixed(1)}" fill="#fff" opacity=".28" filter="url(#wsoft)"/></g>`+[0,1,2,3].map(k=>{const a=R()*6.283,q=L*.5+R()*L*.4;return`<circle cx="${(cx+q*Math.cos(a)).toFixed(1)}" cy="${(cy+q*Math.sin(a)*.6).toFixed(1)}" r="${(.7+R()*1.1).toFixed(1)}" fill="#e6dcb0"/>`;}).join("");});
 (o.discs||[]).forEach(d=>{const[x,y]=wp(d.x,d.y);s+=d.well?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*WS).toFixed(1)}" fill="#8f875f" stroke="#6f6745"/><circle cx="${(x+1).toFixed(1)}" cy="${(y+1).toFixed(1)}" r="${(2.4*WS).toFixed(1)}" fill="#a39a70"/>`:`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*WS).toFixed(1)}" fill="#fbf8ee" stroke="#cfc8b0"/>`;
  if(d.t)s+=`<text x="${x.toFixed(1)}" y="${(y+2.6).toFixed(1)}" text-anchor="middle" class="rcode">${d.t}</text>`;});
 (o.cols||[]).forEach(c=>s+=colSVG(c));
 s+=(o.inner||"")+`</g>`;
 s+=`<path d="M${WC+40} ${WC-100} A100 100 0 0 1 ${WC+88} ${WC-46}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/>`;
 if(o.label)s+=`<text class="hand wh" transform="translate(${WC-64},${WC+70}) rotate(42)">${o.label}</text>`;
 if(o.t!=null)s+=`<rect class="t-disp" x="182" y="8" width="50" height="17" rx="3"/><text class="t-dtxt sm" x="207" y="21" text-anchor="middle">${Math.floor(o.t)} h</text>`;
 return s+(o.extra||"");}
const wSvg=(id,inner,aria,vb="0 0 240 240")=>`<svg id="${id}" class="wsvg" viewBox="${vb}" role="img" aria-label="${esc(aria)}">${inner}</svg>`;
/* ---------- shared state ---------- */
let wk={key:null,t:0,play:false,anim:null};
function wHTML(k){wk.key=k;return`<div class="fig app wk" id="wk">${W[k].html()}</div>`;}
function wRender(){const el=$("#wk");if(el&&wk.key)el.innerHTML=W[wk.key].html();}
function wStep(dt){if(!wk.key||!W[wk.key].step)return;W[wk.key].step(dt*(RM.matches?6:1));}
/* ---------- 1. Contamination ---------- */
const CSTEPS=[["bench","Disinfect the bench and wash hands",'<path d="M4 18h16M7 14l2-7h6l2 7M12 3v3"/>'],["flame","Work near a roaring Bunsen flame",'<path d="M12 3c-3 4 0 6 0 8 2-1 3-4 0-8zM9 21h6M10 21l1-8h2l1 8"/>'],["neck","Flame the neck of the bottle",'<path d="M9 9h6v11H9zM10 4h4v5h-4zM17 5l3-2M17 8h3"/>'],["angle","Lift the lid only at an angle",'<path d="M3 18h18M5 18q7-4 14-10"/>'],["spreader","Use a sterile spreader",'<path d="M15 3l-5 14M6 18h8"/>'],["invert","Incubate upside down",'<path d="M4 8h16M6 8v8h12V8M12 3v3M10 5l2 2 2-2"/>']];
//@@ alevel
const CDISCS=[{L:"B",x:-18,y:-16,d:24},{L:"E",x:18,y:-16,d:20},{L:"H",x:-18,y:18,d:22},{L:"W",x:18,y:18,d:0}];
//@@ human
const CDISCS=[{L:"A",x:-18,y:-16,d:16},{L:"S",x:18,y:-16,d:14},{L:"T",x:18,y:18,d:22},{L:"C",x:-18,y:18,d:0}];
//@@ end
let wc={t:48,play:false,on:{bench:1,flame:1,neck:1,angle:1,spreader:1,invert:1},plate:null,n:0};
function contamPlate(off,seed){const r=rng(seed),cols=[],drips=[];const pt=(rad=42)=>{let x,y;do{x=(r()*2-1)*rad;y=(r()*2-1)*rad;}while(x*x+y*y>rad*rad);return[x,y];};
 const zones=CDISCS.map(d=>{const a=Math.round(r()*2-1);return{x:d.x,y:d.y,d1:d.d?d.d+a:0,d2:d.d?d.d-a:0};});
 const add=(k,n,rmin,rmax,f)=>{for(let i=0;i<n;i++){const[x,y]=f?f(i):pt();cols.push({k,x,y,r:rmin+r()*(rmax-rmin)});}};
 const inZ=(x,y)=>zones.some(z=>z.d1&&((x-z.x)/(z.d1/2))**2+((y-z.y)/(z.d2/2))**2<1);
 const emb=k=>{for(const c of cols)if(c.k===k&&!c.edge&&!inZ(c.x,c.y))c.dim=.55;};
 const edge=()=>{const a=r()*6.283,q=35+r()*7;return[q*Math.cos(a),q*Math.sin(a)];};
 if(off.includes("bench")){add("mic",2+Math.floor(r()*2),1,1.6,edge);add("stw",2+Math.floor(r()*2),1,1.5,edge);cols.forEach(c=>c.edge=1);}
 if(off.includes("flame")){add("pen",1,3.5,5);add("bac",1,3,4);}
 if(off.includes("angle")){add("pen",2,3.5,6);add("asp",1,3,4.5);add("bac",2,3,4.5);add("stw",2,.9,1.3);}
 if(off.includes("neck")){add("bac",14,1.6,2.6);emb("bac");}
 if(off.includes("spreader")){add("stw",18,.8,1.1);emb("stw");}
 if(off.includes("invert"))for(let i=0;i<3;i++){const z=zones[i],a=r()*6.283;drips.push({x:z.x+Math.cos(a)*(z.d1/2+3),y:z.y+Math.sin(a)*(z.d1/2+3),dx:-Math.cos(a)*13,dy:-Math.sin(a)*13,w:2.8});}
 return{off,seed,zones,cols,drips};}
function contamDish(p,t=48,label="E. coli K-12"){const g=growth(t);return wDish({lawn:g,zones:p.zones,discs:CDISCS.map(d=>({x:d.x,y:d.y,t:d.L})),cols:t>=30?p.cols:[],drips:t>=30?p.drips:[],label,t});}
function contamNotes(p){const o=[],K=k=>p.cols.some(c=>c.k===k),off=p.off,airborne=off.includes("angle")||off.includes("flame");
 if(K("mic"))o.push(["mic","Small, shiny, lemon-yellow colonies near the edge, like Micrococcus from skin"]);
 if(K("stw")&&off.includes("spreader"))o.push(["stw","Small, shiny, white colonies all over the plate, mixed into the lawn and inside the clear zones"]);
 else if(K("stw"))o.push(["stw",off.includes("bench")?"Small, shiny, white colonies near the edge, like Staphylococcus from skin":"Small, shiny, white colonies scattered on top of the lawn"]);
 if(K("pen"))o.push(["pen","Velvety blue-green mould with a white, fluffy edge, like Penicillium"]);
 if(K("asp"))o.push(["asp","White, fluffy mould covered in black spore heads, like Aspergillus"]);
 if(K("bac"))o.push(["bac",off.includes("neck")?"Matt, wrinkled, off-white colonies with uneven edges all over the plate: in the lawn and inside the clear zones":"Large, flat, matt, wrinkled colonies with uneven edges, like Bacillus from dust"]);
 if(p.drips.length)o.push(["drip","Smears of bacteria running into the clear zones where condensation dripped onto the agar"]);
 return o;}
const keyIcon=k=>{const mm=k==="drip"?0:k==="pen"||k==="asp"?3.6:k==="bac"?3:1.5;return`<svg viewBox="${WC-10} ${WC-10} 20 20" width="34" height="34" aria-hidden="true"><defs>${COLDEFS}</defs><rect x="${WC-10}" y="${WC-10}" width="20" height="20" fill="${k==="mic"||k==="stw"?"#e6dcb0":"#d9cf9f"}" rx="3"/>${k==="drip"?`<path d="M${WC-8} ${WC-3} Q${WC} ${WC+1} ${WC+8} ${WC+4}" stroke="#efe6bf" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${WC-10}" y="${WC-10}" width="20" height="20" fill="none"/>`:colSVG({k,x:0,y:0,r:mm})}</svg>`;};
function obsList(p){const n=contamNotes(p);return n.length?`<ul class="obs">${n.map(([k,t])=>`<li>${keyIcon(k)}<span>${t}</span></li>`).join("")}</ul>`:`<p class="cap1">Only the cream <i>E. coli</i> lawn: no contamination.</p>`;}
//@@ alevel
const CKEY=`<p class="spec">B chloramphenicol · E nalidixic acid · H tetracycline · W sterile water (negative control)</p>`;
//@@ human
const CKEY=`<p class="spec">A ampicillin · S streptomycin · T tetracycline · C control disc (sterile water)</p>`;
//@@ end
const W={};
W.contam={html(){const p=wc.plate,grow=p&&wc.t<48;
 let h=`<h3 class="figh">Which steps will you carry out?</h3><div class="tgl" role="group" aria-label="Aseptic steps">${CSTEPS.map(([k,l,ic])=>`<button type="button" class="tg${wc.on[k]?" on":""}" data-cs="${k}" aria-pressed="${!!wc.on[k]}"><svg class="inl" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic}</g></svg><span>${l}</span><b>${wc.on[k]?"Done":"Left out"}</b></button>`).join("")}</div>`;
 h+=`<div class="row"><button type="button" class="btn primary" data-wact="cinc"${grow?" disabled":""}>${I("inc",18)} Make the plate and incubate</button></div>`;
 if(p){h+=wSvg("wcsvg",contamDish(p,wc.t),"Plate after "+Math.floor(wc.t)+" hours. "+(wc.t>=48?contamNotes(p).map(x=>x[1]).join(". ")||"A clean lawn.":"Incubating."));
  h+=wc.t>=48?`<p class="cap1"><b>Left out:</b> ${p.off.length?p.off.map(k=>CSTEPS.find(s=>s[0]===k)[1].toLowerCase()).join("; "):"nothing"}.</p>${obsList(p)}`:`<p class="cap1">Incubating at 25 °C…</p>`;h+=CKEY;}
 return h+`<p class="spec">Simulated plates. Contaminants are drawn to look like typical ones; you cannot identify a microbe for certain by eye.</p>`;},
 step(dt){if(wc.play){wc.t=Math.min(48,wc.t+dt*16);if(wc.t>=48){wc.play=false;wRender();}else{const s=$("#wcsvg");if(s)s.innerHTML=contamDish(wc.plate,wc.t);}}},
 act(b){if(b.dataset.cs){const k=b.dataset.cs;wc.on[k]=wc.on[k]?0:1;wRender();return;}
  if(b.dataset.wact==="cinc"){wc.n++;const off=CSTEPS.map(s=>s[0]).filter(k=>!wc.on[k]);wc.plate=contamPlate(off,hash("c"+wc.n+off.join()));wc.t=0;wc.play=true;wRender();addRun("contam",{off,seed:wc.plate.seed});}}};
const MYST=[{off:["angle"],seed:11},{off:["invert"],seed:23},{off:["neck"],seed:37}];
W.mystery={html(){const vi=ST.vr.e2||0,p=contamPlate(MYST[vi].off,MYST[vi].seed);
 return`<h3 class="figh">Mystery plate ${["X","Y","Z"][vi]}</h3>${wSvg("wmsvg",contamDish(p,48,"Plate "+["X","Y","Z"][vi]),"Mystery plate after 48 hours. "+contamNotes(p).map(x=>x[1]).join(". "))}${obsList(p)}${CKEY}<p class="spec">The student left out one aseptic step. Simulated plate.</p>`;}};
/* ---------- 2. Serial dilution ---------- */
let wd={t:48,play:false,made:0,tube:6,plate:null,marks:[],n:0,anim:0};
const SUP=["⁰","¹","²","³","⁴","⁵","⁶","⁷"];
const dlab=k=>`10<sup>−${k}</sup>`;
function dilPlate(tube,seed){const r=rng(seed),N0=(3.5+r()*3.5)*1e8,mu=N0*Math.pow(10,-tube)*.1;
 if(tube<=4)return{tube,seed,N0,mu,conf:true,cols:[]};
 const n=tube===5?Math.round(mu+(r()-.5)*40):Math.max(0,Math.round(mu+(r()+r()+r()-1.5)*Math.sqrt(mu)));const cols=[];
 for(let i=0,g=0;i<n&&g<20000;g++){const a=r()*6.283,q=42*Math.sqrt(r()),x=q*Math.cos(a),y=q*Math.sin(a),rr=tube===5?.55+r()*.45:1.1+r()*.7;
  if(tube===5||cols.every(c=>(c.x-x)**2+(c.y-y)**2>(tube===6&&i%17===5?2.2:4.6)**2)){cols.push({k:"ec",x,y,r:rr});i++;}}
 return{tube,seed,N0,mu,n:cols.length,cols};}
function rackSVG(){const T=[...Array(8).keys()];let s=`<rect width="420" height="170" fill="#f4f1e8"/><rect x="0" y="138" width="420" height="32" fill="#d8d0bb"/>`;
 s+=`<rect x="14" y="120" width="396" height="22" rx="3" fill="#9a7b54"/>`;
 T.forEach(k=>{const x=30+k*50,full=true,turb=k===0?1:wd.made>=k?Math.pow(.5,k):0;
  s+=`<rect x="${x}" y="36" width="26" height="92" rx="12" fill="#eef4f6" stroke="#8fa3ae"/>${full?`<rect x="${x+2}" y="68" width="22" height="58" rx="10" fill="rgb(${Math.round(240-(240-214)*turb)},${Math.round(236-(236-196)*turb)},${Math.round(226-(226-120)*turb)})"/>`:""}<rect x="${x-2}" y="30" width="30" height="9" rx="2" fill="${k?"#6c8fb0":"#2f6fae"}"/>`;
  s+=`<text x="${x+13}" y="160" text-anchor="middle" class="rnum">${k?"10"+"⁻"+SUP[k]:"broth"}</text>`;});
 if(wd.anim>0){const k=Math.min(7,wd.made+1),q=(wd.anim-1)%1,x0=30+(k-1)*50+13,x1=30+k*50+13,x=x0+(x1-x0)*Math.min(1,q*1.6),y=q<.6?14-Math.sin(q/.6*Math.PI)*8:14;
  s+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><path d="M-3 -10 h6 l-1 40 h-4z" fill="#eef4f6" stroke="#8fa3ae"/><path d="M-2 18 h4 l-.6 12 h-2.8z" fill="#e3d7a8"/></g>`;}
 return s+`<text x="210" y="16" text-anchor="middle" class="rnum">each tube: 9 cm³ sterile water</text>`;}
function dilDish(p,t){const g=growth(t);
 if(p.conf)return wDish({lawn:g,label:"10⁻"+SUP[p.tube],t});
 const m=new Set(wd.marks);let inner="";if(t>=30){p.cols.forEach((c,i)=>{inner+=colSVG(c);if(m.has(i)){const[x,y]=wp(c.x,c.y);inner+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="#1d5fa8"/>`;}});
  if(p.tube===6)p.cols.forEach((c,i)=>{const[x,y]=wp(c.x,c.y);inner+=`<circle class="hit" data-col="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="transparent"/>`;});}
 return wDish({lawn:0,inner,label:"10⁻"+SUP[p.tube],t});}
W.dil={html(){const p=wd.plate,grow=p&&wd.t<48;let h=`<h3 class="figh">Serial dilution of the broth culture</h3>${wSvg("wrack",rackSVG(),"Rack of eight tubes: the broth culture, then seven tubes of 9 cm³ sterile water. "+(wd.made>=7?"All seven dilutions made, each ten times more dilute than the last.":wd.made+" dilutions made."),"0 0 420 170")}`;
 h+=`<div class="row"><button type="button" class="btn${wd.made<7?" primary":""}" data-wact="dmake"${wd.made>=7||wd.anim?" disabled":""}>${I("drop",18)} Make the dilutions: 1 cm³ into 9 cm³ each time</button></div>`;
 if(wd.made>=7){h+=`<p class="cap1">Spread 0.1 cm³ from one tube on a plate:</p><div class="seg" role="group" aria-label="Tube to plate">${[4,5,6,7].map(k=>`<button type="button" class="chip${wd.tube===k?" sel":""}" data-tube="${k}">${dlab(k)}</button>`).join("")}</div><div class="row"><button type="button" class="btn primary" data-wact="dinc"${grow?" disabled":""}>${I("inc",18)} Spread 0.1 cm³ and incubate</button></div>`;}
 if(p){const cnt=p.tube===6&&wd.t>=48;h+=wSvg("wdsvg",dilDish(p,wd.t),`Plate spread with 0.1 cm³ from the ${p.tube} tube. `+(wd.t<48?"Incubating.":p.conf?"The colonies have merged into a continuous lawn.":`${p.n} separate colonies.`)+(cnt?" Tap each colony to mark it.":""));
  if(wd.t<48)h+=`<p class="cap1">Incubating at 25 °C…</p>`;
  else if(p.conf)h+=`<p class="cap1">Far too many: the colonies have merged into one lawn. Choose a more dilute tube.</p>`;
  else if(p.tube===5)h+=`<p class="cap1">Hundreds of tiny, crowded colonies, many touching: too many to count accurately. Choose a more dilute tube.</p>`;
  else if(p.tube===7)h+=`<p class="cap1">Only ${p.n} colonies: too few to give a reliable estimate. Choose a less dilute tube.</p>`;
  else h+=`<div class="row mrow"><span class="ctr" aria-live="polite">Marked: <b>${wd.marks.length}</b></span><button type="button" class="btn small" data-wact="dclear">Clear marks</button></div><p class="cap1">Between 20 and 100 separate colonies: countable. Tap each colony once to mark it while you count.</p>`;}
 return h+`<p class="spec">Simulated: each colony is drawn where one living bacterium, or a small clump, landed.</p>`;},
//@@ alevel
 step(dt){if(wd.anim>0){wd.anim+=dt*1.6;wd.made=Math.min(7,Math.floor(wd.anim-1));if(wd.anim-1>=7){wd.made=7;wd.anim=0;save();wRender();return;}const s=$("#wrack");if(s)s.innerHTML=rackSVG();}
  if(wd.play){wd.t=Math.min(48,wd.t+dt*16);if(wd.t>=48){wd.play=false;save();wRender();}else{const s=$("#wdsvg");if(s)s.innerHTML=dilDish(wd.plate,wd.t);}}},
//@@ human
 step(dt){if(wd.anim>0){wd.anim+=dt*1.6;wd.made=Math.min(7,Math.floor(wd.anim-1));if(wd.anim-1>=7){wd.made=7;wd.anim=0;wRender();return;}const s=$("#wrack");if(s)s.innerHTML=rackSVG();}
  if(wd.play){wd.t=Math.min(48,wd.t+dt*16);if(wd.t>=48){wd.play=false;wRender();}else{const s=$("#wdsvg");if(s)s.innerHTML=dilDish(wd.plate,wd.t);}}},
//@@ end
 act(b){const a=b.dataset.wact;if(a==="dmake"){if(RM.matches){wd.made=7;wRender();}else{wd.anim=1;wRender();}addRun("dmade",{});return;}
//@@ alevel
  if(b.dataset.tube){wd.tube=+b.dataset.tube;save();wRender();return;}
//@@ human
  if(b.dataset.tube){wd.tube=+b.dataset.tube;wRender();return;}
//@@ end
  if(a==="dinc"){wd.n++;wd.plate=dilPlate(wd.tube,hash("d"+cId+":"+wd.n));wd.marks=[];wd.t=0;wd.play=true;wRender();addRun("dil",{tube:wd.tube,seed:wd.plate.seed,n:wd.plate.n||0});return;}
//@@ alevel
  if(a==="dclear"){wd.marks=[];save();wRender();}},
 tap(i){const j=wd.marks.indexOf(i);if(j<0)wd.marks.push(i);else wd.marks.splice(j,1);save();const s=$("#wdsvg");if(s)s.innerHTML=dilDish(wd.plate,48);const c=$("#wk .ctr b");if(c)c.textContent=wd.marks.length;}};
//@@ human
  if(a==="dclear"){wd.marks=[];wRender();}},
 tap(i){const j=wd.marks.indexOf(i);if(j<0)wd.marks.push(i);else wd.marks.splice(j,1);const s=$("#wdsvg");if(s)s.innerHTML=dilDish(wd.plate,48);const c=$("#wk .ctr b");if(c)c.textContent=wd.marks.length;}};
//@@ end
const dilRun=()=>latestRun("x",{ev:"dil"},r=>r.d.tube===6);
/* ---------- 3. Wells ---------- */
let ww={d:6,h:1.0,filled:null};
const WSC=26,WAG=3.5;   // px per mm; agar depth (mm)
function wellCap(){return 3.14*(ww.d/2)**2*ww.h;}
function wellSVG(){const x0=20,w=360,top=70,ag=WAG*WSC,cx=200,r=ww.d/2*WSC,h=ww.h*WSC;let s=`<rect width="400" height="250" fill="#f4f1e8"/>`;
 s+=`<rect x="${x0-8}" y="${top+ag}" width="${w+16}" height="10" fill="#dfe7ec" stroke="#8fa3ae"/>`;
 s+=`<path d="M${x0} ${top} H${cx-r} V${top+h} H${cx+r} V${top} H${x0+w} V${top+ag} H${x0} Z" fill="#e7d9a6" stroke="#b9a970"/>`;
 const f=ww.filled;if(f){const lvl=Math.min(ww.h,f.v/(3.14*(ww.d/2)**2))*WSC;s+=`<rect x="${cx-r}" y="${(top+h-lvl).toFixed(1)}" width="${2*r}" height="${lvl.toFixed(1)}" fill="#7fb3d5" opacity=".85"/>`;
  if(f.spill>0){const sw=Math.min(150,18+f.spill*4);s+=`<path d="M${cx-r-sw} ${top} Q${cx-r-sw/2} ${top-5} ${cx-r} ${top-5} H${cx+r} Q${cx+r+sw/2} ${top-5} ${cx+r+sw} ${top} Z" fill="#7fb3d5" opacity=".85"/>`;}}
 s+=`<path d="M${cx-r} ${top-22} H${cx+r} M${cx-r} ${top-28} v12 M${cx+r} ${top-28} v12" stroke="#1f2937" stroke-width="1.4"/><text x="${cx}" y="${top-34}" text-anchor="middle" class="rnum">${ww.d} mm</text>`;
 s+=`<path d="M${cx+r+14} ${top} V${top+h} M${cx+r+8} ${top} h12 M${cx+r+8} ${top+h} h12" stroke="#c0392b" stroke-width="1.4"/><text x="${cx+r+24}" y="${(top+h/2+4).toFixed(1)}" class="rnum red">depth ${ww.h.toFixed(1)} mm</text>`;
 s+=`<text x="${x0+8}" y="${top+ag-10}" class="rnum">agar, ${WAG} mm deep</text><text x="${x0+w}" y="${top+ag+28}" text-anchor="end" class="rnum">base of Petri dish</text>`;
 if(f)s+=`<text x="${cx}" y="${top+ag+48}" text-anchor="middle" class="rnum">${f.spill>0?`50 mm³ added: ${Math.round(f.spill)} mm³ overflowed onto the agar`:"50 mm³ added: no overflow"}</text>`;
 return s;}
W.well={html(){let h=`<h3 class="figh">A well cut with a cork borer (side view)</h3>${wSvg("wwsvg",wellSVG(),`Cross-section of agar ${WAG} mm deep with a well ${ww.d} mm across and ${ww.h.toFixed(1)} mm deep.`+(ww.filled?(ww.filled.spill>0?" Extract has overflowed onto the agar surface.":" The extract fits in the well."):""),"0 0 400 250")}`;
 h+=`<div class="seg" role="group" aria-label="Cork borer diameter">${[4,6,8].map(d=>`<button type="button" class="chip${ww.d===d?" sel":""}" data-wd="${d}">${d} mm borer</button>`).join("")}</div>`;
 h+=`<div class="row trow"><label class="spec" for="wdep">Well depth</label><input type="range" id="wdep" min="0.5" max="${WAG}" step="0.1" value="${ww.h}"><span class="spec" id="wdepv">${ww.h.toFixed(1)} mm</span></div>`;
 h+=`<div class="row"><button type="button" class="btn primary" data-wact="wfill">${I("drop",18)} Add 50 mm³ of plant extract</button></div><p class="spec">Volume of a cylinder = πr²h. The well holds about <b id="wcap">${Math.round(wellCap())} mm³</b>. Not to scale horizontally.</p>`;
 return h;},
 act(b){if(b.dataset.wd){ww.d=+b.dataset.wd;ww.filled=null;wRender();return;}if(b.dataset.wact==="wfill"){const c=wellCap();ww.filled={v:50,spill:Math.max(0,50-c)};wRender();addRun("well",{d:ww.d,h:ww.h,spill:ww.filled.spill});}},
 input(e){if(e.target.id==="wdep"){ww.h=+e.target.value;ww.filled=null;const s=$("#wwsvg");if(s)s.innerHTML=wellSVG();$("#wdepv").textContent=ww.h.toFixed(1)+" mm";$("#wcap").textContent=Math.round(wellCap());}}};
/* ---------- 4. Concentration ---------- */
const KC=[0,1,2.5,5,10],KSTAR=1.5,KA=8.84;
function erfcinv(y){let lo=0,hi=6;for(let i=0;i<50;i++){const m=(lo+hi)/2;if(erfc(m)>y)lo=m;else hi=m;}return(lo+hi)/2;}
const kModel=c=>c>KSTAR?6+2*KA*erfcinv(KSTAR/c):0;
let wn={t:48,play:false,plate:null,n:0};
function concPlate(seed){const r=rng(seed);return{seed,z:KC.map((c,i)=>{const d=kModel(c),a=Math.round(r()*2-1);const D=d?Math.round(d):0;return{c,d1:D?D+a:0,d2:D?D-a:0};})};}
const kPos=i=>{const a=(-90+72*i)*Math.PI/180;return[24*Math.cos(a),24*Math.sin(a)];};
function concDish(p,t){const zones=p.z.map((z,i)=>{const[x,y]=kPos(i);return{x,y,d1:z.d1,d2:z.d2};});
 const extra=p.z.map((z,i)=>{const a=(-90+72*i)*Math.PI/180,q=40.5,[x,y]=wp(q*Math.cos(a),q*Math.sin(a));return`<text class="hand wh sm" x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle">${z.c}%</text>`;}).join("");
 return wDish({lawn:growth(t),zones,discs:zones.map(z=>({x:z.x,y:z.y})),t,extra});}
function concGraph(p){const X=v=>48+v*30,Y=v=>196-v*6;let s=`<rect width="400" height="240" class="gbg"/>`;
 for(let v=0;v<=30;v+=5)s+=`<path d="M48 ${Y(v)} H350" class="ggrid"/><text x="42" y="${Y(v)+4}" text-anchor="end" class="rnum ax">${v}</text>`;
 for(let v=0;v<=10;v+=2)s+=`<text x="${X(v)}" y="${214}" text-anchor="middle" class="rnum ax">${v}</text>`;
 s+=`<path d="M48 16 V196 H350" class="gaxis"/><text x="199" y="234" text-anchor="middle" class="rnum ax">Concentration of disinfectant / %</text><text transform="translate(12,106) rotate(-90)" text-anchor="middle" class="rnum ax">Mean diameter / mm</text>`;

 p.z.forEach(z=>{s+=`<circle cx="${X(z.c)}" cy="${Y((z.d1+z.d2)/2)}" r="4.5" class="gpt"/>`;});
 return s;}
W.conc={html(){const p=wn.plate,grow=p&&wn.t<48;let h=`<h3 class="figh">Discs soaked in five concentrations of disinfectant</h3><div class="row"><button type="button" class="btn primary" data-wact="kinc"${grow?" disabled":""}>${I("inc",18)} Make the plate and incubate</button></div>`;
 if(p){h+=wSvg("wksvg",concDish(p,wn.t),"Plate with five discs labelled 0, 1, 2.5, 5 and 10 per cent. "+(wn.t>=48?p.z.map(z=>`${z.c}%: ${z.d1?"clear zone about "+Math.round((z.d1+z.d2)/2)+" mm":"no clear zone"}`).join(". "):"Incubating."));
  if(wn.t>=48){h+=`<div class="scroll"><table class="dt"><thead><tr><th>Concentration / %</th>${p.z.map(z=>`<th>${z.c}</th>`).join("")}</tr></thead><tbody><tr><th scope="row">1st diameter / mm</th>${p.z.map(z=>`<td>${z.d1}</td>`).join("")}</tr><tr><th scope="row">2nd diameter / mm</th>${p.z.map(z=>`<td>${z.d2}</td>`).join("")}</tr><tr><th scope="row">Mean / mm</th>${p.z.map(z=>`<td>${f1((z.d1+z.d2)/2)}</td>`).join("")}</tr></tbody></table></div>`;
   h+=wSvg("wkg",concGraph(p),"Graph of mean clear-zone diameter against concentration. No zone at 0 and 1 per cent; the diameter then rises steeply, and rises by less and less at higher concentrations.","0 0 400 240")+`<p class="spec">0 means no clear zone.</p>`;}
  else h+=`<p class="cap1">Incubating at 25 °C…</p>`;}
 return h+`<p class="spec">Simulated: a disinfectant that stops growth wherever it is above a set concentration.</p>`;},
//@@ alevel
 step(dt){if(wn.play){wn.t=Math.min(48,wn.t+dt*16);if(wn.t>=48){wn.play=false;save();wRender();}else{const s=$("#wksvg");if(s)s.innerHTML=concDish(wn.plate,wn.t);}}},
//@@ human
 step(dt){if(wn.play){wn.t=Math.min(48,wn.t+dt*16);if(wn.t>=48){wn.play=false;wRender();}else{const s=$("#wksvg");if(s)s.innerHTML=concDish(wn.plate,wn.t);}}},
//@@ end
 act(b){if(b.dataset.wact==="kinc"){wn.n++;wn.plate=concPlate(hash("k"+wn.n));wn.t=0;wn.play=true;wRender();addRun("conc",{seed:wn.plate.seed});}}};
/* ---------- events ---------- */
$("#p-task").addEventListener("click",e=>{if(!wk.key||!W[wk.key])return;const h=e.target.closest(".hit");if(h&&W[wk.key].tap){W[wk.key].tap(+h.dataset.col);return;}const b=e.target.closest("button");if(b&&W[wk.key].act)W[wk.key].act(b);});
$("#p-task").addEventListener("input",e=>{if(wk.key&&W[wk.key].input)W[wk.key].input(e);});
//@@ human
/* ---------- 5. Resistance and selection ---------- */
const RN=48,RCOLS=8;
let wr={cells:null,round:0,anim:0,doses:0,log:[]};
const rslot=i=>[24+(i%RCOLS)*44,24+Math.floor(i/RCOLS)*30];
function rInit(){const R=rng(77);wr.cells=[...Array(RN)].map((_,i)=>({alive:i<36,R:i===17,f:i<36?1:0,from:null,tough:R()}));wr.round=0;wr.doses=0;wr.log=[];}
function rCounts(){const a=wr.cells.filter(c=>c.alive);return{s:a.filter(c=>!c.R).length,r:a.filter(c=>c.R).length};}
function rodSVG(x,y,c,a){const col=c.R?"#8e5cc4":"#79b35a",st=c.R?"#5a2f8a":"#3f6e2a";return`<g opacity="${a.toFixed(2)}"><rect x="${(x-14).toFixed(1)}" y="${(y-7).toFixed(1)}" width="28" height="14" rx="7" fill="${col}" stroke="${st}" stroke-width="1.2"/>${c.R?`<circle cx="${(x+6).toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="none" stroke="#fff" stroke-width="1.2"/>`:""}</g>`;}
function resistSVG(){let s=`<rect width="360" height="190" rx="10" fill="#f4f1e8"/>`;
 wr.cells.forEach((c,i)=>{if(c.f<=0)return;let[x,y]=rslot(i);if(c.from!=null&&c.mv<1){const[px,py]=rslot(c.from);const m=ease(c.mv);x=lerp(px,x,m);y=lerp(py,y,m);}s+=rodSVG(x,y,c,Math.min(1,c.f));});
 return s;}
W.resist={html(){if(!wr.cells)rInit();const n=rCounts(),tot=n.s+n.r;
 let h=`<h3 class="figh">A population of bacteria in an infection</h3>${wSvg("wrsvg",resistSVG(),`${n.s} susceptible bacteria (green) and ${n.r} resistant (purple, with a ring: a plasmid carrying a resistance gene).`,"0 0 360 190")}`;
 h+=`<div class="bars"><span class="bar"><span style="width:${tot?n.s/tot*100:0}%" class="bs"></span><span style="width:${tot?n.r/tot*100:0}%" class="br"></span></span><span>${n.s} susceptible · <b>${n.r} resistant</b> (${tot?Math.round(n.r/tot*100):0}%)</span></div>`;
 h+=`<div class="row"><button type="button" class="btn primary" data-wact="rdose"${wr.anim?" disabled":""}>${I("drop",18)} Antibiotic: one day</button><button type="button" class="btn" data-wact="rgrow"${wr.anim?" disabled":""}>${I("curve",18)} No antibiotic: let them multiply</button><button type="button" class="btn small" data-wact="rreset">${I("reset",16)} Start again</button></div>`;
 h+=`<p class="cap1">${wr.log.length?wr.log[wr.log.length-1]:"One bacterium (purple) has, by chance, a gene that makes it resistant. Try a short course: one day of antibiotic, then stop and let them multiply."}</p><p class="spec">Simulated and simplified: each day the antibiotic kills most of the susceptible bacteria that are left.</p>`;
 return h;},
 step(dt){if(!wr.anim)return;let busy=false;wr.cells.forEach(c=>{if(c.dying){c.f-=dt*1.4;if(c.f<=0){c.f=0;c.dying=false;c.alive=false;}else busy=true;}if(c.from!=null&&c.mv<1){c.mv=Math.min(1,c.mv+dt*1.6);c.f=Math.min(1,c.f+dt*2);busy=true;}});
  if(!busy){wr.anim=0;wr.cells.forEach(c=>{c.from=null;});wRender();const n=rCounts();addRun("resist",{s:n.s,r:n.r,doses:wr.doses});return;}const s=$("#wrsvg");if(s)s.innerHTML=resistSVG();},
 act(b){const a=b.dataset.wact;if(a==="rreset"){rInit();wRender();return;}
  if(a==="rdose"){wr.doses++;let k=0;wr.cells.forEach(c=>{if(c.alive&&!c.R&&c.tough<.82){c.dying=true;k++;}else if(c.alive&&!c.R)c.tough-=.25;});wr.log.push(`Day ${wr.doses} of antibiotic: ${k} susceptible bacteria killed. The resistant ones are not affected.`);wr.anim=1;if(!k){wr.anim=0;wRender();addRun("resist",{...rCounts(),doses:wr.doses});return;}wRender();return;}
  if(a==="rgrow"){const alive=wr.cells.map((c,i)=>c.alive&&!c.dying?i:-1).filter(i=>i>=0),empty=wr.cells.map((c,i)=>!c.alive?i:-1).filter(i=>i>=0);let k=0;
   for(const p of alive){if(!empty.length)break;const[px,py]=rslot(p);empty.sort((u,v)=>{const[ux,uy]=rslot(u),[vx,vy]=rslot(v);return(ux-px)**2+(uy-py)**2-((vx-px)**2+(vy-py)**2);});const j=empty.shift(),P=wr.cells[p];wr.cells[j]={alive:true,R:P.R,f:.2,from:p,mv:0,tough:Math.random()};k++;}
   wr.log.push(k?`The survivors divide: ${k} new bacteria, each identical to its parent. Daughters of resistant bacteria are resistant too.`:"No space left to grow.");wr.anim=k?1:0;wRender();if(!k)addRun("resist",{...rCounts(),doses:wr.doses});}}};
//@@ end
