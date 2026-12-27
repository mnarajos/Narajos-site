import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');
const start=html.indexOf('GEN.basefreq=function(h){'),end=html.indexOf('\n};',start)+3;
assert(start>=0&&end>start,'Copied DNA base-frequency generator is present');
const As=[10,15,20,22,24,26,28,30,32,35,38,40],Ns=[200,400,1000,2000];let count=0;
for(const A of As)for(const n of Ns)for(const w of [0,1,2,3]){
 const c={GEN:{},pick:xs=>xs.length===12?A:n,ri:()=>w,numQ:(q,a,unit,why)=>({q,a,unit,why})};
 vm.runInNewContext(html.slice(start,end),c);const item=c.GEN.basefreq(w>=2),G=50-A;
 const expected=w===0?G:w===1?A:w===2?n*G/100:(A+10>45?A-5:A+10);
 assert.equal(item.a,expected,`A=${A}, n=${n}, case=${w}`);assert(Number.isInteger(item.a));assert(!/NaN|Infinity/.test(item.q+item.why));count++;
}
console.log(`Copied DNA base-frequency generator passed ${count} combinations.`);
