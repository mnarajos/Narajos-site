/* One topic-aware Learn/Challenge pilot. Learn is shared; each lesson has its own Challenge
   (gene-expression-challenge/lessons.js), using only that lesson and earlier ones. */
(function(){
 'use strict';
 const learn=window.ALevelGeneExpressionLearn.tasks;
 const lessons=window.ALevelGeneExpressionLessonChallenges;
 const learnPrevious={'learn-synonymous':'learn-complement','learn-transfer':'learn-synonymous'};
 function configFor(concept){
  const set=lessons.sets[concept];
  const ids=Object.keys(set);
  const previousTask={...learnPrevious};
  ids.forEach((id,i)=>{if(i)previousTask[id]=ids[i-1];});
  return {tasks:{...learn,...set},previousTask,
   routeInfo:{learn:{title:'Learn',description:'Follow strand direction from DNA to an amino-acid sequence.',first:'learn-complement'},challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:ids[0]}},
   teaching:window.ALevelGeneExpressionLearn.teaching,
   targetedTeaching:(_route,id)=>set[id]?lessons.teaching[concept]:window.ALevelGeneExpressionLearn.teaching};
 }
 window.ALevelGeneExpressionPilot={sets:lessons.sets,mount(host,options){const concept=Object.hasOwn(lessons.sets,options.concept)?options.concept:'code';const c=configFor(concept);const pilot=window.NarajosLearningPilot.create({practicalId:'gene-expression-'+concept,pageHeadingId:'gene-expression-heading',topicHref:'#topic-a4',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.gene-expression.v1.',...c});const task=c.tasks[options.task]&&c.tasks[options.task].route===(options.route==='challenge'?'challenge':'learn')?options.task:undefined;const stop=pilot.mount(host,{...options,task});const nav=host.querySelector('.osm-routes');const revise=document.createElement('a');revise.href='#lesson-a4-'+concept;revise.textContent='Revise';nav.insertBefore(revise,nav.querySelector('a:nth-child(2)'));return stop;}};
})();
