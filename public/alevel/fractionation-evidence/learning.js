/* Topic 2: interpret simulated evidence from cell fractionation. */
(function () {
  'use strict';

  const C = window.ALevelLessonChallenges;
  /* Differential centrifugation as a row of tubes: drawing in soft colour, labels in black beside the parts. */
  const tube = (cx, fill, pellet) => `<path d="M${cx - 17} 40V92A17 17 0 0 0 ${cx + 17} 92V40Z" fill="${fill}" stroke="#4d6f8f" stroke-width="1.8"/>` + (pellet ? `<path d="M${cx - 16.3} ${109 - pellet}H${cx + 16.3}A17 17 0 0 1 ${cx} 109A17 17 0 0 1 ${cx - 16.3} ${109 - pellet}Z" fill="#b08a62"/>` : '') + `<path d="M${cx - 21} 40H${cx + 21}" stroke="#4d6f8f" stroke-width="2.2" stroke-linecap="round"/>`;
  const arrow = (x, label) => `<path d="M${x} 78H${x + 46}" stroke="#555" stroke-width="1.4"/><path d="M${x + 46} 78l-6-3.5v7z" fill="#555"/><text x="${x + 23}" y="68" font-size="12.5" text-anchor="middle" fill="#000">Spin at</text><text x="${x + 23}" y="96" font-size="12.5" text-anchor="middle" fill="#000">${label}</text>`;
  const spinFig = C.figure('fract-spin-fig', 'Diagram of four centrifuge tubes in a row. The first holds the filtered homogenate. After a spin at 600 g the second tube has pellet 1 at the bottom and a supernatant above it. The supernatant is moved to a new tube and spun at 10 000 g, giving pellet 2 and a supernatant. That supernatant is spun at 100 000 g, giving pellet 3 and the final supernatant.', '0 0 412 150',
    tube(36, '#e8dfcc', 0) + arrow(64, '600 g') + tube(146, '#dbe8f3', 14) + arrow(174, '10 000 g') + tube(256, '#dbe8f3', 9) + arrow(284, '100 000 g') + tube(366, '#dbe8f3', 6)
    + `<text x="36" y="132" font-size="12.5" text-anchor="middle" fill="#000">Filtered</text><text x="36" y="145" font-size="12.5" text-anchor="middle" fill="#000">homogenate</text>`
    + `<text x="146" y="132" font-size="12.5" text-anchor="middle" fill="#000">Pellet 1</text><text x="146" y="30" font-size="12.5" text-anchor="middle" fill="#000">Supernatant</text>`
    + `<text x="256" y="132" font-size="12.5" text-anchor="middle" fill="#000">Pellet 2</text><text x="256" y="30" font-size="12.5" text-anchor="middle" fill="#000">Supernatant</text>`
    + `<text x="366" y="132" font-size="12.5" text-anchor="middle" fill="#000">Pellet 3</text><text x="366" y="19" font-size="12.5" text-anchor="middle" fill="#000">Final</text><text x="366" y="30" font-size="12.5" text-anchor="middle" fill="#000">supernatant</text>`,
    '', '30rem');

  const setup = `<p>Researchers want to isolate mitochondria from rat liver. They cut the liver into small pieces and homogenise it in an ice-cold, isotonic, buffered solution. They filter the homogenate, then centrifuge it at increasing speeds. After each spin, they keep the pellet and spin the supernatant again.</p>`;
  const marker = `<p>In this rat-liver preparation, succinate dehydrogenase activity is used as a marker for mitochondrial material. The results are simulated.</p>`;
  const table = `<p>Scroll the table sideways if needed.</p><div class="fraction-table-scroll" role="region" tabindex="0" aria-label="Succinate dehydrogenase activity in each fraction"><table class="fraction-table"><caption>Succinate dehydrogenase activity / arbitrary units</caption><thead><tr><th scope="col">Fraction</th><th scope="col">Activity</th></tr></thead><tbody><tr><th scope="row">Pellet 1 (600 g)</th><td>12</td></tr><tr><th scope="row">Pellet 2 (10,000 g)</th><td>156</td></tr><tr><th scope="row">Pellet 3 (100,000 g)</th><td>20</td></tr><tr><th scope="row">Final supernatant</th><td>12</td></tr></tbody></table></div>`;
  const evidence = `${setup}${spinFig}${marker}${table}`;
  const teaching = `<p>The solution is ice-cold to reduce enzyme activity that would break down organelles, isotonic to prevent osmotic damage, and buffered to keep pH constant. In differential centrifugation, larger and denser organelles form a pellet first (nuclei), then mitochondria, then smaller structures such as ribosomes. The pellet is kept and the supernatant is spun again at a higher speed.</p><p>Marker activity can indicate where material from an organelle is recovered. It cannot establish that the fraction is pure.</p>`;
  const comparisonSetup = `<p>Researchers divide one filtered animal-cell homogenate into equal aliquots. It was prepared in a cold, isotonic, buffered solution. Each aliquot initially contains 100 U of mitochondrial marker activity. The results are simulated.</p><p>Both aliquots are spun at 600 g for 10 minutes. Each first pellet is retained separately. The supernatants are transferred to fresh tubes, then spun for 10 minutes: protocol A at 3,000 g and protocol B at 6,000 g. The same rotor and temperature are used. These forces describe this model, not universal cut-offs.</p>`;
  const assays = `<p>After the second spin, the selected pellet from each protocol is measured. The mitochondrial marker is an enzyme associated mainly with mitochondria; the lysosomal marker is associated mainly with lysosomes. Each marker is compared across samples using its own validated, blank-corrected assay under matched conditions. Assume the assay recovers the same proportion of each marker's activity from the starting samples and pellets, without fraction-specific inhibition; activity could still change during preparation. Protein is measured in the whole pellet. One unit (U) converts 1 µmol of substrate per minute under the assay conditions; U mg⁻¹ means U per mg of total protein.</p>`;
  const comparisonTable = `<p>Scroll the table sideways if needed.</p><div class="fraction-table-scroll" role="region" tabindex="0" aria-label="Simulated selected-pellet measurements"><table class="fraction-table"><caption>Selected pellets after the second spin</caption><thead><tr><th scope="col">Measurement</th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody><tr><th scope="row">Total protein / mg</th><td>4</td><td>8</td></tr><tr><th scope="row">Mitochondrial marker / U mg⁻¹</th><td>12</td><td>8</td></tr><tr><th scope="row">Lysosomal marker / U mg⁻¹</th><td>1.0</td><td>1.5</td></tr></tbody></table></div>`;
  const comparisonEvidence = `${comparisonSetup}${assays}${comparisonTable}`;
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const tasks = {
    'challenge-cold': {route:'challenge',title:'Why ice-cold?',intro:setup,prompt:'Why is the solution kept ice-cold?',kind:'choice',choices:[['enzymes','To reduce the activity of enzymes that would break down the organelles'],['osmosis','To stop water entering the organelles by osmosis'],['ph','To keep the pH constant'],['dense','To make the organelles denser']],answer:'enzymes',hints:['What do low temperatures do to enzyme activity?'],correct:'Low temperature reduces the activity of enzymes released from damaged cells, so organelles are not digested.',retry:'Osmosis is prevented by the isotonic solution; pH by the buffer.',model:'To reduce enzyme activity that would break down organelles.'},
    'challenge-isotonic': {route:'challenge',title:'Why isotonic?',intro:setup,prompt:'Why must the solution have the same water potential as the cytoplasm of the cells?',kind:'choice',choices:[['burst','So no net movement of water by osmosis, and organelles do not burst or shrink'],['enzyme','To stop enzymes working'],['pellet','So organelles sink faster'],['filter','So the homogenate passes through the filter']],answer:'burst',hints:['Think about water movement into mitochondria.'],correct:'With equal water potentials, there is no net osmosis into or out of the organelles, so they are not damaged.',retry:'Water potential affects osmosis.',model:'To prevent osmosis that would damage organelles.'},
    'challenge-order': {route:'challenge',title:'First pellet',intro:setup+spinFig,prompt:'Which organelles form most of pellet 1, at the lowest speed?',kind:'choice',choices:[['nuclei','Nuclei'],['mito','Mitochondria'],['ribo','Ribosomes'],['er','Rough endoplasmic reticulum']],answer:'nuclei',hints:['Which organelles are largest and densest?'],correct:'In this preparation, nuclei sediment at the first low-speed spin. Sedimentation depends on size, density, spin speed and time.',retry:'The largest organelles sediment first.',model:'Nuclei.'},
    'challenge-rat-transfer': {route:'challenge',title:'Follow the material',intro:setup+spinFig,prompt:'After the first spin, a student transfers the pellet instead of the supernatant to the next tube. What is the consequence?',kind:'choice',choices:[['liquid','The mitochondria, still in the supernatant, are not spun again'],['same','Nothing changes, because the pellet and supernatant are identical'],['pure','The next pellet will be pure mitochondria'],['burst','The mitochondria will burst']],answer:'liquid',hints:['Where are the mitochondria after the first, slow spin?'],correct:'Any mitochondria that have not yet sedimented stay in the supernatant and are left out.',retry:'Smaller organelles remain suspended after the first spin.',model:'The mitochondria in the supernatant are not spun again.'},
    'challenge-percent': {route:'challenge',title:'Where are the mitochondria?',intro:evidence,prompt:'Calculate the percentage of the total succinate dehydrogenase activity found in pellet 2.',kind:'number',answer:78,tolerance:0.05,unitLabel:'%',hints:['Add all four values to find the total.'],correct:'Total = 12 + 156 + 20 + 12 = 200; 156 ÷ 200 × 100 = 78%.',retry:'Divide pellet 2’s value by the total of all fractions, then multiply by 100.',model:'78%.'},
    'challenge-supernatant': {route:'challenge',title:'Explain the supernatant',intro:evidence,prompt:'Suggest two reasons why some succinate dehydrogenase activity was found in the final supernatant. (2 marks)',kind:'written',hints:['What could happen to mitochondria during homogenisation?'],criteria:marks(['Homogenisation can break mitochondria into small membrane fragments that carry the marker and remain in suspension.','Some (small) mitochondria did not form a pellet / were not sedimented.']),model:'Homogenisation can damage mitochondria, leaving small membrane fragments that carry the enzyme in suspension. Some mitochondria may not have sedimented at the speeds used.'},
    'challenge-pure': {route:'challenge',title:'Evaluate the claim',intro:evidence,prompt:'A student says: “Pellet 2 contains only mitochondria.” Evaluate this claim. (3 marks)',kind:'written',hints:['What does the enzyme show, and what does it not show?'],criteria:marks(['Pellet 2 contains 78% of the recovered marker activity. This supports the presence of mitochondrial material.','The marker does not detect other organelles that may sediment in the same fraction.','Other organelles of similar size / density (e.g. lysosomes) may also be in pellet 2.','Check with an electron microscope / test for a marker of another organelle.'])+'<p>Any three.</p>',model:'Pellet 2 has 78% of the recovered marker activity. That supports the presence of mitochondrial material in the pellet but does not establish how many intact mitochondria it contains. Organelles of similar size and density, such as lysosomes, could also be present. Viewing the pellet with an electron microscope or testing for another organelle’s enzyme would check this.'},
    'challenge-transfer': {
      route:'challenge',title:'Follow the material',intro:comparisonSetup,
      prompt:'A student transfers the first pellet instead of its supernatant to the second tube. What is the consequence?',kind:'choice',
      choices:[['liquid','The material still in the first supernatant is not included in the second spin'],['same','The same material is tested because the pellet and supernatant are identical'],['pure','The second pellet must consist of pure mitochondria']],answer:'liquid',
      hints:['What happens to material left behind when the pellet is transferred?'],
      correct:'The first supernatant contains material that has not sedimented; transferring the pellet instead leaves that material out of the second spin.',
      retry:'Trace the material transferred: the first pellet and the liquid above it are different fractions.',
      model:'The first supernatant is left out, so its suspended material is not included in the second spin.',next:'challenge-enrichment'
    },
    'challenge-enrichment': {
      route:'challenge',title:'Compare enrichment',intro:comparisonEvidence,
      prompt:'Which selected pellet has the higher mitochondrial marker activity per mg of total protein?',kind:'choice',
      choices:[['a','Pellet A'],['b','Pellet B'],['same','The two activities per mg are the same']],answer:'a',
      hints:['Compare the mitochondrial-marker row across A and B, rather than comparing different marker assays.'],
      correct:'A has 12 U mg⁻¹ compared with 8 U mg⁻¹ for B. This supports greater relative enrichment of the mitochondrial marker in A; it does not establish purity.',
      retry:'Which value in the mitochondrial-marker row is greater?',
      model:'A has the higher mitochondrial marker activity per mg protein: 12 U mg⁻¹ compared with 8 U mg⁻¹ for B.',next:'challenge-recovery'
    },
    'challenge-recovery': {
      route:'challenge',title:'Calculate recovered activity',intro:comparisonEvidence,
      prompt:'Calculate the total mitochondrial marker activity in selected pellet B, in U.',kind:'number',answer:64,tolerance:0,unitLabel:'U',
      hints:['Multiply the activity per mg protein by the total mg of protein in B.'],
      correct:'B contains 8 mg × 8 U mg⁻¹ = 64 U of mitochondrial marker activity. A contains 4 mg × 12 U mg⁻¹ = 48 U.',
      retry:'How does the activity per mg of protein relate to the total protein in B? Give the total activity in U.',
      model:'B contains 8 mg × 8 U mg⁻¹ = 64 U of mitochondrial marker activity.',next:'challenge-decision'
    },
    'challenge-decision': {
      route:'challenge',title:'Choose for a purpose',intro:comparisonEvidence,
      prompt:'Choose a protocol for greater mitochondrial marker enrichment per mg protein and one for greater recovery of starting mitochondrial marker activity. Justify both choices, compare the lysosomal marker values and explain why the results do not establish purity.',kind:'written',
      hints:['Compare the mitochondrial activities per mg, then multiply each by its protein and compare with the 100 U starting activity.'],
      criteria:'Use the appropriate marker comparison and total-activity calculations for both choices; compare lysosomal marker values and give a reason purity is not established.',
      model:'A has the higher mitochondrial marker per mg protein (12 versus 8 U mg⁻¹). A contains 48 U, or 48% of the 100 U starting activity; B contains 64 U, or 64%, so B has greater recovery in its selected pellet in this run. The lysosomal marker is 1.0 U mg⁻¹ in A and 1.5 U mg⁻¹ in B. It may reflect lysosomal material or released enzyme, and other contaminants were not tested. Neither pellet is shown to be pure or intact.',next:'challenge-design'
    },
    'challenge-design': {
      route:'challenge',title:'Test the interpretation',intro:comparisonEvidence,
      prompt:'A student proposes spinning a fresh aliquot at 6,000 g immediately and claims its pellet will be pure, intact mitochondria. Evaluate the proposal and suggest a controlled way to investigate the fractions further.',kind:'written',
      hints:['Consider which different components can sediment together, what a marker measures, and what independent observations would add.'],
      criteria:'Explain why one high-force spin need not separate components cleanly; propose matched comparisons, repeats and independent evidence, with a limitation.',
      model:'At the higher force, different components may sediment together, depending on their properties and spin conditions; purity and intactness cannot be inferred. Prepare independent biological samples and split each into matched aliquots. Compare protocol B with a high-force-first procedure that holds its aliquot unspun during B’s first 10-minute spin, then uses the same 6,000 g spin. Match preparation, elapsed time, rotor, temperature and assays. Measure both markers in each selected fraction and other fractions, and use independent markers and microscopy to investigate contaminants and structure. Microscopy and marker assays still have detection limits, and neither alone establishes normal function.',next:null
    }
  };
  const order=Object.keys(tasks);order.forEach((id,i)=>{tasks[id].next=order[i+1]||null});
  const previousTask={};order.forEach((id,i)=>{if(i)previousTask[id]=order[i-1]});
  const pilot=window.NarajosLearningPilot.create({
    practicalId:'challenge-a2-fract',pageHeadingId:'fractionation-heading',topicHref:'#topic-a2',showTopicLink:false,
    storagePrefix:'narajos.alevel.fractionation-evidence.v1.',tasks,previousTask,singleReteach:true,
    routeInfo:{challenge:{title:'Challenge',description:'Apply this lesson to unfamiliar contexts and data.',first:order[0]}},invalidNumberMessage:()=> 'Enter a number, without a % sign.',
    targetedTeaching:()=>teaching,reteachTarget:()=>order[0]
  });
  window.ALevelFractionationEvidence={tasks,mount(host,options={}){
    const id=Object.hasOwn(tasks,options.task)?options.task:order[0];
    host.classList.add('fraction-pilot');
    const unmount=pilot.mount(host,{...options,route:'challenge',task:id});
    host.querySelector('.osm-routes').innerHTML=`<a href="#catchup-a2-fract?from-fractionation=${id}">Learn</a><a href="#lesson-a2-fract">Revise</a><a href="#challenge-a2-fract?route=challenge&amp;task=${id}" aria-current="page">Challenge</a>`;
    return unmount;
  }};
})();
