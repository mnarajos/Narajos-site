import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const base='public/ocr-biology-a/module3/bohr/';
const review=JSON.parse(readFileSync('data/ocr-biology-a/module3/haemoglobin-review.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module3/haemoglobin-learn-draft.json','utf8'));
const original=review.lessons.find(x=>x.id==='bohr');
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrBohrCopy),learn=plain(ctx.window.OcrLearn);
const retainedChallenge=structuredClone(copy.challenge);for(const [id,task] of Object.entries(retainedChallenge.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}assert.deepEqual(retainedChallenge,original.challenge);assert.equal(new Set(Object.values(copy.challenge.tasks).map(task=>task.teaching)).size,7);assert.equal(copy.challenge.ids.length,7);
delete learn.big;for(const s of learn.sections){if(s.figure){s.sourceFigure={'Oxyhaemoglobin dissociation':'bohr/0','Fetal and adult haemoglobin curves':'bohr/1'}[s.figure];delete s.figure;}}
assert.deepEqual(learn,draft.bohr);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.bohr),original.revise);assert.equal(bank.bohr.length,24);
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-bohr']),original.examTraps);
const index=readFileSync(base+'index.html','utf8');assert.match(index,/noindex/);assert.match(index,/challenge-affinity/);
console.log('Bohr draft retains 24 Revise questions and seven Challenge tasks and links the copied comparison practice.');
