import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base='data/ocr-biology-a/module3/';
const source=JSON.parse(readFileSync(base+'carbon-dioxide-transport-draft.json','utf8'));
const review=JSON.parse(readFileSync(base+'carbon-dioxide-transport-review.json','utf8'));
assert.equal(review.status,'draft-not-for-learner-display');assert.equal(review.source,'carbon-dioxide-transport-draft.json');
assert.equal(review.revise.length,10);assert.equal(review.challenge.ids.length,7);
for(let i=0;i<source.sections.length;i++){
 const a=source.sections[i].question,b=review.revise[i];assert.equal(b.q,a.ask);assert.equal(b.why,a.why);
 assert.deepEqual(b.opts,a.options.map(o=>o.text));assert.equal(b.a,a.options.findIndex(o=>o.right));
}
for(const q of review.revise.filter(q=>q.t==='mcq')){assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[q.a],null);assert(q.fb.every((x,i)=>i===q.a||typeof x==='string'&&x.length));}
for(let i=0;i<review.challenge.ids.length;i++){
 const id=review.challenge.ids[i],task=review.challenge.tasks[id];assert(task&&task.hints.length&&task.model);
 assert.equal(task.next,review.challenge.ids[i+1]??null);
 if(task.kind==='choice'){assert.equal(task.choices.length,4);assert(task.choices.some(([v])=>v===task.answer));}
 else assert.equal(task.kind,'written');
}
console.log('Carbon-dioxide transport draft: 10 Revise questions and seven linked Challenge tasks checked.');
