import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
for(const {module,id,changed} of [{module:'module5',id:'homeo',changed:[0,2,4,5,7,8,9,10,11]},{module:'module6',id:'biomass',changed:[0,3,4,7,9,10,12]}]){
 const source=read(`data/ocr-biology-a/${module}/${id}-source.json`),draft=read(`data/ocr-biology-a/${module}/${id}-review.json`),original=[...source.revise,...source.photoQuestions];
 assert.equal(draft.status,'working-copy-not-for-learner-display');assert.equal(draft.sourceCommit,source.sourceCommit);
 assert.equal(draft.questions.length,original.length+(id==='biomass'?2:1));assert.equal(draft.questionEvidence.length,draft.questions.length);
 assert.deepEqual(draft.questions.slice(0,original.length).map(q=>q.t),original.map(q=>q.t));
 for(let i=0;i<original.length;i++)if(!changed.includes(i))assert.deepEqual(draft.questions[i],original[i],`${id} source question ${i+1}`);
 assert.deepEqual(draft.photos,source.photos);assert.deepEqual(draft.challenge.ids,source.challenge.ids);assert.deepEqual(Object.keys(draft.challenge.tasks),Object.keys(source.challenge.tasks));
 for(const task of source.challenge.ids)assert.equal(draft.challenge.tasks[task].kind,source.challenge.tasks[task].kind);
 assert.equal(draft.challengeEvidence.length,source.challenge.ids.length);assert(draft.remaining.length);
 if(id==='biomass'){
   assert.match(JSON.stringify(draft.concept.key),/living and\/or dead/);
   assert.match(draft.questions.at(-1).q,/keeping farm animals warm/i);
 }
 console.log(`${id}: original question positions and seven Challenge tasks preserved; OCR review remains open.`);
}
