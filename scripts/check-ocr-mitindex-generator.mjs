import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');const start=html.indexOf('GEN.mitidx=function(h){'),end=html.indexOf('\n};',start)+3;assert(start>=0&&end>start);
let count=0;
for(const N of [50,80,100,120,150,200,250,300,400])for(const fraction of [0.1,0.12,0.15,0.2,0.25,0.3])for(const hours of [12,16,20,24])for(const harder of [false,true]){
 const picks=[N,fraction,hours],c={GEN:{},pick:()=>picks.shift(),numQ:(q,a,unit,why,extra)=>({q,a,unit,why,...extra})};vm.runInNewContext(html.slice(start,end),c);const item=c.GEN.mitidx(harder),cells=Math.round(N*fraction),index=Math.round(cells/N*1000)/1000;assert.equal(item.a,harder?Math.round(index*hours*60):index);assert(item.a>=0&&!/NaN|Infinity/.test(item.q+item.why));count++;
}
console.log(`Copied mitotic-index generator passed ${count} input combinations.`);
