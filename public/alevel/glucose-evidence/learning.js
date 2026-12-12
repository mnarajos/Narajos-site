/* AQA 7402 3.6.4.2: simulated glucose/insulin evidence, not diagnostic data. */
(function () {
  'use strict';
  const scroll = (id, content) => `<div class="glucose-table" role="region" aria-label="${id}" tabindex="0" aria-describedby="glucose-scroll-help">${content}</div>`;
  const meal = `<p id="glucose-scroll-help" class="sr-only">If needed, scroll the table sideways with the arrow keys.</p><p>Two groups of six adult animals receive the same glucose dose per kilogram after the same fasting period. Conditions and sampling times are matched. These are <strong>simulated group means</strong>; individual readings and variation are not supplied.</p>${scroll('Meal response data', `<table><caption>Blood measurements after the dose</caption><thead><tr><th scope="col">Time / min</th><th scope="col">Control glucose / mmol dm⁻³</th><th scope="col">X glucose / mmol dm⁻³</th><th scope="col">Insulin in each group / arbitrary units</th></tr></thead><tbody><tr><th scope="row">0</th><td>5</td><td>5</td><td>10</td></tr><tr><th scope="row">30</th><td>8</td><td>12</td><td>50</td></tr><tr><th scope="row">120</th><td>5</td><td>10</td><td>12</td></tr></tbody></table>`)}<p class="glucose-note">Insulin means match at the sampled times. This does not establish identical insulin secretion throughout the investigation.</p>`;
  const tissue = `<p id="glucose-scroll-help" class="sr-only">If needed, scroll the table sideways with the arrow keys.</p><p>Separate muscle samples from each group are tested at the same initial extracellular glucose concentration, temperature, viable tissue mass and measurement interval. Each sample is randomly assigned to no added insulin or the same added insulin concentration. These are <strong>simulated means from six independent samples per condition</strong>; variation is not supplied.</p>${scroll('Muscle uptake data', `<table class="glucose-compact"><caption>Mean glucose uptake / µmol g⁻¹ min⁻¹</caption><thead><tr><th scope="col">Muscle source</th><th scope="col">No added insulin</th><th scope="col">With insulin</th></tr></thead><tbody><tr><th scope="row">Control</th><td>2</td><td>8</td></tr><tr><th scope="row">X</th><td>2</td><td>4</td></tr></tbody></table>`)}`;
  const teaching = `<p>A raised blood glucose concentration stimulates β cells to release insulin. Insulin binds to receptors and increases the number of <span data-context-vocabulary="glucose-carrier">glucose carriers</span> in muscle and fat cell membranes. Glucose crosses by facilitated diffusion down its concentration gradient. Insulin also promotes glycogenesis in liver and muscle.</p><p>Blood glucose reflects entry, tissue uptake and glucose release by the liver. A concentration measurement is not a measurement of secretion rate. A smaller response to matched insulin can support reduced responsiveness without identifying one defective component.</p>`;
  const tasks = {
    'glucose-compare': {
      route:'challenge', title:'Compare the response', intro:meal,
      kind:'choice', prompt:'At 120 minutes, how far above its own initial glucose concentration is X?',
      choices:[['5','5 mmol dm⁻³'],['10','10 mmol dm⁻³'],['2','2 mmol dm⁻³']], answer:'5',
      hints:['Find X’s value at 120 minutes, then subtract its value at time zero.'],
      correct:'10 − 5 = 5 mmol dm⁻³ above its initial concentration. Control has returned to its initial mean at this sampled time.',
      retry:'Calculate a change from X’s own starting value; do not use its final value alone or compare the two highest sampled values.',
      model:'X remains 5 mmol dm⁻³ above its initial concentration: 10 − 5. The data do not show the exact peak between samples.', next:'glucose-response'
    },
    'glucose-response': {
      route:'challenge', title:'Test a response', intro:tissue,
      kind:'written', prompt:'Calculate the increase in mean uptake with insulin for each source. Explain how insulin could increase uptake in control muscle, and what the smaller increase in X suggests.',
      hints:['Compare with and without insulin within each source, then link receptor activation to membrane glucose carriers.'],
      criteria:'Give both increases with units; connect insulin, receptors and facilitated diffusion; distinguish reduced responsiveness from proof of a particular defect.',
      model:'The increases are 8 − 2 = 6 µmol g⁻¹ min⁻¹ in control and 4 − 2 = 2 µmol g⁻¹ min⁻¹ in X. Insulin binds receptors and can increase the number of glucose carriers in muscle cell membranes, increasing glucose uptake by facilitated diffusion. X has a smaller mean increase under these conditions, consistent with reduced responsiveness. Uptake alone does not establish receptor failure: carrier insertion, downstream metabolism or changing gradients could contribute. Variation is needed to assess consistency.', next:'glucose-limit'
    },
    'glucose-limit': {
      route:'challenge', title:'Limit the conclusion', intro:meal,
      kind:'written', prompt:'A student concludes: “X secretes the same amount of insulin as control, so faulty insulin receptors prove X has diabetes.” Evaluate this conclusion using the measurements and two alternative explanations.',
      hints:['Separate concentration from secretion, and blood glucose from its possible causes. What else changes entry to or removal from blood?'],
      criteria:'Use the limited sampling; reject a unique receptor inference or diagnosis; give two biologically plausible alternatives.',
      model:'Equal sampled insulin concentrations do not establish equal secretion: clearance and changes between samples also matter. Higher glucose with similar sampled insulin is compatible with reduced insulin responsiveness, but does not locate a receptor defect. Different glucose absorption or liver glucose release could also contribute; differences in tissue uptake or storage are further possibilities. Means from a small simulated investigation, with no variation or validated diagnostic assessment, do not establish diabetes.', next:'glucose-design'
    },
    'glucose-design': {
      route:'challenge', title:'Distinguish explanations', intro:tissue,
      kind:'written', prompt:'Design a follow-up to distinguish reduced glucose-carrier insertion from reduced response at another stage. State a comparison, a measurement beyond uptake, two controls and one limitation.',
      hints:['Measure the proposed intermediate as well as the outcome. How would a no-insulin comparison help?'],
      criteria:'Compare both sources with and without matched insulin; measure membrane carriers separately from uptake; explain controls, independent repeats and a limit of causal inference.',
      model:'Compare control and X muscle with and without the same insulin concentration. Measure membrane glucose-carrier abundance and uptake over the same interval. Match initial extracellular glucose concentration and temperature, using equal viable tissue mass and independent biological samples. Report individual results and variation. A smaller insulin-associated increase in membrane carriers in X would support reduced insertion or retention, but an abundance measurement alone does not establish transport activity or identify the cause. A normal carrier increase with lower uptake would direct attention to other stages, without uniquely locating a defect.', next:null
    }
  };
  const previousTask={'glucose-response':'glucose-compare','glucose-limit':'glucose-response','glucose-design':'glucose-limit'};
  const pilot=window.NarajosLearningPilot.create({practicalId:'challenge-a6-glucose',pageHeadingId:'glucose-evidence-heading',topicHref:'#topic-a6',showTopicLink:false,storagePrefix:'narajos.alevel.glucose-evidence.v1.',tasks,previousTask,singleReteach:true,routeInfo:{challenge:{title:'Challenge',description:'Follow glucose and insulin measurements from observation to explanation.',first:'glucose-compare'}},targetedTeaching:()=>teaching,reteachTarget:()=> 'glucose-compare'});
  window.ALevelGlucoseEvidence={tasks,mount(host,options={}){
    const id=Object.hasOwn(tasks,options.task)?options.task:'glucose-compare';
    host.classList.add('glucose-evidence');
    const unmount=pilot.mount(host,{...options,route:'challenge',task:id});
    host.querySelector('.osm-eyebrow').textContent='Question '+(Object.keys(tasks).indexOf(id)+1)+' of '+Object.keys(tasks).length;
    host.querySelector('.osm-routes').innerHTML=`<a href="#catchup-a6-glucose?from-glucose=${id}">Learn</a><a href="#lesson-a6-glucose">Revise</a><a href="#challenge-a6-glucose?route=challenge&amp;task=${id}" aria-current="page">Challenge</a>`;
    return unmount;
  }};
})();
