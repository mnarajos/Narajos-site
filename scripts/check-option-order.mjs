import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import vm from 'node:vm';
const context = vm.createContext({});
vm.runInContext(readFileSync('public/assets/option-order.js','utf8'), context);
const {natural, order} = context.NarajosOptionOrder;
const sorted = labels => Array.from(natural(labels) || []);
assert.deepEqual(sorted(['×400','×40','×100']),[1,2,0]);
assert.deepEqual(sorted(['Stage 10','Stage 2','Stage 1']),[2,1,0]);
assert.deepEqual(sorted(['third','first','second']),[1,2,0]);
assert.deepEqual(sorted(['10', '-2', '0', '1']), [1,2,3,0]);
assert.deepEqual(sorted(['2 × 10^-3 m','1 mm','0.01 m','500 µm']), [3,1,0,2]);
assert.deepEqual(sorted(['1/2','0.25','1/4','2e-1']), [3,1,2,0]);
assert.deepEqual(sorted(['2 × 10³','5 × 10²','1 × 10<sup>4</sup>']), [1,0,2]);
for(const labels of [['2 g','1 m'],['2 cells divide','1 cell dies'],['1–3','4–6'],['1/0','2'],['Cell A','Enzyme B']]) assert.equal(natural(labels),null);
const labels=['3 mm','1 cm','2 mm'], feedback=['three','ten','two'];
const saved={selected:[1],optionOrder:[1,0,2]};
const before=JSON.stringify(saved), indices=Array.from(order(labels));
assert.deepEqual(indices,[2,0,1]);
assert.equal(labels[indices.find(i=>saved.selected.includes(i))],'1 cm');
assert.equal(feedback[indices.find(i=>saved.selected.includes(i))],'ten');
assert.equal(JSON.stringify(saved),before);
assert.deepEqual(Array.from(order(['yes','no'],()=>[1,0])),[1,0]);
console.log('Option order: signed values, units, equivalent fractions, scientific notation, fallback and original-index identity passed.');

const stable=context.NarajosOptionOrder.stable;
const positions=new Set();
for(let i=0;i<100;i++) {
 const labels=['correct claim','alternative claim','another claim','fourth claim'];
 const a=Array.from(stable(labels,'prompt '+i));
 assert.deepEqual(a,Array.from(stable(labels,'prompt '+i)));
 positions.add(a.indexOf(0));
}
assert.equal(positions.size,4,'The authored first answer must not always display first');

assert.deepEqual(sorted(['3','1','2','All of the above']),[1,2,0,3]);
assert.deepEqual(Array.from(order(['yes','All of the above','no'],()=>[1,2,0])),[2,0,1]);

assert.deepEqual(sorted(['10 000','2 000','500']),[2,1,0]);
assert.deepEqual(sorted(['10^3','2 × 10^2','500']),[1,2,0]);

assert.deepEqual(sorted(['Anaphase','Interphase','Metaphase','Prophase']),[1,3,2,0]);

// Shared consumers also run on standalone direct-entry pages, outside the course hub.
for(const file of readdirSync('public',{recursive:true}).filter(f=>f.endsWith('.html'))) {
 const html=readFileSync('public/'+file,'utf8');
 if (/src=["'][^"']*(?:learning-pilot|required-practicals|exam-skills|human-biology\/teaching)\.js/.test(html))
  assert(html.includes('/assets/option-order.js'),file+': missing shared option dependency');
}

assert.deepEqual(sorted(['⟦1|2⟧','0.25','⟦3|4⟧']),[1,0,2]);
assert.deepEqual(sorted(['<span class="frac" role="math" aria-label="1 over 4"><span aria-hidden="true">1</span><span aria-hidden="true">4</span></span>','0.1','0.5']),[1,0,2]);
assert.equal(natural(['<span class="frac"><span>1 + 2</span><span>4</span></span>','0.1']),null);

const sharedPromptPositions=new Set();
for(let i=0;i<100;i++) {
 const labels=['claim '+i,'alternative '+i,'another claim '+i,'fourth claim '+i];
 const indices=Array.from(stable(labels,'Which statement is supported?'));
 assert.deepEqual(indices,Array.from(stable(labels,'Which statement is supported?')));
 sharedPromptPositions.add(indices.indexOf(0));
}
assert.equal(sharedPromptPositions.size,4,'Different questions sharing a generic prompt must not put the authored-first answer in one predictable position');

// Labelled sets stay in label order, and a catch-all option reads last.
assert.deepEqual(sorted(['Enzyme B','None of them','Enzyme A','Enzyme C']),[2,0,3,1]);
assert.deepEqual(sorted(['B','A']),[1,0]);
assert.equal(Array.from(stable(['claim','Neither claim','another claim'],'q')).at(-1),1);
console.log('Option order: labelled sets, catch-all options and page dependencies passed.');
