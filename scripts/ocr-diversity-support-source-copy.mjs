import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/mitosis-source.json','utf8')).sourceCommit;
const files=['public/alevel/questions/a4.js','public/alevel/questions/a8.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic4.js','public/alevel/lesson-challenges/topic8.js','public/alevel/catchup-genetics-figures.js','public/alevel/catchup-gene-techniques.js','public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/stem-cell-evidence/challenge.js','public/alevel/independent-practice/stem-cell-evidence/index.html','public/alevel/independent-practice/stem-cell-evidence/marking.js','public/assets/independent-practice.js','public/assets/independent-practice.css'];
assert.equal(readFileSync('data/ocr-biology-a/module2/source-code/alevel-index.html','utf8'),execFileSync('git',['show',`${revision}:public/alevel/index.html`],{encoding:'utf8'}));
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:revision,files:{}};
for(const source of files){const data=execFileSync('git',['show',`${revision}:${source}`]);const copy='data/ocr-biology-a/module2/source-code/diversity-support/'+source.slice('public/'.length);manifest.files[source]={copy,sha256:createHash('sha256').update(data).digest('hex')};if(process.argv.includes('--verify'))assert.deepEqual(readFileSync(copy),data,`${copy} differs`);else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}}
const path='data/ocr-biology-a/module2/diversity-support-source.json',contents=JSON.stringify(manifest,null,2)+'\n';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Meiosis and stem-cell source materials: ${files.length} original AQA practical and supporting files ${process.argv.includes('--verify')?'verified':'copied'}.`);
