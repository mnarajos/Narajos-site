import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import path from 'node:path';
const verify=process.argv.includes('--verify'),base='data/ocr-biology-a/module4/',manifestPath=base+'disease-source.json';
const revision=fs.existsSync(manifestPath)?JSON.parse(fs.readFileSync(manifestPath)).sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const sourceFiles=['index.html','teaching-data.js','questions/a2.js','lesson-challenges/engine.js','lesson-challenges/topic2.js','catchup-figures.js','catchup-immunity-figures.js','immunity/learning.js','immunity/learning.css','photo-questions.js','take-home-data-1.js','vocabulary-topics-1-4.js','lesson-hub.js','independent-practice/immunity-evidence/index.html','independent-practice/immunity-evidence/marking.js'];
const source={},files={};
function put(p,s){if(verify)assert.equal(fs.readFileSync(p,'utf8'),s,p+' is stale');else{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s);}}
for(const f of sourceFiles){const p='public/alevel/'+f,s=execFileSync('git',['show',revision+':'+p],{encoding:'utf8',maxBuffer:20e6});source[f]=s;const target=base+'disease-source-code/'+f;const snapshot=s.replace(/[ \t]+$/gm,'');put(target,snapshot);files[p]={copy:target,sha256:createHash('sha256').update(snapshot).digest('hex'),originalSha256:createHash('sha256').update(s).digest('hex')};}
let pilots=[];const ctx={window:{NarajosLearningPilot:{create:o=>{pilots.push(o);return{mount(){}}}}}};
ctx.window.ALevelAddQuestions=(topic,q)=>{if(topic==='a2')ctx.questions=q;};
for(const f of ['teaching-data.js','questions/a2.js','lesson-challenges/engine.js','lesson-challenges/topic2.js','catchup-figures.js','catchup-immunity-figures.js','photo-questions.js','take-home-data-1.js','vocabulary-topics-1-4.js','immunity/learning.js'])vm.runInNewContext(source[f],ctx,{filename:f});
const plain=x=>JSON.parse(JSON.stringify(x));
const copies={};
for(const id of ['cellmed','humoral','vaccines']){
 const start=source['index.html'].indexOf(` {id:"${id}",title:`),end=source['index.html'].indexOf('\n  qs:[]},',start);assert(start>=0&&end>start,id);
 const concept=vm.runInNewContext('('+source['index.html'].slice(start,end+'\n  qs:[]}'.length)+')');
 const pilot=pilots.find(p=>p.practicalId==='immunity-'+id);assert(pilot,id);
 copies[id]=plain({concept,family:ctx.window.ALevelTeachingFamilies['a2'+id]||null,pilot:{tasks:pilot.tasks,routeInfo:pilot.routeInfo},questions:ctx.questions[id],photos:ctx.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]==='a2-'+id).map(q=>q[1]),takeHome:ctx.window.ALevelTakeHomeData['a2-'+id]||[],vocabulary:ctx.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a2-'+id)});
}
put(manifestPath,JSON.stringify({sourceCommit:revision,snapshotNormalisation:'Trailing whitespace only; original SHA-256 retained separately.',files,copies},null,2)+'\n');
const spec='https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf';
const local=JSON.parse(fs.readFileSync(base+'disease-content-draft.json'));
const extra=JSON.parse(fs.readFileSync(base+'immune-additions-draft.json'));
const teachings=JSON.parse(fs.readFileSync(base+'immune-reteach-draft.json'));
const all={...local,...extra};
const htmlTemplate=fs.readFileSync('public/ocr-biology-a/module4/phagocytosis/index.html','utf8');
const reviseTemplate=fs.readFileSync('public/ocr-biology-a/module3/carbon-dioxide-transport/revise/index.html','utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const cardsDraft=[];
for(const[slug,d]of Object.entries(all)){
 const id=slug.replaceAll('-',''),src=copies[slug],tasks={},questions=src?[...src.questions,...src.photos]:[],key=src?[...src.concept.key]:[];
 if(src)for(const[k,v]of Object.entries(src.pilot.tasks)){tasks[k]=structuredClone(v);assert(teachings[k],k+' needs Reteach');tasks[k].teaching='<p>'+teachings[k]+'</p>';}
 if(tasks['hu-variable']){tasks['hu-variable'].intro=tasks['hu-variable'].intro.replace('two different clones','two different clones of the same antibody class');tasks['hu-variable'].correct=tasks['hu-variable'].correct.replace('The constant region is the same.','Within an antibody class, the constant region has the same general structure.');}for(const [k,t] of Object.entries(tasks)){if(t.kind==='number')t.hints=[k==='cm-rounds'?'Track how the number changes in one division.':k==='hu-ratio'?'Compare the two peak heights using division.':k==='cm-rate'?'Find the difference between the two rejection percentages.':'Compare the fall with the starting number.'];}
 const learnIds=Object.keys(tasks).filter(k=>tasks[k].route==='learn'),challengeIds=Object.keys(tasks).filter(k=>tasks[k].route==='challenge');
 for(const [i,c]of d.cards.entries()){
  const tid='ocr-'+id+'-learn-'+i;key.push(c.text);assert.equal(c.feedback.length,c.options.length);assert.equal(c.feedback[c.answer],null);
  tasks[tid]={route:'learn',title:c.title,intro:'<p>'+c.text+'</p>',prompt:c.question,kind:'choice',choices:c.options.map((v,j)=>[String(j),v]),answer:String(c.answer),hints:['Use the relationship explained above.'],teaching:'<p>'+c.why+'</p>',correct:c.why,retry:'Compare the options with the explanation.',model:c.options[c.answer],next:null};learnIds.push(tid);
  questions.push({t:'mcq',tier:'F',q:c.question,opts:c.options,a:c.answer,fb:c.feedback,why:c.why});
 }
 for(const[i,a]of d.applications.entries()){
  const tid='ocr-'+id+'-apply-'+i;tasks[tid]={route:'challenge',title:'Apply the ideas',intro:'',prompt:a[0],kind:'written',hints:['Link the evidence to the biological mechanism.'],teaching:'<p>'+a[2]+'</p>',criteria:'<ul>'+a[1].split(/(?<=[.!?]) +/).map(s=>'<li>'+s+'</li>').join('')+'</ul>',model:'<ul>'+a[1].split(/(?<=[.!?]) +/).map(s=>'<li><strong>'+s+'</strong></li>').join('')+'</ul>',next:null};challengeIds.push(tid);
 }
 if(d.opening){const k='ocr-'+id+'-return';tasks[k]={route:'learn',title:'Return to the opening question',intro:'',prompt:d.opening,kind:'written',hints:['Connect the explanation to the original situation.'],teaching:'<p>'+d.openingAnswer+'</p>',model:'<ul><li><strong>'+d.openingAnswer+'</strong></li></ul>',next:null};learnIds.push(k);}assert(learnIds.length&&challengeIds.length&&questions.length);
 for(const ids of [learnIds,challengeIds])ids.forEach((k,i)=>{tasks[k].next=ids[i+1]||null});
 const concept={id,title:d.title,spec:'OCR H420 '+d.spec,needs:[],key,gate:d.objective||'Use the biological mechanism to explain the evidence.',st:2};
 const entries=src?src.vocabulary.map(v=>({...v,catchup:'/ocr-biology-a/module4/'+slug+'/',sources:[spec],topics:[3]})):[];
 for(const[term,meaning]of Object.entries(d.terms)){if(!entries.some(e=>e.term.toLowerCase()===term.toLowerCase()))entries.push({id:term.toLowerCase().replace(/[^a-z0-9]+/g,'-'),term,meaning,variants:[],topics:[3],prerequisites:[],status:'core',support:'selective',catchup:'/ocr-biology-a/module4/'+slug+'/',sources:[spec]});cardsDraft.push({course:'ocr-biology-a-h420',lesson:slug,answer:term,clue:meaning,status:'draft-for-review-no-id-allocated'});}
 const data={id,slug,title:d.title,spec:d.spec,tasks,learnIds,challengeIds,concept,family:src?.family?JSON.parse(JSON.stringify(src.family).replaceAll('The constant region is the same.','Within an antibody class, the constant region has the same general structure.').replaceAll('The constant region is the same in different antibodies.','The constant region is not what makes antigen binding specific.')):null,takeHome:d.cards.slice(0,3).map(c=>c.text),sourceConcept:src?.concept||null,notes:d.cards.map(c=>c.text),opening:d.opening||null};
 const root='public/ocr-biology-a/module4/'+slug+'/';
 put(root+'lesson.js','window.OcrModule4Lesson='+JSON.stringify(data,null,2)+';\n');
 let html=htmlTemplate.replaceAll('/module4/phagocytosis/','/module4/'+slug+'/').replaceAll('Antigens and phagocytosis',d.title).replaceAll('Explore phagocytosis in OCR Biology A.','Study '+d.title+' in OCR Biology A.').replace('<script src="blood-figure.js"></script>','').replace('<script src="challenge.js"></script>','').replace('<script src="trial-config.js"></script>','').replace('<script src="/alevel/exam-skills.js"></script>','');
 html=html.replace(/<p><a href="https:\/\/www.youtube.com\/watch\?v=GTbqp5La8ls">[^<]*<\/a><\/p>/,'');
 html=html.replace('</head>','<link rel="stylesheet" href="/alevel/immunity/learning.css"></head>');
 html=html.replace('<div id="lesson">','<p><a href="/ocr-biology-a/module4/immunity-practice/">Independent practice: immune evidence</a></p><div id="lesson">');
 if(src?.family)html=html.replace('<script src="trial.js"></script>','<script src="/alevel/exam-skills.js"></script><script src="trial.js"></script>');
 put(root+'index.html',html);
 put(root+'trial.js',fs.readFileSync('scripts/templates/ocr-module4-trial.js','utf8'));
 put(root+'vocabulary.js','(()=>{const v=window.NarajosVocabularyEngine.create({entries:'+JSON.stringify(entries)+',preferenceKey:"narajos.ocr.module4.words.v1",dictionaryCards:false,catchupHref:x=>x});window.ALevelVocabulary=v;window.NarajosVocabulary={append:v.append};})();\n');
 let revise=reviseTemplate.replaceAll('carbon-dioxide-transport',slug).replaceAll('carbontransport',id).replaceAll('/module3/'+slug+'/','/module4/'+slug+'/').replaceAll('Carbon dioxide transport',d.title).replaceAll('narajos-ocr-module3-','narajos-ocr-module4-');
 revise=revise.replace('</head>','<script defer>document.addEventListener("DOMContentLoaded",()=>{document.getElementById("ocr-course-label").textContent='+JSON.stringify('OCR Biology A · '+d.title+' · Revise')+';});</script></head>');put(root+'revise/index.html',revise);
 put(root+'revise/questions.js','window.OcrPrototypeConcepts={};window.OcrExtraConcepts='+JSON.stringify({[id]:concept})+';window.ALevelAddQuestions("a3",'+JSON.stringify({[id]:questions})+');\n');
 // Keep all copied source photographs and their credits.
 put(root+'revise/photos.js','window.ALEVEL_PHOTO_QUESTIONS='+JSON.stringify({photos:ctx.window.ALEVEL_PHOTO_QUESTIONS.photos,questions:[]})+';\n');
 console.log(slug+': '+learnIds.length+' Learn, '+questions.length+' Revise, '+challengeIds.length+' Challenge');
}
for(const name of ['index.html','marking.js']){
 let s=source['independent-practice/immunity-evidence/'+name].replaceAll('/alevel/independent-practice/immunity-evidence/','/ocr-biology-a/module4/immunity-practice/').replaceAll('href="/alevel/"','href="/ocr-biology-a/"').replaceAll('href="/alevel/#topic-a2"','href="/ocr-biology-a/#module-4"').replaceAll('← Topic 2: Cells','← Module 4: Biodiversity, evolution and disease').replaceAll('AQA A-level Biology','OCR A-level Biology A').replaceAll('AQA A-level','OCR A-level').replaceAll('narajos.alevel.','narajos.ocr.module4.').replaceAll("id: 'alevel/immunity-evidence'","id: 'ocr-biology-a/module4/immunity-practice'");
 s=s.replaceAll('/alevel/#catchup-a2-phago','/ocr-biology-a/module4/phagocytosis/').replaceAll('/alevel/#topic-a2','/ocr-biology-a/#module-4').replaceAll('Return to Topic 2: Cells','Return to Module 4').replaceAll('/alevel/#immunity-humoral?route=challenge','/ocr-biology-a/module4/humoral/#ocr-module4-humoral?route=challenge');for(const id of ['cellmed','humoral','vaccines'])s=s.replaceAll('/alevel/#catchup-a2-'+id,'/ocr-biology-a/module4/'+id+'/');
 if(name==='index.html')s=s.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="robots" content="noindex, nofollow">');put('public/ocr-biology-a/module4/immunity-practice/'+name,s);
}
put(base+'flashcards-draft.json',JSON.stringify(cardsDraft,null,2)+'\n');
console.log('Module 4 draft '+(verify?'verified':'built')+'; no course-front or dictionary publication changes.');
