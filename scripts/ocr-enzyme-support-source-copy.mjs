import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/enzfactors-source.json','utf8')).sourceCommit;
const files=['public/alevel/enzyme-rate/index.html','public/alevel/enzyme-rate/colorimeter/index.html','public/alevel/enzyme-rate-evidence/learning.js','public/alevel/enzyme-rate-evidence/learning.css','public/alevel/polymer-specificity/learning.js','public/alevel/polymer-specificity/learning.css','public/alevel/independent-practice/enzyme-rate-evidence/index.html','public/alevel/independent-practice/enzyme-rate-evidence/marking.js','public/alevel/independent-practice/polymer-evidence/index.html','public/alevel/independent-practice/polymer-evidence/marking.js','public/assets/fractions.js','public/assets/sim-help.js','public/assets/sim-help.css','public/assets/independent-practice.js','public/assets/independent-practice.css','public/assets/learning-feedback.js','public/assets/learning-feedback.css'];
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:revision,files:{}};
for(const source of files){const data=execFileSync('git',['show',`${revision}:${source}`]);const copy='data/ocr-biology-a/module2/source-code/enzyme-support/'+source.slice('public/'.length);manifest.files[source]={copy,sha256:createHash('sha256').update(data).digest('hex')};if(process.argv.includes('--verify'))assert.deepEqual(readFileSync(copy),data,`${copy} differs`);else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}}
const path='data/ocr-biology-a/module2/enzyme-support-source.json',contents=JSON.stringify(manifest,null,2)+'\n';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Enzyme investigation and linked activities: ${files.length} original AQA practical and supporting files ${process.argv.includes('--verify')?'verified':'copied'}.`);
