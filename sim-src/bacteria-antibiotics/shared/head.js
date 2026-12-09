{
const NS="http://www.w3.org/2000/svg";
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mr=Math.random,RM=matchMedia("(prefers-reduced-motion: reduce)");
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
function shuffled(n,seed){const r=rng(seed),a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseNum(str){let s=String(str||"").trim().replace(/,/g,".").replace(/[−–]/g,"-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g,c=>({"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"}[c])).replace(/\s+/g,"").replace(/%$/,"").replace(/kpa$/i,"").replace(/g$/,"");
 const m=s.match(/^([+-]?\d*\.?\d+)(?:[x×*X]10\^?([+-]?\d+))?$/);if(m)return parseFloat(m[1])*(m[2]!=null?10**(+m[2]):1);
 const v=Number(s);return s!==""&&isFinite(v)?v:NaN;}
function say(h){const d=document.createElement("div");d.innerHTML=h;$("#announce").textContent=d.textContent;}
const gauss=r=>{let u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r());};
const ease=p=>p*p*(3-2*p),lerp=(a,b,p)=>a+(b-a)*p;
const neg=s=>String(s).replace(/^-/,"−");
const f1=v=>v==null||!isFinite(v)?"—":neg((Math.round(v*10)/10).toFixed(1)),f2=v=>v==null||!isFinite(v)?"—":neg(v.toFixed(2)),f0=v=>v==null||!isFinite(v)?"—":neg(String(Math.round(v)));
const sgn1=v=>v==null||!isFinite(v)?"—":(v>0?"+":"")+f1(v);
let speed="normal";
