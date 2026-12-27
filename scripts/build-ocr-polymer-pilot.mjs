import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const source='data/ocr-biology-a/module2/source-code/enzyme-support/alevel/polymer-specificity/';
const target='public/ocr-biology-a/module2/polysaccharides/polymer/';
let js=readFileSync(source+'learning.js','utf8');
const replace=(a,b)=>{assert(js.includes(a),`Missing source anchor: ${a}`);js=js.replace(a,b);};
replace("pageHeadingId: 'polymer-heading', topicHref: '#topic-a1'", "pageHeadingId: 'polymer-heading', topicHref: '/ocr-biology-a/module2/polysaccharides/'");
replace('narajos.alevel.polymer-evidence.v2.${concept}.','narajos.ocr-a.biology.polymer-evidence.v1.${concept}.');
replace('window.ALevelPolymerEvidence = {','window.OcrPolymerEvidence = {');
replace('revise.href = `#lesson-a1-${concept}`;', "revise.href = '/ocr-biology-a/cells/revise/?lesson=polysaccharides#lesson-a1-polysac';");
const files={'pilot.js':js,'learning.css':readFileSync(source+'learning.css','utf8')};
if(process.argv.includes('--verify')){for(const [n,v] of Object.entries(files))assert.equal(readFileSync(target+n,'utf8'),v);console.log('OCR polymer pilot matches copied source and declared adaptations.');}
else{mkdirSync(target,{recursive:true});for(const [n,v] of Object.entries(files))writeFileSync(target+n,v);console.log('Generated hidden OCR polymer pilot from full source.');}
