import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const path='data/ocr-biology-a/module2/';
const source=JSON.parse(readFileSync(path+'membrane-source.json','utf8'));
const review=JSON.parse(readFileSync(path+'membrane-review.json','utf8'));
assert.equal(review.status,'science-and-scope-reviewed-not-for-learner-display');
assert.equal(review.sourceCommit,source.sourceCommit);
assert.match(review.scope,/OCR H420/);assert(review.remaining.length);
function unchangedExcept(original,adapted,fields,label){
 const a=structuredClone(original),b=structuredClone(adapted);
 for(const field of fields){delete a[field];delete b[field];}
 assert.deepEqual(b,a,label);
}
unchangedExcept(source.teachingFamily,review.family,['title','principle','stepHeadings','specification','papers','model','checks','tasks','misconception'],'Teaching family lost source fields');
unchangedExcept(source.concept,review.concept,['title','spec','key','gate'],'Concept lost source fields');
assert.equal(review.family.model.length,source.teachingFamily.model.length);assert.equal(review.family.checks.length,source.teachingFamily.checks.length);
for(let i=0;i<source.teachingFamily.checks.length;i++)unchangedExcept(source.teachingFamily.checks[i],review.family.checks[i],(i===6?['options','prompt']:(i===1||i===3)?['options','why']:['options']),`Learn check ${i+1} lost source fields`);
assert.equal(review.family.tasks.length,source.teachingFamily.tasks.length+1);
for(const check of review.family.checks){const options=(check.options||[]).map(o=>Array.isArray(o)?o[0]:o);assert.equal(new Set(options).size,options.length,'Duplicate Learn-check options');}
for(const task of review.family.tasks){if(task.options)assert.equal(new Set(task.options).size,task.options.length,'Duplicate practice options');}
const taskFields=[['options'],['prompt','options'],['prompt','points']];for(let i=0;i<source.teachingFamily.tasks.length;i++)unchangedExcept(source.teachingFamily.tasks[i],review.family.tasks[i],taskFields[i],`Practice task ${i+1} lost source fields`);
const originals=[...source.revise,...source.photoQuestions];assert.equal(review.questions.length,originals.length);assert.equal(review.questionEvidence.length,originals.length);
review.questionEvidence.forEach((item,i)=>{assert.equal(item.sourceIndex,i+1);assert.match(item.evidence,/OCR H420/);});
const changed={1:['opts','fb'],3:['fb'],4:['pairs','why'],8:['text'],6:['q','setOk','opts2'],7:['why'],9:['q','cards','opts','opts2','hint','why'],10:['pairs','why'],12:['q','fb','why'],13:['q','opts','fb'],14:['q','opts','fb','why'],15:['q','fb'],16:['q','why'],17:['marks'],18:['q','why']};
assert.equal(review.questions[0].opts[3],'Contains the cell’s genetic material');
assert.equal(review.questions[0].fb.length,review.questions[0].opts.length);
assert.equal(review.questions[2].fb[2],'A fixed pattern would not describe fluid movement.');
assert.match(review.questions[12].q,/likely effect/);
assert.match(review.questions[12].opts[0],/^Likely higher/);
assert.match(review.questions[13].q,/same dimensions and shape/);
for(let i=0;i<originals.length;i++){
 const q=review.questions[i];unchangedExcept(originals[i],q,changed[i+1]||[],`Question ${i+1} lost source fields`);
 if(['mcq','two'].includes(q.t))assert(Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length,`Question ${i+1} answer`);
 if(q.t==='two')assert(Number.isInteger(q.a2)&&q.a2>=0&&q.a2<q.opts2.length,`Question ${i+1} second answer`);
}
assert.deepEqual(review.photoRecords,source.photos);
unchangedExcept(source.challenge,review.challenge,['teaching','tasks'],'Challenge set lost source fields');
assert.deepEqual(Object.keys(review.challenge.tasks),Object.keys(source.challenge.tasks));
const taskChanges={'me-percent':['title'],'me-explain':['prompt','criteria','model'],'me-cholesterol':['prompt','criteria','model'],'me-evaluate':['prompt','criteria','model']};
for(const [id,task] of Object.entries(source.challenge.tasks))unchangedExcept(task,review.challenge.tasks[id],['teaching',...(taskChanges[id]||[])],`Challenge ${id} lost source fields`);
const context={window:{}};for(const file of ['public/ocr-biology-a/module2/membranes/lesson.js','public/ocr-biology-a/module2/membranes/challenge.js','public/ocr-biology-a/module2/membranes/exam-tips.js'])vm.runInNewContext(readFileSync(file,'utf8'),context,{filename:file});
const copy=JSON.parse(JSON.stringify(context.window.OcrCellCopy)),challenge=JSON.parse(JSON.stringify(context.window.OcrCellChallenge));
assert.deepEqual(copy.family,review.family);assert.deepEqual(copy.catchup.key,review.concept.key);assert.deepEqual(copy.takeHome,review.takeHome);
assert.deepEqual(JSON.parse(JSON.stringify(context.window.OcrExamTraps['module2-membrane'][0])),review.examTrap);assert.match(review.examTrap.from,/OCR H420\/01 June 2024 Q21/);
assert.deepEqual(challenge.tasks,review.challenge.tasks);for(const [id,task] of Object.entries(challenge.tasks))assert(task.teaching?.includes('<li>'),`${id} needs task-specific teaching`);assert.equal(challenge.first,review.challenge.ids[0]);
const page=readFileSync('public/ocr-biology-a/module2/membranes/index.html','utf8');assert(page.includes('noindex, nofollow')&&page.includes('Revise'));
console.log('Membrane copy: 18 question positions, seven Challenge tasks, source fields and adaptations checked; route remains In development.');
