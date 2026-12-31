import assert from 'node:assert/strict';import {readFileSync,writeFileSync} from 'node:fs';import {execFileSync} from 'node:child_process';import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/meiosisvar-source.json','utf8'));
const group=text=>{const c={window:{}};vm.runInNewContext(text,c);return JSON.parse(JSON.stringify(c.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a4-meiosisvar')))};
assert.deepEqual(source.vocabulary,group(execFileSync('git',['show',source.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'})));
assert.deepEqual(source.vocabulary,group(readFileSync('public/alevel/vocabulary-topics-1-4.js','utf8')),'AQA meiosis variation word help changed; review OCR copy');
let inherited;const c={window:{ocrSlug:'meiosis',NarajosVocabularyEngine:{create(p){inherited=p.entries;return{append(){}}}}}};vm.runInNewContext(readFileSync('public/ocr-biology-a/module2/meiosis-vocabulary.js','utf8'),c);
const additions=structuredClone(source.vocabulary);for(const e of additions){e.catchup='/ocr-biology-a/module2/meiosis-variation/';e.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...e.sources.filter(url=>url.startsWith('https://openstax.org/'))];}
const crossing=additions.find(e=>e.id==='crossing-over');
assert(crossing,'Missing copied crossing-over term');
crossing.meaning='Exchange of corresponding sections of DNA between non-sister chromatids of homologous chromosomes during meiosis.';
crossing.sources.push('https://www.ocr.org.uk/Images/643553-mark-scheme-biological-diversity.pdf');
const entries=JSON.parse(JSON.stringify(inherited)).concat(additions);assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
const output=`// Generated from copied AQA cell, transport and meiosis-variation word help.\n(function(){\n  "use strict";\n  if(window.ocrSlug && window.ocrSlug!=="meiosis-variation")return;\n  const entries=${JSON.stringify(entries)};\n  const vocabulary=window.NarajosVocabularyEngine.create({entries,preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",dictionaryCards:false,catchupHref:href=>href});\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
const path='public/ocr-biology-a/module2/meiosis-variation-vocabulary.js';if(process.argv.includes('--verify')){assert.equal(readFileSync(path,'utf8'),output,'OCR meiosis variation word help is stale');console.log('OCR meiosis variation word help matches copied sources and course links.');}else{writeFileSync(path,output);console.log('Generated OCR meiosis variation word help.');}
