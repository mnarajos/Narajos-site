import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/lipids-source.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module2/lipids-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');
assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.slice(0,source.revise.length).map(q=>q.t),source.revise.map(q=>q.t));
const photoQuestions=structuredClone(draft.questions.slice(source.revise.length,source.revise.length+source.photoQuestions.length));photoQuestions[0].hint=source.photoQuestions[0].hint;photoQuestions[0].why=source.photoQuestions[0].why;assert.deepEqual(photoQuestions,source.photoQuestions);
assert.deepEqual(draft.photos,source.photos);
// The worked calculation is clarified in the OCR copy; retain the source snapshot.
const comparableChallenge=structuredClone(draft.challenge);
for(const task of Object.values(comparableChallenge.tasks))delete task.teaching;
for(const id of draft.challenge.ids)assert(draft.challenge.tasks[id].teaching?.includes("<li>"),`${id} needs task-specific teaching`);
assert.match(comparableChallenge.tasks['li-energy'].correct,/Extra mass: 68\.8 − 30 = 38\.8 g/);
comparableChallenge.tasks['li-energy'].correct=source.challenge.tasks['li-energy'].correct;
// The Hint is a nudge in the OCR copy; retain the source snapshot.
comparableChallenge.tasks['li-energy'].hints=source.challenge.tasks['li-energy'].hints;
assert.deepEqual(comparableChallenge,source.challenge);
assert.equal(draft.questionEvidence.length,draft.questions.length);

assert.ok(draft.remaining.length);
const context={window:{}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/lipids/lesson.js','utf8'),context);
const rendered=JSON.parse(JSON.stringify(context.window.OcrLipidsCopy));
for(const key of ['concept','takeHome','challenge'])assert.deepEqual(rendered[key],draft[key]);
const html=readFileSync('public/ocr-biology-a/module2/lipids/index.html','utf8');
assert(html.includes('noindex, nofollow')&&html.includes('Revise'));
console.log('Lipids working copy retains all 18 source questions, one photo question and seven Challenge tasks; scientific review is in progress.');
