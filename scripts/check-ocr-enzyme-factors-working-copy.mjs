import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const get=p=>JSON.parse(readFileSync(p,'utf8'));for(const [id,extra] of [['enzfactors',1],['enzfactors2',7]]){const a=get(`data/ocr-biology-a/module2/${id}-source.json`),b=get(`data/ocr-biology-a/module2/${id}-review.json`);assert.equal(b.status,'working-copy-not-for-learner-display');assert.equal(b.questions.length,a.revise.length+a.photoQuestions.length+extra);assert.equal(b.questions.length,b.questionEvidence.length);assert.equal(b.concept.id,a.concept.id);for(let i=0;i<a.revise.length;i++)assert.equal(b.questions[i].t,a.revise[i].t,`${id} question ${i+1} type`);assert.doesNotMatch(JSON.stringify(b),/required practical 1/i);}assert.deepEqual(readFileSync('public/alevel/catchup-enzyme-denaturation.js'),readFileSync('data/ocr-biology-a/module2/source-code/enzyme-factors-figures/alevel/catchup-enzyme-denaturation.js'));
const iodineFeedback=get('data/ocr-biology-a/module2/enzfactors-review.json').questions[5].why;
assert.match(iodineFeedback,/iodine no longer turns blue-black/i);
assert.doesNotMatch(iodineFeedback,/complete hydrolysis/i);
const iodineQuestion=get('data/ocr-biology-a/module2/enzfactors2-review.json').questions[5];
assert.match(iodineQuestion.q,/iodine stops turning blue-black/i);
assert.doesNotMatch(iodineQuestion.q,/starch has gone/i);

console.log('Both original enzyme-factor lessons retain every question position; OCR Q10 practice was added and scientific review remains open.');
