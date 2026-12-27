import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const base='data/ocr-biology-a/module2/',source=JSON.parse(readFileSync(base+'monomers-source.json','utf8')),draft=JSON.parse(readFileSync(base+'monomers-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.map(q=>q.t),[...source.revise,...source.photoQuestions].map(q=>q.t));assert.deepEqual(draft.challenge.ids,source.challenge.ids);
assert.deepEqual(draft.photos,source.photos);assert.deepEqual(draft.sourceExamTraps,source.examTraps);assert.equal(draft.questionEvidence.length,draft.questions.length);assert.equal(draft.challengeEvidence.length,draft.challenge.ids.length);assert(draft.remaining.length);
console.log('Monomers working copy retains all 14 source question positions, seven Challenge tasks and source exam support; review is in progress.');
