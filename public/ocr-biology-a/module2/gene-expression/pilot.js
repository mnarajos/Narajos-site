/* One topic-aware Learn/Challenge pilot. Each lesson has its own Learn steps and its own Challenge
   (gene-expression-challenge/lessons.js), using only that lesson and earlier ones. */
(function(){
 'use strict';
 const learn=window.OcrGeneExpressionLearn.tasks;
 const lessons=window.OcrGeneExpressionLessonChallenges;
 const learnOrder={code:['learn-code-triplet','learn-code-degenerate','learn-code-exons'],transcription:['learn-complement','learn-tr-splice','learn-tr-apply'],translation:['learn-tl-trna','learn-tl-peptide','learn-tl-apply'],mutation:['learn-synonymous','learn-mu-frameshift','learn-transfer']};
 function configFor(concept){
  const set=lessons.sets[concept];
  const ids=Object.keys(set);
  const lids=learnOrder[concept];const own={};const previousTask={};
  lids.forEach((id,i)=>{own[id]={...learn[id],next:lids[i+1]||null};if(i)previousTask[id]=lids[i-1];});
  ids.forEach((id,i)=>{if(i)previousTask[id]=ids[i-1];});
  return {tasks:{...own,...set},previousTask,
   routeInfo:{learn:{title:'Learn',description:'Worked examples for this lesson, then your turn.',first:lids[0]},challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:ids[0]}},
   teaching:lessons.teaching[concept],
   targetedTeaching:()=>lessons.teaching[concept]};
 }
 window.OcrGeneExpressionPilot={sets:lessons.sets,mount(host,options){const concept=Object.hasOwn(lessons.sets,options.concept)?options.concept:'code';const c=configFor(concept);const pilot=window.NarajosLearningPilot.create({practicalId:'gene-expression-'+concept,pageHeadingId:'gene-expression-heading',topicHref:'/ocr-biology-a/',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.ocr-a.biology.gene-expression.v1.',...c});const task=c.tasks[options.task]&&c.tasks[options.task].route===(options.route==='challenge'?'challenge':'learn')?options.task:undefined;const stop=pilot.mount(host,{...options,task});const nav=host.querySelector('.osm-routes');const revise=document.createElement('a');revise.href='/ocr-biology-a/cells/revise/?lesson=gene-'+concept+'#lesson-a4-'+concept;revise.textContent='Revise';nav.insertBefore(revise,nav.querySelector('a:nth-child(2)'));return stop;}};
})();
