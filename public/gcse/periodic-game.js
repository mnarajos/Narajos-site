/* Using the periodic table: a game for the GCSE skill "ptread" (#practice-ptread).
   Pupils find and read elements on a table laid out like AQA's exam sheet: hydrogen on its own in the middle,
   group numbers along the top, no period numbers, relative atomic mass above the symbol and atomic number below.
   The whole table always fits the screen. On a phone its squares are too small to tap well, so the first tap opens that
   part of the table larger and the second tap chooses the element; on a wide screen one tap is enough.
   Element data (PT, PTZ, ptGroup, ptTile) comes from dotx.js. Stars and best times stay on this device.
   Mixed practice still uses the skill's typed and multiple-choice questions (LEVELS.ptread). */
(function(){
"use strict";
var KEY="narajos-gcse-periodic-game-v1",TARGET=67,PENALTY=3,FIRST=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],COMMON=[26,29,30,35,47,53,82];
function create(ctx){
 var esc=ctx.esc,G=null,tick=null,wait=null,store=load();
 function load(){try{var s=JSON.parse(localStorage.getItem(KEY));return s&&s.best?s:{best:{},clock:true};}catch(e){return {best:{},clock:true};}}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
 function $(s){return document.querySelector(s);}
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function nm(e){return e[2].toLowerCase();}
 function col(e){return e[0]===1?8:e[5];}
 function at(p,c){return PT.filter(function(e){return e[4]===p&&col(e)===c;})[0];}
 function secs(s){return s<60?(Math.round(s*10)/10)+" s":Math.floor(s/60)+" min "+Math.round(s%60)+" s";}
 function less(pool,out){return pool.filter(function(z){return out.indexOf(z)<0;});}
 function where(e){var g=ptGroup(e);return e[0]===1?"It is on its own, at the top.":g===null?"It is in the block between Groups 2 and 3.":"It is in Group "+g+".";}
 function massNo(e){return e[0]===17?35:e[0]===29?63:Math.round(parseFloat(e[3]));}
 function four(ans,others){var o=[String(ans)];others.forEach(function(x){x=String(x);if(o.length<4&&+x>0&&o.indexOf(x)<0)o.push(x);});return o.sort(function(a,b){return a-b;});}

 /* ---------- The six levels. A step is either a tap on the table (z) or a choice (opts, a). ---------- */
 var CH=["1+","2+","3+","1−","2−","3−"],MOVE=["loses 1","loses 2","loses 3","gains 1","gains 2","gains 3"];
 var LV=[
  {name:"Find the element",d:"See a name or symbol. Tap the element.",n:10,pool:FIRST.concat(COMMON),
   make:function(z,i){var e=PTZ[z],byName=i%2===0;return [{z:z,q:"Tap <b>"+(byName?esc(nm(e)):e[1])+"</b>",
    clue:byName?"Its symbol is "+e[1]+".":where(e),ok:e[1]+" is "+nm(e)+"."}];}},
  {name:"Groups and periods",d:"Groups are columns. Periods are rows.",n:10,pool:less(FIRST,[1]).concat([35,53]),
   make:function(z,i){var e=PTZ[z],g=ptGroup(e);
    if(i%2===0)return [{z:z,q:"Tap the element in <b>Group "+g+"</b>, <b>Period "+e[4]+"</b>",clue:"The group number is at the top of the column. Count the periods down from hydrogen’s row, which is Period 1.",ok:"Group "+g+", Period "+e[4]+" is "+nm(e)+"."}];
    return [{q:"Which group is <b>"+esc(nm(e))+"</b> in?",show:z,opts:["1","2","3","4","5","6","7","0"],setOk:true,a:String(g),clue:"Find "+e[1]+", then read the number at the top of its column.",ok:e[2]+" is in Group "+g+"."}];}},
  {name:"Read the numbers",d:"Atomic number and relative atomic mass.",n:10,pool:less(FIRST,[1]).concat(COMMON),
   make:function(z,i){var e=PTZ[z],k=i%3,near=PTZ[z+1]||PTZ[z-1];
    if(k===2)return [{z:z,q:"Tap the element with <b>atomic number "+z+"</b>",clue:"The atomic number is the number below the symbol. It goes up by 1 from one element to the next.",ok:"Atomic number "+z+" is "+nm(e)+"."}];
    return [{q:"What is the <b>"+(k?"relative atomic mass":"atomic number")+"</b> of <b>"+esc(nm(e))+"</b>?",show:z,opts:four(k?e[3]:z,[k?z:e[3],k?near[3]:z+1,k?near[0]:near[3],z+2,z+3]),a:String(k?e[3]:z),
     clue:k?"The relative atomic mass is the number above the symbol. It is the larger one.":"The atomic number is the number below the symbol. It is the smaller one.",ok:e[2]+": relative atomic mass "+e[3]+", atomic number "+z+"."}];}},
  {name:"Outer electrons",d:"Use the group to find the electrons in the outer shell.",n:10,pool:less(FIRST,[1]).concat([35,53]),
   make:function(z){var e=PTZ[z],g=ptGroup(e),n=z===2?2:g===0?8:g;
    return [{q:"How many electrons are in the <b>outer shell</b> of "+(/^[aeiou]/.test(nm(e))?"an ":"a ")+"<b>"+esc(nm(e))+"</b> atom?",show:z,opts:["1","2","3","4","5","6","7","8"],setOk:true,a:String(n),
     clue:g===0?"Group 0 atoms have a full outer shell. The first shell holds 2 electrons. The next shells hold 8.":"For Groups 1 to 7, the group number is the number of outer electrons.",
     ok:z===2?"Helium has 2. Its only shell is full.":g===0?e[2]+" is in Group 0: a full outer shell of 8.":e[2]+" is in Group "+g+", so "+g+"."}];}},
  {name:"Lose or gain?",d:"How many electrons, then the charge on the ion.",n:6,pool:[3,11,19,12,20,13,8,16,9,17,35,53],
   make:function(z){var e=PTZ[z],g=ptGroup(e),lose=g<=3,n=lose?g:8-g,c=n+(lose?"+":"−");
    return [{q:"How many electrons does "+(/^[aeiou]/.test(nm(e))?"an ":"a ")+"<b>"+esc(nm(e))+"</b> atom lose or gain when it forms an ion?",show:z,opts:MOVE,a:(lose?"loses ":"gains ")+n,
      clue:lose?"It is in Group "+g+". Metal atoms lose their outer electrons.":"It is in Group "+g+". Non-metal atoms gain electrons until they have 8 in the outer shell.",ok:e[2]+" "+(lose?"loses ":"gains ")+n+"."},
     {q:"So what is the <b>charge</b> on the ion?",show:z,opts:CH,a:c,clue:"Electrons are negative. Losing them makes the ion positive. Gaining them makes it negative.",ok:"The ion is "+e[1]+"<sup>"+(n===1?"":n)+(lose?"+":"−")+"</sup>."}];}},
  {name:"Protons, neutrons, and electrons",d:"Use the atomic number and the mass number.",n:6,pool:less(FIRST,[1,2]).concat([26,29,30]),
   make:function(z,i){var e=PTZ[z],A=massNo(e),N=A-z,k=["protons","neutrons","electrons"][[1,0,1,2][i%4]],ans=k==="neutrons"?N:z;
    return [{q:"An atom of <b>"+esc(nm(e))+"</b> has a mass number of "+A+". How many <b>"+k+"</b> does it have?",show:z,opts:four(ans,[z,A,N,A+z,z+1,z+2]),a:String(ans),
     clue:k==="protons"?"The number of protons is the atomic number.":k==="electrons"?"In an atom, the number of electrons equals the number of protons.":"Neutrons = mass number − atomic number.",
     ok:k==="neutrons"?A+" − "+z+" = "+N+" neutrons.":"Atomic number "+z+", so "+z+" "+k+"."}];}}
 ];

 /* ---------- Level page ---------- */
 function starRow(n){return '<span class="pg-stars" aria-hidden="true">'+[1,2,3].map(function(i){return '<i class="'+(i<=n?"on":"")+'">★</i>';}).join("")+'</span><span class="sr-only">'+n+' of 3 stars. </span>';}
 function home(focus){stop();G=null;var nx=-1;LV.some(function(l,i){if(!((store.best[i]||{}).stars>=2)){nx=i;return true;}return false;});if(nx<0)nx=0;
  var b=ctx.back();
  ctx.render('<p class="crumb"><a href="'+b.href+'">← '+esc(b.label)+'</a></p><h1>Using the periodic table</h1><p class="lead">The table is laid out like the one in your exam.</p>'+
   '<ol class="pg-levels">'+LV.map(function(l,i){var s=store.best[i]||{stars:0};
    return '<li><button type="button" class="pg-level'+(i===nx?" next":"")+'" data-lv="'+i+'"><span class="pg-num">'+(i+1)+'</span><span class="pg-lt"><b>'+esc(l.name)+'</b><span>'+esc(l.d)+'</span>'+(s.time?'<span class="pg-best">Best time: '+secs(s.time)+'</span>':'')+'</span><span class="pg-ls">'+starRow(s.stars)+'</span></button></li>';}).join("")+'</ol>'+
   '<p class="pg-how"><b>★★★</b> All right first time, in under '+TARGET+' seconds.<br><b>★★</b> Nearly all right first time.<br><b>★</b> Finish the round.</p>'+
   '<label class="pg-clockopt"><input type="checkbox" id="pg-clock"'+(store.clock?" checked":"")+'> Play against the clock</label>',focus);
  Array.prototype.forEach.call(document.querySelectorAll(".pg-level"),function(x){x.addEventListener("click",function(){begin(+x.dataset.lv);});});
  $("#pg-clock").addEventListener("change",function(){store.clock=this.checked;save();});}

 /* ---------- A round ---------- */
 function begin(i){var l=LV[i],zs=shuffle(l.pool).slice(0,l.n);
  G={lv:i,queue:zs.map(function(z,k){return {z:z,steps:l.make(z,k),again:false};}),n:l.n,at:0,step:0,tries:0,missed:[],pen:0,clock:store.clock,t0:Date.now(),zoom:null,lock:false};
  document.body.dataset.view="lesson";
  ctx.render('<div class="ltop pg-top"><button type="button" class="pg-quit" id="pg-quit">✕ Finish</button><span class="pg-prog" id="pg-prog"></span><span class="pg-time" id="pg-time"'+(G.clock?"":" hidden")+'>0 s</span></div>'+
   '<h1 class="sr-only">Level '+(i+1)+': '+esc(l.name)+'</h1><p class="pg-q" id="pg-q" aria-live="polite"></p><div id="pg-pad" class="pg-pad"></div><p class="pg-msg" id="pg-msg" role="status"></p>'+
   '<div class="pg-table" id="pg-table">'+table()+'</div><div class="pg-zoom" id="pg-zoom"></div>');
  $("#pg-quit").addEventListener("click",function(){home();});
  $("#pg-table").addEventListener("click",tapTable);
  $("#pg-zoom").addEventListener("click",function(e){var b=e.target.closest("button[data-z]");if(b)choose(+b.dataset.z,b);});
  $("#pg-pad").addEventListener("click",function(e){var b=e.target.closest("button");if(b&&!b.disabled)answer(b.dataset.v,b);});
  if(G.clock)tick=setInterval(function(){var t=$("#pg-time");if(t&&G)t.textContent=Math.floor(elapsed())+" s";},250);
  ask();}
 function elapsed(){return (Date.now()-G.t0)/1000+G.pen;}
 function stop(){if(tick)clearInterval(tick);if(wait)clearTimeout(wait);tick=wait=null;}
 function table(){var h="",c,p,heads={1:1,2:2,13:3,14:4,15:5,16:6,17:7,18:0};
  for(c=1;c<=18;c++)if(heads[c]!==undefined)h+='<span class="pg-gh" style="grid-column:'+c+';grid-row:1">'+heads[c]+'</span>';
  PT.forEach(function(e){h+='<button type="button" class="pg-c" data-z="'+e[0]+'" style="grid-column:'+col(e)+';grid-row:'+(e[4]+1)+'" aria-label="'+e[2]+'"><span class="pg-ar">'+e[3]+'</span><span class="pg-s">'+e[1]+'</span><span class="pg-z">'+e[0]+'</span></button>';});
  return h;}
 function item(){return G.queue[G.at];}
 function cur(){return item().steps[G.step];}
 function small(){var c=$(".pg-c");return c&&c.getBoundingClientRect().width<34;}
 function ask(){var s=cur();G.lock=false;G.tries=0;
  $("#pg-prog").textContent=G.at<G.n?(G.at+1)+" of "+G.n:"Another go";
  $("#pg-q").innerHTML=s.q;$("#pg-msg").textContent="";$("#pg-msg").className="pg-msg";
  $("#pg-pad").innerHTML=(s.opts||[]).map(function(o){return '<button type="button" class="pg-o" data-v="'+esc(o)+'">'+esc(o)+'</button>';}).join("");$("#pg-pad").dataset.n=(s.opts||[]).length;
  if(!G.step)zoomTo(null);mark(null);}
 function mark(z,cls){Array.prototype.forEach.call(document.querySelectorAll(".pg-c.good,.pg-c.bad,.pg-c.here"),function(b){b.classList.remove("good","bad","here");});
  if(z)Array.prototype.forEach.call(document.querySelectorAll('.pg-c[data-z="'+z+'"]'),function(b){b.classList.add(cls);});}
 /* The larger view: five columns by three rows of the table, centred on the tap. */
 function zoomTo(p,c){var box=$("#pg-zoom"),t=$("#pg-table"),w=t.querySelector(".pg-win");if(w)w.remove();
  if(!p||!small()){box.innerHTML=p||!small()?"":'<p class="pg-tip">Tap part of the table to see it larger.</p>';G.zoom=null;return;}
  p=Math.min(6,Math.max(2,p));c=Math.min(16,Math.max(3,c));G.zoom=[p,c];var h="",i,j,e;
  for(i=p-1;i<=p+1;i++)for(j=c-2;j<=c+2;j++){e=at(i,j);h+=e?'<button type="button" class="pg-c big" data-z="'+e[0]+'"><span class="pg-ar">'+e[3]+'</span><span class="pg-s">'+e[1]+'</span><span class="pg-n">'+e[2].toLowerCase()+'</span><span class="pg-z">'+e[0]+'</span></button>':'<span class="pg-gap"></span>';}
  box.innerHTML='<div class="pg-zgrid">'+h+'</div>';
  w=document.createElement("span");w.className="pg-win";w.style.gridColumn=(c-2)+" / span 5";w.style.gridRow=p+" / span 3";t.appendChild(w);}
 function tapTable(ev){var b=ev.target.closest(".pg-c");
  if(!small()){if(b)choose(+b.dataset.z,b);return;}
  var p,c;if(b){var e=PTZ[+b.dataset.z];p=e[4];c=col(e);}
  else{var r=this.getBoundingClientRect(),row=this.querySelector(".pg-c").getBoundingClientRect();c=Math.ceil((ev.clientX-r.left)/r.width*18);p=Math.ceil((ev.clientY-row.top)/(row.height+2));}
  if(p>=1)zoomTo(Math.min(7,p),Math.max(1,Math.min(18,c)));}
 function choose(z){var s=cur();if(!s.z||G.lock)return;if(z===s.z)right();else wrong("That is "+PTZ[z][1]+", "+nm(PTZ[z])+".",z);}
 function answer(v,b){var s=cur();if(!s.opts||G.lock)return;if(v===s.a){b.classList.add("good");right();}else{b.disabled=true;b.classList.add("bad");wrong("Not quite.");}}
 function right(){var s=cur(),it=item();G.lock=true;mark(s.z||s.show,"good");
  var m=$("#pg-msg");m.className="pg-msg good";m.innerHTML="✓ "+s.ok;
  wait=setTimeout(function(){wait=null;if(!G)return;if(G.step+1<it.steps.length){G.step++;return ask();}
   G.step=0;G.at++;if(G.at<G.queue.length)ask();else end();},G.tries||it.again?1500:750);}
 function wrong(t,z){var s=cur(),it=item();G.tries++;G.pen+=G.clock?PENALTY:0;
  if(!it.again&&G.missed.indexOf(it.z)<0){G.missed.push(it.z);G.queue.push({z:it.z,steps:it.steps,again:true});}
  var m=$("#pg-msg"),target=s.z||s.show,e=PTZ[target];m.className="pg-msg bad";
  if(z)mark(z,"bad");
  m.textContent=t+" "+s.clue+(G.clock?" (+"+PENALTY+" s)":"");
  if(G.tries>1){if(s.z)m.textContent=t+" "+where(e)+" Tap the outlined one.";zoomTo(e[4],col(e));mark(target,"here");}}

 /* ---------- Result ---------- */
 function end(){var t=elapsed(),l=LV[G.lv],i=G.lv,got=G.n-G.missed.length,all=!G.missed.length,st=all&&(!G.clock||t<TARGET)?3:got/G.n>=0.8?2:1,old=store.best[i]||{stars:0},best=G.clock&&all&&(!old.time||t<old.time);
  stop();store.best[i]={stars:Math.max(st,old.stars||0),time:best?Math.round(t*10)/10:old.time};save();
  var title=st===3?"You cooked!":st===2?"Nice work!":"Round finished",nxt=i+1<LV.length,go=st>1,missed=G.missed.slice(),timed=G.clock;G=null;document.body.dataset.view="page";
  ctx.render((st===3&&window.KeystoneFeedback&&KeystoneFeedback.markup?'<p class="pg-cheer">'+KeystoneFeedback.markup("complete",{animate:true,label:"Level "+(i+1)+" complete"})+'</p>':'')+
   '<h1>'+title+'</h1><p class="pg-big">'+starRow(st)+'</p><p class="pg-score"><b>'+got+' of '+l.n+'</b> right first time'+(timed?' · <b>'+secs(t)+'</b>':'')+(best&&old.time?' · New best time!':'')+'</p>'+
   (st===3?'':'<p>'+(all?'All right first time. Get under '+TARGET+' seconds for three stars.':st===2?'Get them all right first time'+(timed?', in under '+TARGET+' seconds,':'')+' for three stars.':'Look at these again, then have another go.')+'</p>')+
   (missed.length?'<h2>Look at these again</h2><ul class="pg-miss">'+missed.map(function(z){var e=PTZ[z],g=ptGroup(e);return '<li>'+ptTile(e,true)+'<span>'+(z===1?"On its own":g===null?"Transition metal":"Group "+g)+'</span></li>';}).join("")+'</ul>':'')+
   '<div class="endbtns pg-end">'+(go?(nxt?'<button type="button" class="btn primary big" id="pg-next">Next: '+esc(LV[i+1].name)+'</button>':'<a class="btn primary big" href="#practice-ions">Next: Formulae of ionic compounds</a>')+'<button type="button" class="btn" id="pg-again">Play again</button>':'<button type="button" class="btn primary big" id="pg-again">Play again</button>')+'<button type="button" class="btn" id="pg-home">All levels</button></div>');
  var n=$("#pg-next");if(n)n.addEventListener("click",function(){begin(i+1);});
  $("#pg-again").addEventListener("click",function(){begin(i);});$("#pg-home").addEventListener("click",function(){home();});}
 return {start:home,leave:function(){stop();G=null;},isActive:function(){return !!G;},_levels:LV,_now:function(){return G&&{step:cur(),at:G.at,left:G.queue.length-G.at};}};
}
window.GcsePeriodicGame={create:create};
})();
