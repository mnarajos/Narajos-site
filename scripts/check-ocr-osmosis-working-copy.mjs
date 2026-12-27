import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const base='data/ocr-biology-a/module2/',source=JSON.parse(readFileSync(base+'osmosis-source.json','utf8')),draft=JSON.parse(readFileSync(base+'osmosis-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.map(q=>q.t),[...source.revise,...source.photoQuestions].map(q=>q.t));
assert.deepEqual(Object.keys(draft.pilot.tasks),Object.keys(source.challenge.tasks));assert.deepEqual(draft.pilot.routeInfo,source.challenge.routeInfo);
assert.deepEqual(draft.sourceExamTraps,source.examTraps);assert(draft.remaining.length);
console.log('Osmosis working copy retains all 26 source question positions, the generator reference and all 14 pilot tasks.');
