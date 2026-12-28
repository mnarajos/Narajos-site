import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const review = read('data/ocr-biology-a/module2/dictionary-flashcard-review.json');
const lessonTerms = read('data/ocr-biology-a/module2/lesson-vocabulary-inventory.json').entries;
const tags = read('data/science-dictionary/ocr-biology-a.json');
const entries = read('public/dictionary/data.json').entries;
const course = 'ocr-biology-a-h420';
const tagged = entries.filter(entry => entry.courses.includes(course));
assert.equal(tags.course, course);
assert.equal(new Set(tags.entries).size, tags.entries.length);
assert.deepEqual(new Set(tagged.map(entry => entry.id)), new Set(tags.entries));
assert.equal(tags.entries.length, review.entries.length);
for (const item of review.entries) {
  const candidates = tagged.filter(entry => entry.term === item.term && entry.definition === item.ocrDefinition);
  assert.equal(candidates.length, 1, `${item.term}: one reviewed OCR meaning`);
  const lesson = lessonTerms.find(term => term.dictionaryCandidates.some(candidate => candidate.id === item.dictionaryId));
  if (lesson) assert.equal(candidates[0].definition, lesson.lessonMeaning, `${item.term}: lesson and dictionary wording`);
  if (item.requiresDistinctEntry) {
    assert.notEqual(candidates[0].id, item.dictionaryId, `${item.term}: OCR meaning needs its own ID`);
    assert(!candidates[0].courses.includes('alevel-biology'), `${item.term}: keep the AQA meaning separate`);
    assert(!entries.find(entry => entry.id === item.dictionaryId).courses.includes(course), `${item.term}: do not tag the different AQA meaning`);
  } else {
    assert.equal(candidates[0].id, item.dictionaryId, `${item.term}: reuse the approved shared meaning`);
  }
}
console.log(`OCR dictionary: ${tagged.length} reviewed course meanings, including separate OCR active transport and ester bond entries, checked.`);
