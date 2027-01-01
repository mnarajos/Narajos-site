/* Lesson hub pilot (A-level Topic 2, December 2026).
   Topic page: one row per lesson – the title opens the lesson, with one Revise shortcut beside it.
   Learn page: "More for this lesson" under the route tabs, and an Independent Practice button after the teaching.
   Navigation only: no address, saved answer or lesson content changes. See docs/learning-and-ui-standards.md. */
(function(){
 "use strict";
 var TOPICS=["a1","a2","a3","a4","a5","a6","a7","a8"];
 var IMMUNITY={href:"/alevel/independent-practice/immunity-evidence/",name:"immune responses and vaccines"};
 /* Independent Practice and required practical for each lesson, where one exists. */
 function sk(id,name){return {id:id,name:name};}
 function ex(id,name){return {href:"#exam-"+id,name:name};}
 /* A lesson link opens a simulation that has questions in Guided mode (?mode=guided): the model with a few short checks.
    See /assets/sim-modes.js. The list of simulations opens the same page in Explore. */
 var MUSCLE="/alevel/muscle-contraction/",SYNAPSE="/alevel/synapse/",SUMMATION="/alevel/summation/",GENEX="/teaching/simulations/gene-expression-mutation/?view=",HW_VIDEO={id:"mpm8-pTEmJ4",name:"Hardy–Weinberg"},DI_VIDEO={id:"_1H9S7QixwY",name:"Dihybrid and linkage"};
 /* What the site cannot work out for itself: each maths skill and each topic's own exam skill is matched by hand to
    the lesson that uses it; curated videos get a short title; models count as simulations. */
 var EXTRAS={a1:{
  replication:{video:{id:"QNZmc5aJgSI",name:"DNA replication"}},
  nucleic:{skill:sk("basefreq","Base frequencies in DNA")},tests:{skill:sk("dil","Dilution series")},
  atp:{practice:{href:"/alevel/independent-practice/co-transport/#kidney",name:"ATP use in active transport"}},
  enzfactors:{video:{"id":"53lF5xi-eWk","name":"Factors affecting enzyme activity"},skill:sk("arate","Rates from enzyme results")},enzfactors2:{video:{"id":"53lF5xi-eWk","name":"Enzyme concentrations and inhibitors"},skill:sk("perr","Uncertainty and percentage error")}
 },a3:{
  insects:{video:{"id":"Zpzhwdt-uWs","name":"Gas exchange in insects"}},
  lungs:{video:{id:"Wyer9wvaxmM",name:"Ventilation and gas exchange"}},
  phloem:{video:{id:"JmyD6G0tyXU",name:"Sucrose translocation"}},
  sav:{video:{"id":"d8ZRi7mnCyo","name":"Surface area to volume ratio"},skill:sk("savc","Surface area to volume ratio")},lungdata:{skill:sk("ventco","Ventilation and cardiac output")},
  fish:{exam:ex("countercurrent","Countercurrent exchange"),practice:{href:"/alevel/independent-practice/haemoglobin-evidence/#fish-exchange",name:"fish-gill gradients and flow"}},
  heart:{video:{id:"2iimVfz1RYI",name:"The cardiac cycle"},exam:ex("pressures","Explain cardiac valve movements"),practice:{href:"/alevel/independent-practice/heart-dissection-evidence/#function",name:"pressure and heart valves"}}
 },a4:{
  meiosisvar:{video:{"id":"EoA82wF_dhQ","name":"Meiosis and genetic variation"}},
  transcription:{video:{"id":"7ghUcw1c9ws","name":"Transcription and RNA processing"}},
  meiosis:{video:{"id":"EoA82wF_dhQ","name":"Meiosis"},skill:sk("chromo","Chromosome numbers in mitosis and meiosis")},biodiv:{skill:sk("indiv","Index of diversity")},
  aseptic:{skills:[sk("zone","Area of a clear zone"),sk("logs","Logarithms")]},investdiv:{skill:sk("stats","Choosing and using a statistical test")},
  sampling:{skill:sk("sdbar","Standard deviation bars")},translation:{video:{"id":"7ghUcw1c9ws","name":"Protein synthesis"}}
 },a5:{
  lightdep:{video:{id:"vLcKRiE6sHE",name:"Light-dependent reaction"}},
  oxphos:{video:{id:"gh1GybbRcRU",name:"Oxidative phosphorylation"}},
  chromat:{skill:sk("rf","Rf values")},respiro:{skill:sk("respvol","Rate of respiration from a respirometer")},
  productivity:{video:{"id":"R8w7ALpBh34","name":"Energy transfer and productivity"},skill:sk("prodeff","Production and efficiency")},calvin:{video:{id:"KM61NKYvphQ",name:"The Calvin cycle"},exam:ex("calvin","Follow the Calvin cycle")}
 },a6:{
  glucose:{video:{"id":"4V83xLUxCWg","name":"Control of blood glucose"}},
  synapse:{video:{id:"DVqHoZTZedw",name:"Synaptic transmission",start:1872},simulation:SYNAPSE},summation:{simulation:SUMMATION},
  speed:{skill:sk("nerve","Nerve impulses: speed and frequency"),practice:{href:"/alevel/independent-practice/neural-evidence/",name:"nerve impulses and synapses"}},glucal:{skill:sk("dilb","Dilutions with large dilution factors")},
  secondmsg:{video:{"id":"4V83xLUxCWg","name":"Hormones and the second messenger model"},practice:{href:"/alevel/independent-practice/glucose-evidence/#liver",name:"glucagon and second messenger evidence"}},
  /* The action potential lesson holds its video and its optional PhET simulation in the page itself. */
  actionpot:{video:true,simulation:"#catchup-a6-actionpot",inPage:true},
  kidney:{simulation:"/teaching/simulations/kidney/"},loop:{simulation:"/teaching/simulations/kidney/?part=loop"},adh:{simulation:"/teaching/simulations/kidney/?view=adh"},
  heartrate:{simulation:"/teaching/simulations/cardiac-cycle/",inPage:true},
  muscle:{simulation:MUSCLE},sliding:{video:{"id":"_9slpKP_5kM","name":"Neuromuscular junction and contraction"},simulation:MUSCLE,practice:{href:"/alevel/independent-practice/muscle-fibre-evidence/#contraction",name:"contraction of a myofibril"}},sliding2:{video:{"id":"_9slpKP_5kM","name":"Neuromuscular junction and contraction"},simulation:MUSCLE},
  fibres:{practice:{href:"/alevel/independent-practice/muscle-fibre-evidence/",name:"muscle contraction and fibre types"}}
 },a7:{
  interact:{video:{"id":"g0QoqPGBEkk","name":"Competition and predation"}},
  ecosys:{video:{"id":"g0QoqPGBEkk","name":"Populations and environmental factors"}},
  genterms:{skill:sk("gratio","Genetic ratios and probabilities")},chisq:{skill:sk("chi","Calculating chi-squared"),video:{id:"8LrPbBkflfU",name:"Chi-squared"},exam:{href:"#lesson-p3s-stats",name:"Statistical-testing written practice"}},
  hweq:{video:HW_VIDEO},hardy:{skill:sk("hw","Hardy–Weinberg"),video:HW_VIDEO,exam:ex("hardy","Hardy–Weinberg calculations"),practice:{href:"/alevel/independent-practice/population-evidence/",name:"allele frequency, selection and speciation"}},
  dihybrid:{video:DI_VIDEO,exam:ex("dihybrid","Derive gametes and crosses")},linkage:{video:DI_VIDEO},epistasis:{video:{id:"PnKPj0pkzdU",name:"Epistasis"}},
  mrrc:{skill:sk("mrr","Mark–release–recapture")}
 },a8:{
  fragments:{skills:[sk("frag","Restriction fragments"),sk("logs","Logarithms")],simulation:"/teaching/simulations/gene-technologies/?mode=guided"},transfac:{exam:ex("regulation","Regulate gene expression"),simulation:GENEX+"tf"},epigen:{simulation:GENEX+"epi"},rnai:{simulation:GENEX+"si"},cancer:{simulation:"/teaching/simulations/gene-expression-mutation/?tab=cancer&mode=guided"},mut8:{simulation:"/teaching/simulations/gene-expression-mutation/?mode=guided"},fingerprint:{simulation:"/teaching/simulations/gene-technologies/?tab=gel&mode=guided"},invivo:{simulation:"/teaching/simulations/gene-technologies/?tab=rec&mode=guided"},probes:{simulation:"/teaching/simulations/gene-technologies/?tab=probe&mode=guided"},
  genome:{practice:{href:"/alevel/independent-practice/stem-cell-evidence/#different-proteins",name:"same DNA, different proteins"}}
 },a2:{
  /* video: the Learn page of these lessons opens with a linked video (the learnVideo list in index.html). */
  active:{video:{id:"zn9ypKnhQZA",name:"Co-transport"},practice:{href:"/alevel/independent-practice/co-transport/",name:"co-transport",time:"approximately 20–25 minutes"}},
  phago:{video:{id:"GTbqp5La8ls",name:"Phagocytosis"}},
  cellmed:{video:{id:"VtMguo7P_k0",name:"Cell-mediated response"},practice:IMMUNITY},humoral:{video:{id:"mrCnPEHFCs4",name:"Humoral response"},practice:IMMUNITY},vaccines:{practice:IMMUNITY},
  hiv:{practice:{href:"/alevel/independent-practice/hiv-evidence/",name:"HIV and monoclonal antibodies"}},
  fract:{simulation:"/teaching/simulations/cell-fractionation/?mode=guided",practice:{href:"/alevel/independent-practice/fractionation-evidence/",name:"cell fractionation and microscopes"}},
  micro:{skill:{id:"magu",name:"Magnification and units"},practice:{href:"/alevel/independent-practice/fractionation-evidence/#microscopes",name:"microscope calculations"}},
  membrane:{practical:4,simulation:"/alevel/beetroot/"},osmosis:{practical:3,simulation:"/alevel/water-potential/",exam:{href:"#exam-osmosis",name:"Water potential and calibration"},skill:{id:"pct",name:"Percentage change in mass"}},mitindex:{video:{"id":"nKRT0zWEEGw","name":"Root-tip squash and mitotic index"},practical:2,simulation:"/alevel/root-tip-mitosis/",skill:{id:"mitidx",name:"Mitotic index"}}
 }};
 /* Lessons are listed in specification order, grouped into parts of the topic. A lesson joins the first part whose
    pattern matches its specification reference. */
 var GROUPS={a1:[
  {label:"1A Biological molecules",match:/^3\.1\.[1-4](\.|\s|$)/},
  {label:"1B More biological molecules",match:/^3\.1\.[5-8](\.|\s|$)/}
 ],a3:[
  {label:"3A Exchange and transport systems",match:/^3\.3\.[1-3](\.|\s|$)/},
  {label:"3B More exchange and transport systems",match:/^3\.3\.4(\.|\s|$)/}
 ],a4:[
  {label:"4A DNA, RNA and protein synthesis",match:/^3\.4\.[12](\.|\s|$)/},
  {label:"4B Diversity and selection",match:/^3\.4\.[34](\.|\s|$)/},
  {label:"4C Diversity and classification",match:/^3\.4\.[5-7](\.|\s|$)/}
 ],a5:[
  {label:"5A Photosynthesis and respiration",match:/^3\.5\.[12](\.|\s|$)/},
  {label:"5B Energy transfer and nutrient cycles",match:/^3\.5\.[34](\.|\s|$)/}
 ],a6:[
  {label:"6A Stimuli and responses",match:/^3\.6\.1(\.|\s|$)/},
  {label:"6B Nervous coordination",match:/^3\.6\.[23](\.|\s|$)/},
  {label:"6C Homeostasis",match:/^3\.6\.4(\.|\s|$)/}
 ],a7:[
  {label:"7A Genetics",match:/^3\.7\.1(\.|\s|$)/},
  {label:"7B Populations and evolution",match:/^3\.7\.[23](\.|\s|$)/},
  {label:"7C Populations in ecosystems",match:/^3\.7\.4(\.|\s|$)/}
 ],a8:[
  {label:"8A Mutations and gene expression",match:/^3\.8\.[12](\.|\s|$)/},
  {label:"8B Genome projects and gene technologies",match:/^3\.8\.[34](\.|\s|$)/}
 ],a2:[
  {label:"2A Cell structure and division",match:/^3\.2\.[12](\.|$)/},
  {label:"2B Cell membranes",match:/^3\.2\.3(\.|$)/},
  {label:"2C Cells and the immune system",match:/^3\.2\.4(\.|$)/}
 ]};
 function groups(t){return active(t)&&GROUPS[t]||null;}
 function groupIndex(t,spec){
  var list=GROUPS[t]||[];
  for(var i=0;i<list.length;i++)if(list[i].match.test(String(spec||"")))return i;
  return Math.max(0,list.length-1);
 }
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function active(t){return TOPICS.indexOf(t)>-1;}
 var SIMULATIONS={1:"/alevel/enzyme-rate/",2:"/alevel/root-tip-mitosis/",3:"/alevel/water-potential/",4:"/alevel/beetroot/",6:"/alevel/antimicrobial-agar/",7:"/alevel/chromatography/",9:"/alevel/respiration/",10:"/alevel/choice-chamber/",11:"/alevel/glucose-calibration/",12:"/alevel/species-distribution/"};
 /* A lesson's extras: the hand-written entry above, then what index.html knows (required practical and its simulation,
    Independent Practice, and a consolidated application passage as a named Challenge activity). */
 function extras(t,id){
  var x=(EXTRAS[t]&&EXTRAS[t][id])||{},out={},info=window.ALevelHubInfo?window.ALevelHubInfo(t,id):null,p=(window.ALevelApplicationPassages||{})[t+"-"+id];
  Object.keys(x).forEach(function(k){out[k]=x[k];});
  if(info){
   if(!out.practical&&info.practical)out.practical=info.practical;
   if(!out.practice&&info.practice)out.practice=info.practice;
  }
  if(!out.simulation&&out.practical&&SIMULATIONS[out.practical])out.simulation=SIMULATIONS[out.practical];
  if(p)out.activity={href:"#lesson-"+t+"-"+p[0],name:p[1]};
  out.skills=out.skills||(out.skill?[out.skill]:[]);
  return out;
 }

 /* Hint icons: one small set drawn to match (same size, same outline, one accent colour each), based on the teacher's
    pictures of 13 December 2026. On a topic row they say a lesson has something more and are not links: hovering
    names them, and a click on one opens the lesson like the rest of the box. The same icons label the links in
    "More for this lesson", so their meaning is learned there. */
 /* Challenge is always the right-most icon. */
 var ICON_ORDER=["video","practice","practical","simulation","skill","exam","challenge"];
 /* A topic page keeps a place only for the kinds of icon that some lesson in that topic uses. */
 function kindsFor(t){
  var all=EXTRAS[t]||{};
  return ICON_ORDER.filter(function(kind){
   if(kind==="challenge")return true;
   return Object.keys(all).some(function(id){return all[id][kind]||(kind==="simulation"&&all[id].model);});
  });
 }
 /* With a mouse or trackpad an icon is also a shortcut to what it stands for. On touch screens it stays a hint. */
 function finePointer(){return !!(window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches);}
 var ICONS={
  challenge:["Challenge",'<path d="M12 2.8l2.75 5.75 6.25.85-4.55 4.4 1.1 6.25L12 17.1l-5.55 2.95 1.1-6.25L3 9.4l6.25-.85z" fill="#e8823f"/>'],
  practice:["Independent Practice",'<path d="M3.5 21h9"/><path d="M19.6 3.6a2 2 0 0 1 1.9 3.3L10 19.5l-4.6 1.4 1.2-4.7z" fill="#8a63d2"/><path d="M16.2 6.2l3 3"/>'],
  practical:["Required practical",'<path d="M9.2 3h5.6M10 3v5.8L5.2 18.3A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.7L14 8.8V3z" fill="var(--icon-paper)"/><path d="M7.9 14.5h8.2l1.9 3.7a.9.9 0 0 1-.8 1.3H6.8a.9.9 0 0 1-.8-1.3z" fill="#2fa7a0" stroke="none"/>'],
  skill:["Maths skill",'<rect x="4.5" y="2.5" width="15" height="19" rx="2.5" fill="var(--icon-paper)"/><rect x="7.5" y="5.5" width="9" height="4" rx="1" fill="#57b86b"/><path d="M8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01" stroke-width="2.2"/>'],
  learn:["Learn",'<path d="M11.900 5.100C10.800 3.300 8 3.200 6.900 5c-2 .2-3.200 2.100-2.600 3.900-1.700 1.200-1.800 3.800-.1 5 -.3 2 1.300 3.700 3.200 3.500 1 1.700 3.500 1.800 4.500.2z" fill="#f08aa6"/><path d="M12.100 5.100C13.200 3.300 16 3.200 17.100 5c2 .2 3.200 2.100 2.600 3.900 1.700 1.200 1.800 3.800.1 5 .3 2-1.300 3.700-3.200 3.500-1 1.700-3.500 1.800-4.500.2z" fill="#f08aa6"/><path d="M12 5v12.700M6.800 8.300c1.300-.3 2.300.3 2.700 1.400M5.300 12.400c1.400.2 2.600-.3 3.300-1.300M8.600 15.400c.2-1 .900-1.700 1.900-1.900M17.200 8.300c-1.300-.3-2.300.3-2.700 1.400M18.700 12.400c-1.400.2-2.600-.3-3.300-1.300M15.400 15.400c-.2-1-.9-1.700-1.900-1.900" stroke-width="1.200"/><path d="M12 17.700v2.800" />'],
  revise:["Revise",'<path d="M19.500 12a7.500 7.500 0 0 1-13.200 4.900M4.500 12a7.500 7.500 0 0 1 13.200-4.900" stroke="#00a38a" stroke-width="2.800"/><path d="M18.100 3.200v4.200h-4.200M5.900 20.800v-4.200h4.200" stroke="#00a38a" stroke-width="2.800"/>'],
  exam:["Exam skill",'<rect x="5" y="4.500" width="14" height="16" rx="2" fill="var(--icon-paper)"/><rect x="9" y="2.800" width="6" height="3.400" rx="1.200" fill="#e0a526"/><path d="M8.500 13.200l2.400 2.400 4.600-5.200" stroke="#2f9e5b" stroke-width="2.200"/>'],
  video:["Video",'<rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="var(--icon-paper)"/><path d="M10 8.8l5.2 3.2-5.2 3.2z" fill="#d94f4f"/>'],
  simulation:["Simulation",'<rect x="2.5" y="3.5" width="19" height="17" rx="2.5" fill="var(--icon-paper)"/><path d="M6 9h12M6 15h12"/><circle cx="9.5" cy="9" r="2.4" fill="#3b82c4"/><circle cx="14.8" cy="15" r="2.4" fill="#3b82c4"/>']
 };
 function iconDrawing(kind){return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICONS[kind][1]+'</svg>';}
 function icon(kind,label,href,title){
  label=label||ICONS[kind][0];
  var inside=iconDrawing(kind)+'<span class="sr-only">'+esc(label)+'</span>';
  var muscle=/^\/alevel\/(?:muscle-contraction|synapse)\//.test(href||'');
  if(muscle){label+=' (opens in a new tab)';inside=iconDrawing(kind)+'<span class="sr-only">'+esc(label)+'</span>';}
  if(href)return '<a'+(muscle?' target="_blank" rel="noopener noreferrer"':'')+' class="lesson-icon" data-icon="'+kind+'" data-tip="'+esc(label)+'" href="'+esc(href)+'" aria-label="'+esc(label+": "+title)+'">'+inside+'</a>';
  return '<span class="lesson-icon" data-icon="'+kind+'" data-tip="'+esc(label)+'">'+inside+'</span>';
 }
 /* "3.2.1.1" is shown as "2.1.1" and opens that section of the specification on the AQA website. */
 var SPEC_BASE="https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/";
 var SPEC_PAGES={1:"biological-molecules",2:"cells",3:"organisms-exchange-substances-with-their-environment",4:"genetic-information-variation-and-relationships-between-organisms",5:"energy-transfers-in-and-between-organisms-a-level-only",6:"organisms-respond-to-changes-in-their-internal-and-external-environments-a-level-only",7:"genetics-populations-evolution-and-ecosystems-a-level-only",8:"the-control-of-gene-expression-a-level-only"};
 function specLinks(spec){
  return String(spec||"").split("·").map(function(part){
   var m=/^\s*3\.([1-8])((?:\.\d+)+)\s*$/.exec(part);if(!m)return "";
   var full="3."+m[1]+m[2];
   /* The no-break space keeps the reference on the same line as the last word of the title. */
   return '\u00a0<a class="lesson-row-spec" href="'+SPEC_BASE+SPEC_PAGES[m[1]]+'#:~:text='+full+'" target="_blank" rel="noopener" aria-label="AQA specification '+full+' (opens the AQA website in a new tab)">'+m[1]+m[2]+'</a>';
  }).filter(Boolean).join("");
 }

 /* One lesson row on a topic page. The whole box opens the lesson; the specification reference and the Revise shortcut
    sit above it as their own links. o: {t,id,title,href,revise,second,spec,status,best,stretch,challenge} */
 function row(o){
  var x=extras(o.t,o.id),any=false,links=finePointer();
  var where={challenge:o.challenge||(x.activity&&x.activity.href),practice:x.practice&&x.practice.href,practical:x.practical&&"#practical-"+x.practical,simulation:x.simulation||(x.model&&x.model.href),exam:x.exam&&x.exam.href,video:x.video&&o.href};
  /* Icons sit on an even grid under the title, pushed to the left with no blank places, always in the same order. */
  var icons=[];
  ICON_ORDER.forEach(function(kind){
   if(kind==="skill"){x.skills.forEach(function(k){any=true;icons.push(icon("skill","Maths skill: "+k.name,links?"#practice-"+k.id:"",o.title));});return;}
   if(!where[kind])return;
   any=true;
   var label=kind==="practical"?"Required practical "+x.practical:kind==="exam"?"Exam skill: "+x.exam.name:kind==="video"?"Video in this lesson":kind==="challenge"&&!o.challenge&&x.activity?"Challenge activity: "+x.activity.name:"";
   icons.push(icon(kind,label,links?where[kind]:"",o.title));
   if(kind==="challenge"&&o.challenge&&x.activity)icons.push(icon("challenge","Challenge activity: "+x.activity.name,links?x.activity.href:"",o.title));
  });
  var second=o.second||{href:o.revise,label:"Revise"};
  var notes=[o.status?esc(o.status):'',o.best!=null?'Recorded best '+o.best+'%':''].filter(Boolean).join(' · ');
  return '<li class="concept lesson-row '+esc(o.cls||"ready")+'">'+
   '<div class="chead"><h3><a class="lesson-row-title" href="'+esc(o.href)+'">'+esc(o.title)+'</a></h3>'+specLinks(o.spec)+'</div>'+
   /* A passage set is one activity with no separate Revise page, so its box has no Revise button. */
   (second.href?'<a class="lesson-row-revise" href="'+esc(second.href)+'">'+esc(second.label)+'<span class="sr-only">: '+esc(o.title)+'</span></a>':'')+
   '<p class="lesson-row-meta"><span class="lesson-row-icons">'+(any?'<span class="sr-only">This lesson also has: </span>':'')+icons.join("")+'</span>'+(notes?'<span class="lesson-row-notes">'+notes+'</span>':'')+'</p>'+
   '</li>';
 }

 /* Topic page tidy. The count of concepts goes. With lessons in specification order the separate prerequisite list is
    not shown. What is left for the whole topic sits under the lessons in two fold-outs: More revision, and Skills
    (maths skills and exam skills together). Each maths skill is also linked from the lesson that uses it. */
 var MORE_NOTES={"Exam technique":"Unfamiliar contexts and passages"};
 var FLASH_ICON='<svg class="lesson-more-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="3.5" width="13" height="13" rx="2" fill="#f2c94c"/><rect x="3.5" y="7.5" width="13" height="13" rx="2" fill="var(--icon-paper)"/><path d="M7 12h6M7 15.5h3.5"/></svg>';
 var QUICK_ICON='<svg class="lesson-more-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10M7 20.5h10"/><path d="M8 3.5v3.2c0 2 4 3.6 4 5.3s-4 3.3-4 5.3v3.2h8v-3.2c0-2-4-3.6-4-5.3s4-3.3 4-5.3V3.5z" fill="var(--icon-paper)"/><path d="M9.6 7.6h4.8c-.5 1.3-2.4 2.3-2.4 3.4 0-1.100-1.900-2.100-2.400-3.400z" fill="#e0a526" stroke="none"/><path d="M9.300 19.300c.3-1.500 1.700-2.300 2.700-3 1 .7 2.400 1.500 2.700 3z" fill="#e0a526" stroke="none"/></svg>';
 function summaryText(d){var s=d.querySelector("summary");return s?s.firstChild.textContent.trim():"";}
 function arrangeTopic(main){
  var m=/^#topic-([a-z0-9]+)(?:\?|$)/.exec(location.hash);if(!m||!active(m[1]))return;
  var line=main.querySelector("p.spec");if(!line||line.dataset.hubArranged||!main.querySelector("li.lesson-row"))return;
  line.dataset.hubArranged="1";
  line.textContent=line.textContent.replace(/\s*·\s*\d+ concepts?\s*$/,"");
  /* Flashcards move from the bottom fold-out to two compact buttons under the topic title. */
  var cards=main.querySelector('section[aria-labelledby="stfc"]'),start=cards&&cards.querySelector('a[href^="#cards-"]'),quick=cards&&cards.querySelector('a[href^="#quick-"]');
  if(start){
   var count=(/\((\d+)\)/.exec(start.textContent)||[])[1],holder=cards.closest("details");
   line.insertAdjacentHTML("afterend",'<section class="topic-flash" aria-labelledby="stfc">'+
    '<a class="btn" href="'+esc(start.getAttribute("href"))+'" title="Key words from the whole topic'+(count?" ("+count+" cards)":"")+'">'+FLASH_ICON+'Flashcards</a>'+
    (quick?'<a class="btn" href="'+esc(quick.getAttribute("href"))+'" title="10 key words from this topic, against the clock">'+QUICK_ICON+'Two-minute round</a>':'')+'</section>');
   /* The original heading moves with the buttons, so "Jump to… Flashcards" still lands here. */
   var heading=cards.querySelector("#stfc");
   if(heading){heading.classList.add("sr-only");heading.tabIndex=-1;main.querySelector(".topic-flash").prepend(heading);}
   cards.remove();
   if(holder&&!holder.querySelector("a"))holder.remove();
  }
  /* The Paper 3 view of a topic keeps its Challenge activities first and its lessons in a "Content knowledge"
     fold-out, but like every topic page it has no Skills practice or Prerequisite questions list. */
  if(main.querySelector("details.topic-content")){
   [].slice.call(main.querySelectorAll("section.topic-skills,details.topic-skills")).forEach(function(el){el.remove();});
   [].slice.call(main.querySelectorAll("details")).forEach(function(d){if(summaryText(d)==="Prerequisite questions"||summaryText(d)==="Exam Skills")d.remove();});
   return;
  }
  /* With lessons in specification order the separate prerequisite list is not shown. There is no Skills fold-out:
     each maths skill and each topic's own exam skill is reached from its lesson (calculator and clipboard icons), and
     the general exam skills are on the course's Exam Skills page. */
  [].slice.call(main.querySelectorAll("details")).filter(function(d){return d.parentNode===main;}).forEach(function(d){
   var name=summaryText(d);
   if(name==="Prerequisite questions"||name==="Exam Skills"||d.classList.contains("topic-skills"))d.remove();
  });
  var technique=main.querySelector("details.topic-exam-technique");
  if(technique&&technique.parentNode===main){
   var region=document.createElement("section");region.className="topic-more";region.setAttribute("aria-labelledby","topic-more-heading");
   region.innerHTML='<h2 id="topic-more-heading">More for this topic</h2>';
   main.insertBefore(region,technique);region.appendChild(technique);
   /* The fold-out carries the name, so the heading inside it is kept for "Jump to" and screen readers only. */
   [].slice.call(technique.querySelectorAll("h2")).forEach(function(h){if(/^exam technique$/i.test(h.textContent.trim()))h.classList.add("sr-only");});
  }
 }

 /* A practical's own simulation opens in the same tab; a model or an outside simulation opens in a new one, as before. */
 function sameTab(href){return /^\/alevel\//.test(href)&&href.split("?")[0]!==MUSCLE&&href.split("?")[0]!==SYNAPSE&&href.split("?")[0]!==SUMMATION;}
 /* A lesson that moves through its tasks on one page shows "After this lesson" on the last task only. The task says
    where it is: "Learn · 4 of 4". */
 function onLastTask(){
  var task=document.querySelector(".osm-task"),m=task&&/(\d+) of (\d+)/.exec(task.textContent);
  return !!m&&m[1]===m[2];
 }
 function lessonFromHash(){
  var h=location.hash.slice(1),m;
  // RP2 keeps its own resource controls; only add its curated video on Learn, and its maths skill at the end.
  if(/^practical-2\?route=learn(?:&.*)?$/.test(h))return {t:"a2",id:"mitindex",videoOnly:true,bottom:onLastTask()};
  if((m=/^catchup-([a-z0-9]+)-([a-z0-9]+)(?:-\d+)?(?:\?.*)?$/.exec(h)))return {t:m[1],id:m[2],bottom:!/[-?]/.test(h.slice(("catchup-"+m[1]+"-"+m[2]).length))};
  if(/^theory-a2-osmosis(\?route=learn.*)?$/.test(h))return {t:"a2",id:"osmosis",bottom:onLastTask()};
  if((m=/^immunity-([a-z0-9]+)(\?route=learn.*)?$/.exec(h)))return {t:"a2",id:m[1]};
  return window.ALevelHubLesson?window.ALevelHubLesson(location.hash):null;
 }
 function moreIcon(kind){return '<svg class="lesson-more-icon" data-kind="'+kind+'" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICONS[kind][1]+'</svg>';}
 function practiceLink(p,cls,label){
  return '<a class="'+cls+'" href="'+esc(p.href)+'">'+label+'<span class="sr-only">: '+esc(p.name)+'</span></a>';
 }
 /* Adds the extras to a Topic 2 Learn page. Safe to call repeatedly: it only writes when something is missing or stale. */
 function place(main){
  if(!main)return;
  var lesson=lessonFromHash(),x=lesson&&active(lesson.t)?extras(lesson.t,lesson.id):{skills:[]};
  if(lesson&&lesson.videoOnly)x={video:x.video,skills:x.skills};
  var nav=main.querySelector("nav.learning-routes,.osm-routes");
  var anchor=nav||(x.video&&x.video.id?main.querySelector("h1"):null);
  var key=lesson&&anchor&&(x.practice||x.practical||x.skills.length||x.exam||(x.simulation&&!x.inPage)||(x.video&&x.video.id)||x.activity)?lesson.t+"-"+lesson.id+(lesson.bottom?"-end":""):"";
  var old=main.querySelector(".lesson-more");
  if(old&&old.dataset.lesson===key&&old.previousElementSibling===anchor)return;
  main.querySelectorAll(".lesson-more,.lesson-next").forEach(function(el){el.remove();});
  if(!key)return;
  var links=[];
  if(x.practice)links.push(practiceLink(x.practice,"al-quiet-link",moreIcon("practice")+"Independent Practice"));
  if(x.practical)links.push('<a class="al-quiet-link" href="#practical-'+x.practical+'">'+moreIcon("practical")+'Required practical '+x.practical+'</a>');
  if(x.simulation&&!x.inPage)links.push('<a class="al-quiet-link" href="'+esc(x.simulation)+'"'+(sameTab(x.simulation)?'':' target="_blank" rel="noopener noreferrer"')+'>'+moreIcon("simulation")+'Simulation'+(sameTab(x.simulation)?'':'<span class="sr-only"> (opens in a new tab)</span>')+'</a>');
  /* A curated video: the same icon as on the topic page, then a short title. This replaces the older "play, title, name, arrow" link. */
  if(x.video&&x.video.id)links.push('<a class="al-quiet-link" href="https://www.youtube.com/watch?v='+x.video.id+(x.video.start?'&amp;t='+x.video.start+'s':'')+'" target="_blank" rel="noopener noreferrer">'+moreIcon("video")+'<span class="sr-only">Video: </span>'+esc(x.video.name)+'<span class="sr-only"> (opens YouTube in a new tab)</span></a>');
  if(!lesson.videoOnly)x.skills.forEach(function(k){links.push('<a class="al-quiet-link" href="#practice-'+k.id+'">'+moreIcon("skill")+'<span class="sr-only">Maths skill: </span>'+esc(k.name)+'</a>');});
  if(x.activity)links.push('<a class="al-quiet-link" href="'+esc(x.activity.href)+'">'+moreIcon("challenge")+'<span class="sr-only">Challenge activity: </span>'+esc(x.activity.name)+'</a>');
  if(x.exam)links.push('<a class="al-quiet-link" href="'+esc(x.exam.href)+'">'+moreIcon("exam")+'<span class="sr-only">Exam skill: </span>'+esc(x.exam.name)+'</a>');
  anchor.insertAdjacentHTML("afterend",'<nav class="lesson-more" data-lesson="'+key+'" aria-label="More for this lesson"><span class="lesson-more-label">More:</span><span class="lesson-more-clip"><span class="lesson-more-list">'+links.map(function(l){return '<span class="lesson-more-item">'+l+'</span>';}).join("")+'</span></span></nav>');
  /* The page's own one-line links to the same places are replaced by the line above, so nothing is offered twice. */
  if(x.video&&x.video.id)main.querySelectorAll("ul.al-extra-links a.al-video").forEach(function(a){var li=a.closest("li"),ul=a.closest("ul");li.remove();if(!ul.children.length)ul.remove();});
  /* As on the topic page, hovering over or focusing a link shows what its icon means. */
  var TIPS={practice:"Independent Practice",practical:"Required practical",simulation:"Simulation",video:"Video",skill:"Maths skill",exam:"Exam skill",challenge:"Challenge activity"};
  [].slice.call(main.querySelectorAll(".lesson-more a")).forEach(function(a){var svg=a.querySelector("svg[data-kind]");if(svg&&TIPS[svg.dataset.kind])a.dataset.tip=TIPS[svg.dataset.kind];});
  tidyDuplicates(main);
  /* "After this lesson": the maths skill comes first, because it is taught in steps; Independent Practice is without notes. */
  if(lesson.bottom&&(x.practice||x.skills.length)){
   var steps=window.SkillSteps,html='<section class="lesson-next" aria-labelledby="lesson-next-heading"><h2 id="lesson-next-heading">After this lesson</h2>';
   if(x.skills.length)html+='<p>'+(steps&&x.skills.every(function(k){return steps.has(k.id);})?'Practise the calculation. The first question goes one step at a time.':'Practise the skill, with new values each time.')+'</p><p class="lesson-next-skills">'+
    x.skills.map(function(k,i){return '<a class="btn'+(x.practice||i?'':' primary')+'" href="#practice-'+k.id+'">Practise: '+esc(k.name)+'</a>';}).join(" ")+'</p>';
   if(x.practice)html+='<p>Practise on your own, in your exercise book, without your notes.</p><p>'+practiceLink(x.practice,"btn primary","Next: Independent Practice")+(x.practice.time?' <span class="lesson-next-time">'+esc(x.practice.time)+'</span>':'')+'</p>';
   html+='</section>';
   var pager=main.querySelector(".lesson-pager");
   if(pager)pager.insertAdjacentHTML("beforebegin",html);else main.insertAdjacentHTML("beforeend",html);
  }
 }
 /* The "More:" line is the one place for a lesson's Independent Practice, practical and simulation, so an older
    one-line link to the same place elsewhere on the page is removed. Runs after each redraw, because some pages
    add their content late. */
 function tidyDuplicates(main){
  var more=main.querySelector(".lesson-more");if(!more)return;
  /* A link may carry a query such as ?return=dihybrid, which lets the practice page link back to this lesson. Compare
     links without it, and give the kept link that query so the way back is not lost. */
  function bare(h){return String(h||"").replace(/\?return=[^#&]*/,"");}
  /* The "Next: Independent Practice" button is added a little later, so give it the same way back as the More line. */
  [].slice.call(main.querySelectorAll(".lesson-next a")).forEach(function(k){
   [].slice.call(more.querySelectorAll("a")).forEach(function(m){
    var h=m.getAttribute("href");
    if(/[?]return=/.test(h)&&bare(h)===bare(k.getAttribute("href")))k.setAttribute("href",h);
   });
  });
  var hrefs=[].slice.call(more.querySelectorAll("a")).map(function(a){return bare(a.getAttribute("href"));}).filter(function(h){return /independent-practice|^#practical-|^#energy-practice|^\/alevel\/[a-z-]+\/|^\/teaching\/simulations\//.test(h);});
  [].slice.call(main.querySelectorAll("p > a")).forEach(function(a){
   if(hrefs.indexOf(bare(a.getAttribute("href")))<0||a.closest(".lesson-more,.lesson-next,.learning-routes,.lesson-pager"))return;
   var p=a.parentElement;
   var full=a.getAttribute("href");
   if(/[?]return=/.test(full))[].slice.call(main.querySelectorAll(".lesson-more a,.lesson-next a")).forEach(function(k){if(bare(k.getAttribute("href"))===bare(full))k.setAttribute("href",full);});
   /* The removed link opened the practice in a new tab and named the set; the More-line link takes over both. */
   var fullName=(a.getAttribute("aria-label")||a.textContent).replace(/\s+/g," ").trim();
   [].slice.call(main.querySelectorAll(".lesson-more a")).forEach(function(k){
    if(!a.getAttribute("target")||bare(k.getAttribute("href"))!==bare(full)||!/^Independent Practice\b/.test(k.textContent.trim())||fullName.indexOf("Independent Practice")!==0)return;
    k.setAttribute("aria-label",fullName);
    if(a.getAttribute("target")){k.setAttribute("target",a.getAttribute("target"));k.setAttribute("rel",a.getAttribute("rel")||"noopener");}
   });
   if(p.className||p.textContent.trim().length>=140)return;
   if(p.querySelectorAll("a").length===1){p.remove();return;}
   /* One of several links on a line: take out this link and the dot beside it. */
   var beside=a.previousSibling&&a.previousSibling.nodeType===3&&/^\s*·\s*$/.test(a.previousSibling.nodeValue)?a.previousSibling:
    a.nextSibling&&a.nextSibling.nodeType===3&&/^\s*·\s*$/.test(a.nextSibling.nodeValue)?a.nextSibling:null;
   if(beside)beside.remove();
   a.remove();
  });
 }
 /* The route tabs of a pilot lesson carry icons (Learn: brain; Revise: repeat arrows; Challenge: star), so the tabs
    and the icons on the topic page explain each other. */
 function markChallengeTab(main){
  [].slice.call(main.querySelectorAll("nav.learning-routes a,.osm-routes a")).forEach(function(a){
   if(a.classList.contains("route-has-icon"))return;
   var m=/^\s*(Learn|Revise|Challenge)\b/.exec(a.textContent);if(!m)return;
   /* Drawn as a background before the word, so the tab's text stays one plain run for layout and for the older checks. */
   var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="'+getComputedStyle(a).color+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICONS[m[1].toLowerCase()][1]+'</svg>';
   a.style.setProperty("--route-icon",'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
   a.classList.add("route-has-icon");a.dataset.routeIcon=m[1].toLowerCase();
  });
 }
 /* Pages and step-by-step lessons redraw themselves, so keep the extras in place after each redraw. */
 function watch(){
  var main=document.getElementById("main");if(!main)return;
  var queued=false;
  function run(){queued=false;observer.disconnect();try{arrangeTopic(main);place(main);tidyDuplicates(main);markChallengeTab(main);}finally{observer.observe(main,{childList:true,subtree:true});}}
  var observer=new MutationObserver(function(){if(!queued){queued=true;setTimeout(run,0);}});
  observer.observe(main,{childList:true,subtree:true});
  window.addEventListener("hashchange",function(){if(!queued){queued=true;setTimeout(run,0);}});
  /* A click on a hint icon opens the lesson, like the rest of the box. */
  main.addEventListener("click",function(e){
   var hint=e.target.closest&&e.target.closest(".lesson-row-icons");if(!hint||e.target.closest("a"))return;
   var title=hint.closest(".lesson-row").querySelector(".lesson-row-title");if(title)title.click();
  });
  run();
 }
 /* Start as soon as the page area exists: lesson files are still loading after the topic pages are ready. */
 if(document.getElementById("main"))watch();else document.addEventListener("DOMContentLoaded",watch);
 window.ALevelLessonHub={active:active,row:row,place:place,extras:extras,groups:groups,groupIndex:groupIndex};
})();
