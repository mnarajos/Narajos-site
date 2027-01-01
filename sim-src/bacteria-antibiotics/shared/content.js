//@@ alevel
/* ================= Content: Core ================= */
//@@ human
/* ================= Content: OCR AAQ Human Biology, F170 Topic Area 4 and F171 Topic Area 2.1 ================= */
//@@ end
const O=(t,fb)=>({t,ok:false,fb}),K=t=>({t,ok:true});
const PLATE={ev:"plate"},LAWN={ev:"lawn"};
const pr=()=>runPlate(plateRun());
const md=L=>{const p=pr();return p?meanD(zoneOf(p,L)):NaN;};
const area=d=>3.14*(d/2)**2;
//@@ alevel
/* exam-style pictures for the task panel */
//@@ human
/* leader label: the leader attaches to the edge of the label block, never through the text */
function ld(x0,y0,x1,y1,an,t,t2){const ex=an==="start"?x1+14:x1-14,ey=y0>y1?y1+(t2?18:0)+8:y1-18;
 return`<path class="ldr" d="M${x0} ${y0} L${ex} ${ey}" stroke="currentColor" stroke-width="1"/><text class="elab small dl" x="${x1}" y="${y1}" text-anchor="${an}">${t}</text>`+(t2?`<text class="elab small dl" x="${x1}" y="${y1+18}" text-anchor="${an}">${t2}</text>`:"");}
function microHTML(){const R=rng(5);let rib="";for(let i=0;i<30;i++){let x,y;do{x=190+(R()*2-1)*88;y=128+(R()*2-1)*32;}while(((x-190)/90)**2+((y-128)/34)**2>1||((x-188)/36)**2+((y-127)/17)**2<1.3);rib+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="#5c4a8a"/>`;}
 let dna="";for(let a=0;a<=6.3;a+=.25){const r=1+.18*Math.sin(a*5);dna+=(dna?" L":"M")+`${(188+30*r*Math.cos(a)).toFixed(1)} ${(127+13*r*Math.sin(a)).toFixed(1)}`;}
 let b=`<svg viewBox="0 0 450 260" role="img" aria-label="A bacterium, about 2 micrometres long: capsule, cell wall, cell membrane, cytoplasm with 70S ribosomes, a loop of circular DNA, plasmids, pili and a flagellum." class="dgm bact"><rect width="450" height="260" rx="10" class="dbg"/>`;
 for(const[x,y,a]of[[136,82,-.5],[168,74,-.2],[206,73,.2]])b+=`<path d="M${x} ${y} l${(Math.sin(a)*16).toFixed(1)} -16" stroke="#6b8f4e" stroke-width="2.2" stroke-linecap="round"/>`;
 b+=`<path d="M306 132 q16 -14 30 0 t30 0 t30 0 t30 0" fill="none" stroke="#6b8f4e" stroke-width="2.6" stroke-linecap="round"/>`;
 b+=`<ellipse cx="190" cy="128" rx="118" ry="56" fill="#eaf2dc" stroke="#b7cc99" stroke-dasharray="4 3"/><ellipse cx="190" cy="128" rx="104" ry="44" fill="#d9e8c4" stroke="#6b8f4e" stroke-width="4"/><ellipse cx="190" cy="128" rx="96" ry="38" fill="#f5f9ec" stroke="#9cbc72" stroke-width="1.6"/>`;
 b+=rib+`<path d="${dna}Z" fill="none" stroke="#2f5d8a" stroke-width="2.2"/><circle cx="246" cy="120" r="7" fill="none" stroke="#2f5d8a" stroke-width="2"/><circle cx="236" cy="146" r="5" fill="none" stroke="#2f5d8a" stroke-width="2"/>`;
 b+=ld(136,80,96,24,"start","Pili")+ld(84,108,14,50,"start","Capsule")+ld(176,114,140,24,"start","Circular DNA")+ld(250,113,262,50,"start","Plasmid")+ld(380,128,350,24,"start","Flagellum");
 b+=ld(104,152,14,224,"start","Cell wall")+ld(158,164,120,248,"start","Cell membrane")+ld(226,156,236,224,"start","Ribosomes (70S)")+`</svg>`;
 let sp="";for(let i=0;i<14;i++){const a=i/14*6.283,x0=150+42*Math.cos(a),y0=112+42*Math.sin(a),x1=150+56*Math.cos(a),y1=112+56*Math.sin(a);sp+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#b5651d" stroke-width="2"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.6" fill="#e08a3c"/>`;}
 const hex=[...Array(6)].map((_,i)=>{const a=i/6*6.283+.52;return`${(150+42*Math.cos(a)).toFixed(1)} ${(112+42*Math.sin(a)).toFixed(1)}`;}).join(" L");
 let v=`<svg viewBox="0 0 300 230" role="img" aria-label="A virus, about 0.1 micrometres across: a protein coat with glycoprotein spikes, around a core of DNA or RNA." class="dgm"><rect width="300" height="230" rx="10" class="dbg"/>${sp}<path d="M${hex}Z" fill="#fbe7cf" stroke="#b5651d" stroke-width="2.4"/><path d="M132 112 q8 -14 16 0 t16 0 t8 -8" fill="none" stroke="#7a3d8a" stroke-width="2.4"/>`;
 v+=ld(112,92,12,24,"start","Protein coat")+ld(196,64,290,24,"end","Glycoprotein spike")+ld(150,116,100,212,"start","DNA or RNA core")+`</svg>`;
 let f=`<svg viewBox="0 0 320 230" role="img" aria-label="Fungal hyphae, about 5 micrometres wide, divided into cells by septa (cross-walls), with a cluster of spores at one tip." class="dgm"><rect width="320" height="230" rx="10" class="dbg"/>`;
 const H1="M16 176 C90 166 160 136 236 86",H2="M150 140 C200 152 240 168 300 176";
 f+=`<g fill="none" stroke-linecap="round"><path d="${H1}" stroke="#8a6d3b" stroke-width="13"/><path d="${H2}" stroke="#8a6d3b" stroke-width="13"/><path d="${H1}" stroke="#f3ead6" stroke-width="9"/><path d="${H2}" stroke="#f3ead6" stroke-width="9"/></g>`;
 f+=`<g stroke="#8a6d3b" stroke-width="2.2"><path d="M80 162 l-3 12"/><path d="M196 111 l-6 -10"/><path d="M246 161 l2 -12"/></g>`;
 for(let i=0;i<10;i++){const a=-2.2+i*.48;f+=`<circle cx="${(250+17*Math.cos(a)).toFixed(1)}" cy="${(70+17*Math.sin(a)).toFixed(1)}" r="5.5" fill="#5f7d4a" stroke="#3e5a2e"/>`;}
 f+=ld(60,168,12,100,"start","Hypha")+ld(197,108,60,48,"start","Septum (cross-wall)")+ld(262,54,312,22,"end","Spores")+`</svg>`;
 return`<div class="fig app"><h3 class="figh">Bacterium <span class="spec">about 2 µm long</span></h3>${b}<div class="mgrid"><div><h3 class="figh">Virus <span class="spec">about 0.1 µm</span></h3>${v}</div><div><h3 class="figh">Fungus <span class="spec">hyphae about 5 µm wide</span></h3>${f}</div></div><p class="spec">Not to scale: a virus is about 20 times smaller than this bacterium.</p></div>`;}
