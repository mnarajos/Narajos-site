/* ================= Plate: incubation, photo and exam views, measuring =================
 Simulated E. coli K-12 lawn with a multi-disc ring of eight antibiotics. Zone diameters include the 6 mm disc.
 Each zone is slightly oval: diameter 1 is measured left to right, diameter 2 top to bottom (whole millimetres).
 Illustrative values: colistin diffuses slowly through agar, so its zone is small; E. coli is not inhibited by
 erythromycin or penicillin at these disc strengths, so those discs have no clear zone. */
//@@ alevel
const AB=[["A","ampicillin",16],["B","chloramphenicol",24],["C","colistin",11],["D","erythromycin",0],["E","nalidixic acid",20],["F","penicillin",0],["G","streptomycin",15],["H","tetracycline",22]];
const DISC=6,DISH=90,ARM=27;          // mm
//@@ human
const AB=[["A","ampicillin",16,"AMP"],["S","streptomycin",14,"S"],["T","tetracycline",22,"TE"],["C","control: sterile water",0,""]];
const DISC=6,DISH=90,ARM=22;          // mm
//@@ end
function makePlate(seed){const r=rng(seed);return{seed,z:AB.map(([L,n,d])=>{if(!d)return{L,n,d1:0,d2:0};const a=Math.round(r()*2-1),b=a===0?(r()<.5?-1:1):0;return{L,n,d1:d+a,d2:d+b};})};}
const zoneOf=(pl,L)=>pl.z.find(z=>z.L===L);
const meanD=z=>z.d1?(z.d1+z.d2)/2:0;
//@@ alevel
let pv={view:"photo",mode:"plate",zone:"B",rx:0,ry:0,rot:0,t:48,play:false};
function plReset(){pv={view:"photo",mode:"plate",zone:"B",rx:-21,ry:12,rot:0,t:0,play:false};}
//@@ human
let pv={view:"photo",mode:"plate",zone:"A",rx:0,ry:0,rot:0,t:48,play:false};
function plReset(){pv={view:"photo",mode:"plate",zone:"A",rx:-21,ry:12,rot:0,t:0,play:false};}
//@@ end
function plStartIncubation(){pv.t=0;pv.play=true;}
function plStep(dt){if(!pv.play)return;pv.t=Math.min(48,pv.t+dt*12*(RM.matches?4:1));if(pv.t>=48){pv.play=false;if(panel==="plate")plRender();return;}if(panel==="plate")plDraw();}
const growth=t=>1/(1+Math.exp(-(t-14)/3.2));
/* full plate view: 90 mm dish */
const PM=200/45,PCX=280,PCY=250;
//@@ alevel
const armXY=(i,r)=>{const a=(-90+45*i)*Math.PI/180;return[PCX+r*PM*Math.cos(a),PCY+r*PM*Math.sin(a)];};
function ringSVG(exam){const V=[...Array(8).keys()].map(k=>armXY(k,17)),d="M"+V.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join(" L")+"Z";
 let s=exam?`<path d="${d}" fill="none" stroke="#fff" stroke-width="${(3.2*PM).toFixed(1)}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#222" stroke-width="1"/>`:`<path d="${d}" fill="none" stroke="#f3efe2" stroke-width="${(3.2*PM).toFixed(1)}" stroke-linejoin="round" opacity=".96"/>`;
 for(let i=0;i<8;i++){const[x0,y0]=armXY(i,17),[x1,y1]=armXY(i,exam?24.5:27);s+=exam?`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#222"/>`:`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#f3efe2" stroke-width="${(2.2*PM).toFixed(1)}" stroke-linecap="round"/>`;}
 AB.forEach(([L],i)=>{const[x,y]=armXY(i,ARM);s+=exam?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*PM).toFixed(1)}" fill="#fff" stroke="#222" stroke-width="1.3"/><text x="${x.toFixed(1)}" y="${(y+4.5).toFixed(1)}" text-anchor="middle" class="ecode">${L}</text>`:`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*PM).toFixed(1)}" fill="#f7f4ea" stroke="#d8d2c0"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" class="rcode">${L}</text>`;});
//@@ human
const armXY=(i,r)=>{const a=(-135+90*i)*Math.PI/180;return[PCX+r*PM*Math.cos(a),PCY+r*PM*Math.sin(a)];};
function ringSVG(exam){let s="";
 AB.forEach(([L,n,d,code],i)=>{const[x,y]=armXY(i,ARM);s+=exam?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*PM).toFixed(1)}" fill="#fff" stroke="#222" stroke-width="1.3"/><text x="${x.toFixed(1)}" y="${(y+4.5).toFixed(1)}" text-anchor="middle" class="ecode">${L}</text>`:`<circle cx="${(x+1.5).toFixed(1)}" cy="${(y+2).toFixed(1)}" r="${(3*PM).toFixed(1)}" fill="#000" opacity=".12"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3*PM).toFixed(1)}" fill="#f7f4ea" stroke="#d8d2c0"/>${code?`<text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" class="rcode">${code}</text>`:""}`;});
 if(!exam)AB.forEach(([L],i)=>{const[x,y]=armXY(i,ARM+11);s+=`<text class="hand" x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" text-anchor="middle">${L}</text>`;});
//@@ end
 return s;}
function zonesMask(pl,f){return pl.z.map((z,i)=>{if(!z.d1)return"";const[x,y]=armXY(i,ARM);return`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(z.d1/2*PM*f).toFixed(1)}" ry="${(z.d2/2*PM*f).toFixed(1)}" fill="url(#zfade)"/>`;}).join("");}
function platePhoto(pl,t){const g=growth(t),f=Math.min(1,.25+g);
 let s=`<defs><clipPath id="dish"><circle cx="${PCX}" cy="${PCY}" r="${(45*PM).toFixed(1)}"/></clipPath><radialGradient id="zfade"><stop offset=".84" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>`;
 s+=`<mask id="lawnmask"><rect width="560" height="520" fill="#fff"/>${zonesMask(pl,f)}</mask><pattern id="grain" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".5" fill="#d6c993" opacity=".7"/><circle cx="8.5" cy="1.5" r=".4" fill="#f7efcf"/><circle cx="5" cy="9" r=".5" fill="#d6c993" opacity=".6"/><circle cx="11" cy="7" r=".4" fill="#f7efcf"/><circle cx="1" cy="11.5" r=".35" fill="#d6c993" opacity=".6"/></pattern>`;
 s+=`<radialGradient id="wallR" cx=".5" cy=".5" r=".5"><stop offset=".9" stop-color="#9aa3ab"/><stop offset=".95" stop-color="#e9eef2"/><stop offset="1" stop-color="#7c858d"/></radialGradient><filter id="psh"><feGaussianBlur stdDeviation="6"/></filter><clipPath id="lidclip"><circle cx="${PCX}" cy="${PCY}" r="${(45*PM+12).toFixed(1)}"/></clipPath></defs>`;
 s+=`<rect width="560" height="520" fill="#3c4148"/><circle cx="${PCX+8}" cy="${PCY+12}" r="${(45*PM+12).toFixed(1)}" fill="#000" opacity=".45" filter="url(#psh)"/><circle cx="${PCX}" cy="${PCY}" r="${(45*PM+12).toFixed(1)}" fill="url(#wallR)"/>`;
 s+=`<g clip-path="url(#dish)"><rect width="560" height="520" fill="#b7ae8a"/><g mask="url(#lawnmask)" opacity="${g.toFixed(3)}"><rect width="560" height="520" fill="#e6dcb0"/><rect width="560" height="520" fill="url(#grain)"/></g>${ringSVG(false)}</g>`;
 s+=[200,20].map(a=>`<g transform="rotate(${a} ${PCX} ${PCY})"><rect x="${(PCX+45*PM-18).toFixed(1)}" y="${PCY-11}" width="44" height="22" rx="2" fill="#f4efd8" opacity=".55" stroke="#fff" stroke-opacity=".7"/></g>`).join("");
//@@ alevel
 s+=`<text class="hand" transform="translate(${PCX-128},${PCY+118}) rotate(42)">E. coli K-12 · MN</text><path d="M${PCX+70} ${PCY-182} A190 190 0 0 1 ${PCX+160} ${PCY-100}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>`;
//@@ human
 s+=`<text class="hand" x="${PCX}" y="${PCY-150}" text-anchor="middle">E. coli K-12 · JB</text><path d="M${PCX+70} ${PCY-182} A190 190 0 0 1 ${PCX+160} ${PCY-100}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>`;
//@@ end
 s+=`<rect class="t-disp" x="458" y="14" width="88" height="24" rx="4"/><text class="t-dtxt" x="502" y="31" text-anchor="middle" id="plt">${Math.floor(t)} h</text>`;
 return s;}
function plateExam(pl){let s=`<rect width="560" height="520" fill="#fff"/><circle cx="${PCX}" cy="${PCY}" r="${(45*PM).toFixed(1)}" fill="#c9c9c9" stroke="#222" stroke-width="1.6"/><defs><clipPath id="dishE"><circle cx="${PCX}" cy="${PCY}" r="${(45*PM).toFixed(1)}"/></clipPath></defs><g clip-path="url(#dishE)">`;
 pl.z.forEach((z,i)=>{if(!z.d1)return;const[x,y]=armXY(i,ARM);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(z.d1/2*PM).toFixed(1)}" ry="${(z.d2/2*PM).toFixed(1)}" fill="#fff"/>`;});
 s+=ringSVG(true)+`</g>`;
//@@ alevel
 s+=`<path class="ldr" d="M${PCX+120} ${PCY+40} L${PCX+205} ${PCY+104}" stroke="#222"/><text class="elab" x="${PCX+168}" y="${PCY+124}">Bacterial lawn</text>`;
 const[xd,yd]=armXY(3,ARM);s+=`<path class="ldr" d="M${(xd+10).toFixed(1)} ${(yd+8).toFixed(1)} L${PCX+205} ${PCY+184}" stroke="#222"/><text class="elab" x="${PCX+178}" y="${PCY+204}">Paper disc</text>`;
 const[xh,yh]=armXY(7,ARM);s+=`<path class="ldr" d="M${(xh-30).toFixed(1)} ${(yh-28).toFixed(1)} L${PCX-205} ${PCY-178}" stroke="#222"/><text class="elab" x="${PCX-262}" y="${PCY-188}">Clear zone</text>`;
//@@ human
 s+=`<path class="ldr" d="M${PCX+140} ${PCY-10} L540 ${PCY-115}" stroke="#222"/><text class="elab" x="552" y="${PCY-120}" text-anchor="end">Bacterial lawn</text>`;
 const[xd,yd]=armXY(3,ARM);s+=`<path class="ldr" d="M${(xd-10).toFixed(1)} ${(yd+9).toFixed(1)} L112 ${PCY+186}" stroke="#222"/><text class="elab" x="100" y="${PCY+200}">Paper disc</text>`;
 const[xh,yh]=armXY(0,ARM);s+=`<path class="ldr" d="M${(xh-24).toFixed(1)} ${(yh-26).toFixed(1)} L${PCX-196} ${PCY-176}" stroke="#222"/><text class="elab" x="${PCX-208}" y="${PCY-186}" text-anchor="end">Clear zone</text>`;
//@@ end
 return s;}
/* measuring view: a 44 mm square round one zone, 9 px per mm; the ruler moves (drag or arrow keys) and turns 90° */
const MV=9,MW=44*MV;
function measureSVG(pl){const zi=AB.findIndex(a=>a[0]===pv.zone),z=pl.z[zi],a=(-90+45*zi)*Math.PI/180,C=MW/2;
 let s=`<defs><radialGradient id="zfade2"><stop offset=".93" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="lm2"><rect width="${MW}" height="${MW}" fill="#fff"/>${z.d1?`<ellipse cx="${C}" cy="${C}" rx="${z.d1/2*MV}" ry="${z.d2/2*MV}" fill="url(#zfade2)"/>`:""}</mask><pattern id="grain2" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".5" fill="#d6c993" opacity=".7"/><circle cx="8.5" cy="1.5" r=".4" fill="#f7efcf"/><circle cx="5" cy="9" r=".5" fill="#d6c993" opacity=".6"/><circle cx="11" cy="7" r=".4" fill="#f7efcf"/><circle cx="1" cy="11.5" r=".35" fill="#d6c993" opacity=".6"/></pattern></defs>`;
 s+=`<rect width="${MW}" height="${MW}" fill="#b7ae8a"/><g mask="url(#lm2)"><rect width="${MW}" height="${MW}" fill="#e6dcb0"/><rect width="${MW}" height="${MW}" fill="url(#grain2)"/></g>`;
 // ring arm leading back towards the centre of the plate
//@@ alevel
 s+=`<path d="M${C} ${C} L${(C-Math.cos(a)*40*MV).toFixed(1)} ${(C-Math.sin(a)*40*MV).toFixed(1)}" stroke="#f3efe2" stroke-width="${2.2*MV}" stroke-linecap="round"/><circle cx="${C}" cy="${C}" r="${DISC/2*MV}" fill="#f7f4ea" stroke="#d8d2c0"/><text x="${C}" y="${C+6}" text-anchor="middle" class="rcode big">${z.L}</text>`;
//@@ human
 s+=`<circle cx="${C}" cy="${C}" r="${DISC/2*MV}" fill="#f7f4ea" stroke="#d8d2c0"/><text x="${C}" y="${C+6}" text-anchor="middle" class="rcode big">${AB[zi][3]||""}</text>`;
//@@ end
 s+=rulerSVG(C+pv.rx*MV,C+pv.ry*MV,pv.rot);
 return s;}
function rulerSVG(x,y,rot){const L=60;let s=`<g id="ruler" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot})" tabindex="0" role="slider" aria-label="Ruler. Arrow keys move it; R turns it." aria-valuetext="ruler at ${pv.rx.toFixed(1)} mm, ${pv.ry.toFixed(1)} mm, turned ${rot} degrees"><rect x="-4" y="0" width="${L*MV+8}" height="34" rx="2" fill="#fdfbe8" fill-opacity=".88" stroke="#8a8a7a"/>`;
 for(let mm=0;mm<=L;mm++){const h=mm%10===0?14:mm%5===0?10:6;s+=`<path d="M${mm*MV} 0 v${h}" stroke="#222" stroke-width="${mm%10===0?1.2:.8}"/>`;if(mm%10===0)s+=`<text x="${mm*MV}" y="27" text-anchor="middle" class="rnum">${mm/10}</text>`;}
 return s+`<text x="${L*MV-6}" y="27" text-anchor="end" class="rnum">cm</text></g>`;}
function plView(){const pl=cr.plate;if(!pl)return`<div class="fig app"><p class="spec">No plate yet. Prepare and incubate a plate in the Practical tab.</p></div>`;
 const t=pv.t,ready=t>=48;
 let h=`<div class="fig app"><div class="seg" role="group" aria-label="View">${[["photo","Photo view","photo"],["exam","Exam view","paper"],["measure","Measure","ruler"]].map(([k,l,ic])=>{const on=(pv.mode==="measure"?"measure":pv.view)===k;return`<button type="button" class="chip${on?" sel":""}" data-pv="${k}" title="${l}" aria-label="${l}"${!ready&&k!=="photo"?" disabled":""}>${I(ic,18)}${on?" "+l:""}</button>`;}).join("")}</div>`;
 if(pv.mode==="measure"&&ready){h+=`<p class="hint">${I("ruler",18)} Drag the ruler across zone <b>${pv.zone}</b> (${AB.find(a=>a[0]===pv.zone)[1]}). Read edge to edge, disc included.</p><div class="seg zsel" role="group" aria-label="Zone to measure">${AB.map(([L])=>`<button type="button" class="chip small${pv.zone===L?" sel":""}" data-zone="${L}">${L}</button>`).join("")}</div><div id="plwrap"><svg id="msvg" viewBox="0 0 ${MW} ${MW}" role="img" aria-label="Close view of zone ${pv.zone}, through the base of the plate, with a ruler.">${measureSVG(pl)}</svg></div>`;
  h+=`<div class="row mrow"><button type="button" class="btn small icon" id="rturn" title="Turn the ruler 90°" aria-label="Turn the ruler 90 degrees">${I("turn",20)}</button></div>`;}
 else{h+=`<div id="plwrap"><svg id="psvg" viewBox="0 0 560 520" role="img" aria-label="${esc(plAria(pl,t))}">${pv.view==="exam"&&ready?plateExam(pl):platePhoto(pl,t)}</svg></div>`;
  h+=`<p class="cap1">${ready?(pv.view==="exam"?"The same plate drawn as exam papers do: bacterial lawn grey, clear zones white.":"Your plate after 48 hours at 25 °C, lid on. Plates are never opened after incubation."):"Incubating at 25 °C…"}</p>`;
  if(ready)h+=`<div class="row"><button type="button" class="btn small icon" id="replay" title="Watch the incubation again" aria-label="Watch the incubation again">${I("reset",20)}</button></div>`;}
//@@ alevel
 if(pv.mode!=="measure"||!ready)h+=`<div class="key">${AB.map(([L,n])=>`<span><b>${L}</b>${n}</span>`).join("")}</div>`;h+=`</div>`;
//@@ human
 if(pv.mode!=="measure"||!ready)h+=`<div class="key">${AB.map(([L,n,d,c])=>`<span><b>${L}</b>${n}${c?` (disc printed ${c})`:""}</span>`).join("")}</div>`;h+=`</div>`;
//@@ end
 return h;}
function plAria(pl,t){if(t<48)return`Agar plate incubating, ${Math.floor(t)} hours.`;return"Agar plate after 48 hours: a cream lawn of E. coli with a ring of eight antibiotic discs. "+pl.z.map(z=>z.d1?`${z.L}: clear zone about ${Math.round(meanD(z))} mm across`:`${z.L}: no clear zone`).join("; ")+".";}
function plRender(){const el=$("#p-plate");if(el)el.innerHTML=plView();}
function plDraw(){const s=$("#psvg");if(s&&cr.plate)s.innerHTML=platePhoto(cr.plate,pv.t);const c=$("#p-plate .cap1");if(c&&pv.t<48)c.textContent="Incubating at 25 °C…";}
$("#p-plate").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.pv){if(b.dataset.pv==="measure")pv.mode="measure";else{pv.mode="plate";pv.view=b.dataset.pv;}plRender();return;}
 if(b.dataset.zone){pv.zone=b.dataset.zone;pv.rx=-24;pv.ry=12;pv.rot=0;plRender();return;}
 if(b.id==="rturn"){pv.rot=pv.rot?0:90;if(pv.rot){pv.rx=-12;pv.ry=-24;}else{pv.rx=-24;pv.ry=12;}plRender();return;}
 if(b.id==="replay"){pv.t=0;pv.play=true;plRender();}});
