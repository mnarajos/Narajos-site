import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/tests-source.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module2/tests-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');
assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.slice(0,source.revise.length).map(q=>q.t),source.revise.map(q=>q.t));
const photoQuestions=structuredClone(draft.questions.slice(source.revise.length,source.revise.length+source.photoQuestions.length));photoQuestions[0].q=source.photoQuestions[0].q;photoQuestions[0].fb=source.photoQuestions[0].fb;photoQuestions[0].why=source.photoQuestions[0].why;assert.deepEqual(photoQuestions,source.photoQuestions);
assert(draft.questions.some(q=>/strip.*glucose/i.test(q.q)));
assert(draft.questions.some(q=>/biosensor/i.test(q.q)));
assert.match(draft.questions[source.revise.length].q,/instrument-based numerical estimate/);
for (const q of [draft.questions[6], draft.questions[7]]) {
  assert.match(q.q, /glucose is the only reducing sugar/i);
  assert.match(q.q, /treated like the glucose standards/i);
}
assert.match(draft.questions[source.revise.length].q, /no other reducing sugar/i);
assert.match(draft.questions[source.revise.length].q, /treated in the same way/i);
assert.deepEqual(draft.photos,source.photos);
const comparable=structuredClone(draft.challenge);
comparable.teaching=source.challenge.teaching;
for(const field of ['prompt','correct','model','retry'])comparable.tasks['te-sucrose'][field]=source.challenge.tasks['te-sucrose'][field];
for(const field of ['intro','correct'])comparable.tasks['te-read'][field]=source.challenge.tasks['te-read'][field];
assert.deepEqual(comparable,source.challenge);
assert.match(draft.challenge.tasks['te-sucrose'].correct,/does not identify sucrose specifically/);
assert.equal(draft.challenge.tasks['te-sucrose'].retry,'Benedict’s detects reducing sugars directly.');
assert.match(draft.challenge.tasks['te-read'].intro,/simulated example/);
assert.match(draft.challenge.tasks['te-read'].intro,/glucose was its only reducing sugar/i);
assert.doesNotMatch(JSON.stringify(draft.challenge),/required practical/i);
assert.equal(draft.questionEvidence.length,draft.questions.length);

assert.ok(draft.remaining.length);
const context={window:{}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/tests/lesson.js','utf8'),context);
const rendered=JSON.parse(JSON.stringify(context.window.OcrTestsCopy));
for(const key of ['concept','takeHome','challenge'])assert.deepEqual(rendered[key],draft[key]);
const html=readFileSync('public/ocr-biology-a/module2/tests/index.html','utf8');
assert(html.includes('noindex, nofollow')&&html.includes('Revise · In development'));
console.log('Biochemical-tests working copy retains all 18 source questions, one photo question and seven Challenge tasks; scientific review is in progress.');
