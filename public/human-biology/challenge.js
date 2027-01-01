/* Human Biology high-yield question engine v2. Original questions only; not live OCR exam material. */
(function(){
"use strict";
var db=window.KeystoneHumanChallenges,main=document.getElementById("main");
if(!db||!main)return;
if(window.KeystoneHumanKnowledge){db.units=db.units.concat(window.KeystoneHumanKnowledge.units);db.questions=db.questions.concat(window.KeystoneHumanKnowledge.questions);}
var K="narajos-human-challenge-v2-",SK=K+"session",PK=K+"progress",RK=K+"rotation",CK=K+"completed",session=null,progress={},rotation={};
try{var r=JSON.parse(localStorage.getItem(PK)||"{}");if(r&&typeof r==="object"&&!Array.isArray(r))progress=r;}catch(_){}
try{var rr=JSON.parse(localStorage.getItem(RK)||"{}");if(rr&&typeof rr==="object"&&!Array.isArray(rr))rotation=rr;}catch(_){}
var all=db.questions,byId={},skills=window.KeystoneHumanSkills,ladders=window.KeystoneHumanProgressions;all.forEach(function(q){byId[q.id]=q;});
// Reuse the authored Learn activities; do not add duplicates to the broader bank.
// The lesson is loaded after this engine, so construct its focused questions lazily.
var glucoseQuestions=null;
function ensureGlucoseQuestions(){
 if(glucoseQuestions)return glucoseQuestions;
 var lesson=window.KeystoneHumanLessons?.["f170/3.1.2"];
 if(!lesson?.guided||!lesson?.followup||!lesson?.apply||!lesson?.graph)return [];
 function choice(id,source,hint){
  var q={id:id,unit:"f170",area:3,section:"3.1.2",level:"apply",type:"single",stem:source.prompt,
   options:source.options.map(function(o){return o[0];}),correct:source.answer,model:source.options[source.answer][0],explain:source.explanation,
   optionFeedback:source.options.map(function(o){return o[1];}),
   safeOptionFeedback:source.options.map(function(o,i){return i;}).filter(function(i){return i!==source.answer;}),
   hintCue:hint||source.hints?.[0]};
  return q;
 }
 var guided=choice("learn-glucose-guided",lesson.guided),followup=choice("learn-glucose-followup",lesson.followup,"What does the graph measure directly, and what would need a separate measurement?");
 // The standalone follow-up describes only a slow fall. Its original feedback
 // about an earlier rise depended on the Learn graph, which is not shown here.
 followup.safeOptionFeedback=[0];
 guided.graph=lesson.graph;
 var source=lesson.apply,table=source.table;
 var written={id:"learn-glucose-apply",unit:"f170",area:3,section:"3.1.2",level:"apply",type:"written",stem:source.prompt,
  markPoints:source.points,model:source.points.join(" "),explain:source.explanation,hintCue:source.hints?.[0],
  evidenceTable:{caption:table.caption,columns:table.head,rows:table.rows}};
 glucoseQuestions=[guided,followup,written];glucoseQuestions.forEach(function(q){byId[q.id]=q;});
 return glucoseQuestions;
}
const transplantActivities=window.KeystoneTransplantActivities;
var render=null,visible=false,lastRoute="",skillExampleStem="";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(a){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a];});}
function shuffle(a){var b=a.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=b[i];b[i]=b[j];b[j]=t;}return b;}
const methodKey=SK+"-mixed-method";
function scopedLearning(scope){return /^(a[1-5])-(revise|challenge)$/.exec(scope);}
function challengeLessonId(scope){return /^lesson-([a-z0-9.]+)-challenge$/.exec(scope)?.[1];}
// Lesson Revise sets authored for one lesson: non-stretch questions whose catchup is that lesson.
function reviseLessonId(scope){return /^lesson-([a-z0-9.]+)-revise$/.exec(scope)?.[1];}
function learningLocation(unit,mode,area){
 return "unit/"+unit+(area?"/"+area:"")+(mode==="learn"?"":"?route="+mode);
}
const reviewedStretchCase="case-visual-cast-comparison";
function contextualKey(skillId){return SK+"-catchup-"+skillId;}
function topicKey(unit,scope){return SK+"-topic-"+unit+"/"+scope;}
function reviseKey(unit,scope){return SK+"-revise-"+unit+"/"+scope;}
function unitReviseKey(unit){return SK+"-unit-revise-"+unit;}
function sessionKey(item){
 if(item&&item.scope==="methods")return methodKey;
 if(item&&item.scope==="unit-revise")return unitReviseKey(item.unit);
 if(item&&item.route?.startsWith("revise/f170/"))return reviseKey(item.unit,item.scope);
 if(item&&(item.topicContext||scopedLearning(item.scope)))return topicKey(item.unit,item.scope);
 return item&&item.skillId&&item.returnTo?contextualKey(item.skillId):SK;
}
function localSessionKeys(){
 var keys=[CK,methodKey].concat(skills?skills.definitions.map(function(skill){return contextualKey(skill.id);}):[]);
 try{for(var i=0;i<localStorage.length;i++){var key=localStorage.key(i);if(key.startsWith(SK+"-topic-")||key.startsWith(SK+"-revise-")||key.startsWith(SK+"-unit-revise-"))keys.push(key);}}catch(_){}
 return keys;
}
var saveFailed=false,pausedSession=null,pendingReteachSession=null,reteachReturn=null;
function save(){
 try{if(session)localStorage.setItem(sessionKey(session),JSON.stringify(session));saveFailed=false;}
 catch(_){saveFailed=true;}
 var notice=main.querySelector("[data-save-notice]");if(notice)notice.hidden=!saveFailed;
}
function clearSession(item){try{localStorage.removeItem(sessionKey(item));}catch(_){}}
function skillReturnLink(route){
 return route?'<a class="button secondary" href="#'+esc(route)+'">Return to lesson</a>':"";
}
function parseSkillRoute(route){
 var match=/^skills(?:\/(f17[01]))?(?:\/([a-z]+))?(?:\?from=(catchup\/f17[0-7]\/[a-z0-9.]+))?$/.exec(route);
 return match?{unit:match[1],skillId:match[2],returnTo:match[3]||null}:null;
}
function saveProgress(){try{localStorage.setItem(PK,JSON.stringify(progress));}catch(_){}}
// A sixth-form Revise set for one idea: the warm-up and diagnostic first, then rotating core
// questions and other questions from the same section, with the idea's challenge last (up to 15).
function pointQueue(point){
 var core=rotatePool(point.core.map(function(id){return byId[id];}));
 if(point.unit!=="f170"||point.fixed)return [point.foundation,point.diagnostic,core[0].id,point.challenge];
 var fixed=[point.foundation,point.diagnostic,point.challenge],ids=[point.foundation,point.diagnostic];
 ids.push(core[0].id);
 var order={warmup:0,core:1,apply:2,stretch:3};
 // Some specification sections span several systems. Keep these focused lessons on their named objective.
 var candidates=point.relatedQuestions
  ? rotatePool(point.relatedQuestions.map(function(id){return byId[id];}).filter(function(q){return q&&!q.retired;}))
  : window.KeystoneHumanChallenges.questions;
 var extra=shuffle(candidates.filter(function(q){
  return q.unit===point.unit&&(point.relatedQuestions||q.section===point.section)&&!q.point&&q.family!==point.anchor&&ids.indexOf(q.id)<0&&fixed.indexOf(q.id)<0&&q.level!=="warmup"&&!q.retired;
 })).sort(function(a,b){return (order[a.level]||2)-(order[b.level]||2);});
 // One variant per question family, so a set does not repeat the same question in new numbers.
 var families={};ids.forEach(function(id){var f=byId[id]&&byId[id].family;if(f)families[f]=1;});
 // Keep room for a section application even when the core bank alone could fill the set.
 var application=extra.find(function(q){return q.level==="apply"&&(!q.family||!families[q.family]);});
 extra.forEach(function(q){
  var limit=application&&q.level==="core"?13:14;
  if(ids.length>=limit||(q.family&&families[q.family]))return;
  if(application&&q.level==="core"&&application.family&&q.family===application.family)return;
  if(q.family)families[q.family]=1;ids.push(q.id);
 });
 ids.push(point.challenge);
 return ids;
}
function rotatePool(list){
 var groups={},keys=[];list.forEach(function(q){var key=q.family||q.id;if(!groups[key]){groups[key]=[];keys.push(key);}groups[key].push(q);});
 return keys.map(function(key){var group=shuffle(groups[key]),recent=rotation[key]||[];
  group.sort(function(a,b){var ai=recent.indexOf(a.id),bi=recent.indexOf(b.id);return (ai<0?-1:ai)-(bi<0?-1:bi);});return group[0];
 });
}
function rememberVersions(ids){ids.forEach(function(id){var q=byId[id];if(!q||!q.family)return;var past=rotation[q.family]||[];rotation[q.family]=past.filter(function(x){return x!==id;}).concat(id).slice(-2);});try{localStorage.setItem(RK,JSON.stringify(rotation));}catch(_){}}
function familyInQueue(q){return session&&session.queue.some(function(id){var x=byId[id];return x&&(x.family||x.id)===(q.family||q.id);});}
function restore(key=SK){try{ensureGlucoseQuestions();var x=pausedSession&&sessionKey(pausedSession)===key?pausedSession:JSON.parse(localStorage.getItem(key)||"null");if(x&&x.skillId){if(!skills||x.skillsVersion!==skills.version||!skills.get(x.skillId)||!Array.isArray(x.generated)||x.generated.length>10)return null;x.generated.forEach(function(g){var q=skills.generate(x.skillId,g.level,g.seed);byId[q.id]=q;});}if(x&&Array.isArray(x.queue)&&x.queue.length&&x.queue.every(function(id){return !!byId[id];})&&x.index<x.queue.length&&!x.complete&&x.route&&x.unit){x.hintsUsed=x.hintsUsed||{};x.quickCheckIds=x.quickCheckIds||{};x.quickCheckLinks=x.quickCheckLinks||{};x.guidedFirst=x.guidedFirst||0;x.quickChecksSeen=x.quickChecksSeen||0;x.quickChecksPassed=x.quickChecksPassed||0;initialiseOutcomes(x);return x;}}catch(_){}return null;}
function initialiseOutcomes(item){
 if(item.evidenceVersion===2)return;
 item.evidenceVersion=2;
 if(item.outcomes){
  // Older sessions sometimes inferred an independent result from a first-attempt flag.
  // An actual independent submission can be traced to its position in the saved queue.
  const observed=new Set(Object.entries(item.outcomes).filter(([,outcome])=>outcome==="independent").map(([index])=>item.queue[index]));
  const inferred=Object.keys(item.objectiveFirst||{}).filter(id=>item.objectiveFirst[id]==="independent"&&!observed.has(id));
  if(inferred.length){
   item.earlierPractice ||= {first:{},correctFirst:item.correctFirst};
   inferred.forEach(id=>{item.earlierPractice.first[id]=item.first[id];item.first[id]=false;delete item.objectiveFirst[id];});
   item.correctFirst=Object.values(item.objectiveFirst).filter(outcome=>outcome==="independent").length;
  }
  return;
 }
 item.outcomes={};item.objectiveFirst={};
 // Old flags record practice without identifying which help or feedback a pupil saw.
 const ids=Object.keys(item.first||{});
 if(ids.length){
  item.earlierPractice={first:{...item.first},correctFirst:item.correctFirst,guidedFirst:item.guidedFirst,
   quickChecksPassed:item.quickChecksPassed,quickChecksSeen:item.quickChecksSeen};
  ids.forEach(function(id){item.first[id]=false;});
 }
 item.correctFirst=0;item.guidedFirst=0;item.quickChecksPassed=0;item.quickChecksSeen=0;
}
function progressEntry(id){
 var old=progress[id];if(old&&old.outcomeVersion===1)return old;
 return {outcomeVersion:1,seen:old&&old.seen||0,checked:0,good:0,wrong:0,independent:0,guided:0,legacy:old||undefined};
}
function needsPractice(p){
 return !!(p&&(p.needsPractice===true||p.lastCorrect===false||(p.guided||0)>0&&!(p.independent||0)));
}
function isActive(){return !!session&&session.index<session.queue.length;}
function pause(){stopHintTimer();pausedSession=saveFailed?session:null;session=null;visible=false;} // Keep an unsaved draft in this tab when storage is unavailable.
function discard(){stopHintTimer();clearSession(session);session=null;pausedSession=null;pendingReteachSession=null;visible=false;}
function prepareLeave(){if(!session||!visible)return;if(session.phase==="ask")readForm();else save();}
function prepareReteach(route){
 if(!session||!visible)return;
 if(session.phase==="ask")readForm();
 session.reteachTo=route;
 pendingReteachSession=session;
 save();
}
function confirmReteach(route,teachingOpened){
 var item=pendingReteachSession;
 pendingReteachSession=null;
 if(!item||!teachingOpened||route.split("?")[0]!==item.reteachTo)return;
 item.support ||= {};
 (item.support[item.index] ||= {}).reteach=true;
 reteachReturn={key:sessionKey(item),route:item.reteachTo};
 try{sessionStorage.setItem(SK+"-reteach-return",JSON.stringify(reteachReturn));}catch(_){}
 try{localStorage.setItem(sessionKey(item),JSON.stringify(item));}
 catch(_){pausedSession=item;saveFailed=true;}
}
function savedSession(origin){
 // Teaching constructs its return link before the router confirms the visit.
 // Use the pending source for that link; support is recorded only on confirmation.
 if(origin&&pendingReteachSession?.reteachTo===origin)return pendingReteachSession;
 var marker=reteachReturn;
 if(!marker)try{marker=JSON.parse(sessionStorage.getItem(SK+"-reteach-return")||"null");}catch(_){}
 if(origin&&marker&&marker.route===origin){var recent=restore(marker.key);if(recent&&recent.reteachTo===origin)return recent;}
 var standard=restore();
 if(!origin&&standard)return standard;
 var candidates=[pausedSession,standard].concat(localSessionKeys().map(function(key){return restore(key);}))
  .filter(Boolean).sort(function(a,b){return b.started-a.started;});
 if(origin)return candidates.find(function(item){return item.reteachTo===origin;})||candidates.find(function(item){return item.returnTo===origin;})||null;
 return candidates[0]||null;
}
function resumeActivities(){
 const keys=[SK,...(pausedSession?[sessionKey(pausedSession)]:[]),...localSessionKeys().filter(key=>key!==CK).sort()];
 const labels={all:"Quick mix","unit-revise":"Mixed revision",core:"Core questions",sam:"Exam-style questions",stretch:"Challenge",weak:"Fix mistakes",methods:"Choosing a method"};
 return Array.from(new Set(keys)).map(key=>restore(key)).filter(Boolean).map(item=>{
  const question=byId[item.queue[item.index]];
  const skill=item.skillId&&skills?.get(item.skillId);
  const point=item.point&&ladders?.get(item.point);
  const topic=/^a[1-5]$/.test(item.scope)?areaName(item.unit,Number(item.scope.slice(1))):null;
  return {route:item.route,unit:item.unit.toUpperCase(),
   title:skill?.name||point?.statement||question?.caseTitle||topic||labels[item.scope]||
    ("Topic practice"+(question?.section?" · "+question.section:"")),
   position:"Question "+(item.index+1)+(skill?"":" of "+item.queue.length)};
 });
}
function icon(name){
 var paths={
 brain:'<path d="M12 18V5a4 4 0 0 0-7.5-1.9A4 4 0 0 0 3 10a4 4 0 0 0 1 7.5A4 4 0 0 0 12 18ZM12 18V5a4 4 0 0 1 7.5-1.9A4 4 0 0 1 21 10a4 4 0 0 1-1 7.5A4 4 0 0 1 12 18Z" transform="translate(0 2) scale(1 .9)"/>',
 pen:'<path d="m4 16-1 5 5-1L21 7l-4-4L4 16Zm10-10 4 4"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
 layers:'<rect x="4" y="4" width="14" height="15" rx="2"/><path d="M8 2h10a3 3 0 0 1 3 3v13"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 book:'<path d="M3 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H3zM21 5h-5a3 3 0 0 0-3 3v12a3 3 0 0 1 3-3h5z"/>',
 flask:'<path d="M9 3h6M10 3v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 16h8"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 rotate:'<path d="M3 11a9 9 0 0 1 15-6l3 3M21 4v4h-4M21 13a9 9 0 0 1-15 6l-3-3M3 20v-4h4"/>',
 graph:'<path d="M4 4v16h16M7 16l4-5 4 2 5-7"/>',
 calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><rect x="8" y="5" width="8" height="4"/><path d="M8 13h2m3 0h3m-8 4h2m3 0h3"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 play:'<path d="m8 5 11 7-11 7z"/>',
 steps:'<path d="M3 19h6v-5h6V9h6M17 5l4 4-4 4"/>',
 bulb:'<path d="M9 18h6m-5 3h4M9 15c0-2-3-3-3-6a6 6 0 0 1 12 0c0 3-3 4-3 6Z"/>',
 eye:'<path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
 alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>'
 };
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.target)+'</svg>';
}
function labelType(q){if(q.subtype==="error")return "Spot the error";if(q.gaps)return "Complete the sentences";if(q.tariff&&q.type==="written")return "Write and check";return {single:"Choose one",multi:"Choose two",order:"Put in order",match:"Match pairs",sort:"Sort statements",number:"Calculate",written:"Explain and check",short:"Short answer",diagram:"Use the diagram",best:"Choose and justify"}[q.type]||"Question";}
function iconFor(q){return {single:"target",multi:"check",order:"layers",match:"grid",sort:"grid",number:"calc",written:"pen",short:"pen",diagram:"target",best:"brain"}[q.type]||"target";}
function isKnowledge(unit){return /^f17[2-7]$/.test(unit);}
function unitMeta(unit){return db.units.filter(function(x){return x.id===unit;})[0]||null;}
function areaName(unit,area){var F=["","Human cells and tissues","Physiology and organ systems","Endocrinology, nerves, and reproduction","Microbiology"];var H=["","Causes and effects of disease","Treatment and prevention","Immunology","Diagnosis and monitoring","Research and confidentiality"];var U=unitMeta(unit);return (unit==="f170"?F:unit==="f171"?H:U&&U.areas||[])[area]||"Topic";}
function studyArea(unit,area){
 return window.KeystoneHumanCatchup?.unitList.find(item=>item.id===unit)?.areas.find(item=>item.code===area);
}
function filter(unit,scope){
 if(scope==="focus-glucose-tolerance")return unit==="f170"?ensureGlucoseQuestions():[];
 var list=all.filter(function(q){return q.unit===unit;});
 var learning=scopedLearning(scope);
 const lesson=challengeLessonId(scope);
 if(lesson)list=list.filter(q=>q.level==="stretch"&&(q.catchup||q.section)===lesson);
 else if(reviseLessonId(scope)){
  const id=reviseLessonId(scope),teaching=window.KeystoneHumanLessons?.[unit+"/"+id];
  const extra=teaching?.reviseQuestions||[];
  list=list.filter(q=>q.level!=="stretch"&&(q.catchup===id||
   (teaching?.reviseWith&&q.catchup===teaching.reviseWith)||extra.includes(q.id)||extra.includes(q.family)));
 }
 else if(learning)list=list.filter(q=>q.area===Number(learning[1].slice(1))&&(learning[2]==="challenge"?q.level==="stretch":q.level!=="stretch"));
 else if(/^a[1-5]$/.test(scope))list=list.filter(function(q){return q.area===Number(scope.slice(1));});
 // The Revise set of a main lesson (such as 1.1.3) is its section without the Challenge questions, which open from the Challenge tab.
 else if(/^\d+(?:\.\d+)*$/.test(scope))list=list.filter(function(q){return (q.section===scope||(unit==="f170"&&q.catchup===scope)||q.catchup?.startsWith(scope+"."))&&q.level!=="stretch";});
 else if(scope==="methods")list=list.filter(function(q){return q.methodOrder;});
 else if(scope==="focus-system-hierarchy")list=list.filter(function(q){return q.id==="p-phys-tissue-order-diagnostic";});
 else if(scope==="focus-ventilation")list=list.filter(function(q){return q.family==="phys-ventilation";});
 else if(scope==="unit-revise")list=list.filter(function(q){return ["warmup","core","apply"].includes(q.level);});
 else if(scope==="core"||scope==="apply"||scope==="stretch")list=list.filter(function(q){return q.level===scope;});
 else if(scope.startsWith("case-"))list=list.filter(q=>q.id===scope&&q.caseTitle);
 else if(scope==="f175-transport"||byId[scope]?.unit===unit||byId[scope]?.catchup||byId[scope]?.family==="phys-ventilation"||["cell-microscope-method","f170-microscopy-preparation-transfer","f170-microvilli-transfer"].includes(scope))list=list.filter(q=>q.id===scope);
 else if(scope==="sam")list=list.filter(function(q){return q.samAligned;});
 else if(scope==="weak")list=list.filter(function(q){return needsPractice(progress[q.id]);});
 return list;
}
function canReviseLesson(unit,id,scope){
 if(!scope)return false;
 const paired=window.KeystoneHumanCatchup?.topicPracticeScope(unit,id)===scope;
 const topicScope=(id===scope||paired)&&/^(?:a[1-5]|\d+(?:\.\d+)*)$/.test(scope);
 if(paired&&reviseLessonId(scope)===id)return filter(unit,scope).length>0;
 // One question opens with a lesson as its origin when that lesson teaches it, so a link saved before the lesson had its own set still works.
 const exactQuestion=byId[scope]?.unit===unit&&byId[scope].catchup===id;
 return (topicScope||exactQuestion)&&filter(unit,scope).length>0;
}
function lessonChallengeRoute(unit,id,origin){
 const scope="lesson-"+id+"-challenge";
 return filter(unit,scope).length?"challenge/"+unit+"/"+scope+"?from="+origin:null;
}
function unitStats(u){var qs=filter(u,"all"),seen=0,weak=0;
 qs.forEach(function(q){var p=progress[q.id];if(p&&p.seen){seen++;if(needsPractice(p))weak++;}});
 return {questions:qs.length,seen:seen,weak:weak};}
