(() => {
 'use strict';
 const pilot=window.OcrWaterPracticalPilot,host=document.getElementById('lesson');
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a2',concept:'osmosis',visible:true,sectional:true});
 const first={learn:'learn-water',revise:'revise-mass',challenge:'challenge-loss'};let unmount=()=>{};
 function mount(route,task,returnTask,modeFrom,modeOverview){if(!Object.hasOwn(first,route))route='learn';unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));unmount=pilot.mount(host,{route,task:task||null,returnTask:returnTask||null,modeFrom:modeFrom||null,modeOverview:!!modeOverview});host.querySelector('.osm-routes')?.remove();}
 function fromHash(){if(!location.hash.startsWith('#ocr-water-practical?'))return;const p=new URLSearchParams(location.hash.split('?')[1]||'');mount(p.get('route')||'learn',p.get('task'),p.get('return'),p.get('from'),p.get('overview')==='1');}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route,hash=`#ocr-water-practical?route=${route}&task=${first[route]}`;if(location.hash===hash)mount(route,first[route]);else location.hash=hash;}));window.addEventListener('hashchange',fromHash);if(location.hash.startsWith('#ocr-water-practical?'))fromHash();else mount('learn');
})();
