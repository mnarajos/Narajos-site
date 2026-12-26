import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Exercise the original AQA generator itself with every value combination used
// in the copied OCR questions. The OCR renderer still needs a browser test.
const html=readFileSync('public/alevel/index.html','utf8');
const start=html.indexOf('GEN.amag=function(h){');
const end=html.indexOf('\n};',start);
assert(start>=0 && end>start,'Missing original magnification generator');
const source=html.slice(start,end+3);
let chosen=[],which=0;
const context={GEN:{},pick: options=>{const value=chosen.shift();assert(options.includes(value));return value;},ri:(lo,hi)=>{assert(which>=lo&&which<=hi);return which;},numQ:(q,a,unit,why)=>({q,a,unit,why})};
vm.runInNewContext(source,context);
let count=0;
for(const M of [1000,2000,5000,10000,20000]) for(const real of [0.5,1,2,5]) {
 for(which=0;which<4;which++) {
  for(const bar of which===3?[10,20,25,40]:[10]) for(const um of which===3?[1,2,5]:[1]) {
   chosen=[M,real,...(which===3?[bar,um]:[])];
   const out=context.GEN.amag(which>=2),image=real*M/1000;
   const expected=[image*1000/real,image*1000/M,image*1e6/M,bar*1000/um][which];
   assert.equal(out.a,expected,`Incorrect magnification case ${which}`);
   assert.equal(chosen.length,0);
   count++;
  }
 }
}
console.log(`Original magnification generator: ${count} cases produce the expected answer.`);
