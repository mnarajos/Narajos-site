import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import vm from'node:vm';const bare=v=>{if(Array.isArray(v))return v.map(bare);if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=bare(x);if(o.tasks)for(const t of Object.values(o.tasks)){delete t.teaching;delete t.hints;}return o;}return v;};
const b='data/ocr-biology-a/module3/',base='public/ocr-biology-a/module3/leafgas/';
const source=JSON.parse(readFileSync(b+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='leafgas');
const draft=JSON.parse(readFileSync(b+'leafgas-learn-draft.json','utf8')),named=JSON.parse(readFileSync(b+'named-plant-adaptations-draft.json','utf8'));
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js','revise/photos.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrLeafgasCopy),learn=plain(ctx.window.OcrLearn);
assert.deepEqual(copy.concept,{...source.concept,spec:'OCR H420 3.1.3(c,e)',needs:[]});const retainedChallenge=structuredClone(copy.challenge);for(const [id,task] of Object.entries(retainedChallenge.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}assert.deepEqual(bare(retainedChallenge),bare(source.challenge));assert.equal(new Set(Object.values(copy.challenge.tasks).map(task=>task.teaching)).size,7);assert.equal(copy.challenge.ids.length,7);
const expected=structuredClone(draft);for(const k of ['status','sourceReview','namedSource','specification','reviewNotes'])delete expected[k];
for(const s of learn.sections){if(s.figure){s.sourceFigure={'Gas exchange in a leaf':'leafgas/0','A sunken stoma':'leafgas/1'}[s.figure];delete s.figure;}if(s.photo){s.sourcePhoto={'/assets/own-photos/stomata-guard-cells-light-microscope.webp':'stomata-guard-cells','/assets/own-photos/potted-cactus-with-spines.webp':'cactus','/assets/own-photos/bank/own-161.webp':'water-lily'}[s.photo.src];assert(s.sourcePhoto);delete s.photo;}}
assert.deepEqual(learn,expected);assert.deepEqual(plain(ctx.window.ALEVEL_PHOTO_QUESTIONS.photos),source.photos);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.leafgas),[...source.revise,...source.photoQuestions,...named.questions]);assert.equal(bank.leafgas.length,21);
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-leafgas']),source.examTraps);assert.match(readFileSync(base+'index.html','utf8'),/noindex/);
console.log('Leaf-gas draft retains the copied lesson, photograph question and seven challenges, with named OCR examples.');
