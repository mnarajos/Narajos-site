import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import vm from'node:vm';const bare=v=>{if(Array.isArray(v))return v.map(bare);if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=bare(x);if(o.tasks)for(const t of Object.values(o.tasks)){delete t.teaching;delete t.hints;}return o;}return v;};
const base='public/ocr-biology-a/module3/xylem/',data='data/ocr-biology-a/module3/';
const review=JSON.parse(readFileSync(data+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='xylem');
const draft=JSON.parse(readFileSync(data+'xylem-learn-draft.json','utf8'));
const roots=JSON.parse(readFileSync(data+'root-pathways-draft.json','utf8'));
const practical=JSON.parse(readFileSync(data+'plant-sections-practical-draft.json','utf8'));
const practicalChallenge=JSON.parse(readFileSync(data+'plant-practical-challenge-draft.json','utf8'));
const need=JSON.parse(readFileSync(data+'plant-transport-need-draft.json','utf8'));
assert.equal(practicalChallenge.tasks.length,7);
const ctx={window:{}};for(const f of ['lesson.js','learn.js','exam-tips.js'])vm.runInNewContext(readFileSync(base+f,'utf8'),ctx);
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(ctx.window.OcrXylemCopy),learn=plain(ctx.window.OcrLearn);
assert.equal(copy.challenge.ids.length,7);assert.deepEqual(copy.additional.ids,['challenge-xy-change']);
const tasks=structuredClone({...copy.challenge.tasks,...copy.additional.tasks});for(const id of review.challenge.ids){assert(typeof tasks[id].teaching==='string' && tasks[id].teaching.trim(),`${id}: question-specific reteach`);delete tasks[id].teaching;tasks[id].next=review.challenge.tasks[id].next;}assert.deepEqual(bare({tasks}),bare({tasks:review.challenge.tasks}));assert.equal(new Set(Object.values({...copy.challenge.tasks,...copy.additional.tasks}).map(task=>task.teaching)).size,8);
const expected=structuredClone(draft);delete expected.status;delete expected.sourceReview;delete expected.rootSource;delete expected.specification;delete expected.reviewNotes;
assert.deepEqual(learn.sections.shift(),need.learn);
learn.takeHome.shift();
const added=learn.sections.splice(8);assert.equal(added.length,5);
for(const section of added)delete section.drawing;
assert.deepEqual(added,practical.learnDraft);
assert.equal(copy.practical.ids.length,7);
assert.equal(new Set(Object.values(copy.practical.tasks).map(task=>task.teaching)).size,7);for(let i=0;i<7;i++){const task=copy.practical.tasks[copy.practical.ids[i]],source=practicalChallenge.tasks[i];assert(typeof task.teaching==='string' && task.teaching.trim(),`${copy.practical.ids[i]}: question-specific reteach`);assert.equal(task.prompt,source.prompt);assert.equal(task.model,source.model);for(const point of source.criteria)assert(task.criteria.includes(point));}
learn.takeHome.pop();
for(const s of learn.sections){delete s.photo;if(s.drawing){delete s.drawing;s.sourceFigure='root-pathways';}else if(s.figure){s.sourceFigure={'Water loss changes water potential':'water-potential','Cohesion in the xylem':'cohesion','Air conditions and water-vapour loss':'transpiration-air','A bubble potometer measures uptake':'potometer'}[s.figure];delete s.figure;}}
assert.deepEqual(learn,expected);
let topic,bank;const q={window:{ALevelAddQuestions:(t,x)=>{topic=t;bank=x;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),q);
assert.equal(topic,'a3');assert.deepEqual(plain(bank.xylem.slice(0,24)),[...review.revise,...roots.questions]);assert.equal(bank.xylem.length,30);assert.deepEqual(plain(bank.xylem[29]),need.question);for(let i=0;i<5;i++){const q=bank.xylem[24+i],source=practical.learnDraft[i].question;assert.equal(q.q,source.ask);assert.deepEqual(plain(q.opts),source.options.map(o=>o.text));assert.equal(q.a,source.options.findIndex(o=>o.right));}
assert.deepEqual(plain(ctx.window.OcrExamTraps['module3-xylem']),review.examTraps);
assert.match(readFileSync(base+'index.html','utf8'),/noindex/);
const practice=readFileSync(base+'practice/index.html','utf8'),mark=readFileSync(base+'practice/marking.js','utf8');assert.match(practice,/OCR Biology A/);assert.doesNotMatch(practice,/AQA/);assert.match(mark,/Water moves from the xylem into leaf cells, creating tension/);
console.log('Xylem: copied source, eight preserved tasks, 30 Revise questions, 14 Learn cards, seven practical tasks and copied practice checked.');
