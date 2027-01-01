/* Dot and cross builder, periodic table data and electron-shell drawings for the GCSE course.
   Shared by the course page (/gcse/) and the Learn lesson pages. Classic script: its functions are globals.
   It expects the page to provide L (practice state), $, $$, esc and capF, as the course page does; a lesson page
   supplies small versions of them (see /assets/school-catchup-dotx.js). */
/* Helpers. The course page (an IIFE) hands over its practice state and the few drawings it keeps privately by setting
   DXH.L, DXH.tgtSVG, DXH.csSVG, DXH.amodG, DXH.amodChoiceText, DXH.WSTGT_D and DXH.CS. A lesson page sets only DXH.L. */
var DXH={};
function dxL(){return DXH.L();}
function dxQS(s,r){return (r||document).querySelector(s);}
function dxQSA(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function dxEsc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dxArt(w){return (/^[aeiou]/i.test(w)?"An ":"A ")+w;}
function dxCap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
var PT=[[1,"H","Hydrogen","1",1,1],[2,"He","Helium","4",1,18],
[3,"Li","Lithium","7",2,1],[4,"Be","Beryllium","9",2,2],[5,"B","Boron","11",2,13],[6,"C","Carbon","12",2,14],[7,"N","Nitrogen","14",2,15],[8,"O","Oxygen","16",2,16],[9,"F","Fluorine","19",2,17],[10,"Ne","Neon","20",2,18],
[11,"Na","Sodium","23",3,1],[12,"Mg","Magnesium","24",3,2],[13,"Al","Aluminium","27",3,13],[14,"Si","Silicon","28",3,14],[15,"P","Phosphorus","31",3,15],[16,"S","Sulfur","32",3,16],[17,"Cl","Chlorine","35.5",3,17],[18,"Ar","Argon","40",3,18],
[19,"K","Potassium","39",4,1],[20,"Ca","Calcium","40",4,2],[21,"Sc","Scandium","45",4,3],[22,"Ti","Titanium","48",4,4],[23,"V","Vanadium","51",4,5],[24,"Cr","Chromium","52",4,6],[25,"Mn","Manganese","55",4,7],[26,"Fe","Iron","56",4,8],[27,"Co","Cobalt","59",4,9],[28,"Ni","Nickel","59",4,10],[29,"Cu","Copper","63.5",4,11],[30,"Zn","Zinc","65",4,12],[31,"Ga","Gallium","70",4,13],[32,"Ge","Germanium","73",4,14],[33,"As","Arsenic","75",4,15],[34,"Se","Selenium","79",4,16],[35,"Br","Bromine","80",4,17],[36,"Kr","Krypton","84",4,18],
[37,"Rb","Rubidium","85",5,1],[38,"Sr","Strontium","88",5,2],[39,"Y","Yttrium","89",5,3],[40,"Zr","Zirconium","91",5,4],[41,"Nb","Niobium","93",5,5],[42,"Mo","Molybdenum","96",5,6],[43,"Tc","Technetium","[98]",5,7],[44,"Ru","Ruthenium","101",5,8],[45,"Rh","Rhodium","103",5,9],[46,"Pd","Palladium","106",5,10],[47,"Ag","Silver","108",5,11],[48,"Cd","Cadmium","112",5,12],[49,"In","Indium","115",5,13],[50,"Sn","Tin","119",5,14],[51,"Sb","Antimony","122",5,15],[52,"Te","Tellurium","128",5,16],[53,"I","Iodine","127",5,17],[54,"Xe","Xenon","131",5,18],
[55,"Cs","Caesium","133",6,1],[56,"Ba","Barium","137",6,2],[57,"La","Lanthanum","139",6,3],[72,"Hf","Hafnium","178",6,4],[73,"Ta","Tantalum","181",6,5],[74,"W","Tungsten","184",6,6],[75,"Re","Rhenium","186",6,7],[76,"Os","Osmium","190",6,8],[77,"Ir","Iridium","192",6,9],[78,"Pt","Platinum","195",6,10],[79,"Au","Gold","197",6,11],[80,"Hg","Mercury","201",6,12],[81,"Tl","Thallium","204",6,13],[82,"Pb","Lead","207",6,14],[83,"Bi","Bismuth","209",6,15],[84,"Po","Polonium","[209]",6,16],[85,"At","Astatine","[210]",6,17],[86,"Rn","Radon","[222]",6,18],
[87,"Fr","Francium","[223]",7,1],[88,"Ra","Radium","[226]",7,2],[89,"Ac","Actinium","[227]",7,3],[104,"Rf","Rutherfordium","[261]",7,4],[105,"Db","Dubnium","[262]",7,5],[106,"Sg","Seaborgium","[266]",7,6],[107,"Bh","Bohrium","[264]",7,7],[108,"Hs","Hassium","[277]",7,8],[109,"Mt","Meitnerium","[268]",7,9],[110,"Ds","Darmstadtium","[271]",7,10],[111,"Rg","Roentgenium","[272]",7,11],[112,"Cn","Copernicium","[285]",7,12],[113,"Nh","Nihonium","[286]",7,13],[114,"Fl","Flerovium","[289]",7,14],[115,"Mc","Moscovium","[289]",7,15],[116,"Lv","Livermorium","[293]",7,16],[117,"Ts","Tennessine","[294]",7,17],[118,"Og","Oganesson","[294]",7,18]];
var PTZ={},PTS={};PT.forEach(function(e){PTZ[e[0]]=e;PTS[e[1]]=e;});
function ptGroup(e){var c=e[5];return c<=2?c:c>=13?(c===18?0:c-10):null;}
function ptTile(e,big){return '<div class="pt-tile'+(big?' big':'')+'"><span class="pt-ar">'+e[3]+'</span><span class="pt-sym">'+e[1]+'</span>'+(big?'<span class="pt-name">'+e[2]+'</span>':'')+'<span class="pt-z">'+e[0]+'</span></div>';}
var VAL={H:1,C:4,N:5,O:6,F:7,Cl:7,Br:7,I:7,S:6};
function dcMark(m,x,y,s){s=s||1;return m==="x"?'<path class="dc-x" d="M'+(x-3.3*s)+' '+(y-3.3*s)+'l'+(6.6*s)+' '+(6.6*s)+'M'+(x+3.3*s)+' '+(y-3.3*s)+'l'+(-6.6*s)+' '+(6.6*s)+'"/>':'<circle class="dc-o" cx="'+x+'" cy="'+y+'" r="'+(3*s)+'"/>';}
/* 15 November (v1.1): no ring at the centre (it could be mistaken for an electron or a shell; AQA accepts circles for electrons).
   The element symbol is shown plain in the centre, as in AQA's own model diagrams. */
function dcAtomG(sp,cx,cy,withSym){var g='',b=withSym?22:15,R=function(k){return b+15*k;};
 sp.sh.forEach(function(st,k){var r=R(k);g+='<circle class="dc-shell" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>';
  var n=st.length,CP=[-90,0,90,180];
  st.split("").forEach(function(m,i){var pnt=i%4,ang=CP[pnt],paired=n>pnt+4;
   if(k===0&&n===2)ang=i===0?-90:90;else if(paired)ang+=i>=4?14:-14;
   var a=ang*Math.PI/180;g+=dcMark(m,cx+r*Math.cos(a),cy+r*Math.sin(a));});});
 if(withSym)g+='<text class="dc-sym" x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle">'+dxEsc(sp.sym)+'</text>';
 var rr=R(Math.max(0,sp.sh.length-1))+9;
 if(sp.br){g+='<path class="dc-br" d="M'+(cx-rr+8)+' '+(cy-rr)+'h-8v'+(2*rr)+'h8M'+(cx+rr-8)+' '+(cy-rr)+'h8v'+(2*rr)+'h-8"/>';
  if(sp.ch)g+='<text class="dc-ch" x="'+(cx+rr+4)+'" y="'+(cy-rr+10)+'">'+dxEsc(sp.ch)+'</text>';}
 return {g:g,w:2*rr+(sp.br&&sp.ch?26:4)};}
function dcSVG(sp,description){
 if(sp.k==="tgt")return DXH.tgtSVG(sp.n);
 if(sp.k==="amod")return '<svg class="dcsvg" viewBox="0 0 120 120" role="img" aria-label="'+dxEsc(DXH.amodChoiceText(sp.n))+'">'+DXH.amodG(sp.n,60,60)+'</svg>';
 if(sp.k==="sym")return DXH.csSVG(sp.n);
 if(sp.k==="atom"){var a=dcAtomG(sp,0,0,1),h=a.w;return '<svg class="dcsvg" viewBox="'+(-h/2)+' '+(-h/2)+' '+(h+14)+' '+h+'" role="img" aria-label="'+dxEsc(description||dcText(sp))+'">'+a.g+'</svg>';}
 if(sp.k==="ionic"){var x=0,g='',H=0;sp.parts.forEach(function(p,i){var t=dcAtomG(p,0,0,1);H=Math.max(H,t.w);});
  sp.parts.forEach(function(p,i){var t=dcAtomG(p,x+H/2,0,1);g+=t.g;x+=t.w+10;});
  return '<svg class="dcsvg" viewBox="0 '+(-H/2-4)+' '+x+' '+(H+8)+'" role="img" aria-label="'+dxEsc(description||dcText(sp))+'">'+g+'</svg>';}
 // covalent
 var U=50,r=33,g='',xs=sp.at.map(function(a){return a.x*U;}),ys=sp.at.map(function(a){return a.y*U;});
 sp.at.forEach(function(a,i){g+='<circle class="dc-shell" cx="'+xs[i]+'" cy="'+ys[i]+'" r="'+r+'"/>';});
 var used=sp.at.map(function(){return [];}),nb=sp.at.map(function(){return 0;});
 sp.b.forEach(function(b){var i=b[0],j=b[1],o=b[2],mx=(xs[i]+xs[j])/2,my=(ys[i]+ys[j])/2,dx=xs[j]-xs[i],dy=ys[j]-ys[i],L0=Math.sqrt(dx*dx+dy*dy),px=-dy/L0,py=dx/L0;
  used[i].push(Math.atan2(dy,dx));used[j].push(Math.atan2(-dy,-dx));nb[i]+=o;nb[j]+=o;
  var k=0,n=sp.one?o:2*o;for(var e=0;e<n;e++){var off=(e-(n-1)/2)*7.5,m=e%2?sp.at[j].m:sp.at[i].m;g+=dcMark(m,mx+px*off,my+py*off,0.9);}});
 sp.at.forEach(function(a,i){var lp=sp.lp&&sp.lp[i]!=null?sp.lp[i]:Math.max(0,(VAL[a.s]-nb[i])/2);if(sp.nolp&&i===0)lp=0;
  var dirs=[-Math.PI/2,0,Math.PI/2,Math.PI].filter(function(d){return used[i].every(function(u){var df=Math.abs(Math.atan2(Math.sin(d-u),Math.cos(d-u)));return df>0.8;});});
  dirs.sort(function(p,q){var f=function(d){return Math.min.apply(null,used[i].map(function(u){return Math.abs(Math.atan2(Math.sin(d-u),Math.cos(d-u)));}).concat([9]));};return f(q)-f(p);});
  var loneDirs=lp===2&&dirs.length===1?[dirs[0]-0.48,dirs[0]+0.48]:dirs;
  for(var k=0;k<lp&&k<loneDirs.length;k++){var d=loneDirs[k],spread=loneDirs===dirs?0.2:0.14;[-spread,spread].forEach(function(o){g+=dcMark(a.m,xs[i]+r*Math.cos(d+o),ys[i]+r*Math.sin(d+o),0.9);});}
  g+='<text class="dc-sym" x="'+xs[i]+'" y="'+(ys[i]+5)+'" text-anchor="middle">'+dxEsc(a.s)+'</text>';});
 var x0=Math.min.apply(null,xs)-r-8,x1=Math.max.apply(null,xs)+r+8,y0=Math.min.apply(null,ys)-r-8,y1=Math.max.apply(null,ys)+r+8;
 return '<svg class="dcsvg" viewBox="'+x0+' '+y0+' '+(x1-x0)+' '+(y1-y0)+'" role="img" aria-label="'+dxEsc(description||dcText(sp))+'">'+g+'</svg>';}
function dcText(sp){if(sp.k==="tgt")return "Target: "+DXH.WSTGT_D()[sp.n];if(sp.k==="amod")return "Diagram: "+DXH.amodChoiceText(sp.n);if(sp.k==="sym")return "Circuit symbol: "+DXH.CS()[sp.n][1];if(sp.k==="atom")return (sp.br?"Ion ":"Atom ")+sp.sym+", electrons "+sp.sh.map(function(s){return s.length;}).join(",")+(sp.br?", in brackets, charge "+(sp.ch||"none"):"");
 if(sp.k==="ionic")return sp.parts.map(dcText).join(" and ");return "Covalent molecule: "+sp.at.map(function(a){return a.s;}).join(", ")+"; bonds "+sp.b.map(function(b){return b[2];}).join(",")+(sp.nolp?"; no lone pairs on "+sp.at[0].s:"")+(sp.one?"; one electron in each bond":"");}
function dcChoiceText(sp){
 if(sp.k==="ionic")return sp.parts.map(dcChoiceText).join(" and ");
 if(sp.k!=="atom")return dcText(sp);
 return dcText(sp)+"; "+sp.sh.map(function(shell,i){var dots=(shell.match(/o/g)||[]).length,crosses=shell.length-dots;return "shown shell "+(i+1)+": "+crosses+(crosses===1?" cross":" crosses")+" and "+dots+(dots===1?" dot":" dots");}).join("; ");
}
function dcChoiceHasDots(sp){return sp.k==="atom"?sp.sh.some(function(shell){return shell.indexOf("o")!==-1;}):sp.k==="ionic"&&sp.parts.some(dcChoiceHasDots);}
/* ---------- Skills practice: build a dot and cross diagram (15 November) ----------
   The pupil is given the periodic table entry. They add shells (inner first), add dots or crosses
   to each shell, choose whether to add square brackets, and choose the charge. Then Check. */
function shellFill(n){var out=[],cap=[2,8,8,2];for(var k=0;n>0;k++){var c=Math.min(n,cap[k]||8);out.push(c);n-=c;}return out;}
var DX_NAMES={9:"fluoride",17:"chloride",8:"oxide",16:"sulfide"};
var DX_CH={"1":"+","2":"2+","-1":"−","-2":"2−"};
function dxTarget(q){var e=PTZ[q.z],n=q.z-(q.ion||0);return {e:e,counts:shellFill(n),ch:q.ion?DX_CH[String(q.ion)]:""};}
function dxQ(z,ion){var e=PTZ[z],nm=e[2].toLowerCase(),sym=e[1];
 var what=!ion?"an atom of "+nm:ion>0?"a"+(/^[aeiou]/.test(nm)?"n ":" ")+nm+" ion, "+sym+(ion===1?"⁺":"²⁺"):"a"+(/^[aeiou]/.test(DX_NAMES[z])?"n ":" ")+DX_NAMES[z]+" ion, "+sym+(ion===-1?"⁻":"²⁻");
 var t=shellFill(z-(ion||0));
 return {t:"dotx",z:z,ion:ion||0,q:"Draw "+what+".",res:"pt",
  why:(ion?(ion>0?e[2]+" ("+shellFill(z).join(",")+") loses "+ion+" outer electron"+(ion>1?"s":"")+". ":e[2]+" ("+shellFill(z).join(",")+") gains "+(-ion)+" electron"+(ion<-1?"s":"")+" to fill its outer shell. "):"")+"Electrons: "+t.join(",")+"."+(ion?" An ion is drawn in square brackets with its charge ("+DX_CH[String(ion)]+")."+(ion<0?" The gained electron"+(ion<-1?"s are":" is")+" shown with the other symbol.":""):"")};}
function dxHTML(q){var T=dxTarget(q),P=q.parts||[[q.z,q.ion]],out=q.mode==="outer";
 return '<div class="dx'+(P.length>1?' dx-two':'')+'"><div class="dx-top"><div class="dx-tiles">'+P.map(function(p){return ptTile(PTZ[p[0]],true);}).join("")+'</div><div id="dxpic" class="dx-pic" aria-live="polite"></div></div>'+
 (P.length>1?'<fieldset class="dx-row"><legend class="dx-l">You are building</legend><div class="dx-ch">'+P.map(function(p,i){return '<label class="schip"><input type="radio" name="dxpart" value="'+i+'"'+(i?'':' checked')+'><span>'+dxEsc(dxCap(dxIonName(p[0],p[1])))+'</span></label>';}).join("")+'</div></fieldset>':'')+
 '<div class="dx-row"><button type="button" class="btn" data-dx="addsh">＋ Add '+(out?'outer shell':'shell')+'</button><button type="button" class="btn" data-dx="remsh">－ Remove shell</button></div>'+
 '<fieldset class="dx-row"><legend class="dx-l">Add electrons as</legend><div class="dx-ch"><label class="schip"><input type="radio" name="dxm" value="x" checked><span>× Cross</span></label><label class="schip"><input type="radio" name="dxm" value="o"><span>• Dot</span></label></div></fieldset>'+
 '<div id="dxshells"></div>'+
 '<div class="dx-row"><label class="dx-chk"><input type="checkbox" id="dxbr"> Square brackets [ ]</label></div>'+
 '<fieldset class="dx-row"><legend class="dx-l">Charge</legend><div class="dx-ch">'+["none","+","2+","−","2−"].map(function(c){return '<label class="schip"><input type="radio" name="dxch" value="'+(c==="none"?"":c)+'"'+(c==="none"?" checked":"")+'><span>'+(c==="none"?"No charge":c)+'</span></label>';}).join("")+'</div></fieldset></div>';}
function dxDraw(){var st=dxL().cur.dx,q=dxL().cur.q,e=PTZ[q.z],out=q.mode==="outer";
 if(q.parts&&q.parts.length>1)dxQS("#dxpic").innerHTML=dcSVG({k:"ionic",parts:dxL().cur.dxs.map(function(x,i){return {k:"atom",sym:PTZ[q.parts[i][0]][1],sh:x.sh,br:x.br?1:0,ch:x.ch};})});
 else dxQS("#dxpic").innerHTML=st.sh.length||(out&&(st.br||st.ch))?dcSVG({k:"atom",sym:e[1],sh:st.sh,br:st.br?1:0,ch:st.ch}):'<p class="small">'+(out?'Add the outer shell, or the brackets, and charge.':'Start by adding the first shell.')+'</p>';
 dxQS("#dxshells").innerHTML=st.sh.map(function(s,k){return '<div class="dx-shell"><span>'+(out?'Outer shell':'Shell '+(k+1))+': <strong>'+s.length+'</strong> '+(s.length?'('+s.replace(/x/g,"×").replace(/o/g,"•")+')':'')+'</span><button type="button" class="btn" data-dx="rem" data-k="'+k+'" aria-label="Remove an electron from shell '+(k+1)+'">－</button><button type="button" class="btn primary" data-dx="add" data-k="'+k+'" aria-label="Add an electron to shell '+(k+1)+'">＋</button></div>';}).join("");}
function wireDx(q){var f=DXH.form?DXH.form():dxQS("#qf");dxL().cur.dxs=(q.parts||[0]).map(function(){return {sh:[],br:false,ch:""};});dxL().cur.dxi=0;dxL().cur.dx=dxL().cur.dxs[0];dxDraw();
 f.addEventListener("click",function(e){var b=e.target.closest?e.target.closest("[data-dx]"):null;if(!b||dxL().phase!=="q")return;var st=dxL().cur.dx,a=b.dataset.dx,k=+b.dataset.k;
  var m=(f.querySelector('input[name="dxm"]:checked')||{}).value||"x";
  if(a==="addsh"){if(q.mode==="outer"&&st.sh.length>=1)dxQS("#msg").textContent="Bonding diagrams show only the outer shell.";else if(st.sh.length<4)st.sh.push("");}
  else if(a==="remsh"){st.sh.pop();}
  else if(a==="add"){if(st.sh[k].length<8)st.sh[k]+=m;else dxQS("#msg").textContent="A shell can hold at most 8 electrons here.";}
  else if(a==="rem"){st.sh[k]=st.sh[k].slice(0,-1);}
  dxDraw();});
 f.addEventListener("change",function(e){var st=dxL().cur.dx;if(e.target.id==="dxbr")st.br=e.target.checked;if(e.target.name==="dxch")st.ch=e.target.value;
  if(e.target.name==="dxpart"){dxL().cur.dxi=+e.target.value;st=dxL().cur.dx=dxL().cur.dxs[dxL().cur.dxi];dxQS("#dxbr").checked=st.br;dxQSA('input[name="dxch"]',f).forEach(function(r){r.checked=r.value===st.ch;});dxQS("#msg").textContent="";}
  dxDraw();});}
function dxIonName(z,ion){return (ion<0?DX_NAMES[z]:PTZ[z][2].toLowerCase())+" ion";}
/* Bonding levels (v1.1, 15 November): outer shell only, as AQA's bonding diagrams and mark schemes do.
   A positive ion may be drawn with no outer electrons (as in AQA's own sodium chloride example) or with the full shell underneath. */
function dxCheckOuter(q,f){var probs=[],tips=[],P=q.parts,multi=P.length>1;
 if(dxL().cur.dxs.every(function(st){return !st.sh.join("").length&&!st.ch&&!st.br;})){dxQS("#msg").textContent="Add the outer shell and electrons, or the brackets and charge, first.";return null;}
 dxQS("#msg").textContent="";
 P.forEach(function(p,i){var z=p[0],ion=p[1],st=dxL().cur.dxs[i],nm=dxIonName(z,ion),pre=multi?dxCap(nm)+": ":"",o=st.sh.join(""),n=o.length,own=shellFill(z).slice(-1)[0],ch=DX_CH[String(ion)];
  if(ion>0){if(n!==0&&n!==shellFill(z-ion).slice(-1)[0])probs.push(pre+"Recheck the electrons left after the atom forms this ion.");}
  else if(n!==8)probs.push(pre+"Recheck the outer-shell electrons after the atom forms this ion.");
  else{var xs=(o.match(/x/g)||[]).length,g=-ion;if(xs!==g&&8-xs!==g)tips.push(pre+"Show the "+(g>1?g+" gained electrons":"gained electron")+" with the other symbol, so it is clear where "+(g>1?"they":"it")+" came from.");}
  if(st.ch!==ch)probs.push(pre+"Recheck the charge at the top right.");
  if(!st.br)tips.push(pre+"Draw the ion inside square brackets, with the charge at the top right. This is how AQA draws ions.");});
 dxQSA("button,input",f).forEach(function(x){if(x.id!=="act")x.disabled=true;});
 var ok=!probs.length;
 return {ok:ok,head:ok?"":"✗ Not quite",note:ok?(tips.length?"✓ The electrons are right. Tip: "+tips.join(" "):""):probs.concat(tips).join(" ")};}
function dxOuterAns(q){return q.parts.map(function(p){var ion=p[1];return {k:"atom",sym:PTZ[p[0]][1],sh:ion>0?[]:["x".repeat(8+ion)+"o".repeat(-ion)],br:1,ch:DX_CH[String(ion)]};});}
function dxQOuter(parts,nameF){var P=parts.map(function(p){var e=PTZ[p[0]];return {nm:dxIonName(p[0],p[1]),f:e[1]+(p[1]===1?"⁺":p[1]===2?"²⁺":p[1]===-1?"⁻":"²⁻"),own:shellFill(p[0]).slice(-1)[0],full:shellFill(p[0]-p[1]).slice(-1)[0],ion:p[1],el:e[2]};});
 var q={t:"dotx",mode:"outer",parts:parts,z:parts[0][0],ion:parts[0][1],res:"pt"};
 if(parts.length===1){q.q="Draw "+dxArt(P[0].nm).replace(/^A/,"a")+", "+P[0].f+". Show only the outer shell, as in a bonding diagram.";}
 else q.q="Draw "+nameF+", showing only the outer shells. Build each ion in turn: tap its name to switch.";
 q.why=P.map(function(x){return x.ion>0?x.el+" loses its "+(x.own===1?"outer electron":x.own+" outer electrons")+": "+x.f+" is drawn with no outer electrons (or with the full shell of "+x.full+" underneath)."
   :x.el+" gains "+(-x.ion)+" electron"+(x.ion<-1?"s":"")+": "+x.f+" has 8 outer electrons, "+(8+x.ion)+" of its own and "+(-x.ion)+" gained (shown with the other symbol).";}).join(" ")+" Each ion goes in square brackets with its charge.";
 return q;}
function dxCheck(q,f){if(q.mode==="outer")return dxCheckOuter(q,f);var st=dxL().cur.dx,T=dxTarget(q),probs=[],tips=[];/* probs = chemistry errors (marked wrong); tips = drawing conventions (still marked right) */
 if(!st.sh.length||st.sh.every(function(s){return !s.length;})){dxQS("#msg").textContent="Add a shell and some electrons first.";return null;}
 dxQS("#msg").textContent="";
 var sh=st.sh.slice();while(sh.length>T.counts.length&&q.ion>0&&!sh[sh.length-1].length)sh.pop();
 var counts=sh.map(function(s){return s.length;}),tot=counts.reduce(function(a,b){return a+b;},0),want=T.counts.reduce(function(a,b){return a+b;},0);
 if(tot!==want)probs.push("Recheck the total number of electrons for this "+(q.ion?"ion":"atom")+".");
 else if(counts.join()!==T.counts.join())probs.push("Recheck how the electrons are distributed between the shells.");
 var all=sh.join(""),xs=(all.match(/x/g)||[]).length,os=(all.match(/o/g)||[]).length;
 if(q.ion<0&&tot===want){var outer=sh[sh.length-1],gain=-q.ion,ox=(outer.match(/x/g)||[]).length,oo=(outer.match(/o/g)||[]).length,minor=Math.min(xs,os);
  if(!(minor===gain&&(ox===gain&&xs===gain||oo===gain&&os===gain)))tips.push("Show the "+(gain>1?gain+" gained electrons":"gained electron")+" with the other symbol – for example, a dot when all the others are crosses. AQA accepts either, but it shows clearly where "+(gain>1?"they":"it")+" came from.");}
 else if(q.ion>=0&&xs&&os)tips.push("Use one symbol for "+(q.ion?"the ion’s":"an atom’s")+" own electrons. AQA accepts a mixture, but one symbol is clearer.");
 if(q.ion&&!st.br)tips.push("Draw an ion inside square brackets, with the charge at the top right. This is how AQA draws ions, so it is the safe way.");
 if(!q.ion&&st.br)tips.push("An atom has no overall charge, so it does not need square brackets.");
 if(q.ion&&st.ch!==T.ch)probs.push("Recheck the charge at the top right.");
 if(!q.ion&&st.ch)probs.push("An atom has no charge: protons and electrons are equal.");
 dxQSA("button,input",f).forEach(function(x){if(x.id!=="act")x.disabled=true;});
 var ok=!probs.length;
 return {ok:ok,head:ok?"":"✗ Not quite",note:ok?(tips.length?"✓ The electrons are right. Tip: "+tips.join(" "):""):probs.concat(tips).join(" ")};}
function dxFeedbackText(sp){if(sp.k==="ionic")return sp.parts.map(dxFeedbackText).join(" and ");if(!sp.sh.length)return (sp.br?"Ion ":"Atom ")+sp.sym+", no electron shells shown"+(sp.br?", in brackets, charge "+(sp.ch||"none"):"");return dcChoiceText(sp);}
function dxFeedbackSVG(sp){return dcSVG(sp,dxFeedbackText(sp));}
function dxAnswer(q){if(q.mode==="outer"){var A=dxOuterAns(q);return '<p><strong>Answer:</strong> '+q.parts.map(function(p){return dxCap(dxIonName(p[0],p[1]))+(p[1]>0?': no outer electrons (or the full shell of '+shellFill(p[0]-p[1]).slice(-1)[0]+')':': 8 outer electrons, '+(-p[1])+' gained')+', in square brackets, charge '+DX_CH[String(p[1])];}).join('; ')+'.</p><div class="dx-ans">'+dxFeedbackSVG(A.length>1?{k:"ionic",parts:A}:{k:"atom",sym:A[0].sym,sh:A[0].sh,br:1,ch:A[0].ch})+'</div>';}
 var T=dxTarget(q),e=T.e,sh=T.counts.map(function(n){return "x".repeat(n);});
 if(q.ion<0){var g=-q.ion,l=sh.length-1;sh[l]="x".repeat(T.counts[l]-g)+"o".repeat(g);}
 return '<p><strong>Answer:</strong> '+T.counts.join(",")+(q.ion?", in square brackets with a charge of "+T.ch:"")+'.</p><div class="dx-ans">'+dxFeedbackSVG({k:"atom",sym:e[1],sh:sh,br:q.ion?1:0,ch:T.ch})+'</div>';}
function dxPick(a){return a[Math.floor(Math.random()*a.length)];}
var DOTX_LEVELS=[
 {name:"Atoms 1 to 10",gen:function(){var q=dxQ(dxPick([1,2,3,4,5,6,7,8,9,10]),0);q.hint="The atomic number is the number of electrons in the atom. Up to 2 go in the first shell, then up to 8.";return q;}},
 {name:"Atoms 11 to 20",gen:function(){var q=dxQ(dxPick([11,12,13,14,15,16,17,18,19,20]),0);q.hint="Fill the shells 2, then 8, then 8, then the rest.";return q;}},
 {name:"Positive ions",gen:function(){var p=dxPick([[3,1],[11,1],[19,1],[4,2],[12,2],[20,2]]);var q=dxQ(p[0],p[1]);q.hint="Metals lose their outer electrons. Group 1 loses 1 (charge +); Group 2 loses 2 (charge 2+).";return q;}},
 {name:"Negative ions",gen:function(){var p=dxPick([[9,-1],[17,-1],[8,-2],[16,-2]]);var q=dxQ(p[0],p[1]);q.hint="Non-metals gain electrons to fill the outer shell. Group 7 gains 1 (charge −); Group 6 gains 2 (charge 2−). Show the gained electrons with the other symbol.";return q;}}];
