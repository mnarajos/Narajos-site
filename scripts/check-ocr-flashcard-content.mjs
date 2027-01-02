import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const inventory = read('data/ocr-biology-a/module2/lesson-vocabulary-inventory.json').entries;
const copied = read('data/ocr-biology-a/module2/dictionary-flashcard-review.json').entries;
const added = read('data/ocr-biology-a/module2/new-flashcard-review.json');
const later = read('data/ocr-biology-a/later-lesson-flashcard-review.json');
const ocr = {window: {}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/flashcards/cards.js', 'utf8'), ocr);
const cards = JSON.parse(JSON.stringify(ocr.window.OcrFlashcards.cards));
const all = Object.values(cards).flat();
const aqa = {};
vm.runInNewContext(readFileSync('public/alevel/flashcard-data.js', 'utf8'), aqa);
assert.equal(added.course, 'ocr-biology-a-h420');
assert.match(added.source, /^https:\/\/www\.ocr\.org\.uk\/Images\//);
assert(Array.isArray(added.copiedExtras));
assert.equal(all.length, copied.length + added.copiedExtras.length + added.cards.length + later.cards.length);
for (const item of copied) {
  const [deck, number] = item.aqaCardId.split('-');
  const original = JSON.parse(JSON.stringify(aqa.CARDS[deck][Number(number) - 1]));
  assert.equal(all.filter(card => JSON.stringify(card) === JSON.stringify(original)).length, 1, `${item.aqaCardId}: retain the source card and metadata`);
}
for (const item of added.copiedExtras) {
  const lesson = inventory.find(term => term.id === item.lessonId);
  assert(lesson && item.evidence.startsWith('OCR H420 specification '), `${item.lessonId}: OCR lesson and course reference`);
  const split = item.sourceCard.lastIndexOf('-');
  const deck = item.sourceCard.slice(0, split), number = Number(item.sourceCard.slice(split + 1));
  const original = JSON.parse(JSON.stringify(aqa.CARDS[deck][number - 1]));
  assert.equal(cards[item.topic].filter(card => JSON.stringify(card) === JSON.stringify(original)).length, 1, `${item.sourceCard}: retain the source card and metadata`);
}
for (const item of added.cards) {
  const lesson = inventory.find(term => term.id === item.lessonId);
  assert(lesson, `${item.lessonId}: missing OCR lesson term`);
  const sourceClue = item.sourceExcerpt === 'first-clause' ? lesson.lessonMeaning.split(';')[0] + '.' : lesson.lessonMeaning;
  assert.equal(item.clue, item.ownerClue || sourceClue, `${item.lessonId}: use the existing OCR lesson wording or the owner's`);
  assert.match(item.evidence, /^OCR H420 specification [236]\.1\./);
  assert.deepEqual(cards[item.topic].filter(card => card[0] === item.clue && card[1] === item.answer), [[item.clue, item.answer, item.acceptedAlternatives]], `${item.lessonId}: card and accepted answers`);
}
for (const item of later.cards) {
  let entries;
  const window = {ocrSlug: item.lessonFile.split('/')[3], NarajosVocabularyEngine: {create(config) { entries = config.entries; return {append() {}}; }}};
  vm.runInNewContext(readFileSync(item.lessonFile, 'utf8'), {window});
  const lesson = entries.find(term => term.id === item.lessonId);
  assert(lesson, `${item.answer}: source lesson term`);
  if (item.shortAnswer) assert.equal(lesson.term.toLowerCase(), item.answer + (item.answer === 'translocation' ? ' (plants)' : ' (phloem)'), `${item.answer}: explicitly scoped short answer`);
  else assert.equal(lesson.term.toLowerCase(), item.answer, `${item.answer}: source lesson term`);
  assert.match(item.evidence, /^OCR H420 specification [3456]\./);
  let expected;
  if (item.kind === 'copied') {
    const split = item.sourceCard.lastIndexOf('-');
    expected = JSON.parse(JSON.stringify(aqa.CARDS[item.sourceCard.slice(0, split)][Number(item.sourceCard.slice(split + 1)) - 1]));
  } else {
    assert.equal(item.kind, 'lesson');
    if (item.retainedClue) assert(item.differenceReason?.trim(), `${item.answer}: explain why the retained card clue differs`);
    expected = [item.ownerClue || item.retainedClue || lesson.meaning, item.answer, item.acceptedAlternatives || []];
  }
  assert.equal(cards[item.topic].filter(card => JSON.stringify(card) === JSON.stringify(expected)).length, 1, `${item.answer}: unchanged source`);
}
vm.runInNewContext(readFileSync('public/assets/flashcard-match.js', 'utf8'), ocr);
const matcher = ocr.window.KeystoneFlashMatch.create(ocr.window.OcrFlashcards.rules);
for (const [typed, answer] of [
  ['hydrophilic', 'hydrophobic'], ['hydrophobic', 'hydrophilic'], ['hexose', 'pentose'], ['pentose', 'hexose'],
  ['DNA polymerase', 'RNA polymerase'], ['RNA polymerase', 'DNA polymerase'],
  ['co-transport', 'co-transporter'], ['co-transporter', 'co-transport'],
  ['trachea', 'tracheole'], ['tracheae', 'tracheole'], ['tracheole', 'trachea'], ['tracheoles', 'trachea'],
  ['bradycardia', 'tachycardia'], ['tachycardia', 'bradycardia']
]) {
  assert.equal(matcher.match(typed, [answer]), '', `${typed} must not be accepted as ${answer}`);
}
assert.equal(matcher.match('tracheoles', ['tracheole']), 'exact', 'the plural of tracheole is accepted');
assert.equal(matcher.match('brachycardia', ['bradycardia']), '', 'OCR explicitly rejects brachycardia');
assert(matcher.reject(), 'the examiner-rejected term is a definite reject');
assert.match(matcher.note(), /does not credit/i);
assert.equal(matcher.match('bradicardia', ['bradycardia']), 'near', 'ordinary spelling slips remain supported');

for (const item of added.cards.filter(entry => entry.reviewBatch === 'module2-core-coverage')) {
  for (const alternative of item.acceptedAlternatives) {
    assert.equal(matcher.match(alternative, [item.answer, ...item.acceptedAlternatives]), 'exact', `${item.answer}: accepted alternative`);
    for (const other of all) {
      if (other[1] === item.answer) continue;
      assert.equal(matcher.match(alternative, [other[1], ...(other[2] || [])]), '', `${alternative} must not be accepted as ${other[1]}`);
    }
  }
}
for (const item of later.cards.filter(entry => entry.acceptedAlternatives?.length)) {
  for (const alternative of item.acceptedAlternatives) {
    assert.equal(matcher.match(alternative, [item.answer, ...item.acceptedAlternatives]), 'exact', `${item.answer}: accepted alternative`);
    for (const other of all) {
      if (String(other[1]).toLowerCase() === item.answer.toLowerCase()) continue;
      assert.equal(matcher.match(alternative, [other[1], ...(other[2] || [])]), '', `${alternative} must not be accepted as ${other[1]}`);
    }
  }
}
for (const typed of all) {
  assert.equal(matcher.match(typed[1], [typed[1], ...(typed[2] || [])]), 'exact', `${typed[1]}: own answer`);
  for (const target of all) {
    if (typed === target || String(typed[1]).toLowerCase() === String(target[1]).toLowerCase()) continue;
    assert.equal(matcher.match(typed[1], [target[1], ...(target[2] || [])]), '', `${typed[1]} must not be accepted as ${target[1]}`);
  }
}
console.log(`OCR flashcards: ${copied.length + added.copiedExtras.length} unchanged source cards and ${added.cards.length} new Module 2 cards plus ${later.cards.length} later-lesson cards checked.`);
