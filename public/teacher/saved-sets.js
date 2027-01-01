// Device-local teacher library; names are rendered as text, never HTML.
(()=>{
 const key='narajos-focused-questions-library-v1';
 const status=message=>{$('#saved-status').textContent=message;};
 let sets=[];
 try{const value=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(value))sets=value.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&x.draft?.config&&Array.isArray(x.draft.questions));}
 catch(_){status('Saved sets could not be read. Browser storage may be unavailable.');}
 function refresh(selected=''){
  const select=$('#saved-set');select.replaceChildren(new Option('Choose a saved set',''));
  sets.forEach(set=>select.add(new Option(set.name,set.id)));select.value=selected;
  $('#load-set').disabled=$('#delete-set').disabled=!select.value;
 }
 function persist(next){
  try{localStorage.setItem(key,JSON.stringify(next));sets=next;return true;}
  catch(_){status('Could not save this change. Browser storage may be full or unavailable.');return false;}
 }
 $('#saved-set').addEventListener('change',()=>{$('#load-set').disabled=$('#delete-set').disabled=!$('#saved-set').value;});
 $('#save-set').addEventListener('click',()=>{
  const name=$('#set-name').value.trim();
  if(!name){status('Give this set a name first.');$('#set-name').focus();return;}
  if(!chosen().length){status('Select at least one question first.');return;}
  if(sets.length>=20){status('There are 20 saved sets. Delete one before saving another.');return;}
  const id=globalThis.crypto.randomUUID();
  const draft=JSON.parse(JSON.stringify({config:S,questions:sugg,extension:extQ,customised:true}));
  if(persist([...sets,{id,name,draft}])){refresh(id);status('Saved “'+name+'” in this browser.');}
 });
 $('#load-set').addEventListener('click',()=>{
  const set=sets.find(x=>x.id===$('#saved-set').value);if(!set)return;
  const c=set.draft.config;
  const key=c.hb===true&&c.year>=12?'hb':c.year;
  if(!TODAY[c.year]||!TODAY[key].includes(c.lesson)||!set.draft.questions.length||set.draft.questions.length>40){status('This saved set is no longer compatible. Choose another set.');return;}
  if(customised&&!confirm('Replace the current selection with this saved set?'))return;
  // Use the same normalisation as ordinary draft recovery, without writing a
  // temporary draft: failure to write storage must not prevent opening a set.
  Object.assign(S,{...c,tier:c.tier==='F'?'F':'H',triple:c.triple===true,hb:key==='hb',sources:Array.isArray(c.sources)?c.sources:null,related:c.related===true,timed:c.timed===true,count:[5,10,15,20].includes(c.count)?c.count:5});
  sugg=JSON.parse(JSON.stringify(set.draft.questions));extQ=set.draft.extension||null;customised=true;
  initYears();initLessons();
  setPill('modes',S.mode);setPill('know',S.know);setPill('cls',S.cls);
  document.querySelectorAll('#types [data-v]').forEach(b=>b.setAttribute('aria-pressed',String(S.types.includes(b.dataset.v))));
  $('#wrongs').checked=S.errors;
  render();status('Loaded “'+set.name+'”.');
 });
 $('#delete-set').addEventListener('click',()=>{
  const id=$('#saved-set').value;if(!id)return;
  if(!confirm('Delete this saved set from this browser? The current questions will stay open.'))return;
  if(persist(sets.filter(x=>x.id!==id))){refresh();status('Saved set deleted.');}
 });
 refresh();
})();
