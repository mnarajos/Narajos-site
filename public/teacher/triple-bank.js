// Retrieval Questions: how a Triple-only topic is added for Years 9 to 11. Used by triple-biology.js, triple-chemistry.js and triple-physics.js.
"use strict";
// Each question: [purpose, format, level, tier, question, answer, wrong answer to watch for, why, also accept]
// unit.after names the Combined topics that a unit follows (keys differ between year groups, so the latest one listed for the year is used).
function tripleBank(sci,UNITS){
 return (k,unit,name,needs,connect,card,rows)=>{
  const u=UNITS[unit];
  LESSONS.push({k,y:u.y,unit:u.name,name,sci,today:true,triple:true,after:[].concat(u.after),connect});
  NEEDS[k]=needs; RETEACH[k]=card; RT_DEFAULT[k]=k;
  rows.forEach(([ty,f,lv,t,q,a,w,why,acc],i)=>{
   const x={id:k+"_"+(i+1),l:k,ty,f,m:f==="who"?"q":"b",lv,t,idea:k+i,q,a};
   if(w)x.w=w; if(why)x.why=why; if(acc)x.acc=acc; QS.push(x);
  });
  for(const y of u.years)TODAY[y].push(k);
 };
}
// More questions for a topic that is already listed. They go on the end, so earlier question ids do not change.
function tripleMore(k,rows){
 let n=QS.filter(q=>q.l===k).length;
 for(const [t,q,a,w,why] of rows)QS.push({id:k+"_"+(++n),l:k,ty:"A",f:"calc",m:"b",lv:3,t,idea:k+n,q,a,w,why});
}
const tripleSteps=(...s)=>({t:"steps",steps:s});
