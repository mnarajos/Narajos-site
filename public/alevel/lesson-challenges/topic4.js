/* Topic 4 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const shellBars = id => C.bars(id, 'Bar chart of mean limpet shell length on two shores, with error bars of two standard deviations. Sheltered shore: mean 32 mm, error bar from 26 to 38 mm. Exposed shore: mean 31 mm, error bar from 21 to 41 mm.', {
    y: {label: 'Mean shell length / mm', min: 0, max: 45, step: 5}, x: {label: 'Shore'},
    bars: [{label: 'Sheltered', value: 32, err: 6}, {label: 'Exposed', value: 31, err: 10}]
  }, 'Simulated data, 50 limpets per shore. Error bars show ±2 standard deviations.');

  /* DNA, genes and chromosomes */
  C.add('a4', 'dnachrom', {
    teaching: '<p>Bacterial DNA is usually circular, not in a nucleus and not wound around histones. Eukaryotic nuclear DNA is very long, linear and associated with histones; DNA with its proteins forms a chromosome. Mitochondria and chloroplasts have short, circular DNA like bacteria. A gene is a base sequence of DNA coding for the amino acid sequence of a polypeptide or for a functional RNA. A gene occupies a fixed position, its locus, on a DNA molecule.</p>',
    tasks: [
      {id: 'dc-histone', title: 'Which DNA?', intro: '<p>A DNA molecule is long, linear and wound around histone proteins.</p>', prompt: 'Where is it most likely to be found?', kind: 'choice',
        choices: [['nuc', 'In the nucleus of a eukaryotic cell'], ['bac', 'In the cytoplasm of a bacterium'], ['mito', 'In a mitochondrion'], ['plasmid', 'In a plasmid']], answer: 'nuc',
        hints: ['Which DNA is linear and associated with histones?'], correct: 'Eukaryotic nuclear DNA is linear and associated with histones; bacterial and mitochondrial DNA is circular.', retry: 'Mitochondrial DNA resembles bacterial DNA.', model: 'In a eukaryotic nucleus.'},
      {id: 'dc-locus', title: 'Locus', intro: '<p>The gene for the β-globin polypeptide is always found at the same position on chromosome 11.</p>', prompt: 'What is this position called?', kind: 'choice',
        choices: [['locus', 'A locus'], ['allele', 'An allele'], ['codon', 'A codon'], ['histone', 'A histone']], answer: 'locus',
        hints: ['It is a fixed position.'], correct: 'A locus is the fixed position of a gene on a DNA molecule.', retry: 'An allele is a version of a gene.', model: 'A locus.'},
      {id: 'dc-mito', title: 'Origin of mitochondria', intro: '<p>Mitochondrial DNA is short and circular, and is not associated with histones.</p>', prompt: 'Which explanation does this support?', kind: 'choice',
        choices: [['bact', 'Mitochondria may have evolved from bacteria-like cells'], ['nuc', 'Mitochondria were once nuclei'], ['virus', 'Mitochondria are viruses'], ['none', 'Mitochondria contain no genes']], answer: 'bact',
        hints: ['Which cells have similar DNA?'], correct: 'Its DNA resembles typical bacterial DNA, which supports the idea that mitochondria evolved from bacteria-like cells.', retry: 'Compare with the features of bacterial DNA.', model: 'They may have evolved from bacteria-like cells.'},
      {id: 'dc-length', title: 'Packing DNA', intro: '<p>The DNA in one human chromosome is about 5 cm long. The chromosome itself, at metaphase, is about 5 µm long. (1 cm = 10,000 µm)</p>', prompt: 'By what factor is the DNA shortened by packing?', kind: 'number', answer: 10000, tolerance: 0, unitLabel: 'times',
        hints: ['Convert 5 cm to µm, then divide by 5 µm.'], correct: '5 cm = 50,000 µm; ⟦50,000|5⟧ = 10,000 times.', retry: 'Use the same units for both lengths.', model: '10,000 times.'},
      {id: 'dc-rrna', title: 'Not every gene makes a protein', intro: '<p>Some genes code for ribosomal RNA and tRNA rather than for polypeptides.</p>', prompt: 'Explain why these are still called genes. (2 marks)', kind: 'written',
        hints: ['Use the full definition of a gene.'],
        criteria: marks(['A gene is a base sequence of DNA that codes for a polypeptide or for a functional RNA.', 'rRNA and tRNA are functional RNAs, so the DNA sequences coding for them are genes.']),
        model: 'A gene is a base sequence of DNA coding either for the amino acid sequence of a polypeptide or for a functional RNA. rRNA and tRNA are functional RNA molecules, so the sequences coding for them are genes.'},
      {id: 'dc-genes', title: 'How many genes?', intro: '<p>A bacterial chromosome contains 4,600,000 base pairs. On average, one gene occupies 1,000 base pairs, and 88% of the chromosome is made of genes.</p>', prompt: 'Estimate the number of genes on the chromosome.', kind: 'number', answer: 4048, tolerance: 0, unitLabel: 'genes',
        hints: ['0.88 × ⟦4,600,000|1,000⟧.'], correct: '0.88 × 4,600,000 = 4,048,000 base pairs; ÷ 1,000 = 4,048 genes.', retry: 'Find the base pairs that are genes, then divide by the size of one gene.', model: '4,048 genes.'},
      {id: 'dc-evaluate', title: 'Evaluate the claim', intro: `${table('DNA in three organisms', 'Simulated values', ['Organism', 'DNA / million base pairs', 'Number of genes'], [['Bacterium', '4.6', '4,300'], ['Yeast', '12', '6,000'], ['Human', '3,100', '20,000']])}`, prompt: 'A student concludes: “Organisms with more DNA always have proportionally more genes.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Compare DNA per gene.'],
        criteria: marks(['For: the organism with most DNA (human) has the most genes.', 'Against: not proportional: human has about 670 times the DNA of the bacterium but only about 5 times the genes.', 'Much eukaryotic DNA is non-coding (e.g. introns, repeats between genes); only three organisms compared.'], 'Any three.'),
        model: 'Humans have both the most DNA and the most genes. But the relationship is not proportional: humans have about 670 times the bacterium’s DNA but only about 5 times as many genes, because much eukaryotic DNA does not code for polypeptides. With only three organisms, “always” cannot be supported.'}
    ]
  });

  /* Genome, proteome, mRNA and tRNA */
  C.add('a4', 'rnas', {
    teaching: '<p>The genome is all the genetic material in a cell; the proteome is the range of proteins a cell can produce, which can vary between cell types and conditions. mRNA is a single, linear strand; each three bases form a codon; in eukaryotes it carries the code from the nucleus to ribosomes. tRNA is a single strand folded into a clover-leaf shape held by hydrogen bonds, with an anticodon at one end and an amino acid binding site at the other. RNA contains ribose and uracil.</p>',
    tasks: [
      {id: 'rn-proteome', title: 'Genome or proteome?', intro: '<p>A liver cell and a muscle cell from the same person have the same DNA but make different proteins.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['right', 'Same genome; different proteomes'], ['w1', 'Different genomes; same proteome'], ['w2', 'Different genomes and proteomes'], ['w3', 'Same genome and proteome']], answer: 'right',
        hints: ['Genome = all genetic material; proteome = proteins produced.'], correct: 'They share a genome but produce different proteins, so their proteomes differ.', retry: 'They come from the same person, so the DNA is the same.', model: 'Same genome, different proteomes.'},
      {id: 'rn-trna', title: 'tRNA structure', intro: '<p>A tRNA molecule is a single strand of RNA.</p>', prompt: 'What holds it in its clover-leaf shape?', kind: 'choice',
        choices: [['hyd', 'Hydrogen bonds between base pairs'], ['pep', 'Peptide bonds'], ['dis', 'Disulfide bridges'], ['glyc', 'Glycosidic bonds']], answer: 'hyd',
        hints: ['Folded parts of the strand pair up.'], correct: 'Parts of the strand fold and pair, held by hydrogen bonds between complementary bases.', retry: 'Peptide bonds join amino acids.', model: 'Hydrogen bonds between base pairs.'},
      {id: 'rn-codons', title: 'Count the codons', intro: '<p>A mature mRNA molecule has 1,470 bases from the start codon to the end of the stop codon.</p>', prompt: 'How many amino acids are in the polypeptide?', kind: 'number', answer: 489, tolerance: 0, unitLabel: 'amino acids',
        hints: ['⟦1,470|3⟧ codons; the stop codon adds no amino acid.'], correct: '⟦1,470|3⟧ = 490 codons; minus the stop codon = 489 amino acids.', retry: 'Remember the stop codon.', model: '489.'},
      {id: 'rn-compare', title: 'Compare mRNA and tRNA', intro: '<p>Both mRNA and tRNA are made of RNA nucleotides.</p>', prompt: 'Give two differences between mRNA and tRNA. (2 marks)', kind: 'written',
        hints: ['Shape, base pairing and what each carries.'],
        criteria: marks(['mRNA is linear; tRNA is folded into a clover-leaf shape.', 'tRNA has hydrogen bonds between base pairs; mRNA has none.', 'tRNA has an anticodon and an amino acid binding site; mRNA has codons / is longer.'], 'Any two.'),
        model: 'mRNA is a linear strand, whereas tRNA is folded into a clover-leaf held by hydrogen bonds between base pairs. tRNA has an anticodon and an amino acid binding site; mRNA carries a sequence of codons and is much longer.'},
      {id: 'rn-uracil', title: 'Which base?', intro: '<p>A scientist adds radioactively labelled uracil to cells.</p>', prompt: 'Which molecules will become labelled?', kind: 'choice',
        choices: [['rna', 'mRNA and tRNA (RNA)'], ['dna', 'DNA only'], ['prot', 'Proteins'], ['both', 'DNA and RNA']], answer: 'rna',
        hints: ['Uracil is found only in RNA.'], correct: 'Uracil is a base in RNA, so new RNA molecules become labelled.', retry: 'DNA contains thymine instead.', model: 'RNA.'},
      {id: 'rn-proteome2', title: 'A changing proteome', intro: '<p>When a yeast cell is moved from glucose to a lactose-rich medium, it starts making new proteins. Its DNA does not change.</p>', prompt: 'Which statement explains this?', kind: 'choice',
        choices: [['express', 'The genome is unchanged, but the cell now makes proteins from different genes, so its proteome changes'], ['genome', 'The cell gains new genes from the lactose'], ['mutate', 'Lactose causes mutations that create new genes'], ['same', 'The proteome cannot change unless the genome changes']], answer: 'express',
        hints: ['The proteome can vary with conditions.'], correct: 'The genome stays the same; the range of proteins the cell produces varies with conditions.', retry: 'The DNA does not change.', model: 'Same genome, different proteins made.'},
      {id: 'rn-evaluate', title: 'Evaluate the claim', intro: `${table('Proteins detected in two cell types', 'Number of different proteins detected (simulated)', ['Cell type', 'Proteins detected'], [['Liver cell', '11,000'], ['Red blood cell precursor', '6,500']])}`, prompt: 'A student concludes: “Liver cells have more genes than red blood cell precursors.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Genome or proteome?'],
        criteria: marks(['The table shows the proteome (proteins made), not the genome.', 'Both cells come from the same person, so have the same genome / genes.', 'The difference shows different genes are expressed; detection limits mean some proteins may be missed.'], 'Any three.'),
        model: 'The table measures proteins, which is the proteome, not the genome. Body cells from one person share the same genome, so the liver cell does not have more genes; it expresses more of them. The method may also miss some proteins, so the conclusion is wrong.'}
    ]
  });

  /* Chromosome mutations */
  C.add('a4', 'chromut', {
    teaching: '<p>Changes in chromosome number can arise by non-disjunction during meiosis: homologous chromosomes or sister chromatids fail to separate. One gamete gets an extra chromosome and another one fewer. If a gamete with an extra chromosome is fertilised, the zygote has three copies of that chromosome, as in Down syndrome (three copies of chromosome 21).</p>',
    tasks: [
      {id: 'cm-name', title: 'Name the process', intro: '<p>During gamete formation, a pair of chromosome 21s fails to separate.</p>', prompt: 'What is this called?', kind: 'choice',
        choices: [['nd', 'Non-disjunction'], ['sub', 'Substitution'], ['cross', 'Crossing over'], ['frame', 'A frameshift']], answer: 'nd',
        hints: ['It changes chromosome number.'], correct: 'Failure of chromosomes or chromatids to separate is non-disjunction.', retry: 'Substitutions are gene mutations.', model: 'Non-disjunction.'},
      {id: 'cm-count', title: 'Count the chromosomes', intro: '<p>Human body cells have 46 chromosomes. A sperm cell is formed after non-disjunction and has one extra chromosome. It fertilises a normal egg.</p>', prompt: 'How many chromosomes does the zygote have?', kind: 'number', answer: 47, tolerance: 0, unitLabel: 'chromosomes',
        hints: ['A normal gamete has 23.'], correct: 'The sperm has 24 and the egg 23, giving 47.', retry: 'Normal gametes have half of 46.', model: '47.'},
      {id: 'cm-gametes', title: 'Gametes formed', intro: '<p>Non-disjunction of one pair of homologous chromosomes happens in the first division of meiosis in a human cell.</p>', prompt: 'What numbers of chromosomes do the four gametes have?', kind: 'choice',
        choices: [['right', 'Two with 24 and two with 22'], ['w1', 'All four with 23'], ['w2', 'One with 24, one with 22 and two with 23'], ['w3', 'Two with 46 and two with 0']], answer: 'right',
        hints: ['If a pair fails to separate in the first division, both products of that cell are affected.'], correct: 'Both chromosomes go to one cell in division 1, so its two gametes have 24 and the other cell’s two have 22.', retry: 'Error in the first division affects all four gametes.', model: 'Two with 24, two with 22.'},
      {id: 'cm-age', title: 'Maternal age', intro: `${table('Down syndrome and maternal age', 'Approximate babies born with Down syndrome per 1,000 births', ['Age of mother / years', 'Rate'], [['25', '0.8'], ['35', '2.9'], ['45', '33']])}`, prompt: 'How many times higher is the rate at 45 than at 25? Give your answer to the nearest whole number.', kind: 'number', answer: 41, tolerance: 0.5, unitLabel: 'times',
        hints: ['⟦33|0.8⟧.'], correct: '⟦33|0.8⟧ = 41.25, so about 41 times higher.', retry: 'Divide the 45 value by the 25 value.', model: 'About 41 times.'},
      {id: 'cm-explain', title: 'Explain Down syndrome', intro: '<p>A child has three copies of chromosome 21.</p>', prompt: 'Explain how non-disjunction can lead to this. (3 marks)', kind: 'written',
        hints: ['Start in meiosis in a parent.'],
        criteria: marks(['During meiosis, chromosome 21s (homologous chromosomes or sister chromatids) fail to separate.', 'A gamete receives two copies of chromosome 21.', 'This gamete is fertilised by a normal gamete with one copy, so the zygote has three.']),
        model: 'In meiosis, the chromosome 21s fail to separate (non-disjunction), so one gamete gets two copies. When it is fertilised by a normal gamete carrying one copy, the zygote has three copies of chromosome 21.'},
      {id: 'cm-spont', title: 'A spontaneous event', intro: '<p>Most cases of Down syndrome occur in children of parents who do not have Down syndrome.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['spont', 'Non-disjunction usually arises spontaneously during meiosis in the parent'], ['allele', 'Both parents carry a recessive allele'], ['mito', 'It is caused by mitosis in the child'], ['env', 'It is caught from the environment']], answer: 'spont',
        hints: ['When does non-disjunction happen?'], correct: 'Non-disjunction usually happens by chance during meiosis, so parents need not be affected.', retry: 'It is a change in chromosome number, not an inherited allele.', model: 'It arises spontaneously in meiosis.'},
      {id: 'cm-evaluate', title: 'Evaluate the claim', intro: `${table('Down syndrome and maternal age', 'Approximate babies born with Down syndrome per 1,000 births', ['Age of mother / years', 'Rate'], [['25', '0.8'], ['35', '2.9'], ['45', '33']])}<p>Most babies with Down syndrome are born to mothers under 35.</p>`, prompt: 'A student says: “Most babies with Down syndrome are born to younger mothers, so age is not a risk factor.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Compare the rate with the number of births.'],
        criteria: marks(['The rate per 1,000 births rises sharply with maternal age (0.8 to 33), so age is a risk factor.', 'Most babies are born to younger mothers, so even a lower rate gives more cases in total.', 'Number of cases and risk per birth are different measures; the statement confuses them.']),
        model: 'The rate rises from 0.8 to 33 per 1,000 births as maternal age increases, so age is clearly a risk factor. Most babies are born to younger mothers, so even with a lower rate, more cases occur in that group. The statement confuses the total number of cases with the risk per birth.'}
    ]
  });

  const meiosisFig = C.figure('me-meta-fig', 'Diagram of a cell during meiosis. Four X-shaped chromosomes are lined up across the middle of an oval cell, in two matching pairs: a longer orange-brown chromosome beside a longer blue one, and a shorter orange-brown chromosome beside a shorter blue one. Each pair sits side by side, one chromosome on each side of the middle line. Spindle fibres run from a point at each end of the cell and are attached to the centre of each chromosome: from the left end to the orange-brown chromosomes and from the right end to the blue ones.', '0 0 600 360',
    '<ellipse cx="300" cy="182" rx="268" ry="150" fill="#e8f3f1" stroke="#23656c" stroke-width="4"/><g fill="none" stroke="#6fa3a8" stroke-width="2.4" stroke-linecap="round"><path d="M46 182L266 118M46 182L266 250M554 182L334 118M554 182L334 250"/></g><g fill="none" stroke="#c0623a" stroke-width="14" stroke-linecap="round"><path d="M257 72L275 164M275 72L257 164"/></g><circle cx="266" cy="118" r="7.5" fill="#7a3318"/><g fill="none" stroke="#4d7fb5" stroke-width="14" stroke-linecap="round"><path d="M325 72L343 164M343 72L325 164"/></g><circle cx="334" cy="118" r="7.5" fill="#26486d"/><g fill="none" stroke="#c0623a" stroke-width="14" stroke-linecap="round"><path d="M257 220L275 280M275 220L257 280"/></g><circle cx="266" cy="250" r="7.5" fill="#7a3318"/><g fill="none" stroke="#4d7fb5" stroke-width="14" stroke-linecap="round"><path d="M325 220L343 280M343 220L325 280"/></g><circle cx="334" cy="250" r="7.5" fill="#26486d"/>',
    'Simplified. Not to scale.', '20rem');
  /* Meiosis */
  C.add('a4', 'meiosis', {
    teaching: '<p>Meiosis starts with a diploid cell and normally produces four haploid daughter cells in two nuclear divisions. In meiosis I, homologous chromosomes pair and are separated. In meiosis II, sister chromatids are separated. Crossing over and independent assortment produce genetic variation. Mitosis has one division, producing two genetically identical cells with the same chromosome number as the parent.</p>',
    tasks: [
      {id: 'me2-count', title: 'Count the cells', intro: '<p>One cell in a testis undergoes meiosis.</p>', prompt: 'How many cells are produced?', kind: 'choice',
        choices: [['4', 'Four haploid cells'], ['2d', 'Two diploid cells'], ['2h', 'Two haploid cells'], ['4d', 'Four diploid cells']], answer: '4',
        hints: ['Meiosis has two divisions.'], correct: 'Two nuclear divisions give four haploid cells.', retry: 'Mitosis gives two diploid cells.', model: 'Four haploid cells.'},
      {id: 'me2-dog', title: 'Chromosome number', intro: '<p>A dog’s body cells have 78 chromosomes.</p>', prompt: 'How many chromosomes are in a dog’s sperm cell?', kind: 'number', answer: 39, tolerance: 0, unitLabel: 'chromosomes',
        hints: ['Gametes are haploid.'], correct: '⟦78|2⟧ = 39.', retry: 'Halve the diploid number.', model: '39.'},
      {id: 'me2-which', title: 'Which division?', intro: '<p>In one division, homologous chromosomes are pulled to opposite poles.</p>', prompt: 'Which division is this?', kind: 'choice',
        choices: [['m1', 'Meiosis I'], ['m2', 'Meiosis II'], ['mit', 'Mitosis'], ['both', 'Both meiosis I and II']], answer: 'm1',
        hints: ['In meiosis II, chromatids separate.'], correct: 'Homologous chromosomes separate in meiosis I.', retry: 'Sister chromatids separate in meiosis II.', model: 'Meiosis I.'},
      {id: 'me2-lined-up', title: 'Meiosis I or meiosis II?', intro: `<p>The diagram shows a cell during meiosis. The chromosomes are lined up across the middle of the cell.</p>${meiosisFig}`, prompt: 'Which observation shows that this cell is in meiosis I and not meiosis II?', kind: 'choice',
        choices: [['pairs', 'Homologous chromosomes are lined up in pairs'], ['middle', 'The chromosomes are lined up across the middle of the cell'], ['fibres', 'Spindle fibres are attached to the chromosomes'], ['chromatids', 'Each chromosome is made of two chromatids']], answer: 'pairs',
        hints: ['Look at how the chromosomes are arranged. Is each one on its own, or beside its match?'], correct: 'In meiosis I, homologous chromosomes line up as pairs. In meiosis II there is only one chromosome from each pair, so they line up singly.', retry: 'Check which features also happen in meiosis II.', model: 'Homologous chromosomes are lined up in pairs.'},
      {id: 'me2-dna', title: 'DNA content', intro: '<p>A diploid cell in early interphase contains 6.0 pg of DNA. It replicates its DNA and undergoes meiosis.</p>', prompt: 'How much DNA is in each cell at the end of meiosis?', kind: 'number', answer: 3, tolerance: 0.001, unitLabel: 'pg',
        hints: ['12 pg after replication, then halved twice.'], correct: '6.0 → 12.0 after replication → 6.0 after meiosis I → 3.0 after meiosis II.', retry: 'DNA doubles once and halves twice.', model: '3.0 pg.'},
      {id: 'me2-compare', title: 'Compare with mitosis', intro: '<p>A student is comparing mitosis and meiosis.</p>', prompt: 'Give three differences between mitosis and meiosis. (3 marks)', kind: 'written',
        hints: ['Number of divisions, number of cells, chromosome number, variation.'],
        criteria: marks(['Mitosis has one division; meiosis has two.', 'Mitosis produces two cells; meiosis four.', 'Mitosis cells are diploid / same number as parent; meiosis cells are haploid.', 'Mitosis cells are genetically identical; meiosis cells are genetically different (crossing over, independent assortment).'], 'Any three.'),
        model: 'Mitosis has one division producing two diploid, genetically identical cells. Meiosis has two divisions producing four haploid cells that are genetically different because of crossing over and independent assortment.'},
      {id: 'me2-why', title: 'Why haploid?', intro: '<p>Sexual reproduction involves the fusion of two gametes.</p>', prompt: 'Explain why gametes must be haploid. (2 marks)', kind: 'written',
        hints: ['What happens to chromosome number at fertilisation?'],
        criteria: marks(['At fertilisation, two gametes fuse, adding their chromosomes together.', 'Haploid gametes restore the diploid number, so chromosome number stays the same each generation.']),
        model: 'At fertilisation the chromosomes of two gametes combine. Because each gamete is haploid, the zygote is diploid, so the chromosome number stays constant from generation to generation.'},
      {id: 'me2-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Meiosis is just mitosis twice.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What happens in meiosis I that never happens in mitosis?'],
        criteria: marks(['For: meiosis II is similar to mitosis, separating sister chromatids.', 'Against: in meiosis I homologous chromosomes pair and are separated, which does not happen in mitosis.', 'Against: DNA is replicated only once / crossing over and independent assortment produce variation; the products are haploid, not identical.'], 'Any three.'),
        model: 'Meiosis II is similar to mitosis because sister chromatids are separated. But in meiosis I homologous chromosomes pair and separate, which never happens in mitosis, and DNA replicates only once before both divisions. Crossing over and independent assortment make the four haploid cells genetically different, so the statement is wrong.'}
    ]
  });

  /* Crossing over: chromatids at a chiasma, then the recombinant chromatids. Soft colours for the drawing, black labels. */
  const MB = '#9fc3e6', PO = '#f2c590';
  const bar = (x1, x2, y, c) => `<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  const allele = (x, y, t) => `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#000">${t}</text>`;
  const panel = (oy, crossed) => {
    const y = [34, 58, 94, 118].map(v => v + oy);
    let d = bar(14, 262, y[0], MB) + bar(14, 262, y[3], PO);
    if (crossed) d += `<path d="M14 ${y[1]}H146L182 ${y[2]}H262" stroke="${MB}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M14 ${y[2]}H146L182 ${y[1]}H262" stroke="${PO}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    else d += bar(14, 158, y[1], MB) + bar(158, 262, y[1], PO) + bar(14, 158, y[2], PO) + bar(158, 262, y[2], MB);
    d += `<circle cx="48" cy="${(y[0] + y[1]) / 2}" r="5" fill="#4a5560"/><circle cx="48" cy="${(y[2] + y[3]) / 2}" r="5" fill="#4a5560"/>`;
    d += allele(100, y[0], 'A') + allele(100, y[1], 'A') + allele(100, y[2], 'a') + allele(100, y[3], 'a');
    d += allele(230, y[0], 'B') + allele(230, y[1], 'b') + allele(230, y[2], 'B') + allele(230, y[3], 'b');
    return d;
  };
  const crossFigFor = (id, label) => C.figure(id, `Two diagrams of a pair of homologous chromosomes, each with two chromatids. Top: during meiosis I the inner two chromatids cross at a point labelled ${label} between gene A and gene B. Bottom: after crossing over, one chromatid carries A and b, and another carries a and B.`, '0 0 300 326',
    `<text x="12" y="16" font-size="14" font-weight="700" fill="#000">During meiosis I</text>${panel(6, true)}<path d="M166 82H196" stroke="#000" stroke-width="1.2"/><text x="200" y="87" font-size="14" fill="#000">${label}</text>` +
    `<text x="12" y="180" font-size="14" font-weight="700" fill="#000">After crossing over</text>${panel(170, false)}<path d="M274 228H284V264H274" stroke="#000" stroke-width="1.2" fill="none"/><path d="M284 246V302" stroke="#000" stroke-width="1.2" fill="none"/><text x="296" y="318" font-size="14" fill="#000" text-anchor="end">recombinant chromatids</text>`,
    'Blue: chromatids of one homologous chromosome. Orange: chromatids of the other. The dots are centromeres.', '20rem');
  const crossFig = crossFigFor('mv-fig', 'chiasma');
  /* How meiosis produces genetic variation */
  C.add('a4', 'meiosisvar', {
    teaching: '<p>Independent segregation: each homologous pair lines up randomly in meiosis I, so gametes get different combinations of maternal and paternal chromosomes. Crossing over: homologous chromosomes form chiasmata and exchange sections of chromatids, producing new combinations of alleles. Combinations from independent segregation = 2ⁿ, where n is the number of homologous pairs. Random fertilisation gives (2ⁿ)² combinations for a zygote, ignoring crossing over.</p>',
    tasks: [
      {id: 'mv-chiasma', title: 'Name the structure', intro: `<p>The diagram shows a pair of homologous chromosomes during meiosis I. Gene A and gene B are on the same chromosome.</p>${crossFigFor('mv-fig-x', 'X')}`, prompt: 'What is the point labelled X called?', kind: 'choice',
        choices: [['chi', 'A chiasma'], ['cent', 'A centromere'], ['locus', 'A locus'], ['spindle', 'A spindle fibre']], answer: 'chi',
        hints: ['It is where crossing over happens.'], correct: 'Chromatids exchange sections at a chiasma (plural chiasmata).', retry: 'A centromere joins sister chromatids.', model: 'A chiasma.'},
      {id: 'mv-2n', title: 'Combinations', intro: '<p>A fruit fly has 4 pairs of homologous chromosomes.</p>', prompt: 'How many different combinations of chromosomes can its gametes have from independent segregation alone?', kind: 'number', answer: 16, tolerance: 0, unitLabel: 'combinations',
        hints: ['2ⁿ with n = 4.'], correct: '2⁴ = 16.', retry: 'Use 2 to the power of the number of pairs.', model: '16.'},
      {id: 'mv-zygote', title: 'Random fertilisation', intro: '<p>A fruit fly has 4 pairs of homologous chromosomes.</p>', prompt: 'How many combinations are possible in a zygote from two such parents, ignoring crossing over?', kind: 'number', answer: 256, tolerance: 0, unitLabel: 'combinations',
        hints: ['(2ⁿ)².'], correct: '(2⁴)² = 16² = 256.', retry: 'Square the number for one gamete.', model: '256.'},
      {id: 'mv-explain', title: 'Explain crossing over', intro: `<p>A parent has alleles A and B on one chromosome, and a and b on its homologous chromosome.</p>${crossFig}`, prompt: 'Explain how crossing over can produce a gamete with alleles A and b. (3 marks)', kind: 'written',
        hints: ['Where must the exchange happen?'],
        criteria: marks(['Homologous chromosomes pair in meiosis I.', 'Chromatids break and rejoin at a chiasma between the two loci, exchanging sections.', 'One chromatid now carries A and b, which goes into a gamete.']),
        model: 'In meiosis I the homologous chromosomes pair up. Non-sister chromatids cross over at a chiasma between the A/a and B/b loci and exchange sections, so one chromatid carries A with b. This chromatid ends up in a gamete.'},
      {id: 'mv-human', title: 'Human gametes', intro: '<p>Humans have 23 pairs of homologous chromosomes.</p>', prompt: 'Which value is the number of chromosome combinations in a human gamete from independent segregation alone?', kind: 'choice',
        choices: [['big', '2²³, about 8.4 million'], ['46', '46'], ['23', '23 × 2 = 46'], ['sq', '23²']], answer: 'big',
        hints: ['2ⁿ with n = 23.'], correct: '2²³ ≈ 8.4 million combinations.', retry: 'Use the formula 2ⁿ.', model: '2²³.'},
      {id: 'mv-why', title: 'Why variation matters', intro: '<p>Asexual reproduction produces offspring identical to the parent.</p>', prompt: 'Explain why variation produced by meiosis can be an advantage to a population. (2 marks)', kind: 'written',
        hints: ['Think about a changing environment.'],
        criteria: marks(['Offspring have different combinations of alleles / genetic variation.', 'If the environment changes, some individuals are more likely to have characteristics that let them survive and reproduce.']),
        model: 'Meiosis gives offspring different combinations of alleles. If the environment changes, for example a new disease, some individuals are more likely to have alleles that help them survive and reproduce, so the population is less likely to die out.'},
      {id: 'mv-evaluate', title: 'Evaluate the calculation', intro: '<p>A student calculates that humans can produce (2²³)² ≈ 70 trillion genetically different zygotes, and concludes that this is the total possible variation.</p>', prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What does the formula leave out?'],
        criteria: marks(['The calculation includes independent segregation and random fertilisation.', 'It ignores crossing over, which produces even more combinations of alleles.', 'It also ignores mutation; so it is an underestimate, not the total.'], 'Any three.'),
        model: 'The calculation covers independent segregation and random fertilisation, but it ignores crossing over, which creates new combinations of alleles on each chromosome, and mutation. The real variation is even greater, so the figure is an underestimate.'}
    ]
  });

  /* Genetic diversity and natural selection */
  C.add('a4', 'natsel', {
    teaching: '<p>Genetic diversity is the number of different alleles of genes in a population; it enables natural selection. Random mutation can produce new alleles. Individuals with an advantageous allele are more likely to survive and reproduce, passing it on, so over many generations its frequency increases. Mutations are random; they are not caused by a need to adapt.</p>',
    tasks: [
      {id: 'ns-define', title: 'Define genetic diversity', intro: '<p>A conservation report describes a cheetah population as having “low genetic diversity”.</p>', prompt: 'What does this mean?', kind: 'choice',
        choices: [['alleles', 'There are few different alleles of genes in the population'], ['few', 'There are few cheetahs'], ['species', 'There are few species in the habitat'], ['genes', 'Cheetahs have fewer genes than other cats']], answer: 'alleles',
        hints: ['Genetic diversity is about alleles.'], correct: 'Genetic diversity is the number of different alleles of genes in a population.', retry: 'Population size and species number are different ideas.', model: 'Few different alleles.'},
      {id: 'ns-mutation', title: 'Where do new alleles come from?', intro: '<p>A population of bacteria is exposed to a new antibiotic. A few survive.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['random', 'Resistance alleles arose by random mutation, some before the antibiotic was used'], ['need', 'The antibiotic caused the bacteria to mutate so they could survive'], ['learn', 'The bacteria learned to resist the antibiotic'], ['all', 'All the bacteria became resistant']], answer: 'random',
        hints: ['Mutations are not caused by the need to adapt.'], correct: 'Resistance alleles arise by random mutation; the antibiotic selects bacteria that already have them.', retry: 'Mutations are random.', model: 'Random mutation; the antibiotic selects.'},
      {id: 'ns-freq', title: 'Allele frequency over time', intro: `${table('Resistant bacteria over time', 'Percentage of bacteria with a resistance allele (simulated)', ['Day', 'Percentage'], [['0', '0.1'], ['5', '12'], ['10', '78']])}`, prompt: 'By how many percentage points did the frequency rise between day 5 and day 10?', kind: 'number', answer: 66, tolerance: 0, unitLabel: 'percentage points',
        hints: ['78 − 12.'], correct: '78 − 12 = 66 percentage points.', retry: 'Subtract the day 5 value from the day 10 value.', model: '66 percentage points.'},
      {id: 'ns-explain', title: 'Explain the increase', intro: `${table('Resistant bacteria over time', 'Percentage of bacteria with a resistance allele (simulated)', ['Day', 'Percentage'], [['0', '0.1'], ['5', '12'], ['10', '78']])}`, prompt: 'Explain why the frequency of the resistance allele increased. (4 marks)', kind: 'written',
        hints: ['Mutation, survival, reproduction, passing on.'],
        criteria: marks(['The resistance allele arose by random mutation.', 'Bacteria with the allele were more likely to survive the antibiotic.', 'They reproduced and passed the allele to their offspring.', 'So over many generations, the frequency of the allele increased.']),
        model: 'The resistance allele arose by random mutation. Bacteria with it were more likely to survive the antibiotic, so they reproduced and passed it on. Over many generations, the proportion of bacteria with the allele increased.'},
      {id: 'ns-cheetah', title: 'Low diversity', intro: '<p>Cheetahs have very low genetic diversity.</p>', prompt: 'Why might this put cheetahs at risk?', kind: 'choice',
        choices: [['disease', 'Few alleles means fewer individuals may survive a new disease or environmental change'], ['fast', 'They cannot run fast'], ['more', 'They will produce more mutations'], ['none', 'Low diversity has no effect on survival']], answer: 'disease',
        hints: ['Genetic diversity enables natural selection.'], correct: 'With fewer alleles, there may be no individuals able to survive a new pressure, so natural selection cannot help the population adapt.', retry: 'Think about what genetic diversity enables.', model: 'Less ability to adapt to change.'},
      {id: 'ns-generation', title: 'Bacteria evolve fast', intro: '<p>A bacterium divides every 30 minutes. An elephant generation lasts about 25 years.</p>', prompt: 'How many bacterial generations are there in one day?', kind: 'number', answer: 48, tolerance: 0, unitLabel: 'generations',
        hints: ['24 × 2.'], correct: '24 hours × 2 = 48 generations per day, which is why allele frequencies can change so quickly.', retry: 'Two generations every hour.', model: '48.'},
      {id: 'ns-evaluate', title: 'Evaluate the explanation', intro: '<p>A student writes: “Giraffes developed long necks because they stretched to reach high leaves, and passed the longer necks to their offspring.”</p>', prompt: 'Evaluate this explanation using the theory of natural selection. (3 marks)', kind: 'written',
        hints: ['Can a change acquired during life be inherited?'],
        criteria: marks(['Stretching during life does not change the alleles in gametes, so it cannot be inherited.', 'Variation in neck length already existed, from random mutation / different alleles.', 'Giraffes with alleles for longer necks were more likely to survive and reproduce, so those alleles increased in frequency.']),
        model: 'The explanation is wrong: stretching during life does not change the alleles passed on in gametes. Instead, neck length already varied because of different alleles produced by random mutation. Giraffes with alleles for longer necks reached more food, survived and reproduced more, so those alleles became more common over many generations.'}
    ]
  });

  /* Species and courtship behaviour */
  C.add('a4', 'species', {
    teaching: '<p>Two organisms belong to the same species if they can produce fertile offspring. Courtship behaviour is a necessary precursor to successful mating: it lets individuals recognise their own species, identify a mate capable of breeding and synchronise mating. Courtship is often species-specific, so it can be evidence for classification.</p>',
    tasks: [
      {id: 'sp-define', title: 'Same species?', intro: '<p>A horse and a donkey can mate and produce a mule, but mules are infertile.</p>', prompt: 'Are horses and donkeys the same species?', kind: 'choice',
        choices: [['no', 'No, because their offspring are not fertile'], ['yes', 'Yes, because they can produce offspring'], ['looks', 'Yes, because they look similar'], ['maybe', 'No, because they live in different places']], answer: 'no',
        hints: ['The definition needs fertile offspring.'], correct: 'Members of a species produce fertile offspring; mules are infertile, so horses and donkeys are different species.', retry: 'Producing offspring is not enough.', model: 'No: the offspring are infertile.'},
      {id: 'sp-fireflies', title: 'Firefly flashes', intro: '<p>Male fireflies of different species flash in different patterns. Females only respond to the pattern of their own species.</p>', prompt: 'What is the main function of this courtship behaviour?', kind: 'choice',
        choices: [['recog', 'To recognise members of the same species'], ['food', 'To find food'], ['warm', 'To keep warm'], ['predator', 'To scare predators']], answer: 'recog',
        hints: ['Females respond only to their own species.'], correct: 'Species-specific signals let individuals recognise members of their own species.', retry: 'Think about why the pattern is species-specific.', model: 'Species recognition.'},
      {id: 'sp-percent', title: 'Responses to signals', intro: `${table('Female responses to male flash patterns', 'Females responding out of 40 tested (simulated)', ['Flash pattern played', 'Females responding'], [['Own species', '34'], ['Other species', '2']])}`, prompt: 'What percentage of females responded to their own species’ pattern?', kind: 'number', answer: 85, tolerance: 0.01, unitLabel: '%',
        hints: ['⟦34|40⟧ × 100.'], correct: '⟦34|40⟧ × 100% = 85%.', retry: 'Divide by 40, then multiply by 100.', model: '85%.'},
      {id: 'sp-explain', title: 'Why courtship matters', intro: '<p>Many birds perform long courtship displays before mating.</p>', prompt: 'Explain two ways courtship behaviour increases the chance of successful mating. (2 marks)', kind: 'written',
        hints: ['Use the functions in the key points.'],
        criteria: marks(['Recognise a member of the same species (so offspring are fertile).', 'Identify a mate capable of breeding / sexually mature.', 'Synchronise mating so gametes are released at the same time.'], 'Any two.'),
        model: 'Courtship lets a bird recognise a member of its own species, so any offspring will be fertile, and identify a mate that is capable of breeding. It also synchronises mating.'},
      {id: 'sp-sync', title: 'Synchronising mating', intro: '<p>In sea urchins, eggs and sperm are released into the sea.</p>', prompt: 'Why is synchronising release important?', kind: 'choice',
        choices: [['time', 'Gametes survive only briefly, so they must be released at the same time to meet'], ['food', 'So the urchins can feed together'], ['predator', 'So predators are confused'], ['none', 'It is not important for sea urchins']], answer: 'time',
        hints: ['What happens to gametes in the sea over time?'], correct: 'Gametes in water survive a short time and disperse, so releasing them together makes fertilisation more likely.', retry: 'Think about the gametes.', model: 'So gametes meet before they die or disperse.'},
      {id: 'sp-classify', title: 'Courtship as evidence', intro: '<p>Two populations of lacewings look identical, but their courtship songs are different. They do not mate with each other in the wild.</p>', prompt: 'Explain why a biologist might classify them as two species. (2 marks)', kind: 'written',
        hints: ['Link courtship to producing fertile offspring.'],
        criteria: marks(['Courtship songs are species-specific, so different songs suggest different species.', 'Because they do not mate, they do not produce fertile offspring together, which fits the definition of separate species.']),
        model: 'Courtship is species-specific, so different songs suggest they are different species. Because the populations do not mate, they cannot produce fertile offspring together, which fits the definition of separate species.'},
      {id: 'sp-evaluate', title: 'Evaluate the claim', intro: '<p>In captivity, lions and tigers sometimes mate. Some female offspring (ligers) have been fertile, but male ligers are infertile. In the wild, lions and tigers do not mate.</p>', prompt: 'A student says: “Lions and tigers are the same species because some ligers are fertile.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Does the definition fit cleanly?'],
        criteria: marks(['For: some fertile offspring suggests they are closely related.', 'Against: male ligers are infertile, so they do not reliably produce fertile offspring.', 'Against: in the wild they do not mate / courtship and ranges differ, so they are kept as separate species; the definition can be hard to apply.'], 'Any three.'),
        model: 'Some fertile female ligers shows lions and tigers are closely related. But male ligers are infertile, so the two do not reliably produce fertile offspring, and in the wild they do not mate at all. They are classified as separate species; this case shows the definition is not always easy to apply.'}
    ]
  });

  /* Investigating genetic diversity */
  const seq = table('Amino acid differences in cytochrome c', 'Differences from the human sequence (104 amino acids)', ['Species', 'Differences'], [['Chimpanzee', '0'], ['Rhesus monkey', '1'], ['Dog', '11'], ['Chicken', '13'], ['Yeast', '44']]);
  C.add('a4', 'investdiv', {
    teaching: '<p>Genetic diversity within or between species can be investigated by comparing the frequency of observable characteristics, DNA base sequences, mRNA base sequences and the amino acid sequences of proteins. Fewer differences in sequence means a closer relationship. Gene technology now lets scientists compare DNA and protein sequences directly, giving more detailed evidence than observable characteristics.</p>',
    tasks: [
      {id: 'id-closest', title: 'Closest relative', intro: `<p>Cytochrome c is a protein found in almost all organisms.</p>${seq}`, prompt: 'Which species is most closely related to humans, on this evidence?', kind: 'choice',
        choices: [['chimp', 'Chimpanzee'], ['dog', 'Dog'], ['chicken', 'Chicken'], ['yeast', 'Yeast']], answer: 'chimp',
        hints: ['Fewer differences means more closely related.'], correct: 'Chimpanzee cytochrome c has no differences from the human sequence.', retry: 'Look for the fewest differences.', model: 'Chimpanzee.'},
      {id: 'id-percent', title: 'Percentage similarity', intro: seq, prompt: 'What percentage of amino acids in dog cytochrome c are the same as in human? Give your answer to one decimal place.', kind: 'number', answer: 89.4, tolerance: 0.05, unitLabel: '%',
        hints: ['⟦104 − 11|104⟧ × 100.'], correct: '⟦93|104⟧ × 100% = 89.4%.', retry: 'Find the number that are the same first.', model: '89.4%.'},
      {id: 'id-why', title: 'Why compare DNA?', intro: '<p>Two species of warbler look almost identical.</p>', prompt: 'Why might comparing DNA base sequences be better than comparing appearance?', kind: 'choice',
        choices: [['direct', 'DNA differences are measured directly and are not affected by the environment'], ['quick', 'DNA never mutates'], ['look', 'Appearance always shows the exact number of different alleles'], ['same', 'There is no difference between the methods']], answer: 'direct',
        hints: ['What else affects appearance?'], correct: 'Observable characteristics can be affected by the environment and by many genes; DNA sequences compare the genetic material directly.', retry: 'Appearance is affected by the environment.', model: 'DNA is measured directly and is not affected by the environment.'},
      {id: 'id-degenerate', title: 'DNA or protein?', intro: '<p>Two species have identical amino acid sequences for a protein, but their DNA for that gene differs at 6 bases.</p>', prompt: 'Explain how this is possible. (2 marks)', kind: 'written',
        hints: ['Use a property of the genetic code from earlier in Topic 4.'],
        criteria: marks(['The genetic code is degenerate: more than one triplet codes for most amino acids.', 'So base changes can occur without changing the amino acid sequence / DNA comparison is more detailed.']),
        model: 'The genetic code is degenerate, so several triplets code for the same amino acid. The 6 base differences change triplets without changing the amino acids, so comparing DNA reveals differences that comparing proteins misses.'},
      {id: 'id-ratio', title: 'Compare differences', intro: seq, prompt: 'How many times more amino acid differences are there between yeast and human than between dog and human? Give your answer to one decimal place.', kind: 'number', answer: 4, tolerance: 0.05, unitLabel: 'times',
        hints: ['⟦44|11⟧.'], correct: '⟦44|11⟧ = 4.0 times.', retry: 'Divide the yeast value by the dog value.', model: '4.0 times.'},
      {id: 'id-mrna', title: 'Using mRNA', intro: '<p>A scientist compares the base sequences of the mRNA for one protein in two species.</p>', prompt: 'What does this comparison show that comparing the DNA of the whole gene might not?', kind: 'choice',
        choices: [['exons', 'Only the expressed sequences (exons), without introns'], ['more', 'More introns'], ['none', 'Nothing: mRNA contains exactly the same sequence as the gene'], ['protein', 'The protein’s tertiary structure']], answer: 'exons',
        hints: ['Is pre-mRNA spliced?'], correct: 'Mature mRNA contains only exons, so it compares the sequences that code for the protein.', retry: 'Splicing removes introns.', model: 'The exon (coding) sequences only.'},
      {id: 'id-evaluate', title: 'Evaluate the conclusion', intro: seq, prompt: 'A student concludes: “Dogs are more closely related to humans than chickens are, so this protein proves the whole evolutionary tree.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['How much evidence is one protein?'],
        criteria: marks(['For: dog has fewer differences (11) than chicken (13), supporting a closer relationship.', 'The difference between 11 and 13 is small.', 'Only one protein was compared; other proteins / DNA sequences / several genes are needed before drawing a tree.'], 'Any three.'),
        model: 'Dog differs from humans by 11 amino acids and chicken by 13, which supports dogs being more closely related. But the difference is small and comes from just one protein of 104 amino acids. Many proteins and DNA sequences would be needed; one protein cannot prove a whole tree.'}
    ]
  });

  /* Sampling and standard deviation */
  const shells = table('Shell lengths of limpets', 'Simulated data from two shores', ['Shore', 'Mean length / mm', 'Standard deviation / mm', 'Sample size'], [['Sheltered', '32', '3', '50'], ['Exposed', '31', '5', '50']]);
  C.add('a4', 'sampling', {
    teaching: '<p>Investigations of variation within a species need random sampling and a large enough sample, to avoid bias and reduce the effect of chance. The mean is the average value; the standard deviation (SD) measures the spread of values around the mean. The mean ± 2 SD includes over 95% of the data. If the mean ± 2 SD ranges of two samples overlap, the difference between the means is likely to be due to chance (no significant difference). If they do not overlap, the difference is unlikely to be due to chance. Write about the difference between the means, not about “the results”.</p>',
    tasks: [
      {id: 'sa2-random', title: 'Random sampling', intro: '<p>A student wants to measure limpet shells on a shore.</p>', prompt: 'Why should the limpets be chosen at random?', kind: 'choice',
        choices: [['bias', 'To avoid bias, such as choosing only large or easy-to-reach limpets'], ['more', 'To get more limpets'], ['mean', 'To make the mean bigger'], ['sd', 'To make the SD zero']], answer: 'bias',
        hints: ['What might the student do without a random method?'], correct: 'Random sampling avoids bias, such as unconsciously choosing larger limpets.', retry: 'Random sampling is about avoiding bias, not size.', model: 'To avoid bias.'},
      {id: 'sa2-mean', title: 'Calculate the mean', intro: '<p>Five limpets measure 30, 34, 31, 33 and 32 mm.</p>', prompt: 'Calculate the mean length.', kind: 'number', answer: 32, tolerance: 0, unitLabel: 'mm',
        hints: ['Add them and divide by 5.'], correct: '⟦160|5⟧ = 32 mm.', retry: 'Total ÷ number of limpets.', model: '32 mm.'},
      {id: 'sa2-sd', title: 'What does SD show?', intro: shells, prompt: 'What does the larger SD on the exposed shore show?', kind: 'choice',
        choices: [['spread', 'The lengths are more spread out around the mean'], ['larger', 'The limpets are larger'], ['more', 'More limpets were sampled'], ['wrong', 'The measurements were less accurate']], answer: 'spread',
        hints: ['SD measures spread.'], correct: 'A larger SD means lengths vary more around the mean.', retry: 'SD does not show size or sample number.', model: 'More spread around the mean.'},
      {id: 'sa2-range', title: 'Using SD', intro: shells, prompt: 'Over 95% of values lie within two SD of the mean. Calculate the upper limit of this range for the exposed shore.', kind: 'number', answer: 41, tolerance: 0, unitLabel: 'mm',
        hints: ['Mean + (2 × SD).'], correct: '31 + (2 × 5) = 41 mm (range 21–41 mm).', retry: 'Add two SD to the mean.', model: '41 mm.'},
      {id: 'sa2-overlap', title: 'Do the ranges overlap?', intro: `<p>The bar chart shows the mean shell length of limpets on two shores, with error bars of ±2 standard deviations.</p>${shellBars('sa2-overlap-fig')}`, prompt: 'Explain what comparing mean ± 2 SD for the two shores suggests. (2 marks)', kind: 'written',
        hints: ['Read the top and bottom of each error bar.'],
        criteria: marks(['The mean ± 2 SD ranges overlap (sheltered 26–38 mm, exposed 21–41 mm).', 'So the difference between the means is likely to be due to chance / there is no significant difference.']),
        model: 'The mean ± 2 SD range is 26–38 mm on the sheltered shore and 21–41 mm on the exposed shore. These ranges overlap, so the difference between the mean lengths is likely to be due to chance: there is no significant difference.'},
      {id: 'sa2-size', title: 'Sample size', intro: '<p>A second student measured only 5 limpets on each shore.</p>', prompt: 'Why is a sample of 50 better than 5?', kind: 'choice',
        choices: [['chance', 'It reduces the effect of chance, so the mean is more likely to represent the population'], ['bias', 'It removes all bias'], ['sd', 'It always gives a smaller SD'], ['same', 'It makes no difference']], answer: 'chance',
        hints: ['Small samples are affected more by unusual individuals.'], correct: 'A larger sample reduces the effect of chance, so the mean is more representative.', retry: 'Sample size does not remove bias from a non-random method.', model: 'Reduces the effect of chance.'},
      {id: 'sa2-evaluate', title: 'Evaluate the conclusion', intro: `<p>The bar chart shows the mean shell length of limpets on two shores, with error bars of ±2 standard deviations.</p>${shellBars('sa2-evaluate-fig')}`, prompt: 'A student concludes: “Waves on the exposed shore cause limpets to grow smaller shells.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What do the data show, and what can they not show?'],
        criteria: marks(['For: the mean is smaller on the exposed shore (31 compared with 32 mm), from a sample of 50 on each shore.', 'Against: the mean ± 2 SD ranges overlap, so the difference between the means is likely to be due to chance.', 'Against: only shore type was compared; other factors (age, food, predators) may differ, so waves are not shown to be the cause.']),
        model: 'Exposed-shore limpets have a slightly smaller mean length (31 compared with 32 mm), from samples of 50. But the mean ± 2 SD ranges overlap, so the difference between the means is likely to be due to chance. Only shore type was compared: age, food or predators might differ too. The data do not show that waves cause smaller shells.'}
    ]
  });
})();