function source(){return '<p class="k-source">Original revision questions mapped against <a href="https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf" target="_blank" rel="noopener">OCR specification v8</a> and informed by the <a href="https://www.ocr.org.uk/qualifications/cambridge-advanced-nationals/human-biology-level-3-h049-h149/assessment/" target="_blank" rel="noopener">public sample assessment materials</a>. Examples are not official OCR questions, and sample alignment does not imply exam frequency.</p>';}
function title(u){var U=unitMeta(u),code=u.toUpperCase(),name=U?String(U.title).replace(new RegExp("^"+code+"\\s*[·:\\-–]?\\s*","i"),""):"Human Biology";return code+" · "+name;}
function show(html){if(render)render(html);}
function unitRow(route,label,number){
 return '<li><a href="#'+esc(route)+'">'+(number?'<span class="hb-unit-code">'+esc(number)+'</span>':"")+
  '<strong>'+esc(label)+'</strong>'+icon("chevron")+'</a></li>';
}
function transplantRows(origin,ids){
 return ids.map(id=>transplantActivities?.get(id)).filter(Boolean).map(activity=>
  unitRow("challenge/f170/"+activity.id+"?from="+origin,activity.title)).join("");
}
function knowledgeLanding(){
 const modules=db.units.filter(u=>isKnowledge(u.id));
 show('<div class="k-wrap hb-unit-overview"><p class="crumb"><a href="#home">← Human Biology overview</a></p>'+
  '<div class="k-unit-hero"><h1>NEA units</h1><p>General knowledge support for F172–F177.</p></div><ul class="hb-link-list">'+
  modules.map(u=>unitRow("challenge/"+u.id,u.title,u.id.toUpperCase())).join("")+'</ul></div>');
}
function routeNav(unit,current,area,choices={}){
 const modes=[["learn","Learn"],["revise","Revise"],["challenge","Challenge"]];
 return '<nav class="hb-learning-routes learning-routes" aria-label="Learning routes">'+
  modes.map(([mode,label])=>{
   const target=choices[mode]?.route||learningLocation(unit,mode,area);
   const reteach=choices[mode]?.reteach?(' data-reteach-to="'+esc(target)+'"'):"";
   const development=mode==="challenge"&&!filter(unit,area?area+"-challenge":"stretch").length;
   return '<a href="#'+esc(target)+'" data-route-icon="'+mode+'"'+(mode===current?' aria-current="page"':"")+reteach+'>'+label+
    (development?'<small>In development</small>':"")+'</a>';
  }).join("")+'</nav>';
}
function topicActions(unit,area){
 if(isKnowledge(unit))return ""; // Coursework units have no topic flashcard decks.
 // Lesson-level Revise and Challenge live on each lesson row and its tabs (as in A-level); the topic header only offers Flashcards.
 const icon=d=>'<svg class="hub-icon-svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
 const cards=icon('<rect x="7.500" y="4" width="12" height="13" rx="2" fill="var(--hub-paper)"/><rect x="4.500" y="7" width="12" height="13" rx="2" fill="#f2c94c"/><path d="M7.500 12h6M7.500 15.500h4"/>');
 const topicNumber=/^a([1-5])$/.exec(area)?.[1];
 const flashcards=unit==="f171"
  ? ((window.KeystoneF171Recall||[]).some(([section,,items])=>section.startsWith(topicNumber+".")&&items.length)
    ? "cards/f171-"+area : "flashcards/f171")
  : (topicNumber?"cards/area-"+topicNumber:"flashcards");
 return '<nav class="hub-topic-actions" aria-label="Topic practice">'+
  '<a class="button secondary" href="#'+flashcards+'">'+cards+'Flashcards</a></nav>';
}
function learningDevelopment(title,mode,back,backLabel){
 return '<section class="paper panel"><h2>Site in development</h2>'+
  '<p>The '+esc(mode)+' route for '+esc(title)+' is in development.</p>'+
  '<a class="button primary learning-primary" href="#'+esc(back)+'">'+esc(backLabel)+'</a>'+
  '<aside class="support-callout" aria-labelledby="human-support-development-heading"><h3 id="human-support-development-heading">Support the development of these resources</h3><p>These science resources cost money to produce but are free to use. If you’re an educator or supporting someone’s learning and you have found them useful, you are welcome to make an optional contribution towards their development and maintenance. Contributions are neither requested nor accepted from students.</p><a href="/support/">Support on Ko-fi</a></aside></section>';
}
// What each coursework unit is about, from the public specification. It explains the topic only:
// nothing here says how to plan, write or improve assessed work.
const neaAbout={
 f172:{all:true,about:"How information in DNA is passed on in families, and what happens when it changes.",
  topics:["DNA, cell division and genes","How features and conditions are inherited","Genetic testing and counselling","Gene therapy and genetic engineering"],
  life:"Checking a family history, testing for a condition, and newer treatments that change genes.",words:"gene, allele, chromosome, carrier"},
 f173:{all:true,about:"The laboratory methods that help to find out what is wrong with a patient.",
  topics:["What biomedical science is","Looking at cells with a microscope and counting them","Testing for biological molecules","Planning an investigation and writing a report"],
  life:"Blood tests, urine tests and tissue samples sent to a hospital laboratory.",words:"sample, control, reference range, microscopy"},
 f174:{about:"What the body needs from food, how it uses it, and what can go wrong.",
  topics:["Nutrients for a healthy body","Diets and disorders","How the body controls its chemical reactions","Diagnosing and treating conditions such as diabetes"],
  life:"Food labels, advice from a dietitian and checking blood glucose.",words:"nutrient, enzyme, metabolism, hormone"},
 f175:{about:"How a pregnancy starts and develops, how it is looked after, and help when it does not happen.",
  topics:["Conception and pregnancy","Antenatal care","Infertility","Assisted reproduction, such as IVF"],
  life:"Scans and tests in pregnancy, and fertility clinics.",words:"zygote, embryo, fetus, antenatal"},
 f176:{about:"How the brain and nerves work, and what happens when they are damaged.",
  topics:["Parts of the nervous system","How neurones communicate","Pain, chemical messengers and drugs","Brain injuries, disorders and scans"],
  life:"Pain relief, care after a stroke or head injury, and brain scans.",words:"neurone, synapse, neurotransmitter, MRI"},
 f177:{about:"How a new medicine gets from a first idea to being used by patients.",
  topics:["What medicines do","Stages of developing a drug","Laboratory testing, then trials in people","What affects whether a drug is developed"],
  life:"Clinical trials, side effects and why new medicines take years.",words:"pre-clinical, clinical trial, placebo, side effect"}
};
function neaGuide(unit){
 const u=neaAbout[unit];if(!u)return "";
 return '<details class="paper panel hb-nea-about"><summary><strong>What this unit is about</strong></summary><p>'+esc(u.about)+'</p>'+
  '<h2>You will learn about</h2><ul>'+u.topics.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul>'+
  '<h2>In real life</h2><p>'+esc(u.life)+'</p><p><strong>Key words:</strong> '+esc(u.words)+'</p>'+
  '<h2>How it is assessed</h2><p>There is no exam. You do a coursework assignment set by OCR. Your school or college marks it, and OCR checks the marking.</p>'+
  '<p>'+(u.all?"Everyone on the course takes this unit.":"This is an optional unit, so not every school or college teaches it.")+'</p></details>';
}

function intro(unit,mode="learn",areaCode){
 const f170=unit==="f170",knowledge=isKnowledge(unit),meta=unitMeta(unit),prefix="challenge/"+unit+"/";
 const companion=window.KeystoneHumanCatchup;
 const course=companion?.unitList.find(item=>item.id===unit);
 const titleText=meta.title.replace(/^F17[01] /,"");
 const areas=course?.areas||meta.areas.map((title,i)=>({code:"a"+i,title})).filter(area=>/^a[1-5]$/.test(area.code)&&area.title);
 const area=studyArea(unit,areaCode)||areas.find(item=>item.code===areaCode);
 const compactTopic=mode==="learn"&&area&&(!f170||area.code==="a1");
 // Overview: whole-unit practice is one Mixed questions button. Lesson-level Revise and Challenge are on each lesson row and its tabs.
 // A short quiet list keeps the few other entries: mistakes (only when there are some),
 // 1- to 4-mark questions, 6- and 9-mark questions (F171) and Build Understanding.
 const weakCount=unitStats(unit).weak;
 const shortcuts=[
  ...(weakCount?[[prefix+"weak","Practise "+weakCount+" question"+(weakCount===1?"":"s")+" you got wrong"]]:[]),
  ...(!knowledge?[[prefix+"short-answers","1- to 4-mark questions"]]:[]),
  ...(!f170&&!knowledge?[[prefix+"clinical","6- and 9-mark questions"]]:[]),
  ...(!knowledge&&ladders?[[prefix+"build","Build Understanding"]]:[])
 ];
 const back=area?["challenge/"+unit,titleText]:["home","Human Biology overview"];
 // Exam units carry the flashcard reminder; each of their topic pages can be added to the student's flashcards.
 const flash=!knowledge&&mode==="learn"?window.KeystoneHumanFlash:null;
 let h='<div class="k-wrap hb-unit-overview" data-unit="'+esc(unit)+'">'+(flash?flash.remind():"")+'<p class="crumb"><a href="#'+esc(back[0])+'">← '+esc(back[1])+'</a></p>'+
  '<div class="k-unit-hero"><p class="k-eyebrow">'+unit.toUpperCase()+(knowledge?" · NEA knowledge support":" · Externally assessed")+
  '</p><h1>'+esc(area?.title||titleText)+'</h1>'+(!area&&(unit==="f170"||unit==="f171")?'<exam-countdown data-course="human" data-paper="'+esc(unit)+'" hidden></exam-countdown>':'')+(!area&&knowledge?'<p>General biology for independent study. Follow your school or college’s guidance for assessed coursework.</p>':"")+'</div>'+
  (!area&&knowledge&&mode==="learn"?neaGuide(unit):"")+
  // Unit overview (Learn): topics come first; whole-unit practice is a quieter second step, so no competing route tabs here.
  // Lesson hub: a topic page has no Learn / Revise / Challenge tabs. Whole-topic practice is two compact buttons.
  (compactTopic?topicActions(unit,area.code):area&&mode==="learn"?topicActions(unit,area.code):area||mode!=="learn"?routeNav(unit,mode,area?.code):"")+
  (area&&flash?flash.topicButton(f170?"area-"+area.code.slice(1):"f171-"+area.code):"");
 if(compactTopic){
  h+='<section class="hb-area-lessons hb-topic-compact"><div class="hb-topic-heading"><h2>Lessons</h2></div>'+companion.areaRows(unit,area,true)+'</section>';
 }else if(mode==="learn"&&area)h+=companion?.areaRows?'<section class="hb-area-lessons" aria-labelledby="hb-area-lessons-heading"><h2 id="hb-area-lessons-heading">Lessons</h2>'+companion.areaRows(unit,area)+'</section>':'<div class="lesson-list">'+(companion?.areaLessons(unit,area,false)||"")+'</div>';
 if(mode!=="learn"){
  const scope=area?area.code+"-"+mode:mode==="revise"?(knowledge?"all":"unit-revise"):"stretch";
  const available=filter(unit,scope).length>0;
  if(area && available){
   location.replace("#"+prefix+scope);
   return;
  }
  if(!available){
   const challenge=mode==="challenge";
   h+=learningDevelopment(area?.title||meta.title,challenge?"Challenge":"Revise",learningLocation(unit,challenge?"revise":"learn",area?.code),challenge?"Back to Revise":"Back to Learn");
  }
  else{
   const action=mode==="revise"?"Mixed questions across this unit":"Challenge questions across this unit";
   const purpose=mode==="revise"?"Retrieve key ideas and apply them in questions.":"Apply your understanding in more demanding questions and unfamiliar contexts.";
   h+='<div class="hb-route-start"><p>'+purpose+'</p><a class="button primary learning-primary" href="#'+prefix+scope+'">'+action+'</a></div>';
  }
 }
 if(!area&&!knowledge&&mode!=="learn")h+='<p class="hb-model-link"><a href="#'+(f170?"flashcards":"flashcards/f171")+'">Flashcards</a>'+(skills?' · <a href="#skills/'+unit+'">Skills Practice</a>':'')+'</p>';
 if(!area){
  const prog=code=>{const a=areas.find(x=>x.code===code),pr=a&&companion?.areaProgress?companion.areaProgress(unit,a):null;return pr&&pr.total?'<small class="hb-topic-progress">'+pr.done+' of '+pr.total+' lessons done</small>':'';};
  h+='<section class="hb-unit-topics hb-step" aria-labelledby="hb-topics-heading"><h2 id="hb-topics-heading"><span class="hb-step-num" aria-hidden="true">1</span>'+(mode==="learn"?'Start with a topic':'Choose a topic')+'</h2>'+
   '<ul class="hb-link-list hb-topic-cards">'+areas.map(item=>'<li><a href="#'+esc(learningLocation(unit,mode,item.code))+'"><span class="hb-unit-code">'+esc(item.code.slice(1))+'</span><span class="hb-topic-text"><strong>'+esc(item.title)+'</strong>'+prog(item.code)+'</span>'+icon("chevron")+'</a></li>').join("")+'</ul></section>';
 }
 if(!area&&mode==="learn"){
  const pill=(href,label,ic)=>'<a class="hb-practice-pill" href="#'+esc(href)+'">'+icon(ic)+'<span>'+esc(label)+'</span></a>';
  h+='<section class="hb-step hb-step-practice" aria-labelledby="hb-mix-heading"><h2 id="hb-mix-heading"><span class="hb-step-num" aria-hidden="true">2</span>Then practise the whole unit</h2><div class="hb-practice-pills">'+
   pill(prefix+(knowledge?"all":"unit-revise"),"Mixed questions","layers")+
   (knowledge?"":pill((f170?"flashcards":"flashcards/f171"),"Flashcards","book")+(skills?pill("skills/"+unit,"Skills Practice","calc"):""))+({f172:"genetic-testing",f173:"laboratory-results",f174:"specialised-diets",f175:"fertility-pregnancy"}[unit]?'<a class="hb-practice-pill" href="independent-practice/'+{f172:"genetic-testing",f173:"laboratory-results",f174:"specialised-diets",f175:"fertility-pregnancy"}[unit]+'/">'+icon("book")+'<span>Independent Practice</span></a>':"")+'</div></section>';
 }
 // One printable practice set for the whole topic, after its lessons.
 const practiceSet=area&&mode==="learn"&&{"f170/a1":"cells-microscopy","f170/a2":"organs-systems","f170/a3":"hormones-nerves-reproduction","f170/a4":"microbes","f171/a1":"asthma-copd","f171/a2":"treating-disease","f171/a3":"immune-response","f171/a4":"diagnosis-monitoring","f171/a5":"using-evidence"}[unit+"/"+area.code];
 if(practiceSet)h+='<section class="hb-step hb-step-practice" aria-label="Practise this topic"><div class="hb-practice-pills"><a class="hb-practice-pill" href="independent-practice/'+practiceSet+'/">'+icon("book")+'<span>Independent Practice</span></a></div></section>';
 if(unit==="f175"&&(!area||area.code==="a1"))h+='<p class="hb-model-link"><a href="#catchup/f175/a1?stage=follicle">'+icon("eye")+'Open simulation</a></p>';
 if(!area){
  if(shortcuts.length)h+='<section class="hb-more-practice" aria-labelledby="hb-more-practice-heading"><h2 id="hb-more-practice-heading">'+"More ways to practise"+'</h2><ul class="hb-link-list hb-quiet-list">'+shortcuts.map(t=>unitRow(...t)).join("")+'</ul></section>';
  // Transplant activities live in lesson 2.1.4 (Related learning) and F170 Skills practice, not on the unit page.
  if(!knowledge)h+=source();
 }
 show(h+'</div>');
}
function landing(){
 var h='<div class="k-wrap"><p class="crumb"><a href="#home">← Home</a></p><div class="k-unit-hero"><div class="k-eyebrow">Keystone Human Biology</div><h1>Choose an exam unit</h1><p>Short, varied questions first. See an explanation when you need it.</p></div><div class="k-unit-tiles">'+["f170","f171"].map(function(u){var s=unitStats(u);return '<a href="#challenge/'+u+'" class="k-unit-tile '+(u==="f170"?"teal":"blue")+'"><span class="k-icon">'+icon(u==="f170"?"brain":"flask")+'</span><span><small>'+u.toUpperCase()+' · 60-mark paper</small><strong>'+esc(u==="f170"?"Fundamentals of human biology":"Health and disease")+'</strong><em>'+s.questions+' questions · '+s.seen+' attempted'+(u==="f171"?" · preview":"")+'</em></span>'+icon("chevron")+'</a>';}).join("")+'</div>'+source()+'</div>';show(h);
}
/* Quick Mix is a short confidence ladder, not a randomly ordered mini-exam.
   Deliberately accessible entry -> core retrieval -> application -> conditional stretch.
   Selection and grading are entirely deterministic and remain in this browser. */
