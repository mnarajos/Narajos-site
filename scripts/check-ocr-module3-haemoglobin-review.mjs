import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import{withEngineHints}from'./ocr-engine-hints.mjs';
const dir = 'data/ocr-biology-a/module3/';
const source = JSON.parse(readFileSync(dir + 'animal-transport-source.json', 'utf8'));
const review = JSON.parse(readFileSync(dir + 'haemoglobin-review.json', 'utf8'));
assert.equal(review.status, 'partial-review-not-for-learner-display');
const originals = source.lessons.filter(lesson => ['haemo', 'bohr'].includes(lesson.id));
assert.deepEqual(review.lessons.map(lesson => lesson.id), ['haemo', 'bohr']);
assert.deepEqual(review.lessons.map(lesson => lesson.revise.length), [18, 24]);
assert.deepEqual(review.lessons.map(lesson => lesson.challenge.ids.length), [7, 7]);
assert.deepEqual(review.haemoglobinAdditionalPractice, source.haemoglobinAdditionalPractice);
const copy = structuredClone(review.lessons);
copy[0].revise[9].opts.pop();
for (const i of [12,15]) delete copy[0].revise[i].setOk;
for (const i of [2,5,11,21]) delete copy[1].revise[i].setOk;
for (const i of [10,22]) copy[1].revise[i].opts.pop();
copy[1].revise[23].opts.splice(-2);
copy[1].revise[23].opts2.pop();
for (let n = 0; n < copy.length; n++) for (let i = 0; i < copy[n].examTraps.length; i++) {
  if ('from' in originals[n].examTraps[i]) copy[n].examTraps[i].from = originals[n].examTraps[i].from;
}
for (const [i, fields] of [[16, ['q', 'why']], [17, ['q', 'why']], [18, ['q', 'opts', 'opts2', 'why']], [22, ['q', 'opts2', 'why']]]) {
  for (const field of fields) copy[1].revise[i][field] = originals[1].revise[i][field];
}
assert.deepEqual(withEngineHints(copy),withEngineHints(originals), 'The complete copied source must be retained except for recorded edits.');
console.log('Haemoglobin draft retains both copied lessons, all 42 Revise questions, 14 Challenge tasks and the attached practice.');