function shapesHTML(){let s=`<svg viewBox="0 0 480 170" role="img" aria-label="Three bacteria drawn as seen under a microscope. X: round cells in clusters. Y: rod-shaped cells. Z: spiral cells." class="dgm shapes"><rect width="480" height="170" rx="10" class="dbg"/>`;
 [[70,60],[88,52],[82,74],[100,68],[64,80],[106,86],[90,92],[118,62]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="9" fill="#c9b3e0" stroke="#6b4c8a" stroke-width="1.5"/>`);
 [[200,56,20],[246,74,-10],[214,98,8],[270,46,30]].forEach(([x,y,a])=>s+=`<rect x="${x-22}" y="${y-8}" width="44" height="16" rx="8" transform="rotate(${a} ${x} ${y})" fill="#c9b3e0" stroke="#6b4c8a" stroke-width="1.5"/>`);
 [[326,58],[338,100]].forEach(([x,y])=>{let d=`M${x} ${y}`;for(let i=0;i<4;i++)d+=` q8 -14 16 0 t16 0`;s+=`<path d="${d}" fill="none" stroke="#6b4c8a" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9b3e0" stroke-width="4" stroke-linecap="round"/>`;});
 s+=`<text x="90" y="150" text-anchor="middle" class="elab dl">X</text><text x="240" y="150" text-anchor="middle" class="elab dl">Y</text><text x="410" y="150" text-anchor="middle" class="elab dl">Z</text></svg>`;
 return`<div class="fig app"><h3 class="figh">Three kinds of bacteria</h3>${s}</div>`;}
function streakHTML(){let s=`<svg viewBox="0 0 300 300" role="img" aria-label="Streak plate after incubation. In section 1 the growth is a thick smear. In sections 2 and 3 the streaks become thinner, and in section 4 there are separate single colonies." class="dgm"><rect width="300" height="300" rx="10" class="dbg"/><circle cx="150" cy="150" r="128" fill="#e9dfb4" stroke="#8fa3ae" stroke-width="3"/>`;
 const R=rng(9),zig=(cx,cy,ang,n,w,h)=>{const P=[];for(let i=0;i<=n;i++){const u=i/n*w-w/2,v=(i%2?1:-1)*h/2,ca=Math.cos(ang),sa=Math.sin(ang);P.push([cx+u*ca-v*sa,cy+u*sa+v*ca]);}return P;};
 const along=(P,step,fn)=>{for(let k=0;k<P.length-1;k++){const[x0,y0]=P[k],[x1,y1]=P[k+1],L=Math.hypot(x1-x0,y1-y0);for(let d=0;d<L;d+=step)fn(x0+(x1-x0)*d/L,y0+(y1-y0)*d/L);}};
 const S1=zig(92,96,.6,6,80,34),S2=zig(214,100,1.9,6,80,30),S3=zig(206,214,2.6,6,80,30),S4=zig(92,206,-1.9+3.14,5,80,34);
 s+=`<path d="M${S1.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join(" L")}" fill="none" stroke="#826b24" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
 along(S2,3,(x,y)=>s+=`<circle cx="${(x+(R()-.5)*3).toFixed(1)}" cy="${(y+(R()-.5)*3).toFixed(1)}" r="${(2.6+R()).toFixed(1)}" fill="#826b24"/>`);
 along(S3,9,(x,y)=>{if(R()<.8)s+=`<circle cx="${(x+(R()-.5)*4).toFixed(1)}" cy="${(y+(R()-.5)*4).toFixed(1)}" r="3" fill="#826b24" stroke="#826b24" stroke-width=".8"/>`;});
 along(S4,24,(x,y)=>{if(R()<.85)s+=`<circle cx="${(x+(R()-.5)*6).toFixed(1)}" cy="${(y+(R()-.5)*6).toFixed(1)}" r="4.2" fill="#826b24" stroke="#826b24" stroke-width=".8"/>`;});
 [[86,64,"1"],[244,48,"2"],[262,226,"3"],[58,240,"4"]].forEach(([x,y,t])=>s+=`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#333"/><text x="${x}" y="${y+5}" text-anchor="middle" class="elab small dl">${t}</text>`);
 return`<div class="fig app"><h3 class="figh">A streak plate after incubation</h3>${s}</svg><p class="spec">The loop is flamed between each section, then drawn from the end of the last section into the next.</p></div>`;}
const KOCH=[['<circle cx="20" cy="22" r="9"/><circle cx="42" cy="22" r="9"/><path d="M12 40 h38"/>',"The microorganism is found in every person with the disease, and not in healthy people"],
 ['<ellipse cx="30" cy="30" rx="22" ry="9"/><circle cx="24" cy="28" r="2"/><circle cx="34" cy="31" r="2"/><circle cx="30" cy="26" r="2"/>',"It is isolated and grown in a pure culture"],
 ['<path d="M14 40 c0 -10 8 -14 16 -14 s16 4 16 14z"/><circle cx="30" cy="16" r="7"/><path d="M48 10 l-8 8"/>',"The pure culture causes the same disease when given to a healthy host"],
 ['<ellipse cx="30" cy="30" rx="22" ry="9"/><path d="M22 28 h16 M30 20 v16"/>',"The same microorganism is isolated again from that host"]];
function kochHTML(){return`<div class="fig app"><h3 class="figh">Koch's postulates</h3><ol class="strip k4" tabindex="0" aria-label="Koch's postulates">${KOCH.map((g,i)=>`<li><span class="sn">${i+1}</span><svg viewBox="0 0 60 48" aria-hidden="true"><g class="ic">${g[0]}</g></svg><span>${g[1]}</span></li>`).join("")}</ol><p class="spec">These are historical criteria for linking a microorganism to a disease. Some people carry a pathogen without symptoms, so finding it in a healthy person does not rule out its role in disease.</p></div>`;}
function milkHTML(){const X=t=>50+t/72*320,Y=v=>190-(v-2)/7*170;let s=`<svg viewBox="0 0 400 240" role="img" aria-label="Graph of bacteria per cm³ of milk on a log scale against time in hours, up to 72 hours. At 20 °C the number rises after a short lag and levels off near 10 to the power 9 by about 24 hours. At 5 °C the lag is much longer and the number rises slowly, reaching about 10 to the power 6 by 72 hours." class="dgm"><rect width="400" height="240" class="gbg"/>`;
 for(let e=2;e<=9;e++)s+=`<path d="M50 ${Y(e)} H370" class="ggrid"/><text x="44" y="${Y(e)+4}" text-anchor="end" class="rnum ax">10${"⁰¹²³⁴⁵⁶⁷⁸⁹"[e]}</text>`;
 for(let t=0;t<=72;t+=12)s+=`<text x="${X(t)}" y="208" text-anchor="middle" class="rnum ax">${t}</text>`;
 const f20=t=>t<3?3:Math.min(9,3+(t-3)*.38),f5=t=>t<20?3:Math.min(9,3+(t-20)*.058);let a="",b="";for(let t=0;t<=72;t+=1){a+=(a?"L":"M")+X(t).toFixed(1)+" "+Y(f20(t)).toFixed(1);b+=(b?"L":"M")+X(t).toFixed(1)+" "+Y(f5(t)).toFixed(1);}
 s+=`<path d="${a}" fill="none" stroke="#c0392b" stroke-width="2.4"/><path d="${b}" fill="none" stroke="#2f6f9f" stroke-width="2.4" stroke-dasharray="6 4"/><path d="M50 20 V190 H370" class="gaxis"/>`;
 s+=`<text x="${X(30)}" y="${Y(9)-8}" class="rnum ax" fill="#c0392b">20 °C</text><text x="${X(40)}" y="${Y(f5(40))+22}" class="rnum ax">5 °C (fridge)</text><text x="210" y="230" text-anchor="middle" class="rnum ax">Time / hours</text><text transform="translate(12,105) rotate(-90)" text-anchor="middle" class="rnum ax">Bacteria per cm³</text></svg>`;
 return`<div class="fig app"><h3 class="figh">Bacteria in milk at two temperatures</h3>${s}<p class="spec">Simulated data, log scale.</p></div>`;}
//@@ end
function examDish(zones,opts={}){const R=90,cx=110,cy=105,sc=R/45;let s=`<svg viewBox="0 0 ${opts.w||330} 220" role="img" aria-label="${esc(opts.aria||"Agar plate")}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#c9c9c9" stroke="#222" stroke-width="1.4"/>`;
//@@ alevel
 zones.forEach(z=>{if(z.d)s+=`<circle cx="${cx+z.x*sc}" cy="${cy+z.y*sc}" r="${z.d/2*sc}" fill="#fff"${opts.outline?' stroke="#555" stroke-width="1.5"':""}/>`;});
//@@ human
 zones.forEach(z=>{if(z.d)s+=`<circle cx="${cx+z.x*sc}" cy="${cy+z.y*sc}" r="${z.d/2*sc}" fill="#fff"${opts.outline?' stroke="#555" stroke-width="1.5"':""}/>`;});
//@@ end
 (opts.cols||[]).forEach(([x,y])=>s+=`<circle cx="${cx+x*sc}" cy="${cy+y*sc}" r="2.6" fill="#8a8a8a" stroke="#555" stroke-width=".6"/>`);
 zones.forEach(z=>s+=`<circle cx="${cx+z.x*sc}" cy="${cy+z.y*sc}" r="11" fill="#fff" stroke="#222" stroke-width="1.1"/><text x="${cx+z.x*sc}" y="${cy+z.y*sc+4}" text-anchor="middle" class="ecode">${z.L}</text>`);
 return s+(opts.extra||"")+`</svg>`;}
function diagHTML(k){
//@@ alevel
 if(k==="res"){const z=[{L:"P",x:-20,y:-14,d:22},{L:"Q",x:16,y:-18,d:0},{L:"R",x:-12,y:20,d:26},{L:"S",x:20,y:16,d:14}];
  const cols=[[-21,13],[-4,27],[-18,27]];
  return`<div class="fig app res-paper"><h3 class="figh">Plate after 48 hours</h3>${examDish(z,{cols,outline:true,aria:"Exam-style plate with four discs P, Q, R and S. P, R and S have clear zones; Q has none. Inside the clear zone round R there are three small colonies.",extra:`<path class="ldr" d="M${110-4*2+3} ${105+27*2} L244 170" stroke="#222"/><text class="elab" x="256" y="174">Colonies</text>`})}<p class="spec">Exam-style diagram: bacterial lawn grey, clear zones white.</p></div>`;}
//@@ human
 if(k==="res"){const z=[{L:"P",x:-20,y:-14,d:22},{L:"Q",x:16,y:-18,d:0},{L:"R",x:-12,y:20,d:26},{L:"S",x:20,y:16,d:18}];
  const cols=[[-21,13],[-4,27],[-18,27]];
  return`<div class="fig app res-paper"><h3 class="figh">Plate after 48 hours</h3>${examDish(z,{cols,outline:true,aria:"Exam-style plate with four discs P, Q, R and S. P, R and S have clear zones; Q has none. Inside the clear zone round R there are three small colonies.",extra:`<path class="ldr" d="M${110-4*2+3} ${105+27*2} L244 170" stroke="#222"/><text class="elab" x="256" y="174">Colonies</text>`})}<p class="spec">Exam-style diagram: bacterial lawn grey, clear zones white.</p></div>`;}
//@@ end
//@@ alevel
 if(k==="stats"){const B=[24,26,22,25,23],H=[22,21,25,20,23];const row=(n,a)=>`<tr><th scope="row">${n}</th>${a.map(v=>`<td>${v}</td>`).join("")}</tr>`;
  return`<div class="fig app"><h3 class="figh">Class results: diameter of clear zone / mm</h3><div class="scroll"><table class="dt"><thead><tr><th>Plate</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>${row("B chloramphenicol",B)}${row("H tetracycline",H)}</tbody></table></div><table class="dt" style="margin-top:.5rem"><thead><tr><th></th><th>Mean</th><th>Standard deviation</th></tr></thead><tbody><tr><th scope="row">B</th><td>24.0</td><td>1.6</td></tr><tr><th scope="row">H</th><td>22.2</td><td>1.9</td></tr></tbody></table><p class="spec">Standard deviation describes the spread of the measured diameters.</p></div>`;}
 if(k==="minus"){return`<div class="fig app"><h3 class="figh">Clear zone and disc</h3><svg viewBox="0 0 320 200" role="img" aria-label="A clear zone with the disc at its centre. The whole clear zone has diameter D; the disc has diameter 6 mm. The ring between them is where bacteria were stopped from growing."><rect width="320" height="200" fill="#c9c9c9" rx="8"/><circle cx="110" cy="100" r="80" fill="#fff"/><circle cx="110" cy="100" r="22" fill="#f4efe0" stroke="#222"/><path d="M30 100 H190" stroke="#c0392b" stroke-width="1.6"/><path d="M30 94 v12 M190 94 v12" stroke="#c0392b" stroke-width="1.6"/><text x="62" y="92" text-anchor="middle" class="elab small">D</text><path d="M88 128 H132" stroke="#2f6f9f" stroke-width="1.6"/><text x="110" y="146" text-anchor="middle" class="elab small">6 mm</text><path class="ldr" d="M168 60 L212 40" stroke="#222"/><text class="elab small" x="216" y="38">area where</text><text class="elab small" x="216" y="54">bacteria did</text><text class="elab small" x="216" y="70">not grow</text></svg></div>`;}
//@@ human
 if(k==="ctrl"){const z=[{L:"A",x:-18,y:-16,d:23},{L:"S",x:18,y:-16,d:21},{L:"T",x:18,y:18,d:29},{L:"C",x:-18,y:18,d:20}];
  return`<div class="fig app"><h3 class="figh">Another student's plate</h3>${examDish(z,{outline:true,aria:"Exam-style plate with four discs: A, S and T antibiotics, and C the control disc. All four discs, including the control, have clear zones."})}<p class="spec">C is the control disc. Exam-style diagram: lawn grey, clear zones white.</p></div>`;}
 if(k==="micro")return microHTML();if(k==="shapes")return shapesHTML();if(k==="streak")return streakHTML();if(k==="koch")return kochHTML();if(k==="milk")return milkHTML();
 if(k==="anom")return anomHTML();if(k==="dilt")return diltHTML();
//@@ end
 return"";}
const GL=[['<path d="M8 36 h44 M20 36 l4 -18 h12 l4 18 M30 6 c-4 5 0 8 0 10 2 -2 4 -5 0 -10z"/>',"Disinfect the bench; roaring Bunsen flame"],
//@@ alevel
 ['<rect x="22" y="10" width="16" height="26" rx="3"/><path d="M26 6 h8"/><ellipse cx="30" cy="40" rx="16" ry="3"/>',"Flame the bottle neck; 2 to 3 drops of culture"],
 ['<ellipse cx="30" cy="34" rx="22" ry="6"/><path d="M40 6 L32 30 M22 32 h14"/>',"Spread evenly with a sterile spreader"],
 ['<path d="M24 14 h12 l6 6 v8 l-6 6 h-12 l-6 -6 v-8z"/><circle cx="30" cy="8" r="2.5"/><circle cx="48" cy="24" r="2.5"/><circle cx="30" cy="40" r="2.5"/><circle cx="12" cy="24" r="2.5"/>',"Multi-disc ring pressed flat"],
//@@ human
 ['<rect x="22" y="10" width="16" height="26" rx="3"/><path d="M26 6 h8"/><ellipse cx="30" cy="40" rx="16" ry="3"/>',"Flame the bottle neck; drops of broth culture"],
 ['<ellipse cx="30" cy="34" rx="22" ry="6"/><path d="M40 6 L32 30 M22 32 h14"/>',"Spread with a sterile spreader"],
 ['<circle cx="18" cy="16" r="5"/><circle cx="42" cy="16" r="5"/><circle cx="42" cy="34" r="5"/><circle cx="18" cy="34" r="5" stroke-dasharray="2 2"/>',"Three antibiotic discs and a control disc"],
//@@ end
 ['<ellipse cx="30" cy="24" rx="22" ry="14"/><path d="M20 8 v32 M40 8 v32"/>',"Two pieces of tape; label the base"],
 ['<rect x="12" y="6" width="36" height="34" rx="3"/><path d="M18 26 h24 M22 18 h16"/>',"Upside down, 25 °C, 48 hours"],
//@@ alevel
 ['<circle cx="30" cy="22" r="16"/><path d="M14 22 h32 M14 18 v8 M46 18 v8"/>',"Measure clear zones, lid on"]];
//@@ human
 ['<circle cx="30" cy="22" r="16"/><path d="M14 22 h32 M14 18 v8 M46 18 v8"/>',"Measure the clear zones, lid on"]];
