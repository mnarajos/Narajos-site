/* Topic 2 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table, photo} = C;

  /* Eukaryotic cell structure */
  C.add('a2', 'euk', {
    teaching: '<p>The nucleus holds chromosomes (protein-bound, linear DNA) and nucleoli inside a nuclear envelope with pores. Mitochondria are the site of aerobic respiration; chloroplasts of photosynthesis. Ribosomes make proteins; rough ER has ribosomes and processes proteins; smooth ER makes and processes lipids. The Golgi apparatus modifies and packages proteins and lipids into vesicles. Lysosomes contain digestive enzymes. Plants and many algae have cellulose cell walls and a vacuole; fungi have chitin walls. Cells form tissues, tissues form organs and organs form systems.</p>',
    tasks: [
      {id: 'eu-fungus', title: 'Which organism?', intro: '<p>A cell has a nucleus, mitochondria and a cell wall made of chitin, but no chloroplasts.</p>', prompt: 'Which kind of organism is it from?', kind: 'choice',
        choices: [['fungus', 'A fungus'], ['plant', 'A plant'], ['animal', 'An animal'], ['bacterium', 'A bacterium']], answer: 'fungus',
        hints: ['Which cell wall is made of chitin?'], correct: 'Fungi have cell walls made of chitin; plant walls are cellulose and animal cells have no wall.', retry: 'Animal cells have no cell wall; plant walls are cellulose.', model: 'A fungus.'},
      {id: 'eu-pancreas', title: 'A secretory cell', intro: `${photo('/assets/micrographs/hb-pancreas-tem.webp', 640, 480, 'Transmission electron micrograph of part of a pancreatic cell. A large nucleus fills the centre. Around it, many parallel stacks of membranes run through the cytoplasm. Scale bar 500 nm.', 'Louisa Howard, Dartmouth Electron Microscope Facility. Public domain.')}<p>Cells in the pancreas secrete large amounts of digestive enzymes, which are proteins. The electron micrograph shows part of one of these cells.</p>`, prompt: 'Which organelles would you expect these cells to have in large numbers?', kind: 'choice',
        choices: [['rer', 'Rough endoplasmic reticulum and Golgi apparatus'], ['ser', 'Smooth endoplasmic reticulum and chloroplasts'], ['lys', 'Lysosomes and vacuoles'], ['wall', 'Cell walls and nucleoli']], answer: 'rer',
        hints: ['Proteins are made on ribosomes, then processed and packaged.'], correct: 'Ribosomes on rough ER make and process the proteins; the Golgi apparatus modifies and packages them into vesicles for secretion.', retry: 'Smooth ER makes lipids, not proteins.', model: 'Rough ER and Golgi apparatus.'},
      {id: 'eu-order', title: 'Follow the protein', intro: '<p>A protein is made for secretion from a cell.</p>', prompt: 'Which is the correct order of structures it passes through?', kind: 'choice',
        choices: [['right', 'Ribosome on rough ER → Golgi apparatus → vesicle → cell-surface membrane'], ['golgi', 'Golgi apparatus → rough ER → nucleus → membrane'], ['lys', 'Ribosome → lysosome → mitochondrion → membrane'], ['ser', 'Smooth ER → nucleus → Golgi apparatus → membrane']], answer: 'right',
        hints: ['Made, processed, packaged, released.'], correct: 'Made on ribosomes on rough ER, modified and packaged by the Golgi apparatus, carried in a vesicle to the membrane.', retry: 'The Golgi apparatus packages proteins after the ER.', model: 'Ribosome/RER → Golgi → vesicle → membrane.'},
      {id: 'eu-mito', title: 'Count the mitochondria', intro: `<p>A student counted mitochondria in electron micrographs of three cell types (simulated means).</p>${table('Mitochondria in three cell types', 'Mean mitochondria per cell', ['Cell type', 'Mitochondria'], [['Heart muscle', '5,000'], ['Liver', '2,000'], ['Fat storage', '200']])}`, prompt: 'How many times more mitochondria does a heart muscle cell have than a fat storage cell?', kind: 'number', answer: 25, tolerance: 0, unitLabel: 'times',
        hints: ['⟦5,000|200⟧.'], correct: '⟦5,000|200⟧ = 25 times.', retry: 'Divide the larger value by the smaller one.', model: '25 times.'},
      {id: 'eu-explain', title: 'Explain the difference', intro: `${table('Mitochondria in three cell types', 'Mean mitochondria per cell', ['Cell type', 'Mitochondria'], [['Heart muscle', '5,000'], ['Liver', '2,000'], ['Fat storage', '200']])}`, prompt: 'Explain why heart muscle cells have many more mitochondria than fat storage cells. (2 marks)', kind: 'written',
        hints: ['What happens in mitochondria, and which cell needs more of it?'],
        criteria: marks(['Mitochondria are the site of aerobic respiration, which releases energy / makes ATP.', 'Heart muscle contracts continuously, so needs much more energy (ATP) than fat storage cells.']),
        model: 'Mitochondria are the site of aerobic respiration, which provides ATP. Heart muscle contracts continuously and needs a lot of energy, whereas fat storage cells are much less active.'},
      {id: 'eu-lysosome', title: 'A lysosome disease', intro: '<p>In Tay–Sachs disease, one enzyme in lysosomes does not work. A lipid that it normally breaks down builds up inside nerve cells.</p>', prompt: 'Explain why the lipid builds up. (2 marks)', kind: 'written',
        hints: ['What do lysosomes normally do?'],
        criteria: marks(['Lysosomes contain (hydrolytic) enzymes that break down materials in the cell.', 'Without the working enzyme, the lipid is not broken down, so it accumulates.']),
        model: 'Lysosomes contain enzymes that break down unwanted materials inside cells. Because the enzyme for this lipid does not work, the lipid is not broken down and builds up.'},
      {id: 'eu-evaluate', title: 'Evaluate the claim', intro: '<p>A student looks at a light micrograph of onion epidermis cells. She sees a cell wall, cytoplasm and a nucleus, but no mitochondria or ribosomes. She concludes: “Onion epidermis cells do not have mitochondria or ribosomes.”</p>', prompt: 'Evaluate her conclusion. (3 marks)', kind: 'written',
        hints: ['Could a light microscope show these organelles?'],
        criteria: marks(['Ribosomes are too small to be resolved with a light microscope.', 'Mitochondria are small and often not visible without staining / at this magnification.', 'All eukaryotic cells that respire aerobically contain mitochondria and ribosomes; an electron microscope is needed to check, so the conclusion is not supported.'], 'Any three.'),
        model: 'Not seeing them does not mean they are absent. Ribosomes are far too small for a light microscope, and mitochondria are hard to see without suitable staining. Onion cells make proteins and respire aerobically, so they will have both; an electron micrograph would show them.'}
    ]
  });

  /* Prokaryotic cells and viruses */
  C.add('a2', 'prok', {
    teaching: '<p>Prokaryotic cells are much smaller than eukaryotic cells, with no nucleus or membrane-bound organelles and smaller ribosomes. Bacteria usually have one circular DNA molecule, not wound around histones, free in the cytoplasm. Their cell walls contain murein (peptidoglycan). Many have plasmids, a capsule and flagella. Viruses are acellular and non-living: genetic material, a capsid and attachment proteins.</p>',
    tasks: [
      {id: 'pr-identify', title: 'Identify the cell', intro: `${photo('/assets/catchup-photos/e-coli-sem.webp', 720, 605, 'Scanning electron micrograph of a cluster of rod-shaped Escherichia coli cells, coloured, each about 2 micrometres long.', 'NIAID. Public domain.', '24rem')}<p>The scanning electron micrograph shows cells of <i>Escherichia coli</i>. Each cell is about 2 µm long. Each has a murein cell wall, a single loop of DNA in the cytoplasm and small ribosomes.</p>`, prompt: 'What type of cell is this?', kind: 'choice',
        choices: [['prok', 'A prokaryotic cell'], ['plant', 'A plant cell'], ['fungus', 'A fungal cell'], ['virus', 'A virus']], answer: 'prok',
        hints: ['Murein walls and DNA free in the cytoplasm.'], correct: 'A murein wall, circular DNA free in the cytoplasm and small ribosomes are features of a prokaryotic cell.', retry: 'Viruses are not cells and have no ribosomes.', model: 'Prokaryotic.'},
      {id: 'pr-virus', title: 'Is a virus a cell?', intro: '<p>Influenza viruses contain RNA, a capsid and attachment proteins, surrounded by an envelope.</p>', prompt: 'Why are viruses described as acellular?', kind: 'choice',
        choices: [['acell', 'They are not made of cells: no cytoplasm, ribosomes or cell membrane of their own'], ['small', 'They are smaller than bacteria'], ['rna', 'They contain RNA instead of DNA'], ['nuc', 'They have no nucleus but are otherwise cells']], answer: 'acell',
        hints: ['Acellular means not made of cells.'], correct: 'Viruses have no cytoplasm, ribosomes or cell-surface membrane of their own; they are particles, not cells.', retry: 'Size and type of nucleic acid do not decide whether something is a cell.', model: 'They are not made of cells.'},
      {id: 'pr-size', title: 'Compare sizes', intro: '<p>An <i>E. coli</i> bacterium is about 2 µm long. A human liver cell is about 30 µm across.</p>', prompt: 'How many times wider is the liver cell than the bacterium?', kind: 'number', answer: 15, tolerance: 0, unitLabel: 'times',
        hints: ['⟦30|2⟧.'], correct: '⟦30|2⟧ = 15 times.', retry: 'Divide the liver cell width by the bacterium length.', model: '15 times.'},
      {id: 'pr-penicillin', title: 'Why penicillin works', intro: '<p>Penicillin stops bacteria from making the cross-links in murein.</p>', prompt: 'Explain why penicillin kills bacteria but does not harm human cells. (2 marks)', kind: 'written',
        hints: ['Do human cells have murein?'],
        criteria: marks(['Bacteria have murein / peptidoglycan cell walls; without cross-links the wall is weak and the cell bursts (osmotic lysis).', 'Human cells do not have murein cell walls, so penicillin has nothing to act on.']),
        model: 'Bacterial cell walls contain murein. Without cross-links the wall is weak, and the bacterium can burst as water enters. Human cells have no murein wall, so penicillin does not affect them.'},
      {id: 'pr-structures', title: 'Plasmids and flagella', intro: '<p>Some bacteria carry a plasmid with a gene for antibiotic resistance. Others have a flagellum.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['right', 'Plasmids are small loops of DNA; flagella are used for movement'], ['swap', 'Plasmids are used for movement; flagella contain DNA'], ['nuc', 'Plasmids are found in the nucleus'], ['all', 'All bacteria have plasmids and flagella']], answer: 'right',
        hints: ['Bacteria have no nucleus.'], correct: 'Plasmids are small, circular DNA molecules; a flagellum rotates to move the cell. Many, but not all, bacteria have them.', retry: 'Bacteria have no nucleus.', model: 'Plasmids are DNA loops; flagella move the cell.'},
      {id: 'pr-ribo', title: 'Ribosome size', intro: '<p>Bacterial ribosomes (70S) are smaller than eukaryotic cytoplasmic ribosomes (80S). The antibiotic tetracycline binds to 70S ribosomes.</p>', prompt: 'Suggest why tetracycline can treat a bacterial infection without stopping protein synthesis in the patient’s cytoplasm. (2 marks)', kind: 'written',
        hints: ['Compare the two ribosome types.'],
        criteria: marks(['Tetracycline binds to bacterial (70S) ribosomes and stops bacterial protein synthesis.', 'Human cytoplasmic ribosomes are larger (80S) / a different shape, so tetracycline does not bind to them.']),
        model: 'Tetracycline binds to the smaller 70S ribosomes of bacteria, stopping them making proteins. Human cytoplasmic ribosomes are 80S, so the drug does not bind and protein synthesis in the patient’s cells continues.'},
      {id: 'pr-evaluate', title: 'Evaluate the advice', intro: '<p>A patient with a cold, caused by a virus, asks for antibiotics. A friend says: “Antibiotics kill microbes, so they will cure your cold.”</p>', prompt: 'Evaluate the friend’s advice. (3 marks)', kind: 'written',
        hints: ['What do antibiotics such as penicillin and tetracycline act on?'],
        criteria: marks(['Antibiotics act on bacterial structures such as murein walls or 70S ribosomes.', 'Viruses have no cell wall or ribosomes of their own / are acellular, so antibiotics have no effect on them.', 'So antibiotics will not cure a cold; unnecessary use can also select for resistant bacteria.'], 'Any three.'),
        model: 'Antibiotics target bacterial features such as murein walls or 70S ribosomes. Viruses are acellular and have neither, so antibiotics cannot affect them. The advice is wrong; using antibiotics unnecessarily can also encourage resistant bacteria.'}
    ]
  });

  /* Mitosis and the cell cycle */
  const cycle = table('Cells at each stage', 'Root-tip cells counted (simulated)', ['Stage', 'Number of cells'], [['Interphase', '180'], ['Prophase', '10'], ['Metaphase', '4'], ['Anaphase', '2'], ['Telophase', '4']]);
  C.add('a2', 'mitosis', {
    teaching: '<p>DNA replicates in interphase, so each chromosome has two identical sister chromatids. Prophase: chromosomes condense, the nuclear envelope breaks down and the spindle forms. Metaphase: chromosomes line up at the equator on spindle fibres. Anaphase: centromeres divide and chromatids are pulled to opposite poles. Telophase: nuclear envelopes reform. Cytokinesis divides the cytoplasm, giving two genetically identical cells. Prokaryotes divide by binary fission.</p>',
    tasks: [
      {id: 'mi-stage', title: 'Name the stage', intro: `${photo('/assets/catchup-photos/mitosis-three-stages.webp', 640, 212, 'Fluorescence micrograph of three human cells in mitosis, with chromosomes stained blue and spindle fibres red.', 'Laura Trinkle-Mulcahy, Wellcome Collection. CC BY 4.0.')}<p>The photograph shows three human cells in mitosis. Chromosomes are blue and spindle fibres are red. In the middle cell, chromatids are moving towards opposite poles of the spindle.</p>`, prompt: 'Which stage is this?', kind: 'choice',
        choices: [['ana', 'Anaphase'], ['meta', 'Metaphase'], ['pro', 'Prophase'], ['telo', 'Telophase']], answer: 'ana',
        hints: ['When do centromeres divide?'], correct: 'In anaphase the centromeres divide and chromatids are pulled to opposite poles.', retry: 'In metaphase the chromosomes are lined up at the equator.', model: 'Anaphase.'},
      {id: 'mi-order', title: 'Put them in order', intro: '<p>Four events in mitosis: (W) nuclear envelopes reform; (X) chromosomes line up at the equator; (Y) chromosomes condense; (Z) chromatids separate.</p>', prompt: 'What is the correct order?', kind: 'choice',
        choices: [['right', 'Y, X, Z, W'], ['wrong1', 'X, Y, Z, W'], ['wrong2', 'Y, Z, X, W'], ['wrong3', 'W, Y, X, Z']], answer: 'right',
        hints: ['Prophase, metaphase, anaphase, telophase.'], correct: 'Condense (prophase), line up (metaphase), separate (anaphase), envelopes reform (telophase).', retry: 'Start with prophase.', model: 'Y, X, Z, W.'},
      {id: 'mi-dna', title: 'DNA content', intro: '<p>A cell in early interphase contains 12 pg of DNA.</p>', prompt: 'How much DNA does it contain at metaphase?', kind: 'number', answer: 24, tolerance: 0, unitLabel: 'pg',
        hints: ['When is DNA replicated?'], correct: 'DNA is replicated in interphase, so at metaphase there is twice as much: 24 pg.', retry: 'Each chromosome is two chromatids by metaphase.', model: '24 pg.'},
      {id: 'mi-time', title: 'Time in each stage', intro: `${photo('/assets/catchup-photos/onion-root-mitosis.webp', 640, 656, 'Light micrograph of stained onion root-tip cells. Most cells have a round nucleus; a few show condensed chromosomes at different stages of mitosis.', 'staticd, Wikimedia Commons. CC BY-SA 3.0.', '22rem')}${cycle}<p>The cell cycle in these root-tip cells takes 20 hours. Assume the proportion of cells in a stage is proportional to the time spent in it.</p>`, prompt: 'Calculate how long these cells spend in prophase, in minutes.', kind: 'number', answer: 60, tolerance: 0, unitLabel: 'minutes',
        hints: ['10 out of 200 cells are in prophase.'], correct: 'Total = 200 cells; ⟦10|200⟧ = 0.05; 0.05 × 20 h = 1 h = 60 minutes.', retry: 'Find the fraction in prophase, multiply by 20 hours, then convert to minutes.', model: '60 minutes.'},
      {id: 'mi-identical', title: 'Explain why identical', intro: '<p>A skin cell divides by mitosis to repair a cut.</p>', prompt: 'Explain why the two daughter cells are genetically identical. (2 marks)', kind: 'written',
        hints: ['What happens to DNA in interphase, and to chromatids in anaphase?'],
        criteria: marks(['DNA is replicated (semi-conservatively) in interphase, so sister chromatids are identical.', 'In anaphase, sister chromatids are separated, one to each pole, so each daughter cell gets one copy of every chromosome.']),
        model: 'Each chromosome is copied in interphase, forming two identical sister chromatids. In anaphase the chromatids of each chromosome are pulled to opposite poles, so each new nucleus gets an identical set.'},
      {id: 'mi-cancer', title: 'Treating cancer', intro: '<p>Vincristine is a cancer drug. It stops spindle fibres forming.</p>', prompt: 'Explain how vincristine slows the growth of a tumour. (2 marks)', kind: 'written',
        hints: ['Which stages need spindle fibres?'],
        criteria: marks(['Without spindle fibres, chromosomes cannot line up / chromatids cannot be separated (metaphase / anaphase).', 'So mitosis stops and cancer cells cannot divide / the rate of cell division falls.']),
        model: 'Spindle fibres attach to chromosomes and pull chromatids apart. Without them, cells cannot complete metaphase and anaphase, so mitosis stops and tumour cells cannot divide.'},
      {id: 'mi-evaluate', title: 'Evaluate the drug', intro: '<p>Vincristine stops spindle fibres forming in all dividing cells. Cancer cells divide much more often than most body cells, but cells in hair follicles and bone marrow also divide often.</p>', prompt: 'A student says: “Vincristine only harms cancer cells.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Which other cells divide often?'],
        criteria: marks(['For: cancer cells divide most often, so they are affected most.', 'Against: the drug acts on every dividing cell, not only cancer cells.', 'Hair follicle and bone marrow cells also divide often, so side effects such as hair loss / fewer blood cells are likely.']),
        model: 'Cancer cells divide most often, so they are affected most. But vincristine acts on any cell that is dividing, including hair follicle and bone marrow cells, so it also harms healthy cells, causing side effects such as hair loss.'}
    ]
  });

  /* Fluid-mosaic model and RP4 */
  const beet = table('Beetroot pigment results', 'Absorbance of the surrounding solution after 30 minutes (simulated)', ['Temperature / °C', 'Absorbance'], [['20', '0.10'], ['40', '0.14'], ['50', '0.35'], ['60', '0.80'], ['70', '0.95']]);
  C.add('a2', 'membrane', {
    teaching: '<p>Membranes follow the fluid-mosaic model: a phospholipid bilayer (fluid, because phospholipids move) with proteins scattered through it (a mosaic). Glycoproteins and glycolipids act as receptors and in recognition; cholesterol restricts phospholipid movement, making the membrane more stable. In required practical 4, damaged membranes let more red pigment leak from beetroot, measured with a colorimeter.</p>',
    tasks: [
      {id: 'me-fluid', title: 'Why “fluid mosaic”?', intro: '<p>Cell membranes are described by the fluid-mosaic model.</p>', prompt: 'Which explains the name?', kind: 'choice',
        choices: [['right', 'Phospholipids can move (fluid); proteins are scattered like tiles (mosaic)'], ['liquid', 'Membranes are made of water (fluid) and sugars (mosaic)'], ['rigid', 'Proteins move (fluid); phospholipids are fixed (mosaic)'], ['colour', 'The membrane is liquid and multicoloured']], answer: 'right',
        hints: ['Which molecules move, and which are scattered?'], correct: 'The phospholipids can move within the bilayer, and proteins are scattered through it like tiles in a mosaic.', retry: 'Think about phospholipids and proteins.', model: 'Moving phospholipids; scattered proteins.'},
      {id: 'me-read', title: 'Read the results', intro: `<p>Beetroot cylinders were placed in water at different temperatures. A colorimeter measured how much red pigment leaked out.</p>${beet}`, prompt: 'Between which two temperatures does absorbance increase the most?', kind: 'choice',
        choices: [['5060', '50 and 60 °C'], ['2040', '20 and 40 °C'], ['4050', '40 and 50 °C'], ['6070', '60 and 70 °C']], answer: '5060',
        hints: ['Find the biggest difference between neighbouring rows.'], correct: 'From 0.35 to 0.80: an increase of 0.45, the largest.', retry: 'Subtract each value from the next.', model: '50 and 60 °C.'},
      {id: 'me-percent', title: 'How much more pigment?', intro: beet, prompt: 'Calculate the percentage increase in absorbance from 50 °C to 60 °C. Give your answer to the nearest whole number.', kind: 'number', answer: 129, tolerance: 0.5, unitLabel: '%',
        hints: ['⟦0.80 − 0.35|0.35⟧ × 100.'], correct: '⟦0.80 − 0.35|0.35⟧ × 100% = 128.6%, so 129%.', retry: 'Divide the increase by the 50 °C value.', model: '129%.'},
      {id: 'me-explain', title: 'Explain the leak', intro: beet, prompt: 'Explain why more pigment leaks out at 60 °C than at 20 °C. (3 marks)', kind: 'written',
        hints: ['What happens to phospholipids and to proteins as temperature rises?'],
        criteria: marks(['Phospholipids gain kinetic energy and move more, so the membrane becomes more permeable / fluid.', 'Membrane proteins denature (at high temperature), leaving gaps.', 'So pigment (from the vacuole) leaks out more easily, giving higher absorbance.']),
        model: 'At higher temperature, phospholipids move more, so the membrane becomes more permeable. Above about 50 °C, membrane proteins denature and leave gaps. More red pigment leaks out, so absorbance is higher.'},
      {id: 'me-control', title: 'Control the variables', intro: '<p>A student repeats the investigation.</p>', prompt: 'Which variable must be kept the same so that the results are comparable?', kind: 'choice',
        choices: [['size', 'The size of the beetroot cylinders and the volume of water'], ['temp', 'The temperature of the water'], ['abs', 'The absorbance of the solution'], ['leak', 'The amount of pigment that leaks out']], answer: 'size',
        hints: ['Temperature is the independent variable.'], correct: 'Cylinder size (surface area) and water volume affect how much pigment ends up in the solution, so they must be kept the same.', retry: 'Temperature is being changed on purpose.', model: 'Cylinder size and volume of water.'},
      {id: 'me-cholesterol', title: 'Role of cholesterol', intro: '<p>Cholesterol molecules sit between phospholipids in animal cell membranes.</p>', prompt: 'Predict and explain the effect of removing cholesterol on the permeability of an animal cell-surface membrane. (2 marks)', kind: 'written',
        hints: ['What does cholesterol do to phospholipid movement?'],
        criteria: marks(['Cholesterol restricts the movement of phospholipids / makes the membrane more stable.', 'Without it, the membrane would be more fluid, so more permeable / substances would leak out more easily.']),
        model: 'Cholesterol restricts phospholipid movement, making the membrane more stable. Without it the membrane would be more fluid and permeable, so more would leak out.'},
      {id: 'me-evaluate', title: 'Evaluate the conclusion', intro: `${beet}<p>Each temperature was tested once.</p>`, prompt: 'A student concludes: “Beetroot cell membranes are completely destroyed above 50 °C.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Does absorbance keep rising? How many repeats?'],
        criteria: marks(['For: absorbance rises sharply above 50 °C, showing much more leakage / membrane damage.', 'Absorbance still rises from 60 to 70 °C, so the membranes were not completely destroyed at 60 °C / “completely” is not shown.', 'Only one reading per temperature / no repeats; temperatures between 50 and 60 °C not tested.'], 'Any three.'),
        model: 'Absorbance rises sharply above 50 °C, so membranes are much more permeable. But it keeps rising to 70 °C, so they were not completely destroyed at 60 °C, and colour only shows leakage, not destruction. Each temperature was tested once, so the results may not be repeatable.'}
    ]
  });

  /* Simple and facilitated diffusion */
  const glut = table('Glucose uptake by red blood cells', 'Rate of glucose uptake (simulated)', ['External glucose / mmol dm⁻³', 'Rate / arbitrary units'], [['1', '10'], ['2', '20'], ['5', '40'], ['10', '48'], ['20', '50']]);
  C.add('a2', 'diffusion', {
    teaching: '<p>Simple diffusion is the net movement of molecules from a higher to a lower concentration, directly through the phospholipid bilayer; only small, non-polar or lipid-soluble molecules such as O₂ and CO₂ do this. Facilitated diffusion uses channel proteins (water-filled pores for ions) or carrier proteins (which change shape when a specific molecule binds). Both are passive. The rate depends on surface area, the concentration difference and the number of channel or carrier proteins.</p>',
    tasks: [
      {id: 'di-oxygen', title: 'Which route?', intro: '<p>Oxygen moves from the blood into a muscle cell. Glucose also enters the cell.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['right', 'Oxygen diffuses through the bilayer; glucose needs carrier proteins'], ['both', 'Both diffuse directly through the bilayer'], ['swap', 'Oxygen needs carrier proteins; glucose diffuses through the bilayer'], ['atp', 'Both need ATP']], answer: 'right',
        hints: ['Oxygen is small and non-polar; glucose is larger and polar.'], correct: 'Small, non-polar O₂ crosses the bilayer by simple diffusion; glucose needs carrier proteins (facilitated diffusion).', retry: 'Glucose is too large and polar to cross the bilayer itself.', model: 'Oxygen: simple diffusion; glucose: facilitated diffusion.'},
      {id: 'di-passive', title: 'Passive or active?', intro: '<p>A cell is treated with cyanide, which stops ATP production. Glucose still enters by facilitated diffusion.</p>', prompt: 'Why does facilitated diffusion continue?', kind: 'choice',
        choices: [['passive', 'It is passive: it does not use ATP'], ['store', 'The cell has stored ATP for diffusion'], ['cyan', 'Cyanide speeds up carrier proteins'], ['active', 'It uses ATP from outside the cell']], answer: 'passive',
        hints: ['Does facilitated diffusion need energy from ATP?'], correct: 'Facilitated diffusion is passive: molecules move down their concentration gradient without ATP.', retry: 'Both simple and facilitated diffusion are passive.', model: 'It is passive.'},
      {id: 'di-read', title: 'Read the table', intro: glut, prompt: 'By how much does the rate increase when external glucose rises from 1 to 2 mmol dm⁻³?', kind: 'number', answer: 10, tolerance: 0, unitLabel: 'arbitrary units',
        hints: ['20 − 10.'], correct: '20 − 10 = 10 units: the rate doubles as concentration doubles.', retry: 'Subtract the two rates.', model: '10.'},
      {id: 'di-level', title: 'Why does it level off?', intro: glut, prompt: 'Explain why the rate of glucose uptake levels off above 10 mmol dm⁻³. (2 marks)', kind: 'written',
        hints: ['What limits facilitated diffusion when glucose is plentiful?'],
        criteria: marks(['Glucose enters by facilitated diffusion through carrier proteins.', 'At high concentration all the carrier proteins are in use / saturated, so the number of carriers limits the rate.']),
        model: 'Glucose enters through carrier proteins. At high concentrations all the carriers are working as fast as they can, so adding more glucose cannot increase the rate: the number of carrier proteins is limiting.'},
      {id: 'di-cf', title: 'A faulty channel', intro: '<p>In cystic fibrosis, a channel protein called CFTR, which lets chloride ions out of cells lining the lungs, does not work.</p>', prompt: 'Why can chloride ions not simply diffuse through the phospholipid bilayer instead?', kind: 'choice',
        choices: [['charged', 'Ions are charged, so they cannot pass through the hydrophobic core of the bilayer'], ['big', 'Chloride ions are larger than proteins'], ['atp', 'Diffusion of ions needs ATP'], ['grad', 'Ions only move against their concentration gradient']], answer: 'charged',
        hints: ['What is the middle of the bilayer like?'], correct: 'Charged ions are repelled by the hydrophobic fatty acid tails, so they need channel proteins.', retry: 'Think about the hydrophobic tails.', model: 'Ions are charged and cannot cross the hydrophobic core.'},
      {id: 'di-sa', title: 'Surface area', intro: '<p>Red blood cells are biconcave discs. A disc-shaped cell has a larger surface area than a sphere of the same volume.</p>', prompt: 'Explain how the biconcave shape increases the rate of oxygen diffusion into a red blood cell. (2 marks)', kind: 'written',
        hints: ['Which factor in the key points does shape change?'],
        criteria: marks(['Larger surface area (for the same volume).', 'So more oxygen molecules can diffuse across the membrane per second / shorter distance to the centre.']),
        model: 'The biconcave shape gives a larger surface area for its volume, so more oxygen can diffuse in per second; it also shortens the distance to the centre of the cell.'},
      {id: 'di-evaluate', title: 'Evaluate the claim', intro: `${glut}<p>Each value is a single reading from one sample of blood.</p>`, prompt: 'A student concludes: “The rate of glucose uptake is always proportional to glucose concentration.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Is it proportional across the whole range?'],
        criteria: marks(['For: from 1 to 2 mmol dm⁻³ the rate doubles (10 to 20), so it is proportional at low concentration.', 'Against: above 5 mmol dm⁻³ the rate levels off (48 to 50), so it is not always proportional.', 'Each value is a single reading from one sample, so an anomalous result could not be identified and no mean could be calculated.'], 'Any three.'),
        model: 'At low concentrations the rate is proportional: 10 to 20 units as glucose doubles from 1 to 2. But above 5 mmol dm⁻³ the rate levels off, reaching only 50 at 20 mmol dm⁻³, because carriers are saturated. Each value is a single reading, so an anomalous result could not be identified. The conclusion is not supported.'}
    ]
  });

  /* Antigens and phagocytosis */
  C.add('a2', 'phago', {
    teaching: '<p>Surface molecules, especially proteins, let the immune system recognise pathogens, cells from other organisms of the same species, abnormal body cells and toxins. An antigen is a molecule, often a protein, that the immune system recognises as foreign and that stimulates an immune response. If a pathogen’s antigens change, existing memory cells may recognise it less well (antigen variability). In phagocytosis, a phagocyte engulfs a pathogen into a phagosome; a lysosome fuses with it and its enzymes break the pathogen down.</p>',
    tasks: [
      {id: 'ph-antigen', title: 'What is an antigen?', intro: '<p>A doctor says a bacterium has “antigens on its surface”.</p>', prompt: 'What is an antigen?', kind: 'choice',
        choices: [['right', 'A molecule, often a protein, that stimulates an immune response'], ['antibody', 'A protein made by white blood cells to destroy pathogens'], ['toxin', 'Any poison made by a bacterium'], ['cell', 'A type of white blood cell']], answer: 'right',
        hints: ['Antigens stimulate the response; antibodies are made in response to them.'], correct: 'An antigen is a molecule (often a protein) that stimulates an immune response, such as the production of antibodies.', retry: 'Antibodies are proteins made in response to antigens.', model: 'A molecule that stimulates an immune response.'},
      {id: 'ph-order', title: 'Phagocytosis in order', intro: `${photo('/assets/catchup-photos/phagocytosis-tem.webp', 640, 589, 'Transmission electron micrograph of a white blood cell. A large, dark, rounded cell sits inside its cytoplasm, surrounded by a membrane.', 'Dr Jeremy Skepper, Wellcome Collection. CC BY 4.0.', '22rem')}<p>The electron micrograph shows a phagocyte that has engulfed another cell. Four events: (P) a lysosome fuses with the phagosome; (Q) the phagocyte engulfs the bacterium; (R) enzymes hydrolyse the bacterium; (S) the bacterium is enclosed in a phagosome.</p>`, prompt: 'What is the correct order?', kind: 'choice',
        choices: [['right', 'Q, S, P, R'], ['w1', 'S, Q, R, P'], ['w2', 'Q, P, S, R'], ['w3', 'P, Q, S, R']], answer: 'right',
        hints: ['Engulf first; enzymes act last.'], correct: 'Engulf, enclose in a phagosome, lysosome fuses, enzymes hydrolyse the bacterium.', retry: 'The lysosome fuses with the phagosome after the bacterium is enclosed.', model: 'Q, S, P, R.'},
      {id: 'ph-rate', title: 'How many bacteria?', intro: '<p>In a simulated experiment, one phagocyte engulfed 6 bacteria in 15 minutes.</p>', prompt: 'At this rate, how many bacteria would 50 phagocytes engulf in one hour?', kind: 'number', answer: 1200, tolerance: 0, unitLabel: 'bacteria',
        hints: ['One phagocyte: 6 × 4 per hour.'], correct: '6 × 4 = 24 per hour; 24 × 50 = 1,200 bacteria.', retry: 'Find the rate per hour for one phagocyte first.', model: '1,200.'},
      {id: 'ph-transplant', title: 'Transplant rejection', intro: '<p>A patient receives a kidney from an unrelated donor. Their immune system attacks the kidney.</p>', prompt: 'Explain why the patient’s immune system recognises the donated kidney as foreign. (2 marks)', kind: 'written',
        hints: ['What is on the surface of the donor’s cells?'],
        criteria: marks(['The donor’s cells have different (surface) proteins / antigens from the patient’s.', 'The immune system recognises these as non-self / foreign antigens, triggering a response.']),
        model: 'The donor’s cells carry surface proteins that differ from the patient’s own. The immune system recognises these as foreign (non-self) antigens and responds against the kidney.'},
      {id: 'ph-flu', title: 'A new flu strain', intro: '<p>Every year, the influenza virus changes some of its surface antigens.</p>', prompt: 'Explain why someone who had flu last year can catch flu again this year. (2 marks)', kind: 'written',
        hints: ['Use the idea of antigen variability.'],
        criteria: marks(['The virus’s antigens have changed (antigen variability).', 'Memory cells from last year no longer recognise the new antigens well, so there is no rapid response.']),
        model: 'The virus’s surface antigens have changed, so memory cells from last year’s infection no longer recognise them well. There is no rapid secondary response, so the person can become ill again.'},
      {id: 'ph-lysosome', title: 'Lysosome enzymes', intro: '<p>In one rare condition, phagocytes engulf bacteria normally, but their lysosomes lack working enzymes.</p>', prompt: 'Which outcome is most likely?', kind: 'choice',
        choices: [['survive', 'Engulfed bacteria are not broken down, so infections persist'], ['none', 'Phagocytes cannot engulf bacteria'], ['more', 'Bacteria are destroyed faster'], ['antigen', 'Bacteria lose their antigens']], answer: 'survive',
        hints: ['Which step needs lysosome enzymes?'], correct: 'Lysosome enzymes hydrolyse the bacterium in the phagosome. Without them, engulfed bacteria survive.', retry: 'Engulfing still happens.', model: 'Bacteria are not broken down.'},
      {id: 'ph-evaluate', title: 'Evaluate the claim', intro: `<p>Researchers counted live bacteria in two samples of blood (simulated).</p>${table('Bacteria in blood samples', 'Live bacteria per cm³', ['Time / min', 'With phagocytes', 'Phagocytes removed'], [['0', '1,000', '1,000'], ['60', '200', '950']])}`, prompt: 'A student concludes: “Phagocytes kill 80% of bacteria in an hour in every person.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Calculate the percentage, then think about what the data cover.'],
        criteria: marks(['For: with phagocytes, bacteria fell from 1,000 to 200, an 80% fall.', 'The sample without phagocytes barely fell (1,000 to 950), so phagocytes caused most of the fall.', 'Only one sample / one person / simulated data / other cells may also act, so “every person” is not supported.'], 'Any three.'),
        model: 'With phagocytes the count fell from 1,000 to 200, an 80% fall, and without them it barely changed, so phagocytes caused most of the fall. But this is one sample, so it cannot show the same happens in every person.'}
    ]
  });
})();
