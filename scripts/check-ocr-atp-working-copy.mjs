import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/atp-source.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module2/atp-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');
assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.slice(0,source.revise.length).map(q=>q.t),source.revise.map(q=>q.t));
const comparable=structuredClone(draft.challenge);comparable.teaching=source.challenge.teaching;for(const task of Object.values(comparable.tasks))delete task.teaching;for(const [id,fields] of Object.entries({'at-pump':['criteria','model'],'at-phos':['intro','choices','correct','retry','model'],'at-turnover':['intro','prompt','correct','retry','model'],'at-evaluate':['intro','hints','criteria','model']}))for(const field of fields)comparable.tasks[id][field]=source.challenge.tasks[id][field];assert.deepEqual(comparable,source.challenge);
assert.equal(draft.questionEvidence.length,draft.questions.length);

assert.ok(draft.remaining.length);
const context={window:{}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/atp/lesson.js','utf8'),context);
const rendered=JSON.parse(JSON.stringify(context.window.OcrAtpCopy));
for(const key of ['concept','takeHome','challenge'])assert.deepEqual(rendered[key],draft[key]);
for(const id of draft.challenge.ids){const t=draft.challenge.tasks[id].teaching;assert(t&&t.includes('<li>')&&t!==draft.challenge.teaching,`${id} needs task-specific teaching`);}
const html=readFileSync('public/ocr-biology-a/module2/atp/index.html','utf8');
assert(html.includes('noindex, nofollow')&&html.includes('Revise'));
console.log('ATP working copy retains all 17 source questions and seven Challenge tasks; scientific review is in progress.');
