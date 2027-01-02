(()=>{
 'use strict';
 const d=window.OcrModule4Lesson,host=document.getElementById('lesson');
 document.getElementById('lesson-heading').textContent=d.title;
 const notes=document.getElementById('catchup');
 for(const line of [...(d.sourceConcept?.key||[]),...(d.notes||[])]){if(!line)continue;const p=document.createElement('p');p.innerHTML=line;notes.append(p);}
 for(const line of d.takeHome){const li=document.createElement('li');li.textContent=line;document.getElementById('take-home').append(li);}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a3',concept:d.id,visible:true,sectional:true});
 const previousTask={};for(const[k,t]of Object.entries(d.tasks))if(t.next)previousTask[t.next]=k;
 const pilot=window.NarajosLearningPilot.create({practicalId:'ocr-module4-'+d.id,pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr.module4.'+d.id+'.v1.',tasks:d.tasks,previousTask,singleReteach:true,routeInfo:{learn:{title:'Learn',description:'Build the ideas, then apply them.',first:d.learnIds[0]},challenge:{title:'Challenge',description:'Apply the ideas to evidence.',first:d.challengeIds[0]}},targetedTeaching:(_r,id)=>d.tasks[id]?.teaching||'',reteachTarget:()=>d.learnIds[0]});
 let unmount=()=>{};
 function show(route,task){if(route==='revise'){location.assign(location.pathname+'revise/?lesson='+d.slug);return;}unmount();host.replaceChildren();for(const b of document.querySelectorAll('[data-route]'))b.setAttribute('aria-pressed',String(b.dataset.route===route));unmount=pilot.mount(host,{route,task});if(route==='learn'&&d.opening&&(!task||task===d.learnIds[0])){const p=document.createElement('p');p.className='ocr-opening-question';p.textContent=d.opening;host.prepend(p);}host.querySelector('.osm-routes')?.remove();}
 function open(){const p=new URLSearchParams(location.hash.split('?')[1]||'');show(p.get('route')==='challenge'?'challenge':'learn',p.get('task'));}
 for(const b of document.querySelectorAll('[data-route]'))b.addEventListener('click',()=>{if(b.dataset.route==='revise')show('revise');else{const h='#ocr-module4-'+d.id+'?route='+b.dataset.route;if(location.hash===h)open();else location.hash=h;}});
 window.addEventListener('hashchange',open);open();
 // Preserve all original guided-family practice as an additional way to work on the same content.
 if(d.family){const details=document.createElement('details'),summary=document.createElement('summary'),box=document.createElement('div');summary.textContent='Further guided practice';details.append(summary,box);host.after(details);let mounted=false;details.addEventListener('toggle',()=>{if(details.open&&!mounted){mounted=true;window.ALevelExamSkillsConfig={storageKey:'narajos.ocr.module4.'+d.id+'.guided.v1'};window.ALevelTeachingFamilies={[d.family.id]:d.family};window.ALevelExamSkills.mountCourseLesson(box,d.family);}});}
})();