function quickMixQueue(unit,limit){
 var pool=all.filter(function(q){return q.unit===unit;}),chosen=[],taken={};
 pool=pool.filter(function(q){var recent=rotation[q.family]||[];return !q.family||q.id!==recent[recent.length-1];});
 function choose(candidates,preferredTypes){
  candidates=candidates.filter(function(q){return !taken[q.id]&&!chosen.some(function(c){return (c.family||c.id)===(q.family||q.id);});});
  if(!candidates.length)return null;
  candidates=shuffle(candidates).sort(function(a,b){return score(a)-score(b);});
  var q=candidates[0];chosen.push(q);taken[q.id]=true;return q;
  function score(q){
   var prior=progress[q.id]||{},areas=chosen.filter(function(c){return c.area===q.area;}).length;
   var types=chosen.filter(function(c){return c.type===q.type;}).length;
   var pref=preferredTypes?preferredTypes.indexOf(q.type):-1;
   var recent=rotation[q.family]||[],last=recent.indexOf(q.id),rotationCost=last<0?0:10+last;
   return areas*7+types*100+rotationCost+Math.min(20,(prior.seen||0)*2)+(pref===-1?10:pref*2);
  }
 }
 var warm=pool.filter(function(q){return q.warmup||q.level==="warmup";});
 // Always establish confidence with two familiar, low-barrier retrieval items.
 choose(warm.filter(function(q){return q.onRamp;}),["single"]);
 choose(warm,["single"]);
 // Next recover core vocabulary and a core concept. Avoid difficult written work here.
 for(var i=0;i<2;i++)choose(pool.filter(function(q){return q.level==="core";}),i===0?["single","short","diagram","order","match"]:["short","single","order","match","diagram"]);
 // Application starts with supported recognition, then gradually demands more.
 var preferences=[["single","multi","diagram","match","order","best","number","written"],
  ["diagram","match","order","multi","single","number","best","written"],
  ["number","best","order","match","multi","diagram","single","written"]];
 preferences.forEach(function(types){choose(pool.filter(function(q){return q.level==="apply";}),types);});
 // Keep a reasonable application task as the final default. A stretch can be
 // substituted only if independent performance during the set warrants it.
 choose(pool.filter(function(q){return q.level==="apply";}),["best","written","number","order","diagram","match","single","multi"]);
 while(chosen.length<limit){if(!choose(pool,["single","short","match","order","diagram","multi","number","best","written"]))break;}
 return chosen.slice(0,limit).map(function(q){return q.id;});
}
function adaptQuickMixMiddle(){
 if(!session||session.scope!=="all"||!session.quickMixBase)return;
 var slot=session.quickMixBase.indexOf(session.queue[session.index]);
 if(slot!==4&&slot!==5)return;
 session.quickMixMiddleChecked=session.quickMixMiddleChecked||{};
 if(session.quickMixMiddleChecked[slot])return;
 var early=session.quickMixBase.slice(0,4);
 if(!early.every(function(id){return Object.prototype.hasOwnProperty.call(session.first,id);}))return;
 var secure=early.filter(function(id){return session.first[id]===true;}).length;
 session.quickMixMiddleChecked[slot]=true;
 // Two or more early difficulties: put another familiar/core step before
 // applying the ideas. Three difficulties: offer two core steps.
 if((slot===4&&secure<=2)||(slot===5&&secure<=1)){
  var candidates=rotatePool(all.filter(function(q){
   return q.unit===session.unit&&q.level==="core"&&
    ["single","short","order","diagram"].indexOf(q.type)>=0&&
    session.queue.indexOf(q.id)<0&&
    !Object.prototype.hasOwnProperty.call(session.first,q.id)&&!familyInQueue(q);
  }));
  if(candidates.length){
   candidates=shuffle(candidates);
   candidates.sort(function(a,b){
    var p1=progress[a.id]||{},p2=progress[b.id]||{};
    return (p1.seen||0)-(p2.seen||0);
   });
   session.queue[session.index]=candidates[0].id;rememberVersions([candidates[0].id]);
   session.quickMixBase[slot]=candidates[0].id;
   session.quickMixSoftened=true;
  }
 }
 save();
}
function adaptQuickMixEnd(){
 if(!session||session.scope!=="all"||session.quickMixAdjusted||!session.quickMixFinalId)return;
 if(session.queue[session.index]!==session.quickMixFinalId)return;
 var coreIds=(session.quickMixBase||[]).slice(0,7);
 var completed=coreIds.filter(function(id){return Object.prototype.hasOwnProperty.call(session.first,id);});
 // No speculative inference of mastery: simply avoid pitching a harder
 // question after difficulty, and offer an optional stretch after strong recall.
 var correct=completed.filter(function(id){return session.first[id]===true;}).length;
 var target=correct>=6&&completed.length>=7?"stretch":correct<=3?"core":"apply";
 var candidates=rotatePool(all.filter(function(q){
  return q.unit===session.unit&&q.level===target&&
   session.queue.indexOf(q.id)<0&&!session.first.hasOwnProperty(q.id)&&
   !q.warmup&&!familyInQueue(q);
 }));
 // Prefer previously unseen cards and a topic not already over-represented.
 if(candidates.length&&target!=="apply"){
  candidates=shuffle(candidates);
  candidates.sort(function(a,b){
   var p1=progress[a.id]||{},p2=progress[b.id]||{};
   return (p1.seen||0)-(p2.seen||0);
  });
  session.queue[session.index]=candidates[0].id;rememberVersions([candidates[0].id]);
 }
 session.quickMixAdjusted=true;
 save();
}
function makeSession(unit,scope,route,origin){
 if(ladders&&scope==="build")return progressionMenu(unit);
 if(unit==="f171"&&scope==="clinical")return showClinicalCases();
 if(shortAnswerPages[unit]&&scope==="short-answers")return showShortAnswers(unit);
 var point=ladders&&ladders.get(scope);
 if(point&&point.unit!==unit)return intro(unit);
 var selected=filter(unit,scope);
 const lessonQuestions=unit==="f170"&&origin?.split("/").slice(0,3).join("/")==="catchup/f170/"+scope&&ladders?.tissueRoutes?.[scope]?.reviseQuestions;
 if(lessonQuestions)selected=selected.filter(q=>lessonQuestions.includes(q.id)||lessonQuestions.includes(q.family));
 if(scope!=="focus-ventilation")selected=rotatePool(selected);if(!selected.length){show('<div class="k-wrap"><p class="crumb"><a href="#challenge/'+unit+'">← Exam unit</a></p><div class="paper panel"><h1>No questions here yet</h1><p>Try a mixed set or choose another area.</p><a class="button primary" href="#challenge/'+unit+'/all">Start mixed questions</a></div></div>');return;}
 var learning=scopedLearning(scope);
 var size=scope==="all"?8:scope==="sam"?10:scope==="stretch"||learning?.[2]==="challenge"?6:scope==="unit-revise"||learning?.[2]==="revise"?15:reviseLessonId(scope)?20:challengeLessonId(scope)?8:10;
 // Mixed sessions deliberately span question formats; the sample-informed mode
 // also spreads questions across topic areas where the bank permits.
 var pool=shuffle(selected),chosen=[];
 if(scope==="all"||scope==="sam"){
  var types=shuffle(Array.from(new Set(pool.map(function(q){return q.type;}))));
  types.forEach(function(t){
   if(chosen.length>=size)return;
   var candidates=pool.filter(function(q){return q.type===t&&chosen.indexOf(q)<0;});
   candidates.sort(function(a,b){return chosen.filter(function(z){return z.area===a.area;}).length-chosen.filter(function(z){return z.area===b.area;}).length;});
   if(candidates.length)chosen.push(candidates[0]);
  });
 }
 while(chosen.length<size&&chosen.length<selected.length){
  var next=pool.filter(function(q){return chosen.indexOf(q)<0;}).sort(function(a,b){
   var areaA=chosen.filter(function(z){return z.area===a.area;}).length,areaB=chosen.filter(function(z){return z.area===b.area;}).length;
   return areaA-areaB;
  })[0];if(!next)break;chosen.push(next);
 }
 var ids;
 if(point)ids=pointQueue(point);
 else if(scope==="methods"){ids=selected.sort(function(a,b){return a.methodOrder-b.methodOrder;}).map(function(q){return q.id;});}
 else if(scope==="focus-glucose-tolerance"){ids=ensureGlucoseQuestions().map(function(q){return q.id;});}
 else if(scope==="all"){ids=quickMixQueue(unit,size);}
 else if(scope==="stretch"||learning?.[2]==="challenge"||challengeLessonId(scope)){
  // Use more accessible response formats first, followed by longer explanations.
  const formatOrder={single:0,multi:1,diagram:1,sort:2,match:2,order:2,number:2,short:3,best:4,written:5};
  ids=chosen.sort((a,b)=>(a.marks||1)-(b.marks||1)||(formatOrder[a.type]||0)-(formatOrder[b.type]||0)).map(q=>q.id);
 }
 else if(scope==="unit-revise"||/^a[1-5]$/.test(scope)||learning?.[2]==="revise"){
  // Topic practice is instructionally sequenced; unlike the mixed revision mode,
  // it must not begin with the hardest randomly selected application task.
  var buckets=[[],[],[],[]],quota=[1,2,3,2],arr=[];
  function stage(q){return q.warmup||q.level==="warmup"?0:q.level==="core"?1:q.level==="apply"?2:3;}
  selected.forEach(function(q){buckets[stage(q)].push(q);});
  buckets=buckets.map(shuffle);
  // Mixed revision favours questions answered wrongly before, then spreads across areas.
  function take(i){
   buckets[i].sort(function(a,b){
    var weak=(needsPractice(progress[b.id])?1:0)-(needsPractice(progress[a.id])?1:0);
    if(weak||scope!=="unit-revise")return weak;
    return arr.filter(function(q){return q.area===a.area;}).length-arr.filter(function(q){return q.area===b.area;}).length;
   });
   return buckets[i].shift();
  }
  quota.forEach(function(n,i){for(var j=0;j<n&&buckets[i].length;j++)arr.push(take(i));});
  for(var b=0;b<buckets.length&&arr.length<size;b++)while(buckets[b].length&&arr.length<size)arr.push(take(b));
  ids=arr.sort(function(a,b){return stage(a)-stage(b);}).map(function(q){return q.id;});
 }else ids=shuffle(chosen).map(function(x){return x.id;});
 // Revise ends with the written answers, after the quicker checks.
 if(reviseLessonId(scope)||/^\d+(?:\.\d+)*$/.test(scope))ids=ids.filter(id=>byId[id].type!=="written").concat(ids.filter(id=>byId[id].type==="written"));
 session={unit:unit,scope:scope,route:route,queue:ids,index:0,first:{},outcomes:{},objectiveFirst:{},evidenceVersion:2,correctFirst:0,guidedFirst:0,phase:"ask",answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,quickMixVersion:scope==="all"?2:null,quickMixBase:scope==="all"?ids.slice():null,quickMixFinalId:scope==="all"?ids[ids.length-1]:null,quickMixAdjusted:false,complete:false,started:Date.now()};
 if(point)session.point=point.id;
 if(origin){session.topicContext=true;session.returnTo=origin;}
 rememberVersions(ids);save();drawQuestion();
}
function showClinicalCases(){
 visible=false;
 // A variant (-v2, -v3) has the same topic as its first version, so only the first version is listed.
 const cases=all.filter(q=>q.unit==="f171"&&q.caseTitle&&!/-v\d+$/.test(q.id));
 // Only this voluntary case-list entry has been reviewed as optional Stretch.
 const link=q=>'<a class="k-action blue" href="#challenge/f171/'+esc(q.id)+'"><span class="k-icon">'+icon("book")+'</span><span><strong>'+esc(q.caseTitle)+(q.id===reviewedStretchCase?' <span class="stretch-icon" aria-hidden="true"></span><span class="sr-only"> (optional Stretch)</span>':'')+'</strong><small>'+esc(areaName("f171",q.area))+'</small></span></a>';
 const group=(marks,title,tips)=>'<section aria-labelledby="k-long-'+marks+'"><h2 id="k-long-'+marks+'">'+title+'</h2><ul class="k-long-tips">'+tips.map(tip=>'<li>'+esc(tip)+'</li>').join("")+'</ul><div class="k-action-grid">'+
  cases.filter(q=>q.marks===marks).sort((a,b)=>a.area-b.area).map(link).join("")+'</div></section>';
 show('<div class="k-wrap k-long-list"><p class="crumb"><a href="#challenge/f171">← F171</a></p><div class="k-unit-hero"><h1>6- and 9-mark questions</h1><p>So far, every F171 paper has ended with one 6‑mark question and one 9‑mark question. Write your answer first. Then compare it with an example and decide its level.</p></div>'+
  group(6,"6 marks: Analyse",["Allow about 8 minutes.","Use the facts or data you are given and the biology you have learned.","For each point, say what it shows, then why."])+
  group(9,"9 marks: Discuss",["Allow about 11 minutes.","Write about both sides.","Say what each point would lead to. Copying it from the question gains little.","Finish with what you would recommend and your main reason."])+
  '<p><span class="stretch-icon" aria-hidden="true"></span> Stretch: optional, especially challenging practice.</p><details class="k-coverage"><summary>What the command words ask for</summary><dl>'+
  '<dt><strong>Describe</strong></dt><dd>State relevant observations, features or events.</dd>'+
  '<dt><strong>Explain</strong></dt><dd>Use a biological mechanism to show why something happens.</dd>'+
  '<dt><strong>Analyse</strong></dt><dd>Connect relevant information in this case and explain what the relationships mean.</dd>'+
  '<dt><strong>Discuss</strong></dt><dd>Weigh evidence, implications and limitations to reach a justified view.</dd>'+
  '</dl></details></div>');
}
// Short questions with a tariff (1 to 4 marks), listed by what the student has to do. F170 has no longer questions; F171 also has 6- and 9-mark questions.
const shortAnswerPages={
 f170:{intro:"So far, every part of an F170 question has been worth 1 to 4 marks. The number of marks tells you how many points to make. Allow about 1 minute for each mark.",groups:[
  ["outline","State and outline",["State: write a short fact. You do not need a reason.","Outline: write one short sentence for each mark.","For a difference, say something about both things. Use ‘but’."]],
  ["describe","Describe and explain",["Describe: say what happens, in order.","Explain: give a reason. Use ‘because’ or ‘so’.","If a question has two or three parts, answer every part."]],
  ["sentences","Complete the sentences",["Read the whole sentence before you choose a word.","Never leave a gap. A guess can earn a mark."]],
  ["calculate","Calculate",["Write every step. Your working can earn marks, even if the final answer is wrong.","Put lengths in the same unit before you divide."]]]},
 f171:{intro:"On every F171 paper so far, questions worth 1 to 4 marks have made up 45 of the 60 marks. Many of them describe a patient, a set of results or a method. Allow about 1 minute for each mark.",groups:[
  ["outline","State, identify and outline",["Write as many points as the question asks for.","Be exact: write ‘vitamin D’, not ‘D’, and ‘increased risk of side effects’, not ‘side effects’."]],
  ["describe","Explain",["Give a reason for each point. Use ‘because’ or ‘so’.","Use the correct term: ‘inflammation’, not ‘swelling’."]],
  ["case","Use a case, a table or a method",["Underline the facts about the patient. Use them in your answer.","Compare results: ‘91% is lower than the normal range of 95 to 100%’.","For a mistake, say what is wrong and then how it changes the result."]],
  ["sentences","Complete the sentences and choose two",["Never leave a gap. A guess can earn a mark.","If a question asks for two boxes, tick two. If you tick three, you score 0."]],
  ["calculate","Calculate",["Write every step. Your working can earn marks, even if the final answer is wrong.","Look at how the question asks you to round the answer."]]]}
};
function showShortAnswers(unit){
 visible=false;
 const items=all.filter(q=>q.unit===unit&&q.tariff&&q.listTitle),page=shortAnswerPages[unit];
 const link=q=>'<a class="k-action blue" href="#challenge/'+unit+'/'+esc(q.id)+'"><span class="k-icon">'+icon(iconFor(q))+'</span><span><strong>'+esc(q.listTitle)+'</strong><small>'+q.tariff+' mark'+(q.tariff===1?'':'s')+' · '+esc(areaName(unit,q.area))+'</small></span></a>';
 const group=(id,title,tips)=>'<section aria-labelledby="k-short-'+id+'"><h2 id="k-short-'+id+'">'+title+'</h2><ul class="k-long-tips">'+tips.map(tip=>'<li>'+esc(tip)+'</li>').join("")+'</ul><div class="k-action-grid">'+
  items.filter(q=>q.listGroup===id).sort((a,b)=>a.area-b.area).map(link).join("")+'</div></section>';
 show('<div class="k-wrap k-long-list"><p class="crumb"><a href="#challenge/'+unit+'">← '+unit.toUpperCase()+'</a></p><div class="k-unit-hero"><h1>1- to 4-mark questions</h1><p>'+esc(page.intro)+'</p></div>'+
  page.groups.map(g=>group(g[0],g[1],g[2])).join("")+
  '<p><a href="#skills/f170/commands">Practise what each command word means</a></p>'+(unit==="f171"?'<p><a href="#challenge/f171/clinical">6- and 9-mark questions</a></p>':'')+'</div>');
}
function progressionMenu(unit){
 visible=false;var points=ladders.points.filter(function(p){return p.unit===unit;});
 var h='<div class="k-wrap"><p class="crumb"><a href="#challenge/'+unit+'">← Unit overview</a></p><div class="k-unit-hero"><div class="k-eyebrow">'+unit.toUpperCase()+' · Step by step</div><h1>Build understanding</h1><p>Choose one idea. Work through the examples in order and read the explanation after each step.</p></div><p class="k-source">'+points.length+' selected teaching ideas across the unit. Each section contains further required content: this is not yet complete statement-by-statement coverage. Rotating sequences offer a different third question on repeat.</p>';
 if(unit==="f170"&&transplantActivities)h+='<section class="hb-unit-topics" aria-labelledby="hb-transplant-heading"><h2 id="hb-transplant-heading">Transplants and artificial organs</h2><ul class="hb-link-list">'+transplantRows("challenge/f170/build",["kidney-evidence","dialysis-judgement"])+'</ul></section>';
 var area=0;points.forEach(function(p){if(area!==p.area){if(area)h+='</div></details>';area=p.area;h+='<details class="k-progression-area"'+(area===1?' open':'')+'><summary>'+esc(areaName(unit,area))+'</summary><div class="k-progression-list">';}
  h+='<article class="paper k-skill-card"><small>'+unit.toUpperCase()+' · '+esc(p.section)+'</small><h3>'+esc(p.statement)+'</h3><p>'+(p.fixed?'Choose a category and reason for each of four treatments.':'Foundation → misconception → exam focus → challenge')+'</p><a class="button primary" href="#challenge/'+unit+'/'+p.id+'">Start sequence<span class="sr-only">: '+esc(p.statement)+'</span></a></article>';
 });if(area)h+='</div></details>';show(h+source()+'</div>');
}
function current(){return session&&byId[session.queue[session.index]];}
/* Skills reuse the question engine. Store seeds, not a second bank of answers.
   Aggregate history by skill, keeping topic-question scores independent. */
