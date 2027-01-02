import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import vm from'node:vm';const bare=v=>{if(Array.isArray(v))return v.map(bare);if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=bare(x);if(o.tasks)for(const t of Object.values(o.tasks)){delete t.teaching;delete t.hints;}return o;}return v;};
const b='data/ocr-biology-a/module3/',base='public/ocr-biology-a/module3/phloem/';
const source=JSON.parse(readFileSync(b+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='phloem');
const draft=JSON.parse(readFileSync(b+'phloem-learn-draft.json','utf8')),loading=JSON.parse(readFileSync(b+'phloem-loading-draft.json','utf8'));
const tissue=JSON.parse(readFileSync(b+'phloem-cell-tissue-draft.json','utf8'));assert.equal(tissue.questions.length,1);
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrPhloemCopy),learn=plain(ctx.window.OcrLearn);
assert.deepEqual(copy.concept,{...source.concept,spec:'OCR H420 3.1.3(f)',needs:[]});
assert.equal(new Set(Object.values(copy.challenge.tasks).map(task=>task.teaching)).size,7);for(const [id,task] of Object.entries(copy.challenge.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}delete copy.challenge.teaching;delete copy.challenge.previousTask;assert.deepEqual(bare(copy.challenge),bare(source.challenge));assert.equal(copy.challenge.ids.length,7);
const expected=structuredClone(draft);for(const k of ['status','sourceReview','loadingSource','specification','reviewNotes'])delete expected[k];
for(const s of learn.sections){if(s.drawing){delete s.drawing;s.sourceFigure='cotransport';}else if(s.figure){s.sourceFigure={'Loading sucrose at a source':'loading','Tracing carbon from a source leaf':'tracer'}[s.figure];delete s.figure;}}
assert.deepEqual(learn,expected);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.phloem),[...source.revise,...loading.questions,...tissue.questions]);assert.equal(bank.phloem.length,25);
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-phloem']),source.examTraps);
const index=readFileSync(base+'index.html','utf8');assert.match(index,/noindex/);assert.match(index,/module3\/xylem\/practice/);
assert.match(readFileSync('public/ocr-biology-a/module3/xylem/practice/marking.js','utf8'),/module3\/phloem\//);
console.log('Phloem: copied source, seven Challenge tasks, 25 Revise questions and seven Learn cards checked.');
