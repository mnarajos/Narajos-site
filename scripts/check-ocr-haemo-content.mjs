import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const base='public/ocr-biology-a/module3/haemo/';
const review=JSON.parse(readFileSync('data/ocr-biology-a/module3/haemoglobin-review.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module3/haemoglobin-learn-draft.json','utf8'));
const original=review.lessons.find(x=>x.id==='haemo');
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrHaemoCopy),learn=plain(ctx.window.OcrLearn);
for(const [group,expected,count] of [[copy.challenge,original.challenge,7],[copy.additional,review.haemoglobinAdditionalPractice,5]]){const retained=structuredClone(group);for(const [id,task] of Object.entries(retained.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}assert.deepEqual(retained,expected);assert.equal(new Set(Object.values(group.tasks).map(task=>task.teaching)).size,count);}
assert.equal(copy.challenge.ids.length,7);assert.equal(copy.additional.ids.length,5);
delete learn.big;for(const s of learn.sections){if(s.figure){s.sourceFigure={'Haemoglobin carries oxygen':'haemo/0','Oxygen loading and saturation':'haemo/1'}[s.figure];delete s.figure;}}
assert.deepEqual(learn,draft.haemoglobin);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.haemo),original.revise);assert.equal(bank.haemo.length,18);
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-haemo']),original.examTraps);
assert.match(readFileSync(base+'index.html','utf8'),/noindex/);
console.log('Haemoglobin draft retains 18 Revise questions, seven Challenge tasks and five comparison tasks.');
