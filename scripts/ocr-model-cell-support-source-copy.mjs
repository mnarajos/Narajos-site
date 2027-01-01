import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';

// Preserve the source files already identified by the complete lesson snapshot.
// This is a hidden reference copy; adapting and mounting the lesson is separate work.
const snapshot=JSON.parse(readFileSync('data/ocr-biology-a/module2/model-cell-aqa-source.json','utf8'));
const verify=process.argv.includes('--verify');
const manifest={status:'unchecked-source-copy-not-for-learner-display',sourceCommit:snapshot.sourceCommit,files:{}};
for(const [source,expected] of Object.entries(snapshot.sourceFileHashes)){
  const data=execFileSync('git',['show',`${snapshot.sourceCommit}:${source}`]);
  const sha256=createHash('sha256').update(data).digest('hex');
  assert.equal(sha256,expected,`${source} no longer matches the pinned lesson snapshot`);
  const copy='data/ocr-biology-a/module2/source-code/model-cell-support/'+source.slice('public/'.length);
  manifest.files[source]={copy,sha256};
  if(verify)assert.deepEqual(readFileSync(copy),data,`${copy} differs from its source`);
  else{mkdirSync(dirname(copy),{recursive:true});writeFileSync(copy,data);}
}
const path='data/ocr-biology-a/module2/model-cell-support-source.json',contents=JSON.stringify(manifest,null,2)+'\n';
if(verify)assert.equal(readFileSync(path,'utf8'),contents);else writeFileSync(path,contents);
console.log(`Model-cell source support: ${Object.keys(manifest.files).length} pinned AQA files ${verify?'verified':'copied'}.`);