function skillsMenu(unit){
 visible=false;
 if(!skills)return landing();
 var defs=skills.definitions.filter(function(s){return !unit||s.unit===unit;}),old=restore();
 var h='<div class="k-wrap"><p class="crumb"><a href="#home">← Home</a></p><div class="k-unit-hero"><div class="k-eyebrow">Human Biology · Repeated practice</div><h1>Skills practice</h1><p>Choose a method. See a worked example, then try ten questions. Start with choices; build towards independent application.</p></div><div class="actions"><a class="button secondary" href="#skills">All skills</a><a class="button secondary" href="#skills/f170">F170 skills</a><a class="button secondary" href="#skills/f171">F171 skills</a></div>';
 if(!unit||unit==="f171")h+='<p><a class="button primary" href="#challenge/f171/methods">Choose a method from the context</a></p>';
 if(old&&old.skillId)h+='<div class="k-continue"><div><strong>Unfinished skills set</strong><p>'+esc(skills.get(old.skillId).name)+'</p></div><a class="button primary" href="#'+esc(old.route)+'">Resume practice</a></div>';
 ["f170","f171"].forEach(function(u){var group=defs.filter(function(s){return s.unit===u;});if(!group.length)return;
  h+='<h2>'+u.toUpperCase()+'</h2><div class="k-skills-grid">';
  group.forEach(function(s){var p=progress["skill:"+s.id]||{};
   var saved=old&&old.skillId===s.id?old:restore(contextualKey(s.id));
   h+='<article class="paper k-skill-card"><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p>'+(p.checked?'<p class="k-source">'+p.independent+' of '+p.checked+' checked responses answered independently</p>':'')+'<a class="button primary" href="#'+(saved?esc(saved.route):'skills/'+u+'/'+s.id)+'">'+(saved?'Resume':'Practise')+'<span class="sr-only"> '+esc(s.name)+'</span></a></article>';
  });h+='</div>';
 });
 h+='<p class="k-source">Calculations vary numbers and, where appropriate, the unknown quantity. Reasoning questions rotate through authored contexts. Repeats are possible. These skills support F170/F171; they are not complete knowledge coverage.</p>'+source()+'</div>';show(h);
}
function skillExample(sk,returnTo){
 visible=false;var q=skills.generate(sk.id,2,Math.floor(Math.random()*4294967296));skillExampleStem=q.stem+JSON.stringify(q.graph||null);
 var h='<div class="k-wrap"><p class="crumb"><a href="#skills/'+sk.unit+'">← Skills practice</a></p><div class="k-unit-hero"><div class="k-eyebrow">'+sk.unit.toUpperCase()+' · Skills practice</div><h1>'+esc(sk.name)+'</h1><p>Work through this example. Your practice starts with a different question.</p></div><section class="paper k-skill-example"><h2>Worked example</h2><p>'+esc(q.stem)+'</p>'+skills.graphHTML(q.graph)+'<h3>Method</h3><p>'+esc(q.explain)+'</p><p><strong>'+answerKey(q)+'</strong></p></section><p>Two independent correct answers move you up one step. An error moves the next question down one step. Using help keeps you at the same step.</p><button type="button" class="button primary" data-start-skill="'+sk.id+'">Now try one</button>'+skillReturnLink(returnTo)+'</div>';
 show(h);
}
function addSkillQuestion(){
 var q,tries=0;
 do{q=skills.generate(session.skillId,session.skillLevel,Math.floor(Math.random()*4294967296));tries++;}while(((q.stem+JSON.stringify(q.graph||null))===skillExampleStem||session.generated.some(function(g){return byId[g.id]&&(byId[g.id].stem+JSON.stringify(byId[g.id].graph||null))===(q.stem+JSON.stringify(q.graph||null));}))&&tries<50);
 byId[q.id]=q;session.generated.push({id:q.id,level:q.skillLevel,seed:q.generatedSeed});session.queue.push(q.id);
 session.maxSkillLevel=Math.max(session.maxSkillLevel||1,session.skillLevel);
}
function startSkill(sk,r){
 session={unit:sk.unit,scope:"skill",route:r,returnTo:parseSkillRoute(r).returnTo,skillId:sk.id,skillsVersion:skills.version,skillLevel:1,maxSkillLevel:1,skillStreak:0,generated:[],queue:[],index:0,first:{},outcomes:{},objectiveFirst:{},evidenceVersion:2,correctFirst:0,guidedFirst:0,phase:"ask",answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()};
 addSkillQuestion();save();drawQuestion();
}
function skillRoute(r){
 var path=parseSkillRoute(r);
 if(!path)return skillsMenu();
 var sk=path.skillId&&skills&&skills.get(path.skillId);
 if(!sk||sk.unit!==path.unit)return skillsMenu(path.unit);
 var old=restore(path.returnTo?contextualKey(sk.id):SK);
 if(old&&old.skillId===sk.id){
  session=old;if(pausedSession===old)pausedSession=null;session.returnTo=path.returnTo;session.route=r;save();return drawQuestion();
 }
 return skillExample(sk,path.returnTo);
}
function isQuickCheck(q){return !!(session&&session.quickCheckIds&&q&&session.quickCheckIds[q.id]);}
function formChoice(q,answer){
 var selected=answer&&Array.isArray(answer.selected)?answer.selected:[];
 if(!answer.optionOrder){answer.optionOrder=NarajosOptionOrder.order(q.options,function(){return shuffle(q.options.map(function(_,i){return i;}));});session.answers[q.id]=answer;save();}
 return '<div class="k-options" role="group" aria-label="Answer choices">'+answer.optionOrder.map(function(i,pos){var o=q.options[i];
  var checked=selected.indexOf(i)!==-1;
  return '<label class="k-option'+(checked?" selected":"")+'"><input type="'+(q.type==="multi"?"checkbox":"radio")+'" name="kchoice" value="'+i+'"'+(checked?" checked":"")+'><span class="k-option-letter">'+String.fromCharCode(65+pos)+'</span><span>'+esc(o)+'</span></label>';
 }).join("")+'</div>';
}
function bestForm(q,answer){
 answer=answer||{};
 if(!answer.optionOrder){answer.optionOrder=NarajosOptionOrder.order(q.options,function(){return shuffle(q.options.map(function(_,i){return i;}));});session.answers[q.id]=answer;save();}
 if(!answer.reasonOrder){answer.reasonOrder=shuffle(q.reasons.map(function(_,i){return i;}));session.answers[q.id]=answer;save();}
 var staged=!!(q.classification||q.stagedReasons),legends=Array.isArray(q.stepLegends)?q.stepLegends:[];
 var h='<div class="k-justify"><fieldset><legend><span class="k-step-num">1</span> '+esc(legends[0]||(q.classification?'Choose the treatment category':'Choose the scientifically accurate explanation'))+'</legend><div class="k-options">';
 h+=answer.optionOrder.map(function(i,pos){return '<label class="k-option"><input type="radio" name="kbest" value="'+i+'"'+(answer.choice===i?' checked':'')+'><span class="k-option-letter">'+String.fromCharCode(65+pos)+'</span><span>'+esc(q.options[i])+'</span></label>';}).join("");
 h+='</div></fieldset><fieldset'+(staged?' data-k-classification-reasons'+(!Number.isInteger(answer.choice)?' hidden':''):'')+'><legend><span class="k-step-num">2</span> '+esc(legends[1]||'Which scientific reason supports your choice?')+'</legend><div class="k-options">';
 h+=answer.reasonOrder.map(function(i,pos){return '<label class="k-option"><input type="radio" name="kreason" value="'+i+'"'+(answer.reason===i?' checked':'')+'><span class="k-option-letter">'+String.fromCharCode(65+pos)+'</span><span>'+esc(q.reasons[i])+'</span></label>';}).join("");
 return h+'</div></fieldset></div>';
}
function usableOrder(q,order){
 return Array.isArray(order)&&order.length===q.items.length&&new Set(order).size===order.length&&order.every(function(i){return Number.isInteger(i)&&i>=0&&i<q.items.length;});
}
function rowStatus(answer,i){
 if(!answer.correction)return "";
 return '<span class="k-row-status">'+(answer.correction[i]?"Correct so far":"Review this row")+'</span>';
}
function orderForm(q,answer){
 var current=usableOrder(q,answer.order)?answer.order:null;
 if(!current){current=shuffle(q.items.map(function(_,i){return i;}));if(current.every(function(v,i){return v===i;}))current.reverse();session.answers[q.id]={order:current};save();}
 return '<ol class="k-order">'+current.map(function(idx,pos){
 return '<li><span class="k-order-num">'+(pos+1)+'</span><span>'+esc(q.items[idx])+(answer.correction&&idx!==pos?' <span class="k-row-status">Review position</span>':'')+'</span><span class="k-order-controls"><button class="k-small-btn" type="button" data-move="up" data-pos="'+pos+'" aria-label="Move step '+(pos+1)+' up" '+(pos===0?"disabled":"")+'>↑</button><button class="k-small-btn" type="button" data-move="down" data-pos="'+pos+'" aria-label="Move step '+(pos+1)+' down" '+(pos===current.length-1?"disabled":"")+'>↓</button></span></li>';
 }).join("")+'</ol><p class="k-hint">Use the arrows to put the steps in order.</p>';
}
/* Show the rows in a mixed order. The bank lists them group by group, which would give the answers away. The order is saved with the answer. */
function sortRowOrder(q){
 var ids=q.rows.map(function(_,i){return i;}),order=ids,tries=0;
 function grouped(list){var runs=list.filter(function(i,pos){return !pos||q.rows[i][1]!==q.rows[list[pos-1]][1];}).length;return runs===new Set(q.rows.map(function(row){return row[1];})).size;}
 do{order=shuffle(ids);tries++;}while(grouped(order)&&tries<30);
 return order;
}
function sortForm(q,answer){
 var selected=answer&&Array.isArray(answer.sort)?answer.sort:[];
 if(!usableOrder({items:q.rows},answer.rowOrder)){answer.rowOrder=sortRowOrder(q);session.answers[q.id]=answer;save();}
 return '<div class="k-sort"><p class="k-hint">Choose one group for each statement.</p>'+
 answer.rowOrder.map(function(i){
  var row=q.rows[i];
  return '<fieldset class="k-sort-row"'+(answer.correction&&answer.correction[i]?' disabled':'')+'><legend>'+esc(row[0])+'</legend>'+rowStatus(answer,i)+'<div class="k-sort-choices">'+q.groups.map(function(group,j){
   return '<label><input type="radio" name="ksort-'+i+'" value="'+j+'" data-sort-row="'+i+'"'+(selected[i]!==undefined&&selected[i]!==''&&Number(selected[i])===j?' checked':'')+'><span>'+esc(group)+'</span></label>';
  }).join("")+'</div></fieldset>';
 }).join("")+'</div>';
}
function matchForm(q,answer){
 var vals=answer&&Array.isArray(answer.match)?answer.match:[];
 if(!answer.targetOrder){answer.targetOrder=shuffle(q.pairs.concat(q.extras||[]).map(function(_,i){return i;}));session.answers[q.id]=answer;save();}
 // Extra words (q.extras) follow the real answers in the numbering, so they can never be marked correct.
 var words=q.pairs.map(function(p){return p[1];}).concat(q.extras||[]);
 return '<div class="k-matches'+(q.gaps?' k-gaps':'')+'">'+q.pairs.map(function(p,i){
 return '<label class="k-match"><span>'+esc(p[0])+rowStatus(answer,i)+'</span><select'+(answer.correction&&answer.correction[i]?' disabled':'')+' data-match="'+i+'" aria-label="'+(q.gaps?'Missing word: '+esc(p[0].replace("____","blank")):'Match for '+esc(p[0]))+'"><option value="">'+(q.gaps?'Choose the missing word':'Choose a match')+'</option>'+answer.targetOrder.map(function(j){return '<option value="'+j+'"'+(String(vals[i])===String(j)?" selected":"")+'>'+esc(words[j])+'</option>';}).join("")+'</select></label>';
 }).join("")+'</div>';
}
function evidenceTable(table,reveal){
 return '<div class="k-evidence-table" tabindex="0" role="region" aria-label="'+esc(table.caption)+'"><table><caption>'+esc(table.caption)+'</caption><thead><tr>'+
  table.columns.map(function(heading){return '<th scope="col">'+esc(heading)+'</th>';}).join("")+
  '</tr></thead><tbody>'+table.rows.map(function(row,r){
   return '<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map(function(value,c){
    var focus=reveal&&table.focus?.some(function(pair){return pair[0]===r&&pair[1]===c+1;});
    return '<td'+(focus?' class="k-evidence-focus"':'')+'>'+esc(value)+'</td>';
   }).join("")+'</tr>';
  }).join("")+'</tbody></table></div>';
}
const practiceFigures={
 "practice-airway":["airway","Airway lining: cells with cilia, a layer of mucus above them with dots in it, and a brown arrow showing the direction the mucus moves."],
 "practice-airway-labelled":["airway-labelled","Airway lining: cells with cilia, a layer of mucus above them, and a brown arrow showing the direction the mucus moves. A black line from the label dust or pathogens trapped points to a dot in the mucus."],
 "practice-breath-in":["breath-in","Chest cavity in inspiration with a flattened diaphragm, expanded lungs, and outward rib movement."],
 "practice-cuff":["cuff","A cuff is wrapped around the upper arm, connected to a display reading 124 over 78."],
 "practice-cast":["cast","Forearm cutaway showing the cast shell and a break in the bone."],
 "practice-mitosis":["mitosis-cell","A cell in the middle of dividing. Fine fibres run from a point at each end of the cell to the chromosomes nearer that end. Two V-shaped chromosomes lie near each end, with their pointed ends towards the nearer end of the cell. The middle of the cell holds no chromosomes and the cell has not started to pinch in two."],
 "practice-septal-openings":["septal-openings","Two heart cross-sections with four chambers each. In diagram P a gap between the left and right sides is level with the two upper chambers. In diagram Q that gap is level with the two lower chambers."],
 "practice-antibody":["antibody","A Y-shaped antibody with matching antigen fragments near its two tips."],
 "practice-breath-out":["breath-out","Chest cavity in expiration with a domed diaphragm, smaller lungs, and the ribs moved back down."],
 "practice-ecg":["ecg-trace","An electrocardiogram trace on a grid. A small P wave, a tall narrow QRS spike and a rounded T wave repeat four times at regular intervals."],
 "practice-bar-axis":["bar-truncated-axis","Bar chart of patients seen per week at two clinics. The vertical axis is marked from 50 to 60 in steps of 2. Both bars start at 50. Clinic A reaches 52 and Clinic B reaches 56."],
 "practice-hiatus":["hiatus","Schematic side view of the oesophagus passing through the opening in the diaphragm. The junction with the stomach and the top of the stomach lie above the diaphragm, and the main part of the stomach lies below it."],
 "practice-metaphase-i":["metaphase-i","A cell with fine fibres running from a point at each end to the middle. Four X-shaped chromosomes are lined up across the middle in two matching pairs: a longer orange-brown chromosome beside a longer blue one, and a shorter orange-brown chromosome beside a shorter blue one. Each pair sits side by side, one chromosome on each side of the middle line. Fibres from the left end are attached to the centre of each orange-brown chromosome and fibres from the right end to the centre of each blue one."],
 "practice-growth-chart":["growth-chart","A fictional weight-for-age chart from birth to 12 months, with dashed, solid and dotted lines for the 98th, 50th and 2nd percentiles. Six black dots show one baby's weight at check-ups at 0, 2, 4, 6, 9 and 12 months. The dots rise in step with the 50th percentile line and stay close to it."],
 "practice-membrane":["cell-membrane","A section of a cell surface membrane, with the tissue fluid above it and the cytoplasm below. A double layer of phospholipids, each with a round head and two tails, has the tails facing each other in the middle. Two large proteins span the whole double layer and small cholesterol molecules sit among the tails. Branched chains of sugar units, labelled carbohydrate chains, hang up into the tissue fluid from one of the spanning proteins and from one phospholipid head. The cytoplasm side has no chains."],
 "practice-chromatogram":["chromatogram","Three lanes share a baseline at 2 cm and a solvent front at 10 cm. Standard J has a spot at 4 cm, K at 8 cm. The unknown has spots at 6 cm and 8 cm."]
};
function figure(name,reveal){
 if(Array.isArray(name))return name.map(function(n){return figure(n,reveal)}).join("");
 if(typeof name==="object"){
  // Questions carry no caption. An image the owner generated shows only its linked credit.
  return '<figure class="k-figure k-question-photo"><img width="'+name.width+'" height="'+name.height+'" src="'+esc(name.src)+'" alt="'+esc(name.alt)+'">'+
   (name.credit?'<figcaption><a href="'+esc(name.source)+'">'+esc(name.credit)+'</a> · '+(name.site?'<a href="'+esc(name.site)+'">'+esc(name.siteName)+'</a> · ':'')+'<a href="'+esc(name.licence)+'">'+esc(name.licenceName)+'</a> · '+esc(name.adaptation)+'</figcaption>':
   (/^\/assets\/clinical-photos\//.test(name.src)?'<figcaption><a class="own-work-credit" href="/terms/">Image generated by author</a></figcaption>':''))+'</figure>';
 }
 var art=practiceFigures[name];
 if(art)return '<figure class="k-figure"><img width="600" height="360" style="width:100%;height:auto;max-width:600px" src="/assets/practice-diagrams/'+art[0]+'.svg" alt="'+esc(art[1])+'"></figure>';
 var tag='<div class="k-figure">';
 if(name==="cell")tag+='<svg viewBox="0 0 440 210" role="img" aria-label="A schematic human cell with label A pointing to one structure. A nucleus and several organelles are shown."><ellipse cx="187" cy="105" rx="137" ry="82" fill="#e2f3f0" stroke="#167a77" stroke-width="5"/><circle cx="164" cy="105" r="37" fill="#d9d3f4" stroke="#7652ac" stroke-width="3"/><circle cx="170" cy="100" r="11" fill="#9679cb"/><ellipse cx="249" cy="78" rx="24" ry="13" fill="#efbd77" stroke="#98692c" stroke-width="3" transform="rotate(-24 249 78)"/><path d="M236 74q12 6 25 0" stroke="#98692c" stroke-width="2" fill="none"/><path d="M291 52L367 35" stroke="#1e5360" stroke-width="3"/><text x="374" y="37" font-size="25" font-weight="800" fill="#1e5360">A</text></svg>';
 else if(name==="heart")tag+='<svg viewBox="0 0 440 235" role="img" aria-label="Schematic heart cross-section with two lower chambers and a pointer labelled A."><path d="M98 69Q90 20 135 20L201 55 266 20Q321 20 309 85L291 167Q285 212 205 214 130 211 117 163Z" fill="#fbe4e4" stroke="#a64a56" stroke-width="4"/><path d="M205 57L205 209" stroke="#9b4050" stroke-width="12"/><path d="M142 92Q116 125 157 172L194 193V102Z" fill="#c4dcef" stroke="#447da7" stroke-width="2"/><path d="M220 102V193L260 172Q298 125 268 92Z" fill="#edaaaa" stroke="#a64a56" stroke-width="2"/><path d="M205 131L346 78" stroke="#1e5360" stroke-width="3"/><text x="355" y="83" font-size="24" font-weight="800" fill="#1e5360">A</text></svg>';
 else if(name==="neuron")tag+='<svg viewBox="0 0 440 188" role="img" aria-label="Schematic neurone showing an axon, insulating segments and a highlighted damaged region."><circle cx="55" cy="95" r="26" fill="#e6d7f5" stroke="#835ca7" stroke-width="3"/><path d="M29 81L10 63M31 108L11 131M55 69L55 48M78 88L120 94M119 94H403" stroke="#65539c" stroke-width="5" fill="none"/><rect x="134" y="77" width="61" height="34" rx="14" fill="#bce3df" stroke="#167a77" stroke-width="3"/><rect x="216" y="77" width="61" height="34" rx="14" fill="#f6e1cb" stroke="#d79035" stroke-dasharray="6 5" stroke-width="3"/><rect x="298" y="77" width="62" height="34" rx="14" fill="#bce3df" stroke="#167a77" stroke-width="3"/><path d="M244 68L252 33" stroke="#d79035" stroke-width="3"/><text x="263" y="28" font-size="24" fill="#8e5919" font-weight="800">Damage</text></svg>';
 else if(name==="growth")tag+='<svg viewBox="0 0 440 230" role="img" aria-label="Bacterial population growth graph with four regions labelled A to D, and time on the horizontal axis."><path d="M48 15V185H420" stroke="#354c58" stroke-width="3" fill="none"/><path d="M65 164C100 165 111 165 135 157S205 80 243 47S298 47 343 47 383 68 401 109" stroke="#0b7973" stroke-width="5" fill="none"/><g fill="#263e4b" font-size="21" font-weight="750"><text x="87" y="151">A</text><text x="175" y="92">B</text><text x="293" y="31">C</text><text x="393" y="57">D</text><text x="177" y="217" font-size="22">Time</text><text x="56" y="23" font-size="22">Living cells</text></g></svg>';
 else if(name==="antibody")tag+='<svg viewBox="0 0 440 230" role="img" aria-label="Y-shaped antibody with an arrow labelled A pointing at part of one upper arm."><g fill="none" stroke-linecap="round" stroke-width="19"><path d="M217 199V113L155 38" stroke="#5c88b4"/><path d="M217 113L279 38" stroke="#5c88b4"/><path d="M226 199V116L165 33" stroke="#bd8ad3" stroke-width="5"/><path d="M226 116L289 33" stroke="#bd8ad3" stroke-width="5"/></g><path d="M150 34L93 17" stroke="#233d50" stroke-width="3"/><text x="63" y="25" font-size="23" font-weight="800">A</text></svg>';
 else if(name==="antibiotic")tag+='<svg viewBox="0 0 440 220" role="img" aria-label="Petri dish containing four discs labelled A, B, C and D, each with a different-sized clear zone."><ellipse cx="210" cy="109" rx="158" ry="94" fill="#dbecce" stroke="#77955e" stroke-width="4"/><g fill="#fff" stroke="#b3c3a8" stroke-width="2"><circle cx="125" cy="75" r="20"/><circle cx="227" cy="79" r="43"/><circle cx="145" cy="150" r="24"/><circle cx="282" cy="155" r="14"/></g><g fill="#d2b58b" stroke="#917a55" stroke-width="2"><circle cx="125" cy="75" r="8"/><circle cx="227" cy="79" r="8"/><circle cx="145" cy="150" r="8"/><circle cx="282" cy="155" r="8"/></g><g font-size="17" font-weight="800" fill="#273e42"><text x="104" y="50">A</text><text x="222" y="24">B</text><text x="130" y="186">C</text><text x="295" y="180">D</text></g></svg>';

 else if(name==="hb-alleles")tag+='<svg viewBox="0 0 440 210" role="img" aria-label="Two homologous chromosome diagrams with the same labelled location on each, marked A on one and a on the other."><g stroke="#516b84" stroke-width="4" fill="#d7e5f0"><rect x="124" y="30" width="38" height="147" rx="18"/><rect x="272" y="30" width="38" height="147" rx="18"/></g><path d="M132 97H154M280 97H302" stroke="#bc5c59" stroke-width="8" stroke-linecap="round"/><path d="M168 97H197M310 97H341" stroke="#50687a" stroke-width="2"/><g fill="#243d4d" font-size="25" font-weight="700"><text x="201" y="106">A</text><text x="349" y="106">a</text></g><text x="220" y="200" text-anchor="middle" fill="#536874" font-size="19">Simplified chromosome pair · not to scale</text></svg>';
 else if(name==="hb-blood")tag+='<svg viewBox="0 0 440 216" role="img" aria-label="Schematic blood film with several smaller circular cells, tiny fragments and one larger nucleated cell marked B."><rect x="15" y="9" width="408" height="190" rx="16" fill="#fbf5f5"/><g fill="#f4a7a2" stroke="#c47373" stroke-width="2"><circle cx="65" cy="53" r="24"/><circle cx="130" cy="138" r="23"/><circle cx="363" cy="133" r="24"/><circle cx="96" cy="178" r="17"/><circle cx="365" cy="48" r="22"/></g><g fill="#ffddd6"><circle cx="65" cy="53" r="10"/><circle cx="130" cy="138" r="10"/><circle cx="363" cy="133" r="10"/><circle cx="365" cy="48" r="10"/></g><circle cx="254" cy="95" r="51" fill="#e0c8ed" stroke="#8b6bb8" stroke-width="3"/><path d="M235 63Q212 97 239 109Q259 137 282 105Q302 73 265 68Z" fill="#78549e"/><g fill="#8568aa"><circle cx="185" cy="164" r="5"/><circle cx="205" cy="169" r="4"/></g><path d="M291 70L304 34" stroke="#304c61" stroke-width="3"/><text x="309" y="32" fill="#304c61" font-size="26" font-weight="800">B</text></svg>';
 else if(name==="hb-glucose")tag+='<svg viewBox="0 0 440 260" role="img" aria-label="Plasma glucose graph after a meal. It rises from baseline, reaches a peak and then gradually returns towards baseline over two hours."><path d="M55 19V191H424" stroke="#394c5a" stroke-width="3" fill="none"/><g stroke="#d5dedc" stroke-width="1"><path d="M55 149H415M55 99H415M55 49H415"/></g><g fill="#455965" font-size="22"><text x="33" y="154">4</text><text x="33" y="104">6</text><text x="33" y="54">8</text><text x="42" y="213">0</text><text x="139" y="213">30</text><text x="229" y="213">60</text><text x="312" y="213">90</text><text x="397" y="213">120</text><text x="135" y="251">Time after meal (min)</text><text x="64" y="22">Blood glucose (mmol/L)</text></g><path d="M56 149C91 147 116 118 151 68S192 40 211 57S292 147 418 144" fill="none" stroke="#11766d" stroke-width="5" stroke-linecap="round"/><path d="M55 149H418" stroke="#b6c2bf" stroke-dasharray="4 7" stroke-width="2"/></svg>';
 else if(name==="hb-oviduct")tag+='<svg viewBox="0 0 440 220" role="img" aria-label="Simplified front view of a uterus with two curved tubes leading towards two round ovaries. Each tube ends in finger-like projections close to its ovary but not joined to it. Arrow A identifies one of the curved tubes."><path d="M166 76C157 62 133 54 96 68Q88 72 84 84M271 77C290 55 323 55 345 66Q352 72 356 84" stroke="#b45c83" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M84 84l-12 4M84 84l-7 11M84 84l0 12M356 84l12 4M356 84l7 11M356 84l0 12" stroke="#b45c83" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="52" cy="112" r="18" fill="#eab4ce" stroke="#ad6082" stroke-width="3"/><circle cx="388" cy="112" r="18" fill="#eab4ce" stroke="#ad6082" stroke-width="3"/><path d="M174 67Q220 40 264 67Q270 113 247 146L234 185H207L192 145Q165 112 174 67Z" fill="#e9b4c2" stroke="#ad617d" stroke-width="4"/><path d="M192 78Q220 60 246 77Q251 114 228 147V177H213V147Q190 115 192 78Z" fill="#fbe6eb" stroke="#bd7c97" stroke-width="2"/><path d="M114 67L81 22" stroke="#314f64" stroke-width="3"/><text x="60" y="23" font-size="24" font-weight="800" fill="#314f64">A</text></svg>';
 else if(name==="hb-brain")tag+='<svg viewBox="0 0 440 220" role="img" aria-label="Side view schematic of a brain. The larger upper folded region, a smaller folded region at the back and a lower brain stem are shown; label A marks the small folded region."><path d="M73 116Q43 79 80 54Q104 22 150 31Q187 8 221 30Q258 12 302 40Q354 55 344 105Q335 130 315 133Q299 149 272 140Q238 165 184 150Q154 174 122 151Q83 153 73 116Z" fill="#e8d8f0" stroke="#8d69a8" stroke-width="4"/><path d="M114 48Q101 76 129 85M172 35Q183 59 161 80M229 33Q245 61 227 84M291 48Q303 70 278 93M91 109Q115 96 126 122M197 106Q222 92 240 121" fill="none" stroke="#a78cba" stroke-width="3"/><path d="M261 139Q255 185 282 190L298 202" stroke="#8d69a8" stroke-width="18" fill="none" stroke-linecap="round"/><ellipse cx="323" cy="150" rx="41" ry="29" fill="#c5b0e2" stroke="#8055a5" stroke-width="4"/><path d="M292 145L350 145M294 155L350 155" stroke="#9a7ac4" stroke-width="2"/><path d="M359 151L402 164" stroke="#314f64" stroke-width="3"/><text x="407" y="169" fill="#314f64" font-size="24" font-weight="800">A</text></svg>';
 else if(name==="hb-trial")tag+='<svg viewBox="0 0 440 285" role="img" aria-label="Flow chart: eligible participants are randomly allocated between two groups, one receiving a new treatment and the other a comparison. Outcomes are recorded."><rect x="115" y="12" width="210" height="55" rx="10" fill="#dceee9" stroke="#32887d" stroke-width="2"/><text x="220" y="34" text-anchor="middle" fill="#23554c" font-size="23" font-weight="700">Participants</text><text x="220" y="55" text-anchor="middle" fill="#23554c" font-size="18">enrolled with consent</text><path d="M220 67V72M220 96V110M220 110H115V130M220 110H325V130" fill="none" stroke="#526779" stroke-width="3"/><text x="220" y="91" text-anchor="middle" font-size="18" fill="#344e5e">Random allocation</text><rect x="20" y="130" width="190" height="62" rx="10" fill="#d9e9fd" stroke="#6292cc" stroke-width="2"/><rect x="230" y="130" width="190" height="62" rx="10" fill="#fbe6d7" stroke="#cb9767" stroke-width="2"/><text x="115" y="168" text-anchor="middle" fill="#2c557a" font-size="21" font-weight="700">New medicine</text><text x="325" y="155" text-anchor="middle" fill="#78553b" font-size="22" font-weight="700">Comparison</text><text x="325" y="179" text-anchor="middle" fill="#78553b" font-size="22" font-weight="700">group</text><path d="M115 192V220M325 192V220" stroke="#526779" stroke-width="3"/><rect x="25" y="220" width="180" height="55" rx="8" fill="#f5f7f6" stroke="#becdc6"/><rect x="235" y="220" width="180" height="55" rx="8" fill="#f5f7f6" stroke="#becdc6"/><g font-size="21" fill="#354a50"><text x="115" y="242" text-anchor="middle">Measure</text><text x="115" y="265" text-anchor="middle">outcomes</text><text x="325" y="242" text-anchor="middle">Measure</text><text x="325" y="265" text-anchor="middle">outcomes</text></g></svg>';

 if(reveal){
  var notes={
   cell:"A = cell-surface membrane. It regulates exchange across the whole-cell boundary.",
   heart:"A = interventricular septum. This tissue separates the right and left ventricles.",
   neuron:"Myelin improves conduction between nodes of Ranvier; damage may slow or interrupt signalling.",
   growth:"B = exponential phase. The living-cell population rises rapidly as cells repeatedly divide.",
   antibody:"A = antigen-binding region. Variable regions at the antibody tips recognise particular antigens.",
   antibiotic:"Disc B has the largest visible clear zone. This is a result under the stated agar-test conditions.",
   "hb-alleles":"A and a occur at corresponding gene loci: two versions of one gene.",
   "hb-blood":"B = white blood cell (leukocyte). Its nucleus distinguishes it from mature red blood cells.",
   "hb-glucose":"After the peak, insulin supports glucose uptake or storage, helping plasma glucose return towards baseline.",
   "hb-oviduct":"A = oviduct. It connects the region near the ovary to the uterus and is a usual site of fertilisation.",
   "hb-brain":"A = cerebellum. This smaller folded region helps coordinate movement.",
   "hb-trial":"Random allocation reduces selection bias, improving comparability of the treatment and comparison groups."
  };
  if(notes[name])tag+='<p class="k-diagram-answer"><strong>Look again:</strong> '+esc(notes[name])+'</p>';
 }
 return tag+'</div>';
}
function inputForm(q,answer){
 answer=answer||{};
 if(q.type==="best")return bestForm(q,answer);
 if(q.type==="single"||q.type==="diagram"||q.type==="multi")return formChoice(q,answer);
 if(q.type==="order")return orderForm(q,answer);
 if(q.type==="sort")return sortForm(q,answer);
 if(q.type==="match")return matchForm(q,answer);
 if(q.type==="number"){
  var qty=NarajosAssessment.quantityInfo(q.answerUnit,q.stem);
  return '<label class="k-field" for="k-number">Your calculation</label><div class="k-number-row">'+(qty.prefix?'<span aria-hidden="true">'+esc(qty.prefix)+'</span>':'')+'<input id="k-number" type="text" inputmode="decimal" autocomplete="off" placeholder="Enter the number" value="'+esc(answer.text||"")+'">'+(qty.unit?'<span>'+esc(qty.unit)+'</span>':'')+(qty.notation?'<span>'+esc(qty.notation)+'</span>':'')+'</div><p>'+esc(qty.hint)+'</p>';
 }
 if(q.type==="short")return '<label class="k-field">Your answer<input id="k-text" type="text" autocomplete="off" spellcheck="false" placeholder="Type your answer" value="'+esc(answer.text||"")+'"></label>';
 // "State" and "Outline" questions do not ask for an explanation.
 return '<label class="k-field">'+(q.tariff?"Your answer":"Explain in your own words")+'<textarea id="k-written" rows="'+(q.marks?12:5)+'" placeholder="'+(q.tariff?"Write your answer before you see the points":"Write an explanation before seeing the suggested points")+'">'+esc(answer.text||"")+'</textarea></label>';
}
function answerKey(q){
 if(q.type==="best")return '<strong>'+esc(q.options[q.correct])+'</strong><p><strong>Why:</strong> '+esc(q.reasons[q.reasonCorrect])+'</p>';
 if(q.type==="single"||q.type==="diagram")return '<strong>'+esc(q.options[q.correct])+'</strong>';
 if(q.type==="multi")return '<strong>'+q.correct.map(function(i){return esc(q.options[i]);}).join("; ")+'</strong>';
 if(q.type==="order")return '<ol>'+q.items.map(function(i){return '<li>'+esc(i)+'</li>';}).join("")+'</ol>';
 if(q.type==="sort")return '<ul>'+q.rows.map(function(row){return '<li>'+esc(row[0])+' → '+esc(q.groups[row[1]])+'</li>';}).join("")+'</ul>';
 if(q.gaps)return '<ul>'+q.pairs.map(function(p){var part=p[0].split("____");return '<li>'+esc(part[0])+'<strong>'+esc(p[1])+'</strong>'+esc(part[1])+'</li>';}).join("")+'</ul>';
 if(q.type==="match")return '<ul>'+q.pairs.map(function(p){return '<li>'+esc(p[0])+' → '+esc(p[1])+'</li>';}).join("")+'</ul>';
 if(q.type==="number")return '<strong>'+esc(q.model)+'</strong>'+(q.working?'<p class="k-working-title">Working: 1 mark for each line</p><ol class="k-working">'+q.working.map(function(line){return '<li>'+esc(line)+'</li>';}).join("")+'</ol>':'');
 if(q.type==="short")return '<strong>'+esc(q.model)+'</strong>';
 return '<div class="k-criteria">'+paragraphs(q.model)+'<strong>Key points to look for</strong><ul>'+q.markPoints.map(function(p){return '<li>'+esc(p)+'</li>';}).join("")+'</ul></div>';
}
function currentAnswer(){var q=current();return q&&(session.answers[q.id]||{});}
/* Hint is immediate. Help is available ten seconds after it opens. */
var HINT_DELAY=10000,hintTimer=null;
function stopHintTimer(){if(hintTimer!==null&&typeof clearTimeout==="function")clearTimeout(hintTimer);hintTimer=null;}
function supportState(){
 session.support ||= {};
 return session.support[session.index] ||= {};
}
function hintFor(q){
 if(typeof q.hintCue==="string"&&q.hintCue.trim()&&q.hintCue!=="Identify what is given and what is needed. Check the worked example for the same method.")return q.hintCue;
 if(Array.isArray(q.hints))return q.hints.find(function(h){return typeof h==="string"&&h.trim()&&!/rule out|eliminat|decide which explanation is scientifically accurate before looking at the reasons/i.test(h);})||null;
 return null;
}
/* Support steps, shown one at a time: the first hint, then up to two more graded hints, then (written answers only) sentence starters. */
var GENERIC_HINT=/rule out|eliminat|decide which explanation is scientifically accurate before looking at the reasons/i;
function hintSteps(q){
 var steps=[],first=hintFor(q),extra=(window.KeystoneHumanScaffolds||{})[q.id]||{};
 if(first)steps.push(first);
 (Array.isArray(q.hints)?q.hints:[]).concat(Array.isArray(extra.hints)?extra.hints:[]).forEach(function(h){if(typeof h==="string"&&h.trim()&&h!==first&&!GENERIC_HINT.test(h)&&steps.length<3)steps.push(h);});
 var frame=Array.isArray(q.frame)?q.frame:extra.frame;
 if(Array.isArray(frame)&&frame.length&&q.type==="written")steps.push({frame:frame});
 return steps;
}
function nextHintLabel(q,state){
 var steps=hintSteps(q),level=state.hintLevel||1;
 if(level>=steps.length)return "";
 return steps[level]&&steps[level].frame?"Sentence starters":"Another hint";
}
function hintBoxHTML(q,state){
 var steps=hintSteps(q),level=Math.min(state.hintLevel||1,Math.max(steps.length,1));
 if(!steps.length)return '<div class="k-hint-box" role="note" data-hint-content tabindex="-1"><strong>Hint</strong><p>A question-specific hint is not available yet. Review the relevant teaching if you need support.</p></div>';
 var shown=steps.slice(0,level),hints=shown.filter(function(x){return typeof x==="string";}),frame=shown.find(function(x){return x&&x.frame;});
 var h='<div class="k-hint-box" role="note" data-hint-content tabindex="-1"><strong>Hint</strong>';
 hints.forEach(function(t,i){h+='<p>'+(hints.length>1?'<span class="k-hint-step">'+(i+1)+'. </span>':'')+esc(t)+'</p>';});
 if(frame)h+='<p class="k-frame-title"><strong>Start your answer like this</strong></p><ul class="k-frame">'+frame.frame.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul>';
 return h+'</div>';
}
/* Show answer needs a Hint, the wait after it, and one checked attempt. */
function helpReady(state){return !!state.openedAt&&!!state.attempted&&Date.now()-state.openedAt>=HINT_DELAY;}
function updateHintButton(){
 if(!session||!visible)return;
 var b=main.querySelector('[data-k-action="help"],[data-k-action="help-reveal"]'),state=supportState();
 if(b){
  var ready=helpReady(state);
  var wasHidden=b.hidden;b.hidden=!ready;
  var status=main.querySelector("[data-help-status]");if(status&&ready&&wasHidden)status.textContent="Show answer is now available.";
 }
}
function startHintTimer(){
 stopHintTimer();updateHintButton();
 var state=supportState(),remaining=state.openedAt?Math.max(0,state.openedAt+HINT_DELAY-Date.now()):0;
 if(remaining&&typeof setTimeout==="function")hintTimer=setTimeout(function(){hintTimer=null;updateHintButton();},remaining+5);
}
function noteAnswerActivity(){} // Activity does not postpone support.
function showNextHint(){
 if(!session||session.phase!=="ask")return;
 readForm();var state=supportState();
 if(!state.openedAt){state.openedAt=Date.now();state.hintLevel=1;}
 else if(nextHintLabel(current(),state))state.hintLevel=(state.hintLevel||1)+1;
 // A missing-cue notice is not instructional support; it still starts the Help clock.
 if(hintFor(current()))session.hintsUsed[current().id]=1;
 save();drawQuestion();
 var hint=main.querySelector('[data-hint-content]');if(hint)hint.focus();
}
function showHelp(){
 if(!session||session.phase!=="ask")return;
 var state=supportState();if(!helpReady(state))return;
 readForm();state.help=true;session.hintsUsed[current().id]=1;save();drawQuestion();
 var help=main.querySelector('[data-help-content]');if(help)help.focus();
}
function questionPrompt(q){
 // A stem written with blank lines between paragraphs shows each paragraph on its own line:
 // the context first, then the task as the heading.
 if(String(q.stem).indexOf("\n\n")!==-1){
  var parts=String(q.stem).split(/\n{2,}/).map(function(t){return t.trim();}).filter(Boolean);
  var task=parts.pop();
  return '<div id="f170-prompt" class="k-reading-prompt">'+parts.map(function(t){return '<p class="reading-copy k-reading-context">'+esc(t)+'</p>';}).join("")+
   (q.caseNotes?'<ul class="k-case-notes" aria-label="Notes">'+q.caseNotes.map(function(t){return '<li>'+esc(t)+'</li>';}).join("")+'</ul>':'')+
   '<h1 data-word-help-text>'+esc(task)+'</h1>'+
   (q.writeAbout?'<div class="k-write-about"><p>In your answer, write about:</p><ul>'+q.writeAbout.map(function(t){return '<li>'+esc(t)+'</li>';}).join("")+'</ul></div>':'')+'</div>';
 }
 if(q.unit!=="f170")return '<h1 data-word-help-text>'+esc(q.stem)+'</h1>';
 // Keep the authored wording. Give standalone instructions their own line where
 // a question follows a complete context sentence. Decimal points are untouched.
 var stem=q.stem;
 var split=session.scope==="sam"?-1:stem.search(/(?<=[.!?])\s+(?=(?:Which|What|How|Why|Calculate|Explain|Find|Identify|Suggest|Predict|Describe|State|Give|Use)\b)/);
 var context=split<0?"":stem.slice(0,split);
 var task=split<0?stem:stem.slice(split).trimStart();
 return '<div id="f170-prompt" class="k-reading-prompt">'+
  (context?'<p class="reading-copy k-reading-context">'+esc(context)+'</p>':'')+
  '<h1 data-word-help-text>'+esc(task)+'</h1></div>';
}
// A long model answer is written in paragraphs. Show them as paragraphs.
function paragraphs(text){return String(text).split(/\n{2,}/).map(function(t){return '<p>'+esc(t)+'</p>';}).join("");}
/* Six- and nine-mark answers are marked by levels: the examiner judges the whole answer and does not add up points.
   This guide is in our own words. The student chooses a level; nothing is marked automatically and no score is kept.
   Each entry is [level, marks, what the answer is like, what to do next]. */
const answerLevels={
 6:[["3","5 to 6 marks","I explained several points in detail. I linked the information in the question to biology, with the correct terms.","Check that every term is exact. Then find any point without a ‘because’ or a ‘so’, and finish it."],
  ["2","3 to 4 marks","I made some correct points, but I only stated some of them, or I did not link them to this case.","Choose one point that you only stated. Add ‘because’ and the biology, then say what it means in this case."],
  ["1","1 to 2 marks","I made one or two simple points, or I mostly repeated the question.","Choose one fact from the question. Say what it shows, then explain why, using biology you have learned."]],
 9:[["3","7 to 9 marks","I explained points on both sides for this case. I finished with a clear recommendation and my reasons.","Check that your recommendation says which reason matters most, and why."],
  ["2","4 to 6 marks","I wrote about both sides, but I did not explain every point, or my recommendation had weak reasons.","Choose one point on each side and add ‘so’ to say what it would lead to. Then give your main reason."],
  ["1","1 to 3 marks","I listed a few points, mostly on one side or copied from the question, with little or no recommendation.","Add a point on the other side. Then finish with ‘I would recommend … because …’."]]
};
// When a question offers more points than marks, the student needs only as many points as there are marks (needPoints overrides this).
function enoughPoints(q,criteria){
 var met=q.markPoints.filter(function(_,i){return (criteria||{})[i]==="met";}).length;
 if((q.mustInclude||[]).some(function(i){return (criteria||{})[i]!=="met";}))return false;
 return met>=(q.needPoints||(q.tariff?Math.min(q.tariff,q.markPoints.length):q.markPoints.length));
}
function levelTip(q,value){
 var level=(answerLevels[q.marks]||[]).find(function(l){return l[0]===value;});
 return level?'<strong>'+(value==="3"?'To make it stronger:':'To reach the next level:')+'</strong> '+esc(level[3]):'';
}
function levelGuide(q,review,finished){
 var levels=answerLevels[q.marks];if(!levels)return '';
 return '<fieldset class="k-answer-levels"><legend>Which level is your answer?</legend>'+
  levels.map(function(l){return '<label><input type="radio" name="k-level" data-review-level value="'+l[0]+'"'+(review.level===l[0]?' checked':'')+(finished?' disabled':'')+'><span><strong>Level '+l[0]+'</strong> ('+l[1]+')<br>'+esc(l[2])+'</span></label>';}).join("")+
  '<p class="k-level-tip" data-level-tip role="status">'+levelTip(q,review.level)+'</p>'+
  '<p class="k-level-source">This is our own guide to how these questions are marked. It is not OCR’s mark scheme.</p></fieldset>';
}
function compareCase(q){
 var comparison=q.comparison;
 var responses=comparison.order.map(function(key,i){
  return '<div><h4>Response '+String.fromCharCode(65+i)+'</h4>'+paragraphs(key==="model"?q.model:comparison.partial)+'</div>';
 }).join("");
 var annotations=comparison.notes.map(function(note){
  return '<li><strong>'+esc(note[0])+'</strong><blockquote>'+esc(note[2])+'</blockquote><p>'+esc(note[1])+'</p></li>';
 }).join("");
 var command=q.marks===6?"Analyse how the case details relate and what those relationships mean.":
  "Discuss the benefits, limitations and implications for this case. Reach a justified view.";
 return '<section><h3>Compare two answers</h3><p>'+command+'</p><p>Which response better answers the case, and why?</p>'+
  '<details><summary>Read responses A and B</summary>'+responses+'<details><summary>Check your comparison</summary>'+
  '<p>'+esc(comparison.comparison)+'</p><ul class="k-case-annotations">'+annotations+'</ul><p>'+esc(q.explain)+'</p></details></details></section>';
}
function writtenReview(q,a){
 var review=a.review||{},finished=!!session.outcomes[session.index];
 var student='<section><h3>Your answer</h3><p class="k-review-draft">'+esc(a.text||"No draft was saved.")+'</p></section>';
 var model=q.comparison?compareCase(q):'';
 var foldedModel=q.comparison?'':'<details class="k-model-answer"><summary>Show the model answer</summary>'+paragraphs(q.model)+'<p>'+esc(q.explain)+'</p></details>';
 var notes=q.markNotes||[];
 var criteria=q.markPoints.map(function(point,i){
  var value=(review.criteria||{})[i],note=notes[i],noteHtml="";
  if(note&&((note.accept||[]).length||(note.notEnough||[]).length||(note.doNotCredit||[]).length)){
   noteHtml='<details class="k-mark-note"><summary>What counts for this point</summary>'+
    ((note.accept||[]).length?'<p><strong>Accept:</strong> '+note.accept.map(esc).join('; ')+'</p>':'')+
    ((note.notEnough||[]).length?'<p><strong>Not enough on its own:</strong> '+note.notEnough.map(esc).join('; ')+'</p>':'')+
    ((note.doNotCredit||[]).length?'<p class="k-do-not-credit"><strong>Do not credit:</strong> '+note.doNotCredit.map(esc).join('; ')+'</p>':'')+'</details>';
  }
  return '<div class="k-point"><label><span>'+esc(point)+'</span><select data-review-criterion="'+i+'"'+(finished?' disabled':'')+'><option value=""'+(!value?' selected':'')+'>Choose a rating</option><option value="met"'+(value==="met"?' selected':'')+'>Included</option><option value="partly"'+(value==="partly"?' selected':'')+'>Partly included</option><option value="work"'+(value==="work"?' selected':'')+'>Needs work</option></select></label>'+noteHtml+'</div>';
 }).join("");
 var gapIndex=-1;
 if(finished&&!enoughPoints(q,review.criteria))q.markPoints.some(function(_,i){if((review.criteria||{})[i]!=="met"){gapIndex=i;return true;}return false;});
 var evenBetter=gapIndex>=0?'<p class="k-even-better"><strong>Even better if</strong> your answer also made this point: '+esc(q.markPoints[gapIndex])+'</p>':'';
 var result=finished?'<div class="k-review-result"><p role="status">Self-reviewed'+(session.outcomes[session.index]==="review-needs-work"?' · further practice useful':'')+'</p>'+evenBetter+'</div>':'';
 var guide=finished?'':'<p class="k-review-guide">Rate each point. Words in your answer that match it are highlighted: check they mean the same. Open a note to see what counts, then add one missing point in the box below.'+(q.marks?' You do not need every point.':'')+'</p>';
 var shares=q.tariff&&q.tariffNote?'<p class="k-tariff-note"><strong>'+q.tariff+' mark'+(q.tariff===1?'':'s')+':</strong> '+esc(q.tariffNote)+'</p>':'';
 return '<div class="k-feedback pending"><h2 data-feedback-heading tabindex="-1">'+(finished?"Self-review complete":"Compare your reasoning")+'</h2>'+result+'<div class="k-review-grid">'+student+model+'</div>'+
  (q.levelsNote?'<p class="k-level-guidance">'+esc(q.levelsNote)+'</p>':'')+
  '<fieldset class="k-review-criteria"><legend>Key points to look for</legend>'+shares+guide+criteria+'</fieldset>'+levelGuide(q,review,finished)+foldedModel+
  '<label class="k-field" for="k-revised">Improve your answer</label><textarea id="k-revised" rows="5"'+(finished?' readonly':'')+'>'+esc(review.revised==null?a.text||"":review.revised)+'</textarea>'+
  '</div>';
}
function focusFeedback(){
 var heading=main.querySelector("[data-feedback-heading]");if(heading)heading.focus();
}
function canCorrect(q,a){
 return ["match","sort","order"].includes(q.type)&&session.outcomes&&session.outcomes[session.index]==="incorrect"&&session.lastResult===false&&!session.wasSkipped&&!a.correction;
}
function correctionRows(q,a){
 if(q.type==="sort")return q.rows.map(function(row,i){return +a.sort[i]===row[1];});
 if(q.type==="match")return q.pairs.map(function(_,i){return +a.match[i]===i;});
 return a.order.map(function(idx,pos){return idx===pos;});
}
function correctOrReveal(reveal){
 var q=current(),a=currentAnswer();
 if(!q||session.phase!=="feedback"||!canCorrect(q,a))return;
 delete session.outcomes[session.index]; // The initial incorrect submission remains in objective history.
 if(reveal){
  session.wasSkipped=true;record(q,"revealed");drawQuestion();focusFeedback();
 }else{
  a.correction=correctionRows(q,a);
  session.answers[q.id]=a;session.phase="ask";save();drawQuestion();
  var pending=main.querySelector("[data-correction-heading]");if(pending)pending.focus();
 }
}
function misconceptionFeedback(q,a){
 if(a.priorResponse)return "";
 var messages=[];
 if(q.optionFeedback&&a.selected)messages=a.selected.map(function(i){return q.optionFeedback[i];}).filter(Boolean);
 if(q.optionFeedback&&Number.isInteger(a.choice)&&q.optionFeedback[a.choice])messages.push(q.optionFeedback[a.choice]);
 if(q.numberFeedback&&a.text){
  var value=NarajosAssessment.parse(a.text,q.answerUnit,q.stem).value;
  var error=q.numberFeedback.find(function(entry){return Math.abs(value-entry[0])<=(entry[2]??1e-6);});
  if(error)messages.push(error[1]);
 }
 return messages.length?'<div class="k-misconception"><strong>About your answer</strong>'+
  messages.map(function(message){return '<p>'+esc(message)+'</p>';}).join("")+'</div>':"";
}
// Feedback shown before Help is explicitly reviewed: older feedback may
// explain the correct answer in full. Indices refer to the authored arrays.
function safeRetryFeedback(q,a){
 if(a.priorResponse)return "";
 var chosen=Array.isArray(a.selected)?a.selected:Number.isInteger(a.choice)?[a.choice]:[];
 var safeOptions=Array.isArray(q.safeOptionFeedback)?q.safeOptionFeedback:[];
 var options=Array.isArray(q.optionFeedback)?q.optionFeedback:[];
 var messages=chosen.filter(function(i){return safeOptions.includes(i)&&typeof options[i]==="string"&&options[i].trim();})
  .map(function(i){return q.optionFeedback[i];});
 if(a.text&&Array.isArray(q.numberFeedback)&&Array.isArray(q.safeNumberFeedback)){
  var value=NarajosAssessment.parse(a.text,q.answerUnit,q.stem).value;
  var entry=q.numberFeedback.find(function(item,i){return q.safeNumberFeedback.includes(i)&&Math.abs(value-item[0])<=(item[2]??1e-6);});
  if(entry&&entry[1])messages.push(entry[1]);
 }
 return messages.length?'<div class="k-misconception"><strong>About your answer</strong>'+messages.map(function(message){return '<p>'+esc(message)+'</p>';}).join('')+'</div>':'';
}
function correctionCue(q,rows){
 if(q.correctionHint)return q.correctionHint;
 if(q.type==="order")return "Recheck sequence positions "+rows.flatMap(function(ok,i){return ok?[]:[i+1];}).join(", ")+
  ". Think about which events depend on earlier ones.";
 if(q.gaps)return "Read the marked sentence again. Which word fits its meaning?";
 if(q.type==="match")return "Use the term in each marked row to reconsider the relationship.";
 return "Use the category definition to check each marked row.";
}
function drawQuestion(animateFeedback=false){
 if(!session||!isActive())return;
 initialiseOutcomes(session);
 stopHintTimer();
 adaptQuickMixMiddle();
 adaptQuickMixEnd();
 visible=true;var q=current(),a=currentAnswer();
 // An earlier selection may refer to different option wording. Keep its recorded outcome.
 if(q.assessmentRevision&&a.assessmentRevision!==q.assessmentRevision){
  a={assessmentRevision:q.assessmentRevision,priorResponse:session.phase==="feedback"};
  session.answers[q.id]=a;
  save();
 }

 var tissueSection=/^revise\/f170\/(1\.2\.[123]|2\.1\.[1234]|2\.2\.[123]|3\.1\.[12]|3\.2\.[12]|3\.3\.[123])(?:\?|$)/.exec(session.route||"");
 var tissue=tissueSection&&ladders?.tissueRoutes?.[tissueSection[1]];
 var learning=scopedLearning(session.scope);
 var sub=learning?title(q.unit)+" · "+(studyArea(q.unit,learning[1])?.title||areaName(q.unit,Number(learning[1].slice(1)))):tissue?tissue.title:session.scope==="methods"?"Choose and apply a method":session.skillId?skills.get(session.skillId).name:title(q.unit),num=session.index+1,max=session.skillId?10:session.queue.length;
 var prog=(100*(session.index/max)).toFixed(1),showing=session.phase==="feedback";
 var used=session.hintsUsed&&session.hintsUsed[q.id]||0,state=supportState(),hint=hintFor(q);
 var lessonSource=/^catchup\/(f17[0-7])\/([a-z0-9.]+)(?:\/\d+)?$/.exec(session.returnTo||"");
 var lessonContext=lessonSource&&lessonSource[1]===q.unit&&canReviseLesson(q.unit,lessonSource[2],session.scope);
 var lessonChallenge=lessonSource&&challengeLessonId(session.scope)===lessonSource[2];
 var routes=learning?routeNav(q.unit,learning[2],learning[1],{
  [learning[2]]:{route:session.route}
 }):lessonChallenge?window.KeystoneHumanCatchup?.lessonRoutes(session.returnTo,null,"challenge"):
   tissue||lessonContext?window.KeystoneHumanCatchup?.lessonRoutes(session.returnTo,session.route,"revise",tissue?.title):"";
 var exit=learning?learningLocation(q.unit,"learn",learning[1]):lessonChallenge?session.returnTo+"?route=challenge":session.skillId?"skills/"+q.unit:"challenge/"+q.unit;
 var h='<div class="k-wrap k-question-view"><p data-save-notice role="alert"'+(saveFailed?'':' hidden')+'>Your work could not be saved on this device. Your response may be lost if you leave this activity.</p><p class="crumb"><a href="#'+exit+'">← Leave this set</a></p>'+routes+(tissue?'':skillReturnLink(session.returnTo))+'<div class="k-question-meta"><span>'+esc(sub)+'</span><span>'+num+' of '+max+'</span></div><div class="progress-track" role="progressbar" aria-label="Questions completed" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+session.index+'"><div style="width:'+prog+'%"></div></div>';
 if(session.point){var point=ladders.get(session.point);h+='<p class="k-sequence-note"><strong>'+esc(point.statement)+'</strong><br>'+esc(q.stage==="foundation"?"1 · Activate prior knowledge":q.stage==="diagnostic"?"2 · Check a misconception":q.stage==="challenge"?(tissue?"4 · Apply the idea":"4 · Transfer and challenge"):"3 · Use the idea")+'</p>';}
 h+='<div class="k-question-paper" data-word-help-scope><div class="k-question-tags"><span class="k-type">'+icon(iconFor(q))+esc(labelType(q))+'</span><span class="k-level '+esc(q.level)+'">'+esc(q.level==="warmup"?"Warm-up":q.level==="core"?"Core knowledge":q.level==="apply"||tissue?"Application":"Challenge")+'</span>'+(q.marks?'<span class="k-level stretch">'+q.marks+'-mark response</span>':'')+(q.tariff?'<span class="k-level">'+q.tariff+' mark'+(q.tariff===1?'':'s')+'</span>':'')+'</div>'+questionPrompt(q);
 if(q.type==="number"||q.calculator)h+='<div class="k-calculator-note">'+icon("calc")+'<span>Calculator may help</span></div>';
 // A written review keeps the figure in view, so the student can check an answer against it.
 if(q.figure&&(!showing||q.type==="written"&&!session.wasSkipped))h+=figure(q.figure);
 if(q.graph&&skills)h+=skills.graphHTML(q.graph);
 if(q.evidenceTable)h+=evidenceTable(q.evidenceTable,showing&&(session.lastResult!==false||session.wasSkipped));
 if(isQuickCheck(q))h+='<p class="k-quick-label"><strong>Quick check:</strong> Apply the same idea independently.</p>';
 if(!showing){if(a.correction)h+='<h2 class="k-correction-title" data-correction-heading tabindex="-1">Review and try again</h2>';
  h+=inputForm(q,a);
  // The hint opens under the help row, beside the button that was pressed, as in every course (owner decision, 24 December 2026).
  var hintUnderRow=state.openedAt?hintBoxHTML(q,state):"";
  if(state.help)h+='<div class="k-hint-box" role="note" data-help-content tabindex="-1"><strong>Answer and explanation</strong><div>'+answerKey(q)+'</div><p>'+esc(q.explain)+'</p></div>';
 }
 else if(q.type==="written"&&!session.wasSkipped)h+=writtenReview(q,a);
 else if(canCorrect(q,a)){
  var rows=correctionRows(q,a),reviewCount=rows.filter(function(ok){return !ok;}).length;
  h+='<div class="k-feedback incorrect"><h2 class="k-feedback-head" data-feedback-heading tabindex="-1">Review and improve</h2><p>'+reviewCount+' '+(q.type==="order"?(reviewCount===1?"position needs":"positions need"):(q.gaps?"sentence":"row")+(reviewCount===1?" needs":"s need"))+' another look. Your choices are saved.</p><p>'+esc(correctionCue(q,rows))+'</p>'+(hint?'<p>'+esc(hint)+'</p>':'')+'</div>';
 }
 else if(session.lastResult===false&&!session.wasSkipped){
  h+='<div class="k-feedback incorrect"><h2 class="k-feedback-head" data-feedback-heading tabindex="-1">'+(q.type==="short"?'Answer not recognised':'Not quite.')+'</h2>'+
   (q.type==="short"?'<p>Your wording did not match the accepted terms. Try another term or use support to compare your answer.</p>':'<p>Review your response and try again.</p>')+
   (safeRetryFeedback(q,a)||(hint?'<p>'+esc(hint)+'</p>':'<p>Review the relevant teaching and reconsider the question.</p>'))+'</div>';
 }
 else{
  var correct=session.lastResult===true,subjective=!session.wasSkipped&&(session.lastResult===null||q.type==="written");
  var unknown=!!session.wasSkipped;
  var neutral=unknown||subjective;
  var header=unknown?icon("book")+"Explanation":subjective?icon("book")+"Check your explanation":icon("alert")+"Not quite.";
  if(correct){
   const outcome=session.outcomes[session.index];
   const earlierIndex=session.queue.slice(0,session.index).lastIndexOf(q.id);
   // Requeued questions may follow a reveal or self-review. Match only a verified earlier error in the same question version.
   const earlierError=!q.assessmentRevision&&session.outcomes[earlierIndex]==="incorrect";
   const corrected=outcome==="corrected"&&!a.priorResponse&&(Boolean(a.correction)||earlierError);
   const kind="correct";
   const label=undefined;
   const fresh=animateFeedback&&!a.priorResponse;
   header=window.KeystoneFeedback.markup(kind,{key:session.index,animate:fresh,label});
  }
  h+='<div class="k-feedback '+(neutral?"pending":correct?"correct":"incorrect")+'"><h2 class="k-feedback-head" data-feedback-heading tabindex="-1">'+header+'</h2>';
  if(q.figure)h+=figure(q.figure,true);
  h+='<div'+(q.unit==="f170"?' class="reading-copy"':'')+'>'+
   '<p class="k-model-title">Expected answer</p><div class="k-model">'+answerKey(q)+'</div><p>'+
   (unknown?'':'<strong>'+(correct?'Why it works':'Quick reteach')+':</strong> ')+esc(q.explain)+'</p></div>';
  if(a.priorResponse)h+='<p>Your saved result is from an earlier version of this question.</p>';
  if(!correct&&!unknown&&a.selected&&q.options)h+='<p><strong>Your selection</strong> '+a.selected.map(function(i){return esc(q.options[i]);}).join('; ')+'</p>';
  if(q.type==='best'&&!correct&&!unknown){var partial=session.answers[q.id]||{};if(partial.choice===q.correct&&partial.reason!==q.reasonCorrect)h+='<p class="k-diagnostic-note">'+(q.classification?'You chose the correct category. Use the job the treatment does to justify it.':'You chose the correct explanation; now focus on why it is correct.')+'</p>';}
  if(q.levelsNote)h+='<p class="k-level-guidance">'+esc(q.levelsNote)+'</p>';
  if(!correct&&!unknown){
   var diagnosis=misconceptionFeedback(q,a);
   if(diagnosis)h+=diagnosis;
   else if(q.misconception)h+='<div class="k-misconception"><strong>Watch out</strong><p>'+esc(q.misconception)+'</p></div>';
  }
  h+='</div>';
 }
 var catchup=window.KeystoneHumanCatchup?.reteachFor(q,a);
 // The grouped Learn link remains available after success. Avoid a second
 // teaching prompt there, while retaining targeted Reteach during support and retry.
 var reteachButton=catchup&&!((tissue||learning)&&showing&&session.lastResult===true)?'<a class="button secondary k-reteach-button" href="#'+esc(catchup.href)+'" data-reteach-to="'+esc(catchup.route)+'">Reteach</a>':'';
 const followUp=showing&&session.outcomes[session.index]&&transplantActivities?.get(q.followUpActivity);
 if(followUp)h+='<p class="k-catchup-after"><a href="#challenge/f170/'+followUp.id+'">'+esc(followUp.title)+'</a></p>';
 if(!showing)h+='<span class="sr-only" role="status" data-help-status></span><div class="k-foot-actions">'+(state.help?'<button class="button primary k-cta" type="button" data-k-action="continue-help">Continue →</button>':'')+'<button class="button '+(state.help?'secondary':'primary k-cta')+'" type="button" data-k-action="'+(q.type==="written"?"reveal":"check")+'">'+(q.type==="written"?"Review answer":"Check")+'</button>'+(!state.openedAt?'<button class="button secondary k-hint-button" type="button" data-k-action="hint">Hint</button>':(nextHintLabel(q,state)&&!state.help?'<button class="button secondary k-hint-button" type="button" data-k-action="hint">'+nextHintLabel(q,state)+'</button>':''))+reteachButton+(state.openedAt&&!state.help?'<button class="button secondary" type="button" data-k-action="help"'+(helpReady(state)?'':' hidden')+'>Show answer</button>':'')+'</div>'+hintUnderRow;
 else if(canCorrect(q,a))h+='<div class="k-foot-actions"><button class="button primary" data-k-action="correct" type="button">Try again</button>'+reteachButton+'</div>';
 else if(session.lastResult===false&&!session.wasSkipped)h+='<span class="sr-only" role="status" data-help-status></span><div class="k-foot-actions"><button class="button primary" data-k-action="retry" type="button">Try again</button>'+(!state.openedAt?'<button class="button secondary k-hint-button" type="button" data-k-action="hint-retry">Hint</button>':'')+reteachButton+(state.openedAt?'<button class="button secondary" type="button" data-k-action="help-reveal"'+(helpReady(state)?'':' hidden')+'>Show answer</button>':'')+'</div>';
 else if(!session.wasSkipped&&q.type==="written"&&!session.outcomes[session.index])h+='<div class="k-foot-actions"><button class="button primary" data-k-action="finish-review" type="button">Finish review</button>'+reteachButton+'</div>';
 else if(!session.wasSkipped&&q.type==="short"&&session.lastResult===null)h+='<div class="k-foot-actions"><button class="button primary" data-k-action="self-good" type="button">I included the key ideas</button><button class="button secondary" data-k-action="self-weak" type="button">I need more practice</button>'+reteachButton+'</div>';
 else h+='<div class="k-foot-actions"><button class="button primary k-cta" data-k-action="next" type="button">'+(tissue&&(session.lastResult===true||((tissueSection[1].startsWith("2.")||tissueSection[1].startsWith("3."))&&q.type==="written"&&["reviewed","review-needs-work"].includes(session.outcomes[session.index])))?(session.index+1<session.queue.length?'Continue':'Finish'):(session.lastPlannedCheck?'Try a quick check':'Next question'))+' →</button>'+reteachButton+'</div>';
 h+='</div><p class="k-question-footer">Topic '+q.area+' · '+esc(areaName(q.unit,q.area))+(q.knowledgeOnly?' · Knowledge practice only':q.samAligned?' · Skills reflected in OCR sample material':' · Specification coverage')+' · Original question</p></div>';
 show(h);
 // Only individually reviewed incidental definitions are available on Hint.
 // Assessed terms remain restricted, including in the glossary search.
 var paper=main.querySelector('.k-question-paper');
 if(paper&&window.SiteVocabulary)window.SiteVocabulary.setAssessment(paper,{incidental:state.openedAt&&q.wordHelp&&Array.isArray(q.wordHelp.incidental)?q.wordHelp.incidental:[]});
 if(state.openedAt&&!state.help&&(!showing||(session.lastResult===false&&!session.wasSkipped)))startHintTimer();
}
function norm(s){return String(s||"").normalize("NFKC").trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?]+$/,"").replace(/\s+/g," ");}
function validateAnswer(q,a){
 if(q.type==="best"){if(!Number.isInteger(a.choice)||!Number.isInteger(a.reason))return {ready:false,msg:q.classification?"Choose a treatment category and the reason for it.":"Choose an explanation and the reason for it."};return {ready:true,correct:a.choice===q.correct&&a.reason===q.reasonCorrect};}
 if(q.type==="single"||q.type==="diagram"||q.type==="multi"){
  if(!a.selected||!a.selected.length)return {ready:false};
  if(q.type==="multi"&&a.selected.length!==q.correct.length)return {ready:false,msg:"Select exactly "+q.correct.length+" answers."};
  return {ready:true,correct:q.type==="multi"?(a.selected.slice().sort().join(",")===q.correct.slice().sort().join(",")):a.selected[0]===q.correct};
 }
 if(q.type==="order")return {ready:usableOrder(q,a.order),correct:usableOrder(q,a.order)&&a.order.every(function(v,i){return v===i;})};
 if(q.type==="sort"){if(!a.sort||a.sort.length!==q.rows.length||a.sort.some(function(v){return v===""||v==null;}))return {ready:false,msg:"Choose a group for each statement."};return {ready:true,correct:a.sort.every(function(v,i){return +v===q.rows[i][1];})};}
 if(q.type==="match"){if(!a.match||a.match.length!==q.pairs.length||a.match.some(function(v){return v===""||v==null;}))return {ready:false,msg:q.gaps?"Choose a word for each gap.":"Choose a match for each row."};return {ready:true,correct:a.match.every(function(v,i){return +v===i;})};}
 if(q.type==="number"){
  var answer=NarajosAssessment.parse(a.text,q.answerUnit,q.stem);
  if(!Number.isFinite(answer.value))return {ready:false,msg:answer.message,incompatibleUnit:answer.incompatibleUnit};
  return {ready:true,correct:NarajosAssessment.matches(answer.value,q.correct,q.tolerance??1e-9,q.stem,q.answerUnit)};
 }
 if(q.type==="short"){if(!String(a.text||"").trim())return {ready:false,msg:"Enter an answer first."};return {ready:true,correct:q.accepted.some(function(x){return norm(x)===norm(a.text);})};}
 return {ready:!!String(a.text||"").trim(),correct:null,msg:"Write an explanation first."};
}
function planQuickCheck(q){
 if(session&&(session.skillId||session.point||session.scope==="methods"))return null; // Keep authored point sequences in their intended order.
 if(session&&["focus-system-hierarchy","focus-ventilation","focus-glucose-tolerance"].includes(session.scope))return null; // Focused practice stays on its stated objective.
 if(session&&session.unit==="f170"&&["endo-ms-myelin","cell-testis-photo-evidence"].includes(session.scope))return null; // Keep focused direct questions on the same objective.
 if(session&&byId[session.scope]?.family==="phys-ventilation")return null; // Direct ventilation questions retain the same objective too.
 if(session&&session.unit==="f170"&&byId[session.scope]&&
    (/^1\.1\./.test(byId[session.scope].section||"")||/^1\.1\./.test(byId[session.scope].catchup||"")||session.scope==="f170-microvilli-transfer"||(session.topicContext&&/^catchup\/f170\/1\.1\./.test(session.returnTo||""))))return null; // Keep linked single questions on their objective, regardless of entry route.
 if(!session||isQuickCheck(q)||(session.quickChecksPlanned||0)>=2)return null;
 var seen=session.first||{};
 var rank={warmup:0,core:1,apply:2,stretch:3};
 var candidates=all.filter(function(x){
  if(q.point&&x.point!==q.point&&ladders.get(q.point).core.indexOf(x.id)<0)return false;
  var sameIdea=q.independentFollowups?q.independentFollowups.includes(x.id):x.section===q.section;
  return x.id!==q.id&&x.unit===q.unit&&sameIdea&&
   (rank[x.level]||0)<=(rank[q.level]||0)&&
   !(x.id in seen)&&!(session.quickCheckIds||{})[x.id]&&
   ["single","diagram","match","best"].indexOf(x.type)>=0;
 });
 // If this idea has no appropriate independent follow-up, retry it later
 // rather than springing an unrelated or more difficult question.

 if(!candidates.length)return null;
 // Prefer the same specification subtopic and a manageable core question.
 candidates.sort(function(a,b){
  function rank(x){return (x.section===q.section?0:20)+(x.level==="warmup"?0:x.level==="core"?1:x.level==="apply"?3:6);}
  return ((a.family&&a.family===q.family)?-10:0)+rank(a)-((b.family&&b.family===q.family)?-10:0)-rank(b);
 });
 var choice=candidates[0],at=session.queue.indexOf(choice.id);rememberVersions([choice.id]);
 if(at>=0&&at<=session.index)return null;
 if(at>session.index)session.queue.splice(at,1);
 session.queue.splice(session.index+1,0,choice.id);
 session.quickCheckIds[choice.id]=true;
 session.quickCheckLinks[choice.id]=q.id;
 session.quickChecksPlanned=(session.quickChecksPlanned||0)+1;
 session.lastPlannedCheck=choice.id;
 return choice.id;
}
function record(q,outcome){
 initialiseOutcomes(session);
 if(session.outcomes[session.index])return;
 var helped=!!session.hintsUsed[q.id]||!!supportState().reteach,quick=isQuickCheck(q);
 var previous=Object.prototype.hasOwnProperty.call(session.first,q.id);
 if(outcome==="correct")outcome=previous || currentAnswer().unitCorrection?"corrected":helped?"supported":"independent";
 var independent=outcome==="independent",got=independent||outcome==="supported"||outcome==="corrected";
 var objective=got||outcome==="incorrect";
 session.outcomes[session.index]=outcome;
 var progressId=session.skillId?"skill:"+session.skillId:q.id,p=progressEntry(progressId);
 p.seen++;
 if(objective){
  p.checked++;p.lastCorrect=got;
  if(got)p.good++;else p.wrong++;
 }
 var key={independent:"independent",supported:"guided",corrected:"corrected",reviewed:"selfReviewed","review-needs-work":"selfReviewed",revealed:"revealed"}[outcome];
 if(key)p[key]=(p[key]||0)+1;
 p.needsPractice=outcome==="review-needs-work"||outcome==="revealed"||outcome==="incorrect"||outcome==="supported";
 p.last=Date.now();progress[progressId]=p;saveProgress();
 if(!previous){
  session.first[q.id]=independent;
  if(objective)session.objectiveFirst[q.id]=outcome;
  if(independent)session.correctFirst++;
  if(outcome==="supported")session.guidedFirst++;
 }
 if(outcome==="reviewed"||outcome==="review-needs-work")session.selfReviewed=(session.selfReviewed||0)+1;
 if(quick){session.quickChecksSeen++;if(independent)session.quickChecksPassed++;}
 session.lastPlannedCheck=null;
 if(session.skillId){
  if(independent){session.skillStreak++;if(session.skillStreak>=2){session.skillLevel=Math.min(4,session.skillLevel+1);session.skillStreak=0;}}
  else if(outcome==="incorrect"||outcome==="revealed"||outcome==="supported"||outcome==="corrected"){
   session.skillStreak=0;if(!got)session.skillLevel=Math.max(1,session.skillLevel-1);
  }
  save();return;
 }
 var needsHelp=p.needsPractice&&outcome!=="review-needs-work"&&!(outcome==="incorrect"&&canCorrect(q,currentAnswer()));
 var checkId=needsHelp?planQuickCheck(q):null;
 if(needsHelp&&(!got||!checkId)&&(session.retries[q.id]||0)<1){session.queue.push(q.id);session.retries[q.id]=(session.retries[q.id]||0)+1;}
 save();
}
function readForm(){
 var q=current();if(!q)return;
 var a=session.answers[q.id]||{};var input=null;
 if(q.type==="best"){var chosen=main.querySelector('input[name="kbest"]:checked'),reason=main.querySelector('input[name="kreason"]:checked');a.choice=chosen?Number(chosen.value):undefined;a.reason=reason?Number(reason.value):undefined;}
 else if(q.type==="single"||q.type==="diagram"||q.type==="multi")a.selected=Array.from(main.querySelectorAll('input[name="kchoice"]:checked')).map(function(x){return Number(x.value);});
 else if(q.type==="match")a.match=Array.from(main.querySelectorAll("[data-match]")).map(function(x){return x.value;});
 else if(q.type==="sort")a.sort=q.rows.map(function(_,i){var el=main.querySelector('input[name="ksort-'+i+'"]:checked');return el?el.value:"";});
 else if(q.type==="number"||q.type==="short"||q.type==="written"){input=main.querySelector("#k-number, #k-text, #k-written");a.text=input?input.value:"";}
 session.answers[q.id]=a;save();return a;
}
function check(skip){
 var q=current();if(!q||session.phase==="feedback")return;
 var a=readForm()||{},v=validateAnswer(q,a);
 if(!skip&&!v.ready){if(v.incompatibleUnit){a.unitCorrection ||= a.text;save();}var msg=main.querySelector(".k-error");if(!msg){msg=document.createElement("p");msg.className="k-error";msg.setAttribute("role","alert");main.querySelector(".k-foot-actions").prepend(msg);}msg.textContent=v.msg||"Choose an answer before checking.";return;}
 session.lastResult=skip?false:v.correct;
 if(!skip&&v.correct===false)supportState().attempted=true;
 session.wasSkipped=!!skip;
 session.phase="feedback";
 if(skip)record(q,"revealed");
 else if(session.lastResult!==null)record(q,session.lastResult?"correct":"incorrect");
 save();drawQuestion(session.lastResult===true);focusFeedback();
}
function gradeSelf(got){
 var q=current();if(!q||q.type!=="short"||session.phase!=="feedback"||session.wasSkipped||session.lastResult!==null)return;
 record(q,got?"reviewed":"review-needs-work");next();
}
function finishWrittenReview(){
 var q=current(),a=currentAnswer();
 if(!q||q.type!=="written"||session.phase!=="feedback"||session.wasSkipped||session.outcomes[session.index])return;
 var criteria=a.review&&a.review.criteria||{};
 var needsWork=!enoughPoints(q,criteria);
 record(q,needsWork?"review-needs-work":"reviewed");
 drawQuestion();focusFeedback();
}
function saveReviewField(target){
 var q=current();if(!q||q.type!=="written"||session.phase!=="feedback"||session.wasSkipped||session.outcomes[session.index])return;
 var a=currentAnswer();a.review=a.review||{criteria:{}};
 if(target.matches("#k-revised"))a.review.revised=target.value;
 else if(target.matches("[data-review-level]")){
  a.review.level=target.value;
  var tip=main.querySelector("[data-level-tip]");if(tip)tip.innerHTML=levelTip(q,target.value);
 }
 else a.review.criteria[target.dataset.reviewCriterion]=target.value;
 session.answers[q.id]=a;save();
}
function next(){
 if(!session||session.phase!=="feedback"||session.lastResult===null&&!session.outcomes[session.index])return;
 var previous=current();if(previous&&session.answers)delete session.answers[previous.id]; // Do not retain free-text answers beyond feedback.
 session.index++;session.phase="ask";session.lastResult=undefined;session.wasSkipped=false;session.lastPlannedCheck=null;save();
 if(session.skillId&&session.index<10&&session.index>=session.queue.length){addSkillQuestion();save();}
 if(session.index>=session.queue.length)finish();else drawQuestion();
}
function outcomeSummary(old){
 if(!old.outcomes || !old.objectiveFirst)return '<p class="lead">You completed this earlier set. The saved result does not identify the support used on each answer.</p>';
 var outcomes=Object.values(old.outcomes||{}),total=Object.keys(old.objectiveFirst||{}).length;
 var count=function(type){return outcomes.filter(function(result){return result===type;}).length;};
 var review=total?old.correctFirst+' of '+total+' objectively checked questions answered independently on the first submission.':'No objective first submissions were recorded in this set.';
 var stats=[[(old.selfReviewed||0),"self-reviewed"],[count("revealed"),"explanations revealed"],[(old.quickChecksPassed||0)+"/"+(old.quickChecksSeen||0),"quick checks without help"]];
 if(old.earlierPractice)stats.push([Object.keys(old.earlierPractice.first).length,"earlier responses with unclassified support"]);
 if(old.needsReview)stats.push([old.needsReview,"to revisit from this set"]);
 return '<p class="lead">'+review+'</p><dl class="k-mini-stats k-outcome-stats">'+stats.map(function(stat){return '<div><dt>'+stat[1]+'</dt><dd>'+stat[0]+'</dd></div>';}).join("")+'</dl>';
}
function completedReviewedStretch(result){
 return result.route==="challenge/f171/"+reviewedStretchCase&&["reviewed","review-needs-work"].includes(result.outcomes?.[0]);
}
function finish(){
 stopHintTimer();if(!session)return;
 var old=session;clearSession(old);session=null;visible=false;
 old.needsReview=old.skillId?0:Object.keys(old.first).filter(function(id){return needsPractice(progress[id]);}).length;
 var result={};
 ["correctFirst","objectiveFirst","outcomes","earlierPractice","guidedFirst","selfReviewed","quickChecksPassed","quickChecksSeen","unit","skillId","point","returnTo","route","maxSkillLevel","needsReview"].forEach(function(key){result[key]=old[key];});
 try{localStorage.setItem(CK,JSON.stringify(result));}catch(_){}
 if(window.KeystoneHumanApp)window.KeystoneHumanApp.replaceRoute("challenge/review");
 showCompletion(result,new Set(old.queue).size>=4||completedReviewedStretch(result));
}
function showCompletion(old,animate=false){
 var summary=outcomeSummary(old);
 const label=completedReviewedStretch(old)?"Stretch activity complete":old.skillId?"Skills set complete":old.point?"Sequence complete":"Practice complete";
 const heading='<h1>'+window.KeystoneFeedback.markup("complete",{label,animate})+'</h1>';
 if(old.skillId){
  var sk=skills.get(old.skillId);
  show('<div class="k-wrap k-done">'+heading+summary+'<p>Highest practice step: '+old.maxSkillLevel+' of 4.</p><div class="actions"><button class="button primary" type="button" data-start-skill="'+sk.id+'">Practise this skill again</button><a class="button secondary" href="#skills/'+sk.unit+'">Choose another skill</a><a class="button secondary" href="#challenge/'+sk.unit+'">Apply to topic questions</a>'+skillReturnLink(old.returnTo)+'</div></div>');return;
 }
 if(old.point){var p=ladders.get(old.point);show('<div class="k-wrap k-done">'+heading+'<p>'+esc(p.statement)+'</p>'+summary+'<div class="actions"><a class="button primary" href="#challenge/'+old.unit+'/build">Choose another idea</a><button class="button secondary" type="button" data-repeat-point="'+p.id+'"'+(old.returnTo?' data-return-to="'+esc(old.returnTo)+'"':'')+((old.route||'').startsWith('revise/f170/')?' data-revise-route="'+esc(old.route)+'"':'')+'>Repeat this idea</button><a class="button secondary" href="#'+esc(old.returnTo||('catchup/'+old.unit+'/'+p.section))+'">Revisit the explanation</a></div></div>');return;}
 const learning=scopedLearning(old.route?.split("/")[2]);
 const overview=learning?learningLocation(old.unit,"learn",learning[1]):"challenge/"+old.unit;
 var h='<div class="k-wrap k-done"><p class="crumb"><a href="#'+overview+'">← '+(learning?"Topic overview":"Unit overview")+'</a></p>'+heading+summary+'<div class="actions">'+
 (old.needsReview&&!learning?'<a class="button primary" href="#challenge/'+old.unit+'/weak">Practise questions to revisit</a>':'')+
 '<a class="button '+(old.needsReview&&!learning?'secondary':'primary')+'" href="#'+overview+'">Choose another set</a>'+skillReturnLink(old.returnTo)+'</div></div>';show(h);
}
function route(r,renderer){
 ensureGlucoseQuestions();
 render=renderer;lastRoute=r;
 const learningOverview=/^unit\/(f17[0-7])(?:\/(a[1-5]))?(?:\?route=(learn|revise|challenge))?$/.exec(r);
 if(learningOverview){
  visible=false;
  return intro(learningOverview[1],learningOverview[3]||"learn",learningOverview[2]);
 }
 const matchActivity=/^challenge\/f170\/([a-z-]+)(?:\?from=(.+))?$/.exec(r);
 const activity=matchActivity&&transplantActivities?.get(matchActivity[1]);
 if(activity){
  visible=false;
  show(transplantActivities.render(activity,matchActivity[2]));
  return transplantActivities.mount(main,activity);
 }
 if(r==="skills"||r.startsWith("skills/"))return skillRoute(r);
 if(r==="challenge")return landing();
 if(r==="knowledge")return knowledgeLanding();
 if(r==="challenge/review"){
  var completed=null;try{completed=JSON.parse(localStorage.getItem(CK)||"null");}catch(_){}
  if(completed){visible=false;lastRoute=completed.route;return showCompletion(completed);}
  return landing();
 }
 var revise=/^revise\/f170\/(1\.2\.[123]|2\.1\.[1234]|2\.2\.[123]|3\.1\.[12]|3\.2\.[12]|3\.3\.[123])(?:\?from=(catchup\/f170\/(?:1\.2\.[123]|2\.1\.[1234]|2\.2\.[123]|3\.1\.[12]|3\.2\.[12]|3\.3\.[123])(?:\/\d+)?))?$/.exec(r);
 if(revise&&revise[2]&&revise[2].split("/")[2]!==revise[1])return intro("f170");
 var entry=revise&&ladders?.tissueRoutes?.[revise[1]];
 var m=entry?[r,"f170",entry.scope,revise[2]||("catchup/f170/"+revise[1])]:/^challenge\/(f17[0-7])(?:\/([A-Za-z0-9.-]+))?(?:\?from=(catchup\/f17[0-7]\/[a-z0-9.]+(?:\/\d+)?))?$/.exec(r);
 if(!m)return landing();
 var unit=m[1],scope=m[2]||null,origin=m[3];
 if(!scope){visible=false;return intro(unit);}
 const challengeLesson=challengeLessonId(scope);
 if(challengeLesson&&!origin){
  visible=false;
  return window.KeystoneHumanCatchup?.route("catchup/"+unit+"/"+challengeLesson+"?route=challenge",renderer);
 }
 if(origin&&!entry){
  var source=origin.split("/");
  var lessonScope=challengeLesson===source[2]||canReviseLesson(unit,source[2],scope);
  var relatedScope=(byId[scope]?.unit===unit||ladders?.get(scope)?.unit===unit)&&(window.KeystoneHumanLessons?.[unit+"/"+source[2]]?.further||[]).some(function(item){return item[0]==="challenge/"+unit+"/"+scope;});
  var buildScope=window.KeystoneHumanCatchup?.practiceScope(unit,source[2])===scope;
  var reproductionTransfer=unit==="f175"&&source[2]==="a1"&&scope==="f175-transport";
  if(source[1]!==unit||!filter(unit,scope).length)return intro(unit);
  if(!lessonScope&&!relatedScope&&!buildScope&&!reproductionTransfer){
   // A lesson can gain its own Revise set while an earlier area session is still in progress.
   var previous=/^a[1-5]$/.test(scope)&&restore(topicKey(unit,scope));
   if(!previous||!previous.topicContext||previous.unit!==unit||previous.scope!==scope||previous.route!==r||previous.returnTo!==origin)return intro(unit);
   session=previous;
   if(pausedSession===previous)pausedSession=null;
   return drawQuestion();
  }
 }
 var learning=scopedLearning(scope);
 if(learning&&(!studyArea(unit,learning[1])||!filter(unit,scope).length)){
  visible=false;return intro(unit,learning[2],learning[1]);
 }
 var key=entry?reviseKey(unit,scope):scope==="methods"?methodKey:scope==="unit-revise"?unitReviseKey(unit):(origin||learning)?topicKey(unit,scope):SK;
 var old=sessionKey(session)===key?session:null;
 old=old||restore(key);
 if(origin&&!old&&!entry)old=restore();
 if(old&&old.unit===unit&&old.scope===scope&&(origin||old.route===r||old.returnTo&&!old.topicContext&&!old.skillId)){
  // An unstarted legacy Quick Mix may still open on a random hard question.
  if(scope==="all"&&!old.quickMixVersion&&old.index===0&&old.phase==="ask"&&!Object.keys(old.first||{}).length)return makeSession(unit,scope,r);
  session=old;if(pausedSession===old)pausedSession=null;
  if(origin){session.returnTo=origin;session.route=r;save();}
  return drawQuestion();
 }
 return makeSession(unit,scope,r,origin);
}
main.addEventListener("change",function(e){
 if(session&&visible&&(e.target.matches("[data-review-criterion]")||e.target.matches("[data-review-level]"))){saveReviewField(e.target);return;}
 noteAnswerActivity();
 if(!session||session.phase!=="ask"||!visible)return;
 if(e.target.matches('input[name="kbest"],input[name="kreason"]')){
  var answer=readForm(),reasons=main.querySelector("[data-k-classification-reasons]");
  if(reasons)reasons.hidden=!Number.isInteger(answer?.choice);
 }
 else if(e.target.matches('input[name="kchoice"]')){
  var q=current();if(!q)return;
  var a=session.answers[q.id]||{};
  if(q.type==="multi")a.selected=Array.from(main.querySelectorAll('input[name="kchoice"]:checked')).map(function(x){return Number(x.value);});
  else a.selected=[Number(e.target.value)];
  session.answers[q.id]=a;save();
  main.querySelectorAll(".k-option").forEach(function(l){l.classList.toggle("selected",!!l.querySelector("input").checked);});
 }else if(e.target.matches("[data-match], [data-sort-row]")){readForm();}
});
main.addEventListener("input",function(e){
 if(session&&visible&&e.target.matches("#k-revised")){saveReviewField(e.target);return;}
 noteAnswerActivity();
 if(!session||session.phase!=="ask"||!visible)return;
 if(e.target.matches("#k-number, #k-text, #k-written")){var q=current(),a=session.answers[q.id]||{};a.text=e.target.value;session.answers[q.id]=a;save();}
});
main.addEventListener("click",function(e){
 var help=e.target.closest("[data-k-action]");if(!help||help.dataset.kAction!=="hint")noteAnswerActivity();
 var start=e.target.closest("[data-start-skill]");
 var repeatPoint=e.target.closest("[data-repeat-point]");if(repeatPoint&&ladders){var point=ladders.get(repeatPoint.getAttribute("data-repeat-point"));if(point){var origin=repeatPoint.dataset.returnTo||null,again=repeatPoint.dataset.reviseRoute||("challenge/"+point.unit+"/"+point.id+(origin?"?from="+origin:""));if(window.KeystoneHumanApp)window.KeystoneHumanApp.replaceRoute(again);return makeSession(point.unit,point.id,again,origin);}}
 if(start&&skills){var sk=skills.get(start.getAttribute("data-start-skill"));var path=parseSkillRoute(lastRoute);if(sk&&path&&path.skillId===sk.id&&path.unit===sk.unit){if(window.KeystoneHumanApp)window.KeystoneHumanApp.replaceRoute(lastRoute);return startSkill(sk,lastRoute);}}
 if(!session||!visible)return;
 var move=e.target.closest("[data-move]");
 if(move){var q=current();if(!q||q.type!=="order")return;
  var a=session.answers[q.id],i=Number(move.dataset.pos),j=i+(move.dataset.move==="up"?-1:1);
  if(!a||!a.order||j<0||j>=a.order.length)return;
  var t=a.order[i];a.order[i]=a.order[j];a.order[j]=t;save();drawQuestion();
  var controls=main.querySelectorAll('[data-pos="'+j+'"]:not(:disabled)');
  if(controls.length)(Array.from(controls).find(function(el){return el.dataset.move===move.dataset.move;})||controls[0]).focus();
  return;
 }
 var btn=e.target.closest("[data-k-action]");if(!btn)return;
 if(btn.dataset.kAction==="hint")showNextHint();
 if(btn.dataset.kAction==="help")showHelp();
 if(btn.dataset.kAction==="continue-help"&&supportState().help&&session.phase==="ask"){
  session.phase="feedback";session.lastResult=false;session.wasSkipped=true;record(current(),"revealed");next();return;
 }
 if(btn.dataset.kAction==="retry"){delete session.outcomes[session.index];session.phase="ask";save();drawQuestion();}
 // Hint after a wrong answer: return to the question with its hint open.
 if(btn.dataset.kAction==="hint-retry"&&session.phase==="feedback"&&session.lastResult===false&&!session.wasSkipped){delete session.outcomes[session.index];session.phase="ask";save();showNextHint();return;}
 // Show answer after a wrong answer: reveal it, record it as revealed, and let the question return later.
 if(btn.dataset.kAction==="help-reveal"&&session.phase==="feedback"&&session.lastResult===false&&!session.wasSkipped&&helpReady(supportState())){
  delete session.outcomes[session.index];session.wasSkipped=true;session.hintsUsed[current().id]=1;record(current(),"revealed");save();drawQuestion();focusFeedback();return;
 }
 if(btn.dataset.kAction==="check")check(false);
 if(btn.dataset.kAction==="reveal")check(false);

 if(btn.dataset.kAction==="correct")correctOrReveal(false);

 if(btn.dataset.kAction==="next")next();
 if(btn.dataset.kAction==="finish-review")finishWrittenReview();
 if(btn.dataset.kAction==="self-good")gradeSelf(true);
 if(btn.dataset.kAction==="self-weak")gradeSelf(false);
});
main.addEventListener("keydown",function(e){if(e.target&&e.target.closest&&e.target.closest('[data-k-action="hint"]'))return;if(e.key!=="Tab"&&e.key!=="Shift")noteAnswerActivity();});
var HB_STOP=" about after again because before being between could their there these those which while where would should other through using during from have into more most less than that them then they this were what when with your cells cell molecules molecule water ";
function hbStem(w){w=w.toLowerCase().replace(/[^a-z]/g,"");return w.slice(0,Math.max(5,Math.min(w.length,7)));}
function hbEcho(draft,point){var keys=(point.match(/[A-Za-z][A-Za-z-]*/g)||[]).filter(function(w){return w.length>=5&&HB_STOP.indexOf(" "+w.toLowerCase()+" ")<0;}).map(hbStem);
 var text=draft.dataset.text==null?(draft.dataset.text=draft.textContent):draft.dataset.text;
 var ss=text.split(/(?<=[.!?])\s+|\n+/),bi=-1,bs=0,out=ss.map(function(sen,i){var hits=0,h=esc(sen).replace(/[A-Za-z][A-Za-z-]*/g,function(w){if(w.length>=5&&keys.some(function(k){var st=hbStem(w);return st.indexOf(k)===0||k.indexOf(st)===0;})){hits++;return "<mark>"+w+"</mark>";}return w;});if(hits>bs){bs=hits;bi=i;}return h;});
 draft.innerHTML=out.map(function(h,i){return '<span class="k-echo-s'+(i===bi?' best':'')+'">'+h+'</span>';}).join(" ");}
