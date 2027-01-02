import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
const b='data/ocr-biology-a/module3/',r=JSON.parse(readFileSync(b+'leafgas-learn-draft.json','utf8'));
const source=JSON.parse(readFileSync(b+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='leafgas');
const named=JSON.parse(readFileSync(b+'named-plant-adaptations-draft.json','utf8'));
assert.equal(r.status,'draft-not-for-learner-display');assert.equal(r.sections.length,7);
assert.equal(r.sections[0].text[0],source.concept.key[1]);assert.equal(r.sections[1].text[0],source.concept.key[0]);assert.equal(r.sections[3].text[0],named.learnDraft[0].text[0]);assert.equal(r.sections[5].text[0],named.learnDraft[2].text[0]);
for(const s of r.sections){assert.equal(s.question.options.length,4);assert.equal(s.question.options.filter(o=>o.right).length,1);assert(s.question.options.every(o=>o.right||o.why));}
assert.deepEqual(r.sections.filter(s=>s.sourceFigure).map(s=>s.sourceFigure),['leafgas/0','leafgas/1']);
assert.deepEqual(r.sections.filter(s=>s.sourcePhoto).map(s=>s.sourcePhoto),['stomata-guard-cells','cactus','water-lily']);
console.log('Seven unpublished leaf-gas Learn cards preserve source material and named OCR examples.');