/* dragging the ruler (pointer), arrow keys (0.5 mm, Shift: 5 mm), R to turn */
let drag=null;
function svgPt(e,sv){const r=sv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*MW/MV,y:(e.clientY-r.top)/r.height*MW/MV};}
$("#p-plate").addEventListener("pointerdown",e=>{const g=e.target.closest("#ruler");if(!g)return;const sv=$("#msvg"),p=svgPt(e,sv);drag={x:p.x,y:p.y,rx:pv.rx,ry:pv.ry};g.setPointerCapture&&g.setPointerCapture(e.pointerId);e.preventDefault();});
$("#p-plate").addEventListener("pointermove",e=>{if(!drag)return;const sv=$("#msvg"),p=svgPt(e,sv);pv.rx=Math.max(-40,Math.min(10,drag.rx+p.x-drag.x));pv.ry=Math.max(-40,Math.min(20,drag.ry+p.y-drag.y));redrawRuler();});
addEventListener("pointerup",()=>{drag=null;});
$("#p-plate").addEventListener("keydown",e=>{if(!e.target.closest("#ruler"))return;const st=e.shiftKey?5:.5;
 if(e.key==="ArrowLeft")pv.rx-=st;else if(e.key==="ArrowRight")pv.rx+=st;else if(e.key==="ArrowUp")pv.ry-=st;else if(e.key==="ArrowDown")pv.ry+=st;else if(e.key==="r"||e.key==="R"){$("#rturn").click();setTimeout(()=>{const r=$("#ruler");if(r)r.focus();},0);return;}else return;
 e.preventDefault();redrawRuler();$("#ruler").focus();});
function redrawRuler(){const g=$("#ruler");if(!g)return;const C=MW/2;g.setAttribute("transform",`translate(${(C+pv.rx*MV).toFixed(1)},${(C+pv.ry*MV).toFixed(1)}) rotate(${pv.rot})`);g.setAttribute("aria-valuetext",`ruler at ${pv.rx.toFixed(1)} mm, ${pv.ry.toFixed(1)} mm, turned ${pv.rot} degrees`);}
