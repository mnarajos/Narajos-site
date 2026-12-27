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
console.log('Chromatography model: both lid settings use the same grace period after the front reaches the top.');
