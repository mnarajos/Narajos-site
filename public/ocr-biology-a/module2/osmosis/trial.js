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
  if(route==='learn'){unmount=()=>{};window.OcrLessonChecks.page(host,notes);}
  else{unmount=pilot.mount(host,{route,task:task||null,returnTask:returnTask||null,modeFrom:modeFrom||null,modeOverview:!!modeOverview});host.querySelector('.osm-routes')?.remove();}
  // Keep the shared videos and adapt their explanatory text for this OCR copy.
  const captions={
   'osmosis-utube-ks5':['Water molecules move both ways through the membrane, with net movement from higher to lower water potential. In this model the solute cannot cross the membrane.','In this model, water crosses a partially permeable membrane in both directions, with net movement from the dilute solution on the left to the concentrated solution on the right. The levels change until equilibrium is reached; the illustrated solute cannot cross.'],
   'osmosis-red-blood-cells-ks5':['Water moves across the cell membrane by osmosis. A red blood cell can shrink in a solution with lower water potential. In a solution with higher water potential it can swell and, if enough water enters, burst.','Three simulated red blood cells are in different solutions. The cell in the lower water potential solution shrinks; the cell with equal water potential stays the same size; the cell in the higher water potential solution swells and bursts. A real cell need not burst unless enough water enters.'],
   'osmosis-plant-cells-ks5':['A plant cell can lose water and become flaccid or plasmolysed in a solution with lower water potential. In a solution with higher water potential it can gain water and become turgid; its cell wall resists expansion.','Three simulated plant cells are in different solutions. The cell in the lower water potential solution loses water and becomes plasmolysed; the cell with equal water potential stays the same; the cell in the higher water potential solution gains water and becomes turgid. The cell wall resists expansion.']
  };
  host.querySelectorAll('lesson-animation').forEach(el=>{const entry=captions[el.getAttribute('resource')];if(!entry)return;const caption=el.querySelector('figcaption'),description=el.querySelector('[id$="-description"]');if(caption)caption.textContent=entry[0];if(description)description.textContent=entry[1];});
 }
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='questions'){mount(route);return;}const hash=`#ocr-osmosis-pilot?route=${route}&task=${source.routeInfo[route].first}`;if(location.hash===hash)mount(route,source.routeInfo[route].first);else location.hash=hash;}));
 document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 function fromHash(){if(!location.hash.startsWith('#ocr-osmosis-pilot?'))return;const p=new URLSearchParams(location.hash.split('?')[1]||'');mount(p.get('route')||'learn',p.get('task'),p.get('return'),p.get('from'),p.get('overview')==='1');}
 window.addEventListener('hashchange',fromHash);if(location.hash.startsWith('#ocr-osmosis-pilot?'))fromHash();else mount('learn');
})();
