import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';

const rows=[['microscopy','micro','a2micro'],['eukaryotic','euk','a2euk'],['prokaryotic','prok','a2prok']];
const clone=x=>JSON.parse(JSON.stringify(x));
for(const [slug,id,family] of rows){
 const snapshot=JSON.parse(readFileSync('data/ocr-biology-a/cells/'+slug+'-source.json','utf8'));
 assert.equal(snapshot.status,'unchecked-source-copy-not-for-learner-display');
 assert.match(snapshot.sourceCommit,/^[a-f0-9]{40}$/);
 const get=path=>execFileSync('git',['show',snapshot.sourceCommit+':'+path],{encoding:'utf8',stdio:['ignore','pipe','ignore']});
 const c={window:{}};let microscopy;
 c.window.NarajosLearningPilot={create(config){if(config.practicalId==='challenge-a2-micro')microscopy=config;return {mount(){}}}};
 c.window.ALevelAddQuestions=(topic,banks)=>{if(topic==='a2')c.banks=banks};
 for(const path of ['public/alevel/teaching-data.js','public/alevel/questions/a2.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic2.js','public/alevel/microscopy-evidence/learning.js','public/alevel/photo-questions.js'])vm.runInNewContext(get(path),c,{filename:path});
 const html=get('public/alevel/index.html'), start=html.indexOf(' {id:"'+id+'",title:'),finish=html.indexOf('\n  qs:[]},',start)+'\n  qs:[]}'.length;
 assert(start>=0&&finish>start,id+': concept boundaries');
 const concept=vm.runInNewContext('('+html.slice(start,finish)+')');
 const challenge=id==='micro'?{teaching:microscopy.targetedTeaching(),tasks:microscopy.tasks,first:microscopy.routeInfo.challenge.first}:c.window.ALevelLessonChallenges.set('a2',id);
 for(const [field,expected] of Object.entries({concept,teachingFamily:c.window.ALevelTeachingFamilies[family],revise:c.banks[id],challenge,examNotes:c.window.ALevelExamNotes['a2-'+id]||[],examTraps:c.window.ALevelExamTraps['a2-'+id]||[],takeHome:c.window.ALevelTakeHomeData['a2-'+id]||[]}))assert.deepEqual(snapshot[field],clone(expected),slug+': '+field+' differs from source snapshot');
 const photoQuestions=c.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(entry=>entry[0]==='a2-'+id).map(entry=>entry[1]);
 const photos=Object.fromEntries(photoQuestions.map(q=>{const name=q.fig.slice(6);return [name,c.window.ALEVEL_PHOTO_QUESTIONS.photos[name]];}));
 assert.deepEqual(snapshot.photoQuestions,clone(photoQuestions),slug+': photo questions differ from source');
 assert.deepEqual(snapshot.photos,clone(photos),slug+': photo credits or description differ from source');
 const page=readFileSync('public/ocr-biology-a/cells/'+slug+'/index.html','utf8');
 assert(page.includes('noindex, nofollow')&&page.includes('data-route=\"revise\"')&&!page.includes('Revise · In development'),slug+': hidden completed Revise route');
 assert(page.includes('data-route="challenge"'),slug+': checked Challenge route missing');
 console.log(slug+': source snapshot verified; '+snapshot.revise.length+' Revise questions and '+Object.keys(snapshot.challenge.tasks).length+' source Challenge tasks and '+snapshot.photoQuestions.length+' extra photo questions recorded.');
}
