/* Drug effects at a cholinergic synapse (AQA 3.6.2.2: use information provided to predict and explain the effects of drugs).
   One synapse and a graph of the postsynaptic membrane potential. Step 1 is the synapse with no drug; each later step adds one
   drug that acts on some of the channels, enzymes or receptors, so "fewer" and "less" can be seen. Controls: step-model.js. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ez=t=>t*t*(3-2*t),n1=v=>Math.round(v*10)/10;
const C={ach:"#aa4554",achS:"#6e2230",ca:"#2f8a3e",caS:"#1f5f2a",na:"#1f5fa8",naS:"#143f70",drug:"#3d3d3d",drugS:"#111",glow:"#e8a317",ink:"#14232b",trace:"#1f5a75",none:"#6b7680"};
const SPAN=2.8,DUR=9800;
/* what each step does: ca = calcium ion channels blocked on the left; ache = enzyme inhibited; rec = left receptor blocked */
const STEPS=[
 {t:"No drug",drug:null,c:"Calcium ions enter, vesicles fuse and acetylcholine binds to receptors. Enough sodium ions enter to reach the threshold. Acetylcholinesterase then breaks down the acetylcholine.",tip:"To predict what a drug does, find the step it changes. Then follow every step after it."},
 {t:"Drug A blocks calcium ion channels",drug:"ca",c:"Fewer calcium ions enter the synaptic knob. Fewer vesicles fuse, so less acetylcholine is released and less binds to receptors. Fewer sodium ions enter, so the threshold is not reached.",tip:"Write \u201cfewer\u201d or \u201cless\u201d at every step. Calcium ions enter the synaptic knob, not \u201cthe synapse\u201d."},
 {t:"Drug B inhibits acetylcholinesterase",drug:"ache",c:"Less acetylcholine is broken down, so it stays bound to the receptors for longer. More sodium ions enter, so there are more action potentials.",tip:"Say that acetylcholine binds to receptors before you describe depolarisation."},
 {t:"Drug C blocks receptors",drug:"rec",c:"Drug C binds to receptors but does not open the sodium ion channels. Less acetylcholine can bind, so fewer sodium ions enter and the threshold is not reached.",tip:"Drug C has a shape complementary to the receptor. Never write \u201cactive site\u201d for a receptor."}
];
STEPS.forEach(s=>{s.dur=DUR;});
const QS={
 1:{id:"q-ca",stem:"Drug A blocks calcium ion channels in the presynaptic membrane. What is its effect?",order:[2,0,1,3],opts:[
  ["Fewer vesicles fuse, so less acetylcholine is released.","Fewer calcium ions enter the synaptic knob, so fewer vesicles fuse with the presynaptic membrane. Less acetylcholine binds to receptors and fewer sodium ions enter."],
  ["Fewer vesicles fuse, so more acetylcholine is released.","Acetylcholine is released only when vesicles fuse with the presynaptic membrane. Fewer vesicles fuse, so less is released."],
  ["More vesicles fuse, so more acetylcholine is released.","Calcium ions cause vesicles to fuse. With the channels blocked, fewer calcium ions enter."],
  ["Less acetylcholine is broken down, so more binds to receptors.","That is the effect of inhibiting acetylcholinesterase. Drug A acts before acetylcholine is released."]]},
 2:{id:"q-ache",stem:"Drug B inhibits acetylcholinesterase. What is its effect?",order:[1,3,2,0],opts:[
  ["Acetylcholine stays bound for longer, so more sodium ions enter.","Less acetylcholine is broken down, so it stays bound to the receptors for longer. More sodium ions enter the postsynaptic neurone."],
  ["Acetylcholine stays bound for longer, so fewer sodium ions enter.","Sodium ion channels stay open while acetylcholine is bound, so more sodium ions enter."],
  ["Acetylcholine cannot bind to receptors, so fewer sodium ions enter.","Drug B binds to the enzyme, not to the receptors. Acetylcholine can still bind."],
  ["Less acetylcholine is released, so fewer sodium ions enter.","The enzyme acts after acetylcholine has been released, so the drug does not change how much is released."]]},
 3:{id:"q-rec",stem:"Drug C binds to receptors on the postsynaptic membrane but does not open the sodium ion channels. What is its effect?",order:[3,1,0,2],opts:[
  ["Less acetylcholine binds, so fewer sodium ions enter.","Drug C occupies some of the receptors, so less acetylcholine can bind. Fewer sodium ion channels open and fewer sodium ions enter."],
  ["Less acetylcholine binds, so more sodium ions enter.","Sodium ion channels open when acetylcholine binds. If less binds, fewer channels open."],
  ["Less acetylcholine is released, so fewer sodium ions enter.","Drug C acts on the postsynaptic membrane. Calcium ions still enter and the vesicles still fuse."],
  ["Drug C opens the channels, so more sodium ions enter.","The question says that Drug C does not open the sodium ion channels. Use the information you are given."]]}
};

