/* AQA Topic 2: specific responses and interpreting antibody evidence. */
(function () {
  'use strict';

  const antigenFigure = window.ALevelCatchupFigures?.render('a2', 'cellmed', 0) || '';
  const bCellFigure = window.ALevelImmunityFigures?.render('a2', 'humoral', 0) || '';
  const responseFigure = window.ALevelImmunityFigures?.render('a2', 'humoral', 2) || '';
  const roles = '<p>An antigen-presenting cell displays a foreign antigen. A helper T cell with a complementary receptor can be activated and divide. Helper T cells stimulate appropriate B cells; the selected B cells divide by mitosis and differentiate into plasma cells and memory cells.</p><p>Plasma cells secrete antibodies. Their antigen-binding sites are complementary to particular antigens. Antibodies can bind, neutralise or agglutinate targets; binding does not itself mean that antibodies directly kill a pathogen.</p>';
  const memory = '<p>Memory B cells specific to an antigen can respond rapidly on later exposure, forming antibody-secreting cells. Compare a later response to the <em>same antigen</em> with the first response; prior exposure to other antigens cannot be assumed.</p><p>Individuals and antigens vary. Antibody concentration, illness and transmission are different measurements; one does not by itself establish the others.</p>';
  const elisa = '<p>In this indirect ELISA, a known antigen is fixed to a well. The patient’s serum is added; matching patient antibodies may bind. A wash removes unbound serum. An enzyme-linked second antibody binds any retained patient antibody. After another wash, substrate is added; enzyme on retained second antibody produces a coloured product.</p><p>A known positive and a no-matching-antibody negative control help interpret the run. A signal supports antibody binding under those assay conditions; without suitable calibration it does not give a precise antibody concentration or establish protection.</p>';
  const evidence = '<p>Compare like measurements and use the correct denominator. A difference between observed percentages describes this sample; without design and uncertainty information it does not establish a cause or statistical significance. Binding, antibody concentration, infection, illness and transmission are distinct outcomes.</p>';
  const table = (caption, headers, rows) => `<div class="immunity-table-scroll" role="region" tabindex="0" aria-label="${caption}"><table class="immunity-table"><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const vaccineTable = table('Simulated vaccine comparison', ['Measure', 'A', 'B'], [
    ['Mean antibody level', '80', '50'],
    ['Infections observed', '12 of 200', '8 of 200']
  ]);

  const tasks = {
    'learn-recognition': {
      route:'learn', title:'Recognise the antigen',
      intro:`<p>A phagocyte can present an antigen from an engulfed pathogen. A helper T cell with a complementary receptor binds to the presented antigen and can be activated.</p><p><strong>Worked example:</strong> an antigen-presenting cell displays antigen P. A helper T cell with a receptor complementary to P can bind and, after activation, divide. It can help stimulate other immune cells; it does not turn into a B cell.</p>${antigenFigure}`,
      prompt:'Which cell can bind the displayed antigen using a complementary receptor?', kind:'choice',
      choices:[['helper','A matching helper T cell'],['red','A red blood cell carrying haemoglobin'],['platelet','A platelet forming a blood clot']], answer:'helper',
      hints:['What must match the displayed antigen for a cell to recognise it?'],
      correct:'A helper T cell with a complementary receptor can bind to the presented antigen and be activated.',
      retry:'Look for the receptor complementary to the displayed antigen, rather than a cell involved in oxygen transport or clotting.',
      model:'A matching helper T cell binds using its complementary receptor.', next:'learn-clone'
    },
    'learn-clone': {
      route:'learn', title:'From B cell to antibodies',
      intro:`<p>A B cell whose surface antibody binds antigen P is selected. With helper T-cell stimulation it divides by mitosis to form a clone. Cells in the clone can differentiate into plasma cells and memory cells.</p><p><strong>Worked example:</strong> plasma cells descended from this B cell secrete antibodies with binding sites complementary to P. Memory cells can contribute to a faster response if P is encountered again.</p>${bCellFigure}`,
      prompt:'Which cell secretes large quantities of antibodies?',kind:'choice',
      choices:[['plasma','Plasma cell'],['memory','Memory B cell'],['phagocyte','Phagocyte']],answer:'plasma',
      hints:['Which B-cell descendant is specialised for secretion, and what is the other descendant’s later role?'],
      correct:'Plasma cells secrete antibodies. Memory cells can respond on later exposure to the same antigen.',
      retry:'One branch secretes antibody now; the other helps a response on later exposure.',
      model:'A plasma cell secretes antibodies. Their antigen-binding sites have a complementary shape to the antigen.',next:'learn-memory'
    },
    'learn-memory': {
      route:'learn', title:'Compare later exposure',
      intro:`<p>The graph illustrates a first and later exposure to the <strong>same antigen</strong>. Memory cells formed after the first exposure can produce a faster secondary response. The diagram is schematic, not measured data.</p>${responseFigure}<p>Imagine a person has memory B cells for antigen P. Assume antigen Q has never been encountered and does not share a recognised binding site with P.</p>`,
      prompt:'Which prediction follows for the antibody responses?',kind:'choice',
      choices:[['specific','P memory cells can respond rapidly; Q needs a first Q-specific response'],['both','The P memory cells must respond equally to Q'],['neither','Neither antigen can trigger an antibody response']],answer:'specific',
      hints:['Would memory cells for P necessarily recognise Q? Consider the stated exposure history.'],
      correct:'P-specific memory can support a faster response to P. The stated assumptions leave Q to trigger a first Q-specific response.',
      retry:'The graph compares repeat exposure to the same antigen, not all possible antigens.',
      model:'P-specific memory cells can respond rapidly to P. With no Q-specific memory and no shared recognised binding site, Q requires a first Q-specific response.',next:'learn-elisa'
    },
    'learn-elisa': {
      route:'learn', title:'Work through an indirect ELISA',
      intro:'<p>This example tests for <strong>patient antibodies</strong>, not antigen in the patient sample.</p><ol><li>Attach known antigen P to the well; add the patient’s serum. Matching antibodies can bind P.</li><li>Wash away unbound serum. Add an enzyme-linked second antibody that binds retained patient antibody.</li><li>Wash again. Add substrate: retained enzyme can produce a coloured product.</li></ol><p><strong>Worked example:</strong> in a simulated run, a known positive control gives colour and a negative control without matching antibody remains colourless. A patient well gives colour. This supports binding of patient antibody to P under these conditions; it does not establish that the patient cannot become ill.</p><p>The separately labelled <a href="#catchup-a2-hiv">sandwich ELISA example</a> captures antigen from a sample; its components are arranged differently.</p>',
      prompt:'Why wash after adding the enzyme-linked second antibody?',kind:'choice',
      choices:[['wash','To reduce signal from unbound enzyme-linked antibody'],['fix','To attach the patient antigen to the well'],['diagnose','To prove the patient is protected from illness']],answer:'wash',
      hints:['What could unbound enzyme still do when substrate is added?'],
      correct:'Unbound enzyme-linked antibody can produce colour even without patient antibody retained in the well. Washing reduces that unwanted signal.',
      retry:'The wash removes unbound material; a colour result alone is not proof of clinical protection.',
      model:'The wash removes unbound enzyme-linked antibody, reducing colour that would otherwise arise without bound patient antibody.',next:'learn-transfer'
    },
    'learn-transfer': {
      route:'learn',title:'Apply the evidence',
      intro:'<p>In a new simulated test, a well is coated with antigen R. Its controls work and a patient sample produces colour after the indirect ELISA. The patient previously received a vaccine containing R.</p>',
      prompt:'Explain what the result supports, how immune memory could contribute on later exposure to R, and one conclusion the result alone cannot establish.',kind:'written',
      hints:['Separate the test result, the role of R-specific memory cells, and an outcome that was not measured.'],
      criteria:'Identify what the signal supports, how R-specific memory can respond, and an outcome not measured.',
      model:'The colour supports binding of patient antibody to R in this assay. If the vaccine formed R-specific memory cells, they could respond rapidly and form antibody-secreting cells on later exposure to R. The signal alone does not establish that the patient will avoid illness or transmission.',next:null
    },
    'challenge-change': {
      route:'challenge', title:'A changed antigen',
      intro:'<p>A simulated pathogen population develops a change in one surface antigen. Antibodies made after a previous exposure bound the original form of that antigen.</p>',
      prompt:'Explain why those antibodies might bind less effectively to the changed antigen, and why this does not prove that all immune protection is lost.',kind:'written',
      hints:['Consider the fit at the binding site, then consider other immune targets or responses.'],
      criteria:'Link antigen change to antibody binding; identify another antigen or immune response that may still contribute.',
      model:'The altered antigenic site may fit existing antibody binding sites less well, reducing binding. Other antigenic sites may remain recognisable, and other immune responses may still contribute, so this change alone does not prove that all protection is lost.',next:'challenge-control'
    },
    'challenge-control': {
      route:'challenge',title:'Interpret a control',
      intro:'<p>In a simulated indirect ELISA, the well contains antigen P. The negative control has no P-binding patient antibodies, but it changes colour after substrate is added. Patient wells were processed in the same run.</p>',
      prompt:'What is the most useful action before interpreting the patient wells?',kind:'choice',
      choices:[['investigate','Investigate the unexpected control signal and repeat with valid controls'],['diagnose','Report every patient as protected because the wells contain antigen'],['exclude','Conclude that none of the patients has antibodies against P']],answer:'investigate',
      hints:['What should happen in the no-matching-antibody control, and what could retained enzyme do?'],
      correct:'The negative control should not give the expected positive signal. Unbound enzyme-linked antibody is one possible cause; investigate and repeat with valid controls.',
      retry:'The failed negative control makes the run uncertain. It cannot establish every patient’s result.',
      model:'Investigate the unexpected negative-control colour, including washing and contamination, and repeat with valid controls before interpreting patient wells.',next:'challenge-vaccines'
    },
    'challenge-vaccines': {
      route:'challenge',title:'Compare antibody and infection evidence',
      intro:`<p>Two groups received different simulated vaccines, A and B. Each group contained 200 people. Mean antibody levels are concentrations in arbitrary units. Exposure, group allocation, variation in antibody concentration and illness severity were not reported.</p>${vaccineTable}`,
      prompt:'Evaluate the claim that vaccine A gives better protection because its mean antibody concentration is higher. Calculate the observed infection percentage for each group.',kind:'written',
      hints:['Divide each infection count by its own group total. Compare those results separately from the antibody means.'],
      criteria:'Calculate both infection percentages; compare these with the antibody levels; identify missing design or uncertainty information.',
      model:'A has a higher mean antibody concentration (80 versus 50 arbitrary units). Observed infection was 12 ÷ 200 × 100 = 6% for A and 8 ÷ 200 × 100 = 4% for B: A is 2 percentage points higher in this sample. The figures do not establish why the groups differ or whether the difference is statistically significant. Exposure, allocation and antibody variation are unreported; neither illness severity nor transmission was measured.',next:'challenge-signal'
    },
    'challenge-signal': {
      route:'challenge',title:'What does a stronger signal mean?',
      intro:'<p>In a simulated indirect ELISA, equally diluted sera X and Y are tested against the same fixed antigen and under the same conditions. Valid controls work. X gives a stronger colour signal than Y; no antibody calibration curve is provided.</p>',
      prompt:'State what the comparison supports and explain two conclusions it cannot establish on its own.',kind:'written',
      hints:['The assay detects binding. Is a colour signal the same as a calibrated concentration or an observed clinical outcome?'],
      criteria:'Explain what the signal supports; identify a limitation about concentration and one about clinical outcomes.',
      model:'X produces more retained signal under these conditions, supporting greater antibody binding to the fixed antigen. Without appropriate calibration the exact antibody concentration is not known, and the result alone does not establish which person is less likely to become ill or transmit infection. Binding characteristics can also influence the signal.',next:null
    }
  };
  const previousTask = {
    'learn-clone':'learn-recognition','learn-memory':'learn-clone','learn-elisa':'learn-memory','learn-transfer':'learn-elisa',
    'challenge-control':'challenge-change','challenge-vaccines':'challenge-control','challenge-signal':'challenge-vaccines'
  };
  const modeMatches = {
    'learn-recognition':{challenge:'challenge-change'},'learn-clone':{challenge:'challenge-change'},
    'learn-memory':{challenge:'challenge-vaccines'},'learn-elisa':{challenge:'challenge-control'},'learn-transfer':{challenge:'challenge-signal'},
    'challenge-change':{learn:'learn-clone'},'challenge-control':{learn:'learn-elisa'},
    'challenge-vaccines':{learn:'learn-memory'},'challenge-signal':{learn:'learn-elisa'}
  };
  const entry = {
    cellmed:{learn:'learn-recognition',challenge:'challenge-change'},
    humoral:{learn:'learn-recognition',challenge:'challenge-change'},
    vaccines:{learn:'learn-memory',challenge:'challenge-change'},
    hiv:{learn:'learn-elisa',challenge:'challenge-control'}
  };
  const pilots = {};
  for (const concept of Object.keys(entry)) {
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId:`immunity-${concept}`,pageHeadingId:'immunity-heading',topicHref:'#topic-a2',showTopicLink:false,
      storagePrefix:'narajos.alevel.immunity-evidence.v1.',tasks,previousTask,modeMatches,singleReteach:true,
      routeInfo:{learn:{title:'Learn',description:'Follow a specific response and interpret antibody evidence.',first:'learn-recognition'},challenge:{title:'Challenge',description:'Apply the mechanisms to unfamiliar evidence.',first:'challenge-change'}},
      targetedTeaching:(_route,id) => id.includes('elisa') || id.includes('control') || id.includes('signal') ? elisa+evidence : id.includes('memory') || id.includes('vaccines') || id.includes('transfer') ? memory+evidence : roles+memory,
      reteachTarget:(id) => id.includes('elisa') || id.includes('control') || id.includes('signal') ? 'learn-elisa' : id.includes('memory') || id.includes('vaccines') || id.includes('transfer') ? 'learn-memory' : 'learn-clone'
    });
  }
  window.ALevelImmunityLearning = {
    tasks,
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots,options.concept) ? options.concept : 'humoral';
      const route = options.route === 'challenge' ? 'challenge' : 'learn';
      const id = tasks[options.task]?.route === route ? options.task : entry[concept][route];
      host.classList.add('immunity-pilot');
      const unmount = pilots[concept].mount(host,{...options,route,task:id});
      const revise = document.createElement('a'); revise.href=`#lesson-a2-${concept}`; revise.textContent='Revise';
      host.querySelector('.osm-routes a').after(revise);
      return unmount;
    }
  };
})();
