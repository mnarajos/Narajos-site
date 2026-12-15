/* Topic 2: interpret simulated evidence from cell fractionation. */
(function () {
  'use strict';

  const setup = `<p>Researchers divide one filtered animal-cell homogenate into equal aliquots. It was prepared in a cold, isotonic, buffered solution. Each aliquot initially contains 100 U of mitochondrial marker activity. The results are simulated.</p><p>Both aliquots are spun at 600 g for 10 minutes. Each first pellet is retained separately. The supernatants are transferred to fresh tubes, then spun for 10 minutes: protocol A at 3,000 g and protocol B at 6,000 g. The same rotor and temperature are used. These forces describe this model, not universal cut-offs.</p>`;
  const assays = `<p>After the second spin, the selected pellet from each protocol is measured. The mitochondrial marker is an enzyme associated mainly with mitochondria; the lysosomal marker is associated mainly with lysosomes. Each marker is compared across samples using its own validated, blank-corrected assay under matched conditions. Assume the assay recovers the same proportion of each marker's activity from the starting samples and pellets, without fraction-specific inhibition; activity could still change during preparation. Protein is measured in the whole pellet. One unit (U) converts 1 µmol of substrate per minute under the assay conditions; U mg⁻¹ means U per mg of total protein.</p>`;
  const table = `<p>Scroll the table sideways if needed.</p><div class="fraction-table-scroll" role="region" tabindex="0" aria-label="Simulated selected-pellet measurements"><table class="fraction-table"><caption>Selected pellets after the second spin</caption><thead><tr><th scope="col">Measurement</th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody><tr><th scope="row">Total protein / mg</th><td>4</td><td>8</td></tr><tr><th scope="row">Mitochondrial marker / U mg⁻¹</th><td>12</td><td>8</td></tr><tr><th scope="row">Lysosomal marker / U mg⁻¹</th><td>1.0</td><td>1.5</td></tr></tbody></table></div>`;
  const evidence = `${setup}${assays}${table}`;
  const teaching = `<p>After a spin, keep the pellet separately and transfer the supernatant for the next spin. Different components can sediment together; a fraction is not automatically pure.</p><p>Compare each marker across fractions using the same validated assay. Activity per mg protein is a relative measure. To find total marker activity in one fraction, multiply its activity per mg by its total protein. To find the percentage of starting activity recovered in that fraction, divide its total marker activity by the starting activity and multiply by 100.</p><p>A marker signal may include material from other sources or released enzyme. It does not establish organelle number, purity or intactness. Further evidence, such as independent markers and microscopy, can test the interpretation.</p>`;

  const tasks = {
    'challenge-transfer': {
      route:'challenge',title:'Follow the material',intro:setup,
      prompt:'A student transfers the first pellet instead of its supernatant to the second tube. What is the consequence?',kind:'choice',
      choices:[['liquid','The material still in the first supernatant is not included in the second spin'],['same','The same material is tested because the pellet and supernatant are identical'],['pure','The second pellet must consist of pure mitochondria']],answer:'liquid',
      hints:['What happens to material left behind when the pellet is transferred?'],
      correct:'The first supernatant contains material that has not sedimented; transferring the pellet instead leaves that material out of the second spin.',
      retry:'Trace the material transferred: the first pellet and the liquid above it are different fractions.',
      model:'The first supernatant is left out, so its suspended material is not included in the second spin.',next:'challenge-enrichment'
    },
    'challenge-enrichment': {
      route:'challenge',title:'Compare enrichment',intro:evidence,
      prompt:'Which selected pellet has the higher mitochondrial marker activity per mg of total protein?',kind:'choice',
      choices:[['a','Pellet A'],['b','Pellet B'],['same','The two activities per mg are the same']],answer:'a',
      hints:['Compare the mitochondrial-marker row across A and B, rather than comparing different marker assays.'],
      correct:'A has 12 U mg⁻¹ compared with 8 U mg⁻¹ for B. This supports greater relative enrichment of the mitochondrial marker in A; it does not establish purity.',
      retry:'Which value in the mitochondrial-marker row is greater?',
      model:'A has the higher mitochondrial marker activity per mg protein: 12 U mg⁻¹ compared with 8 U mg⁻¹ for B.',next:'challenge-recovery'
    },
    'challenge-recovery': {
      route:'challenge',title:'Calculate recovered activity',intro:evidence,
      prompt:'Calculate the total mitochondrial marker activity in selected pellet B, in U.',kind:'number',answer:64,tolerance:0,unitLabel:'U',
      hints:['Multiply the activity per mg protein by the total mg of protein in B.'],
      correct:'B contains 8 mg × 8 U mg⁻¹ = 64 U of mitochondrial marker activity. A contains 4 mg × 12 U mg⁻¹ = 48 U.',
      retry:'How does the activity per mg of protein relate to the total protein in B? Give the total activity in U.',
      model:'B contains 8 mg × 8 U mg⁻¹ = 64 U of mitochondrial marker activity.',next:'challenge-decision'
    },
    'challenge-decision': {
      route:'challenge',title:'Choose for a purpose',intro:evidence,
      prompt:'Choose a protocol for greater mitochondrial marker enrichment per mg protein and one for greater recovery of starting mitochondrial marker activity. Justify both choices, compare the lysosomal marker values and explain why the results do not establish purity.',kind:'written',
      hints:['Compare the mitochondrial activities per mg, then multiply each by its protein and compare with the 100 U starting activity.'],
      criteria:'Use the appropriate marker comparison and total-activity calculations for both choices; compare lysosomal marker values and give a reason purity is not established.',
      model:'A has the higher mitochondrial marker per mg protein (12 versus 8 U mg⁻¹). A contains 48 U, or 48% of the 100 U starting activity; B contains 64 U, or 64%, so B has greater recovery in its selected pellet in this run. The lysosomal marker is 1.0 U mg⁻¹ in A and 1.5 U mg⁻¹ in B. It may reflect lysosomal material or released enzyme, and other contaminants were not tested. Neither pellet is shown to be pure or intact.',next:'challenge-design'
    },
    'challenge-design': {
      route:'challenge',title:'Test the interpretation',intro:evidence,
      prompt:'A student proposes spinning a fresh aliquot at 6,000 g immediately and claims its pellet will be pure, intact mitochondria. Evaluate the proposal and suggest a controlled way to investigate the fractions further.',kind:'written',
      hints:['Consider which different components can sediment together, what a marker measures, and what independent observations would add.'],
      criteria:'Explain why one high-force spin need not separate components cleanly; propose matched comparisons, repeats and independent evidence, with a limitation.',
      model:'At the higher force, different components may sediment together, depending on their properties and spin conditions; purity and intactness cannot be inferred. Prepare independent biological samples and split each into matched aliquots. Compare protocol B with a high-force-first procedure that holds its aliquot unspun during B’s first 10-minute spin, then uses the same 6,000 g spin. Match preparation, elapsed time, rotor, temperature and assays. Measure both markers in each selected fraction and other fractions, and use independent markers and microscopy to investigate contaminants and structure. Microscopy and marker assays still have detection limits, and neither alone establishes normal function.',next:null
    }
  };
  const previousTask={'challenge-enrichment':'challenge-transfer','challenge-recovery':'challenge-enrichment','challenge-decision':'challenge-recovery','challenge-design':'challenge-decision'};
  const pilot=window.NarajosLearningPilot.create({
    practicalId:'challenge-a2-fract',pageHeadingId:'fractionation-heading',topicHref:'#topic-a2',showTopicLink:false,
    storagePrefix:'narajos.alevel.fractionation-evidence.v1.',tasks,previousTask,singleReteach:true,
    routeInfo:{challenge:{title:'Challenge',description:'Compare preparation, marker enrichment and recovery in an unfamiliar investigation.',first:'challenge-transfer'}},
    targetedTeaching:()=>teaching,reteachTarget:()=> 'challenge-transfer'
  });
  window.ALevelFractionationEvidence={tasks,mount(host,options={}){
    const id=Object.hasOwn(tasks,options.task)?options.task:'challenge-transfer';
    host.classList.add('fraction-pilot');
    const unmount=pilot.mount(host,{...options,route:'challenge',task:id});
    host.querySelector('.osm-routes').innerHTML=`<a href="#catchup-a2-fract?from-fractionation=${id}">Learn</a><a href="#lesson-a2-fract">Revise</a><a href="#challenge-a2-fract?route=challenge&amp;task=${id}" aria-current="page">Challenge</a>`;
    return unmount;
  }};
})();