//@@ end
const GLANCE=`<ol class="strip" tabindex="0" aria-label="Method at a glance">${GL.map((g,i)=>`<li><span class="sn">${i+1}</span><svg viewBox="0 0 60 44" aria-hidden="true"><g class="ic">${g[0]}</g></svg><span>${g[1]}</span></li>`).join("")}</ol>`;
const SECTIONS=[
//@@ alevel
{id:"core",area:"core",name:"Antibiotics and E. coli",model:"lab",intro:"Aseptic technique, a multi-disc ring and the clear zones it makes.",tasks:[
 {id:"c1",type:"info",title:"The method at a glance",html:GLANCE+`<p>You will grow a lawn of <i>E. coli</i> K-12, a strain that is safe for schools, and test eight antibiotics on it at once. Aseptic technique keeps other microbes out of your culture, and keeps your culture off you and the bench.</p>`},
 {id:"c2",type:"run",title:"Make a lawn",skill:"Carry out aseptic technique",m:"x",need:LAWN,panel:"lab",
  text:`In the Practical tab, do the first three steps: disinfect and light the Bunsen, add the drops of culture, then spread them. Watch where the lid is and where the flame is.`,
  res:()=>"Lawn spread. The bacteria are invisible for now: they will grow into a lawn in the incubator."},
 {id:"c3",type:"multi",title:"Aseptic technique",skill:"Describe aseptic techniques",panel:"lab",hint:"How could each action prevent contamination or the spread of microbes, and is its stated reason sound?",q:"Which are aseptic techniques that would be credited in an exam? Select all that apply.",
  opts:[{t:"Flame the neck of the culture bottle after removing the lid",ok:true,fb:"Kills microbes on the neck, so they do not fall into the culture."},
   {t:"Lift the lid of the Petri dish only at an angle, not fully off",ok:true,fb:"Stops microbes in the air from landing on the agar."},
   {t:"Work near a roaring Bunsen flame",ok:true,fb:"Rising air carries airborne microbes up and away."},
   {t:"Put used pipettes and spreaders straight into disinfectant",ok:true,fb:"Stops the culture spreading to the bench or to you."},
   {t:"Flame the lid of the agar plate",ok:false,fb:"Not credited: this would melt a plastic lid, and it is not part of the method."},
   {t:"Work quickly with the lid off",ok:false,fb:"A fully open plate exposes the agar to the air."},
   {t:"Wear gloves",ok:false,fb:"Not credited as an aseptic technique; washing hands is."},
   {t:"The rising air from the flame kills the bacteria",ok:false,fb:"Airflow and heat are different mechanisms. Consider where airborne microbes go."}],
  why:"Examiners credit: wash hands or disinfect surfaces; sterile pipette; flame the neck of the bottle; lift the lid only at an angle; work near rising air from the Bunsen; sterile spreader; used equipment straight into disinfectant. They do not credit: flame the lid or the agar, \"sterilise surfaces\", rising air \"kills bacteria\", gloves, working quickly with the lid off."},
 {id:"c4",type:"mcq",title:"Controls",skill:"Choose positive and negative controls",panel:"lab",v:[
  {hint:"What should the control share with the test disc, and which variable should be absent?",q:"A student tests a new plant extract, dissolved in ethanol, on paper discs. What should the negative control disc contain?",opts:[K("Ethanol only, with no plant extract"),O("Nothing: a dry paper disc","This would not show whether the ethanol itself stops growth."),O("A known antibiotic","A known antibiotic checks a different aspect of the method."),O("Sterile nutrient broth","Broth contains no solvent, so it does not match the test discs.")],
   why:"A negative control is the same as the test disc but without the test substance: here, ethanol only. It shows that the paper disc and the solvent do not stop growth on their own."},
  {hint:"What would a result from a substance with a known effect tell you about the test method?",q:"What does a positive control show?",opts:[K("That the bacteria can be inhibited, so the method works"),O("That the solvent does not affect growth","That is the negative control."),O("That the plate was not contaminated","Controls do not show contamination."),O("That the test substance is effective","Only the test disc can show that.")],
   why:"A positive control is a known antimicrobial (an antibiotic, antiseptic or disinfectant). If it gives a clear zone, the bacteria are susceptible and the method can detect an effect."}]},
 {id:"c5",type:"run",title:"Ring, tape, incubate",skill:"Complete the plate",m:"x",need:PLATE,panel:"lab",
  text:`Finish the method in the Practical tab: press the multi-disc ring flat, tape the lid and label the base, then invert the plate and incubate it.`,
//@@ human
{id:"core",area:"core",name:"Bacteria, growth and antibiotics",model:"lab",intro:"Microorganisms, aseptic technique, antibiotic discs, binary fission and the growth curve.",tasks:[
 {id:"c1",type:"info",title:"Microorganisms at a glance",panel:{diag:"micro"},html:`<p>Bacteria are single cells with no nucleus: their DNA is a loop in the cytoplasm, with extra small loops called plasmids. Fungi are made of thread-like <b>hyphae</b> with cell walls of chitin. Viruses are far smaller: a protein coat round a core of DNA or RNA.</p><p>Look at the labelled drawings in the Diagram tab.</p>`},
 {id:"c2",type:"mcq",title:"Bacterial structures",skill:"Link bacterial structures to their functions",panel:{diag:"micro"},v:[
  {hint:"A plasmid is small, circular and separate from the main bacterial chromosome. Think about what kind of molecule that suggests, and how extra genes could help a bacterium survive.",q:"What is the function of a plasmid?",opts:[K("A small loop of DNA carrying extra genes, such as genes for antibiotic resistance"),O("Makes proteins","Ribosomes make proteins."),O("Protects the cell from drying out and from white blood cells","That is the capsule."),O("Moves the cell","That is the flagellum.")],why:"Plasmids are small loops of DNA separate from the main circular DNA. They can carry genes such as antibiotic resistance and can be passed between bacteria."},
  {hint:"The capsule is the outermost layer of the cell. Think about what an outer coat could protect a bacterium from.",q:"What is the function of the capsule?",opts:[K("Protects the bacterium, for example from drying out and from being engulfed by white blood cells"),O("Controls what enters and leaves the cell","That is the cell membrane."),O("Carries the main genetic information","That is the circular DNA."),O("Stops the cell bursting","That is the cell wall.")],why:"The capsule is a slimy outer layer that protects the cell and helps it stick to surfaces."},
  {hint:"A flagellum is a long, thin thread that sticks out from the cell surface. Think about what a thread like that could help a cell do.",q:"What is the function of the flagellum?",opts:[K("It rotates to move the bacterium"),O("It attaches the bacterium to surfaces","Pili help bacteria attach."),O("It makes proteins","Ribosomes make proteins."),O("It stores genes for resistance","Plasmids carry these.")],why:"The flagellum is a long, whip-like tail that rotates, pushing the bacterium along."}]},
 {id:"c3",type:"mcq",title:"Shapes and Gram stain",skill:"Classify bacteria by shape and Gram stain",panel:{diag:"shapes"},v:[
  {hint:"Bacteria are named by shape: cocci, bacilli and spirilla. Work out which drawing goes with each name before you choose.",q:"Which drawing shows bacilli?",opts:[K("Y: rod-shaped cells"),O("X: round cells","Round cells are cocci."),O("Z: spiral cells","Spiral cells are spirilla."),O("None of them","Look for rods.")],why:"Cocci are round (X), bacilli are rods (Y) and spirilla are spirals (Z)."},
  {hint:"The difference is in the structure of the cell wall, not in what the bacteria do or whether they cause disease.",q:"How do Gram-positive and Gram-negative bacteria differ?",opts:[K("Gram-positive bacteria have a thick cell wall and stain purple; Gram-negative have a thin wall with an outer membrane and stain pink"),O("Gram-positive bacteria have a nucleus","No bacteria have a nucleus."),O("Gram-negative bacteria have no cell wall","They have a thin cell wall."),O("Gram-positive bacteria are always harmful","Both groups include harmless and harmful bacteria.")],why:"The thick wall of Gram-positive bacteria keeps the purple stain. Gram-negative bacteria lose it and take up the pink counterstain. The difference also affects which antibiotics work."}]},
 {id:"c4",type:"mcq",title:"Are viruses alive?",skill:"Explain why viruses are not classed as living cells",panel:{diag:"micro"},v:[
  {hint:"Think about what a living cell can do on its own. What does a virus need before it can reproduce?",q:"Why are viruses not classed as living cells?",opts:[K("They have no cell structure or metabolism of their own, and can only reproduce inside a host cell"),O("They are too small to see","Size does not decide whether something is alive."),O("They contain no genetic material","They contain DNA or RNA."),O("They cannot cause disease","Many viruses cause disease.")],why:"A virus has no cytoplasm, ribosomes or metabolism. It uses a host cell's machinery to make copies of itself."}]},
 {id:"c5",type:"mcq",title:"Agar plate or nutrient broth?",skill:"Compare agar plates and nutrient broth",panel:"close",v:[
  {hint:"Agar is a jelly. Think about why a solid surface helps you see separate colonies, and whether agar is the food or the support.",q:"Why is agar used to grow bacteria on plates?",opts:[K("It is a jelly that stays solid at incubation temperatures, so separate colonies grow on its surface; nutrients are added to it"),O("Agar itself is the bacteria's food","Agar is not digested by most bacteria: nutrients are added."),O("It kills unwanted microbes","It does not; aseptic technique does that."),O("It is liquid, so bacteria spread through it","Agar plates are solid.")],why:"Most bacteria cannot digest agar, so it stays solid. Colonies can be seen and counted on the surface, and discs can be placed on it."},
  {hint:"Broth is a liquid. Which job needs a large number of bacteria at once, rather than separate colonies?",q:"When is nutrient broth better than an agar plate?",opts:[K("To grow a large number of bacteria in liquid, for example to follow a growth curve or to make a culture to spread on plates"),O("To see and count separate colonies","Colonies are counted on agar."),O("To test antibiotic discs","Discs go on an agar lawn."),O("To stop bacteria growing","Broth is a growth medium.")],why:"Bacteria spread through broth, which gets cloudy as they grow: good for growing a culture and measuring growth. Agar gives separate colonies and a surface for discs."}]},
 {id:"c6",type:"info",title:"The method at a glance",html:GLANCE+`<p>You will grow a lawn of <i>E. coli</i> K-12, a strain that is safe for schools, and test three antibiotics on it, with a control disc soaked in sterile water.</p>`},
 {id:"c7",type:"run",title:"Make a lawn",skill:"Carry out aseptic technique",m:"x",need:LAWN,panel:"lab",
  text:`In the Practical tab, do the first three steps: disinfect and light the Bunsen, add the drops of culture, then spread them.`,
  res:()=>"Lawn spread. The bacteria will grow into a lawn in the incubator."},
 {id:"c8",type:"multi",title:"Protecting you, protecting the culture",skill:"Explain the benefits of aseptic technique",panel:"lab",hint:"For each step, ask who it protects: you, or the pure culture. Some steps do both, so choose the ones that mainly protect you.",q:"Which of these steps are mainly for your personal safety, rather than for keeping the culture pure? Select all that apply.",
  opts:[{t:"Incubate at 25 °C, not 37 °C",ok:true,fb:"Bacteria that cause disease in humans grow best near 37 °C."},{t:"Tape the lid on with two pieces of tape",ok:true,fb:"Stops the plate being opened by accident."},{t:"Never open the plate after incubation",ok:true,fb:"It may hold a huge number of bacteria, including contaminants."},{t:"Wash hands and disinfect the bench afterwards",ok:true,fb:"Removes any bacteria that escaped."},{t:"Flame the neck of the culture bottle",ok:false,fb:"This mainly stops microbes from the air getting into the culture."},{t:"Lift the lid only at an angle",ok:false,fb:"This mainly stops airborne microbes landing on the agar."}],
  why:"Some steps protect you (25 °C, taping, never opening, washing up). Others keep unwanted microbes out of the culture (flaming the neck, lifting the lid only at an angle, sterile equipment). Many do both."},
 {id:"c9",type:"run",title:"Discs, tape, incubate",skill:"Complete the plate",m:"x",need:PLATE,panel:"lab",
  text:`Finish the method in the Practical tab: place the four discs with sterile forceps, tape the lid and label the base, then invert and incubate.`,
//@@ end
  res:()=>"The plate is incubating at 25 °C. Watch the lawn grow in the Plate tab."},
//@@ alevel
 {id:"c6",type:"mcq",title:"Tape and invert",skill:"Explain how plates are sealed and stored",panel:"plate",v:[
  {hint:"How could sealing the plate completely change conditions for contaminating microbes?",q:"Why is the lid held on with two pieces of tape, rather than sealed all the way round?",opts:[K("To allow air in and reduce conditions that favour anaerobic contaminants"),O("So the lid can be lifted to check the plate during incubation","Plates are never opened after incubation."),O("So that water vapour can escape and the agar dries out","Drying the agar is not the aim."),O("So the plate can be inverted easily","Taping all round would also allow that.")],
   why:"Two pieces hold the lid in place while allowing air exchange. Completely sealing a plate can favour anaerobic conditions and the growth of some unwanted contaminants."},
  {hint:"How might turning the plate over change where condensation collects?",q:"Why is the plate incubated upside down?",opts:[K("So condensation collects on the lid instead of dripping onto the agar"),O("So the discs stay in contact with the bacteria","The discs stick to the agar either way."),O("So the label on the base can be read","The label is not the reason."),O("So oxygen can reach the bacteria","Air gets in through the gap left by the tape.")],
   why:"Drops of condensation falling on the agar would spread the bacteria and spoil the lawn."}]},
 {id:"c7",type:"mcq",title:"Why 25 °C?",skill:"Explain the incubation temperature",panel:"plate",v:[
  {hint:"How might incubation temperature affect the risk from unintended microbes?",q:"Why are school plates incubated at 25 °C, not 37 °C?",opts:[K("At 25 °C, bacteria that cause disease in humans are less likely to grow"),O("E. coli cannot grow at 37 °C","It grows well at 37 °C."),O("Antibiotics are destroyed at 37 °C","That is not the reason."),O("25 °C is the optimum temperature for E. coli","Its optimum is nearer 37 °C.")],
   why:"Human pathogens grow best near body temperature, 37 °C. Incubating at 25 °C makes it less likely that any harmful contaminant grows."}]},
 {id:"c8",type:"mcq",title:"Why a clear zone?",skill:"Explain the clear zones",panel:"close",v:[
  {hint:"Open the Close-up tab and watch what the antibiotic does after it leaves the disc. What happens to bacteria that it reaches?",q:"Use the Close-up tab. Why is there a clear zone around some discs?",opts:[K("The antibiotic diffused out of the disc into the agar and killed the bacteria, or stopped them growing"),O("The disc absorbed the nutrients from the agar around it","The negative control disc has no clear zone."),O("The bacteria moved away from the antibiotic","Bacteria in a lawn do not move away."),O("The antibiotic dissolved the agar around the disc","The agar is still there: it is clear because no bacteria grew.")],
   why:"The antibiotic diffuses out of the disc, so its concentration is highest near the disc and falls further away. Where it is concentrated enough, bacteria cannot grow or are killed."},
  {hint:"What was visible before treatment, and does a clear region directly measure whether cells are viable?",q:"A student grew a lawn of bacteria first, then added discs of disinfectant. Clear zones appeared. What can be concluded from this observation alone?",opts:[K("The disinfectant may have killed cells, but a separate test is needed to assess viability"),O("The bacteria were definitely killed","Does the appearance of a clear region directly measure viability?"),O("The disinfectant definitely only prevented further growth","Can appearance alone distinguish prevented growth from reduced viability?"),O("The bacteria must have been washed away","What evidence would establish that cells were physically removed?")],
   why:"Killing is one possible explanation, but a clear region alone is not a direct measurement of viability. A separate validated viability test under appropriate conditions could provide further evidence."}]},
 {id:"c9",type:"measure",title:"Measure the clear zones",skill:"Measure clear zones",m:"x",need:PLATE,panel:"plate",missing:"Incubate a plate first.",
  hint:"Measure the diameter: all the way across the clear zone, through the disc at its centre. Line up the 0 mark of the ruler with one edge and read the other edge. Then turn the ruler and measure at right angles.",q:"Measure the clear zones around discs B, E and H. For each, measure across the zone left to right, then turn the ruler and measure top to bottom.",
  why:"Zones are rarely perfect circles, so two diameters at right angles give a better mean. You measure through the base, so the lid stays on."},
 {id:"c10",type:"num",title:"Area of a clear zone",skill:"Calculate the area of a zone",m:"x",need:PLATE,panel:"data",missing:"Incubate a plate first.",
  pre:()=>`<p>Mean diameter of the clear zone round H: <b>${f1(md("H"))} mm</b>.</p>`,
  hint:"The area of a circle is π × r². You are given the mean diameter, so find the radius first.",q:"Calculate the area of this clear zone. Use π = 3.14 and give your answer to the nearest whole number.",unit:"mm²",tol:1,
  ans:()=>Math.round(area(md("H"))),errs:()=>{const d=md("H");return[[3.14*d*d,"You used the diameter. Halve it to get the radius first."],[3.14*d,"Square the radius: area = πr²."],[2*3.14*d/2,"That is the circumference. Area = πr²."]];},
  why:()=>{const d=md("H");return`r = ${f1(d)} ÷ 2 = ${f2(d/2)} mm. Area = 3.14 × ${f2(d/2)}² = <b>${Math.round(area(d))} mm²</b>.`;}},
 {id:"c11",type:"num",title:"How many times bigger?",skill:"Compare zones using areas",m:"x",need:PLATE,panel:"data",missing:"Incubate a plate first.",
  pre:()=>`<p>Mean diameters: B <b>${f1(md("B"))} mm</b>, A <b>${f1(md("A"))} mm</b>.</p>`,
  hint:"How does area depend on diameter, and which zone is the reference for the ratio?",q:"Use the areas of the clear zones to work out how many times bigger the clear zone round B is than the clear zone round A. Give your answer to 2 significant figures.",unit:"times",rel:.03,
  ans:()=>area(md("B"))/area(md("A")),errs:()=>[[md("B")/md("A"),"You compared diameters. Compare areas: square the radii first."],[area(md("B"))-area(md("A")),"That is the difference. Divide one area by the other."]],
  why:()=>`Area B = ${Math.round(area(md("B")))} mm², area A = ${Math.round(area(md("A")))} mm². ${Math.round(area(md("B")))} ÷ ${Math.round(area(md("A")))} = <b>${(area(md("B"))/area(md("A"))).toPrecision(2)}</b>. Because area depends on r², the ratio of areas is the ratio of diameters squared.`},
 {id:"c12",type:"num",title:"Where did bacteria not grow?",skill:"Subtract the disc",m:"x",need:PLATE,panel:{diag:"minus"},missing:"Incubate a plate first.",
  pre:()=>`<p>Exam questions use the whole clear zone, disc included. But the disc itself is not agar, so the area where bacteria were actually stopped from growing is the clear zone minus the disc. Mean diameter of H: <b>${f1(md("H"))} mm</b>; the disc is 6 mm across.</p>`,
  hint:"Which quantities should be subtracted: diameters or areas? How can each area be found from its diameter?",q:"Calculate the area of agar around H where bacteria did not grow. Use π = 3.14 and give your answer to the nearest whole number.",unit:"mm²",tol:1,
  ans:()=>Math.round(area(md("H"))-area(DISC)),errs:()=>{const d=md("H");return[[area(d),"That is the whole clear zone. Take away the area of the 6 mm disc."],[3.14*((d-DISC)/2)**2,"You subtracted the diameters first. Work out both areas, then subtract."],[area(d-DISC),"Subtract the areas, not the diameters."]];},
  why:()=>{const d=md("H");return`Whole zone ${Math.round(area(d))} mm² − disc ${Math.round(area(DISC))} mm² (3.14 × 3²) = <b>${Math.round(area(d)-area(DISC))} mm²</b>.`;}},
 {id:"c13",type:"mcq",title:"A bigger zone, a better antibiotic?",skill:"Interpret zone size",panel:"close",v:[
  {hint:"What could affect how far an antibiotic reaches through agar, as well as its effect on bacteria?",q:"C (colistin) gave a small clear zone. In the Close-up tab, compare colistin with tetracycline. What does a small zone show?",opts:[K("Not necessarily that it is less effective: zone size also depends on how fast it diffuses through agar"),O("That colistin is the least effective antibiotic on the plate","D and F had no zone at all; and a slow-diffusing antibiotic gives a small zone."),O("That the bacteria near C are resistant","A resistant lawn would grow right up to the disc."),O("That the disc for C contained less antibiotic","The discs are made with fixed amounts; diffusion is the key difference here.")],
   why:"Zone size depends on how effective the antibiotic is, its concentration in the disc, and how fast it diffuses through agar. Large molecules such as colistin diffuse slowly, so they give small zones even when effective."}]},
 {id:"c14",type:"mcq",title:"Colonies in a clear zone",skill:"Explain antibiotic resistance from a plate",panel:{diag:"res"},v:[
  {hint:"How might differences already present among bacteria affect what happens after exposure?",q:"There are colonies inside the clear zone round R. What is the best explanation?",opts:[K("Some bacteria had a mutation making them resistant to R; each survivor grew into a colony"),O("The antibiotic in R ran out halfway through","The rest of the zone is still clear."),O("The colonies are a different species that the student added","The plate was made from a pure culture."),O("The bacteria became resistant because they were exposed to R","Mutations happen by chance; R only selects them.")],
   why:"Mutations arise at random. The antibiotic kills susceptible bacteria; a resistant mutant survives, divides and forms a colony. This is selection for resistance."}]},
 {id:"c15",type:"multi",title:"Variables to control",skill:"Identify variables to control",panel:"plate",hint:"Which factors besides disinfectant concentration could affect the clear zone?",q:"A student compares different concentrations of one disinfectant on paper discs. Which variables should she control? Select all that apply.",
  opts:[{t:"The size of the paper discs",ok:true,fb:"Bigger discs hold more disinfectant."},{t:"The type of paper (absorbency)",ok:true,fb:"Affects how much disinfectant each disc holds."},{t:"How long each disc soaks in the disinfectant",ok:true,fb:"Affects how much it absorbs."},{t:"The volume of culture spread on the plate",ok:true,fb:"Affects how dense the lawn is."},{t:"The concentration of disinfectant",ok:false,fb:"That is the independent variable."},{t:"The diameter of the clear zone",ok:false,fb:"That is the dependent variable."}],
  why:"Mark schemes credit the same size of disc, the same material or absorbency, and the same time soaking. Also the same culture volume, incubation temperature and time."},
 {id:"c16",type:"mcq",title:"Could it be chance?",skill:"Use standard deviation to compare means",panel:{diag:"stats"},v:[
  {hint:"What do the standard deviations describe, and what further analysis would assess the difference between means?",q:"Use the class results. What can you conclude about the difference between the mean clear zones for B and H?",opts:[K("The ranges overlap, but an appropriate statistical test is needed to assess the difference between means"),O("No: B's mean is bigger, so B is more effective","The means differ, but the spread of the data is large."),O("No: the standard deviations are both small","The spread must be considered alongside the means; a suitable statistical test is needed."),O("Yes: the means are within 2 mm of each other","Neither a small difference in means nor overlapping SD ranges alone establishes statistical significance.")],
   why:"Standard deviation describes variation among observations. Mean ± 2 SD ranges are not confidence intervals for the means, and their overlap alone does not establish statistical significance. Use an appropriate test for the design and its assumptions."}]},
 {id:"c17",type:"mcq",title:"Safety",skill:"Handle incubated plates safely",panel:"plate",v:[
  {hint:"What precautions limit exposure to the organisms grown and make the plate safe for disposal?",q:"After incubation, which is correct?",opts:[K("Measure through the base with the lid on, then the plate is autoclaved at 121 °C for 15 minutes"),O("Open the plate to measure the zones more accurately","Plates must not be opened after incubation."),O("Wash the plate in disinfectant and reuse it","Everything is sterilised by steam before disposal."),O("Put the plate in the bin with the lid taped","It must be autoclaved first.")],
   why:"Once incubated, a plate may contain a large population of bacteria, including possible contaminants. Keep it closed, then sterilise it by steam (121 °C, 15 minutes) before disposal."}]}]}];
//@@ human
 {id:"c10",type:"measure",title:"Measure the clear zones",skill:"Measure clear zones",m:"x",need:PLATE,panel:"plate",missing:"Incubate a plate first.",
  hint:"Measure the diameter: all the way across the clear zone, through the disc at its centre. Line up the 0 mark of the ruler with one edge and read the other edge. Then turn the ruler and measure at right angles.",q:"Measure the clear zones around the three antibiotic discs: A, S and T. Measure across each zone, then turn the ruler and measure again.",
  why:"Two diameters at right angles give a better mean. You measure through the base, so the lid stays on."},
 {id:"c11",type:"mcq",title:"The control disc",skill:"Explain the purpose of a control",panel:"plate",v:[
  {hint:"The control disc has everything the antibiotic discs have except the antibiotic. What does a lack of clear zone around it let you rule out?",q:"Disc C was soaked in sterile water and has no clear zone. Why is it there?",opts:[K("To show that the paper disc and the water do not stop growth, so any clear zone is caused by the antibiotic"),O("To give the bacteria extra water","It is not there to feed the bacteria."),O("To check the incubator temperature","It does not measure temperature."),O("To make the plate balanced","Its position is not the reason.")],why:"A control is the same as the test discs but without the antibiotic. With no zone round it, the clear zones must be due to the antibiotics: this makes the investigation valid."},
  {hint:"If the control disc, with no antibiotic on it, still stops growth, can you be sure the other zones are caused by the antibiotics?",q:"A student's control disc has a clear zone too. What does this show?",opts:[K("The results are not valid: something other than the antibiotics, such as a contaminated disc, is stopping growth"),O("The control disc is the most effective antibiotic","It contains no antibiotic."),O("The bacteria are resistant to all the antibiotics","Then there would be no zones at all."),O("Nothing: the control can be ignored","The control is how you check validity.")],why:"If the control has a zone, something other than the antibiotic is affecting growth, so you cannot conclude the antibiotics caused their zones."}]},
 {id:"c12",type:"mcq",title:"Which antibiotic?",skill:"Draw a conclusion from clear zones",panel:"data",v:[
  {hint:"Look at what was measured and what was tested. Which conclusions go further than that evidence, for example to every infection or every bacterium?",q:"Use the Data tab. Which conclusion is best?",opts:[K("T (tetracycline) had the largest clear zone, so it was the most effective at stopping the growth of this E. coli on the plate"),O("T is the best antibiotic to treat any infection","Only one strain was tested, on a plate, not in a person."),O("The control disc was the least effective antibiotic","The control has no antibiotic."),O("All three antibiotics were equally effective","The zones were different sizes.")],why:"A larger clear zone means growth was stopped over a larger area. The conclusion only applies to this strain, on agar, at these concentrations."}]},
 {id:"c13",type:"multi",title:"Making it more valid",skill:"Improve the validity of an investigation",panel:"data",hint:"Ask of each option: does it keep everything except the antibiotic the same, or give more reliable results? Reject any option that drops the control or breaks the safety rules.",q:"Which would make this investigation more valid? Select all that apply.",
  opts:[{t:"Use discs of the same size, soaked for the same time",ok:true,fb:"Each disc then holds the same volume."},{t:"Use the same volume of culture on every plate",ok:true,fb:"The lawn is then equally dense."},{t:"Repeat with more plates and calculate means",ok:true,fb:"Repeats show whether the results are repeatable."},{t:"Incubate every plate at the same temperature for the same time",ok:true,fb:"Both affect how much the bacteria grow."},{t:"Leave out the control disc to make room",ok:false,fb:"The control is needed to make the investigation valid."},{t:"Open the plates to measure more accurately",ok:false,fb:"Never open a plate after incubation."}],
  why:"Validity improves when only the antibiotic changes: same disc size and soaking time, same culture, same incubation, a control disc, and repeats."},
 {id:"c14",type:"run",title:"Grow a broth culture",skill:"Observe population growth",m:"x",need:{ev:"growth"},panel:"close",
  text:`Open the Growth tab and press Grow. Watch the flask get cloudy, the cells divide by binary fission, and the growth curve build up to 40 hours.`,
  res:()=>"The curve rose slowly, then steeply, levelled off and then fell. Use the time slider to look back at any point."},
 {id:"c15",type:"num",title:"How many bacteria?",skill:"Calculate a population using 1 × 2ⁿ",panel:"close",
  hint:"Each division doubles the number. First work out how many 30-minute divisions fit into 4 hours, then use 1 × 2ⁿ.",q:"A bacterium divides every 30 minutes. Starting from one bacterium, how many will there be after 4 hours? Use population = 1 × 2ⁿ, where n is the number of divisions.",unit:"bacteria",tol:.5,
  ans:()=>256,errs:()=>[[16,"That is 2⁴: count divisions, not hours. 4 hours ÷ 30 minutes = 8 divisions."],[8,"8 is the number of divisions. The population is 2⁸."],[16*16*2,"Check n: 4 × 60 ÷ 30 = 8, so 2⁸."]],
  why:()=>"Number of divisions n = (4 × 60) ÷ 30 = 8. Population = 1 × 2⁸ = <b>256</b>."},
 {id:"c16",type:"mcq",title:"Lag and exponential",skill:"Explain the lag and exponential phases",panel:"close",v:[
  {hint:"Lag means little change in numbers. Think about what bacteria must do to adjust to new broth before they can divide.",q:"Why does the number of bacteria hardly change at the start (the lag phase)?",opts:[K("The bacteria are adjusting to the broth, making the enzymes they need, so few are dividing yet"),O("The bacteria are dying as fast as they are made","That is the stationary phase."),O("There are not enough nutrients","The fresh broth has plenty of nutrients."),O("Toxic waste has built up","Waste builds up later.")],why:"In the lag phase cells are active but making enzymes and other molecules before they start dividing."},
  {hint:"Exponential growth means the number doubles each generation. What must be true about food, space and deaths for that to happen?",q:"Why does the population rise so steeply in the exponential phase?",opts:[K("There are plenty of nutrients and space, so the birth rate is much greater than the death rate and the number doubles each generation"),O("The bacteria grow bigger","The number of cells increases, not their size."),O("No bacteria die at all","A few die, but far more are produced."),O("The bacteria are adjusting to the broth","That is the lag phase.")],why:"Each cell divides into two every generation, so the number doubles again and again while conditions are good."}]},
 {id:"c17",type:"mcq",title:"Stationary and death",skill:"Explain the stationary and death phases",panel:"close",v:[
  {hint:"Stationary means the total number stays about the same. Think about what is happening to the food, space and waste in the broth by this stage, and how that affects both dividing and dying.",q:"Why does the curve level off in the stationary phase?",opts:[K("Nutrients are running low and toxic waste is building up, so the birth rate equals the death rate"),O("All the bacteria have stopped dividing","Some still divide, but as many die."),O("The bacteria have become resistant","Resistance is not involved."),O("The broth has frozen","The temperature stays the same.")],why:"As nutrients run out and waste builds up, fewer cells divide and more die, until births balance deaths."},
  {hint:"In this phase the number falls. Compare the births with the deaths, and think about what has run out or built up.",q:"Why does the number fall in the death phase?",opts:[K("Nutrients are used up and toxic waste has built up, so the death rate is greater than the birth rate"),O("The bacteria move out of the flask","They cannot leave."),O("The bacteria form a lawn","Lawns form on agar, not broth."),O("Antibiotics are produced","Not in this culture.")],why:"With no nutrients left and toxic waste high, more cells die than are produced."}]},
 {id:"c18",type:"mcq",title:"Linear or log scale?",skill:"Explain why a log scale is used",panel:"close",v:[
  {hint:"Switch between the scales and watch the exponential phase and the lag phase. What happens to each of them on the log scale?",q:"In the Growth tab, switch between the linear and log scales. Why are growth curves often drawn with a log scale?",opts:[K("Numbers from about 1000 to billions fit on one graph, the early growth is visible, and the exponential phase becomes a straight line"),O("A log scale makes the numbers bigger","It changes how they are spaced, not their size."),O("A log scale hides the lag phase","On the linear scale the lag phase is hidden, squashed against the axis."),O("A log scale is needed to show the death phase","Both scales show it.")],why:"On a linear scale, everything below about 10⁸ is squashed flat against the axis. On a log scale each step up is ten times bigger, so every phase shows, and doubling at a steady rate gives a straight line."}]},
 {id:"c19",type:"mcq",title:"Reading a log scale",skill:"Read values from a log scale",panel:"close",v:[
  {hint:"Equal distances on a log scale mean equal multiplication, not equal addition. So halfway is not the average of the two numbers.",q:"On the log scale, a point is exactly halfway between the 10⁶ and 10⁷ gridlines. About how many bacteria per cm³ is that?",opts:[K("About 3 × 10⁶"),O("About 5.5 × 10⁶","That would be halfway on a linear scale. On a log scale, halfway means the square root of 10 times 10⁶."),O("About 6.5 × 10⁶","Halfway on a log scale is 10⁶·⁵, about 3.2 × 10⁶."),O("About 10⁶","That is on the lower gridline.")],why:"Halfway between 10⁶ and 10⁷ on a log scale is 10⁶·⁵ = 3.2 × 10⁶. Each gridline is ten times the one below, so values are bunched towards the top of each gap. Check with the time slider: find where the curve crosses halfway and read the number."}]},
 {id:"c20",type:"mcq",title:"Misuse and resistance",skill:"Explain how misuse of antibiotics leads to resistance",panel:{diag:"res"},v:[
  {hint:"Think about which bacteria survive each time an antibiotic is used, and what the survivors go on to do.",q:"How does using antibiotics when they are not needed lead to resistance?",opts:[K("Each use kills susceptible bacteria but leaves any resistant ones to multiply, so resistant bacteria become more common"),O("The antibiotic makes the bacteria mutate","Mutations happen by chance; the antibiotic selects the resistant ones."),O("The body becomes resistant to the antibiotic","Bacteria become resistant, not the person."),O("The antibiotic loses its strength in the bottle","Storage is not the problem.")],why:"Resistant bacteria exist by chance mutation. Every unnecessary use of an antibiotic, such as for a virus it cannot affect, removes their competitors and lets them spread."}]},
 {id:"c21",type:"mcq",title:"Koch's postulates",skill:"Use Koch's postulates",panel:{diag:"koch"},v:[
  {hint:"Koch's postulates need an experiment, not just an observation. What would you do with the pure culture, and what would you then look for?",q:"A microorganism is found in every patient with a disease, and is grown in a pure culture. Which findings come next in Koch’s historical sequence?",opts:[K("The pure culture must cause the same disease in a healthy host, and the same microorganism must be isolated again from that host"),O("Nothing: finding it in every patient proves it causes the disease","It might be there because of the disease, not causing it."),O("It must be tested with antibiotics","Antibiotic tests do not show cause."),O("It must be found in healthy people too","That is not a requirement of the historical sequence. In real populations, some people carry a pathogen without symptoms.")],why:"Koch's postulates: found in every case and not in healthy people; isolated in pure culture; causes the disease in a healthy host; isolated again from that host."}]}]}];

