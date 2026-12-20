/* Topic 5 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const dryFig = C.graph('bm-dry-fig', 'Graph of the mass of a grass sample dried in an oven, weighed each day. The mass falls from 12.4 g on day 1 to 9.1 g on day 2 and 8.6 g on day 3, then stays at 8.6 g on day 4.', {
    x: {label: 'Time / days', min: 0, max: 5, step: 1}, y: {label: 'Mass / g', min: 0, max: 14, step: 2},
    series: [{points: [[1, 12.4], [2, 9.1], [3, 8.6], [4, 8.6]], colour: '#4d7a1f'}]
  }, 'Simulated data.');

  /* Limiting factors and agriculture */
  const lightFig = id => C.graph(id, 'Graph of rate of photosynthesis against light intensity at two carbon dioxide concentrations. Both lines rise together from 4 cm³ per hour at intensity 1 to 8 at intensity 2. At 0.04% CO₂ the rate reaches 12 at intensity 4 and stays at 12. At 0.10% CO₂ the rate rises to 16 at intensity 4 and 22 at intensity 6, then stays at 22.', {
    x: {label: 'Light intensity / arbitrary units', min: 0, max: 8, step: 1}, y: {label: 'Oxygen released / cm³ per hour', min: 0, max: 24, step: 4},
    series: [
      {name: '0.10% CO₂', points: [[1, 4], [2, 8], [4, 16], [6, 22], [8, 22]], colour: '#3b6fb6', labelAt: [7.9, 22.8], anchor: 'end'},
      {name: '0.04% CO₂', points: [[1, 4], [2, 8], [4, 12], [6, 12], [8, 12]], colour: '#c8553d', labelAt: [7.9, 12.9], anchor: 'end'}
    ]}, 'Simulated data.');
  C.add('a5', 'limiting', {
    teaching: '<p>The rate of photosynthesis is limited by the factor in shortest supply: light intensity, carbon dioxide concentration or temperature. While a line on a graph is rising, the factor on the x-axis is limiting; where it levels off, another factor is limiting. Growers add light, carbon dioxide or heat in glasshouses to raise yield, but only if the extra yield is worth the cost.</p>',
    tasks: [
      {id: 'lf-read', title: 'What is limiting?', intro: `<p>The graph shows the rate of photosynthesis at different light intensities and two carbon dioxide concentrations.</p>${lightFig('lf-read-fig')}`, prompt: 'At 0.04% CO₂, what limits the rate between light intensity 4 and 8?', kind: 'choice',
        choices: [['co2', 'Carbon dioxide concentration (or another factor), not light'], ['light', 'Light intensity'], ['none', 'Nothing is limiting'], ['water', 'The amount of oxygen']], answer: 'co2',
        hints: ['The rate stays at 12 as light increases.'], correct: 'The rate does not rise as light increases, so light is not limiting; raising CO₂ increases the rate, so CO₂ is limiting.', retry: 'If light were limiting, more light would raise the rate.', model: 'CO₂ concentration.'},
      {id: 'lf-low', title: 'Low light', intro: `<p>The graph shows the rate of photosynthesis at different light intensities and two carbon dioxide concentrations.</p>${lightFig('lf-low-fig')}`, prompt: 'At light intensity 2, why is the rate the same at both CO₂ concentrations?', kind: 'choice',
        choices: [['light', 'Light intensity is limiting, so extra CO₂ has no effect'], ['co2', 'CO₂ is limiting'], ['temp', 'Temperature is too high'], ['equal', 'The CO₂ concentrations are really the same']], answer: 'light',
        hints: ['What happens to the rate as light increases at low intensity?'], correct: 'At low light the rate rises with light, so light is limiting; adding CO₂ does not help.', retry: 'Compare the rate at intensities 1 and 2.', model: 'Light is limiting.'},
      {id: 'lf-percent', title: 'Effect of extra CO₂', intro: `<p>The graph shows the rate of photosynthesis at different light intensities and two carbon dioxide concentrations.</p>${lightFig('lf-percent-fig')}`, prompt: 'At light intensity 8, calculate the percentage increase in rate when CO₂ is raised from 0.04% to 0.10%. Give your answer to the nearest whole number.', kind: 'number', answer: 83, tolerance: 0.5, unitLabel: '%',
        hints: ['(22 − 12) ÷ 12 × 100.'], correct: '10 ÷ 12 × 100 = 83.3%, so 83%.', retry: 'Divide the increase by the 0.04% value.', model: '83%.'},
      {id: 'lf-explain', title: 'Explain the plateau', intro: `<p>The graph shows the rate of photosynthesis at different light intensities and two carbon dioxide concentrations.</p>${lightFig('lf-explain-fig')}`, prompt: 'Explain why, at 0.10% CO₂, the rate levels off above light intensity 6. (2 marks)', kind: 'written',
        hints: ['Light is no longer limiting.'],
        criteria: marks(['Light is no longer the limiting factor.', 'Another factor, such as temperature or CO₂ concentration (or the amount of enzyme, e.g. rubisco), now limits the rate.']),
        model: 'Above intensity 6, increasing light no longer increases the rate, so light is not limiting. Another factor, such as temperature or CO₂ concentration, limits the rate instead.'},
      {id: 'lf-paraffin', title: 'A glasshouse heater', intro: '<p>A tomato grower burns paraffin in a glasshouse in winter.</p>', prompt: 'How does this increase the rate of photosynthesis?', kind: 'choice',
        choices: [['both', 'It raises both temperature and carbon dioxide concentration'], ['light', 'It mainly provides extra light'], ['water', 'It adds water to the soil'], ['oxygen', 'It adds oxygen']], answer: 'both',
        hints: ['What does burning a fuel release?'], correct: 'Burning paraffin releases heat and CO₂, raising two possible limiting factors.', retry: 'Burning produces carbon dioxide and heat.', model: 'It raises temperature and CO₂.'},
      {id: 'lf-cost', title: 'Is it worth it?', intro: '<p>Adding CO₂ to a glasshouse costs £300 per week and increases yield by 80 kg of tomatoes per week. Tomatoes sell for £3 per kg.</p>', prompt: 'Calculate the extra profit per week.', kind: 'number', answer: -60, tolerance: 0, unitLabel: '£', signed: true,
        hints: ['Extra income − cost.'], correct: '80 × £3 = £240 extra income; £240 − £300 = −£60, so it loses money.', retry: 'Find the extra income first, then subtract the cost.', model: '−£60 (a loss).'},
      {id: 'lf-evaluate', title: 'Evaluate the advice', intro: `<p>The graph shows the rate of photosynthesis at different light intensities and two carbon dioxide concentrations.</p>${lightFig('lf-evaluate-fig')}`, prompt: 'A grower says: “I should always add extra light, because light increases photosynthesis.” Evaluate this advice using the data. (3 marks)', kind: 'written',
        hints: ['Does light always increase the rate?'],
        criteria: marks(['For: at low light (1–2), extra light does increase the rate.', 'Against: above intensity 4 (0.04% CO₂) or 6 (0.10% CO₂), more light has no effect because another factor is limiting.', 'Extra light costs money, so it is only worth adding if it raises yield enough; raising CO₂ may be more useful.'], 'Any three.'),
        model: 'Extra light helps only while light is limiting, below about intensity 4 at 0.04% CO₂. Above that the rate stays at 12, so more light is wasted money; raising CO₂ would help more. The advice is only true at low light, and the cost must be weighed against the extra yield.'}
    ]
  });

  /* Glycolysis */
  C.add('a5', 'glycolysis', {
    teaching: '<p>Glycolysis is the first stage of aerobic and anaerobic respiration and happens in the cytoplasm. Glucose is phosphorylated to glucose phosphate using ATP; glucose phosphate is split into triose phosphate; triose phosphate is oxidised to pyruvate, with a net gain of ATP and reduced NAD. Per glucose: 2 ATP used, 4 made, net gain 2 ATP; and 2 reduced NAD.</p>',
    tasks: [
      {id: 'gl-where', title: 'Where?', intro: '<p>Glycolysis happens in every cell that respires.</p>', prompt: 'Where in the cell does it take place?', kind: 'choice',
        choices: [['cyto', 'Cytoplasm'], ['matrix', 'Mitochondrial matrix'], ['crista', 'Inner mitochondrial membrane'], ['nuc', 'Nucleus']], answer: 'cyto',
        hints: ['It also happens in bacteria, which have no mitochondria.'], correct: 'Glycolysis happens in the cytoplasm.', retry: 'Bacteria carry out glycolysis without mitochondria.', model: 'Cytoplasm.'},
      {id: 'gl-order', title: 'Put it in order', intro: '<p>Three steps of glycolysis: (P) triose phosphate is oxidised to pyruvate; (Q) glucose is phosphorylated; (R) glucose phosphate is split.</p>', prompt: 'What is the correct order?', kind: 'choice',
        choices: [['right', 'Q, R, P'], ['w1', 'R, Q, P'], ['w2', 'P, Q, R'], ['w3', 'Q, P, R']], answer: 'right',
        hints: ['Glucose must be phosphorylated first.'], correct: 'Phosphorylation, then splitting into triose phosphate, then oxidation to pyruvate.', retry: 'Start with glucose.', model: 'Q, R, P.'},
      {id: 'gl-net', title: 'Net ATP', intro: '<p>A muscle cell breaks down 50 glucose molecules by glycolysis.</p>', prompt: 'What is the net gain of ATP?', kind: 'number', answer: 100, tolerance: 0, unitLabel: 'ATP',
        hints: ['Net gain is 2 per glucose.'], correct: '50 × 2 = 100 ATP.', retry: '4 made − 2 used = 2 per glucose.', model: '100 ATP.'},
      {id: 'gl-carbon', title: 'Counting carbons', intro: '<p>Glucose has 6 carbon atoms.</p>', prompt: 'How many pyruvate molecules, each with 3 carbon atoms, are made from one glucose?', kind: 'number', answer: 2, tolerance: 0, unitLabel: 'pyruvate',
        hints: ['Glucose phosphate is split into two triose phosphates.'], correct: 'Each glucose (6C) gives 2 triose phosphate (3C) and so 2 pyruvate (3C).', retry: '6 carbons ÷ 3.', model: '2.'},
      {id: 'gl-why', title: 'Why use ATP?', intro: '<p>Glycolysis uses 2 ATP at the start, even though the cell needs ATP.</p>', prompt: 'Explain why using ATP at the start is worthwhile. (2 marks)', kind: 'written',
        hints: ['What does phosphorylation do to glucose?'],
        criteria: marks(['Phosphorylation makes glucose more reactive / allows it to be split into triose phosphate.', 'Overall, 4 ATP are made, so there is a net gain of 2 ATP.']),
        model: 'Adding phosphate makes glucose more reactive, so it can be split into triose phosphate. Later steps make 4 ATP, so the cell gains 2 ATP overall.'},
      {id: 'gl-nad', title: 'Reduced NAD', intro: '<p>When triose phosphate is oxidised, NAD is reduced.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['h', 'NAD accepts hydrogen removed from triose phosphate'], ['o', 'NAD accepts oxygen'], ['atp', 'NAD is converted into ATP'], ['co2', 'NAD releases carbon dioxide']], answer: 'h',
        hints: ['Oxidation here is loss of hydrogen.'], correct: 'Triose phosphate is oxidised by losing hydrogen, which reduces NAD.', retry: 'Reduction is gain of hydrogen.', model: 'NAD accepts hydrogen.'},
      {id: 'gl-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Glycolysis only matters in anaerobic respiration, because in aerobic respiration all the ATP comes from the mitochondria.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Is glycolysis part of aerobic respiration?'],
        criteria: marks(['Glycolysis is the first stage of both aerobic and anaerobic respiration.', 'In aerobic respiration it still makes a net 2 ATP in the cytoplasm, not in mitochondria.', 'It also produces pyruvate and reduced NAD, which are used in the later aerobic stages.']),
        model: 'Glycolysis is the first stage of aerobic respiration too. It produces a net 2 ATP in the cytoplasm, so not all ATP comes from mitochondria, and it provides the pyruvate and reduced NAD that the later aerobic stages need. The statement is wrong.'}
    ]
  });

  /* Anaerobic respiration */
  C.add('a5', 'anaerobic', {
    teaching: '<p>Without oxygen, pyruvate is converted to lactate (animals and some bacteria) or ethanol and carbon dioxide (plants and fungi such as yeast). These reactions oxidise reduced NAD, regenerating NAD so glycolysis can continue, producing a small amount of ATP. Anaerobic respiration gives 2 ATP per glucose, compared with about 30–32 for aerobic respiration.</p>',
    tasks: [
      {id: 'an-yeast', title: 'Products in yeast', intro: '<p>Bread dough rises because yeast respires anaerobically.</p>', prompt: 'What are the products made from pyruvate?', kind: 'choice',
        choices: [['eth', 'Ethanol and carbon dioxide'], ['lac', 'Lactate'], ['water', 'Water and carbon dioxide'], ['glu', 'Glucose']], answer: 'eth',
        hints: ['Yeast is a fungus.'], correct: 'Yeast converts pyruvate to ethanol and carbon dioxide; the CO₂ makes the dough rise.', retry: 'Lactate is made in animals.', model: 'Ethanol and carbon dioxide.'},
      {id: 'an-nad', title: 'Why make lactate?', intro: '<p>During a sprint, muscle cells convert pyruvate to lactate.</p>', prompt: 'Why is this useful?', kind: 'choice',
        choices: [['nad', 'It regenerates NAD, so glycolysis can continue making ATP'], ['atp', 'Making lactate produces lots of ATP'], ['o2', 'It releases oxygen'], ['store', 'Lactate is stored as an energy reserve in the muscle']], answer: 'nad',
        hints: ['What does glycolysis need to keep going?'], correct: 'Converting pyruvate to lactate oxidises reduced NAD, so NAD is available for glycolysis to continue.', retry: 'Lactate formation itself makes no ATP.', model: 'It regenerates NAD.'},
      {id: 'an-ratio', title: 'Compare ATP yields', intro: '<p>Aerobic respiration yields about 32 ATP per glucose; anaerobic respiration yields 2.</p>', prompt: 'How many glucose molecules must be respired anaerobically to make the same ATP as one glucose respired aerobically?', kind: 'number', answer: 16, tolerance: 0, unitLabel: 'glucose',
        hints: ['32 ÷ 2.'], correct: '32 ÷ 2 = 16 glucose molecules.', retry: 'Divide the aerobic yield by the anaerobic yield.', model: '16.'},
      {id: 'an-co2', title: 'Measuring yeast', intro: `<p>Yeast was kept in glucose solution with no oxygen. CO₂ released was measured (simulated).</p>${table('CO₂ released by yeast', 'CO₂ / cm³', ['Time / min', 'Total CO₂'], [['0', '0'], ['10', '4.0'], ['20', '9.0'], ['30', '15.0']])}`, prompt: 'Calculate the mean rate of CO₂ release between 10 and 30 minutes, in cm³ per minute.', kind: 'number', answer: 0.55, tolerance: 0.005, unitLabel: 'cm³ min⁻¹',
        hints: ['(15.0 − 4.0) ÷ 20.'], correct: '11.0 ÷ 20 = 0.55 cm³ per minute.', retry: 'Change in CO₂ ÷ change in time.', model: '0.55 cm³ min⁻¹.'},
      {id: 'an-explain', title: 'Why only 2 ATP?', intro: '<p>A cell respiring anaerobically makes far less ATP per glucose than one respiring aerobically.</p>', prompt: 'Explain why. (2 marks)', kind: 'written',
        hints: ['Which stage still happens without oxygen?'],
        criteria: marks(['Only glycolysis produces ATP (net 2 per glucose).', 'Without oxygen the later aerobic stages (in mitochondria) do not happen, so most of the energy remains in lactate / ethanol.']),
        model: 'Without oxygen, only glycolysis can make ATP, a net of 2 per glucose. The later aerobic stages cannot happen, so most of the chemical energy stays in the lactate or ethanol.'},
      {id: 'an-bacteria', title: 'Yoghurt', intro: '<p>Yoghurt is made by bacteria that respire anaerobically in milk. The milk becomes more acidic.</p>', prompt: 'Which product makes the milk acidic?', kind: 'choice',
        choices: [['lac', 'Lactate (lactic acid)'], ['eth', 'Ethanol'], ['co2', 'Oxygen'], ['glu', 'Glucose']], answer: 'lac',
        hints: ['These bacteria behave like animal cells here.'], correct: 'The bacteria convert pyruvate to lactate, lowering the pH.', retry: 'Ethanol is made by yeast and plants.', model: 'Lactate.'},
      {id: 'an-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Anaerobic respiration is wasteful, so muscles should never use it.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What is the advantage when oxygen is short?'],
        criteria: marks(['For: it yields much less ATP per glucose (2 vs about 30–32).', 'Against: when oxygen supply cannot meet demand, it lets glycolysis continue and still provide some ATP quickly.', 'Without it, muscles would have no ATP during intense exercise; lactate can later be dealt with when oxygen is available.'], 'Any three.'),
        model: 'Anaerobic respiration does yield far less ATP per glucose. But in intense exercise, oxygen cannot be delivered fast enough, and regenerating NAD lets glycolysis keep making some ATP. Without it the muscles would run out of ATP, so it is useful in the short term.'}
    ]
  });

  /* The link reaction and Krebs cycle */
  C.add('a5', 'krebs', {
    teaching: '<p>Pyruvate enters the mitochondrial matrix by active transport. Link reaction: pyruvate is oxidised to acetate, producing reduced NAD and releasing CO₂; acetate combines with coenzyme A to form acetylcoenzyme A. Krebs cycle: acetylcoenzyme A reacts with a four-carbon molecule, releasing coenzyme A and making a six-carbon molecule. Oxidation–reduction reactions regenerate the four-carbon molecule, producing reduced coenzymes, ATP (substrate-level phosphorylation) and CO₂.</p>',
    tasks: [
      {id: 'kr-where', title: 'Where?', intro: `${C.photo('/assets/micrographs/hb-lung-mitochondrion-tem.webp', 640, 480, 'Transmission electron micrograph of a mitochondrion in a lung cell, showing a double outer membrane and many folded inner membranes crossing a granular interior. Scale bar 50 nm.', 'Louisa Howard, Dartmouth Electron Microscope Facility. Public domain.')}<p>The link reaction and Krebs cycle take place inside mitochondria like this one.</p>`, prompt: 'In which part?', kind: 'choice',
        choices: [['matrix', 'The matrix'], ['ims', 'The intermembrane space'], ['outer', 'The outer membrane'], ['cyto', 'The cytoplasm']], answer: 'matrix',
        hints: ['Pyruvate is transported into it.'], correct: 'Both take place in the mitochondrial matrix.', retry: 'Glycolysis is in the cytoplasm.', model: 'The matrix.'},
      {id: 'kr-link', title: 'The link reaction', intro: '<p>One pyruvate molecule enters the link reaction.</p>', prompt: 'Which products are formed?', kind: 'choice',
        choices: [['right', 'Acetylcoenzyme A, reduced NAD and CO₂'], ['atp', 'ATP and lactate'], ['glu', 'Glucose and oxygen'], ['four', 'A four-carbon molecule and ATP']], answer: 'right',
        hints: ['Pyruvate is oxidised and loses a carbon.'], correct: 'Pyruvate is oxidised to acetate (releasing CO₂ and reducing NAD), and acetate combines with coenzyme A.', retry: 'No ATP is made in the link reaction.', model: 'Acetyl CoA, reduced NAD, CO₂.'},
      {id: 'kr-co2', title: 'Count the CO₂', intro: '<p>Each pyruvate releases one CO₂ in the link reaction and two CO₂ in one turn of the Krebs cycle.</p>', prompt: 'How many CO₂ molecules are released from one glucose in the link reaction and Krebs cycle?', kind: 'number', answer: 6, tolerance: 0, unitLabel: 'CO₂',
        hints: ['One glucose gives two pyruvate.'], correct: '2 pyruvate × (1 + 2) = 6 CO₂, accounting for all six carbons of glucose.', retry: 'Double the value for one pyruvate.', model: '6.'},
      {id: 'kr-atp', title: 'Substrate-level phosphorylation', intro: '<p>Each turn of the Krebs cycle makes 1 ATP by substrate-level phosphorylation.</p>', prompt: 'How many ATP are made this way in the Krebs cycle from 10 glucose molecules?', kind: 'number', answer: 20, tolerance: 0, unitLabel: 'ATP',
        hints: ['Two turns per glucose.'], correct: '10 glucose → 20 pyruvate → 20 turns → 20 ATP.', retry: 'Each glucose gives two pyruvate, so two turns.', model: '20.'},
      {id: 'kr-cycle', title: 'Why a cycle?', intro: '<p>The four-carbon molecule is regenerated at the end of each turn of the Krebs cycle.</p>', prompt: 'Explain why this is important. (2 marks)', kind: 'written',
        hints: ['What does acetylcoenzyme A react with?'],
        criteria: marks(['Acetylcoenzyme A must react with the four-carbon molecule to enter the cycle.', 'Regenerating it means the cycle can continue / only a small amount of it is needed for many turns.']),
        model: 'Acetylcoenzyme A combines with the four-carbon molecule to form the six-carbon molecule. Because the four-carbon molecule is regenerated each turn, the cycle can keep accepting acetylcoenzyme A without needing a fresh supply.'},
      {id: 'kr-cyanide', title: 'No oxygen', intro: '<p>Some reactions later in aerobic respiration oxidise reduced NAD back to NAD. Without oxygen these stop, and NAD runs out in the matrix.</p>', prompt: 'Which stages stop?', kind: 'choice',
        choices: [['lk', 'The link reaction and Krebs cycle'], ['gly', 'Only glycolysis'], ['none', 'None of them'], ['ps', 'Photosynthesis']], answer: 'lk',
        hints: ['Which stages in the matrix need NAD?'], correct: 'Both the link reaction and Krebs cycle need NAD to accept hydrogen, so they stop.', retry: 'Glycolysis can continue if NAD is regenerated by making lactate or ethanol.', model: 'The link reaction and Krebs cycle.'},
      {id: 'kr-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “The Krebs cycle is the main source of ATP in aerobic respiration.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['How many ATP does it make directly, and what else does it make?'],
        criteria: marks(['The Krebs cycle makes only a little ATP directly (1 per turn, 2 per glucose) by substrate-level phosphorylation.', 'It produces many reduced coenzymes (reduced NAD) and CO₂.', 'The reduced coenzymes are used later to make most of the ATP, so the Krebs cycle contributes indirectly, not as the main direct source.']),
        model: 'The Krebs cycle makes only 2 ATP per glucose directly. Its main contribution is producing many reduced coenzymes, which are used in a later stage to make most of the ATP. So it is important, but it is not the main direct source of ATP.'}
    ]
  });

  /* Other respiratory substrates */
  const energy = table('Energy released by respiratory substrates', 'Energy released / kJ per gram', ['Substrate', 'Energy'], [['Carbohydrate', '16'], ['Protein', '17'], ['Lipid', '39']]);
  C.add('a5', 'substrates', {
    teaching: '<p>Lipids and proteins can also be respired. Lipids are hydrolysed to glycerol and fatty acids; fatty acids are broken into two-carbon fragments that form acetylcoenzyme A, releasing many reduced coenzymes, so lipids release more energy per gram. Amino acids are deaminated and their carbon skeletons enter respiration at different stages. Photosynthesis and respiration both make ATP by chemiosmosis; photosynthesis reduces NADP and respiration reduces NAD.</p>',
    tasks: [
      {id: 'su2-most', title: 'Most energy per gram', intro: energy, prompt: 'Which substrate releases the most energy per gram?', kind: 'choice',
        choices: [['lipid', 'Lipid'], ['carb', 'Carbohydrate'], ['prot', 'Protein'], ['same', 'They are all the same']], answer: 'lipid',
        hints: ['Find the largest value.'], correct: 'Lipid releases 39 kJ per gram.', retry: 'Read the table.', model: 'Lipid.'},
      {id: 'su2-ratio', title: 'Compare lipid and carbohydrate', intro: energy, prompt: 'How many grams of carbohydrate release the same energy as 4 g of lipid? Give your answer to one decimal place.', kind: 'number', answer: 9.8, tolerance: 0.05, unitLabel: 'g',
        hints: ['4 × 39 ÷ 16.'], correct: '4 × 39 = 156 kJ; 156 ÷ 16 = 9.75, so 9.8 g.', retry: 'Find the energy from the lipid, then divide by 16.', model: '9.8 g.'},
      {id: 'su2-why', title: 'Why lipids release more', intro: '<p>Fatty acids are broken into many two-carbon fragments.</p>', prompt: 'Explain why lipids release more energy per gram than carbohydrates. (2 marks)', kind: 'written',
        hints: ['What do the two-carbon fragments form, and what does that produce?'],
        criteria: marks(['Fatty acids are broken into many two-carbon fragments that form acetylcoenzyme A.', 'This releases many reduced coenzymes (reduced NAD), so more ATP can be made per gram.']),
        model: 'Each fatty acid is broken into many two-carbon fragments that form acetylcoenzyme A, and this releases many reduced coenzymes. These are used to make ATP, so more ATP is produced per gram than from carbohydrate.'},
      {id: 'su2-protein', title: 'Respiring protein', intro: '<p>During long fasting, the body starts to respire amino acids.</p>', prompt: 'What must happen to amino acids before their carbon skeletons can be respired?', kind: 'choice',
        choices: [['deam', 'They are deaminated (the amino group is removed)'], ['phos', 'They are phosphorylated by ATP'], ['join', 'They are joined into proteins'], ['glyc', 'They are converted to glycerol']], answer: 'deam',
        hints: ['Amino acids contain nitrogen.'], correct: 'The amino group is removed (deamination); the remaining carbon skeleton enters respiration.', retry: 'Think about the nitrogen in the amino group.', model: 'Deamination.'},
      {id: 'su2-glycerol', title: 'Products of lipids', intro: '<p>A triglyceride is hydrolysed before it is respired.</p>', prompt: 'How many fatty acids are released from one triglyceride?', kind: 'number', answer: 3, tolerance: 0, unitLabel: 'fatty acids',
        hints: ['A triglyceride is glycerol plus fatty acids.'], correct: 'One glycerol and three fatty acids.', retry: 'Remember the name: tri-glyceride.', model: '3.'},
      {id: 'su2-compare', title: 'Compare the processes', intro: '<p>Both photosynthesis and respiration make ATP.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['right', 'Both make ATP by chemiosmosis; photosynthesis reduces NADP and respiration reduces NAD'], ['swap', 'Photosynthesis reduces NAD; respiration reduces NADP'], ['none', 'Only respiration uses chemiosmosis'], ['same', 'Both reduce NADP']], answer: 'right',
        hints: ['Which coenzyme does each use?'], correct: 'Both use chemiosmosis; photosynthesis uses NADP and respiration NAD.', retry: 'NADP is the photosynthesis coenzyme.', model: 'Chemiosmosis in both; NADP vs NAD.'},
      {id: 'su2-evaluate', title: 'Evaluate the claim', intro: `${energy}<p>A diet book says: “Eat protein instead of fat to give your muscles more energy.”</p>`, prompt: 'Evaluate this claim using the data. (3 marks)', kind: 'written',
        hints: ['Compare the values, and think about how protein is normally used.'],
        criteria: marks(['Lipid releases more energy per gram (39 kJ) than protein (17 kJ), so the claim is not supported by the data.', 'Protein is mainly used to make body proteins; it is respired mainly when other substrates are short / it must first be deaminated.', 'Energy per gram is not the only factor (e.g. how quickly a substrate can be used); no evidence about muscles is given.'], 'Any three.'),
        model: 'The data contradict the claim: lipid releases 39 kJ per gram but protein only 17 kJ. Amino acids must be deaminated first and are mainly used to build proteins. The book gives no evidence about muscle performance, so the claim is not supported.'}
    ]
  });

  /* Biomass and its energy */
  C.add('a5', 'biomass', {
    teaching: '<p>Plants make organic compounds from carbon dioxide; some sugars are respired and some are used to make biological molecules that form biomass. Biomass can be measured as mass of carbon or dry mass of tissue per area. The chemical energy in dry biomass can be estimated by calorimetry: burn a sample and measure the temperature rise of a known mass of water. Energy (J) = mass of water (g) × 4.2 × temperature rise (°C).</p>',
    tasks: [
      {id: 'bm-dry', title: 'Why dry mass?', intro: '<p>An ecologist measures the biomass of grass.</p>', prompt: 'Why is dry mass used rather than fresh mass?', kind: 'choice',
        choices: [['water', 'The water content varies, for example with rainfall, so fresh mass is unreliable'], ['light', 'Dry grass is lighter to carry'], ['energy', 'Water contains most of the energy'], ['fast', 'Drying makes the grass grow faster']], answer: 'water',
        hints: ['What changes from day to day in fresh plants?'], correct: 'The amount of water in plants varies, so dry mass gives a more reliable measure of biomass.', retry: 'Water contains no chemical energy.', model: 'Water content varies.'},
      {id: 'bm-method', title: 'Drying to constant mass', intro: `<p>The graph shows the mass of a grass sample dried in an oven at 80 °C and weighed each day.</p>${dryFig}`, prompt: 'Why is it heated until the mass stops changing?', kind: 'choice',
        choices: [['all', 'To make sure all the water has evaporated'], ['burn', 'To burn the sample'], ['energy', 'To measure the energy'], ['kill', 'Only to kill bacteria']], answer: 'all',
        hints: ['What is lost on drying?'], correct: 'Constant mass shows that all the water has been removed.', retry: 'At 80 °C the sample does not burn.', model: 'All water has gone.'},
      {id: 'bm-calc', title: 'Calorimetry', intro: '<p>1.0 g of dry grass is burned under 200 g of water. The temperature rises from 20.0 °C to 38.5 °C. Energy (J) = mass of water × 4.2 × temperature rise.</p>', prompt: 'Calculate the energy in the grass, in kJ per gram. Give your answer to one decimal place.', kind: 'number', answer: 15.5, tolerance: 0.05, unitLabel: 'kJ g⁻¹',
        hints: ['200 × 4.2 × 18.5 J.'], correct: '200 × 4.2 × 18.5 = 15,540 J = 15.5 kJ per gram.', retry: 'Find the temperature rise first, then convert J to kJ.', model: '15.5 kJ g⁻¹.'},
      {id: 'bm-under', title: 'Why an underestimate?', intro: '<p>Values from a simple calorimeter are usually lower than the true energy content.</p>', prompt: 'Give two reasons why. (2 marks)', kind: 'written',
        hints: ['Where else does the heat go?'],
        criteria: marks(['Heat is lost to the surroundings / air / apparatus rather than the water.', 'The sample may not burn completely.'], 'Any two.'),
        model: 'Some heat is lost to the air and the apparatus instead of heating the water, and the sample may not burn completely, so the measured energy is too low.'},
      {id: 'bm-area', title: 'Biomass per area', intro: '<p>A 0.25 m² quadrat of grass gave 60 g of dry biomass.</p>', prompt: 'Calculate the dry biomass in g per m².', kind: 'number', answer: 240, tolerance: 0, unitLabel: 'g m⁻²',
        hints: ['60 ÷ 0.25.'], correct: '60 ÷ 0.25 = 240 g m⁻².', retry: 'Divide by the quadrat area.', model: '240 g m⁻².'},
      {id: 'bm-sugars', title: 'Where does the sugar go?', intro: '<p>A plant makes sugars by photosynthesis.</p>', prompt: 'Explain why not all the sugar becomes biomass. (2 marks)', kind: 'written',
        hints: ['What else are sugars used for?'],
        criteria: marks(['Some sugars are used as respiratory substrates.', 'Their chemical energy is used / carbon is released as CO₂, so they do not add to biomass; only the rest is used to make biological molecules.']),
        model: 'Some of the sugars are respired to provide energy, releasing the carbon as CO₂. Only the remaining sugars are used to make biological molecules such as cellulose, so not all of it becomes biomass.'},
      {id: 'bm-evaluate', title: 'Evaluate the method', intro: `${table('Energy content of two crops', 'Energy / kJ per gram of dry mass (one burn each)', ['Crop', 'Energy'], [['Maize', '15.5'], ['Rapeseed', '24.0']])}`, prompt: 'A farmer concludes: “Rapeseed gives more energy per hectare, so I should grow it as a fuel crop.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What do the data measure: per gram or per hectare?'],
        criteria: marks(['Rapeseed has more energy per gram of dry mass (24.0 vs 15.5 kJ).', 'The data are per gram, not per hectare; the mass of crop produced per hectare is not given.', 'One burn each / simple calorimetry underestimates; costs and yields also matter.'], 'Any three.'),
        model: 'Rapeseed contains more energy per gram (24.0 compared with 15.5 kJ). But the data are per gram, not per hectare, and maize may produce much more dry mass per hectare. Each value is from one burn with a simple calorimeter, so the conclusion is not supported.'}
    ]
  });
})();
