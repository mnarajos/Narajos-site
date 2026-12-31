// Candidate GCSE glossary-to-dictionary wording pairs for task 2 (issue #1244).
// The 60-item review is reconstructed from 59 biology terms plus alkali;
// the genetic-engineering vector is an additional sense. Keep explicit IDs:
// matching by a word alone can confuse disease, physics and genetic vectors.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const pairs = [
  ["gcse-abiotic-factor", "SCI-0001"],
  ["gcse-alkali", "SCI-0031"],
  ["gcse-artery", "SCI-0064"],
  ["gcse-bacterium", "SCI-0078"],
  ["gcse-benign-tumour", "SCI-0085"],
  ["gcse-biomass", "SCI-0095"],
  ["gcse-biotic-factor", "SCI-0097"],
  ["gcse-cancer", "SCI-0110"],
  ["gcse-carbon-cycle", "SCI-0118"],
  ["gcse-cell-cycle", "SCI-0134"],
  ["gcse-cell-differentiation", "SCI-1163"],
  ["gcse-cell-division", "SCI-0136"],
  ["gcse-classification", "SCI-0164"],
  ["gcse-clone", "SCI-0167"],
  ["gcse-communicable-disease", "SCI-0176"],
  ["gcse-competition", "SCI-0181"],
  ["gcse-conservation", "SCI-0201"],
  ["gcse-coronary-heart-disease", "SCI-0218"],
  ["gcse-decay", "SCI-0233"],
  ["gcse-decomposer", "SCI-1161"],
  ["gcse-deforestation", "SCI-0237"],
  ["gcse-diabetes", "SCI-0248"],
  ["gcse-digestive-system", "SCI-0255"],
  ["gcse-distribution", "SCI-0268"],
  ["gcse-electron-microscope", "SCI-0302"],
  ["gcse-eukaryotic-cell", "SCI-0334"],
  ["gcse-evolution", "SCI-0340"],
  ["gcse-extinction", "SCI-0345"],
  ["gcse-fossil", "SCI-0368"],
  ["gcse-genetic-engineering", "SCI-1157"],
  ["gcse-genome", "SCI-0393"],
  ["gcse-glycogen", "SCI-1162"],
  ["gcse-interdependence", "SCI-0467"],
  ["gcse-light-intensity", "SCI-0500"],
  ["gcse-light-microscope", "SCI-0501"],
  ["gcse-malignant-tumour", "SCI-0521"],
  ["gcse-meiosis", "SCI-0534"],
  ["gcse-metabolism", "SCI-0540"],
  ["gcse-mutation", "SCI-0568"],
  ["gcse-negative-feedback", "SCI-1164"],
  ["gcse-non-communicable-disease", "SCI-0591"],
  ["gcse-phagocytosis", "SCI-0659"],
  ["gcse-plasma", "SCI-0676"],
  ["gcse-plasmid", "SCI-0678"],
  ["gcse-platelet", "SCI-0680"],
  ["gcse-prokaryotic-cell", "SCI-0716"],
  ["gcse-random-sampling", "SCI-0738"],
  ["gcse-red-blood-cell", "SCI-0758"],
  ["gcse-resolving-power", "SCI-1159"],
  ["gcse-selective-breeding", "SCI-0822"],
  ["gcse-species", "SCI-1160"],
  ["gcse-statin", "SCI-0864"],
  ["gcse-stent", "SCI-1158"],
  ["gcse-surface-area-to-volume-ratio", "SCI-0891"],
  ["gcse-toxin", "SCI-0919"],
  ["gcse-vector", "SCI-0956"],
  ["gcse-vector-gene", "SCI-1156"],
  ["gcse-vein", "SCI-0959"],
  ["gcse-virus", "SCI-0964"],
  ["gcse-water-cycle", "SCI-0969"],
  ["gcse-white-blood-cell", "SCI-0977"],

];
const context = { window: {} };
runInNewContext(readFileSync(new URL('../public/assets/vocabulary-school-data.js', import.meta.url), 'utf8'), context);
const glossary = context.window.SiteVocabularyData;
const dictionary = JSON.parse(readFileSync(new URL('../public/dictionary/data.json', import.meta.url), 'utf8')).entries;
for (const [glossaryId, dictionaryId] of pairs) {
  const words = glossary.filter(entry => entry.id === glossaryId);
  const entries = dictionary.filter(entry => entry.id === dictionaryId);
  assert.equal(words.length, 1, `${glossaryId}: exactly one glossary entry`);
  assert.equal(entries.length, 1, `${dictionaryId}: exactly one dictionary entry`);
  assert(words[0].courses.includes('gcse') && entries[0].courses.includes('gcse'), `${glossaryId}: GCSE scope`);
  assert.equal(words[0].term.toLocaleLowerCase('en-GB'), entries[0].term.toLocaleLowerCase('en-GB'), `${glossaryId}: same term`);
  assert.equal(words[0].meaning, entries[0].definition, `${glossaryId}: chosen definition`);
}
assert.equal(new Set(pairs.map(pair => pair[0])).size, pairs.length, 'no duplicate glossary IDs');
console.log(`GCSE glossary alignment passed for ${pairs.length} explicitly mapped senses.`);
