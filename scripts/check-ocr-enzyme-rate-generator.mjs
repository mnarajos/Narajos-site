import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8'),start=html.indexOf('GEN.arate=function(h){'),end=html.indexOf('\n};',start)+3;assert(start>=0&&end>start);
for(const seconds of [10,20,25,40,50,100,200,250]){const c={GEN:{},pick:()=>seconds,numQ:(q,a,unit,why)=>({q,a,unit,why})};vm.runInNewContext(html.slice(start,end),c);const q=c.GEN.arate(false);assert.equal(q.a,1/seconds);assert.equal(q.unit,'s^-1');assert.match(q.q,/1 ÷ time/);}
console.log('OCR enzyme-rate generator: all eight source-bank values verified.');
