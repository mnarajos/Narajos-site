(() => {
 'use strict';
 const {concept,challenge}=window.OcrPhloemCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup');
 for(let i=0;i<concept.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of concept.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}const art=document.createElement('div');art.innerHTML=window.ALevelPhloemLoading.render('a3','phloem',i/2)+window.ALevelTransportFigures.render('a3','phloem',i/2)+window.ALevelPhloemTracer.render('a3','phloem',i/2);section.append(art);notes.append(section);}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a3',concept:'phloem',visible:true,sectional:true});
 const pilot=window.NarajosLearningPilot.create({practicalId:'ocr-phloem-challenge',pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr-a.biology.module3.phloem.challenge.v1.',tasks:challenge.tasks,previousTask:challenge.previousTask,singleReteach:true,routeInfo:{challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:challenge.ids[0]}},invalidNumberMessage:()=> 'Enter a number, without units.',targetedTeaching:()=>challenge.teaching,reteachTarget:()=>challenge.ids[0]});
 let unmount=()=>{};
 function mount(route,task){if(route==='revise'){location.assign('/ocr-biology-a/module3/phloem/revise/?lesson=phloem#lesson-a3-phloem');return;}unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));if(route==='challenge'){unmount=pilot.mount(host,{route:'challenge',task:task||null});host.querySelector('.osm-routes')?.remove();}else window.OcrLessonChecks.page(host,notes);}
 document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 function openHash(){if(location.hash==='#exam-traps'){window.ALevelExamTrapPanel.open();return;}if(location.hash.startsWith('#ocr-phloem-challenge?')){const p=new URLSearchParams(location.hash.split('?')[1]||'');mount('challenge',p.get('task'));}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='challenge'){const hash='#ocr-phloem-challenge?route=challenge&task='+challenge.ids[0];if(location.hash===hash)mount('challenge',challenge.ids[0]);else location.hash=hash;}else{if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}}));
 window.addEventListener('hashchange',openHash);if(location.hash==='#exam-traps'){mount('learn');openHash();}else if(location.hash.startsWith('#ocr-phloem-challenge?'))openHash();else mount('learn');
})();
