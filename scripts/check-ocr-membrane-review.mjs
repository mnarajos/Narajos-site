import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const path='data/ocr-biology-a/module2/';
const source=JSON.parse(readFileSync(path+'membrane-source.json','utf8'));
const review=JSON.parse(readFileSync(path+'membrane-review.json','utf8'));
assert.equal(review.status,'review-in-progress-not-for-learner-display');
assert.equal(review.sourceCommit,source.sourceCommit);
assert.match(review.scope,/OCR H420/);assert(review.remaining.length);
function unchangedExcept(original,adapted,fields,label){
 const a=structuredClone(original),b=structuredClone(adapted);
 for(const field of fields){delete a[field];delete b[field];}
 assert.deepEqual(b,a,label);
}
unchangedExcept(source.teachingFamily,review.family,['specification','papers','model','tasks','misconception'],'Teaching family lost source fields');
unchangedExcept(source.concept,review.concept,['title','spec','key'],'Concept lost source fields');
const originals=[...source.revise,...source.photoQuestions];assert.equal(review.questions.length,originals.length);
const changed={4:['pairs'],6:['q','setOk'],9:['q','opts','opts2','hint'],10:['pairs','why'],12:['q','fb','why'],13:['q'],14:['q','opts','fb','why'],15:['q'],16:['q']};
for(let i=0;i<originals.length;i++){
 const q=review.questions[i];unchangedExcept(originals[i],q,changed[i+1]||[],`Question ${i+1} lost source fields`);
 if(['mcq','two'].includes(q.t))assert(Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length,`Question ${i+1} answer`);
 if(q.t==='two')assert(Number.isInteger(q.a2)&&q.a2>=0&&q.a2<q.opts2.length,`Question ${i+1} second answer`);
}
assert.deepEqual(review.photoRecords,source.photos);
unchangedExcept(source.challenge,review.challenge,['teaching','tasks'],'Challenge set lost source fields');
assert.deepEqual(Object.keys(review.challenge.tasks),Object.keys(source.challenge.tasks));
const taskChanges={'me-percent':['title'],'me-explain':['prompt','criteria','model'],'me-cholesterol':['prompt','criteria','model'],'me-evaluate':['prompt','criteria','model']};
for(const [id,task] of Object.entries(source.challenge.tasks))unchangedExcept(task,review.challenge.tasks[id],taskChanges[id]||[],`Challenge ${id} lost source fields`);
console.log('Membrane copy: 18 question positions, seven Challenge tasks, source fields and adaptations checked; review is not public.');
