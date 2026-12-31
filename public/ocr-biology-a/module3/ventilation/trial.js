(() => {
 'use strict';
 const {concept,extraConcept,challenge,spirometryPractice}=window.OcrVentilationCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup');
 for(const item of [concept,extraConcept])for(let i=0;i<item.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of item.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}const art=document.createElement('div');art.innerHTML=(window.ALevelCatchupFigures?.render('a3',item.id,i/2)||'')+(window.ALevelExchangeDiseaseFigures?.render('a3',item.id,i/2)||'');section.append(art);notes.append(section);}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a3',concept:'ventilation',visible:true,sectional:true});
 function makePilot(data,id){return window.NarajosLearningPilot.create({practicalId:id,pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr-a.biology.module3.ventilation.'+id+'.v1.',tasks:data.tasks,previousTask:data.previousTask,singleReteach:true,routeInfo:{challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:data.ids[0]}},invalidNumberMessage:()=> 'Enter a number, without units.',targetedTeaching:()=>data.teaching,reteachTarget:()=>data.ids[0]});}
 const pilot=makePilot(challenge,'ocr-ventilation-challenge'),extra=makePilot(spirometryPractice,'ocr-ventilation-data');
 let unmount=()=>{};
 function mount(route,task){
  if(route==='revise'){location.assign('/ocr-biology-a/module3/ventilation/revise/?lesson=ventilation#lesson-a3-ventilation');return;}
  unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===(route==='practice'?'challenge':route))));
  if(route==='challenge'||route==='practice'){unmount=(route==='practice'?extra:pilot).mount(host,{route:'challenge',task:task||null});host.querySelector('.osm-routes')?.remove();}
  else{window.OcrLessonChecks.page(host,notes);const p=document.createElement('p');p.innerHTML='<a href="/ocr-biology-a/module3/ventilation/revise/?lesson=lungdata#lesson-a3-lungdata">Revise: spirometer data</a> · <a href="#ocr-ventilation-data?route=challenge&task='+spirometryPractice.ids[0]+'">Additional spirometry practice</a>';host.querySelector('.ocr-return').before(p);}
 }
 function openHash(){const which=location.hash.startsWith('#ocr-ventilation-challenge?')?'challenge':location.hash.startsWith('#ocr-ventilation-data?')?'practice':null;if(which){const p=new URLSearchParams(location.hash.split('?')[1]||'');mount(which,p.get('task'));}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='challenge'){const hash='#ocr-ventilation-challenge?route=challenge&task='+challenge.ids[0];if(location.hash===hash)mount('challenge',challenge.ids[0]);else location.hash=hash;}else{if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}}));
 document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 window.addEventListener('hashchange',openHash);if(location.hash.startsWith('#ocr-ventilation-'))openHash();else mount('learn');
})();
