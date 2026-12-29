import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const path='data/ocr-biology-a/cells/';
const source=JSON.parse(readFileSync(path+'eukaryotic-source.json','utf8'));
const review=JSON.parse(readFileSync(path+'eukaryotic-revise-review.json','utf8'));
assert.equal(review.status,'review-in-progress-not-for-learner-display');
assert.equal(review.sourceCommit,source.sourceCommit);
const sourceQuestions=[...source.revise,...source.photoQuestions];
assert.equal(review.items.length,sourceQuestions.length);
const allowed={4:['q','opts','fb','why','hintPrompt'],14:['q','opts','why'],8:['q','q2','opts','opts2','hint','setOk'],9:['opts','opts2','why'],10:['marks'],11:['pairs','why'],12:['why'],15:['q','marks','hintPrompt'],16:['q','fb','why']};
let pending=0;
for(const [i,item] of review.items.entries()){
 assert.equal(item.sourceIndex,i+1,'Source position');
 assert(item.evidence.includes('OCR H420'), 'Missing OCR scope evidence for '+(i+1));
 assert(item.adaptation,'Missing adaptation record for '+(i+1));
 assert(['science-and-scope-reviewed','needs-confirmation'].includes(item.status));
 if(item.status==='needs-confirmation'){pending++;assert(item.remaining,'Missing confirmation note');}
 const expected=structuredClone(sourceQuestions[i]), actual=structuredClone(item.question);
 for(const field of allowed[i+1]||[]){delete expected[field];delete actual[field];}
 assert.deepEqual(actual,expected,'Unrecorded source change at '+(i+1));
 const q=item.question;
 if(['mcq','two'].includes(q.t)) assert(Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length,'Answer index at '+(i+1));
 if(q.t==='two') assert(Number.isInteger(q.a2)&&q.a2>=0&&q.a2<q.opts2.length,'Second answer index at '+(i+1));
 if(q.t==='sort') for(const row of q.items) assert(Number.isInteger(row[1])&&row[1]>=0&&row[1]<q.cats.length,'Sort answer at '+(i+1));
 if(q.t==='pairs') assert(q.pairs.every(pair=>pair.length===2&&pair[0]&&pair[1]),'Pair at '+(i+1));
 if(q.t==='short') assert(q.marks?.length,'Written review points at '+(i+1));
}
console.log('OCR eukaryotic Revise: '+review.items.length+' source positions, adaptations and answer structures checked; '+pending+' confirmations remain.');
