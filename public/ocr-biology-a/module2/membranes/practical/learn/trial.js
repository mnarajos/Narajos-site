(() => {
 'use strict';
 const pilot=window.OcrBeetrootPracticalPilot,host=document.getElementById('lesson');
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a2',concept:'membrane',visible:true,sectional:true});
 const first={learn:'learn-reteach',revise:'revise-barriers'};let unmount=()=>{};
 function mount(route,task,returnTask){if(!Object.hasOwn(first,route))route='learn';unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));unmount=pilot.mount(host,{route,task:task||null,returnTask:returnTask||null});host.querySelector('.osm-routes')?.remove();}
 function fromHash(){if(!location.hash.startsWith('#ocr-beetroot-practical?'))return;const p=new URLSearchParams(location.hash.split('?')[1]||'');mount(p.get('route')||'learn',p.get('task'),p.get('return'));}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route,hash=`#ocr-beetroot-practical?route=${route}&task=${first[route]}`;if(location.hash===hash)mount(route,first[route]);else location.hash=hash;}));window.addEventListener('hashchange',fromHash);if(location.hash.startsWith('#ocr-beetroot-practical?'))fromHash();else mount('learn');
})();
