import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Test the simulated casein/trypsin model, not a universal enzyme optimum.
const html = readFileSync('public/ocr-biology-a/module2/enzymes/practical/index.html', 'utf8');
const patterns = [
  /const BATHS=[^\n]+/,
  /const N40=[^\n]+/,
  /const actT=[^\n]+/,
  /const kOf=[^\n]+/,
  /function tubeStep\(tb,T,dt\)\{[\s\S]*?\n tb\.t\+=dt;[^\n]+/,
];
const source = patterns.map(pattern => {
  const match = html.match(pattern);
  assert(match, `Missing enzyme model expression: ${pattern}`);
  return match[0];
}).join('\n');
const context = vm.createContext({});
vm.runInContext(`${source}\nthis.model={tubeStep,kOf};`, context);
const {tubeStep, kOf} = context.model;
assert(Math.abs(kOf(40) - 0.0096) < 1e-12);
const ends = new Map();
for (const temperature of [20, 30, 40, 50, 60]) {
  for (const kind of ['run', 'ctl']) {
    const tube = {Tt:temperature, S:1, E:1, mult:1, t:0, kind, done:false, h:[]};
    let end = null;
    for (let i = 0; i < 2400; i++) {
      const beforeS = tube.S, beforeE = tube.E;
      tubeStep(tube, temperature, 0.25);
      assert(tube.S >= 0 && tube.S <= beforeS);
      assert(tube.E >= 0 && tube.E <= beforeE);
      if (kind === 'ctl') assert(tube.S === 1 && tube.E === 1);
      if (end === null && tube.S <= 0.35) end = tube.t;
    }
    if (kind === 'run') { assert(end !== null, `No endpoint at ${temperature} °C`); ends.set(temperature, end); }
  }
}
assert(ends.get(40) < ends.get(20));
assert(ends.get(40) < ends.get(60));
console.log('OCR enzyme model: substrate, active enzyme, control and simulated endpoints are internally consistent.');