/* ---------- times (units; one step runs for SPAN units) ---------- */
const tOpen=.28,tVes=.56,tRel=.72,tBind=.94,tOff=1.4;             /* channels open, vesicles move, release, binding, first unbinding */
/* which parts work in each step */
const caOpen=(d,side)=>!(d==="ca"&&side===0),vesOK=(d,v)=>!(d==="ca"&&v===0),recOK=(d,r)=>!(d==="rec"&&r===0);
const bound=(d,i)=>vesOK(d,i>>1)&&recOK(d,i>>1);                  /* slices 0 and 1 are for the left receptor, 2 and 3 for the right */
const offAt=(d,i)=>d==="ache"?(i<2?99:tOff+.5*(i-2)+.5):tOff+.22*i;
/* how open receptor r is */
function rOpen(d,r,t){if(!vesOK(d,r)||!recOK(d,r))return 0;const a=cl((t-tBind)/.08);return Math.min(a,1-cl((t-offAt(d,r*2))/.1));}

/* ---------- membrane potential ---------- */
const REST=-70,THR=-55,AMP=8.8;
const step=(t,a)=>ez(cl((t-a)/.2));
function base(d,t){let v=REST;for(let r=0;r<2;r++)if(vesOK(d,r)&&recOK(d,r)){const off=offAt(d,r*2);v+=AMP*step(t,1)*(t<off?1:Math.exp(-(t-off)/.35));}return v;}
let FIRE=null;for(let t=0;t<SPAN;t+=.002)if(base(null,t)>=THR){FIRE=t;break;}
const SPK=[[0,THR],[.05,40],[.13,-76],[.45,REST]],GAP=.52;
const fires=d=>d==="ache"?[FIRE,FIRE+GAP,FIRE+2*GAP]:d?[]:[FIRE];
function mv(d,t){
 const f=fires(d).filter(x=>x<=t).pop();
 if(f==null)return base(d,t);
 const u=t-f,pts=d==="ache"&&f<FIRE+2*GAP-.01?[SPK[0],SPK[1],SPK[2],[GAP,THR]]:SPK;
 for(let i=1;i<pts.length;i++)if(u<=pts[i][0]){const a=pts[i-1],b=pts[i];return lerp(a[1],b[1],(u-a[0])/(b[0]-a[0]));}
 return REST;
}

/* ---------- geometry (viewBox 0 0 620 630) ---------- */
const VBFULL="0 0 620 630",VBPIN="0 0 620 338";
const KX=230,KW=140,PY=178,FY=244,RX=[150,310],HW=42,NOTCH=22,CY=132;    /* knob centre and half width, presynaptic and postsynaptic faces, receptor centres, height of the calcium ion channels */
const KNOB=`M${KX-15} 0V34C${KX-15} 62 ${KX-KW} 52 ${KX-KW} 100V${PY-22}Q${KX-KW} ${PY} ${KX-KW+22} ${PY}H${KX+KW-22}Q${KX+KW} ${PY} ${KX+KW} ${PY-22}V100C${KX+KW} 52 ${KX+15} 62 ${KX+15} 34V0`;
const POST=`M640 270H602C592 270 590 ${FY} 574 ${FY}H42Q18 ${FY} 18 268V312Q18 334 42 334H574C590 334 592 312 602 312H640`;
const EX=230,EY=222,ER=19;                                             /* acetylcholinesterase; its mouth opens upwards */
const VX=[150,310],VY=106,VEND=PY-24;
const GX=112,GW=496,GT=384,VT=-45,VB=-80,SC=5.6,gy=v=>GT+(VT-v)*SC,gx=t=>GX+GW*t/SPAN;

