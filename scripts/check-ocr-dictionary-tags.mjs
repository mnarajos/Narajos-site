import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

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
assert(Array.isArray(tags.lessonOnlyReviewed));
assert(Array.isArray(tags.lessonOnlyNew));
assert(Array.isArray(tags.lessonOnlyAlternateReviewed));
assert.equal(tags.entries.length, review.entries.length + tags.lessonOnlyReviewed.length + tags.lessonOnlyNew.length + tags.lessonOnlyAlternateReviewed.length + (tags.laterLessonMatches || []).length);
const covered = new Set();
for (const item of review.entries) {
  const candidates = tagged.filter(entry => entry.term === item.term && entry.definition === item.ocrDefinition);
  assert.equal(candidates.length, 1, `${item.term}: one reviewed OCR meaning`);
  assert(!covered.has(candidates[0].id), `${item.term}: repeated review meaning`);
  covered.add(candidates[0].id);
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
for (const id of tags.lessonOnlyReviewed) {
  assert(!covered.has(id), `${id}: repeated review meaning`);
  covered.add(id);
  assert(tags.entries.includes(id), `${id}: missing OCR course flag`);
  const entry = tagged.find(item => item.id === id);
  const lesson = lessonTerms.find(term => term.dictionaryCandidates.length === 1 && term.dictionaryCandidates[0].id === id);
  assert(lesson, `${id}: reviewed lesson meaning is missing`);
  // Word help may add a short note after the dictionary definition.
  assert(lesson.lessonMeaning === entry.definition || lesson.lessonMeaning.startsWith(entry.definition + ' '), `${id}: lesson and dictionary wording`);
  assert(lesson.lessonSources.some(url => url.includes('ocr.org.uk/Images/687834')), `${id}: OCR specification reference`);
}
for (const item of tags.lessonOnlyNew) {
  assert(!covered.has(item.id), `${item.id}: repeated review meaning`);
  covered.add(item.id);
  assert(tags.entries.includes(item.id), `${item.id}: missing OCR course flag`);
  const entry = tagged.find(candidate => candidate.id === item.id);
  const lesson = lessonTerms.find(term => term.id === item.lessonId);
  assert(lesson && item.source.startsWith('OCR H420 specification '), `${item.id}: lesson and OCR source required`);
  assert.deepEqual(entry.courses, [course], `${item.id}: this new meaning is OCR-only`);
  assert.equal(entry.definition, lesson.lessonMeaning, `${item.id}: lesson and dictionary wording`);
}
for (const item of tags.lessonOnlyAlternateReviewed) {
  assert(!covered.has(item.id), `${item.id}: repeated review meaning`);
  covered.add(item.id);
  const entry = tagged.find(candidate => candidate.id === item.id);
  const lesson = lessonTerms.find(term => term.id === item.lessonId);
  assert(lesson && item.source.startsWith('OCR H420 specification '), `${item.id}: lesson and OCR source required`);
  assert(lesson.otherNameCandidates.some(candidate => candidate.id === item.id), `${item.id}: reviewed alternate name`);
  assert.equal(entry.definition, lesson.lessonMeaning, `${item.id}: lesson and dictionary wording`);
}
for (const item of tags.alreadyTaggedLessonMatches || []) {
  const entry = tagged.find(candidate => candidate.id === item.id);
  const lesson = lessonTerms.find(term => term.id === item.lessonId);
  assert(entry && lesson, `${item.id}: existing course meaning and lesson required`);
  assert(lesson.otherNameCandidates.some(candidate => candidate.id === item.id), `${item.id}: matching lesson name`);
  assert.equal(entry.definition, lesson.lessonMeaning, `${item.id}: lesson and dictionary wording`);
}
for (const item of tags.laterLessonMatches || []) {
  assert(!covered.has(item.id), `${item.id}: repeated review meaning`);
  covered.add(item.id);
  let entries;
  const window = {ocrSlug: item.lessonFile.split('/')[3], NarajosVocabularyEngine: {create(config) { entries = config.entries; return {append() {}}; }}};
  vm.runInNewContext(readFileSync(item.lessonFile, 'utf8'), {window});
  const lesson = entries.find(term => term.id === item.lessonId);
  const entry = tagged.find(candidate => candidate.id === item.id);
  assert(lesson && entry, `${item.id}: existing dictionary entry and OCR lesson term required`);
  let lessonTerm = lesson.term.toLowerCase(), dictionaryTerm = entry.term.toLowerCase();
  if (item.termComparison === 'parenthetical-context') {
    assert(/ \((plants|phloem)\)$/.test(lessonTerm), `${item.id}: explicit plant context required`);
    lessonTerm = lessonTerm.replace(/ \((plants|phloem)\)$/, '');
  } else if (item.termComparison === 'dash-normalized') {
    lessonTerm = lessonTerm.replace(/[–—]/g, '-'); dictionaryTerm = dictionaryTerm.replace(/[–—]/g, '-');
  } else assert.equal(item.termComparison, undefined, `${item.id}: unknown term comparison`);
  assert.equal(dictionaryTerm, lessonTerm, `${item.id}: same term`);
  assert.equal(entry.definition, lesson.meaning, `${item.id}: same course definition`);
  if (item.new) assert.deepEqual(entry.courses, [course], `${item.id}: new entry is OCR-only`);
  assert.match(item.evidence, /^OCR H420 specification [3456]\./);
}
assert.deepEqual(covered, new Set(tags.entries), 'every OCR tag has a reviewed source');
console.log(`OCR dictionary: ${tagged.length} reviewed course meanings, including separate OCR active transport and ester bond entries, checked.`);
