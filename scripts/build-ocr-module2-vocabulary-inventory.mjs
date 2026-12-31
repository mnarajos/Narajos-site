import assert from 'node:assert/strict';
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import vm from 'node:vm';

// Working inventory only: a name match is not a reviewed course definition.
const root = 'public/ocr-biology-a/module2';
const paths = readdirSync(root).filter(name => name.endsWith('vocabulary.js')).map(name => `${root}/${name}`);
paths.push('public/ocr-biology-a/cells/vocabulary.js');
paths.sort();
const entries = new Map();
for (const path of paths) {
  let captured;
  const context = {window:{NarajosVocabularyEngine:{create(config) { captured = config.entries; return {append() {}}; }}}};
  vm.runInNewContext(readFileSync(path, 'utf8'), context, {filename:path});
  assert(Array.isArray(captured), `${path}: vocabulary entries were not captured`);
  for (const item of captured) {
    const existing = entries.get(item.id);
    if (existing) {
      assert.equal(existing.term, item.term, `${item.id}: conflicting lesson terms`);
      assert.equal(existing.lessonMeaning, item.meaning, `${item.id}: conflicting lesson meanings`);
      existing.lessonFiles.push(path);
      for (const source of item.sources || []) if (!existing.lessonSources.includes(source)) existing.lessonSources.push(source);
      for (const name of [...(item.variants || []), ...(item.synonyms || [])]) if (!existing.lessonNames.includes(name)) existing.lessonNames.push(name);
    } else {
      entries.set(item.id, {id:item.id, term:item.term, lessonMeaning:item.meaning, lessonFiles:[path], lessonSources:Array.from(item.sources || []), lessonNames:[...new Set([...(item.variants || []), ...(item.synonyms || [])])]});
    }
  }
}
const dictionary = JSON.parse(readFileSync('public/dictionary/data.json', 'utf8')).entries;
const normalize = text => text.trim().toLocaleLowerCase('en-GB').replace(/\s+/g, ' ');
for (const entry of entries.values()) {
  entry.dictionaryCandidates = dictionary.filter(item => item.courses.includes('alevel-biology') && normalize(item.term) === normalize(entry.term))
    .map(item => ({id:item.id, definition:item.definition, courses:item.courses}));
  const exactIds = new Set(entry.dictionaryCandidates.map(item => item.id));
  const lessonNames = new Set([entry.term, ...entry.lessonNames].map(normalize));
  entry.otherNameCandidates = dictionary.filter(item => item.courses.includes('alevel-biology') && !exactIds.has(item.id) && [item.term, ...(item.aliases || [])].some(name => lessonNames.has(normalize(name))))
    .map(item => ({id:item.id, definition:item.definition, courses:item.courses}));
  entry.reviewStatus = 'unreviewed-name-match-only';
}
const inventory = {
  status:'working-inventory-not-for-learner-display',
  scope:'OCR Biology A H420 Module 2 lesson vocabulary and cell lessons',
  limitation:'Exact and alternative name matches are candidates only. Meanings, course scope and OCR marking evidence must be reviewed before inclusion; no OCR course flags or learner cards are created here.',
  entries:[...entries.values()].sort((a,b) => a.id.localeCompare(b.id, 'en-GB')),
};
const output = JSON.stringify(inventory, null, 2) + '\n';
const file = 'data/ocr-biology-a/module2/lesson-vocabulary-inventory.json';
if (process.argv.includes('--verify')) assert.equal(readFileSync(file, 'utf8'), output, 'Vocabulary inventory is stale');
else writeFileSync(file, output);
const counts = inventory.entries.reduce((result, entry) => {result[entry.dictionaryCandidates.length === 0 ? 'unmatched' : entry.dictionaryCandidates.length === 1 ? 'one' : 'ambiguous']++; return result;}, {unmatched:0, one:0, ambiguous:0});
console.log(`OCR Module 2 vocabulary inventory: ${entries.size} unreviewed terms; ${counts.one} single name matches, ${counts.ambiguous} ambiguous, ${counts.unmatched} unmatched exact names.`);
