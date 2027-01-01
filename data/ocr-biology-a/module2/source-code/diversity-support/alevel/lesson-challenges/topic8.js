/* Topic 8 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const plasmidFig = C.figure('iv-fig', 'Diagram of a recombinant plasmid: a circle of DNA carrying a gene for ampicillin resistance on one side and the inserted human gene on the other.', '0 0 300 204',
    '<circle cx="190" cy="100" r="56" stroke="#9fb6cf" stroke-width="6" fill="none"/>' +
    '<path d="M218.0 51.5A56 56 0 0 1 246.0 100.0" stroke="#f2c590" stroke-width="12" fill="none"/>' +
    '<path d="M147.1 136.0A56 56 0 0 1 137.4 80.8" stroke="#9fc3e6" stroke-width="12" fill="none"/>' +
    '<path d="M238.5 72.0L262 42" stroke="#000" stroke-width="1.1"/><text x="296" y="18" font-size="14" fill="#000" text-anchor="end">inserted</text><text x="296" y="34" font-size="14" fill="#000" text-anchor="end">human gene</text>' +
    '<path d="M134.9 109.7L124 106" stroke="#000" stroke-width="1.1"/><text x="120" y="98" font-size="14" fill="#000" text-anchor="end">ampicillin</text><text x="120" y="114" font-size="14" fill="#000" text-anchor="end">resistance gene</text>' +
    '<path d="M190 159V180"stroke="#000" stroke-width="1.1"/><text x="190" y="196" font-size="14" fill="#000" text-anchor="middle">plasmid DNA</text>',
    'Not to scale.', '20rem');
  const key = table('DNA triplet key', 'Coding-strand DNA triplets', ['Triplet', 'Amino acid'], [['GAG, GAA', 'Glutamate'], ['GTG, GTA', 'Valine'], ['AAG', 'Lysine'], ['TAG, TAA', 'Stop']]);

  /* Gene mutations and protein structure */
  C.add('a8', 'mut8', {
    teaching: '<p>Gene mutations can arise during DNA replication: addition, deletion, substitution, inversion, duplication and translocation of bases. They occur spontaneously; mutagenic agents increase the rate. Some mutations change one triplet, and because the code is degenerate, not all change the amino acid. Others change every triplet downstream: a frame shift. A changed amino acid sequence can change tertiary structure; for an enzyme, the active site may no longer be complementary to its substrate.</p>',
    tasks: [
      {id: 'm8-type', title: 'Name the mutation', intro: '<p>A section of DNA changes from ATG CCA TTG to ATG CAC TTG.</p>', prompt: 'Which type of mutation is this?', kind: 'choice',
        choices: [['inv', 'Inversion'], ['sub', 'Substitution'], ['del', 'Deletion'], ['dup', 'Duplication']], answer: 'inv',
        hints: ['Compare CCA and CAC.'], correct: 'The bases CA have been reversed to AC: an inversion.', retry: 'No base is added or lost; look at the order.', model: 'Inversion.'},
      {id: 'm8-sickle', title: 'Sickle cell', intro: `<p>In the β-globin gene, a substitution changes the coding triplet GAG to GTG.</p>${key}`, prompt: 'What is the effect on the amino acid?', kind: 'choice',
        choices: [['val', 'Glutamate is replaced by valine'], ['same', 'No change: glutamate stays'], ['stop', 'A stop triplet forms'], ['lys', 'Glutamate is replaced by lysine']], answer: 'val',
        hints: ['Use the key.'], correct: 'GAG codes for glutamate; GTG codes for valine.', retry: 'Look up GTG.', model: 'Glutamate → valine.'},
      {id: 'm8-silent', title: 'A silent mutation', intro: key, prompt: 'Which substitution in GAG would not change the amino acid?', kind: 'choice',
        choices: [['gaa', 'GAG → GAA'], ['gtg', 'GAG → GTG'], ['aag', 'GAG → AAG'], ['tag', 'GAG → TAG']], answer: 'gaa',
        hints: ['Find another triplet for glutamate.'], correct: 'GAA also codes for glutamate, because the code is degenerate.', retry: 'Look for a triplet with the same amino acid.', model: 'GAG → GAA.'},
      {id: 'm8-frame', title: 'Count changed triplets', intro: '<p>A gene has 300 triplets. One base is deleted in triplet 101. Assume no stop triplet forms.</p>', prompt: 'How many triplets could be changed?', kind: 'number', answer: 200, tolerance: 0, unitLabel: 'triplets',
        hints: ['Triplet 101 and every one after it.'], correct: 'Triplets 101 to 300 are all regrouped: 200 triplets.', retry: 'A deletion causes a frame shift from that point.', model: '200.'},
      {id: 'm8-enzyme', title: 'Effect on an enzyme', intro: '<p>A substitution changes one amino acid in the active site of an enzyme.</p>', prompt: 'Explain how this could stop the enzyme working. (3 marks)', kind: 'written',
        hints: ['Primary → tertiary → active site.'],
        criteria: marks(['A different amino acid changes the primary structure.', 'This changes the bonds (hydrogen, ionic, disulfide) formed, so the tertiary structure changes.', 'The active site changes shape and is no longer complementary to the substrate, so fewer enzyme–substrate complexes form.']),
        model: 'The new amino acid changes the primary structure, so different hydrogen, ionic or disulfide bonds form and the tertiary structure changes. The active site changes shape, is no longer complementary to the substrate, and fewer enzyme–substrate complexes form.'},
      {id: 'm8-rate', title: 'Mutagens', intro: `${table('Mutations in bacteria', 'Mutant colonies per million cells (simulated)', ['Treatment', 'Mutants'], [['No UV', '4'], ['UV for 30 s', '36']])}`, prompt: 'How many times higher is the mutation rate with UV?', kind: 'number', answer: 9, tolerance: 0, unitLabel: 'times',
        hints: ['⟦36|4⟧.'], correct: '⟦36|4⟧ = 9 times.', retry: 'Divide the UV value by the control.', model: '9.'},
      {id: 'm8-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “A deletion is always more harmful than a substitution.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Think about frame shifts, and about where the mutation is.'],
        criteria: marks(['For: a single-base deletion causes a frame shift, changing all later triplets, often producing a non-functional protein.', 'Against: a substitution can be harmful too, e.g. creating a stop triplet or changing an active site amino acid (sickle cell).', 'Against: deleting three bases removes one amino acid without a frame shift; a deletion near the end of a gene may have little effect.'], 'Any three.'),
        model: 'A single-base deletion usually causes a frame shift, changing every later triplet, so it is often very harmful. But a substitution can also be serious, for example producing a stop triplet or the sickle cell change. Deleting three bases, or a deletion near the end of a gene, may have little effect, so “always” is wrong.'}
    ]
  });

  /* Using genome projects */
  C.add('a8', 'genome', {
    teaching: '<p>Sequencing projects have read the genomes of many organisms, including humans. In organisms with compact genomes, coding regions can often be identified and their amino acid sequences predicted, which can help find potential antigens for vaccines. A DNA sequence gives protein-coding potential, but which proteins are present depends on gene expression; in humans much of the genome is non-coding, and regulation and splicing affect the result. Sequencing methods are continuously updated and automated.</p>',
    tasks: [
      {id: 'gn-bacteria', title: 'Easier to predict', intro: '<p>Scientists sequenced a bacterial genome and a human genome.</p>', prompt: 'Why is it easier to predict the proteins from the bacterial genome?', kind: 'choice',
        choices: [['compact', 'It is compact, with few non-coding regions and no introns, so coding regions are easier to identify'], ['small', 'Bacteria have no proteins'], ['different', 'Bacteria use a different genetic code'], ['same', 'It is not easier']], answer: 'compact',
        hints: ['Human genes contain introns and much non-coding DNA.'], correct: 'Bacterial genomes have little non-coding DNA and no introns, so coding regions and amino acid sequences can be predicted more directly.', retry: 'The genetic code is nearly universal.', model: 'Compact genome, few non-coding regions.'},
      {id: 'gn-vaccine', title: 'Finding antigens', intro: '<p>A genome project predicts the proteins on the surface of a pathogen.</p>', prompt: 'How could this help develop a vaccine?', kind: 'choice',
        choices: [['antigen', 'It identifies potential antigens that could be used in a vaccine'], ['kill', 'It kills the pathogen directly'], ['memory', 'It makes memory cells'], ['cure', 'It cures people already infected']], answer: 'antigen',
        hints: ['Vaccines contain antigens.'], correct: 'Predicted surface proteins are potential antigens to test as vaccine components.', retry: 'A genome sequence does not kill pathogens.', model: 'Identifies potential antigens.'},
      {id: 'gn-percent', title: 'Coding DNA', intro: '<p>The human genome has about 3,100 million base pairs. About 1.5% codes for proteins.</p>', prompt: 'About how many million base pairs code for proteins?', kind: 'number', answer: 46.5, tolerance: 0.05, unitLabel: 'million base pairs',
        hints: ['0.015 × 3,100.'], correct: '0.015 × 3,100 = 46.5 million base pairs.', retry: 'Find 1.5% of 3,100.', model: '46.5 million.'},
      {id: 'gn-proteome', title: 'Genome and proteins', intro: '<p>Liver and muscle cells from one person contain different proteins.</p>', prompt: 'Explain why knowing a person’s genome does not tell us which proteins are in each of their cells. (2 marks)', kind: 'written',
        hints: ['Same genome, different…'],
        criteria: marks(['Cells share the same genome but express different genes.', 'Regulation of gene expression / splicing / non-coding DNA mean the genome shows coding potential, not the proteins actually present.']),
        model: 'Liver and muscle cells have the same genome but express different genes. Gene regulation and splicing decide which proteins are made, so the genome shows only coding potential, not the proteins actually present in each cell.'},
      {id: 'gn-cost', title: 'Faster sequencing', intro: `${table('Cost of sequencing a human genome', 'Approximate cost in US dollars', ['Year', 'Cost'], [['2001', '100,000,000'], ['2011', '10,000'], ['2021', '600']])}`, prompt: 'How many times cheaper was sequencing in 2021 than in 2011? Give your answer to the nearest whole number.', kind: 'number', answer: 17, tolerance: 0.5, unitLabel: 'times',
        hints: ['⟦10,000|600⟧.'], correct: '⟦10,000|600⟧ = 16.7, so about 17 times cheaper.', retry: 'Divide the 2011 cost by the 2021 cost.', model: 'About 17 times.'},
      {id: 'gn-why', title: 'Why cheaper?', intro: '<p>Sequencing costs have fallen hugely since 2001.</p>', prompt: 'Which is the main reason?', kind: 'choice',
        choices: [['auto', 'Sequencing methods are continuously updated and have become automated'], ['smaller', 'Genomes have become smaller'], ['fewer', 'Fewer genes are sequenced'], ['manual', 'More sequencing is done by hand']], answer: 'auto',
        hints: ['Methods have changed.'], correct: 'Methods are continuously updated and automated, making sequencing faster and cheaper.', retry: 'Genomes have not changed in size.', model: 'Updated, automated methods.'},
      {id: 'gn-evaluate', title: 'Evaluate the claim', intro: '<p>A company says: “Our genome test tells you exactly which proteins your body makes, so we can predict your health.”</p>', prompt: 'Evaluate this claim. (3 marks)', kind: 'written',
        hints: ['Coding potential versus expression; genes versus environment.'],
        criteria: marks(['The genome gives protein-coding potential; it does not show which proteins are made in each cell (gene expression varies with cell type and conditions).', 'Much of the human genome is non-coding, and splicing and regulation make protein prediction difficult.', 'Health also depends on environment and lifestyle, so predictions are probabilities, not certainties.'], 'Any three.'),
        model: 'A genome shows only coding potential. Which proteins are made depends on gene expression, which differs between cells and conditions, and splicing and much non-coding DNA make predictions hard. Health also depends on environment and lifestyle, so the claim is overstated.'}
    ]
  });

  /* PCR temperature profile for two cycles: 95 °C 30 s, 55 °C 30 s, 72 °C 60 s. */
  const tx = t => 56 + t * 0.958, ty = c => 176 - (c - 40) * 2.58;
  const seg = [[0, 95], [30, 95], [30, 55], [60, 55], [60, 72], [120, 72], [120, 95], [150, 95], [150, 55], [180, 55], [180, 72], [240, 72]];
  const pcrLine = 'M' + seg.map(([t, c]) => `${tx(t).toFixed(1)} ${ty(c).toFixed(1)}`).join('L');
  const pcrText = (x, y, t, a, extra) => `<text x="${x}" y="${y}" font-size="14" fill="#000" text-anchor="${a}"${extra || ''}>${t}</text>`;
  const pcrFig = C.figure('pcr-fig', 'Graph of temperature against time for two PCR cycles. Each cycle: 95 °C for 30 seconds, then 55 °C for 30 seconds, then 72 °C for 60 seconds.', '0 0 300 222',
    `<g stroke="#000" stroke-width="1.3" fill="none"><path d="M56 28V176H290"/>${[40, 55, 72, 95].map(c => `<path d="M51 ${ty(c).toFixed(1)}H56"/>`).join('')}${[0, 60, 120, 180, 240].map(t => `<path d="M${tx(t).toFixed(1)} 176V181"/>`).join('')}</g>` +
    [40, 55, 72, 95].map(c => pcrText(48, (ty(c) + 5).toFixed(1), c, 'end')).join('') +
    [0, 60, 120, 180, 240].map(t => pcrText(tx(t).toFixed(1), 197, t, 'middle')).join('') +
    pcrText(173, 216, 'Time / s', 'middle') + pcrText(14, 102, 'Temperature / °C', 'middle', ' transform="rotate(-90 14 102)"') +
    `<path d="${pcrLine}" stroke="#c8553d" stroke-width="2.5" fill="none" stroke-linejoin="round"/>` +
    pcrText(tx(15).toFixed(1), (ty(95) - 8).toFixed(1), 'P', 'middle') + pcrText(tx(45).toFixed(1), (ty(55) + 20).toFixed(1), 'Q', 'middle') + pcrText(tx(90).toFixed(1), (ty(72) - 8).toFixed(1), 'R', 'middle'),
    'P, Q and R mark the three stages of the first cycle.', '20rem');
  /* Making DNA fragments and PCR */
  C.add('a8', 'fragments', {
    teaching: '<p>DNA fragments can be made by reverse transcriptase (cDNA from mRNA), by restriction endonucleases cutting at specific, often palindromic, recognition sequences (often leaving sticky ends), or by a gene machine from a known sequence. Promoter and terminator regions may be added so the fragment can be transcribed. PCR copies a fragment in vitro: 95 °C separates strands; about 55 °C lets primers bind; about 72 °C lets DNA polymerase extend the primers. In an ideal model, copies = starting copies × 2ⁿ.</p>',
    tasks: [
      {id: 'fr-temp', title: 'PCR temperatures', intro: `<p>The graph shows the temperature in a PCR machine during two cycles.</p>${pcrFig}`, prompt: 'What happens during stage P?', kind: 'choice',
        choices: [['sep', 'The DNA strands separate'], ['prime', 'Primers bind'], ['extend', 'DNA polymerase extends the primers'], ['cut', 'Restriction enzymes cut the DNA']], answer: 'sep',
        hints: ['Hydrogen bonds break at high temperature.'], correct: 'At 95 °C, hydrogen bonds between bases break and the strands separate.', retry: 'Primers bind at about 55 °C.', model: 'Strands separate.'},
      {id: 'fr-copies', title: 'Count the copies', intro: '<p>A PCR starts with 10 copies of a DNA fragment and runs for 20 cycles. Assume perfect doubling.</p>', prompt: 'How many copies are made? (2²⁰ = 1,048,576)', kind: 'number', answer: 10485760, tolerance: 0, unitLabel: 'copies',
        hints: ['10 × 2²⁰.'], correct: '10 × 1,048,576 = 10,485,760 copies.', retry: 'Multiply the starting copies by 2ⁿ.', model: '10,485,760.'},
      {id: 'fr-palin', title: 'Recognition site', intro: '<p>The restriction endonuclease EcoRI cuts at the sequence 5′–GAATTC–3′.</p>', prompt: 'What is the complementary strand, read 5′ to 3′?', kind: 'choice',
        choices: [['pal', '5′–GAATTC–3′ (the site is palindromic)'], ['ctta', '5′–CTTAAG–3′'], ['rev', '5′–CTTAAG–3′ read 3′ to 5′ only'], ['u', '5′–GAAUUC–3′']], answer: 'pal',
        hints: ['Write the complement, then read it in the 5′ → 3′ direction.'], correct: 'The complement is 3′–CTTAAG–5′; read 5′ → 3′ it is GAATTC: the same sequence, so the site is palindromic.', retry: 'Remember to reverse the direction.', model: '5′–GAATTC–3′.'},
      {id: 'fr-cdna', title: 'Why use mRNA?', intro: '<p>Scientists want to make human insulin in bacteria. They make cDNA from insulin mRNA using reverse transcriptase.</p>', prompt: 'Explain why they use mRNA rather than cutting the insulin gene from human DNA. (2 marks)', kind: 'written',
        hints: ['Introns.'],
        criteria: marks(['Mature mRNA has had the introns removed (spliced).', 'Bacteria cannot remove introns, so cDNA (with no introns) can be expressed correctly by bacteria / mRNA is plentiful in insulin-producing cells.']),
        model: 'Mature insulin mRNA has already had its introns removed. Bacteria cannot splice out introns, so cDNA made from mRNA codes directly for insulin and can be expressed by bacteria. Insulin-producing cells also contain a lot of this mRNA.'},
      {id: 'fr-primers', title: 'Why primers?', intro: '<p>Two primers are added to a PCR mixture.</p>', prompt: 'Why are primers needed?', kind: 'choice',
        choices: [['start', 'DNA polymerase needs a short double-stranded region to start adding nucleotides at the 3′ end'], ['cut', 'Primers cut the DNA'], ['heat', 'Primers stop the DNA overheating'], ['join', 'Primers join fragments together']], answer: 'start',
        hints: ['Where does DNA polymerase add nucleotides?'], correct: 'Primers bind to the start of the target sequence, giving DNA polymerase a 3′ end to extend.', retry: 'Ligase joins fragments; restriction enzymes cut.', model: 'To give DNA polymerase a starting point.'},
      {id: 'fr-time', title: 'How long?', intro: `<p>The graph shows the temperature in a PCR machine during two cycles.</p>${pcrFig}<p>A scientist runs 30 cycles with these timings.</p>`, prompt: 'How long will the PCR take, in minutes?', kind: 'number', answer: 60, tolerance: 0.001, unitLabel: 'minutes',
        hints: ['One cycle lasts 30 + 30 + 60 s.'], correct: 'One cycle = 120 s = 2 minutes; 30 × 2 = 60 minutes.', retry: 'Find the length of one cycle from the graph first.', model: '60 minutes.'},
      {id: 'fr-evaluate', title: 'Evaluate the calculation', intro: `<p>A PCR started with 100 copies. After 25 cycles, the expected number with perfect doubling was 3.4 × 10⁹, but the measured number was 6.0 × 10⁸.</p>`, prompt: 'A student says: “The PCR machine must be broken.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Is perfect doubling realistic?'],
        criteria: marks(['The measured number is about 18% of the ideal prediction, so copying was less efficient than perfect doubling.', 'Real PCR efficiency is often below 100% / reagents (nucleotides, primers) run out in later cycles, so fewer copies are expected.', 'So the machine is not necessarily broken; a positive control would show whether the PCR works normally.'], 'Any three.'),
        model: 'The measured value is only about 18% of the ideal prediction, but perfect doubling rarely happens: efficiency is usually below 100% and nucleotides and primers start to run out in later cycles. So the machine is not necessarily broken; running a positive control would check.'}
    ]
  });

  /* Vectors and in vivo cloning */
  C.add('a8', 'invivo', {
    teaching: '<p>Fragments can be amplified in vivo by inserting them into a vector, often a plasmid, and transferring it into host cells. The plasmid is cut with the same restriction endonuclease, so its sticky ends are complementary to the fragment’s; DNA ligase joins them. Host cells take up the plasmid (transformation); only a few do. Marker genes help identify cells that took up a vector, or distinguish vectors with an insert. Genes can be transferred between organisms because the genetic code is nearly universal, though expression also needs suitable regulatory signals.</p>',
    tasks: [
      {id: 'iv-ligase', title: 'Joining the DNA', intro: '<p>A gene and a plasmid have complementary sticky ends.</p>', prompt: 'Which enzyme joins them?', kind: 'choice',
        choices: [['lig', 'DNA ligase'], ['res', 'Restriction endonuclease'], ['rt', 'Reverse transcriptase'], ['poly', 'RNA polymerase']], answer: 'lig',
        hints: ['It forms phosphodiester bonds.'], correct: 'DNA ligase joins the sugar-phosphate backbones, forming phosphodiester bonds.', retry: 'Restriction endonucleases cut.', model: 'DNA ligase.'},
      {id: 'iv-same', title: 'Same enzyme', intro: '<p>The plasmid and the gene are cut with the same restriction endonuclease.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['sticky', 'So their sticky ends are complementary and can base-pair'], ['fast', 'So the cutting is faster'], ['marker', 'So the marker gene is removed'], ['none', 'It does not matter']], answer: 'sticky',
        hints: ['Each enzyme cuts at its own recognition sequence.'], correct: 'The same enzyme gives complementary sticky ends, so the gene can pair with the plasmid ends.', retry: 'Think about the sticky ends.', model: 'Complementary sticky ends.'},
      {id: 'iv-rate', title: 'Transformation efficiency', intro: '<p>1 µg of plasmid was added to bacteria. 2,400 transformed colonies grew. Only cells that took up the plasmid can grow on the antibiotic plate.</p>', prompt: 'If 100 million cells were treated, what percentage were transformed?', kind: 'number', answer: 0.0024, tolerance: 0.00001, unitLabel: '%',
        hints: ['⟦2,400|100,000,000⟧ × 100.'], correct: '⟦2,400|100,000,000⟧ × 100% = 0.0024%.', retry: 'Divide colonies by cells treated, then multiply by 100.', model: '0.0024%.'},
      {id: 'iv-marker', title: 'Marker genes', intro: `<p>The diagram shows the recombinant plasmid.</p>${plasmidFig}<p>After transformation, bacteria are grown on a plate containing ampicillin.</p>`, prompt: 'Explain how this identifies bacteria that took up the plasmid. (2 marks)', kind: 'written',
        hints: ['Which bacteria survive?'],
        criteria: marks(['Only bacteria that took up the plasmid have the ampicillin-resistance (marker) gene.', 'So only they survive / form colonies on ampicillin; untransformed bacteria are killed.']),
        model: 'Only bacteria that took up the plasmid carry the ampicillin-resistance marker gene, so only they can grow on the ampicillin plate; untransformed bacteria are killed.'},
      {id: 'iv-empty', title: 'An empty plasmid', intro: '<p>Some plasmids close up again without the gene inserted.</p>', prompt: 'Why might a colony on the ampicillin plate not contain the desired gene?', kind: 'choice',
        choices: [['empty', 'It may have taken up a plasmid that closed without the insert, but still has the resistance gene'], ['dead', 'The bacteria are dead'], ['mutation', 'Ampicillin removes the gene'], ['always', 'Every colony always has the gene']], answer: 'empty',
        hints: ['The resistance gene is on the plasmid either way.'], correct: 'An empty plasmid still carries the marker gene, so an insert-specific check is needed.', retry: 'The marker shows a plasmid, not necessarily the insert.', model: 'It took up an empty plasmid.'},
      {id: 'iv-universal', title: 'Human gene in bacteria', intro: '<p>Bacteria with the human insulin gene make human insulin.</p>', prompt: 'Explain why a bacterium can make a human protein. (2 marks)', kind: 'written',
        hints: ['Use a property of the genetic code.'],
        criteria: marks(['The genetic code is (nearly) universal, so the bacterium reads the triplets as the same amino acids.', 'Transcription and translation work by the same principles; a suitable promoter is added so the gene is expressed.']),
        model: 'The genetic code is nearly universal, so the bacterium reads each triplet as the same amino acid as a human cell would. Transcription and translation work in the same way, and a suitable promoter is added so the gene is expressed.'},
      {id: 'iv-evaluate', title: 'Evaluate the methods', intro: '<p>A scientist must choose between PCR (in vitro) and cloning in bacteria (in vivo) to make many copies of a gene.</p>', prompt: 'Evaluate the two methods. (4 marks)', kind: 'written',
        hints: ['Speed, need for living cells, and what each produces.'],
        criteria: marks(['PCR is fast (hours) and does not need living cells.', 'PCR only copies the DNA; errors can be copied and it needs primers / a known sequence.', 'In vivo cloning is slower and only a few cells are transformed, but the gene can also be expressed to make the protein.', 'In vivo cloning needs extra checks (marker genes, insert check); the better choice depends on whether the protein is needed.'], 'Any four.'),
        model: 'PCR is fast and needs no living cells, but it needs primers and only copies DNA. Cloning in bacteria is slower, transforms only a few cells and needs marker genes and insert checks, but the bacteria can also make the protein. The choice depends on whether the scientist needs just DNA or the protein too.'}
    ]
  });
})();
