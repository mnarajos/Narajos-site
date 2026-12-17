/* AQA Topic 2: specific responses and interpreting antibody evidence. */
(function () {
  'use strict';

  const antigenFigure = window.ALevelCatchupFigures?.render('a2', 'cellmed', 0) || '';
  const bCellFigure = window.ALevelImmunityFigures?.render('a2', 'humoral', 0) || '';
  const responseFigure = window.ALevelImmunityFigures?.render('a2', 'humoral', 2) || '';
  const roles = '<p>An antigen-presenting cell displays a foreign antigen. A helper T cell with a complementary receptor can be activated and divide. Helper T cells stimulate appropriate B cells; the selected B cells divide by mitosis and differentiate into plasma cells and memory cells.</p><p>Plasma cells secrete antibodies. Their antigen-binding sites are complementary to particular antigens. Antibodies can bind, neutralise or agglutinate targets; binding does not itself mean that antibodies directly kill a pathogen.</p>';
  const memory = '<p>Memory B cells specific to an antigen can respond rapidly on later exposure, dividing and differentiating to form antibody-secreting plasma cells. Compare a later response to the <em>same antigen</em> with the first response; prior exposure to other antigens cannot be assumed.</p><p>Individuals and antigens vary. Antibody concentration, illness and transmission are different measurements; one does not by itself establish the others.</p>';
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
      retry:'Which cell has a receptor that could match the displayed antigen?',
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
      intro:`${memory}${responseFigure}<p>Imagine a person has memory B cells for antigen P. Assume antigen Q has never been encountered and does not share a recognised binding site with P.</p>`,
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
      retry:'Consider what can happen to unbound enzyme-linked antibody before substrate is added.',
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
  const hivStructure = window.ALevelGuidedFigures?.render('hiv', 0) || '';
  const hivCycle = window.ALevelGuidedFigures?.render('hiv', 1) || '';
  const indirectFigure = window.ALevelGuidedFigures?.render('hiv', 2) || '';
  const drugFigure = window.ALevelAntibodyDrug?.render('a2', 'hiv', 2) || '';
  const medicineTasks = {
    'learn-specificity': {
      route:'learn', title:'How can an antibody find its target?',
      intro:'<p>Monoclonal antibodies have the same antigen-binding sites because they come from one clone. A site binds a complementary region of an antigen. In a pregnancy test, antibodies bind the hormone hCG. A visible test line indicates hCG was detected if the control shows that the test ran.</p>',
      prompt:'Why can the test detect hCG among other molecules in urine?',kind:'choice',
      choices:[['shape','Its antibody binding sites are complementary to part of hCG'],['size','Its antibodies separate hCG from other molecules by size'],['enzyme','Its antibodies break hCG down to produce the line']],
      answer:'shape',hints:['Which property lets antibodies distinguish two molecules of similar size?'],
      correct:'The test depends on specific binding between hCG and a complementary antibody binding site.',
      retry:'Distinguish detecting a molecule by binding from separating it by size or breaking it down.',
      model:'The binding sites are complementary to a region of hCG.',next:'learn-targeting'
    },
    'learn-targeting': {
      route:'learn',title:'Target a drug to a cell',
      intro:`<p>A drug can be attached to an antibody whose binding site is complementary to an antigen on target cells. The antibody carries the drug towards cells displaying that antigen. If healthy cells also display it, they may be affected.</p>${drugFigure}<p><strong>Worked example:</strong> cell type A has antigen X on its surface. Cell type B lacks X. An antibody that recognises X can bind to A and carry its attached drug there.</p>`,
      prompt:'A trial drug is attached to an antibody for antigen Y. Both tumour cells and some healthy cells display Y. Explain why these healthy cells could be affected.',kind:'written',
      hints:['Trace where the carrier can bind before considering where the drug can act.'],
      criteria:'Link the antigen on healthy cells to complementary binding and possible drug delivery.',
      model:'The antibody can bind antigen Y on these healthy cells as well as on tumour cells. It can therefore deliver the attached drug to both types of cell.',next:'learn-elisa'
    },
    'learn-elisa': {...tasks['learn-elisa'],
      intro:`<p>In this indirect ELISA, <strong>patient antibodies</strong> are the target. A known antigen is fixed to a well. Matching patient antibodies bind it. After a wash, an enzyme-linked second antibody binds the retained patient antibodies. After another wash, retained enzyme converts substrate into a coloured product.</p>${indirectFigure}<p><strong>Worked example:</strong> a known positive control gives colour and a negative control without matching antibody stays colourless. Colour in a patient well then supports antibody binding under the assay conditions.</p><p>A <a href="#catchup-a2-hiv">sandwich ELISA example</a> uses a different arrangement to detect antigen.</p>`,
      next:'learn-controls'
    },
    'learn-controls': {
      route:'learn', title:'Compare the controls and sample',
      intro:'<p>A simulated indirect ELISA gives colour in the patient well and in the known positive control. The negative control, which contains no matching antibody, also gives colour.</p>',
      prompt:'Can this run establish that the patient sample contains matching antibody? Explain your reasoning and give one possible cause of the control result.',kind:'written',
      hints:['Which well should stay colourless if colour requires the antibody being tested for?'],
      criteria:'Use the negative control to judge the patient result and give a plausible cause of unwanted signal.',
      model:'The run cannot distinguish a specific patient signal from unwanted signal. The negative control shows colour can develop without matching antibody. For example, unbound enzyme-linked antibody left after an incomplete wash could produce colour.',next:'learn-ethics'
    },
    'learn-ethics': {
      route:'learn', title:'Weigh the benefits and risks',
      intro:'<p>Some methods used to develop monoclonal antibodies involve immunising animals. This raises animal-welfare questions, including whether alternatives could replace or reduce animal use. Before testing a treatment in people, researchers also need evidence on likely benefit and risk, independent ethical review and informed consent.</p><p>Specific binding can make diagnosis or treatment more targeted. Evidence about test errors, side effects and effectiveness is still needed.</p>',
      prompt:'Researchers plan to test an antibody-linked treatment. What evidence would help an ethics committee weigh the case for a trial? Give one potential benefit and one risk linked to this treatment.',kind:'written',
      hints:['Connect a possible benefit and a possible harm to where the antibody binds or where the drug acts.'],
      criteria:'Connect a potential benefit and a plausible risk to the proposed treatment. State evidence that could inform the decision.',
      model:'Delivery to cells with the target antigen could concentrate the drug in a tumour. Binding could also deliver drug to healthy cells displaying the antigen. Evidence about where the antigen occurs and which cells are damaged could help the committee weigh benefit against risk.',next:null
    }
  };
  const hivCoreTasks = {
    'learn-hiv-structure': {
      route:'learn',title:'How does HIV enter and copy itself?',
      intro:`<p>HIV carries RNA and reverse transcriptase inside a protein capsid. Attachment proteins project from its lipid envelope. Their shape allows them to bind to receptors on helper T cells. The genetic material and enzymes then enter the cell.</p>${hivStructure}<p>Reverse transcriptase makes DNA using viral RNA as a template. The DNA joins the host cell’s DNA. The host makes viral RNA and proteins, which assemble into new virus particles.</p>`,
      prompt:'A change prevents an HIV attachment protein binding the helper T cell. Which event is affected first?',kind:'choice',
      choices:[['entry','Entry of viral material into the cell'],['copy','Copying viral RNA into DNA after entry'],['assembly','Assembly of new particles after proteins are made']],
      answer:'entry',hints:['Locate the attachment proteins in the diagram and trace the first event that needs them.'],
      correct:'Binding happens before entry. Without attachment, viral material is less likely to enter this cell.',
      retry:'Trace the events in order. Copying and assembly take place after entry.',
      model:'Attachment is needed before viral contents can enter the helper T cell.',next:'learn-hiv-drug'
    },
    'learn-hiv-drug': {
      route:'learn',title:'Distinguish viruses from bacteria',
      intro:`<p>HIV has no murein cell wall or ribosomes of its own. A drug that interferes with murein wall formation can affect certain bacteria, but HIV has no such target. Antiviral treatments can interfere with steps in a virus’s replication instead.</p>${hivCycle}<p><strong>Worked example:</strong> if reverse transcriptase is inhibited after entry, less viral DNA is made. Less viral DNA can join the host’s DNA, so fewer new virus particles are likely to be made.</p>`,
      prompt:'Would an antibiotic that binds bacterial ribosomes be expected to prevent HIV copying itself? Explain.',kind:'written',
      hints:['Trace which structures belong to bacteria, the virus and its host cell.'],
      criteria:'Identify the drug target and explain why HIV has no such target of its own.',
      model:'No. The antibiotic targets bacterial ribosomes. HIV has no ribosomes of its own and relies on the host cell’s machinery to make proteins.',next:'learn-hiv-immunity'
    },
    'learn-hiv-immunity': {
      route:'learn',title:'Explain the loss of immune protection',
      intro:'<p>HIV infection and AIDS describe different things. HIV can be present before severe immune damage develops. Without effective treatment, the loss of helper T cells can outpace their replacement. With fewer signals from these cells, B-cell and cytotoxic T-cell responses can weaken. In advanced HIV infection, severe immune suppression raises the risk of opportunistic infections and some cancers.</p><p>In one fictional case, a person’s HIV tests remain positive, but during treatment their helper T-cell count rises. A second person with advanced HIV infection has a much lower count.</p>',
      prompt:'Explain why the second person may be more vulnerable to other infections. Why is an HIV-positive result alone insufficient to tell which person has advanced immune damage?',kind:'written',
      hints:['Separate the presence of the virus from its effects on the cells that coordinate immune responses.'],
      criteria:'Connect helper T-cell loss to weaker immune responses and distinguish infection from its stage.',
      model:'With fewer helper T cells, fewer B cells and cytotoxic T cells may be stimulated. The resulting weaker responses make other infections more likely. A positive HIV result shows infection in this example, but it does not measure helper T-cell loss or establish the stage of infection.',next:null
    }
  };
  /* Lesson-scoped Challenge sequences (16 December 2026). Each uses only its own
     lesson, earlier Topic 2 lessons and GCSE knowledge: T lymphocytes has no
     antibodies, memory cells or ELISA; B lymphocytes has no vaccines; Vaccines may
     use everything before it. The original four evidence tasks stay with HIV, where
     ELISA is taught. */
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const ciclosporinTable = table('Simulated results one year after a kidney transplant: number of patients out of 100 in each group', ['Group', 'Kidney rejected', 'Serious infection'], [
    ['No ciclosporin', '48', '10'],
    ['Ciclosporin', '15', '30']
  ]);
  const antibodyTable = table('Simulated antibody concentration in one person / arbitrary units, after a first exposure and a second exposure one year later', ['Day', 'First', 'Second'], [
    ['0', '0', '2'], ['7', '5', '600'], ['14', '40', '450'], ['21', '20', '300'], ['28', '8', '200']
  ]);
  const measlesTable = table('Simulated measles cases in one country', ['Vaccination coverage', 'Measles cases per year'], [
    ['60%', '12 000'], ['95%', '300']
  ]);
  const cellmedTeaching = '<p>After phagocytosis, a phagocyte presents the pathogen’s antigens on its cell-surface membrane: it is an <b>antigen-presenting cell</b>. A <b>helper T cell</b> with a complementary receptor protein binds to the presented antigen and is stimulated to divide by <b>mitosis</b>, forming many helper T cells with the same receptor.</p><p>Helper T cells stimulate <b>cytotoxic T cells</b>, which kill infected cells; <b>B cells</b>, which divide and become plasma cells that secrete antibodies; and phagocytes. Body cells infected by a virus, and cells from another person, display antigens that T cells can recognise as non-self.</p>';
  const humoralTeaching = '<p><b>Clonal selection:</b> only the B cell with an antibody on its surface complementary to the antigen is selected. Stimulated by a helper T cell, it divides by mitosis to form a clone of <b>plasma cells</b> and <b>memory cells</b>. Plasma cells secrete antibodies.</p><p>An antibody is a protein of four polypeptide chains, with a <b>variable region</b> forming two antigen-binding sites and a constant region. Antibodies bind antigens to form antigen–antibody complexes and cause <b>agglutination</b>. A pathogen with several antigens selects several clones: a polyclonal response.</p><p>In the <b>secondary response</b>, memory cells divide rapidly into plasma cells, so more antibodies are made, more quickly.</p>';
  const vaccinesTeaching = '<p>A vaccine contains <b>antigens</b>, for example on dead or weakened pathogens. It stimulates a primary response and the formation of <b>memory cells</b>, so a later infection meets a rapid secondary response. This is <b>active immunity</b>.</p><p><b>Passive immunity</b>: antibodies are given (across the placenta, in breast milk or by injection). Protection is immediate but temporary: no memory cells are made and the antibodies are broken down.</p><p><b>Herd immunity</b>: when most people are immune, transmission falls, indirectly protecting people who are not immune. If a pathogen’s antigens change (antigenic variability), existing memory cells and antibodies may no longer be complementary.</p>';

  const challengeSets = {
    cellmed: {
      'cm-infected': {
        route:'challenge', title:'Which cell is attacked?',
        intro:'<p>Influenza virus infects epithelial cells lining the airways. An infected cell displays viral antigens on its cell-surface membrane. Uninfected cells nearby do not.</p>',
        prompt:'Why does a cytotoxic T cell kill an infected epithelial cell but not an uninfected one?', kind:'choice',
        choices:[['antigen','Only the infected cell displays a viral antigen complementary to the T cell’s receptor'],['noantigen','Uninfected cells have no antigens on their surface'],['engulf','The T cell has engulfed the virus, so it recognises the infected cell'],['antibody','Antibodies on uninfected cells block the T cell']],
        answer:'antigen', hints:['What does the infected cell display that the uninfected cell does not?'],
        correct:'The receptor on the cytotoxic T cell is complementary to the viral antigen, which only infected cells display. Uninfected cells still have their own (self) antigens.', retry:'All body cells have antigens on their surface. Which antigen is only on the infected cell?',
        model:'Only the infected cell displays a viral (non-self) antigen complementary to the T cell’s receptor.', next:'cm-divide'
      },
      'cm-divide': {
        route:'challenge', title:'After binding',
        intro:'<p>A phagocyte engulfs influenza virus and presents its antigens. A helper T cell with a complementary receptor protein binds to the presented antigen.</p>',
        prompt:'What happens to this helper T cell next?', kind:'choice',
        choices:[['mitosis','It divides by mitosis to form many helper T cells with the same receptor'],['bcell','It differentiates into a B cell'],['antibody','It secretes antibodies against the virus'],['engulf','It engulfs the antigen-presenting cell']],
        answer:'mitosis', hints:['How does one selected cell become many cells with the same receptor?'],
        correct:'The helper T cell is stimulated to divide by mitosis, forming a clone with the same complementary receptor.', retry:'T cells do not secrete antibodies or become B cells. How does one cell become many identical cells?',
        model:'It is stimulated to divide by mitosis, forming many helper T cells with the same receptor.', next:'cm-rounds'
      },
      'cm-rounds': {
        route:'challenge', title:'How many divisions?',
        intro:'<p>Researchers counted helper T cells specific to one influenza antigen in a sample of blood. The results are simulated.</p>'+table('Helper T cells specific to one influenza antigen', ['Day after infection', 'Cells per µL of blood'], [['0', '50'], ['7', '3200']]),
        prompt:'Assume every cell divided into two at the same rate and no cells died. How many rounds of mitosis took place between day 0 and day 7?', kind:'number', answer:6, tolerance:0,
        hints:['How many times larger is 3200 than 50? Then: how many doublings give that factor?'],
        correct:'3200 ÷ 50 = 64, and 2⁶ = 64, so there were 6 rounds of mitosis.', retry:'Work out the factor of increase first, then the power of 2 that gives it.',
        model:'6: 3200 ÷ 50 = 64 = 2⁶.', next:'cm-explain'
      },
      'cm-explain': {
        route:'challenge', title:'Explain the increase',
        intro:'<p>The number of helper T cells specific to this influenza antigen rose only after the virus entered the body.</p>',
        prompt:'Explain why. (3 marks)', kind:'written',
        hints:['Start with the phagocyte. Then: which helper T cells bind, and what do they do?'],
        criteria:marks(['A phagocyte engulfs the virus and presents its antigens / becomes an antigen-presenting cell.','Only helper T cells with a receptor complementary to the antigen bind (are selected).','These helper T cells are stimulated to divide by mitosis (forming a clone).']) + '<p>Ignore “T cells make antibodies”.</p>',
        model:'A phagocyte engulfs the virus and presents its antigens on its surface. Only helper T cells with a receptor complementary to this antigen bind to it. They are stimulated to divide by mitosis, so their number increases.', next:'cm-score'
      },
      'cm-score': {
        route:'challenge', title:'Which answer scores more?',
        intro:'<p>Two students described the role of helper T cells.</p><p><strong>Answer 1:</strong> “Helper T cells make antibodies that destroy the virus.”</p><p><strong>Answer 2:</strong> “Helper T cells stimulate cytotoxic T cells, which kill infected cells, and stimulate B cells to divide into plasma cells that secrete antibodies.”</p>',
        prompt:'Which is the best judgement?', kind:'choice',
        choices:[['two','Answer 2 scores more, because helper T cells do not make antibodies; they stimulate other cells'],['one','Answer 1 scores more, because antibodies are what destroy the virus'],['same','They score the same, because both link T cells to antibodies'],['neither','Neither scores, because only cytotoxic T cells respond to viruses']],
        answer:'two', hints:['Which cells secrete antibodies?'],
        correct:'Plasma cells secrete antibodies. Helper T cells stimulate cytotoxic T cells, B cells and phagocytes.', retry:'Check which cell actually secretes antibodies.',
        model:'Answer 2: helper T cells do not make antibodies; they stimulate cytotoxic T cells, B cells and phagocytes.', next:'cm-transplant'
      },
      'cm-transplant': {
        route:'challenge', title:'A transplanted kidney',
        intro:'<p>A patient receives a kidney from an unrelated donor. Weeks later, cytotoxic T cells are found attacking cells of the transplanted kidney.</p>',
        prompt:'Suggest why the patient’s T cells attack the donor kidney. (3 marks)', kind:'written',
        hints:['What is different about the surface of the donor’s cells? Then follow the cellular response.'],
        criteria:marks(['The donor’s cells have different proteins / antigens on their surface, recognised as non-self / foreign.','Helper T cells with complementary receptors bind to these (presented) antigens and divide by mitosis.','Helper T cells stimulate cytotoxic T cells, which kill the donor cells.']),
        model:'The donor’s cells have different proteins (antigens) on their surface, which are recognised as non-self. Helper T cells with complementary receptors bind to these antigens and divide. They stimulate cytotoxic T cells, which kill the donor kidney cells.', next:'cm-rate'
      },
      'cm-rate': {
        route:'challenge', title:'Read the trial',
        intro:`<p>Ciclosporin is a drug given to transplant patients. It reduces the activation and division of helper T cells. The results below are simulated.</p>${ciclosporinTable}`,
        prompt:'By how many percentage points did ciclosporin reduce kidney rejection?', unitLabel:'percentage points', kind:'number', answer:33, tolerance:0,
        hints:['Each group has 100 patients, so each number is already a percentage.'],
        correct:'48% − 15% = 33 percentage points.', retry:'Subtract the rejection percentage with ciclosporin from the percentage without it.',
        model:'33 percentage points (48% − 15%).', next:'cm-evaluate'
      },
      'cm-evaluate': {
        route:'challenge', title:'Evaluate the claim',
        intro:`${ciclosporinTable}<p>A student concludes: “Every transplant patient should be given ciclosporin.”</p>`,
        prompt:'Use the data and your knowledge of helper T cells to evaluate this conclusion. (4 marks)', kind:'written',
        hints:['What does ciclosporin reduce? What else do helper T cells do?'],
        criteria:marks(['For: rejection fell from 48% to 15% / by 33 percentage points.','Explanation: fewer helper T cells divide, so fewer cytotoxic T cells are stimulated to kill donor cells.','Against: serious infections rose from 10% to 30%.','Explanation: fewer helper T cells, so less stimulation of cytotoxic T cells, B cells and phagocytes against pathogens.','Against: simulated data / one trial / no repeats or statistical test.']) + '<p>Any four, including at least one point for and one against.</p>',
        model:'Ciclosporin reduced rejection from 48% to 15%, because fewer helper T cells divide and stimulate cytotoxic T cells to kill donor cells. But serious infections rose from 10% to 30%, because helper T cells also stimulate cytotoxic T cells, B cells and phagocytes against pathogens. The data are simulated from one trial, so the benefit must be weighed against the infection risk for each patient.', next:null
      }
    },
    humoral: {
      'hu-variable': {
        route:'challenge', title:'Different antibodies',
        intro:'<p>Plasma cells from two different clones secrete antibodies against two different antigens.</p>',
        prompt:'Which part of the antibody molecule differs between the two types of antibody?', kind:'choice',
        choices:[['variable','The variable region, which forms the antigen-binding sites'],['constant','The constant region'],['chains','The number of polypeptide chains'],['all','Every part of the molecule']],
        answer:'variable', hints:['Which part binds the antigen?'],
        correct:'The variable region forms the antigen-binding sites, whose shape is complementary to one antigen. The constant region is the same.', retry:'Antibodies to different antigens differ where they bind the antigen.',
        model:'The variable region, which forms the antigen-binding sites.', next:'hu-agglutinate'
      },
      'hu-agglutinate': {
        route:'challenge', title:'Clumping blood cells',
        intro:'<p>Anti-A antibodies are added to red blood cells that have antigen A on their surface. The red blood cells clump together.</p>',
        prompt:'How can antibodies join red blood cells together?', kind:'choice',
        choices:[['two','Each antibody has two antigen-binding sites, so it can bind antigen A on two different cells'],['enzyme','Antibodies hydrolyse the membranes, so the cells fuse'],['constant','The constant region binds the second cell'],['four','Each of the four chains binds a different cell']],
        answer:'two', hints:['How many antigen-binding sites does one antibody have?'],
        correct:'With two antigen-binding sites, one antibody can bind two cells. Many antibodies cause agglutination.', retry:'Antibodies are not enzymes. Count the antigen-binding sites.',
        model:'Each antibody has two antigen-binding sites, so it binds antigen A on two cells: agglutination.', next:'hu-select'
      },
      'hu-select': {
        route:'challenge', title:'Which B cells respond?',
        intro:'<p>A person has millions of different B cells. A bacterium enters the blood, but only a few B cells are stimulated to divide.</p>',
        prompt:'Why do only a few B cells respond?', kind:'choice',
        choices:[['complementary','Only B cells with an antibody on their surface complementary to the bacterium’s antigen are selected'],['first','Only the B cells that touch the bacterium first can respond'],['tcell','The other B cells have been turned into T cells'],['used','Most B cells have already been used up by earlier infections']],
        answer:'complementary', hints:['What has to match the antigen for a B cell to be selected?'],
        correct:'This is clonal selection: only B cells with a complementary antibody on their surface are selected and stimulated to divide.', retry:'Think about what each B cell carries on its surface.',
        model:'Only B cells with a surface antibody complementary to the antigen are selected (clonal selection).', next:'hu-ratio'
      },
      'hu-ratio': {
        route:'challenge', title:'Compare the responses',
        intro:`<p>A person was exposed to the same antigen twice, one year apart. The table shows the antibody concentration in their blood after each exposure. The results are simulated.</p>${antibodyTable}`,
        prompt:'How many times greater is the peak antibody concentration after the second exposure than after the first?', kind:'number', answer:15, tolerance:0,
        hints:['Find the highest value in each column.'],
        correct:'600 ÷ 40 = 15 times greater, and the peak came at day 7, not day 14.', retry:'Divide the highest value after the second exposure by the highest value after the first.',
        model:'15: 600 ÷ 40.', next:'hu-score'
      },
      'hu-score': {
        route:'challenge', title:'Which answer scores more?',
        intro:`${antibodyTable}<p>Two students explained the second response.</p><p><strong>Answer 1:</strong> “The body has a bigger immune response the second time.”</p><p><strong>Answer 2:</strong> “Memory cells divide rapidly into plasma cells, which secrete more antibodies more quickly.”</p>`,
        prompt:'Which is the best judgement?', kind:'choice',
        choices:[['two','Answer 2 scores more, because it names memory cells and says how more antibodies are made faster'],['one','Answer 1 scores more, because it describes the whole response'],['same','They score the same, because both say the response is larger'],['neither','Neither scores, because memory cells secrete antibodies directly']],
        answer:'two', hints:['Does “bigger immune response” say which cells cause it?'],
        correct:'A “bigger immune response” is not enough; the answer must explain the role of memory cells and plasma cells.', retry:'Look for the answer that names the cells involved.',
        model:'Answer 2: it explains the role of memory cells and plasma cells; “a bigger immune response” alone does not.', next:'hu-explain'
      },
      'hu-explain': {
        route:'challenge', title:'Explain the second response',
        intro:`${antibodyTable}`,
        prompt:'Use the data to describe and explain the differences between the two responses. (3 marks)', kind:'written',
        hints:['Compare the peak and the time to the peak. Then explain using the cells formed in the first response.'],
        criteria:marks(['Second response: higher peak (600 vs 40) / 15 times higher, and faster (peak at day 7 vs day 14).','Memory cells were formed during the first response.','Memory cells divide rapidly into plasma cells, which secrete antibodies.']) + '<p>Ignore “bigger immune response” without the cells.</p>',
        model:'The second response reached a peak 15 times higher (600 vs 40) and a week sooner (day 7 vs day 14). Memory cells formed in the first response divide rapidly into plasma cells, which secrete more antibodies more quickly.', next:'hu-polyclonal'
      },
      'hu-polyclonal': {
        route:'challenge', title:'Several antibodies',
        intro:'<p>A bacterium has three different antigens on its surface. A person who has recovered from infection has three different antibodies against it in their blood.</p>',
        prompt:'Explain why. (3 marks)', kind:'written',
        hints:['How many B cells are selected, and what does each clone secrete?'],
        criteria:marks(['Each antigen is complementary to the antibody of a different B cell.','Three different B cells are selected and divide by mitosis to form three clones.','The plasma cells of each clone secrete one type of antibody (a polyclonal response).']),
        model:'Each antigen is complementary to a different B cell’s surface antibody, so three different B cells are selected. Each divides by mitosis to form a clone, and the plasma cells of each clone secrete one type of antibody, giving three different antibodies.', next:'hu-evaluate'
      },
      'hu-evaluate': {
        route:'challenge', title:'Evaluate the explanation',
        intro:`${antibodyTable}<p>A student says: “The second response is faster because antibodies from the first exposure were still in the blood.”</p>`,
        prompt:'Use the data to evaluate this explanation. (3 marks)', kind:'written',
        hints:['Look at the concentration on day 0 of the second exposure. Where did the 600 units come from?'],
        criteria:marks(['Against: at day 0 of the second exposure the concentration was only 2 units, so few antibodies remained.','Against: the concentration rose to 600, so most antibodies were newly made.','The faster response is explained by memory cells dividing rapidly into plasma cells.','Limitation: simulated results from one person.']) + '<p>Any three.</p>',
        model:'The data do not support this. At day 0 of the second exposure only 2 units remained, but the concentration rose to 600, so most antibodies were newly made. The faster response is better explained by memory cells dividing rapidly into plasma cells. These are simulated results from one person.', next:null
      }
    },
    vaccines: {
      'va-antigen': {
        route:'challenge', title:'What does the vaccine contain?',
        intro:'<p>The measles vaccine contains weakened measles virus.</p>',
        prompt:'What in the vaccine stimulates the immune response?', kind:'choice',
        choices:[['antigen','Antigens on the surface of the weakened virus'],['antibody','Antibodies against measles'],['memory','Memory cells for measles'],['enzyme','Enzymes that destroy measles virus']],
        answer:'antigen', hints:['What does the immune system recognise on a pathogen?'],
        correct:'The vaccine contains measles antigens. They stimulate a primary response and the formation of memory cells.', retry:'The vaccine does not contain cells or antibodies. What on the virus does the immune system recognise?',
        model:'Antigens on the weakened virus.', next:'va-passive'
      },
      'va-passive': {
        route:'challenge', title:'An injection of antibodies',
        intro:'<p>A person bitten by a venomous snake is given antivenom. Antivenom contains antibodies against the venom, made in another animal.</p>',
        prompt:'Which type of immunity does antivenom give, and why does it act quickly?', kind:'choice',
        choices:[['passive','Passive: antibodies are given, so no primary response is needed'],['active','Active: the person makes their own antibodies quickly'],['passivememory','Passive: memory cells in the antivenom respond rapidly'],['activeantigen','Active: the venom is an antigen, so it is like a vaccine']],
        answer:'passive', hints:['Who made the antibodies?'],
        correct:'The antibodies are given, not made by the person: passive immunity. They can bind the venom straight away.', retry:'Antivenom contains antibodies made by another animal.',
        model:'Passive immunity: antibodies are given, so they act without a primary response.', next:'va-temporary'
      },
      'va-temporary': {
        route:'challenge', title:'A year later',
        intro:'<p>The same person is bitten by the same species of snake one year later.</p>',
        prompt:'Explain why the antivenom given last year does not protect them now. (2 marks)', kind:'written',
        hints:['Were memory cells made? What happens to the injected antibodies?'],
        criteria:marks(['No memory cells were made (the person did not make the antibodies).','The injected antibodies were broken down / not replaced.']),
        model:'Antivenom gives passive immunity, so no memory cells were made. The injected antibodies were broken down and not replaced, so none remain a year later.', next:'va-flu'
      },
      'va-flu': {
        route:'challenge', title:'Once or every year?',
        intro:'<p>One dose schedule of the measles vaccine protects for many years. A new influenza vaccine is offered every year.</p>',
        prompt:'Suggest why. (3 marks)', kind:'written',
        hints:['Do the antigens of the two viruses stay the same?'],
        criteria:marks(['Influenza antigens change (antigenic variability) / new strains have different antigens.','Memory cells / antibodies from earlier vaccination are not complementary to the new antigens (so a new primary response is needed).','Measles antigens do not change, so memory cells remain complementary.']),
        model:'Influenza antigens change from year to year, so memory cells and antibodies from last year’s vaccine are not complementary to the new antigens. Measles antigens do not change, so memory cells from the vaccine stay complementary.', next:'va-herdcalc'
      },
      'va-herdcalc': {
        route:'challenge', title:'Calculate the fall',
        intro:`<p>The table shows measles cases in one country at two levels of vaccination coverage. The results are simulated.</p>${measlesTable}`,
        prompt:'Calculate the percentage decrease in measles cases.', unitLabel:'%', kind:'number', answer:97.5, tolerance:0.05,
        hints:['(12 000 − 300) ÷ 12 000 × 100.'],
        correct:'(12 000 − 300) ÷ 12 000 × 100 = 97.5%.', retry:'Find the decrease, divide by the original number of cases, then multiply by 100.',
        model:'97.5%.', next:'va-herd'
      },
      'va-herd': {
        route:'challenge', title:'Protecting the unvaccinated',
        intro:`${measlesTable}<p>Babies are too young to receive the measles vaccine. At 95% coverage, far fewer babies catch measles.</p>`,
        prompt:'Explain why. (2 marks)', kind:'written',
        hints:['What happens to the spread of measles when most people are immune?'],
        criteria:marks(['Most people are immune, so fewer people are infected / carry the virus.','So transmission falls and babies are less likely to come into contact with the virus (herd immunity).']),
        model:'With 95% coverage most people are immune, so fewer people are infected and pass the virus on. Babies are therefore less likely to meet the virus: herd immunity.', next:'va-evaluate'
      },
      'va-evaluate': {
        route:'challenge', title:'Evaluate the proposal',
        intro:`${measlesTable}<p>A student argues: “Measles vaccination should be compulsory, because raising coverage to 95% cut cases by 97.5%.”</p>`,
        prompt:'Evaluate this argument. (4 marks)', kind:'written',
        hints:['What do the data support? What else could explain them? What ethical issues does compulsion raise?'],
        criteria:marks(['For: cases fell by 97.5% as coverage rose.','For: high coverage gives herd immunity, protecting people who cannot be vaccinated, such as babies.','Against: the data show a correlation; other factors may also have changed.','Against: ethical issues: individual choice / rare side effects / people who cannot be vaccinated safely.','Against: simulated data from one country.']) + '<p>Any four, including at least one point for and one against.</p>',
        model:'Cases fell by 97.5% as coverage rose, and high coverage gives herd immunity that protects babies who cannot be vaccinated. But the data show a correlation from one (simulated) country, so other factors may have contributed. Compulsion also raises ethical issues: it removes individual choice, and some people may have side effects or cannot safely be vaccinated.', next:null
      }
    }
  };

  /* Lesson-scoped Learn routes (17 December 2026): each lesson's Learn uses only that lesson and earlier ones. */
  const lmarks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  Object.assign(tasks, {
    'learn-cyto': {
      route:'learn', title:'What helper T cells stimulate',
      intro:'<p>An activated helper T cell divides by mitosis. Its clone stimulates other cells:</p><ul><li><strong>cytotoxic T cells</strong>, which kill body cells infected with a virus;</li><li><strong>B cells</strong>, which divide and form plasma cells that secrete antibodies;</li><li><strong>phagocytes</strong>, which engulf pathogens.</li></ul><p><strong>Worked example:</strong> a virus is inside a body cell, where antibodies cannot reach it. The infected cell presents viral antigen on its surface, so cytotoxic T cells with a complementary receptor can bind to it and kill the cell.</p>',
      prompt:'Which cell kills a body cell that is infected with a virus?', kind:'choice',
      choices:[['cyto','A cytotoxic T cell'],['plasma','A plasma cell'],['helper','A helper T cell'],['memory','A memory B cell']], answer:'cyto',
      hints:['Which T cell kills, rather than stimulating other cells?'],
      correct:'Cytotoxic T cells kill infected body cells. Helper T cells stimulate them; plasma cells secrete antibodies.',
      retry:'Helper T cells stimulate other cells; they do not kill infected cells themselves.',
      model:'A cytotoxic T cell.'
    },
    'learn-cm-apply': {
      route:'learn', title:'Your turn: describe the response',
      intro:'<p>A bacterium is engulfed by a phagocyte.</p>',
      prompt:'Describe how this leads to the activation of cytotoxic T cells. (3 marks)', kind:'written',
      hints:['Start with what the phagocyte does with the bacterium’s antigens.'],
      criteria:lmarks(['The phagocyte presents the antigen on its surface (antigen-presenting cell).','A helper T cell with a complementary receptor binds to the antigen.','The helper T cell is stimulated to divide by mitosis and stimulates cytotoxic T cells.']),
      model:'The phagocyte presents the bacterium’s antigen on its cell-surface membrane. A helper T cell with a complementary receptor binds to it and is stimulated to divide by mitosis. The helper T cells then stimulate cytotoxic T cells.'
    },
    'learn-antibody': {
      route:'learn', title:'Antibody structure',
      intro:`<p>An antibody is a protein made of four polypeptide chains. Each has a <strong>constant region</strong> and a <strong>variable region</strong>. The variable region forms the <strong>antigen-binding site</strong>, which has a shape complementary to one antigen.</p><p><strong>Worked example:</strong> each antibody has two binding sites, so one antibody can bind two bacteria. Many antibodies link many bacteria together: <strong>agglutination</strong>. The clumps are easier for phagocytes to engulf.</p>`,
      prompt:'Why do antibodies made against one antigen not bind to a different antigen?', kind:'choice',
      choices:[['variable','Their variable region has a binding site complementary only to the first antigen'],['constant','Their constant region is different for every antigen'],['chains','They have only two polypeptide chains'],['kill','They kill the first pathogen before meeting the second']], answer:'variable',
      hints:['Which region forms the antigen-binding site?'],
      correct:'The antigen-binding site is in the variable region; its shape is complementary to one particular antigen.',
      retry:'The constant region is the same in many antibodies.',
      model:'The variable region’s binding site is complementary only to its own antigen.'
    },
    'learn-vaccine': {
      route:'learn', title:'How a vaccine works',
      intro:'<p>A vaccine contains antigens, for example from dead or weakened pathogens.</p><p><strong>Worked example:</strong> a child receives a vaccine containing antigens from the measles virus. B cells with complementary antibodies are selected and form plasma cells and <strong>memory cells</strong>: a primary response. Years later, the child meets the measles virus. Memory cells divide rapidly into plasma cells, so antibodies are made faster and in larger amounts, and the child is unlikely to become ill.</p>',
      prompt:'Why does the vaccinated child not become ill when they later meet the measles virus?', kind:'choice',
      choices:[['memory','Memory cells produce a rapid secondary response before the virus causes symptoms'],['antibodies','Antibodies from the vaccine stay in the blood for life'],['dead','The vaccine kills every measles virus in the environment'],['passive','The vaccine gives passive immunity']], answer:'memory',
      hints:['What was made during the response to the vaccine that lasts?'],
      correct:'The vaccine causes memory cells to form. On later exposure, they produce a rapid, large secondary response.',
      retry:'Antibodies made after vaccination are broken down over time; what lasts?',
      model:'Memory cells give a rapid secondary response.'
    },
    'learn-passive': {
      route:'learn', title:'Active or passive?',
      intro:'<p><strong>Active immunity:</strong> the person makes their own antibodies, after infection or vaccination. Memory cells form, so it can last a long time.</p><p><strong>Passive immunity:</strong> antibodies are given, for example across the placenta, in breast milk or by injection. Protection is immediate but temporary: the antibodies are broken down and no memory cells form.</p>',
      prompt:'A newborn baby receives antibodies in breast milk. Which statement is correct?', kind:'choice',
      choices:[['passive','This is passive immunity; it is short-lived because no memory cells are made'],['active','This is active immunity; it lasts for life'],['vaccine','This is the same as being vaccinated'],['memory','The baby’s memory cells make these antibodies']], answer:'passive',
      hints:['Did the baby make the antibodies?'],
      correct:'The antibodies were made by the mother, so this is passive immunity. No memory cells form, so protection fades.',
      retry:'Active immunity needs the person to make their own antibodies.',
      model:'Passive immunity: short-lived, with no memory cells.'
    },
    'learn-herd': {
      route:'learn', title:'Your turn: herd immunity',
      intro:'<p>Some babies are too young to be vaccinated against measles. In a town, 95% of the other people are vaccinated.</p>',
      prompt:'Explain how vaccinating most people in the town helps protect the unvaccinated babies. (2 marks)', kind:'written',
      hints:['Think about how the virus spreads from person to person.'],
      criteria:lmarks(['Most people are immune, so few people can catch and pass on the virus / transmission is reduced.','So the unvaccinated babies are less likely to come into contact with an infected person (herd immunity).']),
      model:'Because most people are immune, few people can become infected and spread the virus, so transmission falls. The babies are therefore less likely to meet an infected person: this is herd immunity.'
    },
    'learn-hiv': {
      route:'learn', title:'How HIV replicates',
      intro:'<p>HIV has attachment proteins, a lipid envelope, a capsid, RNA and the enzyme reverse transcriptase.</p><p><strong>Worked example:</strong> HIV’s attachment proteins bind to a receptor on a helper T cell. Inside the cell, reverse transcriptase makes DNA from the viral RNA. This DNA is inserted into the helper T cell’s DNA, and the cell then makes new viral proteins and RNA.</p>',
      prompt:'What does reverse transcriptase do?', kind:'choice',
      choices:[['rna','Makes DNA from the viral RNA'],['attach','Binds HIV to the helper T cell'],['protein','Makes viral proteins from amino acids'],['wall','Breaks down the bacterial cell wall']], answer:'rna',
      hints:['“Reverse” transcription goes the opposite way to transcription.'],
      correct:'Reverse transcriptase uses viral RNA as a template to make DNA, which is then inserted into the host cell’s DNA.',
      retry:'Attachment is done by the attachment proteins.',
      model:'It makes DNA from viral RNA.'
    }
  });
  const challengeOrder = {cellmed:Object.keys(challengeSets.cellmed), humoral:Object.keys(challengeSets.humoral), vaccines:Object.keys(challengeSets.vaccines)};
  const hivTeaching = '<p>HIV’s attachment proteins bind to a receptor on a helper T cell. Reverse transcriptase makes DNA from the viral RNA; the DNA is inserted into the host cell’s DNA. Antibiotics do not affect viruses, which have no murein cell wall or ribosomes of their own.</p>';
  const conceptTeaching = {cellmed:cellmedTeaching, humoral:humoralTeaching, vaccines:vaccinesTeaching};
  const conceptLearn = {cellmed:'learn-recognition', humoral:'learn-clone', vaccines:'learn-vaccine'};
  const learnOrder = {cellmed:['learn-recognition','learn-cyto','learn-cm-apply'], humoral:['learn-clone','learn-antibody','learn-memory'], vaccines:['learn-vaccine','learn-passive','learn-herd'], hiv:['learn-hiv','learn-elisa','learn-transfer']};

  const previousTask = {
    'learn-clone':'learn-recognition','learn-memory':'learn-clone','learn-elisa':'learn-memory','learn-transfer':'learn-elisa',
    'learn-targeting':'learn-specificity','learn-controls':'learn-elisa','learn-ethics':'learn-controls',
    'learn-hiv-drug':'learn-hiv-structure','learn-hiv-immunity':'learn-hiv-drug',
    'challenge-control':'challenge-change','challenge-vaccines':'challenge-control','challenge-signal':'challenge-vaccines'
  };
  for (const ids of Object.values(challengeOrder)) ids.forEach((id, i) => { if (i) previousTask[id] = ids[i - 1]; });
  const modeMatches = {
    'learn-recognition':{challenge:'challenge-change'},'learn-clone':{challenge:'challenge-change'},
    'learn-memory':{challenge:'hu-variable'},'learn-elisa':{challenge:'challenge-control'},'learn-transfer':{challenge:'challenge-signal'},
    'challenge-change':{learn:'learn-hiv'},'challenge-control':{learn:'learn-elisa'},
    'challenge-vaccines':{learn:'learn-transfer'},'challenge-signal':{learn:'learn-elisa'}
  };
  for (const [concept, ids] of Object.entries(challengeOrder)) ids.forEach(id => { modeMatches[id] = {learn:conceptLearn[concept]}; });
  for (const [concept, ids] of Object.entries(learnOrder)) ids.forEach(id => { if (concept !== 'hiv') modeMatches[id] = {challenge:challengeOrder[concept][0]}; });
  const entry = {
    cellmed:{learn:'learn-recognition',challenge:'cm-infected'},
    humoral:{learn:'learn-clone',challenge:'hu-variable'},
    vaccines:{learn:'learn-vaccine',challenge:'va-antigen'},
    hiv:{learn:'learn-hiv',challenge:'challenge-control'},
    'hiv-core':{learn:'learn-hiv-structure'},
    medicine:{learn:'learn-specificity',challenge:'challenge-control'}
  };
  const learnTasks = Object.fromEntries(Object.entries(tasks).filter(([, t]) => t.route === 'learn'));
  const hivChallenge = Object.fromEntries(Object.entries(tasks).filter(([, t]) => t.route === 'challenge'));
  const medicineChallenge = {
    'challenge-control': {...tasks['challenge-control'],next:'challenge-signal'},
    'challenge-signal': tasks['challenge-signal']
  };
  const conceptTasks = concept => {
    if (concept === 'medicine') return {...medicineTasks,...medicineChallenge};
    if (concept === 'hiv-core') return hivCoreTasks;
    const own = {};
    learnOrder[concept].forEach((id, i) => { own[id] = {...learnTasks[id], next:learnOrder[concept][i + 1] || null}; });
    return {...own, ...(challengeSets[concept] || hivChallenge)};
  };
  const conceptPrevious = concept => {
    const prev = {...previousTask};
    learnOrder[concept]?.forEach((id, i) => { delete prev[id]; if (i) prev[id] = learnOrder[concept][i - 1]; });
    return prev;
  };
  const pilots = {};
  for (const concept of Object.keys(entry)) {
    const own = challengeSets[concept];
    const scoped = conceptTasks(concept);
    const back = concept === 'medicine' ? {...previousTask,'learn-elisa':'learn-targeting','challenge-control':null,'challenge-signal':'challenge-control'} : conceptPrevious(concept);
    const newLesson = concept === 'medicine' || concept === 'hiv-core';
    const routeInfo = {learn:{title:'Learn',description:newLesson ? '' : 'Worked examples for this lesson, then your turn.',first:entry[concept].learn}};
    if (entry[concept].challenge) routeInfo.challenge = {title:'Challenge',description:own ? 'Apply this lesson to unfamiliar contexts and data.' : 'Apply the mechanisms to unfamiliar evidence.',first:entry[concept].challenge};
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId:`immunity-${concept}`,pageHeadingId:'immunity-heading',topicHref:'#topic-a2',showTopicLink:false,
      storagePrefix:'narajos.alevel.immunity-evidence.v1.',tasks:scoped,previousTask:back,modeMatches,singleReteach:true,routeInfo,
      allowPaperResponses:newLesson,
      targetedTeaching:(_route,id) => {
        if (newLesson && scoped[id]?.route === 'learn') return scoped[id].intro;
        if (concept === 'medicine') return elisa+evidence;
        if (own && own[id]) return conceptTeaching[concept];
        if (concept === 'hiv') return id === 'learn-hiv' || id === 'challenge-change' ? hivTeaching : elisa+evidence;
        if (concept === 'vaccines') return vaccinesTeaching;
        return concept === 'cellmed' ? cellmedTeaching : roles+memory;
      },
      reteachTarget:(id) => {
        if (newLesson) return scoped[id]?.route === 'learn' ? id : 'learn-elisa';
        if (own && own[id]) return conceptLearn[concept];
        if (concept === 'hiv' && /elisa|control|signal/.test(id)) return 'learn-elisa';
        return learnOrder[concept][0];
      }
    });
  }
  window.ALevelImmunityLearning = {
    tasks, challengeSets,
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots,options.concept) ? options.concept : 'humoral';
      const route = options.route === 'challenge' && entry[concept].challenge ? 'challenge' : 'learn';
      const own = conceptTasks(concept);
      const id = own[options.task]?.route === route ? options.task : entry[concept][route];
      host.classList.add('immunity-pilot');
      const unmount = pilots[concept].mount(host,{...options,route,task:id});
      const revise = document.createElement('a'); revise.href=`#lesson-a2-${concept === 'hiv-core' ? 'hiv' : concept}`; revise.textContent='Revise';
      host.querySelector('.osm-routes a').after(revise);
      if (concept === 'hiv-core') {
        const challenge = document.createElement('a');
        challenge.href = '#challenge-a2-hiv';
        challenge.textContent = 'Challenge';
        revise.after(challenge);
      }
      return unmount;
    }
  };
})();
