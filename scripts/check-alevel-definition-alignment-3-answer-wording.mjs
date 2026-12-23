import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c={window:{}};vm.createContext(c);
for(const f of ['public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js'])vm.runInContext(read(f),c);
const entries=JSON.parse(read('public/dictionary/data.json')).entries;
const pairs=[
  [
    "chemiosmosis",
    "SCI-1048"
  ],
  [
    "neuromuscular-junction",
    "SCI-1051"
  ],
  [
    "dna-probe",
    "SCI-1130"
  ],
  [
    "instrument-resolution",
    "SCI-0791"
  ],
  [
    "standard-deviation",
    "SCI-0855"
  ],
  [
    "statistical-significance",
    "SCI-0867"
  ],
  [
    "control-variable",
    "SCI-0214"
  ],
  [
    "calibration",
    "SCI-0108"
  ],
  [
    "qualitative",
    "SCI-0728"
  ],
  [
    "quantitative",
    "SCI-0730"
  ],
  [
    "describe",
    "SCI-0247"
  ],
  [
    "estimate",
    "SCI-0331"
  ]
];
for(const [keyword,id] of pairs){const words=c.window.ALevelVocabularyData.filter(x=>x.id===keyword), rows=entries.filter(x=>x.id===id);assert.equal(words.length,1,keyword);assert.equal(rows.length,1,id);assert(rows[0].courses.includes('alevel-biology'),id+' course');assert.equal(words[0].meaning,rows[0].definition,keyword+' definition');}
console.log('A-level glossary: '+pairs.length+' further definitions match the dictionary.');
