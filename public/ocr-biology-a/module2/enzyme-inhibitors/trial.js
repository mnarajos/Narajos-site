(() => {
 'use strict';
 const {concept,takeHome}=window.OcrEnzymeFactorsCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup'),take=document.getElementById('take-home');
 for(const text of takeHome){const li=document.createElement('li');li.textContent=text;take.append(li);}
 // The AQA catch-up renderer groups source key ideas in pairs and renders the
 // original A-level figure modules for each group. The copied content is adapted
 // separately in the OCR review; the source modules are left untouched.
 for(let i=0;i<concept.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of concept.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}const visuals=document.createElement('div');visuals.innerHTML=(window.ALevelCatchupFigures?.render('a1','enzfactors2',i/2)||'')+(window.ALevelEnzymeDenaturation?.render('a1','enzfactors2',i/2)||'')+(window.ALevelBiomoleculeExtraFigures?.render('a1','enzfactors2',i/2)||'');section.append(visuals);notes.append(section);}
 const additional=window.KeystoneCatchupVisuals?.render('a1','enzfactors2')||'';if(additional)notes.insertAdjacentHTML('beforeend',additional);
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a1',concept:'enzfactors2',visible:true,sectional:true});
 let unmount=()=>{};function mount(route,task){if(route==='challenge'){location.assign('/ocr-biology-a/module2/enzymes/practical/learn/#?concept=enzfactors2');return;}if(route==='revise'){location.assign('/ocr-biology-a/cells/revise/?lesson=enzyme-inhibitors#lesson-a1-enzfactors2');return;}unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));{const clone=notes.cloneNode(true);clone.removeAttribute('id');clone.setAttribute('aria-label','Key ideas');host.append(clone);const why=document.createElement('p');why.textContent='Why it matters: '+concept.gate;host.append(why);}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}));document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 mount('learn');
})();
