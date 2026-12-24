// Keep Human Biology lesson meanings aligned with the existing course-specific dictionary rows.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
const c = {window:{}}; vm.createContext(c); vm.runInContext(read('public/assets/vocabulary-school-data.js'), c);
const entries = JSON.parse(read('public/dictionary/data.json')).entries;
const pairs = [
  [
    "aaq-cell",
    "SCI-0133"
  ],
  [
    "aaq-antibody",
    "SCI-1179"
  ],
  [
    "aaq-false-positive",
    "SCI-0351"
  ],
  [
    "aaq-false-negative",
    "SCI-0350"
  ],
  [
    "aaq-anabolism",
    "SCI-0045"
  ],
  [
    "aaq-basal-metabolic-rate",
    "SCI-0082"
  ],
  [
    "aaq-follicle",
    "SCI-0624"
  ],
  [
    "aaq-randomised",
    "SCI-0736"
  ]
];
for (const [keyword, id] of pairs) {
  const lesson = c.window.SiteVocabularyData.filter(x => x.id === keyword);
  const rows = entries.filter(x => x.id === id);
  assert.equal(lesson.length,1,keyword+': unique keyword');
  assert.equal(rows.length,1,id+': unique dictionary entry');
  assert(rows[0].courses.includes('aaq'),id+': Human Biology course');
  assert.equal(lesson[0].meaning,rows[0].definition,keyword+': definition matches');
}
console.log('Human Biology glossary: '+pairs.length+' reviewed definitions match the dictionary.');
