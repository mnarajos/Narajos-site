import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/diffusion-vocabulary-source.json','utf8'));
const group=text=>{const c={window:{}};vm.runInNewContext(text,c);return JSON.parse(JSON.stringify(c.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a2-diffusion')))};
assert.deepEqual(source.entries,group(execFileSync('git',['show',source.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'})));
assert.deepEqual(source.entries,group(readFileSync('public/alevel/vocabulary-topics-1-4.js','utf8')),'AQA diffusion word help changed; review OCR copy');
let inherited;const ctx={window:{NarajosVocabularyEngine:{create(p){inherited=p.entries;return{append(){}}}}}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/vocabulary.js','utf8'),ctx);
const membrane=JSON.parse(readFileSync('data/ocr-biology-a/module2/membrane-vocabulary-source.json','utf8'));
const additions=structuredClone([...membrane.entries,...source.entries]);
for(const entry of additions){
 entry.catchup=source.entries.some(e=>e.id===entry.id)?'/ocr-biology-a/module2/diffusion/':'/ocr-biology-a/module2/membranes/';
 entry.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...entry.sources.filter(url=>url.startsWith('https://openstax.org/'))];
 if(entry.id==='partially-permeable'){entry.meaning='A boundary that lets some substances pass through more easily than others.';entry.example='A cell membrane is partially permeable because it allows some substances, such as water, to pass through easily.';}
}
const entries=JSON.parse(JSON.stringify(inherited)).concat(additions);
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
const output=`// Generated from copied AQA cell, membrane and diffusion word help, adapted for OCR Biology A.\n(function(){\n  "use strict";\n  if(window.ocrSlug && window.ocrSlug!=="diffusion")return;\n  const entries=${JSON.stringify(entries)};\n  const vocabulary=window.NarajosVocabularyEngine.create({\n    entries, preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",\n    dictionaryCards:false, catchupHref:href=>href\n  });\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
const path='public/ocr-biology-a/module2/diffusion-vocabulary.js';
if(process.argv.includes('--verify')){assert.equal(readFileSync(path,'utf8'),output,'OCR diffusion word help is stale');console.log('OCR diffusion word help matches its copied sources and course links.');}
else{writeFileSync(path,output);console.log('Generated OCR diffusion word help.');}
