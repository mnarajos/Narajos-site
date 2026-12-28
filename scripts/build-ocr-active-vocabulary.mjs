import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/active-vocabulary-source.json','utf8'));
const group=text=>{const c={window:{}};vm.runInNewContext(text,c);return JSON.parse(JSON.stringify(c.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a2-active')))};
assert.deepEqual(source.entries,group(execFileSync('git',['show',source.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'})));
assert.deepEqual(source.entries,group(readFileSync('public/alevel/vocabulary-topics-1-4.js','utf8')),'AQA active transport word help changed; review the OCR copy');
let inherited;const ctx={window:{ocrSlug:'diffusion',NarajosVocabularyEngine:{create(p){inherited=p.entries;return{append(){}}}}}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/diffusion-vocabulary.js','utf8'),ctx);
const additions=structuredClone(source.entries);
for(const entry of additions){if(entry.id==='active-transport')entry.meaning='Movement of substances against their concentration gradient, using carrier proteins and energy from the hydrolysis of ATP.';entry.catchup='/ocr-biology-a/module2/active/';entry.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...entry.sources.filter(url=>url.startsWith('https://openstax.org/'))];}
const entries=JSON.parse(JSON.stringify(inherited)).concat(additions);assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
const output=`// Generated from copied AQA cell, membrane, diffusion and active transport word help.\n(function(){\n  "use strict";\n  if(window.ocrSlug && window.ocrSlug!=="active" && window.ocrSlug!=="active-challenge")return;\n  const entries=${JSON.stringify(entries)};\n  const vocabulary=window.NarajosVocabularyEngine.create({entries,preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",dictionaryCards:false,catchupHref:href=>href});\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
const path='public/ocr-biology-a/module2/active-vocabulary.js';
if(process.argv.includes('--verify')){assert.equal(readFileSync(path,'utf8'),output,'OCR active word help is stale');console.log('OCR active word help matches copied sources and course links.');}
else{writeFileSync(path,output);console.log('Generated OCR active word help.');}
