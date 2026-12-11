/* Topic 1: reading unfamiliar carbohydrate structures and enzyme evidence. */
(function () {
  'use strict';

  const structures = `<figure class="polymer-figure"><figcaption>Two schematic carbohydrate fragments</figcaption>
    <p><strong>Polymer P:</strong> fructose — β(2→1) — fructose — β(2→1) — fructose — …</p>
    <p><strong>Sucrose:</strong> glucose — glycosidic bond — fructose</p>
    <p>Each word represents one monosaccharide unit; the labels between units name glycosidic bonds. The dots show that the P chain continues. These are schematic links, not molecular shapes.</p></figure>`;
  const comparison = `<figure class="polymer-figure"><figcaption>Two schematic fructose-chain fragments</figcaption>
    <p><strong>P:</strong> fructose — β(2→1) — fructose — β(2→1) — fructose — …</p>
    <p><strong>Q:</strong> fructose — β(2→6) — fructose — β(2→6) — fructose — …</p>
    <p>Both chains continue; the labels give the carbons joined by each glycosidic bond. The fragments do not show the full three-dimensional shapes.</p></figure>`;
  const table = `<div class="polymer-table-scroll" role="region" tabindex="0" aria-label="Simulated fructose assay results"><table class="polymer-table"><caption>Simulated fructose detected after 5 minutes / µmol</caption><thead><tr><th scope="col">Polymer</th><th scope="col">With K</th><th scope="col">No K</th></tr></thead><tbody><tr><th scope="row">P</th><td>18</td><td>1</td></tr><tr><th scope="row">Q</th><td>2</td><td>1</td></tr></tbody></table></div>`;
  const teaching = `<p>Read the units and the bonds given for each carbohydrate. A polysaccharide contains many monosaccharide units joined by glycosidic bonds; the units need not all be glucose. A bond label describes which carbons are linked, not the complete three-dimensional shape.</p><p>An enzyme’s tertiary structure contributes to an active site with shape and chemical properties complementary to a substrate region. Binding forms an enzyme–substrate complex; induced fit helps catalysis. Hydrolysis uses water to break a bond. Different units or linkages can affect binding and catalysis, but structure alone does not establish the rate.</p><p>Compare assays under matched conditions with a no-enzyme control. A result below detection in one test does not prove that an enzyme can never act on a substrate. Activity data alone do not identify the exact binding mechanism.</p>`;

  const tasks = {
    'learn-structure': {
      route:'learn', title:'Read the structure',
      intro:`<p>Start with the information supplied, even when a carbohydrate is unfamiliar. Polymer P is a hypothetical chain containing many fructose units. Sucrose contains one glucose and one fructose.</p>${structures}<p><strong>Worked comparison:</strong> P has many fructose units joined by glycosidic bonds, so it is a polysaccharide. Sucrose has two monosaccharides and one glycosidic bond, so it is a disaccharide. P is not assumed to contain glucose.</p>`,
      prompt:'Which statement describes the repeating units in P?',kind:'choice',
      choices:[['fructose','Fructose units'],['glucose','Glucose units'],['both','Alternating glucose and fructose units']],answer:'fructose',
      hints:['How does the diagram distinguish the individual units from the bonds joining them?'],
      correct:'The supplied structure identifies fructose as the repeated monosaccharide in P.',retry:'Read the labels in the P chain; sucrose is the separate two-unit molecule.',model:'P is made of repeated fructose units.',next:'learn-specificity'
    },
    'learn-specificity': {
      route:'learn',title:'Connect structure to enzyme action',
      intro:`<p>Suppose a purified enzyme K releases fructose from P. In a separate starch test, samples taken after 5 minutes from a K–starch tube and a matched no-enzyme tube both give blue-black iodine results. The iodine test still detects starch and could miss partial breakdown. Starch contains α-glucose units, whereas P contains fructose units with the linkages shown.</p>${structures}<p><strong>Worked explanation:</strong> K’s tertiary structure gives its active site a shape and chemical properties that can bind a region of P. An enzyme–substrate complex can form, and induced fit helps catalyse hydrolysis. The local arrangement in starch may not bind or be positioned for catalysis as effectively. This is a possible molecular explanation, not proof of the exact binding mechanism.</p>`,
      prompt:'Which explanation most directly links an enzyme to substrate specificity?',kind:'choice',
      choices:[['site','The active site can be complementary to a region of P'],['all','Every carbohydrate has the same arrangement because it contains sugar'],['consumed','K must be consumed when it breaks a glycosidic bond']],answer:'site',
      hints:['How might the shape and chemical properties of a binding region affect whether P can bind?'],
      correct:'The active site’s shape and chemical properties can be complementary to a substrate region, allowing an enzyme–substrate complex to form.',retry:'Compare the active site with a substrate region; enzymes are catalysts and are not consumed by the reaction.',model:'The active site can be complementary to a region of P, allowing an enzyme–substrate complex to form.',next:'learn-linkages'
    },
    'learn-linkages': {
      route:'learn',title:'Look beyond the monomer',
      intro:`<p>Here P and Q are hypothetical polymers of fructose. Only the linkage specified in these fragments differs.</p>${comparison}<p>Different links can alter the local arrangement presented to an active site. The same monomer name alone cannot establish that an enzyme acts on both polymers.</p>`,
      prompt:'What can be concluded from the two supplied fragments?',kind:'choice',
      choices:[['links','Both contain fructose, but their glycosidic linkages differ'],['same','K must hydrolyse both at the same rate'],['different','Only P contains fructose']],answer:'links',
      hints:['Compare the names of the units, then compare the bond labels.'],
      correct:'Both contain fructose; P has β(2→1) links and Q has β(2→6) links. Activity still requires evidence.',retry:'Both labels name fructose, but the carbon numbers in their bonds differ. Structure alone does not establish equal activity.',model:'Both contain fructose; their glycosidic linkages differ.',next:'learn-transfer'
    },
    'learn-transfer': {
      route:'learn',title:'Apply the comparison',
      intro:`<p>A different enzyme L hydrolyses polymer Q. No result for P is available.</p>${comparison}`,
      prompt:'Explain why L may act differently on P and Q, and why the information does not establish what happens with P.',kind:'written',
      hints:['Compare the linkages and the active site, then identify the missing observation.'],
      criteria:'Connect the different linkages to active-site interaction and identify the missing test of P.',
      model:'P and Q contain the same monomer but have different glycosidic linkages. The different local arrangements may interact differently with L’s active site, affecting complex formation or catalysis. L has not been tested with P here, so its activity on P cannot be concluded from the Q result alone.',next:null
    },
    'challenge-predict': {
      route:'challenge',title:'Predict with incomplete evidence',
      intro:`<p>Purified enzyme K hydrolyses P. A student predicts that K must hydrolyse Q equally quickly because both contain fructose.</p>${comparison}`,
      prompt:'Evaluate the prediction and propose a comparison that would test it.',kind:'written',
      hints:['The units match, but do the linkages? What must be comparable in an assay?'],
      criteria:'Compare units and links; explain the uncertain prediction and propose a controlled comparison.',
      model:'Both contain fructose but the linkages differ, so the local substrate arrangement may interact differently with K. The P result does not establish Q’s rate. Compare product formation from P and Q with the same purified K, substrate-unit concentration, pH, temperature and time, including no-enzyme controls and repeats.',next:'challenge-data'
    },
    'challenge-data': {
      route:'challenge',title:'Compare the assay results',
      intro:`<p>P and Q are hypothetical fructose polymers with β(2→1) and β(2→6) links respectively; K is a purified enzyme. For each substrate, a simulated assay uses the same volume, fructose-unit concentration, enzyme K amount, pH and temperature. The no-enzyme tubes are otherwise matched. At time zero, adding K does not change the initial fructose amount. The amounts are fructose detected at 5 minutes, including background. One measurement is shown per condition.</p>${table}`,
      prompt:'Subtract the matching no-enzyme result for each substrate. Calculate the net amount per minute over the 5-minute interval, and compare the results.',kind:'written',
      hints:['Subtract the background in each row, then divide by five. This is an average over the interval.'],
      criteria:'Calculate both background-corrected amounts and interval averages; compare them with units.',
      model:'P: 18 − 1 = 17 µmol, or 17 ÷ 5 = 3.4 µmol min⁻¹. Q: 2 − 1 = 1 µmol, or 1 ÷ 5 = 0.2 µmol min⁻¹. Under these assay conditions the corrected interval average is higher for P. These are interval averages, not necessarily initial rates.',next:'challenge-limits'
    },
    'challenge-limits': {
      route:'challenge',title:'Evaluate the claim',
      intro:`<p>P and Q are hypothetical fructose polymers with β(2→1) and β(2→6) links respectively; K is a purified enzyme. A student uses the following simulated results to claim that K can act on P only and that the active site cannot bind Q. Tubes use matched fructose-unit concentration, volume, pH and temperature; the same K amount is added where shown. The no-enzyme controls are otherwise matched. Each value is a single measurement after 5 minutes, including background.</p>${table}`,
      prompt:'Evaluate the claim using the data and explain two limitations of the evidence.',kind:'written',
      hints:['Compare each value with its own no-enzyme control. Can a product assay measure binding directly?'],
      criteria:'Use the background-corrected comparison and distinguish activity, binding and measurement limits.',
      model:'The corrected amount is greater for P (17 µmol) than Q (1 µmol) in this run. The Q result does not show zero activity; its small difference from background needs repeats and uncertainty or detection limits. Product formation does not directly measure binding, and substrate accessibility or other assay conditions may also affect the difference. These data do not prove K cannot bind Q or act on other substrates.',next:'challenge-design'
    },
    'challenge-design': {
      route:'challenge',title:'Strengthen the comparison',
      intro:'<p>A researcher wants to investigate whether purified enzyme K acts differently on two hypothetical fructose polymers: P has β(2→1) links and Q has β(2→6) links. Their preparations may differ in chain length and accessibility. A single endpoint assay has been run.</p>',
      prompt:'Design a stronger comparison and explain how it would improve the interpretation. Include controls, measurements and one remaining limitation.',kind:'written',
      hints:['Think about the enzyme and substrate preparations, changes over time, repeats and background.'],
      criteria:'Control relevant conditions, measure a time course with controls and repeats, and acknowledge a limit.',
      model:'Use the same amount of purified K, matched substrate-unit concentrations and as similar a chain-length distribution as possible, at the same pH and temperature. Measure identified products at several early times with matched no-enzyme controls and independent repeats. Compare background-corrected initial slopes and their variation. Differences in accessibility may remain, and product rates alone still do not reveal the active-site interactions.',next:null
    }
  };
  const previousTask = {'learn-specificity':'learn-structure','learn-linkages':'learn-specificity','learn-transfer':'learn-linkages','challenge-data':'challenge-predict','challenge-limits':'challenge-data','challenge-design':'challenge-limits'};
  const modeMatches = {
    'learn-structure':{challenge:'challenge-predict'},'learn-specificity':{challenge:'challenge-predict'},'learn-linkages':{challenge:'challenge-predict'},'learn-transfer':{challenge:'challenge-data'},
    'challenge-predict':{learn:'learn-linkages'},'challenge-data':{learn:'learn-transfer'},'challenge-limits':{learn:'learn-transfer'},'challenge-design':{learn:'learn-transfer'}
  };
  const pilots = {};
  const sharedMemory = Object.create(null);
  for (const concept of ['polysac','enzymes']) {
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId:`polymer-${concept}`,pageHeadingId:'polymer-heading',topicHref:'#topic-a1',showTopicLink:false,
      storagePrefix:'narajos.alevel.polymer-evidence.v1.',memory:sharedMemory,tasks,previousTask,modeMatches,singleReteach:true,
      routeInfo:{learn:{title:'Learn',description:'Compare unfamiliar carbohydrate structures and connect them to enzyme specificity.',first:'learn-structure'},challenge:{title:'Challenge',description:'Apply the comparison and evaluate enzyme evidence.',first:'challenge-predict'}},
      targetedTeaching:()=>teaching,reteachTarget:()=> 'learn-specificity'
    });
  }
  window.ALevelPolymerEvidence = {
    tasks,
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots, options.concept) ? options.concept : 'polysac';
      const route = options.route === 'challenge' ? 'challenge' : 'learn';
      const id = tasks[options.task]?.route === route ? options.task : route === 'challenge' ? 'challenge-predict' : 'learn-structure';
      host.classList.add('polymer-pilot');
      const unmount = pilots[concept].mount(host,{...options,route,task:id});
      const revise = document.createElement('a'); revise.href=`#lesson-a1-${concept}`; revise.textContent='Revise';
      host.querySelector('.osm-routes a').after(revise);
      return unmount;
    }
  };
})();
