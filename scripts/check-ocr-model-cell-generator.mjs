import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('data/ocr-biology-a/module2/source-code/model-cell-support/alevel/index.html','utf8');
const start=source.indexOf('GEN.savc=function(h){'),end=source.indexOf('\n};',start);
assert(start>=0&&end>start,'Pinned cuboid generator is present');
const choices=[[1,2,3,4,5],[2,3,4,5,6],[1,2,3,4,5,6,8,10]];
let values=[],at=0;
const maths=Object.create(Math);maths.random=()=>0.1;
const c={GEN:{},pick:()=>values[at++],numQ:(q,a,unit,why,options)=>({q,a,unit,why,options}),Math:maths};
vm.runInNewContext(source.slice(start,end+3),c);
let count=0;
for(const a of choices[0])for(const b of choices[1])for(const d of choices[2]){
 values=[a,b,d];at=0;const result=c.GEN.savc(true),expected=Math.round(2*(a*b+b*d+a*d)/(a*b*d)*100)/100;
 assert.equal(result.a,expected,`${a} × ${b} × ${d}`);assert.equal(result.unit,': 1');count++;
 values=[a,b,d];at=0;const area=c.GEN.savc(false);assert.equal(area.a,2*(a*b+b*d+a*d));assert.equal(area.unit,'mm²');
}
console.log(`Copied cuboid generator: ${count} surface-area and ratio cases recalculated.`);
