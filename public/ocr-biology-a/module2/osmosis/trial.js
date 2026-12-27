(() => {
 'use strict';
 const {pilot:source,concept,takeHome}=window.OcrOsmosisCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup'),take=document.getElementById('take-home');
 for(const text of takeHome){const li=document.createElement('li');li.textContent=text;take.append(li);}
 for(const html of concept.key){const p=document.createElement('p');p.innerHTML=html;notes.append(p);}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a2',concept:'osmosis',visible:true,sectional:true});
 const teaching=source.targetedTeaching;
 const pilot=window.NarajosLearningPilot.create({...source,practicalId:'ocr-osmosis-pilot',pageHeadingId:'lesson-heading',topicHref:location.pathname,showTopicLink:false,storagePrefix:'narajos.ocr-a.biology.module2.osmosis.pilot.v1.',targetedTeaching:()=>teaching,targetedTeachingTitle:()=> 'Revisit water potential and osmosis',invalidNumberMessage:id=>id==='challenge-curve'?'Enter a number in mol dm⁻³, without a unit.':'Enter a signed number, without a unit or % sign.',reteachTarget:(id,route)=>route==='challenge'?'learn-movement':id==='learn-compare'?'learn-compare':'learn-movement'});
 let unmount=()=>{};
 function mount(route,task,returnTask,modeFrom,modeOverview){
  if(route==='questions'){location.assign('/ocr-biology-a/cells/revise/?lesson=osmosis#lesson-a2-osmosis');return;}
  if(!['learn','revise','challenge'].includes(route))route='learn';unmount();host.replaceChildren();
  document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));
  unmount=pilot.mount(host,{route,task:task||null,returnTask:returnTask||null,modeFrom:modeFrom||null,modeOverview:!!modeOverview});host.querySelector('.osm-routes')?.remove();
 }
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='questions'){mount(route);return;}const hash=`#ocr-osmosis-pilot?route=${route}&task=${source.routeInfo[route].first}`;if(location.hash===hash)mount(route,source.routeInfo[route].first);else location.hash=hash;}));
 document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 function fromHash(){if(!location.hash.startsWith('#ocr-osmosis-pilot?'))return;const p=new URLSearchParams(location.hash.split('?')[1]||'');mount(p.get('route')||'learn',p.get('task'),p.get('return'),p.get('from'),p.get('overview')==='1');}
 window.addEventListener('hashchange',fromHash);if(location.hash.startsWith('#ocr-osmosis-pilot?'))fromHash();else mount('learn');
})();
