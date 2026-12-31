(() => {
 'use strict';
 const {concept,takeHome}=window.OcrProteinsCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup'),take=document.getElementById('take-home');
 for(const text of takeHome){const li=document.createElement('li');li.textContent=text;take.append(li);}
 // The AQA catch-up renderer groups source key ideas in pairs and renders the
 // original A-level figure modules for each group. The copied content is adapted
 // separately in the OCR review; the source modules are left untouched.
 for(let i=0;i<concept.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of concept.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}const visuals=document.createElement('div');visuals.innerHTML=(window.ALevelCatchupFigures?.render('a1','proteins',i/2)||'')+(window.ALevelBiomoleculeExtraFigures?.render('a1','proteins',i/2)||'')+(window.ALevelProteinDetail?.render('a1','proteins',i/2)||'');section.append(visuals);notes.append(section);}
 const additional=window.KeystoneCatchupVisuals?.render('a1','proteins')||'';if(additional)notes.insertAdjacentHTML('beforeend',additional);
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a1',concept:'proteins',visible:true,sectional:true});
 const challenge=window.OcrCellChallenge,previousTask={};
 for(const [id,task] of Object.entries(challenge.tasks))if(task.next)previousTask[task.next]=id;
 const pilot=window.NarajosLearningPilot.create({practicalId:'ocr-proteins-challenge',pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr-a.biology.module2.proteins.challenge.v1.',tasks:challenge.tasks,previousTask,singleReteach:true,routeInfo:{challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:challenge.first}},invalidNumberMessage:()=> 'Enter a number, without units.',targetedTeaching:()=>challenge.teaching,reteachTarget:()=>challenge.first});
 let unmount=()=>{};function mount(route,task){if(route==='revise'){location.assign('/ocr-biology-a/cells/revise/?lesson=proteins#lesson-a1-proteins');return;}unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));if(route==='challenge'){unmount=pilot.mount(host,{route:'challenge',task:task||null});host.querySelector('.osm-routes')?.remove();}else{window.OcrLessonChecks.page(host,notes);}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='challenge'){const hash=`#ocr-proteins-challenge?route=challenge&task=${challenge.first}`;if(location.hash===hash)mount('challenge',challenge.first);else location.hash=hash;}else{if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}}));document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 function fromHash(){if(!location.hash.startsWith('#ocr-proteins-challenge?'))return;const params=new URLSearchParams(location.hash.split('?')[1]||'');mount('challenge',params.get('task'));}window.addEventListener('hashchange',fromHash);if(location.hash.startsWith('#ocr-proteins-challenge?'))fromHash();else mount('learn');
})();
