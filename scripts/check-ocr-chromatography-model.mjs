import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile('public/ocr-biology-a/module2/chromatography/practical/index.html', 'utf8');
const find = expression => {
  const match = html.match(expression);
  assert(match, `Missing model expression: ${expression}`);
  return match[0];
};
const model = [
  find(/const TOP=100,FMAX=95,TF=18;/),
  find(/const endTime=s=>[^;]+;/),
  find(/const Ff=\(s,t\)=>[^;]+;/),
].join('\n');
const condition = find(/Ff\(cr\.s,cr\.t\)>=TOP&&cr\.t>endTime\(cr\.s\)\+1\.5&&!cr\.offTop/);
for (const lid of [true, false]) {
  const context = vm.createContext({ lid });
  vm.runInContext(`{ ${model}\nthis.atTop=endTime({lid}); }`, context);
  assert.equal(vm.runInContext(`{ ${model}\nFf({lid}, atTop) }`, context), 100);
  for (const [offset, expected] of [[0.5, false], [1.6, true]]) {
    context.cr = { s: { lid }, t: context.atTop + offset, offTop: false };
    assert.equal(vm.runInContext(`{ ${model}\n${condition} }`, context), expected, `lid=${lid}, offset=${offset}`);
  }
}
// All simulated spot centres stay between the baseline and solvent front;
// undissolved pigments remain at the baseline in the model. The displayed
// millimetre distances are rounded before pupils calculate Rf.
const rfModel = [
  find(/const PORDER=\[[^;]+;/),
  find(/const RFT=\{[^;]+;/),
  find(/function runRf\(s,rand\)\{[^\n]+/),
].join('\n');
for (const solvent of ['aqa', 'prop', 'water']) for (const lid of [true, false]) {
  for (const touch of [true, false]) for (const level of ['above', 'below']) {
    for (const random of [0, 0.5, 0.999999]) {
      const context = vm.createContext({ settings: { solv: solvent, lid, touch, level }, random });
      const values = vm.runInContext(`{ ${rfModel}\nrunRf(settings,()=>random) }`, context);
      for (const value of Object.values(values)) {
        assert(value >= 0 && value <= 1, `Invalid simulated Rf ${value}`);
        if (level === 'above') assert(value <= 0.25);
        for (const front of [0.5, 1.2, 9.7, 49.3, 94.9, 99.5, 100]) {
          const distance = Math.round(value * front);
          assert(distance >= 0 && distance <= Math.round(front), 'Rounded spot lies beyond the front');
        }
      }
      if (solvent === 'water') assert.equal(values.car, 0);
      if (solvent === 'aqa') assert.equal(values.red, 0);
    }
  }
}
console.log('Chromatography model: front timing and simulated Rf distances pass across solvent and setup variants.');
