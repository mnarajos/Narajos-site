import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

for(const slug of ['eukaryotic','prokaryotic']){
 const c={window:{}};
 vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/'+slug+'/challenge.js','utf8'),c);
 const {tasks,first,teaching}=c.window.OcrCellChallenge;
 const seen=new Set();
 for(let id=first;id;id=tasks[id].next){
  assert(tasks[id]&&!seen.has(id),'Missing or repeated Challenge task: '+id);
  seen.add(id);
  const q=tasks[id];
  assert(q.prompt&&q.model&&q.hints?.length,'Missing prompt, model or hint: '+id);
  if(q.kind==='choice') {
   assert.equal(q.choices.filter(choice=>choice[0]===q.answer).length,1,'Choice answer: '+id);
   assert.equal(new Set(q.choices.map(choice=>choice[0])).size,q.choices.length,'Duplicate choice: '+id);
  }
  if(q.kind==='number') assert(Number.isFinite(q.answer),'Numeric answer: '+id);
  if(q.kind==='written') assert(q.criteria,'Missing written-review criteria: '+id);
 }
 assert.equal(seen.size,7);
 assert.equal(seen.size,Object.keys(tasks).length,'An activity is unreachable');
 assert(!/\bAQA\b|\b740[12]\b/i.test(JSON.stringify({tasks,teaching})),'AQA-specific text in '+slug);
 if(slug==='eukaryotic') assert.equal(tasks['eu-mito'].answer,25);
 else {
  assert.equal(tasks['pr-size'].answer,15);
  assert.match(tasks['pr-penicillin'].model,/side effects/i);
  assert.match(tasks['pr-ribo'].model,/selectivity/i);
 }
 console.log(slug+': seven linked Challenge tasks, answer keys and written-review criteria checked.');
}
