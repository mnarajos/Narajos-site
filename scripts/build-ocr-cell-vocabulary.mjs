import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';

// Copy the existing lesson word help before adapting its course-specific links.
const sourcePath='data/ocr-biology-a/cells/vocabulary-source.json';
const outputPath='public/ocr-biology-a/cells/vocabulary.js';
const source=JSON.parse(readFileSync(sourcePath,'utf8'));
assert.equal(source.status,'source-copy-not-for-learner-display');
const original=execFileSync('git',['show',source.sourceCommit+':public/alevel/vocabulary-topics-1-4.js'],{encoding:'utf8'});
const context={window:{}};vm.runInNewContext(original,context);
const routes={'#catchup-a2-micro':'microscopy','#catchup-a2-euk':'eukaryotic','#catchup-a2-prok':'prokaryotic'};
const picked=context.window.ALevelVocabularyData.filter(entry=>routes[entry.catchup]);
assert.deepEqual(source.entries,JSON.parse(JSON.stringify(picked)),'Word-help source differs from its pinned AQA copy');
assert.equal(source.entries.length,27);
const entries=structuredClone(source.entries);
for(const entry of entries){
 entry.catchup='/ocr-biology-a/cells/'+routes[entry.catchup]+'/';
 entry.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...entry.sources.filter(url=>url.startsWith('https://openstax.org/'))];
 if(entry.id==='vesicle')entry.meaning='A small membrane-bound organelle that carries substances around the cell.';
 if(entry.id==='ribosome')entry.meaning='A small structure that uses the instructions in messenger RNA to join amino acids into a polypeptide.';
 if(entry.id==='capsid')entry.here='Some viruses have a lipid envelope; others do not.';
 if(['chitin','capsid','binary-fission'].includes(entry.id)){
  entry.status='additional';
  entry.here=(entry.here?entry.here+' ':'')+'Extension: this term is not explicitly named in OCR Biology A H420 section 2.1.1.';
 }
}
const output=`// Generated from the copied AQA cell word help and checked for OCR Biology A.\n(function(){\n  "use strict";\n  const entries=${JSON.stringify(entries)};\n  const vocabulary=window.NarajosVocabularyEngine.create({\n    entries, preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",\n    dictionaryCards:false, catchupHref:href=>href\n  });\n  window.NarajosVocabulary={append:vocabulary.append};\n  window.ALevelVocabulary=vocabulary;\n})();\n`;
if(process.argv.includes('--verify')){assert.equal(readFileSync(outputPath,'utf8'),output,'OCR cell word help is stale');console.log('OCR cell word help matches the copied source and reviewed course adaptations.');}
else{writeFileSync(outputPath,output);console.log('Generated 27 OCR cell word-help entries.');}
