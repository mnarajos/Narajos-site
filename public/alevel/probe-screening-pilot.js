/* Original Topic 8 DNA-probe learning sequence. Worked examples and data are illustrative. */
(function () {
  'use strict';

  const figure = window.ALevelGeneControlFigures?.render('a8', 'probes', 0) || '';
  const table = (caption, rows) => `<div class="probe-table-scroll" role="region" tabindex="0" aria-label="${caption}"><table class="probe-table"><caption>${caption}</caption><thead><tr><th scope="col">Sample</th><th scope="col">Target signal</th><th scope="col">DNA control</th></tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody></table></div>`;
  const basic = '<p>A labelled, single-stranded DNA probe can bind to a complementary sequence on a separated target strand. A pairs with T and C with G; the two strands align in opposite directions.</p><p>After unbound probe is washed away, its label can be detected. What a signal supports depends on the probe, assay conditions and controls.</p>';
  const controls = '<p>A positive control contains the target sequence and checks that the assay can produce the expected signal. A negative control without that target helps reveal unwanted signal or contamination.</p><p>A sample-specific control for a common DNA sequence can help check that usable DNA from that sample was present. A failed control limits interpretation; no signal alone does not prove the target is absent.</p>';
  const interpretation = '<p>The probe tests a particular sequence under stated conditions. A detected sequence is not by itself a diagnosis, and a negative result for that sequence does not rule out other variants or every cause of the condition.</p>';
  const proportion = '<p>For a detection proportion, use the number detected divided by the number independently known to have the target. Genetic screening with probes can show whether a person has a particular allele; genetic counselling explains what the result means; personalised medicine uses a person’s genotype to choose a treatment.</p>';
  const tasks = {
    'learn-binding': {
      route:'learn', title:'How does a probe find DNA?',
      intro:`<div class="osm-explanation"><div><p>A DNA probe is a short, single-stranded DNA sequence with a detectable label. After the sample DNA strands have been separated, a complementary probe can bind to a target by base pairing. This is <strong>hybridisation</strong>.</p><p><strong>Worked example:</strong> a probe written 5′–ATGC–3′ pairs with a target written 3′–TACG–5′. A pairs with T, C with G, and the strands run in opposite directions. These four bases show only short parts of the strands; a practical assay needs a sufficiently specific probe.</p></div>${figure}</div>`,
      prompt:'Which target fragment is complementary and antiparallel to the probe fragment 5′–AGTC–3′?', kind:'choice',
      choices:[['match','3′–TCAG–5′'],['same','3′–AGTC–5′'],['wrong','3′–ACTG–5′']], answer:'match',
      hints:['Compare each base with the base opposite it: A pairs with T and C pairs with G.'],
      correct:'The bases of 3′–TCAG–5′ pair with 5′–AGTC–3′, and the fragments run in opposite directions.',
      retry:'Check each opposing pair and the 5′ and 3′ labels, then try again.',
      model:'The target fragment is 3′–TCAG–5′. Each base pairs with its complement in the oppositely directed strand.', next:'learn-signal'
    },
    'learn-signal': {
      route:'learn', title:'From binding to a signal',
      intro:'<p>The probe is added to the separated sample DNA. After it has had time to bind, the sample is washed to remove unbound probe. The label on probe that remains can be detected.</p><p><strong>Worked example:</strong> a valid reference containing the target gives a signal. Under the same stated conditions, signal from a sample supports binding to a matching sequence; it does not by itself establish a diagnosis.</p>',
      prompt:'What does the wash help distinguish?', kind:'choice', choices:[['bound','Label on bound probe from label on probe that did not bind'],['dna','A target gene from every other gene without using a probe'],['risk','A harmless variant from every disease-causing variant']], answer:'bound',
      hints:['Some labelled probe remains free after the binding step. What must be removed before the signal is read?'],
      correct:'Washing removes unbound probe so that retained label can be interpreted as probe remaining with the sample.',
      retry:'The wash acts on probe that has not remained bound; it does not decide whether a variant causes disease.',
      model:'The wash reduces signal from free probe. Under suitable assay conditions, retained label can be associated with probe remaining on the sample.', next:'learn-control'
    },
    'learn-control': {
      route:'learn', title:'Use controls before deciding',
      intro:`<p>A positive control is known to contain the target; a negative control lacks it. The common-DNA control tests a separate sequence expected in each usable sample. These are simulated results.</p>${table('Illustrative probe test', [['Positive control','Signal','Signal'],['Negative control','No signal','Signal'],['Sample R','No signal','No signal']])}`,
      prompt:'What is the best interpretation of sample R?',kind:'choice', choices:[['invalid','Its target result is uncertain because the sample control failed'],['absent','The target is definitely absent and the sample is otherwise reliable'],['present','The target is definitely present because the positive control worked']], answer:'invalid',
      hints:['Look at the control for sample R, not just the separate positive control.'],
      correct:'The common-DNA control for R gave no signal. An issue with that sample or its processing may explain the missing target signal.',
      retry:'A working positive control does not establish that usable DNA was present in every individual sample.',
      model:'Do not interpret R as target-negative yet: its common-DNA control also failed. Recheck the sample and repeat the assay.',next:'learn-interpret'
    },
    'learn-interpret': {
      route:'learn', title:'Interpret the finding',
      intro:'<p>A laboratory tests for one specified DNA variant linked to a condition. Its controls work and the variant is not detected in a person’s sample. The test does not examine every possible variant or every possible cause of the condition.</p>',
      prompt:'Explain what this result supports and why it cannot establish that the person has no risk of the condition.',kind:'written',
      hints:['Separate the particular sequence tested from all other possible variants and other influences.'],
      criteria:'State that this named variant was not detected under the assay conditions; recognise that other variants or other causes were not ruled out; avoid presenting a negative screen as a guarantee of no risk.',
      model:'The named variant was not detected in the sample under these conditions. Other variants or non-genetic factors can still affect risk, so this result does not establish that risk is zero.',next:null
    },
    'challenge-controls': {
      route:'challenge', title:'A missing signal',
      intro:`<p>A probe tests for variant P; a separate common-DNA probe tests each sample. The reference controls work. The values are simulated.</p>${table('Results for two samples', [['P control','Signal','Signal'],['No-P control','No signal','Signal'],['Sample L','No signal','Signal'],['Sample M','No signal','No signal']])}`,
      prompt:'Which result needs checking before interpreting a lack of P signal?',kind:'choice',choices:[['m','Sample M, because its common-DNA control failed'],['l','Sample L, because every absence of P signal proves failure'],['ref','Both references, because one gives no P signal']],answer:'m',
      hints:['Compare each sample’s result with its own common-DNA control.'],
      correct:'Sample M has no common-DNA signal, so its missing P signal cannot be interpreted confidently.',
      retry:'A no-P reference should not give a P signal. Look for a sample whose own common-DNA control also failed.',
      model:'Sample M needs checking: the failed common-DNA control leaves sample quality or processing in doubt.',next:'challenge-method'
    },
    'challenge-method': {
      route:'challenge', title:'Investigate an unexpected result',
      intro:'<p>A reference known to contain variant P gives no probe signal. The sample handling, probe and detector were used in the same run. A sample tested alongside it also gives no P signal.</p>',
      prompt:'What is the most useful next step before reporting the sample as negative?',kind:'choice',choices:[['repeat','Investigate the failed reference and repeat with valid controls'],['report','Report the sample as negative because no signal was seen'],['exclude','Conclude that variant P does not exist in either sample']],answer:'repeat',
      hints:['What did the reference with a known target fail to show?'],
      correct:'The positive reference failed. Investigate the assay and repeat with controls that work before interpreting the sample.',
      retry:'The known-target reference should produce a signal; without it the run cannot establish why the sample lacks a signal.',
      model:'Investigate the failed known-target reference and repeat the test. No P signal in the sample could reflect an assay problem.',next:'challenge-design'
    },
    'challenge-rate': {
      route:'challenge',title:'Choose the denominator',
      intro:'<p>In a simulated validation set, an independent method establishes that 40 samples contain the target. The probe test gives a signal for 36 of them. Other samples are tested too.</p>',
      prompt:'What percentage of the 40 known target-containing samples gave a signal? Enter a number.',kind:'number',answer:90,tolerance:0.05,unitLabel:'%',
      hints:['Divide the detected target-containing samples by all samples independently known to contain the target, then multiply by 100.'],
      correct:'⟦36|40⟧ × 100% = 90%. This describes detection among the target-containing samples in this validation set.',
      retry:'Use 40, the number independently known to contain the target, as the denominator.',
      model:'⟦36|40⟧ × 100% = 90%. The other four target-containing samples were not detected in this set.',next:'challenge-counsel'
    },
    'challenge-design': {
      route:'challenge',title:'Making a probe',
      intro:'<p>Scientists want to make a DNA probe to screen people for the sickle-cell allele of the β-globin gene.</p>',
      prompt:'What must they know before they can make the probe?',kind:'choice',choices:[['seq','The base sequence of the sickle-cell allele'],['protein','The amino acid sequence of normal haemoglobin only'],['chrom','The number of chromosomes in the cell'],['gel','The size of the DNA fragments on a gel']],answer:'seq',
      hints:['A probe binds by complementary base pairing.'],
      correct:'A probe must be complementary to part of the allele, so its base sequence must be known.',
      retry:'The probe binds to DNA by base pairing.',
      model:'The base sequence of the allele.',next:'challenge-rate'
    },
    'challenge-counsel': {
      route:'challenge',title:'Genetic counselling',
      intro:'<p>A woman is screened with a DNA probe for a harmful allele of the <i>BRCA1</i> gene. The result is positive. Women with this allele have a greatly increased risk of developing breast cancer, but not all of them develop it.</p>',
      prompt:'Which statement should a genetic counsellor give her?',kind:'choice',choices:[['risk','She has a higher risk, and the counsellor can explain options such as more frequent screening'],['certain','She will certainly develop breast cancer'],['none','The result means nothing, because the allele is recessive'],['children','None of her children can inherit the allele']],answer:'risk',
      hints:['The passage says “not all of them develop it”.'],
      correct:'A positive result shows an increased risk, not certainty. Counselling explains the result and the options, such as earlier or more frequent screening.',
      retry:'Read the last sentence of the passage again.',
      model:'An increased risk, with options explained.',next:'challenge-personal'
    },
    'challenge-personal': {
      route:'challenge',title:'Personalised medicine',
      intro:'<p>Clopidogrel is a drug that reduces the risk of blood clots. It is inactive until an enzyme in the liver converts it into its active form. Some people have an allele that codes for a less active form of this enzyme.</p>',
      prompt:'Explain how screening patients with a DNA probe for this allele could improve their treatment. (2 marks)',kind:'written',
      hints:['What happens to clopidogrel in people with the allele?'],
      criteria:'<p>Mark points:</p><ul><li>People with the allele convert less clopidogrel to its active form, so the drug is less effective for them.</li><li>A positive result means a treatment that does not depend on this activation step may be chosen.</li></ul>',
      model:'In people with the allele, less clopidogrel is converted into its active form, so it works less well. If the probe detects the allele, the result can help a clinician consider a drug that does not rely on the same activation step.',next:'challenge-negative-screen'
    },
    'challenge-negative-screen': {
      route:'challenge',title:'Evaluate the claim',
      intro:'<p>Another woman is screened with the same <i>BRCA1</i> probe. There is no probe signal, and all controls worked.</p>',
      prompt:'She says: “This result means I will not develop breast cancer.” Evaluate her conclusion. (3 marks)',kind:'written',
      hints:['What does the probe test for, and what else affects the risk of cancer?'],
      criteria:'<p>Mark points:</p><ul><li>The controls worked and the screened sequence was not detected. A negative result does not guarantee that the sequence is absent.</li><li>The probe tests a specific sequence. She could have a different harmful allele of <i>BRCA1</i> or of another gene.</li><li>Breast cancer risk also depends on factors such as age or environment, so this result cannot rule out breast cancer.</li></ul>',
      model:'The test did not detect the specific sequence. Even with working controls, a false negative is possible. The probe does not check for other variants of BRCA1 or in other genes. Breast cancer risk also depends on other factors, so this result cannot rule it out.',next:null
    },
    'challenge-evidence': {
      route:'challenge',title:'What can the screen tell us?',
      intro:'<p>In a separate simulated study, an independent comparison classifies 200 samples for variant P. The probe test gives a signal for 18 of the 20 samples known to contain P, and for 9 of the 180 known not to contain P. Assume the controls worked.</p>',
      prompt:'Calculate the percentage of probe-positive results that came from samples known to contain P. Explain one limit on applying that percentage to a different population.',kind:'written',
      hints:['Count all positive probe results before calculating the proportion; consider whether the other population has the same proportion with P.'],
      criteria:'Add 18 true-positive and 9 false-positive results to obtain 27 positives; calculate ⟦18|27⟧ × 100% ≈ 66.7%; explain that a different prevalence or test conditions can change the proportion among positive results. Do not treat the result as a diagnosis.',
      model:'There are 18 + 9 = 27 positive results. Of these, 18 came from samples known to contain P: ⟦18|27⟧ × 100% ≈ 66.7%. The proportion may differ if the frequency of P or assay performance differs in another population; a signal alone is not a diagnosis.',next:null
    }
  };
  const previousTask = {'learn-signal':'learn-binding','learn-control':'learn-signal','learn-interpret':'learn-control','challenge-method':'challenge-controls','challenge-design':'challenge-method','challenge-rate':'challenge-design','challenge-counsel':'challenge-rate','challenge-personal':'challenge-counsel','challenge-negative-screen':'challenge-personal','challenge-evidence':'challenge-rate'};
  const routeInfo = {
    learn:{title:'Learn',description:'Follow a probe from base pairing to a cautious interpretation.',first:'learn-binding'},
    challenge:{title:'Challenge',description:'Use controls and evidence to interpret a screening result.',first:'challenge-controls'}
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId:'theory-a8-probes', pageHeadingId:'probe-screening-heading', topicHref:'#topic-a8', showTopicLink:false, singleReteach:true,
    storagePrefix:'narajos.probe-screening.pilot.v1.', tasks, previousTask, routeInfo,
    targetedTeaching:(route,id) => ['challenge-design','challenge-rate','challenge-counsel','challenge-personal','challenge-negative-screen','challenge-evidence'].includes(id) ? proportion+interpretation : id==='learn-control'||id==='challenge-controls'||id==='challenge-method' ? controls : basic+interpretation,
    reteachTarget:(id) => ['challenge-design','challenge-rate','challenge-counsel','challenge-personal','challenge-negative-screen','challenge-evidence'].includes(id) ? 'learn-interpret' : id==='challenge-controls'||id==='challenge-method' ? 'learn-control' : 'learn-binding'
  });
  window.ALevelProbePilot = {
    tasks,
    mount(host, options) {
      host.classList.add('probe-pilot');
      const stop = pilot.mount(host, options);
      const nav = host.querySelector('.osm-routes');
      const revise = document.createElement('a');
      revise.href = '#lesson-a8-probes'; revise.textContent = 'Revise';
      nav.insertBefore(revise, nav.querySelector('a:nth-child(2)'));
      return stop;
    }
  };
})();
