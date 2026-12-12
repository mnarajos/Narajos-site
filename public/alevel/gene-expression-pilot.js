/* One topic-aware Learn/Challenge pilot using the same tasks as direct pages. */
(function(){
 'use strict';
 const tasks={...window.ALevelGeneExpressionLearn.tasks,...window.ALevelGeneExpressionChallenge.tasks};
 const previousTask={'learn-synonymous':'learn-complement','learn-transfer':'learn-synonymous','challenge-substitute':'challenge-read','challenge-delete':'challenge-substitute','challenge-evidence':'challenge-delete'};
 const routeInfo={learn:{title:'Learn',description:'Follow strand direction from DNA to an amino-acid sequence.',first:'learn-complement'},challenge:{title:'Challenge',description:'Use strand direction, the genetic code and evidence to reason about mutations.',first:'challenge-read'}};
 window.ALevelGeneExpressionPilot={mount(host,options){const concept=options.concept;const pilot=window.NarajosLearningPilot.create({practicalId:'gene-expression-'+concept,pageHeadingId:'gene-expression-heading',topicHref:'#topic-a4',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.gene-expression.v1.',tasks,previousTask,routeInfo,teaching:window.ALevelGeneExpressionLearn.teaching});const stop=pilot.mount(host,options);const nav=host.querySelector('.osm-routes');const revise=document.createElement('a');revise.href='#lesson-a4-'+concept;revise.textContent='Revise';nav.insertBefore(revise,nav.querySelector('a:nth-child(2)'));return stop;}};
})();
