import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Check the copied model's internal consistency; these are not experimental
// measurements or a claim that the simulation signs off a practical skill.
const html = readFileSync('public/ocr-biology-a/module2/osmosis/practical/index.html', 'utf8');
const lines = [
  /const REF=\[[^\n]+/,
  /function psiOf\(c\)\{[^\n]+/,
  /function cOfPsi\(p\)\{[^\n]+/,
  /const GMAX=[^\n]+/,
  /const feq=d=>[^\n]+/,
  /const kt=t=>[^\n]+/,
  /const fracAt=\(cy,c,t\)=>[^\n]+/,
].map(pattern => {
  const match = html.match(pattern);
  assert(match, `Missing water-potential model expression: ${pattern}`);
  return match[0];
});
const context = vm.createContext({});
vm.runInContext(`${lines.join('\n')}\nthis.model={psiOf,cOfPsi,fracAt};`, context);
const {psiOf, cOfPsi, fracAt} = context.model;
assert.equal(psiOf(0), 0);
assert.equal(psiOf(1), -3500);
let previous = 1;
for (let i = 0; i <= 200; i++) {
  const concentration = i / 200;
  const potential = psiOf(concentration);
  assert(potential < previous, `Non-decreasing potential at ${concentration}`);
  assert(Math.abs(cOfPsi(potential) - concentration) < 1e-10, `Interpolation mismatch at ${concentration}`);
  previous = potential;
}
for (const psi of [-350, -620, -850]) {
  const cell = {psi, rf: 1, skin: false};
  const matching = cOfPsi(psi);
  assert(Math.abs(fracAt(cell, matching, 60)) < 1e-12);
  assert.equal(fracAt(cell, 0, 0), 0);
  assert(fracAt(cell, 0, 60) > 0);
  assert(fracAt(cell, 1, 60) < 0);
  assert(fracAt(cell, 0, 60) > fracAt(cell, 0, 20));
  assert(Math.abs(fracAt({...cell, skin: true}, 0, 60) / fracAt(cell, 0, 60) - 0.75) < 1e-12);
}
console.log('OCR osmosis model: interpolation, water-potential direction, time and skin assumptions are internally consistent.');
