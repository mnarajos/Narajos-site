/* Topic 8: connecting recombinant DNA methods to experimental evidence. */
(function () {
  'use strict';
  const fragmentFigure = window.ALevelGeneTechniques?.render('a8','fragments',0) || '';
  const vectorFigure = window.ALevelGeneTechniques?.render('a8','invivo',1) || '';
  const primer = `<figure class="recomb-figure"><figcaption>One primer bound to a template fragment</figcaption><div class="recomb-alignment" role="img" aria-label="Primer: 5 prime C T G A 3 prime, with an arrow pointing right from the 3 prime end. Template: 3 prime G A C T 5 prime. Each base is paired with its complement."><span>Primer:</span><span class="recomb-strand">5′–<span class="recomb-bases">CTGA</span>–3′ →</span><span>Template:</span><span class="recomb-strand">3′–<span class="recomb-bases">GACT</span>–5′</span></div><p>The arrow shows the direction in which the primer is extended. The short sequences are illustrative; practical primers are longer.</p></figure>`;
  const table = (caption,heads,rows) => `<div class="recomb-table-scroll" role="region" tabindex="0" aria-label="${caption}"><table class="recomb-table"><caption>${caption}</caption><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const evidence = `<p>A DNA fragment can be made from mature mRNA using reverse transcriptase, cut from DNA using restriction endonucleases, or synthesised from a known sequence. PCR amplifies a fragment outside cells: two primers bind complementary sequences on opposite template strands, and DNA polymerase extends each primer from its 3′ end towards the target.</p><p>A vector can carry DNA into a host. An antibiotic-resistance marker can select cells carrying that vector under suitable assumptions, but some vectors may lack the intended insert. An insert-specific check, such as sequencing the insert and its junctions, gives different evidence. A suitable promoter and other conditions are needed for expression. Evidence of a protein or its activity must be considered separately from evidence that DNA is present.</p><p>Controls help detect background, contamination and assay failure; repeats show variation. A signal can support an interpretation without identifying a unique cause or mechanism.</p>`;
  const sample = `<p>A hypothetical plant gene G codes for enzyme G. Researchers make a DNA copy from G’s mature mRNA after its introns have been removed. They attempt to insert it into a plasmid with a suitable bacterial promoter. The antibiotic-resistance marker is separate from the insertion site. The starting bacteria are susceptible. For this model assume no contamination, new resistant mutants or susceptible colonies growing near resistant colonies. Results are simulated.</p>`;
  const tasks = {
    'learn-primer': {
      route:'learn',title:'Make and amplify the DNA',
      intro:`<p>A gene machine can make a DNA sequence when its sequence is known. Alternatively, reverse transcriptase can make complementary DNA (cDNA) from mature mRNA, or restriction endonucleases can cut a gene-containing fragment from DNA. If introns have been spliced from a mature eukaryotic mRNA, the cDNA made from it lacks those introns.</p>${fragmentFigure}<p><strong>Worked example:</strong> a PCR primer binds a complementary sequence on a template strand. DNA polymerase adds nucleotides to the primer’s 3′ end. A second primer binds the opposite template strand on the other side of the target, so both extensions point towards it.</p>${primer}`,
      prompt:'Which end of the bound primer is extended by DNA polymerase?',kind:'choice',
      choices:[['three','The primer’s 3′ end'],['five','The primer’s 5′ end'],['template','The 3′ end of the whole template molecule']],answer:'three',
      hints:['Find the end of the primer at the arrow in the worked example.'],
      correct:'DNA polymerase adds nucleotides to the primer’s 3′ end, extending the new strand 5′ to 3′.',retry:'The polymerase extends the primer, not the end of the whole template. Look for the primer’s 3′ label.',model:'DNA polymerase extends the primer from its 3′ end.',next:'learn-vector'
    },
    'learn-vector': {
      route:'learn',title:'Select vector-bearing cells',
      intro:`${sample}<p>The insert and plasmid can be cut to give complementary sticky ends, and DNA ligase joins DNA fragments. The plasmid mixture is added to bacteria. Some plasmids can close without the desired insert.</p>${vectorFigure}<p><strong>Worked comparison:</strong> when bacteria given the plasmid mixture produce colonies on antibiotic agar and a no-plasmid control produces none, the observations support selection of vector-bearing bacteria under the stated assumptions. This resistance marker is not a separate check of the insert.</p>`,
      prompt:'Why include the no-plasmid control alongside bacteria given the plasmid mixture?',kind:'choice',
      choices:[['control','To check whether starting bacteria form colonies under selection without added plasmid'],['insert','To show whether each selected plasmid contains gene G'],['protein','To measure whether selected bacteria produce active enzyme G']],answer:'control',
      hints:['Compare what is added to the control with what is added to the test culture.'],
      correct:'The control checks for growth under selection without the added plasmid in that run. The marker alone does not establish the insert or its expression.',retry:'The no-plasmid control checks for growth without added vector. It does not establish the insert or measure enzyme G.',model:'The no-plasmid control checks whether the starting bacteria form colonies on selective agar without added plasmid. It does not identify an insert or measure protein.',next:'learn-insert'
    },
    'learn-insert': {
      route:'learn',title:'Check the insert',
      intro:`${sample}<p>Researchers isolate a plasmid from a resistant colony. An independent sequencing check reads the full intended insert and both insertion junctions; the sequence and orientation match the reference. Controls for this sequencing check work as intended.</p><p><strong>Worked interpretation:</strong> this supports the presence and orientation of the intended insert in that plasmid. It is stronger than selecting for the plasmid alone. It does not show that the gene was transcribed or that enzyme G was produced.</p>`,
      prompt:'Which conclusion follows from the sequencing check?',kind:'choice',
      choices:[['insert','The tested plasmid contains the intended insert in the stated orientation'],['express','Every cell has produced active enzyme G'],['sequence','The resistance marker alone showed the whole insert sequence']],answer:'insert',
      hints:['What was read by this test, and what was not measured?'],
      correct:'The valid sequencing result supports the intended insert in the tested plasmid; protein production was not measured.',retry:'Distinguish the sequence that was tested from expression or enzyme activity, neither of which was measured.',model:'The tested plasmid contains the intended insert in the stated orientation, within the limits of the sequencing check.',next:'learn-expression'
    },
    'learn-expression': {
      route:'learn',title:'Look for expression',
      intro:`${sample}<p>A colony has a plasmid whose G insert and junctions match the reference in the orientation needed for the promoter. A supplied, validated protein-specific assay gives 18 units for the colony and 2 units for a matched empty-vector culture. One reading from each culture is shown. The assay detects G protein, but does not test its catalytic activity.</p>`,
      prompt:'Interpret the protein results and explain one thing they do not establish.',kind:'written',
      hints:['Compare with the empty-vector background; then distinguish the protein from its activity or the cause of its amount.'],
      criteria:'Use the comparison as evidence of protein production and distinguish it from enzyme function or a unique mechanism.',
      model:'The 18-unit reading is higher than the 2-unit empty-vector background and, with a valid specific assay, supports production of G protein. One reading does not establish the variation. Detecting protein does not establish that it is active, and the comparison alone does not identify the cause of the amount produced.',next:null
    },
    'challenge-evidence': {
      route:'challenge',title:'Join the lines of evidence',
      intro:`${sample}<p>For two resistant colonies, a valid independent sequence check reads the full insert and its junctions. A validated G-protein assay is applied to equal numbers of cells. Each value is one simulated reading; the empty-vector culture is the matched background.</p>${table('Simulated checks on selected colonies',['Culture','Insert check','Protein / units'],[['Empty vector','No G insert','2'],['Colony M','Matches G','18'],['Colony N','Does not match G','3']])}`,
      prompt:'Compare the evidence for M and N. State what the results support and one conclusion that cannot yet be made.',kind:'written',
      hints:['Compare the DNA check separately from the protein reading and its background.'],
      criteria:'Interpret both sequence checks and compare both protein readings with the control; give a justified limit.',
      model:'M has a matching G insert and a protein reading 16 units above the empty-vector value, supporting G protein production in this assay. N was selected for the vector but its insert does not match G; its protein reading is close to background. One reading per culture does not establish variation, enzyme activity or a unique explanation for the difference.',next:'challenge-control'
    },
    'challenge-control': {
      route:'challenge',title:'Diagnose a failed control',
      intro:'<p>Researchers use PCR primers for gene G to check a plasmid sample. A known G-containing positive control gives the expected band. A no-template control contains all PCR reagents, including DNA primers, but no added template DNA; unexpectedly, it also gives a band at the expected position. The sample gives no visible band. Results are simulated.</p>',
      prompt:'Explain why the sample result needs investigation, suggest a possible problem and describe the next check.',kind:'written',
      hints:['The no-template tube should not contain target DNA. What might an unexpected band mean?'],
      criteria:'Use the failed control to limit interpretation; suggest contamination or another assay problem and a controlled repeat.',
      model:'The unexpected no-template band may reflect contamination or a non-specific product. It makes the run unreliable, so the sample’s lack of a visible band should not be treated as proof that G is absent. Repeat with fresh reagents and careful separation, alongside positive, no-template and sample controls; investigate the unexpected product if it recurs.',next:'challenge-compare'
    },
    'challenge-compare': {
      route:'challenge',title:'Compare protein readings',
      intro:`<p>Two simulated bacterial cultures carry plasmids with the same verified G coding sequence and different promoters, R and S. A validated assay measures G protein per equal number of cells; higher readings mean more detected protein. Matched empty-vector background is 2 units. One culture per condition was measured.</p>${table('Simulated G-protein readings',['Culture','Reading / units'],[['Empty vector','2'],['Promoter R','18'],['Promoter S','10']])}`,
      prompt:'Subtract the background and compare R with S. Evaluate the claim that R caused exactly twice as much transcription.',kind:'written',
      hints:['Subtract 2 from each reading. Does a protein assay directly measure transcription?'],
      criteria:'Calculate both corrected readings, compare them and separate detected protein from transcription and causation.',
      model:'R: 18 − 2 = 16 units; S: 10 − 2 = 8 units. R’s corrected reading is twice S’s in this run. The protein assay does not measure transcription directly, and one culture per condition gives no estimate of variation. Differences in plasmid copy number, translation or protein stability could also contribute.',next:'challenge-design'
    },
    'challenge-design': {
      route:'challenge',title:'Test a possible explanation',
      intro:'<p>In a simulated pilot, cultures with promoter R or S carry the same verified G coding sequence. A protein assay suggests a difference, but there was only one culture of each. The plasmid copy number may differ between the cultures.</p>',
      prompt:'Design a comparison that tests whether promoter R increases transcription relative to S. Give controls, measurements and one remaining limitation.',kind:'written',
      hints:['Match the cultures and coding sequence, repeat independently, and measure a product closer to transcription as well as plasmid amount.'],
      criteria:'Propose a controlled comparison, an appropriate RNA measure, a check on plasmid abundance, independent repeats and a limit.',
      model:'Use independently prepared replicate cultures with the same host, growth conditions and verified G sequence, differing in the promoter being compared. Include an empty-vector control and validate each assay. Measure newly made G RNA as an indicator of transcription, check plasmid copy number and compare G protein per cell. A difference in new RNA would support a transcriptional difference, but residual differences in copy number or RNA processing and measurement uncertainty could still affect interpretation.',next:null
    }
  };
  const previousTask={'learn-vector':'learn-primer','learn-insert':'learn-vector','learn-expression':'learn-insert','challenge-control':'challenge-evidence','challenge-compare':'challenge-control','challenge-design':'challenge-compare'};
  const modeMatches={
    'learn-primer':{challenge:'challenge-control'},'learn-vector':{challenge:'challenge-evidence'},'learn-insert':{challenge:'challenge-evidence'},'learn-expression':{challenge:'challenge-compare'},
    'challenge-evidence':{learn:'learn-insert'},'challenge-control':{learn:'learn-primer'},'challenge-compare':{learn:'learn-expression'},'challenge-design':{learn:'learn-expression'}
  };
  const pilots={},sharedMemory=Object.create(null);
  for(const concept of ['fragments','invivo']){
    pilots[concept]=window.NarajosLearningPilot.create({
      practicalId:`recombinant-${concept}`,pageHeadingId:'recombinant-heading',topicHref:'#topic-a8',showTopicLink:false,
      storagePrefix:'narajos.alevel.recombinant-evidence.v1.',memory:sharedMemory,tasks,previousTask,modeMatches,singleReteach:true,
      routeInfo:{learn:{title:'Learn',description:'Connect making DNA, vector selection, insert checks and expression.',first:'learn-primer'},challenge:{title:'Challenge',description:'Interpret controls and distinguish evidence for DNA and protein.',first:'challenge-evidence'}},
      targetedTeaching:()=>evidence,reteachTarget:()=> 'learn-primer'
    });
  }
  window.ALevelRecombinantEvidence={tasks,mount(host,options={}){
    const concept=Object.hasOwn(pilots,options.concept)?options.concept:'fragments';
    const route=options.route==='challenge'?'challenge':'learn';
    const id=tasks[options.task]?.route===route?options.task:route==='challenge'?'challenge-evidence':'learn-primer';
    host.classList.add('recomb-pilot');const unmount=pilots[concept].mount(host,{...options,route,task:id});
    const revise=document.createElement('a');revise.href=`#lesson-a8-${concept}`;revise.textContent='Revise';host.querySelector('.osm-routes a').after(revise);
    return unmount;
  }};
})();
