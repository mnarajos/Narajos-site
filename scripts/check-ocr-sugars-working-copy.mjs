import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/sugars-source.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module2/sugars-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');
assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.slice(0,source.revise.length).map(q=>q.t),source.revise.map(q=>q.t));
const comparable=structuredClone(draft.challenge);
for(const task of Object.values(comparable.tasks))delete task.teaching;
for(const id of draft.challenge.ids)assert(draft.challenge.tasks[id].teaching?.includes("<li>"),`${id} needs task-specific teaching`);
comparable.teaching=source.challenge.teaching;
for(const [id,fields] of Object.entries({
  'su-lactose':['hints','correct'],
  'su-isomer':['hints','correct','retry'],
  'su-bond':['intro','prompt'],
  'su-lactase':['hints','model','criteria'],
  'su-evaluate':['intro','criteria','model']
}))for(const field of fields)comparable.tasks[id][field]=source.challenge.tasks[id][field];
assert.deepEqual(comparable,source.challenge);
assert.match(draft.challenge.tasks['su-evaluate'].intro,/Before treatment.*4\.8 g/);
assert.doesNotMatch(draft.challenge.tasks['su-evaluate'].model,/most people.*fine|milk is not lactose-free/i);
assert.match(draft.challenge.tasks['su-isomer'].correct,/this orientation/);
assert.equal(draft.questionEvidence.length,draft.questions.length);
assert.equal(draft.challengeEvidence.length,draft.challenge.ids.length);
assert.ok(draft.remaining.length);
const context={window:{}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/sugars/lesson.js','utf8'),context);
const rendered=JSON.parse(JSON.stringify(context.window.OcrSugarsCopy));
for(const key of ['concept','takeHome','challenge'])assert.deepEqual(rendered[key],draft[key]);
const html=readFileSync('public/ocr-biology-a/module2/sugars/index.html','utf8');
assert(html.includes('noindex, nofollow')&&html.includes('Revise'));
console.log('Sugars working copy retains all 13 source questions and seven Challenge tasks; scientific review is in progress.');
