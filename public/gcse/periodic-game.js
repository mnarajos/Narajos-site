/* Using the periodic table: a game for the GCSE skill "ptread" (#practice-ptread).
   Pupils find and read elements on a table laid out like AQA's exam sheet: hydrogen on its own in the middle,
   group numbers along the top, no period numbers, relative atomic mass above the symbol and atomic number below.
   The whole table always fits the screen, and one tap chooses an element. A round opens on a preview of its question
   screen with the element blurred, so pupils see which buttons they will need; Start gives a 3, 2, 1, Go, and the clock
   begins at Go. Where a question shows the element's square large, the table is
   put away (or faded, if the group has to be read from it), so that it does not look like something to tap.
   Every round lasts 67 seconds: how many can you get right first time? A wrong answer does not score, takes 3 seconds off
   the clock and brings the element back a few questions later. Without the clock, a round is ten questions.
   Element data (PT, PTZ, ptGroup, ptTile) comes from dotx.js. Stars and best times stay on this device.
   Mixed practice still uses the skill's typed and multiple-choice questions (LEVELS.ptread). */
(function(){
"use strict";
var KEY="narajos-gcse-periodic-game-v3",ROUND=67,PENALTY=3,BACK=3,UNTIMED=10,FIRST=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],COMMON=[26,29,30,35,47,53,82];
function create(ctx){
 var esc=ctx.esc,counting=false,G=null,tick=null,wait=null,store=load();
 function load(){try{var s=JSON.parse(localStorage.getItem(KEY));return s&&s.best?s:{best:{},clock:true};}catch(e){return {best:{},clock:true};}}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
 function $(s){return document.querySelector(s);}
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function nm(e){return e[2].toLowerCase();}
 function col(e){return e[0]===1?8:e[5];}
 function at(p,c){return PT.filter(function(e){return e[4]===p&&col(e)===c;})[0];}
 function less(pool,out){return pool.filter(function(z){return out.indexOf(z)<0;});}
 function where(e){var g=ptGroup(e);return e[0]===1?"It is on its own, at the top.":g===null?"It is in the block between Groups 2 and 3.":"It is in Group "+g+".";}
 function massNo(e){return e[0]===17?35:e[0]===29?63:Math.round(parseFloat(e[3]));}
 function four(ans,others){var o=[String(ans)];others.forEach(function(x){x=String(x);if(o.length<4&&+x>0&&o.indexOf(x)<0)o.push(x);});return o.sort(function(a,b){return a-b;});}

 /* The parts of a question that change with the element: blurred in the preview. */
 function v(x){return '<span class="pg-v">'+x+'</span>';}
 function an(w){return /^[aeiou]/.test(w)?"an ":"a ";}
 var IONS={3:"lithium",8:"oxide",9:"fluoride",11:"sodium",12:"magnesium",13:"aluminium",16:"sulfide",17:"chloride",19:"potassium",20:"calcium",35:"bromide",53:"iodide"};

 /* ---------- The seven rounds, in teaching order with the easier ones early. A step is either a tap on the table (z) or a choice (opts, a). table: "hide" or "dim".
    Read the numbers and Protons start with three questions of each kind in turn, then mix them. ---------- */
 var METALS=[3,4,11,12,13,19,20,26,29,30,47,82],NOBLE=[2,10,18,36],PAIRS=[1,7,8,9,17,35,53],KINDS=["Metal","Monatomic","Diatomic"];
 var CH=["1+","2+","3+","1−","2−","3−"],MOVE=["loses 1","loses 2","loses 3","gains 1","gains 2","gains 3"];
 var LV=[
  {name:"Find the element",d:"See a name or symbol. Tap the element.",goal:[1,10,18],top:26,pool:FIRST.concat(COMMON),
   make:function(z,i){var e=PTZ[z],byName=i%2===0;return [{z:z,q:"Tap <b>"+v(byName?esc(nm(e)):e[1])+"</b>",
    clue:byName?"Its symbol is "+e[1]+".":where(e),ok:e[1]+" is "+nm(e)+"."}];}},
  {name:"Metal, diatomic, or monatomic?",d:"What kind of element is it?",goal:[1,10,18],top:27,table:"dim",pool:METALS.concat(NOBLE,PAIRS),
   how:"<b>Diatomic</b> elements exist as molecules made of two atoms. <b>Monatomic</b> elements exist as single atoms.",
   make:function(z){var e=PTZ[z],k=METALS.indexOf(z)>=0?0:NOBLE.indexOf(z)>=0?1:2;
    return [{q:"As an element, <b>"+v(esc(nm(e)))+"</b> is…",show:z,tile:true,opts:["Metal","Diatomic","Monatomic"],setOk:true,a:KINDS[k],
     clue:["Metals are on the left and in the middle of the table.","Group 0 elements are monatomic: single atoms.","The diatomic elements are H, N, O, F, Cl, Br, and I."][k],
     ok:e[2]+(k===0?" is a metal.":k===1?" is monatomic: single atoms.":" is diatomic: "+e[1]+"<sub>2</sub>.")}];}},
  {name:"Groups and periods",d:"Read the group and period. Tap the element.",goal:[1,5,10],top:14,pool:less(FIRST,[1]).concat([35,53]),
   make:function(z){var e=PTZ[z],g=ptGroup(e);
    return [{z:z,q:"Tap the element in <b>Group "+v(g)+"</b>, <b>Period "+v(e[4])+"</b>",clue:"Group: the number at the top. Period: count rows down from H.",ok:"Group "+g+", Period "+e[4]+" is "+nm(e)+"."}];}},
  {name:"Outer electrons",d:"Use the group to find the electrons in the outer shell.",goal:[1,8,14],top:20,table:"dim",pool:less(FIRST,[1]).concat([35,53]),
   make:function(z){var e=PTZ[z],g=ptGroup(e),n=z===2?2:g===0?8:g;
    return [{q:"How many electrons are in the <b>outer shell</b> of "+an(nm(e))+"<b>"+v(esc(nm(e)))+"</b> atom?",show:z,opts:["1","2","3","4","5","6","7","8"],setOk:true,a:String(n),
     clue:g===0?"Group 0 atoms have a full outer shell. The first shell holds 2 electrons. The next shells hold 8.":"For Groups 1 to 7, the group number is the number of outer electrons.",
     ok:z===2?"Helium has 2. Its only shell is full.":g===0?e[2]+" is in Group 0: a full outer shell of 8.":e[2]+" is in Group "+g+", so "+g+"."}];}},
  {name:"Lose or gain?",d:"How many electrons, then the charge on the ion.",goal:[1,10,18],top:25,table:"dim",how:"Each element has two questions: how many electrons it loses or gains, then the charge on the ion.",pool:[3,11,19,12,20,13,8,16,9,17,35,53],
   make:function(z){var e=PTZ[z],g=ptGroup(e),lose=g<=3,n=lose?g:8-g,c=n+(lose?"+":"−"),ion=IONS[z],theIon=an(ion)+"<b>"+v(ion)+"</b> ion";
    return [{q:"How many electrons does "+an(nm(e))+"<b>"+v(esc(nm(e)))+"</b> atom lose or gain when it forms "+theIon+"?",show:z,opts:MOVE,a:(lose?"loses ":"gains ")+n,
      clue:lose?"It is in Group "+g+". Metal atoms lose their outer electrons.":"It is in Group "+g+". Non-metal atoms gain electrons until they have 8 in the outer shell.",ok:e[2]+" "+(lose?"loses ":"gains ")+n+"."},
     {q:"So what is the <b>charge</b> on "+theIon+"?",show:z,opts:CH,a:c,clue:"Electrons are negative. Losing them makes the ion positive. Gaining them makes it negative.",ok:"The ion is "+e[1]+"<sup>"+(n===1?"":n)+(lose?"+":"−")+"</sup>."}];}},
  {name:"Read the numbers",d:"Answer with the atomic number or the relative atomic mass.",goal:[1,5,8],top:12,table:"hide",pool:less(FIRST,[1]).concat(COMMON),
   how:"Read the element’s square. Three atomic number questions come first, then three relative atomic mass, then a mix.",
   make:function(z,i){var e=PTZ[z],k=i<3?0:i<6?1:[1,0,0,1,0,1,1,0][(i-6)%8],near=PTZ[z+1]||PTZ[z-1];
    return [{q:"What is the <b class=\"pg-ask "+(k?"pg-mass":"pg-protons")+"\">"+(k?"relative atomic mass":"atomic number")+"</b> of <b>"+v(esc(nm(e)))+"</b>?",show:z,tile:true,opts:four(k?e[3]:z,[k?z:e[3],k?near[3]:z+1,k?near[0]:near[3],z+2,z+3]),a:String(k?e[3]:z),
     clue:k?"The relative atomic mass is the number above the symbol. It is the larger one.":"The atomic number is the number below the symbol. It is the smaller one.",ok:e[2]+": relative atomic mass "+e[3]+", atomic number "+z+"."}];}},
  {name:"Protons, neutrons, and electrons",d:"Use the atomic number and the mass number.",goal:[1,5,9],table:"hide",pool:less(FIRST,[1,2]).concat([26,29,30]),
   how:"Use the element’s square and the mass number. Three questions each on protons, neutrons, and electrons come first, then a mix.",
   make:function(z,i){var e=PTZ[z],A=massNo(e),N=A-z,k=["protons","neutrons","electrons"][i<9?Math.floor(i/3):[1,0,2,1,2,0][(i-9)%6]],ans=k==="neutrons"?N:z,half=e[3].indexOf(".5")>0;/* chlorine 35.5, copper 63.5: one isotope */
    return [{q:(half?"An isotope of":"An atom of")+" <b>"+v(esc(nm(e)))+"</b> has a mass number of "+v(A)+". How many <b class=\"pg-ask pg-"+k+"\">"+k+"</b> does it have?",show:z,tile:true,opts:four(ans,half?[z,N,A,A+1]:[z,A,N,A+z,z+1,z+2]),a:String(ans),
     clue:k==="protons"?"The number of protons is the atomic number.":k==="electrons"?"In an atom, the number of electrons equals the number of protons.":"Neutrons = mass number − atomic number.",
     ok:k==="neutrons"?A+" − "+z+" = "+N+" neutrons.":"Atomic number "+z+", so "+z+" "+k+"."}];}}
 ];

 /* ---------- Level page ---------- */
 var WHO="Dr Narajos";
 function beat(i,score){return !!LV[i].top&&(score||0)>LV[i].top;}
 function starRow(n,blue){return '<span class="pg-stars'+(blue?" blue":"")+'" aria-hidden="true">'+[1,2,3].map(function(i){return '<i class="'+(i<=n?"on":"")+'">★</i>';}).join("")+'</span><span class="sr-only">'+n+' of 3 stars'+(blue?", blue: you beat "+WHO:"")+'. </span>';}
 function home(focus){stop();playing(false);G=null;document.body.dataset.view="page";var nx=-1;LV.some(function(l,i){if(!((store.best[i]||{}).stars>=2)){nx=i;return true;}return false;});if(nx<0)nx=0;
  var b=ctx.back();
  ctx.render('<p class="crumb"><a href="'+b.href+'">← '+esc(b.label)+'</a></p><h1>Using the periodic table</h1><p class="lead">The table is laid out like the one in your exam.</p>'+
   '<ol class="pg-levels">'+LV.map(function(l,i){var s=store.best[i]||{stars:0};
    return '<li><button type="button" class="pg-level'+(i===nx?" next":"")+'" data-lv="'+i+'"><span class="pg-num">'+(i+1)+'</span><span class="pg-lt"><b>'+esc(l.name)+'</b><span>'+esc(l.d)+'</span>'+(s.score?'<span class="pg-best">Your best: '+s.score+'</span>':'')+(l.top?'<span class="pg-top-score">'+(beat(i,s.score)?"You beat "+WHO+"!":WHO+"’s top score: "+l.top)+'</span>':'')+'</span><span class="pg-ls">'+starRow(s.stars,beat(i,s.score))+'</span></button></li>';}).join("")+'</ol>'+
   '<p class="pg-how">You have <b>'+ROUND+' seconds</b>. How many can you get right first time?<br>A wrong answer takes '+PENALTY+' seconds off.<br>Beat '+WHO+'’s score to turn your stars <b class="pg-blue">blue</b>.</p>'+
   '<label class="pg-clockopt"><input type="checkbox" id="pg-clock"'+(store.clock?" checked":"")+'> Play against the clock</label>',focus);
  Array.prototype.forEach.call(document.querySelectorAll(".pg-level"),function(x){x.addEventListener("click",function(){intro(+x.dataset.lv);});});
  $("#pg-clock").addEventListener("change",function(){store.clock=this.checked;save();});}

 /* ---------- The question screen. Before Go it is a preview: same layout, element blurred, nothing to press. ---------- */
 function screen(i,clocked,live,quit){var l=LV[i],id=function(x){return live?' id="'+x+'"':'';};
  return '<div class="ltop pg-top"><button type="button" class="pg-quit" id="'+(live?"pg-quit":"pg-back")+'">'+quit+'</button><span class="pg-prog"'+id("pg-prog")+'>'+(live?'':'Round '+(i+1))+'</span><span class="pg-time"'+id("pg-time")+(clocked?"":" hidden")+'>'+ROUND+'</span></div>'+(clocked?'<div class="pg-bar" aria-hidden="true"><i'+id("pg-bar")+'></i></div>':'')+
   '<h1 class="sr-only">Round '+(i+1)+': '+esc(l.name)+'</h1><p class="pg-q"'+id("pg-q")+(live?' aria-live="polite"':' aria-hidden="true"')+'></p><div class="pg-tile"'+id("pg-tile")+'></div><div class="pg-pad"'+id("pg-pad")+'></div>'+
   '<div class="pg-stage'+(live?'':' pg-pre')+'"><p class="pg-msg"'+id("pg-msg")+' role="status"></p><div class="pg-table'+(l.table?" pg-"+l.table:"")+'"'+id("pg-table")+'>'+table()+'</div>'+(live?'':'<div class="pg-card" id="pg-card"></div>')+'</div>';}
 function buttons(opts){return (opts||[]).map(function(o){return '<button type="button" class="pg-o" data-v="'+esc(o)+'">'+esc(o)+'</button>';}).join("");}
 function preview(i){var l=LV[i],step=l.make(l.pool[0],0)[0];
  $(".pg-q").innerHTML=step.q;Array.prototype.forEach.call(document.querySelectorAll(".pg-q .pg-v"),function(x){x.classList.add("pg-blur");});
  if(step.tile){$(".pg-tile").innerHTML=ptTile(PTZ[step.show],true);$(".pg-tile").classList.add("pg-blur");$(".pg-tile").setAttribute("aria-hidden","true");}
  var pad=$(".pg-pad");pad.innerHTML=buttons(step.opts);pad.dataset.n=(step.opts||[]).length;
  /* Number choices would give the element away, so they are blurred too. Fixed sets of answers are shown. */
  Array.prototype.forEach.call(pad.children,function(x){x.disabled=true;if(step.tile&&!step.setOk)x.innerHTML='<span class="pg-blur" aria-hidden="true">'+x.innerHTML+'</span>';});}
 function intro(i){var l=LV[i];stop();G=null;document.body.dataset.view="lesson";
  ctx.render(screen(i,store.clock,false,"← All rounds"));preview(i);playing(true);
  $("#pg-card").innerHTML='<p class="pg-which">'+esc(l.name)+'</p><p>'+(l.how||esc(l.d))+'</p><p class="pg-how">'+(store.clock?'You have <b>'+ROUND+' seconds</b>. The clock starts on Go.':'No clock: '+UNTIMED+' questions.')+'</p><button type="button" class="btn primary big" id="pg-start">Start</button>';
  $("#pg-back").addEventListener("click",function(){home();});$("#pg-start").addEventListener("click",function(){countdown(i);});}
 function countdown(i){if(!store.clock)return begin(i);
  if(!$("#pg-card"))intro(i);
  counting=true;$("#pg-card").innerHTML='<p class="pg-count" id="pg-count" role="status"></p>';
  var seq=["3","2","1","Go!"],n=0;(function next(){if(n===seq.length)return begin(i);$("#pg-count").innerHTML='<b>'+seq[n]+'</b>';wait=setTimeout(next,n++===3?500:800);})();}

 /* ---------- A round ---------- */
 function begin(i){var l=LV[i];stop();
  G={lv:i,bag:[],made:0,queue:[],at:0,step:0,tries:0,score:0,missed:[],clock:store.clock,end:Date.now()+ROUND*1000,best:(store.best[i]||{}).score||0,lock:false};
  deal();
  document.body.dataset.view="lesson";
  ctx.render(screen(i,G.clock,true,"✕ Finish")+(canFull()?'<button type="button" class="pg-full" id="pg-full">'+(document.fullscreenElement?"Leave full screen":"Full screen")+'</button>':""));
  $("#pg-quit").addEventListener("click",function(){home();});
  $("#pg-table").addEventListener("click",tapTable);
  if(canFull())$("#pg-full").addEventListener("click",function(){var x=this,d=document;(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen()).then(function(){x.textContent=d.fullscreenElement?"Leave full screen":"Full screen";}).catch(function(){});});
  playing(true);
  $("#pg-pad").addEventListener("click",function(e){var b=e.target.closest("button");if(b&&!b.disabled)answer(b.dataset.v,b);});
  if(G.clock){clock();tick=setInterval(clock,100);}
  ask();}
 function clock(){if(!G)return;var s=Math.max(0,(G.end-Date.now())/1000),t=$("#pg-time"),b=$("#pg-bar");
  if(t){t.textContent=Math.ceil(s);t.classList.toggle("low",s<=10);}if(b){b.style.width=(s/ROUND*100)+"%";b.classList.toggle("low",s<=10);}
  if(s<=0)end();}
 /* Deal the next element: everything in the level once, in a new order, before any comes round again. */
 function deal(){var l=LV[G.lv];if(!G.bag.length){G.bag=shuffle(l.pool);if(G.queue.length&&G.bag[0]===G.queue[G.queue.length-1].z)G.bag.push(G.bag.shift());}
  var z=G.bag.shift();G.queue.push({z:z,steps:l.make(z,G.made++)});}
 function showScore(pop){var p=$("#pg-prog");p.innerHTML='<b>'+G.score+'</b> right'+(G.clock&&G.best?' <span>'+(G.score>G.best?"New best!":"Best "+G.best)+'</span>':'')+(G.clock?'':' <span>Question '+(G.at+1)+' of '+UNTIMED+'</span>');
  p.classList.remove("pop");if(pop){void p.offsetWidth;p.classList.add("pop");}}
 function stop(){if(tick)clearInterval(tick);if(wait)clearTimeout(wait);tick=wait=null;counting=false;}
 function playing(on){document.body.classList.toggle("pg-playing",on);if(on)window.scrollTo(0,0);}
 /* iPhone Safari has no full screen for web pages, so the button only shows where the browser supports it. */
 function canFull(){return !!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);}
 function table(){var h="",c,p,heads={1:1,2:2,13:3,14:4,15:5,16:6,17:7,18:0};
  for(c=1;c<=18;c++)if(heads[c]!==undefined)h+='<span class="pg-gh" style="grid-column:'+c+';grid-row:1">'+heads[c]+'</span>';
  PT.forEach(function(e){h+='<button type="button" class="pg-c" data-z="'+e[0]+'" style="grid-column:'+col(e)+';grid-row:'+(e[4]+1)+'" aria-label="'+e[2]+'"><span class="pg-ar">'+e[3]+'</span><span class="pg-s">'+e[1]+'</span><span class="pg-z">'+e[0]+'</span></button>';});
  return h;}
 function item(){return G.queue[G.at];}
 function cur(){return item().steps[G.step];}
 function ask(){var s=cur();G.lock=false;G.tries=0;
  showScore();
  $("#pg-q").innerHTML=s.q;$("#pg-msg").textContent="";$("#pg-msg").className="pg-msg";
  $("#pg-pad").innerHTML=buttons(s.opts);$("#pg-pad").dataset.n=(s.opts||[]).length;
  $("#pg-tile").innerHTML=s.tile?ptTile(PTZ[s.show],true):"";mark(s.tile?s.show:null,"here");}
 function mark(z,cls){Array.prototype.forEach.call(document.querySelectorAll(".pg-c.good,.pg-c.bad,.pg-c.here"),function(b){b.classList.remove("good","bad","here");});
  if(z)Array.prototype.forEach.call(document.querySelectorAll('.pg-c[data-z="'+z+'"]'),function(b){b.classList.add(cls);});}
 function tapTable(ev){var b=ev.target.closest(".pg-c");if(b)choose(+b.dataset.z,b);}
 function choose(z){var s=cur();if(!s.z||G.lock)return;if(z===s.z)right();else wrong("That is "+PTZ[z][1]+", "+nm(PTZ[z])+".",z);}
 function answer(v,b){var s=cur();if(!s.opts||G.lock)return;if(v===s.a){b.classList.add("good");right();}else{b.disabled=true;b.classList.add("bad");wrong("Not quite.");}}
 function right(){var s=cur(),it=item(),first=!G.tries;G.lock=true;mark(s.z||s.show,"good");
  if(first){G.score++;showScore(true);}
  var m=$("#pg-msg");m.className="pg-msg good";m.innerHTML="✓ "+s.ok;
  wait=setTimeout(function(){wait=null;if(!G)return;if(G.step+1<it.steps.length){G.step++;return ask();}
   G.step=0;G.at++;if(!G.clock&&G.at>=UNTIMED)return end();if(G.at>=G.queue.length)deal();ask();},first&&G.clock?450:1200);}
 function wrong(t,z){var s=cur(),it=item(),l=LV[G.lv];G.tries++;if(G.clock)G.end-=PENALTY*1000;
  if(!it.missed){it.missed=true;if(G.missed.indexOf(it.z)<0)G.missed.push(it.z);
   while(G.queue.length<G.at+1+BACK)deal();G.queue.splice(G.at+1+BACK,0,{z:it.z,steps:it.steps});}
  var m=$("#pg-msg"),target=s.z||s.show,e=PTZ[target];m.className="pg-msg bad";
  if(z)mark(z,"bad");
  m.textContent=t+" "+s.clue+(G.clock?" (−"+PENALTY+" s)":"");
  if(G.tries>1){if(s.z)m.textContent=t+" "+where(e)+" Tap the outlined one.";mark(target,"here");}}

 /* ---------- Result ---------- */
 function end(){var i=G.lv,l=LV[i],n=G.score,timed=G.clock,old=store.best[i]||{},st=timed?l.goal.filter(function(g){return n>=g;}).length:0,best=timed&&n>(old.score||0),won=timed&&beat(i,n),missed=G.missed.slice(0,6),more=timed&&st<3?l.goal[st]-n:0;
  stop();if(timed){store.best[i]={score:Math.max(n,old.score||0),stars:Math.max(st,old.stars||0)};save();}
  G=null;playing(false);document.body.dataset.view="page";var nxt=i+1<LV.length,go=timed?st>1:n>=8;
  ctx.render((timed&&(st===3||best&&old.score)&&window.KeystoneFeedback?'<p class="pg-cheer">'+KeystoneFeedback.markup("complete",{animate:true,label:best&&old.score?"New best!":"Round "+(i+1)+" complete"})+'</p>':'')+
   '<h1>'+(timed?(won?"You beat "+WHO+"!":st===3?"You cooked!":st===2?"Nice work!":"Time’s up!"):"Round finished")+'</h1>'+(timed?'<p class="pg-big">'+starRow(st,won)+'</p>':'')+
   '<p class="pg-score"><b>'+n+'</b> '+(timed?'right in '+ROUND+' seconds':'right first time')+'</p>'+
   (timed?'<p>'+(old.score&&!best?'Your best is '+old.score+'. ':'')+(more?more+' more for '+["one star","two stars","three stars"][st]+'.':'')+'</p>':'')+
   (timed&&l.top&&!won?'<p>'+WHO+'’s top score: <b>'+l.top+'</b>. Get '+(l.top+1)+' to turn your stars blue.</p>':'')+
   (missed.length?'<h2>Look at these again</h2><ul class="pg-miss">'+missed.map(function(z){var e=PTZ[z],g=ptGroup(e);return '<li>'+ptTile(e,true)+'<span>'+(z===1?"On its own":g===null?"Transition metal":"Group "+g)+'</span></li>';}).join("")+'</ul>':'')+
   '<div class="endbtns pg-end">'+(go?(nxt?'<button type="button" class="btn primary big" id="pg-next">Next: '+esc(LV[i+1].name)+'</button>':'<a class="btn primary big" href="#practice-ions">Next: Formulae of ionic compounds</a>')+'<button type="button" class="btn" id="pg-again">'+(timed?"Beat my score":"Play again")+'</button>':'<button type="button" class="btn primary big" id="pg-again">'+(timed?"Beat my score":"Play again")+'</button>')+'<button type="button" class="btn" id="pg-home">All rounds</button></div>');
  var n=$("#pg-next");if(n)n.addEventListener("click",function(){intro(i+1);});
  $("#pg-again").addEventListener("click",function(){countdown(i);});$("#pg-home").addEventListener("click",function(){home();});}
 return {start:home,leave:function(){stop();playing(false);G=null;},isActive:function(){return !!G||counting;},_levels:LV,_now:function(){return G&&{step:cur(),at:G.at,score:G.score,end:G.end};}};
}
window.GcsePeriodicGame={create:create};
})();
