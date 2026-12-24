import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c={window:{}};vm.createContext(c);vm.runInContext(read('public/alevel/vocabulary-topics-5-8.js'),c);
const entries=JSON.parse(read('public/dictionary/data.json')).entries,pairs={
  "proton": "SCI-0722",
  "reduction-redox": "SCI-0762",
  "oxidation-redox": "SCI-0626",
  "solvent-front": "SCI-0843",
  "rf-value": "SCI-0801",
  "mobile-phase": "SCI-0551",
  "trophic-level": "SCI-0933",
  "eutrophication": "SCI-0335",
  "stimulus": "SCI-0874",
  "sensory-neurone": "SCI-0826",
  "relay-neurone": "SCI-0773",
  "motor-neurone": "SCI-0563",
  "neurotransmitter": "SCI-0578",
  "heterozygous": "SCI-0428",
  "homozygous": "SCI-0433",
  "habitat": "SCI-0417",
  "community-ecology": "SCI-0177",
  "abiotic-factor": "SCI-0001",
  "biotic-factor": "SCI-0097",
  "transect": "SCI-0920",
  "differentiation": "SCI-0135",
  "malignant": "SCI-0521"
};
for(const [keyword,id] of Object.entries(pairs)){const words=c.window.ALevelVocabularyData.filter(w=>w.id===keyword),rows=entries.filter(e=>e.id===id);assert.equal(words.length,1,keyword);assert.equal(rows.length,1,id);assert(rows[0].courses.includes('alevel-biology'),id+' course');assert.equal(words[0].meaning,rows[0].definition,keyword+' definition');}
console.log('A-level Biology: '+Object.keys(pairs).length+' further definitions match the dictionary.');
