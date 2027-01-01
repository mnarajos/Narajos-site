import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import vm from'node:vm';
const base='public/ocr-biology-a/module3/xylem/',data='data/ocr-biology-a/module3/';
const review=JSON.parse(readFileSync(data+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='xylem');
const draft=JSON.parse(readFileSync(data+'xylem-learn-draft.json','utf8'));
const roots=JSON.parse(readFileSync(data+'root-pathways-draft.json','utf8'));
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrXylemCopy),learn=plain(ctx.window.OcrLearn);
assert.equal(copy.challenge.ids.length,7);assert.deepEqual(copy.additional.ids,['challenge-xy-change']);
const tasks={...copy.challenge.tasks,...copy.additional.tasks};for(const id of review.challenge.ids)tasks[id].next=review.challenge.tasks[id].next;assert.deepEqual(tasks,review.challenge.tasks);
const expected=structuredClone(draft);delete expected.status;delete expected.sourceReview;delete expected.rootSource;delete expected.specification;delete expected.reviewNotes;
for(const s of learn.sections){delete s.photo;if(s.drawing){delete s.drawing;s.sourceFigure='root-pathways';}else if(s.figure){s.sourceFigure={'Water loss changes water potential':'water-potential','Cohesion in the xylem':'cohesion','Air conditions and water-vapour loss':'transpiration-air','A bubble potometer measures uptake':'potometer'}[s.figure];delete s.figure;}}
assert.deepEqual(learn,expected);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.xylem),[...review.revise,...roots.questions]);assert.equal(bank.xylem.length,24);
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-xylem']),review.examTraps);
assert.match(readFileSync(base+'index.html','utf8'),/noindex/);
const practice=readFileSync(base+'practice/index.html','utf8'),mark=readFileSync(base+'practice/marking.js','utf8');assert.match(practice,/OCR Biology A/);assert.doesNotMatch(practice,/AQA/);assert.match(mark,/Water moves from the xylem into leaf cells, creating tension/);
console.log('Xylem: copied source, eight preserved tasks, 24 Revise questions, eight Learn cards and practice checked.');
