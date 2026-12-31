import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const snapshot=JSON.parse(readFileSync('data/ocr-biology-a/module2/model-cell-aqa-source.json','utf8'));
const extract=text=>{const c={window:{}};vm.runInNewContext(text,c);return JSON.parse(JSON.stringify(c.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a3-sav')));};
const entries=extract(execFileSync('git',['show',snapshot.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'}));
assert.deepEqual(entries,extract(readFileSync('public/alevel/vocabulary-topics-1-4.js','utf8')),'The shared source word help changed; review before adapting');
const sourcePath='data/ocr-biology-a/module2/model-cell-vocabulary-source.json';
const source=JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',sourceCommit:snapshot.sourceCommit,entries},null,2)+'\n';
let inherited;const c={window:{NarajosVocabularyEngine:{create(p){inherited=p.entries;return{append(){}}}}}};vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/vocabulary.js','utf8'),c);
const adapted=structuredClone(entries);for(const e of adapted){e.catchup='/ocr-biology-a/module2/model-cell/';e.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...e.sources.filter(x=>x.startsWith('https://openstax.org/'))];}
const all=JSON.parse(JSON.stringify(inherited)).concat(adapted);assert.equal(new Set(all.map(e=>e.id)).size,all.length);
const output=`// Copied AQA word help adapted for the hidden OCR model-cell lesson.\n(function(){\n  "use strict";\n  if(window.ocrSlug && window.ocrSlug!=="model-cell")return;\n  const entries=${JSON.stringify(all)};\n  const vocabulary=window.NarajosVocabularyEngine.create({entries,preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",dictionaryCards:false,catchupHref:href=>href});\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
const target='public/ocr-biology-a/module2/model-cell-vocabulary.js';
if(process.argv.includes('--verify')){assert.equal(readFileSync(sourcePath,'utf8'),source);assert.equal(readFileSync(target,'utf8'),output);}
else{writeFileSync(sourcePath,source);writeFileSync(target,output);}
console.log(`Model-cell word help: ${entries.length} copied AQA entries ${process.argv.includes('--verify')?'verified':'prepared'}.`);
