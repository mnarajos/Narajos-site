import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const c = {window:{}}; vm.createContext(c);
for (const path of ['public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js']) vm.runInContext(read(path), c);
const entries = JSON.parse(read('public/dictionary/data.json')).entries;
const pairs = [
  [
    "nitrification",
    "SCI-1062"
  ],
  [
    "denitrification",
    "SCI-1057"
  ],
  [
    "depolarisation",
    "SCI-0242"
  ],
  [
    "repolarisation",
    "SCI-0784"
  ],
  [
    "refractory-period",
    "SCI-1053"
  ],
  [
    "negative-feedback",
    "SCI-0574"
  ],
  [
    "positive-feedback",
    "SCI-1052"
  ],
  [
    "second-messenger",
    "SCI-1055"
  ],
  [
    "allele-frequency",
    "SCI-1078"
  ],
  [
    "disruptive-selection",
    "SCI-1081"
  ],
  [
    "genetic-drift",
    "SCI-1082"
  ],
  [
    "ecosystem",
    "SCI-0278"
  ],
  [
    "carrying-capacity",
    "SCI-1079"
  ],
  [
    "quadrat",
    "SCI-0727"
  ],
  [
    "non-coding-dna",
    "SCI-1145"
  ],
  [
    "pcr",
    "SCI-1072"
  ],
  [
    "primer",
    "SCI-1073"
  ],
  [
    "vector-genetics",
    "SCI-1077"
  ],
  [
    "dna-ligase",
    "SCI-1068"
  ],
  [
    "gel-electrophoresis",
    "SCI-1070"
  ],
  [
    "genetic-fingerprinting",
    "SCI-1071"
  ],
  [
    "light-dependent-reaction",
    "SCI-1060"
  ],
  [
    "oxidative-phosphorylation",
    "SCI-1050"
  ],
  [
    "resting-potential",
    "SCI-0796"
  ],
  [
    "saltatory-conduction",
    "SCI-1054"
  ],
  [
    "autosomal-linkage",
    "SCI-1131"
  ],
  [
    "gene-pool",
    "SCI-1144"
  ],
  [
    "accuracy",
    "SCI-0009"
  ],
  [
    "precision",
    "SCI-0698"
  ],
  [
    "random-error",
    "SCI-0737"
  ],
  [
    "repeatable",
    "SCI-0781"
  ],
  [
    "reproducible",
    "SCI-0787"
  ],
  [
    "validity",
    "SCI-0951"
  ],
  [
    "independent-variable",
    "SCI-0453"
  ],
  [
    "dependent-variable",
    "SCI-0241"
  ]
];
for (const [id, entry] of pairs) {
  const keyword = c.window.ALevelVocabularyData.filter(x => x.id === id);
  const row = entries.filter(x => x.id === entry);
  assert.equal(keyword.length, 1, id + ': unique keyword');
  assert.equal(row.length, 1, entry + ': unique entry');
  assert(row[0].courses.includes('alevel-biology'), entry + ': A-level Biology');
  assert.equal(keyword[0].meaning, row[0].definition, id + ': aligned definition');
}
console.log('A-level Biology glossary: ' + pairs.length + ' definitions aligned.');