//@@ end
/* ================= Investigate further ================= */
//@@ human
const BEY="Serial dilution is not in the F170 specification. It is included because it is a common way to count bacteria.";
//@@ end
const STEPQ={angle:"Lift the lid only at an angle, not right off",invert:"Incubate the plate upside down",neck:"Flame the neck of the culture bottle",bench:"Disinfect the bench and wash hands",spreader:"Use a sterile spreader"};
//@@ alevel
//@@ human
const STEPFB={angle:"Airborne microbes, such as mould spores, would land on the surface at random and grow on top of the lawn.",invert:"Condensation would drip onto the agar and smear bacteria into the clear zones.",neck:"Contaminants would be in the culture itself, so they would be spread over the whole plate with the E. coli.",bench:"Microbes from skin or the bench, often small shiny yellow or white colonies, would appear in a few places, often near the edge where the dish was handled.",spreader:"A dirty spreader would also spread a contaminant over the whole plate."};
//@@ end
const MOPTS=[["angle","invert","neck","bench"],["invert","angle","spreader","bench"],["neck","invert","angle","bench"]];
//@@ alevel
const mystQ=(vi,why)=>({q:`Which aseptic step did the student leave out for plate ${["X","Y","Z"][vi]}? Look at the plate in the Activity tab.`,opts:MOPTS[vi].map((k,i)=>i===0?K(STEPQ[k]):O(STEPQ[k],"Would that missed step produce the pattern shown on this plate?")),why});
//@@ human
const mystQ=(vi,why)=>({q:`Which aseptic step did the student leave out for plate ${["X","Y","Z"][vi]}? Look at the plate in the Activity tab.`,opts:MOPTS[vi].map((k,i)=>i===0?K(STEPQ[k]):O(STEPQ[k],STEPFB[k])),why});
//@@ end
function anomHTML(){const A=[14,16,15,3,15];return`<div class="fig app"><h3 class="figh">Clear zones round wells of garlic extract</h3><div class="scroll"><table class="dt"><thead><tr><th>Plate</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><th scope="row">Diameter / mm</th>${A.map(v=>`<td>${v}</td>`).join("")}</tr></tbody></table></div><p class="spec">Simulated class results. Each well was 6 mm across and held 50 mm³ of extract.</p></div>`;}
function diltHTML(){return`<div class="fig app"><h3 class="figh">Making the concentrations: 20 cm³ of each</h3><div class="scroll"><table class="dt"><thead><tr><th>Concentration / %</th><th>10% stock / cm³</th><th>Sterile water / cm³</th></tr></thead><tbody><tr><td>10</td><td>20</td><td>0</td></tr><tr><td>5</td><td>10</td><td>10</td></tr><tr class="mine"><td>2.5</td><td>?</td><td>?</td></tr><tr><td>1</td><td>2</td><td>18</td></tr><tr><td>0</td><td>0</td><td>20</td></tr></tbody></table></div></div>`;}
//@@ alevel
const _dg=diagHTML;diagHTML=function(k){return k==="anom"?anomHTML():k==="dilt"?diltHTML():_dg(k);};
//@@ human

