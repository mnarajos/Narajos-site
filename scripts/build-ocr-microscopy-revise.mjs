import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {buildOcrRevisePrototype} from './ocr-revise-prototype.mjs';

// The standalone page is generated from the existing AQA question engine and
// the individually reviewed OCR microscopy copy. No other OCR bank is emitted.
const dir='public/ocr-biology-a/cells/revise/';
const result=buildOcrRevisePrototype({microscopyOnly:true});
const files={'index.html':result.html,'questions.js':result.questions,'photos.js':result.photoScript};
if(process.argv.includes('--verify')){
 for(const [name,contents] of Object.entries(files))assert.equal(readFileSync(dir+name,'utf8'),contents,`${dir+name} is stale; rebuild and review its changes`);
 console.log('Generated OCR microscopy Revise matches its source engine and reviewed bank.');
}else{
 mkdirSync(dir,{recursive:true});
 for(const [name,contents] of Object.entries(files))writeFileSync(dir+name,contents);
 console.log('Generated OCR microscopy Revise from the current source engine and reviewed bank.');
}