/* ---------- drawing ---------- */
const op=o=>o<1?` opacity="${n1(o*100)/100}"`:"";
const ion=(cls,x,y,f,s,o)=>`<path class="${cls}" d="M${n1(x)} ${n1(y-6)}L${n1(x+6)} ${n1(y)}L${n1(x)} ${n1(y+6)}L${n1(x-6)} ${n1(y)}Z" fill="${f}" stroke="${s}" stroke-width="1"${op(o)}/>`;
const slice=(cls,x,y,f,s,o)=>`<path class="${cls}" d="M${n1(x)} ${n1(y+10)}L${n1(x-9.5)} ${n1(y-6.5)}A19 19 0 0 1 ${n1(x+9.5)} ${n1(y-6.5)}Z" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"${op(o)}/>`;
function receptor(x,g){const top=FY-20,bot=FY+20;return `<rect x="${x-HW}" y="${top+20}" width="${2*HW}" height="20" fill="#fff"/>`+[-1,1].map(s=>{const p=x+s*NOTCH;return `<path d="M${n1(x+s*(1+g))} ${bot}V${top}L${p-s*11} ${top}L${p} ${top+19}L${p+s*11} ${top}L${x+s*HW} ${top}V${bot}Z" fill="#cfe9e4" stroke="#26786e" stroke-width="2.2" stroke-linejoin="round"/>`;}).join("");}
/* a calcium ion channel in the side of the knob: two orange blocks with a gap that opens */
function channel(x,g){return `<rect x="${x-9}" y="${CY-24}" width="18" height="48" fill="#fff"/>`+[-1,1].map(s=>`<rect x="${x-10}" y="${n1(s<0?CY-25-g/2:CY+3+g/2)}" width="20" height="22" rx="3" fill="#f6c79a" stroke="#b5601a" stroke-width="2.2"/>`).join("");}
const enzyme=`<path d="M${EX} ${EY}L${n1(EX-ER*.5)} ${n1(EY-ER*.866)}A${ER} ${ER} 0 1 0 ${n1(EX+ER*.5)} ${n1(EY-ER*.866)}Z" fill="#d9dde6" stroke="#4a5568" stroke-width="2.2" stroke-linejoin="round"/>`;
/* the slice i: in its vesicle, across the cleft, in a receptor pocket, then to the enzyme (its mouth holds one slice at a time) */
const vesY=t=>lerp(VY,VEND,ez(cl((t-tVes)/.14)));
function achAt(d,i,t){
 const v=i>>1,s=i&1?1:-1;
 if(!vesOK(d,v))return [VX[v]+s*10.5,VY,1];
 if(t<tRel)return [VX[v]+s*10.5,vesY(t),1];
 const px=RX[v]+s*NOTCH,py=FY-13,free=!recOK(d,v);
 const hx=px,hy=free?PY+14:py,q=ez(cl((t-tRel)/(tBind-tRel))),off=offAt(d,i);
 if(t<off)return [lerp(VX[v]+s*10.5,hx,q),lerp(VEND,hy,q),1];
 if(d==="ache")return [px,py,1-cl((t-off)/.12)];
 const w=(t-off)/.3,P=[[hx,hy],[hx,PY+14],[EX,PY+14],[EX,EY-10]];     /* up, across under the knob, down into the enzyme */
 if(w<=.2)return [hx,lerp(hy,PY+14,w/.2),1];
 if(w<=.75)return [lerp(hx,EX,(w-.2)/.55),PY+14,1];
 if(w<=1)return [EX,lerp(PY+14,EY-10,(w-.75)/.25),1];
 return [EX,EY-10,0];
}
function caAt(d,side,j,t){
 const s=side?1:-1,x0=KX+s*(KW+34),x1=KX+s*(KW-34),q=cl((t-tOpen-.05-.07*j)/.16),rest=[x0+s*[0,14,2][j],CY+[-17,1,18][j]];
 if(!caOpen(d,side)||q<=0)return [rest[0],rest[1],1];
 const a=[KX+s*KW,CY];
 return q<.45?[lerp(rest[0],a[0]+s*14,q/.45),lerp(rest[1],CY,q/.45),1]:[lerp(a[0]+s*14,x1,(q-.45)/.55),CY,1-cl((t-.62)/.1)];
}
function naAt(d,r,j,t){ /* sodium ions keep coming while the channel is open: a new three every .34 */
 const o=rOpen(d,r,t);if(t<tBind+.04)return null;
 const u=(t-tBind-.04-.08*j)%.34,born=t-Math.max(u,0);if(u<0||rOpen(d,r,born)<.5&&born>tBind+.13||t-tBind-.04-.08*j<0)return null;
 if(rOpen(d,r,born+.2)<.5)return null;
 const q=cl(u/.24),x=RX[r],end=x+[-26,0,26][j];
 return [q<.7?x:lerp(x,end,(q-.7)/.3),lerp(FY-28,FY+36,q),u<.03?u/.03:1-cl((u-.27)/.07)];
}
function frame(k,p){
 const d=STEPS[k].drug,t=p*SPAN,gl=t<=0||t>=.6?0:t<.05?t/.05:t>.42?(.6-t)/.18:1,h=cl(t/.25);
 const open=side=>caOpen(d,side)?10*Math.min(cl((t-tOpen)/.05),1-cl((t-.62)/.08)):0;
 let pre=`<path d="${KNOB}" fill="#ebe3f4" stroke="#79568a" stroke-width="3.2" stroke-linejoin="round"/>`,g="",post=receptor(RX[0],9*rOpen(d,0,t))+receptor(RX[1],9*rOpen(d,1,t));
 if(gl>0)pre+=`<path d="${KNOB}" fill="none" stroke="${C.glow}" stroke-width="6.5" stroke-linejoin="round" style="clip-path:inset(-4px -4px ${n1(100-100*h)}% -4px)"${op(gl)}/>`;
 pre+=channel(KX-KW,open(0))+channel(KX+KW,open(1));
 for(let v=0;v<2;v++){const moved=vesOK(d,v),y=moved?vesY(t):VY,o=moved?1-cl((t-tRel)/.1):1;if(o>0)pre+=`<circle class="ves" cx="${VX[v]}" cy="${n1(y)}" r="24" fill="#fff" stroke="#79568a" stroke-width="2.4"${op(o)}/>`;}
 for(let s=0;s<2;s++)for(let j=0;j<3;j++){const q=caAt(d,s,j,t);if(q[2]>0)g+=ion("ca",q[0],q[1],C.ca,C.caS,q[2]);}
 const ez1=enzyme;
 for(let i=0;i<4;i++){const q=achAt(d,i,t);if(q[2]>0)g+=slice("ach",q[0],q[1],C.ach,C.achS,q[2]);
  const b=t-offAt(d,i)-.3;                                              /* the two pieces leave the enzyme */
  if(d!=="ache"&&vesOK(d,i>>1)&&b>0&&b<.2)g+=[-1,1].map(s=>`<circle class="piece" cx="${n1(EX+s*(5+60*b))}" cy="${n1(EY-14-70*b)}" r="4.5" fill="${s<0?"#6c7a90":"#c7881b"}" stroke="${s<0?"#3d4756":"#7a4f08"}"${op(1-b/.2)}/>`).join("");}
 for(let r=0;r<2;r++)for(let j=0;j<3;j++){const q=naAt(d,r,j,t);if(q&&q[2]>0)g+=ion("na",q[0],q[1],C.na,C.naS,q[2]);}
 let dr="";
 if(d==="ca")dr=`<circle class="drug" cx="${KX-KW}" cy="${CY}" r="10" fill="${C.drug}" stroke="${C.drugS}" stroke-width="1.6"/>`;
 if(d==="ache")dr=slice("drug",EX,EY-10,C.drug,C.drugS,1);
 if(d==="rec")dr=[-1,1].map(s=>slice("drug",RX[0]+s*NOTCH,FY-13,C.drug,C.drugS,1)).join("");
 let ap=0;for(const f of fires(d)){const u=t-f;if(u>0&&u<.4)ap=Math.max(ap,u<.05?u/.05:u>.25?(.4-u)/.15:1);}
 return {pre,post,g:ez1+g+dr,ap,t};
}
const trace=(d,t)=>{let s="";for(let i=0;i<=700;i++){const x=SPAN*i/700;if(x>t+1e-9)break;s+=(s?"L":"M")+n1(gx(x))+" "+n1(gy(mv(d,x)));}return s;};
const NORMAL=trace(null,SPAN);
const SVGS=`<defs><clipPath id="plot"><rect x="${GX}" y="${GT}" width="${GW}" height="${(VT-VB)*SC}"/></clipPath></defs>`+
 `<path d="${POST}" fill="#dcedf4" stroke="#3a789b" stroke-width="3.2" stroke-linejoin="round"/><path id="apg" d="${POST}" fill="none" stroke="${C.glow}" stroke-width="6.5" stroke-linejoin="round" opacity="0"/><g id="gpost"></g><g id="gpre"></g><g id="gmol"></g>`+
 `<text x="262" y="28" fill="#4d3566">presynaptic neurone</text><text x="40" y="324" fill="#1f5a75">postsynaptic neurone</text>`+
 `<text x="384" y="66" fill="${C.ink}">calcium ion</text><text x="384" y="97" fill="${C.ink}">channel</text><text x="362" y="232" fill="${C.ink}">receptor</text>`+
 `<g id="graph"><path d="M${GX} ${gy(REST)}H${GX+GW}" stroke="#a9b4ba" stroke-width="1.4" stroke-dasharray="3 6"/><path d="M${GX} ${n1(gy(THR))}H${GX+GW}" stroke="#a3221a" stroke-width="2.2" stroke-dasharray="11 6"/><path d="M${GX} ${GT}V${gy(VB)}H${GX+GW}" fill="none" stroke="${C.ink}" stroke-width="2.4"/>`+
 [-50,-60,-70,-80].map(v=>`<path d="M${GX-7} ${n1(gy(v))}H${GX}" stroke="${C.ink}" stroke-width="2"/><text x="${GX-11}" y="${n1(gy(v)+10)}" text-anchor="end" fill="${C.ink}">\u2212${-v}</text>`).join("")+
 `<text id="thl" x="${GX+4}" y="${n1(gy(THR)+27)}" fill="#a3221a">threshold</text><text x="${GX+GW/2}" y="${n1(gy(VB)+32)}" text-anchor="middle" fill="${C.ink}">time</text><text x="8" y="367" fill="${C.ink}">membrane potential (mV)</text>`+
 `<path id="normal" d="${NORMAL}" fill="none" stroke="${C.none}" stroke-width="3" stroke-dasharray="7 6" stroke-linejoin="round" clip-path="url(#plot)"/><path id="trace" fill="none" stroke="${C.trace}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" clip-path="url(#plot)"/><circle id="dot" r="6.5" fill="${C.trace}"/></g>`;
function drawStep(k,p){
 const f=frame(k,p),d=STEPS[k].drug,v=mv(d,f.t),dot=$("#dot");
 $("#gpre").innerHTML=f.pre;$("#gpost").innerHTML=f.post;$("#gmol").innerHTML=f.g;$("#apg").setAttribute("opacity",n1(f.ap*100)/100);
 $("#normal").style.display=d?"":"none";$("#trace").setAttribute("d",trace(d,f.t));
 dot.setAttribute("cx",n1(gx(f.t)));dot.setAttribute("cy",n1(gy(v)));dot.setAttribute("opacity",v>VT||v<VB?0:1);
}
const M=StepModel({steps:STEPS,questions:QS,store:"narajos-alevel-synapse-drugs",lesson:"/alevel/#catchup-a6-synapse",alt:"A cholinergic synapse with a graph of the postsynaptic membrane potential",full:VBFULL,pin:VBPIN,svg:SVGS,draw:drawStep});
window.__drug=Object.assign(M,{SPAN,REST,THR,mv,fires,achAt,naAt,rOpen,caAt,frame});
})();
