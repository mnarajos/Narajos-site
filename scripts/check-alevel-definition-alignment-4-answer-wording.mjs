import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c={window:{}};vm.createContext(c);vm.runInContext(read('public/alevel/vocabulary-topics-1-4.js'),c);
const entries=JSON.parse(read('public/dictionary/data.json')).entries,pairs={
  "gene": "SCI-1153",
  "gene-mutation": "SCI-1038",
  "mutagen": "SCI-1124",
  "proteome": "SCI-1129",
  "genetic-diversity": "SCI-1148",
  "locus": "SCI-1125",
  "exon": "SCI-1037",
  "induced-fit": "SCI-1108",
  "complementary-base-pairing": "SCI-1115",
  "homologous-chromosomes": "SCI-1141",
  "starch": "SCI-1098",
  "rna": "SCI-1088",
  "atp": "SCI-0996",
  "tissue": "SCI-0917"
};
for(const [keyword,id] of Object.entries(pairs)){const words=c.window.ALevelVocabularyData.filter(w=>w.id===keyword),rows=entries.filter(e=>e.id===id);assert.equal(words.length,1,keyword);assert.equal(rows.length,1,id);assert(rows[0].courses.includes('alevel-biology'),id+' course');assert.equal(words[0].meaning,rows[0].definition,keyword+' definition');}
console.log('A-level Biology: '+Object.keys(pairs).length+' further definitions match the dictionary.');