function hbCurrent(sel){var fb=sel.closest(".k-feedback");if(!fb)return;var draft=fb.querySelector(".k-review-draft"),labs=[].slice.call(fb.querySelectorAll(".k-review-criteria label"));if(!draft)return;labs.forEach(function(l){l.classList.toggle("k-cur",l.contains(sel));});var lab=sel.closest("label");var note=lab.parentNode&&lab.parentNode.querySelector(".k-mark-note");if(note)note.open=true;hbEcho(draft,lab.querySelector("span").textContent);}
document.addEventListener("focusin",function(e){var sel=e.target.closest&&e.target.closest("[data-review-criterion]");if(sel)hbCurrent(sel);});
document.addEventListener("change",function(e){var sel=e.target.closest&&e.target.closest("[data-review-criterion]");if(!sel)return;var labs=[].slice.call(main.querySelectorAll("[data-review-criterion]")),i=labs.indexOf(sel);if(labs[i+1]&&!labs[i+1].disabled)hbCurrent(labs[i+1]);});
window.addEventListener("beforeunload",function(e){if(isActive()){e.preventDefault();e.returnValue="";}});
window.KeystoneHumanChallenge={route:route,isActive:isActive,discard:discard,pause:pause,prepareLeave:prepareLeave,prepareReteach:prepareReteach,confirmReteach:confirmReteach,saveFailed:function(){return saveFailed;},stats:unitStats,questionCount:all.length,types:Array.from(new Set(all.map(function(q){return q.type;}))),icon:icon,resumeActivities:resumeActivities,localSessionKeys:localSessionKeys,hasResume:function(){return !!savedSession();},resumeRoute:function(origin){var old=savedSession(origin);return old?old.route:null;},canReviseLesson,lessonChallengeRoute,learningDevelopment};
})();
