(() => {
 'use strict';
 const host=document.getElementById('polymer-pilot');let unmount=()=>{};
 function mount(){unmount();const params=new URLSearchParams(location.hash.split('?')[1]||'');unmount=window.OcrPolymerEvidence.mount(host,{concept:'enzymes',route:params.get('route')==='challenge'?'challenge':'learn',task:params.get('task')});}
 window.addEventListener('hashchange',mount);mount();
})();
