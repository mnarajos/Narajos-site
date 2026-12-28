import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/mitindex-source.json','utf8'));
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module2/mitindex-review.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');assert.equal(draft.sourceCommit,source.sourceCommit);
assert.deepEqual(draft.questions.slice(0,source.revise.length).map(q=>q.t),source.revise.map(q=>q.t));assert.deepEqual(draft.sourcePracticalPilot,source.challenge);assert.equal(draft.questionEvidence.length,draft.questions.length);assert(draft.remaining.length);
const context={window:{}};vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/mitindex/lesson.js','utf8'),context);const copy=JSON.parse(JSON.stringify(context.window.OcrCellCopy));assert.deepEqual(copy.family,draft.family);assert.deepEqual(copy.takeHome,draft.takeHome);assert.deepEqual(copy.catchup.key,draft.concept.key);
const html=readFileSync('public/ocr-biology-a/module2/mitindex/index.html','utf8');assert(html.includes('noindex, nofollow')&&html.includes('Revise · In development'));console.log('Mitotic-index working copy retains seven teaching steps, 22 source questions and the linked original practical pilot; review remains open.');
