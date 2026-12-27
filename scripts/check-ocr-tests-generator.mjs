import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');
const start=html.indexOf('GEN.dil=function(h){'),end=html.indexOf('\n};',start)+3;
assert(start>=0&&end>start,'Copied dilution generator is present');let count=0;
for(const concentration of [1,2,10,20])for(const steps of [1,2,3]){
 const c={GEN:{},pick:()=>concentration,ri:()=>steps,numQ:(q,a,unit,why)=>({q,a,unit,why})};
 vm.runInNewContext(html.slice(start,end),c);const item=c.GEN.dil(false);
 assert.equal(item.a,concentration/10**steps);assert(item.a>0);assert(!/NaN|Infinity/.test(item.q+item.why));count++;
}
console.log(`Copied serial-dilution generator passed ${count} source-bank combinations.`);
