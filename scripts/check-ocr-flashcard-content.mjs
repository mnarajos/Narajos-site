import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const inventory = read('data/ocr-biology-a/module2/lesson-vocabulary-inventory.json').entries;
const copied = read('data/ocr-biology-a/module2/dictionary-flashcard-review.json').entries;
const added = read('data/ocr-biology-a/module2/new-flashcard-review.json');
const ocr = {window: {}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/flashcards/cards.js', 'utf8'), ocr);
const cards = JSON.parse(JSON.stringify(ocr.window.OcrFlashcards.cards));
const all = Object.values(cards).flat();
const aqa = {};
vm.runInNewContext(readFileSync('public/alevel/flashcard-data.js', 'utf8'), aqa);
assert.equal(added.course, 'ocr-biology-a-h420');
assert.match(added.source, /^https:\/\/www\.ocr\.org\.uk\/Images\//);
assert.equal(all.length, copied.length + added.cards.length);
for (const item of copied) {
  const [deck, number] = item.aqaCardId.split('-');
  const original = JSON.parse(JSON.stringify(aqa.CARDS[deck][Number(number) - 1]));
  assert.equal(all.filter(card => JSON.stringify(card) === JSON.stringify(original)).length, 1, `${item.aqaCardId}: retain the source card and metadata`);
}
for (const item of added.cards) {
  const lesson = inventory.find(term => term.id === item.lessonId);
  assert(lesson, `${item.lessonId}: missing OCR lesson term`);
  assert.equal(item.clue, lesson.lessonMeaning, `${item.lessonId}: use the existing OCR lesson wording`);
  assert.match(item.evidence, /^OCR H420 specification [23]\.1\./);
  assert.deepEqual(cards[item.topic].filter(card => card[0] === item.clue && card[1] === item.answer), [[item.clue, item.answer, item.acceptedAlternatives]], `${item.lessonId}: card and accepted answers`);
}
vm.runInNewContext(readFileSync('public/assets/flashcard-match.js', 'utf8'), ocr);
const matcher = ocr.window.KeystoneFlashMatch.create(ocr.window.OcrFlashcards.rules);
for (const [typed, answer] of [['hydrophilic', 'hydrophobic'], ['hydrophobic', 'hydrophilic'], ['hexose', 'pentose'], ['pentose', 'hexose']]) {
  assert.equal(matcher.match(typed, [answer]), '', `${typed} must not be accepted as ${answer}`);
}
console.log(`OCR flashcards: ${copied.length} unchanged source cards and ${added.cards.length} new lesson-sourced cards checked.`);
