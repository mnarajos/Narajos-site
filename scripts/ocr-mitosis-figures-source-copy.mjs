import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/mitosis-source.json','utf8')).sourceCommit;
const files=['public/alevel/catchup-gene-techniques.js','public/alevel/catchup-mitosis-cancer.js','public/alevel/catchup-viral-assembly.js','public/alevel/lesson-photos.js','public/alevel/catchup-cell-figures.js'];
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:revision,files:{}};
for(const source of files){const data=execFileSync('git',['show',`${revision}:${source}`]);const copy='data/ocr-biology-a/module2/source-code/mitosis-figures/'+source.slice('public/'.length);manifest.files[source]={copy,sha256:createHash('sha256').update(data).digest('hex')};if(process.argv.includes('--verify'))assert.deepEqual(readFileSync(copy),data,`${copy} differs`);else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}}
const path='data/ocr-biology-a/module2/mitosis-figures-source.json',contents=JSON.stringify(manifest,null,2)+'\n';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Mitosis original figure modules: ${files.length} original AQA practical and supporting files ${process.argv.includes('--verify')?'verified':'copied'}.`);
