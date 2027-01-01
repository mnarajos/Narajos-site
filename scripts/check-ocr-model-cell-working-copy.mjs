import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
const base='data/ocr-biology-a/module2/';
const source=read(base+'model-cell-aqa-source.json'), review=read(base+'model-cell-review.json');
assert.equal(review.status,'working-copy-not-for-learner-display');
assert.equal(review.sourceCommit,source.sourceCommit);
const original=[...source.revise,...source.photoQuestions];
assert.deepEqual(review.questions.slice(0,original.length).map(q=>q.t),original.map(q=>q.t));
assert.equal(review.questions.length,original.length+1);
assert.match(review.questions[original.length].q,/exchange surface/i);
assert.deepEqual(review.challenge.ids.filter(id=>id!=='sa-plan'),source.challenge.ids);
assert(review.challenge.ids.includes('sa-plan'));
for(const id of review.challenge.ids)assert(review.challenge.tasks[id].teaching?.includes("<li>"),`${id} needs task-specific teaching`);
assert.deepEqual(review.photos,source.photos);
assert.deepEqual(review.sourceExamTraps,source.examTraps);
assert.equal(review.questionEvidence.length,review.questions.length);
assert.equal(review.challengeEvidence.length,review.challenge.ids.length);
for(const [i,side] of [[3,10],[14,5]])assert.equal(review.questions[i].a,Math.round(6/side*100)/100);
// OCR H420/03 June 2025 Q1(b)(ii): ratio and diffusion distance are distinct.
const animal=review.questions[4];
assert.match(animal.opts[animal.a],/ratio is smaller/);
assert.match(animal.opts2[animal.a2],/small relative to its volume.*farther from the surface/);
const flatworm=review.questions[10];
assert.equal(flatworm.a,2);
for(const answer of flatworm.cards){assert.match(answer,/surface area/i);assert.match(answer,/distance|far from the surface/i);assert.doesNotMatch(answer,/ratio.{0,20}so.{0,30}distance/i);}
assert(review.remaining.length);
console.log('Model-cell working copy retains all 18 question positions, seven source Challenge tasks, one practical addition and source photo.');
