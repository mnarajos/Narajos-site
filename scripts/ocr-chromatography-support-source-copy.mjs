import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/chromat-source.json','utf8')).sourceCommit;
const files=['public/alevel/questions/a5.js','public/alevel/lesson-challenges/topic5.js','public/alevel/chromatography-pilot.js','public/alevel/catchup-practicals-figures.js','public/alevel/chromatography/index.html','public/alevel/practical-chromatography.js','public/alevel/required-practicals.js','public/alevel/required-practicals.css','public/alevel/practical-route-shell.css','public/assets/required-practicals/rp7-leaf-chromatogram.webp','public/assets/required-practicals/rp7-tlc.svg','public/assets/sim-help.js','public/assets/sim-help.css','public/assets/learning-feedback.js','public/assets/learning-feedback.css'];
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:revision,files:{}};
for(const source of files){const data=execFileSync('git',['show',`${revision}:${source}`]);const copy='data/ocr-biology-a/module2/source-code/chromatography-support/'+source.slice('public/'.length);manifest.files[source]={copy,sha256:createHash('sha256').update(data).digest('hex')};if(process.argv.includes('--verify'))assert.deepEqual(readFileSync(copy),data,`${copy} differs`);else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}}
const path='data/ocr-biology-a/module2/chromatography-support-source.json',contents=JSON.stringify(manifest,null,2)+'\n';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Chromatography linked activities: ${files.length} original AQA practical and supporting files ${process.argv.includes('--verify')?'verified':'copied'}.`);
