import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// These are review records, not yet an OCR course filter or a published deck.
const bank=JSON.parse(readFileSync('data/ocr-biology-a/module2/dictionary-flashcard-review.json','utf8'));
const dictionary=JSON.parse(readFileSync('public/dictionary/data.json','utf8')).entries;
const cards={};
vm.runInNewContext(readFileSync('public/alevel/flashcard-data.js','utf8'),cards);
const entries=new Map(dictionary.map(entry=>[entry.id,entry]));
const ids=new Set(), cardIds=new Set();
assert.equal(bank.status,'working-review-not-for-learner-display');
for(const entry of bank.entries){
  assert(!ids.has(entry.dictionaryId),`Repeated dictionary entry ${entry.dictionaryId}`);
  assert(!cardIds.has(entry.aqaCardId),`Repeated card reference ${entry.aqaCardId}`);
  ids.add(entry.dictionaryId);cardIds.add(entry.aqaCardId);
  const existing=entries.get(entry.dictionaryId);
  assert(existing,`Missing dictionary entry ${entry.dictionaryId}`);
  assert.equal(entry.aqaDefinition,existing.definition,`${entry.dictionaryId}: AQA definition changed; re-review`);
  assert.equal(entry.term,existing.term,`${entry.dictionaryId}: term changed; re-review`);
  const match=/^(a[1-8])-(\d+)$/.exec(entry.aqaCardId);
  assert(match,`Invalid AQA card reference ${entry.aqaCardId}`);
  const card=cards.CARDS[match[1]][Number(match[2])-1];
  assert(card,`Missing AQA card ${entry.aqaCardId}`);
  assert.equal(entry.clue,card[0],`${entry.aqaCardId}: preserve the existing clue`);
  assert.equal(entry.answer,card[1],`${entry.aqaCardId}: answer changed`);
  assert.deepEqual(entry.acceptedAlternatives,Array.from(card[2]||[]),`${entry.aqaCardId}: accepted alternatives changed`);
  assert.equal(entry.requiresDistinctEntry,entry.ocrDefinition!==entry.aqaDefinition,`${entry.dictionaryId}: course-specific definition must be separate`);
  assert(entry.evidence.citation && entry.evidence.notes,`${entry.dictionaryId}: missing evidence context`);
  assert.match(entry.evidence.url,/^https:\/\/www\.ocr\.org\.uk\/Images\//,`${entry.dictionaryId}: expected an OCR source`);
}
console.log(`OCR Module 2 evidence review: ${bank.entries.length} definitions and unchanged source-card clues checked; course integration is still pending.`);