//@@ end
SECTIONS.push(
//@@ human
{id:"sample",area:"explore",group:"skills",name:"Sampling and streaking",model:"lab",intro:"Where bacteria live, how samples are collected with aseptic technique, and the streak plate.",card:"Collect a sample with a sterile swab, streak it, and plan for safety.",exam:"Sampling sites, aseptic sampling, why plates are streaked, and the health and safety record.",tasks:[
 {id:"g1",type:"mcq",title:"Taking a swab",skill:"Collect a sample using aseptic technique",v:[
  {q:"A student samples bacteria from the skin of her forearm. Which method uses aseptic technique?",opts:[K("Open a sterile swab, rub it on the skin, then gently streak it over the agar, lifting the lid only at an angle; put the used swab into disinfectant"),O("Press the agar plate onto the skin with the lid off","The plate is exposed to the air and the skin directly."),O("Rub the skin with disinfectant first, then swab it","That would kill the bacteria being sampled."),O("Use a cotton bud from the bathroom","It is not sterile.")],why:"A sterile swab carries only the bacteria from the sample site. The lid is lifted only at an angle, and the used swab goes straight into disinfectant."}]},
 {id:"g2",type:"mcq",title:"Sampling the environment",skill:"Evaluate sampling from the environment",v:[
  {q:"Which is a disadvantage of sampling bacteria from the environment, such as soil or a door handle?",opts:[K("You could culture unknown, possibly harmful, bacteria"),O("There are no bacteria in the environment","Air, water, soil and surfaces all carry bacteria."),O("Samples cannot be taken with a swab","Swabs work well on surfaces."),O("Environmental bacteria never grow on agar","Many do.")],why:"Environmental samples are easy to collect and show how widespread bacteria are, but you cannot know what you are growing: so plates stay taped shut and are incubated at 25 °C."}]},
 {id:"g3",type:"mcq",title:"Why streak a plate?",skill:"Explain the purpose of streaking",panel:{diag:"streak"},v:[
  {q:"Why is the loop drawn across the plate in sections, flaming it in between?",opts:[K("Each section spreads fewer bacteria, so by the last section there are separate single colonies"),O("To kill the bacteria in each section","Flaming kills bacteria on the loop, not on the plate."),O("To make a lawn for antibiotic discs","A lawn is spread evenly all over."),O("To make the plate look neat","It has a purpose.")],why:"Each section drags out only a few bacteria from the section before, thinning them out. Each single colony grows from one bacterium, so it is a pure culture."}]},
 {id:"g4",type:"multi",title:"A health and safety record",skill:"Create a health and safety record for aseptic technique",q:"Which belong in a health and safety record for culturing bacteria? Select all that apply.",
  opts:[{t:"Hazard: harmful bacteria could grow; control: incubate at 25 °C and keep plates taped shut",ok:true,fb:"A hazard with its control measure."},{t:"Hazard: Bunsen flame and hot loops can burn; control: tie hair back, use a heatproof mat",ok:true,fb:"A hazard with its control measure."},{t:"Hazard: ethanol is flammable; control: keep it covered and away from the flame",ok:true,fb:"A hazard with its control measure."},{t:"What to do with a spill: cover with disinfectant and tell the teacher",ok:true,fb:"Emergency procedures belong in the record."},{t:"The colour of the colonies expected",ok:false,fb:"That is a prediction, not a safety measure."},{t:"The price of the agar plates",ok:false,fb:"Not a safety matter."}],
  why:"A health and safety record lists each hazard, the risk, the control measures, and what to do if something goes wrong."}]},
//@@ end
{id:"contam",area:"explore",group:"skills",name:"Contamination detective",model:"lab",intro:"What grows when an aseptic step is left out, and how it spoils the results.",card:"Leave out aseptic steps and see what grows. Then work out which step a student missed.",exam:"Explaining each aseptic step, and how contamination affects the clear zones.",tasks:[
 {id:"e1",type:"run",title:"Leave steps out",skill:"Link each aseptic step to the contamination it prevents",m:"x",need:{ev:"contam"},filt:r=>r.d.off.length>0,panel:{diag:"w:contam"},
  text:"In the Activity tab, tap a step to leave it out, then make the plate and incubate. Try leaving out different steps, one at a time, and compare the plates.",
  res:r=>`Your last plate left out ${r.d.off.length} step${r.d.off.length>1?"s":""}. Each missing step lets in microbes from a different source: the air, the bench, your hands, the bottle or the spreader.`},
//@@ alevel
 {id:"e2",type:"mcq",title:"Mystery plates",skill:"Identify a missed aseptic step from a plate",panel:{diag:"w:mystery"},hint:"Where and in what pattern is growth visible, and which step could affect that pattern?",v:[
//@@ human
 {id:"e2",type:"mcq",title:"Mystery plates",skill:"Identify a missed aseptic step from a plate",panel:{diag:"w:mystery"},v:[
//@@ end
  mystQ(0,"Moulds and other colonies sit on top of the lawn in a few random places, including inside the clear zones: they landed from the air after the bacteria were spread. Working away from a roaring flame would give a similar plate."),
  mystQ(1,"Condensation formed on the lid and dripped onto the agar, smearing bacteria into the clear zones. Upside down, the drops collect on the lid instead."),
  mystQ(2,"Contaminant colonies are spread evenly over the whole plate, so they were in the culture itself. Flaming the neck kills microbes on the rim of the bottle so they cannot fall in. A spreader that was not sterile would give a similar plate, so it is not one of the options.")]},
//@@ alevel
 {id:"e3",type:"mcq",title:"Contaminant or resistant mutant?",skill:"Distinguish contamination from resistance",panel:{diag:"res"},hint:"Which visible characteristics can you compare, and what can appearance alone establish?",v:[
  {q:"Colonies have grown inside a clear zone. How could you investigate whether they are resistant E. coli or a contaminant without opening the plate?",opts:[K("Compare their appearance with the lawn; differences may suggest contamination, but appearance alone cannot confirm identity or resistance"),O("Open the plate and smell the colonies","Plates are never opened after incubation."),O("Count them: more than five colonies means contamination","The number does not tell you what they are."),O("Contaminants only grow inside clear zones","Contaminants can grow anywhere on the plate.")],
   why:"Differences in colour, shape or texture can suggest contamination, but similar-looking colonies may have different identities and resistant mutants need not look identical. Appearance alone cannot confirm identity or resistance; further testing requires appropriate facilities."}]},
 {id:"e4",type:"mcq",title:"How contamination spoils results",skill:"Explain the effect of contamination on results",panel:{diag:"w:contam"},hint:"How could growth inside the clear region affect its apparent size?",v:[
//@@ human
 {id:"e3",type:"mcq",title:"Contaminant or resistant mutant?",skill:"Distinguish contamination from resistance",panel:{diag:"res"},v:[
  {q:"Colonies have grown inside a clear zone. How could you tell whether they are resistant E. coli or a contaminant?",opts:[K("Compare them with the lawn: resistant E. coli look the same as the lawn; a contaminant usually looks different in colour, shape or texture"),O("Open the plate and smell the colonies","Plates are never opened after incubation."),O("Count them: more than five colonies means contamination","The number does not tell you what they are."),O("Contaminants only grow inside clear zones","Contaminants can grow anywhere on the plate.")],
   why:"Resistant mutants are still E. coli, so their colonies look like the lawn. Colonies of a different colour, shape or texture point to contamination. You cannot be certain from appearance alone."}]},
 {id:"e4",type:"mcq",title:"How contamination spoils results",skill:"Explain the effect of contamination on results",panel:{diag:"w:contam"},v:[
//@@ end
//@@ alevel
  {q:"A contaminant that is not affected by antibiotic H grows across the plate, including inside H's clear zone. What effect does this have on the results?",opts:[K("The clear zone round H looks smaller, so H seems less effective than it is"),O("The clear zone round H looks bigger, so H seems more effective","The contaminant covers part of the zone, so it looks smaller."),O("No effect: only E. coli is affected by antibiotics","The contaminant grows where E. coli cannot."),O("H seems more effective, because it is killing two species","H is not killing the contaminant.")],
//@@ human
  {q:"A contaminant that is not affected by antibiotic T grows across the plate, including inside T's clear zone. What effect does this have on the results?",opts:[K("The clear zone round T looks smaller, so T seems less effective than it is"),O("The clear zone round T looks bigger, so T seems more effective","The contaminant covers part of the zone, so it looks smaller."),O("No effect: only E. coli is affected by antibiotics","The contaminant grows where E. coli cannot."),O("T seems more effective, because it is killing two species","T is not killing the contaminant.")],
//@@ end
   why:"Clear zones measure how much the antibiotic stopped E. coli. Any contaminant growing in the zone hides part of it, so the zone is measured as smaller and the antibiotic seems less effective."}]},
//@@ alevel
 {id:"e5",type:"mcq",title:"A contaminated plate",skill:"Handle a contaminated plate safely",panel:{diag:"w:contam"},hint:"What risks do unknown colonies present, and how should the used plate be made safe?",v:[
//@@ human
 {id:"e5",type:"mcq",title:"A contaminated plate",skill:"Handle a contaminated plate safely",panel:{diag:"w:contam"},v:[
//@@ end
  {q:"A student's plate has fuzzy mould colonies. What should happen to it?",opts:[K("Keep it taped shut and give it to the teacher to be autoclaved"),O("Open it in a fume cupboard to look at the mould","Plates are never opened after incubation: mould spores and unknown bacteria could be released."),O("Wash it out in the sink with disinfectant","Everything goes through the autoclave first."),O("Scrape the mould off and measure the clear zones","Never open the plate.")],
   why:"Contaminants are unknown and could be pathogens, and mould releases spores. A sealed plate is safe; it is sterilised in the autoclave (121 °C for 15 minutes) before disposal."}]}]},
//@@ alevel
{id:"dil",area:"explore",group:"skills",name:"Serial dilution and colony counts",model:"lab",intro:"Part B of the practical: estimate how many bacteria are in the broth.",card:"Dilute the broth step by step, spread a sample, then count the colonies.",exam:"Dilution factors, choosing a plate to count, and calculating the number of bacteria in the original culture.",tasks:[
 {id:"s1",type:"run",title:"Make a serial dilution",skill:"Carry out a serial dilution",m:"x",need:{ev:"dmade"},panel:{diag:"w:dil"},
//@@ human
{id:"resist",area:"explore",group:"start",key:true,name:"Resistance and selection",model:"lab",intro:"Watch how one resistant bacterium can take over a population.",card:"A short course of antibiotics in a population with one resistant bacterium.",exam:"Explaining the spread of resistance, and how misuse of antibiotics makes it worse.",tasks:[
 {id:"r1",type:"run",title:"A short course",skill:"Model selection for resistance",m:"x",need:{ev:"resist"},filt:r=>r.d.r/(r.d.s+r.d.r)>=.5,panel:{diag:"w:resist"},
  text:"In the Activity tab, give one day of antibiotic, then stop and let the bacteria multiply. Repeat until at least half the population is resistant.",
  res:r=>`Now ${r.d.r} of ${r.d.s+r.d.r} bacteria are resistant. The antibiotic chose the survivors; it did not cause the resistance.`},
 {id:"r2",type:"mcq",title:"Explain the change",skill:"Explain how resistance spreads",panel:{diag:"w:resist"},v:[
  {q:"Why did the proportion of resistant bacteria increase?",opts:[K("A resistant bacterium was already present by chance; the antibiotic killed the susceptible ones, and the resistant ones survived and divided"),O("The antibiotic caused the bacteria to become resistant","The resistant one was there before any antibiotic was given."),O("The susceptible bacteria turned into resistant ones","Each daughter cell is identical to its parent."),O("The resistant bacteria divide faster","They divided at the same rate; they just were not killed.")],why:"This is natural selection: the resistance gene was already present, and the antibiotic removed the competition."}]},
 {id:"r3",type:"multi",title:"Misuse of antibiotics",skill:"Identify misuse of antibiotics",panel:{diag:"w:resist"},q:"Which of these increase antibiotic resistance? Select all that apply.",
  opts:[{t:"Taking antibiotics for a cold or flu (viral infections)",ok:true,fb:"Antibiotics do not affect viruses, but they still select resistant bacteria."},{t:"Not taking the antibiotic as prescribed, or stopping when you feel better",ok:true,fb:"Some bacteria can survive and multiply."},{t:"Using antibiotics to make farm animals grow faster",ok:true,fb:"This selects resistant bacteria in animals, which can spread to people."},{t:"Sharing leftover antibiotics",ok:true,fb:"The wrong antibiotic or dose is used."},{t:"Washing hands in hospitals",ok:false,fb:"This reduces the spread of resistant bacteria."},{t:"Using a narrow-range antibiotic chosen by testing",ok:false,fb:"This targets the bacteria causing the infection, reducing resistance."}],
  why:"Every unnecessary or incomplete use of an antibiotic gives resistant bacteria an advantage."}]},
{id:"dil",area:"explore",group:"skills",name:"Serial dilution and colony counts",model:"lab",intro:"Estimate how many bacteria are in a broth culture.",card:"Dilute the broth step by step, spread a sample, then count the colonies.",exam:"Dilution factors, choosing a plate to count, and calculating the number of bacteria in the original culture.",tasks:[
 {id:"s1",type:"run",title:"Make a serial dilution",beyond:BEY,skill:"Carry out a serial dilution",m:"x",need:{ev:"dmade"},panel:{diag:"w:dil"},
//@@ end
  text:"In the Activity tab, make the dilutions: each time, 1 cm³ of the previous tube goes into 9 cm³ of sterile water and is mixed.",
  res:()=>"Seven dilutions. Each tube is ten times more dilute than the one before."},
//@@ alevel
 {id:"s2",type:"mcq",title:"Dilution factor",skill:"Work out a dilution factor",panel:{diag:"w:dil"},hint:"What happens to the dilution factor at each transfer, and how many transfers have taken place?",v:[
//@@ human
 {id:"s2",type:"mcq",title:"Dilution factor",beyond:BEY,skill:"Work out a dilution factor",panel:{diag:"w:dil"},v:[
//@@ end
//@@ alevel
  {q:"How many times more dilute than the broth is the fourth tube?",opts:[K("10 000 times (10⁴): it has been diluted by ten four times"),O("40 times","Each step multiplies the dilution by ten; it does not add ten."),O("4 times","Four is the number of transfers. What happens to the dilution at each transfer?"),O("1000 times","Count the steps: there are four.")],
//@@ human
  {q:"How many times more dilute than the broth is the fourth tube?",opts:[K("10 000 times (10⁴): it has been diluted by ten four times"),O("40 times","Each step multiplies the dilution by ten; it does not add ten."),O("4 times","Each step dilutes it ten times, not twice."),O("1000 times","Count the steps: there are four.")],
//@@ end
   why:"1 cm³ into 9 cm³ makes 10 cm³, a tenfold dilution. Four tenfold dilutions: 10 × 10 × 10 × 10 = 10⁴, so the fourth tube is 10⁻⁴ of the broth's concentration."}]},
//@@ alevel
 {id:"s3",type:"run",title:"Find a countable plate",skill:"Choose a plate to count",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},
//@@ human
 {id:"s3",type:"run",title:"Find a countable plate",beyond:BEY,skill:"Choose a plate to count",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},
//@@ end
  text:"Choose a tube, spread 0.1 cm³ of it on a plate and incubate. Keep going until you have a plate with between 20 and 100 separate colonies.",
  res:r=>`The 10⁻⁶ plate: separate colonies that you can count.`},
//@@ alevel
 {id:"s4",type:"mcq",title:"Why 20 to 100 colonies?",skill:"Justify the choice of plate",panel:{diag:"w:dil"},hint:"How might crowding or very small counts affect the reliability of an estimate?",v:[
//@@ human
 {id:"s4",type:"mcq",title:"Why 20 to 100 colonies?",beyond:BEY,skill:"Justify the choice of plate",panel:{diag:"w:dil"},v:[
//@@ end
//@@ alevel
  {q:"Why count a plate with 20 to 100 colonies, not one with more or fewer?",opts:[K("With more, colonies touch and merge so they cannot be counted accurately; with fewer, chance has a big effect on the estimate"),O("Fewer than 20 colonies means the plate is contaminated","A low count alone does not establish contamination. How can a very small count affect an estimate?"),O("More than 100 colonies would use up all the nutrients","Merging, not nutrients, is the problem for counting."),O("It is quicker to count","Accuracy, not speed, is the reason.")],
//@@ human
  {q:"Why count a plate with 20 to 100 colonies, not one with more or fewer?",opts:[K("With more, colonies touch and merge so they cannot be counted accurately; with fewer, chance has a big effect on the estimate"),O("Fewer than 20 colonies means the plate is contaminated","A low count is from a dilute sample, not contamination."),O("More than 100 colonies would use up all the nutrients","Merging, not nutrients, is the problem for counting."),O("It is quicker to count","Accuracy, not speed, is the reason.")],
//@@ end
   why:"Crowded colonies overlap and merge, so the count is too low. With very few colonies, a small chance difference makes a big percentage difference to the estimate."}]},
//@@ alevel
 {id:"s5",type:"num",title:"Count the colonies",skill:"Count colonies",hint:"How can you keep track of which colonies you have already counted?",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},missing:"Make a 10⁻⁶ plate first.",
//@@ human
 {id:"s5",type:"num",title:"Count the colonies",beyond:BEY,skill:"Count colonies",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},missing:"Make a 10⁻⁶ plate first.",
//@@ end
  q:"Count the colonies on your 10⁻⁶ plate. Tap each colony as you count it.",unit:"colonies",tol:1,
  ans:r=>r.d.n,errs:()=>[],generic:"Count again: tap each colony once, working across the plate in strips so you do not miss any or count one twice.",
  why:r=>`There are <b>${r.d.n}</b> colonies. Counting in strips, and marking each colony, stops you missing one or counting one twice.`},
//@@ alevel
 {id:"s6",type:"num",title:"Bacteria in the broth",skill:"Calculate the number of bacteria in the original culture",hint:"What volume was plated, and how can the diluted count be scaled back to the original broth?",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},missing:"Make a 10⁻⁶ plate first.",
//@@ human
 {id:"s6",type:"num",title:"Bacteria in the broth",beyond:BEY,skill:"Calculate the number of bacteria in the original culture",m:"x",need:{ev:"dil"},filt:r=>r.d.tube===6,panel:{diag:"w:dil"},missing:"Make a 10⁻⁶ plate first.",
//@@ end
  pre:r=>`<p>Your 10⁻⁶ plate had <b>${r?r.d.n:"—"}</b> colonies, from 0.1 cm³ of the 10⁻⁶ tube.</p>`,
  q:"Estimate the number of bacteria in 1 cm³ of the original broth. Standard form such as 4.5 × 10^8 or 4.5e8 is fine.",unit:"per cm³",rel:.02,
//@@ alevel
  ans:r=>r.d.n*1e7,errs:r=>[[r.d.n*1e6,"You found the number in 0.1 cm³. Divide by 0.1 (multiply by 10) for 1 cm³."],[r.d.n*1e5,"Have you divided by the plated volume and scaled back using the dilution factor?"],[r.d.n*10,"Multiply by the dilution factor, 10⁶, as well."],[r.d.n*1e8,"Check the dilution factor: the tube is 10⁻⁶, so multiply by 10⁶."]],
//@@ human
  ans:r=>r.d.n*1e7,errs:r=>[[r.d.n*1e6,"You found the number in 0.1 cm³. Divide by 0.1 (multiply by 10) for 1 cm³."],[r.d.n*1e5,"Divide by the volume spread, 0.1 cm³: do not multiply by it."],[r.d.n*10,"Multiply by the dilution factor, 10⁶, as well."],[r.d.n*1e8,"Check the dilution factor: the tube is 10⁻⁶, so multiply by 10⁶."]],
//@@ end
  why:r=>`${r.d.n} colonies in 0.1 cm³ of the 10⁻⁶ dilution. In 1 cm³ of that tube: ${r.d.n} ÷ 0.1 = ${r.d.n*10}. In the broth: ${r.d.n*10} × 10⁶ = <b>${(r.d.n*1e7).toExponential(2).replace("e+"," × 10^")}</b> per cm³.`},
//@@ alevel
 {id:"s7",type:"mcq",title:"An underestimate?",skill:"Evaluate a colony count",panel:{diag:"w:dil"},hint:"What must be true about colony formation for the count to equal the total number of bacteria?",v:[
//@@ human
 {id:"s7",type:"mcq",title:"An underestimate?",beyond:BEY,skill:"Evaluate a colony count",panel:{diag:"w:dil"},v:[
//@@ end
  {q:"Why is this likely to underestimate the number of bacteria in the broth?",opts:[K("Two or more bacteria close together grow into one colony, and dead bacteria do not form colonies"),O("Some colonies are contaminants","That would make it an overestimate."),O("The colonies keep dividing after 48 hours","The plate is counted once, after incubation."),O("Each colony is a single bacterium","A colony is millions of cells grown from one bacterium, or from a clump.")],
   why:"Each colony grows from one living bacterium or a clump of them. Clumps, and cells that land close together, give one colony, and dead cells give none: so the count underestimates the total."}]}]},
{id:"wells",area:"explore",group:"skills",name:"Wells instead of discs",model:"lab",intro:"Plant extracts in wells cut with a cork borer: volume, depth and anomalies.",card:"Cut a well, fill it with 50 mm³ of plant extract, and find out how deep it must be.",exam:"The volume of a cylinder, and choosing the median when there is an anomaly.",tasks:[
//@@ alevel
 {id:"w1",type:"num",title:"How deep?",skill:"Use the volume of a cylinder",panel:{diag:"w:well"},hint:"Which radius corresponds to the diameter, and how can the cylinder-volume relationship be rearranged for depth?",
//@@ human
 {id:"w1",type:"num",title:"How deep?",skill:"Use the volume of a cylinder",panel:{diag:"w:well"},
//@@ end
  q:"A student cuts wells with a 6 mm cork borer and puts 50 mm³ of plant extract in each. What is the minimum depth of each well? Use π = 3.14 and give your answer to 2 significant figures.",unit:"mm",tol:.03,
  ans:()=>1.8,errs:()=>[[50/(3.14*36),"You used the diameter. The radius is 3 mm."],[50/(3.14*3),"Square the radius: volume = πr²h."],[50/(2*3.14*3),"Use πr², the area of the circle, not 2πr."]],
  why:()=>"Volume = πr²h, so h = 50 ÷ (3.14 × 3²) = 50 ÷ 28.26 = 1.77 mm, which is <b>1.8 mm</b> to 2 significant figures."},
 {id:"w2",type:"run",title:"Test your answer",skill:"Check a calculation by experiment",m:"x",need:{ev:"well"},filt:r=>r.d.d===6&&r.d.spill===0,panel:{diag:"w:well"},
  text:"In the Activity tab, use the 6 mm borer. Set the depth, then add 50 mm³ of extract. Try a depth that is too shallow first, then find one that holds all 50 mm³.",
  res:r=>`A 6 mm well ${r.d.h.toFixed(1)} mm deep holds ${Math.round(3.14*9*r.d.h)} mm³: all 50 mm³ fits.`},
//@@ alevel
 {id:"w3",type:"mcq",title:"An overflowing well",skill:"Explain the effect of overfilling",panel:{diag:"w:well"},hint:"How might extract on the surface change what the clear zone represents?",v:[
//@@ human
 {id:"w3",type:"mcq",title:"An overflowing well",skill:"Explain the effect of overfilling",panel:{diag:"w:well"},v:[
//@@ end
  {q:"Why would overflowing extract make the result invalid?",opts:[K("The extract spreads over the agar surface, so the clear zone is not just from extract diffusing out of the well"),O("The bacteria would drown","Overflow spreads the extract; it does not drown the lawn."),O("The extract would evaporate","The problem is where the extract goes."),O("It would make the agar deeper","The agar depth does not change.")],
   why:"The clear zone should come only from extract diffusing out of the well. Extract that spills across the surface makes the zone bigger or irregular."}]},
//@@ alevel
 {id:"w4",type:"mcq",title:"Why use wells?",skill:"Compare wells with paper discs",panel:{diag:"w:well"},hint:"What can be measured or controlled about the extract applied to a well or a disc?",v:[
//@@ human
 {id:"w4",type:"mcq",title:"Why use wells?",skill:"Compare wells with paper discs",panel:{diag:"w:well"},v:[
//@@ end
  {q:"Suggest an advantage of putting plant extract in wells rather than soaking it into paper discs.",opts:[K("A known, equal volume of extract goes into every well"),O("Wells let the bacteria reach the extract more easily","The extract diffuses into the agar either way."),O("Wells do not need aseptic technique","Aseptic technique is still needed."),O("Wells always give bigger clear zones","Not necessarily: it depends on the extract.")],
   why:"With discs, the volume absorbed depends on the paper and the soaking time. A well is filled with a measured volume, so every well gets the same amount."}]},
//@@ alevel
 {id:"w5",type:"num",title:"The median",skill:"Find a median",panel:{diag:"anom"},hint:"How does ordering the values help locate the median?",
//@@ human
 {id:"w5",type:"num",title:"The median",skill:"Find a median",panel:{diag:"anom"},
//@@ end
  q:"Find the median diameter of the clear zones.",unit:"mm",tol:.01,
//@@ alevel
  ans:()=>15,errs:()=>[[12.6,"That is the mean. For the median, put the values in order and take the middle one."],[3,"Does the smallest value occupy the middle position when all five are ordered?"]],
//@@ human
  ans:()=>15,errs:()=>[[12.6,"That is the mean. For the median, put the values in order and take the middle one."],[3,"Put the values in order first: 3, 14, 15, 15, 16."]],
//@@ end
  why:()=>"In order: 3, 14, 15, 15, 16. The middle value is <b>15 mm</b>. The mean is 12.6 mm."},
//@@ alevel
 {id:"w6",type:"mcq",title:"Mean or median?",skill:"Choose an average",panel:{diag:"anom"},hint:"How does an extreme value affect the two averages differently?",v:[
//@@ human
 {id:"w6",type:"mcq",title:"Mean or median?",skill:"Choose an average",panel:{diag:"anom"},v:[
//@@ end
  {q:"Why is the median a better average than the mean for these results?",opts:[K("Plate 4 is anomalous: it pulls the mean down, but hardly affects the median"),O("The median is always more accurate than the mean","Without an anomaly, the mean uses all the data."),O("The median includes every result","The mean uses every value; the median is the middle one."),O("The mean cannot be used for diameters","It can, when there are no anomalies.")],
   why:"3 mm is far below the others: perhaps the extract leaked out, or was not added. It lowers the mean to 12.6 mm, but the median, 15 mm, is unaffected."}]}]},
//@@ alevel
{id:"conc",area:"explore",group:"wider",name:"Concentration of disinfectant",model:"lab",intro:"Discs soaked in five concentrations: making the dilutions, and what the zones show.",card:"Five concentrations of a disinfectant on one plate. How does zone size change with concentration?",exam:"Making dilutions from a stock, describing a non-linear relationship, and interpreting what a disc test can show.",tasks:[
//@@ human
{id:"conc",area:"explore",group:"wider",name:"Antiseptic strength",model:"lab",intro:"Discs soaked in five concentrations: making the dilutions, and what the zones show.",card:"Five concentrations of a disinfectant on one plate. How does zone size change with concentration?",exam:"Making dilutions from a stock, describing a non-linear relationship, and the minimum inhibitory concentration.",tasks:[
//@@ end
//@@ alevel
 {id:"k1",type:"num",title:"Make the dilutions",skill:"Calculate volumes for a dilution",panel:{diag:"dilt"},hint:"What fraction of the final solution must be stock, based on the target and stock concentrations?",
//@@ human
 {id:"k1",type:"num",title:"Make the dilutions",skill:"Calculate volumes for a dilution",panel:{diag:"dilt"},
//@@ end
  q:"Using a 10% stock, how much stock solution do you need to make 20 cm³ of 2.5% disinfectant?",unit:"cm³",tol:.01,
//@@ alevel
  ans:()=>5,errs:()=>[[15,"That is the volume of water. Which volume did the question ask you to calculate?"],[2.5,"Is the percentage a volume? How can the stock and target concentrations guide the dilution?"],[8,"Which concentration is the stock, and how does it compare with the target?"]],
//@@ human
  ans:()=>5,errs:()=>[[15,"That is the volume of water. The stock is 4 times more concentrated, so you need a quarter of 20 cm³."],[2.5,"2.5% is a quarter of 10%, so use a quarter of 20 cm³."],[8,"The stock is 4 times more concentrated than you need: 20 ÷ 4."]],
//@@ end
  why:()=>"2.5% is a quarter of 10%, so a quarter of the 20 cm³ is stock: <b>5 cm³</b> of stock and 15 cm³ of sterile water."},
 {id:"k2",type:"run",title:"Run it",skill:"Collect results",m:"x",need:{ev:"conc"},panel:{diag:"w:conc"},
  text:"In the Activity tab, make the plate and incubate it. The results table and graph appear after 48 hours.",
  res:()=>"Results are in the table and on the graph under the plate."},
//@@ alevel
 {id:"k3",type:"mcq",title:"Describe the pattern",skill:"Describe a relationship",panel:{diag:"w:conc"},hint:"How do changes in diameter compare with changes in concentration, including where no zone appears?",v:[
//@@ human
 {id:"k3",type:"mcq",title:"Describe the pattern",skill:"Describe a relationship",panel:{diag:"w:conc"},v:[
//@@ end
  {q:"Which best describes the relationship between concentration and clear-zone diameter?",opts:[K("Above 1%, the diameter increases with concentration, but by less and less: it is not proportional"),O("The diameter is directly proportional to concentration","Doubling the concentration from 5% to 10% does not double the diameter."),O("The diameter increases steadily from 0%","There is no zone at 0% or 1%."),O("There is no relationship","Higher concentrations do give bigger zones.")],
   why:"Concentration falls steeply with distance from the disc, so doubling the concentration only moves the edge of the zone a little further out. There is no zone at all at 1%."}]},
//@@ alevel
 {id:"k4",type:"mcq",title:"What the disc test shows",skill:"Interpret disc concentrations and their limits",panel:{diag:"w:conc"},hint:"Which discs show visible zones, and does a disc concentration tell you the concentration throughout the agar?",v:[
  {q:"What is the lowest tested disc concentration with a visible clear zone, and can this plate establish the minimum inhibitory concentration (MIC)?",opts:[K("2.5%; the plate alone does not establish the MIC"),O("1%; the plate establishes the MIC","Compare the 1% and 2.5% observations."),O("2.5%; this is exactly the MIC","The concentration on a disc is not the measured concentration throughout the agar."),O("10%; no lower concentration produced a zone","Compare the lower tested concentrations.")],
   why:"In this model, 2.5% is the lowest tested disc concentration with a visible zone. The disinfectant diffuses through agar and its concentration varies with distance, so the applied disc concentration is not the MIC. A dilution test at defined concentrations can determine the MIC."}]},
 {id:"k5",type:"mcq",title:"A better estimate",skill:"Improve a disc-concentration comparison",panel:{diag:"w:conc"},hint:"Where did the observations change, and how could more tested concentrations narrow that range?",v:[
  {q:"How could the student investigate the lowest disc concentration producing a visible zone more precisely?",opts:[K("Repeat with more concentrations between 1% and 2.5%, such as 1.25%, 1.5%, 1.75% and 2%"),O("Repeat with 20% and 40% disinfectant","Compare the range where the observed result changes."),O("Incubate the plate for longer","Use the same incubation conditions when comparing concentrations."),O("Use bigger paper discs","That changes the amount on each disc as well as the comparison.")],
//@@ human
 {id:"k4",type:"mcq",title:"Minimum inhibitory concentration",skill:"Estimate the minimum inhibitory concentration",panel:{diag:"w:conc"},v:[
  {q:"The minimum inhibitory concentration (MIC) is the lowest concentration that stops growth. What can you conclude from this plate?",opts:[K("The MIC is between 1% and 2.5%"),O("The MIC is 1%","1% gave no clear zone, so it did not stop growth."),O("The MIC is 0%","0% is the negative control."),O("The MIC is 10%","10% gave the biggest zone, but lower concentrations also stopped growth.")],
   why:"2.5% gave a clear zone and 1% did not, so the lowest concentration that stops growth lies between them."}]},
 {id:"k5",type:"mcq",title:"A better estimate",skill:"Improve a method",panel:{diag:"w:conc"},v:[
  {q:"How could the student find the MIC more precisely?",opts:[K("Repeat with more concentrations between 1% and 2.5%, such as 1.25%, 1.5%, 1.75% and 2%"),O("Repeat with 20% and 40% disinfectant","The MIC is below 2.5%, so higher concentrations will not help."),O("Incubate the plate for longer","That does not change which concentrations stop growth."),O("Use bigger paper discs","That changes the amount on each disc, not the precision of the MIC.")],
//@@ end
//@@ alevel
   why:"Smaller intervals near the observed change can narrow the range of disc concentrations. This remains a disc-diffusion result, not an MIC measurement."}]}]});
//@@ human
   why:"Smaller intervals between concentrations near the MIC narrow the range it lies in."}]}]},
{id:"biome",area:"explore",group:"wider",name:"Helpful microbes",model:"lab",intro:"The human biome: bacteria and fungi that help us.",card:"Gut bacteria that make vitamins, fight pathogens and train the immune system; probiotics.",exam:"The benefits of the human biome, and how probiotics change it.",tasks:[
 {id:"b1",type:"info",title:"The human biome",html:`<p>Trillions of bacteria and fungi live on and in us, mostly in the colon. Most are harmless or helpful:</p><ul><li><b>Vitamins:</b> gut bacteria make vitamin K and some B vitamins.</li><li><b>Destroying pathogens:</b> they compete with harmful microbes for space and nutrients, and some make substances that kill them.</li><li><b>Immunity:</b> they help the immune system develop and respond.</li></ul><p><b>Probiotics</b> are foods or supplements, such as some yoghurts, containing live helpful bacteria. A <b>rectal probiotic implant</b> (a faecal microbiota transplant) puts a healthy donor's gut bacteria into a patient's colon.</p>`},
 {id:"b2",type:"mcq",title:"Antibiotics and the gut",skill:"Explain how antibiotics affect the biome",v:[
  {q:"A patient on a long course of broad-spectrum antibiotics develops diarrhoea caused by Clostridioides difficile. What is the most likely explanation?",opts:[K("The antibiotics killed many helpful gut bacteria, so C. difficile had less competition and multiplied"),O("The antibiotics contained C. difficile","Antibiotics do not contain bacteria."),O("The antibiotics made the patient's immune system stronger","That would not cause diarrhoea."),O("Helpful bacteria turned into C. difficile","Bacteria do not change species.")],why:"Helpful bacteria normally hold harmful ones in check by competition. Killing them lets resistant pathogens such as C. difficile take over. A faecal microbiota transplant can restore the biome."}]},
 {id:"b3",type:"mcq",title:"Probiotics",skill:"Explain how probiotics change the biome",v:[
  {q:"How might a probiotic yoghurt help after a course of antibiotics?",opts:[K("It adds live helpful bacteria that can help rebuild the gut biome"),O("It kills all the bacteria in the gut","That is the opposite of its aim."),O("It contains antibiotics","Probiotics contain live bacteria."),O("It makes the patient immune to all infections","It cannot do that.")],why:"Probiotics add live bacteria, which may help restore a healthy balance. The evidence varies between products."}]}]},
//@@ end
/* ================= Apply ================= */
//@@ alevel
SECTIONS.push({id:"apply",area:"apply",name:"Apply",model:"lab",intro:"New antimicrobials and new data: exam-style questions using the same ideas.",tasks:[
 {id:"a1",type:"write",title:"Describe aseptic technique",skill:"Describe aseptic technique",hint:"Consider sources of contamination during transfer and how the culture is contained.",q:"A student spreads a broth culture of bacteria onto an agar plate. Describe the aseptic techniques she should use. (4 marks: one for each technique)",
  crit:[{t:"Wash hands, or disinfect the bench"},{t:"Flame the neck of the culture bottle after removing the lid"},{t:"Lift the lid of the Petri dish only at an angle (not right off)"},{t:"Work near a roaring Bunsen flame, so rising air carries microbes away"},{t:"Use a sterile pipette and a sterile spreader (dipped in ethanol and flamed, or single-use)"},{t:"Put used pipettes and spreaders straight into disinfectant"}],
  model:"Wash my hands and wipe the bench with disinfectant. Work next to a roaring Bunsen flame, so rising air carries microbes up and away. Remove the lid of the bottle and pass its neck through the flame. Use a sterile pipette to add the culture, lifting the Petri dish lid only at an angle. Spread it with a spreader dipped in ethanol and flamed, then put the used pipette into disinfectant."},
 {id:"a2",type:"num",title:"Area in cm²",skill:"Calculate an area and convert units",hint:"Which dimension is needed for a circle’s area, and how do square units change between mm and cm?",q:"A clear zone has a diameter of 18 mm. Calculate its area in cm². Use π = 3.14 and give your answer to 3 significant figures.",unit:"cm²",tol:.006,
  ans:()=>2.54,errs:()=>[[254.34,"That is in mm². 1 cm² = 100 mm², so divide by 100."],[10.17,"You used the diameter in cm. The radius is 0.9 cm."],[25.43,"1 cm² is 100 mm², not 10 mm²."]],
  why:()=>"r = 18 ÷ 2 = 9 mm = 0.9 cm. Area = 3.14 × 0.9² = <b>2.54 cm²</b>."},
 {id:"a3",type:"num",title:"Percentage increase",skill:"Calculate a percentage change in area",hint:"How do the diameters relate to the areas, and which area is the starting value for the percentage?",q:"Garlic extract gave a clear zone 12 mm across. Adding vinegar to the extract increased it to 18 mm. Calculate the percentage increase in the area of the clear zone.",unit:"%",tol:.6,
  ans:()=>125,errs:()=>[[50,"That is the increase in diameter. Use the areas: area depends on r²."],[55.6,"Divide the increase by the original area, not the new one."],[225,"That is the new area as a percentage of the old. Take away 100%."]],
  why:()=>"Area ∝ r², so the areas are in the ratio 9² : 6² = 81 : 36. Increase = (81 − 36) ÷ 36 × 100% = <b>125%</b>."},
 {id:"a4",type:"num",title:"Bacteria from a dilution",skill:"Calculate the number of bacteria in a culture",hint:"How can the count be scaled to 1 cm³ of the dilution, then back to the original culture?",q:"A culture was diluted to 10⁻³. 0.2 cm³ was spread on a plate and 85 colonies grew. Calculate the number of bacteria in 1 cm³ of the original culture.",unit:"per cm³",rel:.02,
  ans:()=>4.25e5,errs:()=>[[8.5e4,"Divide by the volume spread (0.2 cm³) to get the number per cm³."],[1.7e4,"Divide by 0.2; do not multiply by it."],[425,"Multiply by the dilution factor, 10³, too."]],
  why:()=>"85 ÷ 0.2 = 425 per cm³ of the dilution. × 10³ = <b>4.25 × 10⁵</b> per cm³ of the culture."},
 {id:"a5",type:"num",title:"Population growth",skill:"Calculate the number of generations and the population",hint:"Make the time units match. How many generations occur, and what happens to the population each time?",q:"A bacterium divides every 20 minutes. Starting from one cell, how many bacteria will there be after 4 hours, if none die?",unit:"bacteria",tol:.5,
  ans:()=>4096,errs:()=>[[24,"Does each division add the same number, or multiply the existing population?"],[12,"That is the number of divisions. The population doubles each time."],[2048,"Check your hours-to-minutes conversion and count the 20-minute periods before doubling."]],
  why:()=>"240 ÷ 20 = 12 divisions. The number doubles each time: 2¹² = <b>4096</b>."},
 {id:"a6",type:"write",title:"Evaluate a conclusion",skill:"Evaluate a conclusion",hint:"What else affects zone size, and what can one plate not tell you about treatment in a person?",q:"Antibiotic H gave the largest clear zone on a student's plate. She concludes: “H is the best antibiotic to treat infections caused by these bacteria.” Evaluate her conclusion. (3 marks)",
  crit:[{t:"Zone size also depends on how fast the antibiotic diffuses through agar, not just how effective it is"},{t:"Only one plate, or no repeats: the difference may be due to chance (no statistical test)"},{t:"Conditions on a plate are different from inside the body (and the effect on human cells or side effects is unknown)"},{t:"Only one strain was tested; bacteria causing the infection may be different or resistant"},{t:"Supporting point: the largest zone does suggest H stopped growth over the largest area"}],
  model:"The large zone suggests H inhibited growth over the biggest area. But zone size also depends on how fast each antibiotic diffuses through the agar, so a smaller zone does not mean a less effective antibiotic. There was only one plate, so the difference may be due to chance. A plate at 25 °C is not the body: we do not know how H behaves in the body, or whether it harms human cells."},
 {id:"a7",type:"mcq",title:"Plan an investigation",skill:"Plan an investigation into an antimicrobial",hint:"What must the comparison isolate, and how can the method be kept consistent and safe?",v:[
  {q:"A student wants to find out whether tea tree oil is antimicrobial. Which plan is best?",opts:[K("Discs soaked in tea tree oil dissolved in ethanol, and control discs soaked in ethanol only, on lawns of E. coli; same disc size and soaking time; 3 plates; measure zone diameters after 48 hours at 25 °C"),O("Put a drop of tea tree oil on a plate and count the colonies after a week","No control, no lawn, and incubating for a week risks contamination."),O("Discs soaked in tea tree oil on one plate, and nothing on another plate","The control must be a disc with the solvent only."),O("Discs soaked in tea tree oil, incubated at 37 °C so the bacteria grow faster","37 °C favours human pathogens; use 25 °C.")],
   why:"A good plan uses a solvent-only control, controls disc size, soaking time, culture volume, temperature and time, repeats the plates, and incubates at 25 °C."}]}]});
//@@ human
{id:"apply",area:"apply",name:"Apply",model:"lab",intro:"New contexts and new data: exam-style questions using the same ideas.",tasks:[
 {id:"a1",type:"write",title:"Plan an antibiotic investigation",skill:"Describe how to test antibiotics on agar",q:"Describe how you would investigate the effect of three antibiotics on the growth of a bacterium. (5 marks)",
  crit:[{t:"Spread the bacteria evenly over a nutrient agar plate to make a lawn, using aseptic technique"},{t:"Place discs soaked in each antibiotic on the agar, spaced apart, with sterile forceps"},{t:"Include a control disc soaked in sterile water (or the solvent)"},{t:"Tape the lid with two pieces of tape and incubate upside down at 25 °C (for about 48 hours)"},{t:"Measure the diameter of each clear zone (through the base, lid on) and compare"},{t:"Repeat, and keep disc size, soaking time and culture volume the same"}],
  model:"Using aseptic technique, I would spread a broth culture of the bacterium over a nutrient agar plate with a sterile spreader. With sterile forceps I would place three discs, each soaked in a different antibiotic, and a control disc soaked in sterile water, spaced well apart. I would tape the lid with two pieces of tape and incubate the plate upside down at 25 °C for 48 hours. Then I would measure the diameter of each clear zone through the base and repeat with more plates, using discs of the same size soaked for the same time."},
 {id:"a2",type:"mcq",title:"An invalid control",skill:"Evaluate the validity of results",panel:{diag:"ctrl"},v:[
  {q:"All four discs on this plate have clear zones, including the control disc C. What should the student conclude?",opts:[K("The results are not valid: something other than the antibiotics, such as a contaminated control disc, stopped growth"),O("Antibiotic T is the most effective","You cannot trust any zone when the control has one."),O("The bacteria are resistant to all three antibiotics","Then there would be no zones."),O("The control disc contained the strongest antibiotic","It should contain none.")],why:"A control must show no effect. A clear zone round it means another factor is stopping growth, so the antibiotic zones cannot be trusted."}]},
 {id:"a3",type:"num",title:"Bacteria in a wound",skill:"Calculate a population using 1 × 2ⁿ",q:"50 bacteria get into a wound. They divide every 25 minutes. Assuming none die, how many bacteria will there be after 5 hours?",unit:"bacteria",tol:.5,
  ans:()=>50*4096,errs:()=>[[4096,"Multiply by the 50 bacteria you started with: 50 × 2ⁿ."],[50*Math.pow(2,5),"Count divisions, not hours: 5 × 60 ÷ 25 = 12."],[50*12,"The number doubles each division: 50 × 2¹²."]],
  why:()=>"n = (5 × 60) ÷ 25 = 12 divisions. 50 × 2¹² = 50 × 4096 = <b>204 800</b> bacteria."},
 {id:"a4",type:"mcq",title:"Milk in the fridge",skill:"Interpret growth curves",panel:{diag:"milk"},v:[
  {q:"Use the graph. Why does milk kept in a fridge stay fresh for longer?",opts:[K("At 5 °C the lag phase is much longer and the bacteria divide more slowly, because their enzymes work more slowly"),O("The cold kills all the bacteria","The number still rises, slowly."),O("At 5 °C there is no exponential phase","There is one, but it is much less steep."),O("The bacteria are in the death phase at 5 °C","The number is rising.")],why:"Low temperature slows enzymes, so the lag is longer and division slower. Bacteria are not killed, which is why milk still goes off eventually."}]},
 {id:"a5",type:"mcq",title:"A famous experiment",skill:"Apply Koch's postulates",panel:{diag:"koch"},v:[
  {q:"In 1984, Barry Marshall drank a pure culture of Helicobacter pylori. He developed stomach inflammation, and the same bacterium was found in his stomach. Which postulates did this test?",opts:[K("Postulates 3 and 4: the pure culture caused disease in a healthy host, and the same microorganism was isolated again"),O("Postulate 1 only","Postulate 1 is about finding it in every person with the disease."),O("Postulate 2 only","He had already grown the pure culture before drinking it."),O("None: Koch's postulates only apply to animals","They apply to people too.")],why:"Marshall's experiment helped show that H. pylori causes stomach inflammation and ulcers. He and Robin Warren won the Nobel Prize in 2005."}]},
 {id:"a6",type:"mcq",title:"Resistant bacteria in hospitals",skill:"Suggest how to reduce antibiotic resistance",v:[
  {q:"MRSA is resistant to many antibiotics. Which would best reduce its spread in a hospital?",opts:[K("Hand washing and disinfection, isolating infected patients, and prescribing antibiotics only when needed"),O("Giving every patient antibiotics to prevent infection","Overuse selects more resistant bacteria."),O("Using stronger doses of the same antibiotics","MRSA is resistant to them."),O("Keeping windows closed","Not an effective control.")],why:"Hygiene and isolation stop the bacteria spreading; careful prescribing stops new resistance being selected."}]}]});
//@@ end
//@@ human
/* Hints for Investigate further and Apply, by question id. Core questions have theirs beside the question. */
const HINTS={
 g1:"Which method keeps other microbes out of the sample, and off the agar?",
 g2:"Do you know which microbes are in a sample from the environment before you grow them?",
 g3:"How many bacteria does the loop carry into each new section, compared with the one before?",
 g4:"Which of these help to keep people safe?",
 e2:"Look at where the unwanted growth is: in a few random places, smeared, or spread evenly. How could microbes have reached those places?",
 e3:"What would you expect the offspring of the bacteria in the lawn to look like?",
 e4:"How would growth inside a clear zone change the diameter you measure?",
 e5:"Do you know what the mould is? What could escape if the plate were opened?",
 r2:"Were any resistant bacteria there before the antibiotic was used? What happened to the others?",
 r3:"Which of these use an antibiotic when it is not needed, or not in the way it was prescribed?",
 s2:"What does each transfer do to the concentration, and how many transfers have there been?",
 s4:"What makes a crowded plate hard to count? What could go wrong with only two or three colonies?",
 s5:"How can you make sure that you count every colony, and count each one only once?",
 s6:"Start with the volume you spread on the plate. Then undo the dilution.",
 s7:"Does every bacterium on the plate always give its own separate colony?",
 w1:"A well is a cylinder. Which measurement do you have, and which part of volume = πr²h do you need?",
 w3:"How should the extract reach the bacteria? What other route would it have if it spilled?",
 w4:"Which method lets you control exactly how much extract is used?",
 w5:"What must you do with the values before you look for the middle one?",
 w6:"Look for a value that does not fit the others. Which average does it change more?",
 k1:"How many times more concentrated is the stock than the solution you need?",
 k3:"Compare how much the diameter changes at low concentrations and at high concentrations.",
 k4:"Which is the lowest concentration that gave a clear zone? Which is the highest that did not?",
 k5:"Between which two concentrations does the answer lie, and what could you test there?",
 b2:"What do the helpful bacteria in the gut normally do to harmful ones?",
 b3:"What is in the yoghurt, and what did the antibiotics remove?",
 a1:"Think through it in order: growing the lawn, adding the antibiotics, a control, incubating, and measuring.",
 a2:"What should a control disc show if only the antibiotics stop growth?",
 a3:"How many times do the bacteria divide in 5 hours? What does each division do to the number?",
 a4:"Compare the two curves. When does growth begin, and how steep is it?",
 a5:"Match each part of what he did to one of the four postulates.",
 a6:"Which measures stop bacteria passing between people, and which stop resistant bacteria being selected?"
};
for(const s of SECTIONS)if(s.area!=="core")for(const t of s.tasks)if(!t.hint&&HINTS[t.id])t.hint=HINTS[t.id];
//@@ end
