(() => {
 'use strict';
 const {concept,challenge}=window.OcrLungsCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup');
 for(let i=0;i<concept.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of concept.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}if(i===2){const photo=document.createElement('div');photo.innerHTML=window.ALevelLessonPhotos.render('a3','lungs',1);section.append(photo);}if(i===0){const art=document.createElement('div');art.innerHTML=window.ALevelExchangeExtraFigures.render('a3','lungs',0);section.append(art);}notes.append(section);}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a3',concept:'lungs',visible:true,sectional:true});
 const pilot=window.NarajosLearningPilot.create({practicalId:'ocr-lungs-challenge',pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr-a.biology.module3.lungs.challenge.v1.',tasks:challenge.tasks,previousTask:challenge.previousTask,singleReteach:true,routeInfo:{challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:challenge.ids[0]}},invalidNumberMessage:()=> 'Enter a number, without units.',targetedTeaching:()=>challenge.teaching,reteachTarget:()=>challenge.ids[0]});
 let unmount=()=>{};
 function mount(route,task){if(route==='revise'){location.assign('/ocr-biology-a/module3/lungs/revise/?lesson=lungs#lesson-a3-lungs');return;}unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));if(route==='challenge'){unmount=pilot.mount(host,{route:'challenge',task:task||null});host.querySelector('.osm-routes')?.remove();}else window.OcrLessonChecks.page(host,notes);}
 function openHash(){if(location.hash.startsWith('#ocr-lungs-challenge?')){const p=new URLSearchParams(location.hash.split('?')[1]||'');mount('challenge',p.get('task'));}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='challenge'){const hash='#ocr-lungs-challenge?route=challenge&task='+challenge.ids[0];if(location.hash===hash)mount('challenge',challenge.ids[0]);else location.hash=hash;}else{if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}}));
 window.addEventListener('hashchange',openHash);if(location.hash.startsWith('#ocr-lungs-challenge?'))openHash();else mount('learn');
})();
