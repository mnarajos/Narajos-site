import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/membrane-vocabulary-source.json','utf8'));
assert.equal(source.status,'source-copy-not-for-learner-display');
const group=text=>{const c={window:{}};vm.runInNewContext(text,c);return JSON.parse(JSON.stringify(c.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a2-membrane')));};
const original=execFileSync('git',['show',source.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'});
assert.deepEqual(source.entries,group(original),'Membrane word-help source differs from its pinned copy');
assert.deepEqual(source.entries,group(readFileSync('public/alevel/vocabulary-topics-1-4.js','utf8')),'AQA membrane word help changed; review the OCR copy');
assert.equal(source.entries.length,6);
let inherited;const context={window:{NarajosVocabularyEngine:{create(profile){inherited=profile.entries;return {append(){}};}}}};
vm.runInNewContext(readFileSync('public/ocr-biology-a/cells/vocabulary.js','utf8'),context);
const entries=JSON.parse(JSON.stringify(inherited)).concat(structuredClone(source.entries));
for(const entry of entries.slice(-source.entries.length)){
 entry.catchup='/ocr-biology-a/module2/membranes/';
 entry.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...entry.sources.filter(url=>url.startsWith('https://openstax.org/'))];
 if(entry.id==='partially-permeable'){
  entry.meaning='A boundary that lets some substances pass through more easily than others.';
  entry.example='A cell membrane is partially permeable because it allows some substances, such as water, to pass through easily.';
 }
}
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length,'Duplicate OCR vocabulary IDs');
const output=`// Generated from copied AQA cell and membrane word help, adapted for OCR Biology A.\n(function(){\n  "use strict";\n  if(window.ocrSlug && window.ocrSlug!=="membranes")return;\n  const entries=${JSON.stringify(entries)};\n  const vocabulary=window.NarajosVocabularyEngine.create({\n    entries, preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",\n    dictionaryCards:false, catchupHref:href=>href\n  });\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
const path='public/ocr-biology-a/module2/vocabulary.js';
if(process.argv.includes('--verify')){assert.equal(readFileSync(path,'utf8'),output,'OCR membrane word help is stale');console.log('OCR membrane word help matches its source and course adaptations.');}
else{writeFileSync(path,output);console.log('Generated OCR membrane word help with the copied cell terms.');}
