import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/transcription-source.json','utf8')).sourceCommit;
const files=['public/alevel/gene-expression.css','public/alevel/gene-expression-learn/activity.js','public/alevel/gene-expression-challenge/activity.js','public/alevel/gene-expression-challenge/lessons.js','public/alevel/gene-expression-pilot.js','public/alevel/independent-practice/gene-expression-evidence/index.html','public/alevel/independent-practice/gene-expression-evidence/marking.js','public/alevel/catchup-figures.js','public/alevel/lesson-animations.js','public/assets/lesson-animation.js','public/alevel/catchup-genetics-figures.js','public/alevel/catchup-foundation-gene-figures.js','public/assets/independent-practice.js','public/assets/independent-practice.css','public/assets/learning-feedback.js','public/assets/learning-feedback.css'];
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:revision,files:{}};
for(const source of files){const data=execFileSync('git',['show',`${revision}:${source}`]);const copy='data/ocr-biology-a/module2/source-code/gene-expression-support/'+source.slice('public/'.length);manifest.files[source]={copy,sha256:createHash('sha256').update(data).digest('hex')};if(process.argv.includes('--verify'))assert.deepEqual(readFileSync(copy),data,`${copy} differs`);else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}}
const path='data/ocr-biology-a/module2/gene-expression-support-source.json',contents=JSON.stringify(manifest,null,2)+'\n';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Gene expression linked activities: ${files.length} original AQA practical and supporting files ${process.argv.includes('--verify')?'verified':'copied'}.`);
