import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const c = {window:{}}; vm.createContext(c);
for (const path of ['public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js']) vm.runInContext(read(path), c);
const entries = JSON.parse(read('public/dictionary/data.json')).entries;
const pairs = [
  [
    "polymer",
    "SCI-0686"
  ],
  [
    "monosaccharide",
    "SCI-1003"
  ],
  [
    "disaccharide",
    "SCI-0999"
  ],
  [
    "glycosidic-bond",
    "SCI-1001"
  ],
  [
    "maltose",
    "SCI-1097"
  ],
  [
    "sucrose",
    "SCI-1095"
  ],
  [
    "lactose",
    "SCI-1096"
  ],
  [
    "polysaccharide",
    "SCI-1007"
  ],
  [
    "triglyceride",
    "SCI-1013"
  ],
  [
    "dipeptide",
    "SCI-1104"
  ],
  [
    "secondary-structure",
    "SCI-1010"
  ],
  [
    "tertiary-structure",
    "SCI-1012"
  ],
  [
    "quaternary-structure",
    "SCI-1009"
  ],
  [
    "active-site",
    "SCI-0016"
  ],
  [
    "enzyme-substrate",
    "SCI-0886"
  ],
  [
    "enzyme-substrate-complex",
    "SCI-1107"
  ],
  [
    "nucleotide",
    "SCI-1091"
  ],
  [
    "semi-conservative-replication",
    "SCI-1011"
  ],
  [
    "phosphorylation",
    "SCI-1118"
  ],
  [
    "cell-cycle",
    "SCI-0134"
  ],
  [
    "phospholipid-bilayer",
    "SCI-1023"
  ],
  [
    "concentration-gradient",
    "SCI-0188"
  ],
  [
    "diffusion",
    "SCI-0253"
  ],
  [
    "water-potential",
    "SCI-0970"
  ],
  [
    "plasmolysis",
    "SCI-1024"
  ],
  [
    "chromosome",
    "SCI-0160"
  ],
  [
    "codon",
    "SCI-1036"
  ],
  [
    "degenerate-genetic-code",
    "SCI-1128"
  ],
  [
    "non-overlapping-genetic-code",
    "SCI-1127"
  ],
  [
    "intron",
    "SCI-1040"
  ],
  [
    "anticodon",
    "SCI-1035"
  ],
  [
    "taxonomy",
    "SCI-1043"
  ],
  [
    "species-richness",
    "SCI-1042"
  ],
  [
    "index-of-diversity",
    "SCI-1039"
  ]
,
  ["amino-acid", "SCI-0995"],
  ["haemoglobin", "SCI-1028"],
  ["partial-pressure", "SCI-1031"],
  ["oxygen-dissociation-curve", "SCI-1030"],
  ["cardiac-output", "SCI-0123"],
  ["stroke-volume", "SCI-0880"]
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
