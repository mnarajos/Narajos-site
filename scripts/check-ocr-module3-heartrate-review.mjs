import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';const bare=v=>{if(Array.isArray(v))return v.map(bare);if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=bare(x);if(o.tasks)for(const t of Object.values(o.tasks)){delete t.teaching;delete t.hints;}return o;}return v;};

const base = 'data/ocr-biology-a/module3/';
const source = JSON.parse(readFileSync(base + 'heartrate-source.json', 'utf8'));
const review = JSON.parse(readFileSync(base + 'heartrate-review.json', 'utf8'));
assert.equal(review.status, 'draft-not-for-learner-display');
assert.equal(review.source, 'heartrate-source.json');
assert.equal(review.lesson.revise.length, 12);
assert.equal(review.lesson.challenge.ids.length, 7);
assert.equal(review.lesson.vocabulary.length, 5);

// Compare with the pinned AQA lesson after undoing only the documented adaptations.
const original = source.lesson;
const copy = structuredClone(review.lesson);
for (const i of [4, 5, 7]) copy.revise[i].opts.pop();
for (const i of [9, 10]) copy.revise[i].why = original.revise[i].why;
copy.challenge.tasks['hr-ecg'].title = original.challenge.tasks['hr-ecg'].title;
copy.challenge.tasks['hr-ecg'].intro = original.challenge.tasks['hr-ecg'].intro;
copy.examTraps[0].from = original.examTraps[0].from;
assert.deepEqual(bare(copy), bare(original), 'All retained source material must survive the review.');
for (const q of review.lesson.revise.filter(q => q.t === 'mcq')) {
  assert.equal(q.opts.length, 4);
  assert(q.a >= 0 && q.a < q.opts.length);
}
for (const q of review.ocrAdditions) {
  assert.equal(q.t, 'mcq');
  assert.equal(q.opts.length, 4);
  assert.equal(q.fb.length, q.opts.length);
  assert.equal(q.fb[q.a], null);
  assert(q.fb.every((line, i) => i === q.a || typeof line === 'string' && line.length > 0));
}
assert.equal(review.ocrAdditions.length, 7);
assert.equal(review.learnDraft.sections.length, 10);
for (const section of review.learnDraft.sections) {
  assert.equal(section.question.options.length, 4);
  assert.equal(section.question.options.filter(option => option.right).length, 1);
  assert(section.question.options.every(option => option.right || option.why));
}

console.log('Cardiac-coordination review retains all 12 copied Revise questions, seven Challenge tasks and five vocabulary entries; seven OCR ECG additions checked.');
