import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile('public/ocr-biology-a/module2/mitosis/root-tip/index.html', 'utf8');
function between(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert(a >= 0 && b > a, `Missing root-tip model section ${start}`);
  return html.slice(a, b);
}
const source = [
  between('const miCyc=P=>', 'const SLIDES='),
  between('const GRID=160,GH=GRID/2;', 'const gridOverlap='),
].join('\n');
const result = vm.runInNewContext(`(() => {
${source}
const P = { D: { P: .8, M: .2, A: .1, T: 1.2 }, M: 2.3, T: 12.7 };
let seed = 123456, mitotic = 0, n = 100000;
const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
for (let i = 0; i < n; i++) if (stageOf(P, random)[0] !== 'I') mitotic++;
const cell = (nx, ny) => ({nx, ny, r: 5});
return { observed: mitotic / n, expected: miCyc(P),
  edges: [gridRule(cell(-82, 0),0,0), gridRule(cell(82,0),0,0),
          gridRule(cell(0,-82),0,0), gridRule(cell(0,82),0,0)] };
})()`);
assert(Math.abs(result.observed - result.expected) < .005, 'Sampled mitotic fraction agrees with the model formula');
assert.deepEqual(Array.from(result.edges), [true, false, true, false], 'Grid includes top/left and excludes bottom/right crossing cells');
console.log('OCR root-tip model: stage frequencies and counting-grid edge rules passed.');
