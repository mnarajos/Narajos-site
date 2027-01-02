import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
const b='data/ocr-biology-a/module3/',r=JSON.parse(readFileSync(b+'phloem-learn-draft.json','utf8'));
const source=JSON.parse(readFileSync(b+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='phloem');
const loading=JSON.parse(readFileSync(b+'phloem-loading-draft.json','utf8'));
assert.equal(r.status,'draft-not-for-learner-display');assert.equal(r.sections.length,7);assert.deepEqual(r.takeHome,source.takeHome);
for(let i=0;i<3;i++)assert.equal(r.sections[i+1].text[0],loading.learnDraft[i].text[0]);
for(const s of r.sections){assert.equal(s.question.options.length,4);assert.equal(s.question.options.filter(o=>o.right).length,1);assert(s.question.options.every(o=>o.right||o.why));}
assert.deepEqual(r.sections.filter(s=>s.sourceFigure).map(s=>s.sourceFigure),['loading','cotransport','tracer']);
console.log('Seven unpublished phloem Learn cards preserve the reviewed teaching and OCR loading detail.');
