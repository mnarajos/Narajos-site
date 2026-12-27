(() => {
 'use strict';
 const {concept,takeHome}=window.OcrGeneCopy;
 const host=document.getElementById('lesson'),notes=document.getElementById('catchup'),take=document.getElementById('take-home');
 for(const text of takeHome){const li=document.createElement('li');li.textContent=text;take.append(li);}
 // The AQA catch-up renderer groups source key ideas in pairs and renders the
 // original A-level figure modules for each group. The copied content is adapted
 // separately in the OCR review; the source modules are left untouched.
 for(let i=0;i<concept.key.length;i+=2){const section=document.createElement('div');section.className='companion-chunk';for(const html of concept.key.slice(i,i+2)){const p=document.createElement('p');p.innerHTML=html;section.append(p);}const visuals=document.createElement('div');visuals.innerHTML=(window.ALevelCatchupFigures?.render('a4','transcription',i/2)||'');section.append(visuals);notes.append(section);}
 const additional=window.KeystoneCatchupVisuals?.render('a4','transcription')||'';if(additional)notes.insertAdjacentHTML('beforeend',additional);
 // Retain the copied figure while qualifying the prokaryotic comparison.
 for(const caption of notes.querySelectorAll('figcaption'))if(caption.textContent.includes('prokaryotic transcription usually gives mRNA directly'))caption.textContent=caption.textContent.replace('prokaryotic transcription usually gives mRNA directly','most prokaryotic protein-coding mRNA does not require eukaryotic pre-mRNA splicing');
 for(const figure of notes.querySelectorAll('figure'))if(figure.textContent.includes('Gene expression in eukaryotes')){const caption=figure.querySelector('figcaption');if(caption)caption.textContent='A nuclear gene is transcribed into pre-mRNA. RNA processing produces mature mRNA; where introns are present, they are removed by splicing. Ribosomes translate the mRNA.';const svg=figure.querySelector('svg');if(svg){const description='A nuclear gene is transcribed into pre-mRNA, which is processed into mature mRNA before translation into a polypeptide.';svg.setAttribute('aria-label',description);const title=svg.querySelector('title');if(title)title.textContent=description;for(const label of svg.querySelectorAll('text'))if(label.textContent==='Splicing')label.textContent='RNA processing';}}
 window.ALevelVocabulary.mount(document.querySelector('main'),{topic:'a4',concept:'transcription',visible:true,sectional:true});
 let unmount=()=>{};function mount(route,task){if(route==='challenge'){location.assign('/ocr-biology-a/module2/gene-expression/transcription/#?route=challenge');return;}if(route==='revise'){location.assign('/ocr-biology-a/cells/revise/?lesson=gene-transcription#lesson-a4-transcription');return;}unmount();host.replaceChildren();document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));{const clone=notes.cloneNode(true);clone.removeAttribute('id');clone.setAttribute('aria-label','Key ideas');host.append(clone);const why=document.createElement('p');why.textContent='Why it matters: '+concept.gate;host.append(why);}}
 document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{const route=b.dataset.route;if(route==='learn')history.replaceState(null,'',location.pathname);mount(route);}));document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());
 mount('learn');
})();
