import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// These checks concern the copied simulation, not real experimental data.
const html = readFileSync('public/ocr-biology-a/module2/membranes/practical/index.html', 'utf8');
const patterns = [
  /const ETH=\{[^\n]+/,
  /const tempE=T=>[^\n]+/,
  /const tf=t=>[^\n]+/,
  /function leak\(s,x\)\{[^\n]+/,
  /function trueE\(s,x,k\)\{[^\n]+/,
  /const calA=E=>[^\n]+/,
];
const source = patterns.map(pattern => {
  const match = html.match(pattern);
  assert(match, `Missing beetroot model expression: ${pattern}`);
  return match[0];
}).join('\n');
const context = vm.createContext({});
vm.runInContext(`${source}\nthis.model={trueE,calA};`, context);
const {trueE, calA} = context.model;
assert(Math.abs(calA(20) - 0.318) < 1e-12);
assert(Math.abs(calA(100) - 1.47) < 1e-12);
let previous = -1;
for (let extract = 0; extract <= 100; extract++) {
  assert(calA(extract) > previous);
  previous = calA(extract);
}
for (const [iv, values] of [['temp',[20,30,40,50,60,70]], ['eth',[0,20,40,60,80,100]], ['det',[0,20,40,60,80,100]]]) {
  const setup = {iv, warm:'yes', discs:'2', time:'5', rinse:'yes'};
  let last = -1;
  for (const value of values) {
    const result = trueE(setup, value, 1);
    assert(result >= 0 && result <= 100 && result >= last, `${iv} model outside bounds or order`);
    assert(trueE({...setup, time:'10'}, value, 1) >= result, `${iv} modelled longer exposure reduced extract`);
    last = result;
  }
}
const ethanol = {iv:'eth',warm:'yes',discs:'2',time:'5',rinse:'yes'};
assert(Math.abs(calA(trueE(ethanol,20,1)) - 0.37) < 0.01);
assert(Math.abs(calA(trueE(ethanol,100,1)) - 1.31) < 0.01);
console.log('OCR beetroot model: calibration, bounds, three treatment curves and exposure assumptions are internally consistent.');
