import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const c={window:{}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/microscopy/challenge.js','utf8'),c);
const {tasks,first}=c.window.OcrCellChallenge;
const seen=new Set();
for(let id=first;id;id=tasks[id].next){
 assert(tasks[id]&&!seen.has(id),'Challenge sequence has a missing or repeated task: '+id);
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
assert.equal(tasks.magnification.answer,15000);
assert.equal(tasks.calibrate.answer,45);
assert.equal(tasks.scale.answer,27);
assert.equal(tasks.resolution.answer,'e');
assert(!/\bAQA\b|\b740[12]\b/i.test(JSON.stringify(tasks)),'AQA-specific text in OCR Challenge');
console.log('OCR microscopy Challenge: seven linked tasks, answer keys, review criteria and OCR labelling checked.');
