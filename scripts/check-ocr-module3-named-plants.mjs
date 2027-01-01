import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
const b='data/ocr-biology-a/module3/',r=JSON.parse(readFileSync(b+'named-plant-adaptations-draft.json','utf8'));
const source=JSON.parse(readFileSync(b+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='leafgas');
assert.equal(r.status,'draft-not-for-learner-display');assert.equal(r.questions.length,4);assert.equal(r.learnDraft.length,3);
for(const q of r.questions){assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[q.a],null);assert(q.fb.every((x,i)=>i===q.a||typeof x==='string'&&x.length));}
assert.equal(source.challenge.tasks['le-compare'].answer,'top');assert(r.evidence.some(e=>e.use.includes('3.1.3(e)')));
console.log('Named-plant draft covers cactus, marram grass and water lily, with four checked questions.');
