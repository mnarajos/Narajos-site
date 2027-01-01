(() => {
 'use strict';
 const host=document.getElementById('plant-transport-pilot');let unmount=()=>{};
 function open(){
  unmount();const params=new URLSearchParams(location.hash.includes('?')?location.hash.slice(location.hash.indexOf('?')+1):'');
  const task=params.get('task')||'challenge-apoplast-a';
  unmount=window.PlantTransportPilot.mount(host,{route:'challenge',task,lesson:task.startsWith('challenge-tracer-')?'phloem':'roots',focus:false});
 }
 window.addEventListener('hashchange',open);open();
})();
