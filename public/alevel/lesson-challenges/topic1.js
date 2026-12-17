/* Topic 1 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier Topic 1 lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;

  /* Monomers, polymers, condensation and hydrolysis */
  C.add('a1', 'monopoly', {
    teaching: '<p>A monomer is a small unit that can join to others; a polymer contains many monomers. Monosaccharides, amino acids and nucleotides are monomers. A condensation reaction joins two molecules with a new covalent bond and releases water. Hydrolysis uses water to break a covalent bond.</p>',
    tasks: [
      {id: 'mp-monomer', title: 'Spot the monomer', intro: '<p>Starch, proteins and DNA are all polymers.</p>', prompt: 'Which list gives the monomers of these three polymers, in order?', kind: 'choice',
        choices: [['right', 'Monosaccharides, amino acids, nucleotides'], ['fatty', 'Fatty acids, amino acids, nucleotides'], ['swap', 'Amino acids, monosaccharides, nucleotides'], ['glycerol', 'Glycerol, amino acids, monosaccharides']], answer: 'right',
        hints: ['Starch is a carbohydrate.'], correct: 'Starch is made of monosaccharides (glucose), proteins of amino acids and DNA of nucleotides.', retry: 'Match each polymer to the type of molecule it is.', model: 'Monosaccharides, amino acids, nucleotides.'},
      {id: 'mp-reaction', title: 'Name the reaction', intro: '<p>In the stomach, the enzyme pepsin breaks bonds between amino acids in a protein. Water molecules are used.</p>', prompt: 'Which type of reaction is this?', kind: 'choice',
        choices: [['hydro', 'Hydrolysis'], ['cond', 'Condensation'], ['ox', 'Oxidation'], ['denat', 'Denaturation']], answer: 'hydro',
        hints: ['Is water used or released?'], correct: 'Water is used to break covalent bonds between monomers: hydrolysis.', retry: 'In condensation, water is released.', model: 'Hydrolysis.'},
      {id: 'mp-water', title: 'Count the water', intro: '<p>A polypeptide of 51 amino acids is made by condensation reactions, with the amino acids joined in a single chain.</p>', prompt: 'How many water molecules are released when this chain is made?', kind: 'number', answer: 50, tolerance: 0, unitLabel: 'molecules',
        hints: ['How many bonds join 51 units in a line?'], correct: '51 monomers in a chain are joined by 50 bonds, and each condensation releases one water molecule: 50.', retry: 'Draw 4 monomers in a line: how many bonds join them?', model: '50 water molecules.'},
      {id: 'mp-hydrolyse', title: 'Water needed for hydrolysis', intro: '<p>A starch molecule in a seed contains 3,000 glucose monomers in one unbranched chain. It is completely hydrolysed to glucose.</p>', prompt: 'How many water molecules are used?', kind: 'number', answer: 2999, tolerance: 0, unitLabel: 'molecules',
        hints: ['One water molecule is used for each bond broken.'], correct: '3,000 monomers in a chain have 2,999 bonds; hydrolysing each uses one water molecule.', retry: 'Count the bonds between the monomers, not the monomers.', model: '2,999 water molecules.'},
      {id: 'mp-explain', title: 'Explain the difference', intro: '<p>A student says: “Condensation and hydrolysis are the same reaction, because both involve water.”</p>', prompt: 'Explain how condensation and hydrolysis differ. (2 marks)', kind: 'written',
        hints: ['Compare what happens to the bond and to the water in each.'],
        criteria: marks(['Condensation joins two molecules with a (new) covalent bond and releases water.', 'Hydrolysis breaks a covalent bond and uses / adds water.']),
        model: 'Condensation joins two molecules by forming a covalent bond, releasing a water molecule. Hydrolysis is the reverse: water is used to break a covalent bond, splitting the molecule.'},
      {id: 'mp-mass', title: 'Mass of a polymer', intro: '<p>Each glucose monomer has a relative mass of 180 and water has a relative mass of 18. A chain of 10 glucose monomers is made by condensation.</p>', prompt: 'Calculate the relative mass of the chain.', kind: 'number', answer: 1638, tolerance: 0, unitLabel: '',
        hints: ['10 × 180, then subtract the water released.'], correct: '10 × 180 = 1,800. Nine water molecules are released: 9 × 18 = 162. 1,800 − 162 = 1,638.', retry: 'Subtract the mass of one water molecule for each bond formed.', model: '1,638.'},
      {id: 'mp-evaluate', title: 'Evaluate the claim', intro: '<p>A food label says: “Our drink contains no sugar. It is sweetened with maltodextrin, a polymer of glucose.” Maltodextrin is hydrolysed by enzymes in the gut.</p>', prompt: 'Evaluate the claim that drinking it adds no sugar to the body. (3 marks)', kind: 'written',
        hints: ['What are the products of hydrolysing maltodextrin?'],
        criteria: marks(['For: maltodextrin is a polymer, not a free sugar, as sold.', 'Against: hydrolysis breaks the glycosidic / covalent bonds, releasing glucose.', 'So glucose (a sugar) is absorbed after digestion; the claim is misleading.'], 'Any three.'),
        model: 'As sold, maltodextrin is a polymer rather than free sugar. But enzymes in the gut hydrolyse the bonds between its glucose monomers, releasing glucose, which is absorbed. So it does add sugar to the body; the claim is misleading.'}
    ]
  });

  /* Monosaccharides and disaccharides */
  C.add('a1', 'sugars', {
    teaching: '<p>Monosaccharides include glucose, galactose and fructose. Two monosaccharides join by condensation, forming a glycosidic bond and releasing water. Maltose = glucose + glucose; sucrose = glucose + fructose; lactose = glucose + galactose. α-glucose and β-glucose differ in the position of the OH on carbon 1: below the ring in α, above the ring in β.</p>',
    tasks: [
      {id: 'su-lactose', title: 'Milk sugar', intro: '<p>Lactose is the sugar in milk.</p>', prompt: 'Which two monosaccharides make lactose?', kind: 'choice',
        choices: [['gal', 'Glucose and galactose'], ['fru', 'Glucose and fructose'], ['glu', 'Glucose and glucose'], ['frugal', 'Fructose and galactose']], answer: 'gal',
        hints: ['Maltose is glucose + glucose; sucrose is glucose + fructose.'], correct: 'Lactose = glucose + galactose.', retry: 'Sucrose contains fructose; maltose contains two glucose.', model: 'Glucose and galactose.'},
      {id: 'su-isomer', title: 'α or β?', intro: '<p>In one isomer of glucose, the OH group on carbon 1 is above the ring.</p>', prompt: 'Which isomer is it?', kind: 'choice',
        choices: [['beta', 'β-glucose'], ['alpha', 'α-glucose'], ['fru', 'Fructose'], ['gal', 'Galactose']], answer: 'beta',
        hints: ['In α-glucose the OH on carbon 1 is below the ring.'], correct: 'Above the ring on carbon 1 is β-glucose.', retry: 'α has the OH below the ring.', model: 'β-glucose.'},
      {id: 'su-bond', title: 'Making sucrose', intro: '<p>Sugar cane makes sucrose from glucose and fructose.</p>', prompt: 'Which reaction joins them, and which bond forms?', kind: 'choice',
        choices: [['cond', 'Condensation; a glycosidic bond'], ['hyd', 'Hydrolysis; a glycosidic bond'], ['pep', 'Condensation; a peptide bond'], ['est', 'Condensation; an ester bond']], answer: 'cond',
        hints: ['Two monosaccharides join, releasing water.'], correct: 'Condensation joins the monosaccharides with a glycosidic bond, releasing water.', retry: 'Peptide bonds join amino acids; ester bonds form in lipids.', model: 'Condensation; glycosidic bond.'},
      {id: 'su-formula', title: 'Formula of a disaccharide', intro: '<p>Glucose and fructose both have the formula C₆H₁₂O₆.</p>', prompt: 'How many hydrogen atoms does one molecule of sucrose contain?', kind: 'number', answer: 22, tolerance: 0, unitLabel: 'atoms',
        hints: ['Add the two monosaccharides, then remove H₂O.'], correct: '2 × 12 = 24 hydrogen atoms; condensation releases H₂O, removing 2. Sucrose is C₁₂H₂₂O₁₁.', retry: 'Water (H₂O) is released when the glycosidic bond forms.', model: '22 (C₁₂H₂₂O₁₁).'},
      {id: 'su-lactase', title: 'Lactose-free milk', intro: '<p>Lactose-free milk is made by adding the enzyme lactase, which hydrolyses lactose.</p>', prompt: 'Explain why lactose-free milk tastes sweeter than ordinary milk, even though no sugar is added. (2 marks)', kind: 'written',
        hints: ['How many sugar molecules are there before and after?'],
        criteria: marks(['Lactase hydrolyses lactose into glucose and galactose.', 'There are now two monosaccharide molecules for every lactose molecule / glucose tastes sweeter than lactose.']),
        model: 'Lactase hydrolyses each lactose molecule into glucose and galactose. This doubles the number of sugar molecules, and glucose tastes sweeter than lactose, so the milk tastes sweeter without any sugar being added.'},
      {id: 'su-percent', title: 'How much was hydrolysed?', intro: '<p>A carton of ordinary milk contains 4.8 g of lactose per 100 cm³. After treatment with lactase, it contains 0.1 g per 100 cm³.</p>', prompt: 'Calculate the percentage of lactose hydrolysed. Give your answer to one decimal place.', kind: 'number', answer: 97.9, tolerance: 0.05, unitLabel: '%',
        hints: ['(4.8 − 0.1) ÷ 4.8 × 100.'], correct: '(4.8 − 0.1) ÷ 4.8 × 100 = 97.9%.', retry: 'Divide the decrease by the starting value.', model: '97.9%.'},
      {id: 'su-evaluate', title: 'Evaluate the label', intro: '<p>A lactose-free milk carton says: “Suitable for people with lactose intolerance. 0.1 g lactose per 100 cm³.” People with lactose intolerance produce little lactase.</p>', prompt: 'A student says: “This milk contains no lactose, so it is completely safe for everyone with lactose intolerance.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Is 0.1 g the same as none?'],
        criteria: marks(['The milk still contains some lactose (0.1 g per 100 cm³), so “no lactose” is wrong.', 'Most (about 98%) has been hydrolysed, so most people are unlikely to have symptoms.', 'People differ in how much lactase they make / how much milk they drink, so some may still have symptoms.'], 'Any three.'),
        model: 'The milk is not lactose-free: it still has 0.1 g per 100 cm³. About 98% has been hydrolysed, so most people with lactose intolerance will probably be fine. But people differ in how much lactase they make and how much they drink, so it may not be safe for everyone.'}
    ]
  });

  /* Biochemical tests */
  const calib = table('Glucose calibration readings', 'Absorbance after Benedict’s test (simulated)', ['Glucose / mmol dm⁻³', 'Absorbance'], [['0', '0.00'], ['2', '0.20'], ['4', '0.40'], ['6', '0.60'], ['8', '0.80']]);
  C.add('a1', 'tests', {
    teaching: '<p>Reducing sugars: heat with Benedict’s reagent; a brick-red precipitate is positive. Non-reducing sugars: if Benedict’s stays blue, boil a new sample with dilute hydrochloric acid, neutralise with sodium hydrogencarbonate, then repeat the Benedict’s test. Starch: iodine/potassium iodide turns blue-black. Lipids: emulsion test gives a white emulsion. Proteins: biuret turns purple. A calibration curve from known glucose concentrations estimates an unknown concentration.</p>',
    tasks: [
      {id: 'te-iodine', title: 'Which test?', intro: '<p>A student wants to know whether a potato extract contains starch.</p>', prompt: 'Which reagent and positive result should they use?', kind: 'choice',
        choices: [['iodine', 'Iodine/potassium iodide; orange to blue-black'], ['ben', 'Benedict’s reagent; blue to brick red'], ['biuret', 'Biuret reagent; blue to purple'], ['eth', 'Ethanol then water; white emulsion']], answer: 'iodine',
        hints: ['Benedict’s detects reducing sugars.'], correct: 'Iodine/potassium iodide turns from orange to blue-black with starch.', retry: 'Which test is specific to starch?', model: 'Iodine/potassium iodide: blue-black.'},
      {id: 'te-sucrose', title: 'A non-reducing sugar', intro: '<p>A solution of table sugar (sucrose) stays blue when heated with Benedict’s reagent.</p>', prompt: 'What should the student do next to show that sucrose is present?', kind: 'choice',
        choices: [['acid', 'Boil a new sample with dilute HCl, neutralise with sodium hydrogencarbonate, then heat with Benedict’s'], ['longer', 'Heat the same tube with Benedict’s for longer'], ['iodine', 'Add iodine solution'], ['biuret', 'Add biuret reagent']], answer: 'acid',
        hints: ['Sucrose must be hydrolysed into reducing sugars first.'], correct: 'Acid hydrolyses the glycosidic bond, releasing glucose and fructose, which are reducing sugars. Neutralising lets Benedict’s work.', retry: 'Benedict’s only detects reducing sugars.', model: 'Hydrolyse with acid, neutralise, then repeat Benedict’s.'},
      {id: 'te-read', title: 'Use the calibration curve', intro: `<p>A student made glucose solutions of known concentration, tested each with Benedict’s reagent and measured the absorbance of the remaining solution with a colorimeter.</p>${calib}<p>An unknown sample, tested the same way, had an absorbance of 0.46.</p>`, prompt: 'Estimate the glucose concentration of the unknown sample.', kind: 'number', answer: 4.6, tolerance: 0.05, unitLabel: 'mmol dm⁻³',
        hints: ['In this table, absorbance rises by 0.10 for each 1 mmol dm⁻³.'], correct: 'The readings are in proportion: 0.46 ÷ 0.10 = 4.6 mmol dm⁻³, which lies between the 4 and 6 standards.', retry: 'Find where 0.46 lies between 0.40 and 0.60.', model: '4.6 mmol dm⁻³.'},
      {id: 'te-range', title: 'Outside the range', intro: `${calib}<p>A second sample gave an absorbance of 1.30.</p>`, prompt: 'Why should the student not report a concentration from this reading?', kind: 'choice',
        choices: [['range', 'It is outside the range of the standards, so the curve may not apply; dilute and retest'], ['zero', 'Absorbance above 1 means no glucose'], ['fine', 'It can be calculated as 13 mmol dm⁻³ with confidence'], ['protein', 'It shows the sample contains protein']], answer: 'range',
        hints: ['The highest standard was 8 mmol dm⁻³.'], correct: 'Readings beyond the highest standard cannot be relied on; dilute the sample by a known factor so it falls within the range.', retry: 'The calibration was only made between 0 and 8 mmol dm⁻³.', model: 'It is outside the calibrated range.'},
      {id: 'te-milk', title: 'Testing milk', intro: '<p>A student tests milk. Benedict’s gives a brick-red precipitate; biuret turns purple; the emulsion test gives a white emulsion; iodine stays orange.</p>', prompt: 'Which conclusion is supported?', kind: 'choice',
        choices: [['all', 'Milk contains a reducing sugar, protein and lipid, but starch was not detected'], ['glucose', 'Milk contains glucose'], ['nosugar', 'Milk contains no sugar'], ['starch', 'Milk contains starch']], answer: 'all',
        hints: ['Benedict’s does not identify which reducing sugar.'], correct: 'Reducing sugar, protein and lipid were detected. Benedict’s does not show which reducing sugar (in milk it is lactose).', retry: 'A brick-red result shows a reducing sugar, not specifically glucose.', model: 'Reducing sugar, protein and lipid; no starch detected.'},
      {id: 'te-control', title: 'Use a control', intro: '<p>A student tests a sports drink with Benedict’s reagent and gets no colour change. They conclude that it contains no sugar.</p>', prompt: 'Suggest two controls or further tests that would make the conclusion more valid. (2 marks)', kind: 'written',
        hints: ['How would they know the reagent worked? Could the drink contain a non-reducing sugar?'],
        criteria: marks(['Positive control: test a known glucose solution to show the Benedict’s reagent works.', 'Test a new sample for non-reducing sugar (acid hydrolysis, neutralise, Benedict’s again).', 'Negative control with water to compare colours.'], 'Any two.'),
        model: 'Test a known glucose solution at the same time to check that the reagent works. Then test a new sample of the drink for non-reducing sugars by boiling with acid, neutralising and repeating Benedict’s, because sucrose would give no colour change at first.'},
      {id: 'te-evaluate', title: 'Evaluate the conclusion', intro: '<p>A student’s food sample gives a negative emulsion test. She concludes: “This food contains no fat at all.”</p>', prompt: 'Evaluate her conclusion. (3 marks)', kind: 'written',
        hints: ['Is a negative result proof of absence?'],
        criteria: marks(['A negative result means lipid was not detected under these conditions.', 'There may be too little lipid to detect / the test is not very sensitive.', 'No positive control was mentioned, so it is not known the test worked; the test is qualitative only.'], 'Any three.'),
        model: 'A negative result only means lipid was not detected. A small amount might be below the level the test can detect, and without a positive control we do not know the test was done correctly. The emulsion test is qualitative, so “no fat at all” is not justified.'}
    ]
  });

  /* Triglycerides and phospholipids */
  C.add('a1', 'lipids', {
    teaching: '<p>A triglyceride is one glycerol joined to three fatty acids by ester bonds, formed by condensation. A saturated fatty acid has no C=C double bonds; an unsaturated one has at least one. In a phospholipid, a phosphate-containing group replaces one fatty acid. Its hydrophilic phosphate head and hydrophobic fatty acid tails make phospholipids form a bilayer. Triglycerides have many C–H bonds, store energy and are insoluble.</p>',
    tasks: [
      {id: 'li-ester', title: 'Name the bond', intro: '<p>Olive oil is mostly triglycerides.</p>', prompt: 'Which bond joins each fatty acid to glycerol?', kind: 'choice',
        choices: [['ester', 'Ester bond'], ['glyc', 'Glycosidic bond'], ['pep', 'Peptide bond'], ['hyd', 'Hydrogen bond']], answer: 'ester',
        hints: ['It forms between an acid and an alcohol (glycerol).'], correct: 'An ester bond forms by condensation between glycerol and each fatty acid.', retry: 'Glycosidic bonds join sugars.', model: 'Ester bond.'},
      {id: 'li-water', title: 'Water released', intro: '<p>One triglyceride molecule is made from glycerol and three fatty acids.</p>', prompt: 'How many water molecules are released?', kind: 'number', answer: 3, tolerance: 0, unitLabel: 'molecules',
        hints: ['One per ester bond.'], correct: 'Three ester bonds form, each by condensation, so three water molecules are released.', retry: 'Count the ester bonds.', model: '3.'},
      {id: 'li-unsat', title: 'Saturated or unsaturated?', intro: '<p>Oleic acid, the main fatty acid in olive oil, has one C=C double bond in its R-group. Stearic acid, found in beef fat, has none.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['ole', 'Oleic acid is unsaturated; stearic acid is saturated'], ['ste', 'Stearic acid is unsaturated; oleic acid is saturated'], ['both', 'Both are saturated'], ['neither', 'Both are unsaturated']], answer: 'ole',
        hints: ['Unsaturated means at least one C=C double bond.'], correct: 'A C=C double bond makes oleic acid unsaturated; stearic acid has none, so it is saturated.', retry: 'Saturated fatty acids have only single C–C bonds.', model: 'Oleic unsaturated; stearic saturated.'},
      {id: 'li-membrane', title: 'Phospholipids in water', intro: '<p>Phospholipids are added to water and shaken. They form tiny hollow spheres with a double layer of phospholipids.</p>', prompt: 'Explain why phospholipids form a bilayer in water. (3 marks)', kind: 'written',
        hints: ['Which part of the molecule is attracted to water?'],
        criteria: marks(['The phosphate head is hydrophilic / attracted to water.', 'The fatty acid tails are hydrophobic / repelled by water.', 'So the heads face the water on both sides and the tails point inwards, away from water.']),
        model: 'Each phospholipid has a hydrophilic phosphate head and two hydrophobic fatty acid tails. In water, the heads face the water on each side while the tails point inwards, away from the water, forming a bilayer.'},
      {id: 'li-energy', title: 'Energy store', intro: '<p>Oxidising 1 g of triglyceride releases about 39 kJ; oxidising 1 g of carbohydrate releases about 17 kJ. A migrating bird stores 30 g of triglyceride.</p>', prompt: 'How many more grams of carbohydrate would be needed to store the same energy? Give your answer to the nearest gram.', kind: 'number', answer: 39, tolerance: 0.5, unitLabel: 'g',
        hints: ['Energy = 30 × 39. Mass of carbohydrate = energy ÷ 17. Then subtract 30.'], correct: '30 × 39 = 1,170 kJ; 1,170 ÷ 17 = 68.8 g of carbohydrate; 68.8 − 30 = 38.8, so about 39 g more.', retry: 'Find the energy first, then the mass of carbohydrate, then the difference.', model: 'About 39 g more.'},
      {id: 'li-why', title: 'Why store lipid?', intro: '<p>Triglycerides contain many C–H bonds and are insoluble in water.</p>', prompt: 'Explain why triglycerides are a good energy store for a migrating bird. (2 marks)', kind: 'written',
        hints: ['Use both properties in the stem.'],
        criteria: marks(['Many C–H bonds, so oxidation releases a lot of energy per gram / less mass to carry.', 'Insoluble, so they do not affect water potential / osmosis in cells.']),
        model: 'Triglycerides have many C–H bonds, so oxidising them releases more energy per gram than carbohydrate, meaning less mass to carry. They are insoluble, so they do not affect the water potential of cells.'},
      {id: 'li-evaluate', title: 'Evaluate the advert', intro: `<p>A spread is advertised as healthier because it is “high in unsaturated fats”.</p>${table('Fatty acids in two spreads', 'Fatty acids / g per 100 g', ['Spread', 'Saturated', 'Unsaturated'], [['Butter', '52', '28'], ['Olive spread', '14', '45']])}`, prompt: 'A student says: “The table proves the olive spread is healthier.” Evaluate this claim. (3 marks)', kind: 'written',
        hints: ['What does the table show, and what does it not show?'],
        criteria: marks(['Olive spread has less saturated (14 vs 52 g) and more unsaturated fat (45 vs 28 g).', 'The table shows composition only; it does not measure health effects.', 'Other factors (total energy, amount eaten, other nutrients) are not shown; “proves” is too strong.'], 'Any three.'),
        model: 'The olive spread has much less saturated fat (14 compared with 52 g per 100 g) and more unsaturated fat. But the table only shows composition, not any health outcome, and does not show total energy or how much is eaten. It does not prove the spread is healthier.'}
    ]
  });

  /* Structure of DNA and RNA */
  C.add('a1', 'nucleic', {
    teaching: '<p>A nucleotide has a pentose sugar, a nitrogen-containing organic base and a phosphate group. DNA has deoxyribose and the bases A, C, G and T; RNA has ribose and A, C, G and U. Nucleotides are joined by phosphodiester bonds in condensation reactions. DNA has two antiparallel strands in a double helix, with A–T and C–G pairs held by hydrogen bonds. RNA is usually single-stranded and shorter.</p>',
    tasks: [
      {id: 'nu-rna', title: 'DNA or RNA?', intro: '<p>A sample of a nucleic acid from a virus contains the bases adenine, cytosine, guanine and uracil, and the sugar ribose.</p>', prompt: 'What is the nucleic acid?', kind: 'choice',
        choices: [['rna', 'RNA'], ['dna', 'DNA'], ['both', 'Both DNA and RNA'], ['protein', 'A protein']], answer: 'rna',
        hints: ['Which nucleic acid has uracil and ribose?'], correct: 'Uracil and ribose are found in RNA, not DNA.', retry: 'DNA contains thymine and deoxyribose.', model: 'RNA.'},
      {id: 'nu-parts', title: 'Parts of a nucleotide', intro: '<p>A DNA nucleotide is hydrolysed completely.</p>', prompt: 'Which three components are produced?', kind: 'choice',
        choices: [['right', 'Deoxyribose, a phosphate group and a nitrogen-containing base'], ['ribose', 'Ribose, a phosphate group and uracil'], ['amino', 'An amino acid, a phosphate group and a base'], ['glyc', 'Glycerol, a phosphate group and a base']], answer: 'right',
        hints: ['DNA contains deoxyribose.'], correct: 'A DNA nucleotide is deoxyribose, a phosphate group and an organic base.', retry: 'Ribose and uracil are found in RNA.', model: 'Deoxyribose, phosphate, base.'},
      {id: 'nu-chargaff', title: 'Use base pairing', intro: '<p>In a sample of double-stranded DNA from a bacterium, 18% of the bases are adenine.</p>', prompt: 'What percentage of the bases are guanine?', kind: 'number', answer: 32, tolerance: 0, unitLabel: '%',
        hints: ['A pairs with T; C pairs with G.'], correct: 'T = 18%, so A + T = 36%. C + G = 64%, and C = G, so G = 32%.', retry: 'Adenine equals thymine. The rest is cytosine and guanine in equal amounts.', model: '32%.'},
      {id: 'nu-strand', title: 'Complementary strand', intro: '<p>One DNA strand has the sequence 5′–ATGCCTA–3′.</p>', prompt: 'Which is the complementary strand, written from left to right in the same alignment?', kind: 'choice',
        choices: [['right', '3′–TACGGAT–5′'], ['same', '3′–ATGCCTA–5′'], ['rna', '3′–UACGGAU–5′'], ['wrongdir', '5′–TACGGAT–3′']], answer: 'right',
        hints: ['Pair A–T and C–G; the strands are antiparallel.'], correct: 'A–T, T–A, G–C, C–G … gives TACGGAT, running 3′ to 5′ because the strands are antiparallel.', retry: 'DNA contains T, not U; check the direction labels.', model: '3′–TACGGAT–5′.'},
      {id: 'nu-bonds', title: 'Hydrogen bonds', intro: '<p>A–T pairs are held by two hydrogen bonds and C–G pairs by three. A DNA molecule of 100 base pairs contains 30 A–T pairs.</p>', prompt: 'How many hydrogen bonds hold the two strands together?', kind: 'number', answer: 270, tolerance: 0, unitLabel: 'bonds',
        hints: ['70 pairs are C–G.'], correct: '30 × 2 + 70 × 3 = 60 + 210 = 270 hydrogen bonds.', retry: 'Find the number of C–G pairs first.', model: '270.'},
      {id: 'nu-stable', title: 'Explain the structure', intro: '<p>DNA can store genetic information for a very long time.</p>', prompt: 'Explain how the structure of DNA makes it suited to storing information. (3 marks)', kind: 'written',
        hints: ['Think about the bonds, the double helix and the base sequence.'],
        criteria: marks(['Sugar-phosphate backbone with (strong covalent) phosphodiester bonds makes it stable.', 'Double helix / the bases are inside, protected.', 'The sequence of bases carries information / complementary base pairing allows accurate copying.', 'It is a very long molecule, so stores a lot of information.'], 'Any three.'),
        model: 'The phosphodiester bonds in the sugar-phosphate backbone make DNA stable, and the bases are protected inside the double helix. Information is carried in the sequence of bases, and complementary base pairing allows it to be copied accurately. The molecule is very long, so it stores a lot of information.'},
      {id: 'nu-evaluate', title: 'Evaluate the claim', intro: `<p>Scientists measured the bases in a nucleic acid from a virus.</p>${table('Bases in a viral nucleic acid', 'Percentage of each base', ['Base', 'Percentage'], [['Adenine', '24'], ['Uracil', '33'], ['Guanine', '23'], ['Cytosine', '20']])}`, prompt: 'A student says: “This virus has double-stranded RNA.” Evaluate this claim. (3 marks)', kind: 'written',
        hints: ['In a double-stranded molecule, which percentages would be equal?'],
        criteria: marks(['Uracil is present (and no thymine), so it is RNA.', 'If double-stranded, A would equal U and G would equal C.', 'A (24%) ≠ U (33%) and G (23%) ≠ C (20%), so it is probably single-stranded; the claim is not supported.']),
        model: 'Uracil shows it is RNA. But in a double-stranded molecule complementary bases would be in equal amounts: A would equal U and G would equal C. Here A is 24% and U 33%, and G is 23% and C 20%, so it is probably single-stranded. The claim is not supported.'}
    ]
  });

  /* ATP */
  C.add('a1', 'atp', {
    teaching: '<p>ATP is a nucleotide derivative: ribose, adenine and three phosphate groups. ATP hydrolase hydrolyses ATP to ADP and inorganic phosphate (Pi); this can be coupled to energy-requiring reactions. The Pi can phosphorylate other compounds, often making them more reactive. ATP is resynthesised by condensation of ADP and Pi, catalysed by ATP synthase during photosynthesis and respiration.</p>',
    tasks: [
      {id: 'at-parts', title: 'What is ATP made of?', intro: '<p>ATP stands for adenosine triphosphate.</p>', prompt: 'Which components make up one ATP molecule?', kind: 'choice',
        choices: [['right', 'Ribose, adenine and three phosphate groups'], ['deoxy', 'Deoxyribose, adenine and three phosphate groups'], ['glu', 'Glucose, adenine and three phosphate groups'], ['one', 'Ribose, adenine and one phosphate group']], answer: 'right',
        hints: ['ATP is related to an RNA nucleotide.'], correct: 'ATP = ribose + adenine + three phosphate groups.', retry: 'ATP contains ribose, as in RNA.', model: 'Ribose, adenine, three phosphates.'},
      {id: 'at-enzyme', title: 'Name the enzyme', intro: '<p>A muscle cell releases energy from ATP for contraction.</p>', prompt: 'Which enzyme catalyses the reaction ATP → ADP + Pi?', kind: 'choice',
        choices: [['hyd', 'ATP hydrolase'], ['syn', 'ATP synthase'], ['poly', 'DNA polymerase'], ['lip', 'Lipase']], answer: 'hyd',
        hints: ['The reaction uses water to break a bond.'], correct: 'ATP hydrolase catalyses hydrolysis of ATP to ADP and Pi.', retry: 'ATP synthase makes ATP.', model: 'ATP hydrolase.'},
      {id: 'at-turnover', title: 'Turnover of ATP', intro: '<p>A resting adult uses about 40 kg of ATP per day, but the body contains only about 0.25 kg of ATP at any time.</p>', prompt: 'On average, how many times is each ATP molecule resynthesised per day?', kind: 'number', answer: 160, tolerance: 0, unitLabel: 'times',
        hints: ['40 ÷ 0.25.'], correct: '40 ÷ 0.25 = 160 times per day.', retry: 'Divide the daily use by the amount present.', model: '160 times.'},
      {id: 'at-pump', title: 'Coupled reaction', intro: '<p>The sodium–potassium pump in a nerve cell moves Na⁺ and K⁺ ions against their concentration gradients. It uses ATP directly.</p>', prompt: 'Explain how ATP allows the pump to move ions against their concentration gradients. (2 marks)', kind: 'written',
        hints: ['What happens to ATP, and how is its energy used?'],
        criteria: marks(['ATP is hydrolysed (by ATP hydrolase) to ADP and Pi, releasing energy.', 'The reaction is coupled to the pump / the energy (or Pi phosphorylating the pump) is used to move the ions.']),
        model: 'ATP hydrolase hydrolyses ATP to ADP and Pi, releasing energy. This reaction is coupled to the pump, so the energy (and the phosphate, which phosphorylates the pump protein) is used to move the ions against their gradients.'},
      {id: 'at-synth', title: 'Making ATP', intro: '<p>In a plant cell, ATP is made in chloroplasts and mitochondria.</p>', prompt: 'Which statement about ATP synthesis is correct?', kind: 'choice',
        choices: [['cond', 'ADP and Pi join by condensation, catalysed by ATP synthase'], ['hyd', 'ADP and Pi join by hydrolysis, catalysed by ATP hydrolase'], ['store', 'ATP is made in advance and stored in large amounts'], ['protein', 'ATP is made from amino acids']], answer: 'cond',
        hints: ['Joining two molecules releases water.'], correct: 'ATP synthase catalyses the condensation of ADP and Pi during photosynthesis and respiration.', retry: 'Hydrolysis breaks bonds; synthesis joins them.', model: 'Condensation of ADP and Pi by ATP synthase.'},
      {id: 'at-phos', title: 'Phosphorylation', intro: '<p>Glucose entering a cell is phosphorylated using Pi from ATP.</p>', prompt: 'Suggest why phosphorylating glucose is useful to the cell.', kind: 'choice',
        choices: [['react', 'It makes the glucose more reactive'], ['store', 'It turns glucose into a lipid'], ['less', 'It makes glucose less reactive'], ['dna', 'It adds glucose to DNA']], answer: 'react',
        hints: ['The key point says what phosphorylation often does.'], correct: 'Adding phosphate often makes a compound more reactive, so it can take part in the next reaction.', retry: 'Phosphorylation usually increases reactivity.', model: 'It makes glucose more reactive.'},
      {id: 'at-evaluate', title: 'Evaluate the claim', intro: '<p>A supplement company sells ATP tablets, claiming: “Taking ATP gives your muscles instant energy.” When swallowed, ATP is hydrolysed in the gut.</p>', prompt: 'Evaluate the company’s claim. (3 marks)', kind: 'written',
        hints: ['Will the ATP reach the muscles intact? How much ATP does the body make anyway?'],
        criteria: marks(['ATP is hydrolysed in the gut, so little or no intact ATP reaches the muscles.', 'Cells make their own ATP from ADP and Pi by respiration; ATP is resynthesised continuously (very large amounts per day).', 'A tablet’s ATP is tiny compared with daily turnover; no evidence of an effect is given.'], 'Any three.'),
        model: 'Swallowed ATP is hydrolysed in the gut, so it will not reach the muscles intact. Muscle cells make their own ATP by respiration, recycling ADP and Pi many times a day, and a tablet holds only a tiny amount compared with this. No evidence is given, so the claim is not supported.'}
    ]
  });
})();
