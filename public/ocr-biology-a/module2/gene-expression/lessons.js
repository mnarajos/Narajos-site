/* AQA Topic 4: one Challenge per gene expression lesson (16 December 2026).
   Course order: DNA, genes and chromosomes → genetic code → mRNA and tRNA →
   transcription → translation → gene mutations. Each sequence uses only its
   lesson, earlier lessons and GCSE knowledge: the genetic code Challenge uses
   DNA triplets only (no mRNA, codons or tRNA), and transcription does not need
   translation. */
(function () {
  'use strict';

  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const table = (caption, headers, rows) => `<div class="gene-table-scroll" role="region" tabindex="0" aria-label="${caption}"><table class="gene-table"><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const key = (caption, rows) => table(caption, ['Amino acid', rows.label], rows.items);
  const dnaKey = key('DNA triplets and the amino acids they code for', {label: 'DNA triplets', items: [
    ['Methionine (Met)', 'ATG'], ['Phenylalanine (Phe)', 'TTT, TTC'], ['Lysine (Lys)', 'AAA, AAG'], ['Alanine (Ala)', 'GCT, GCC, GCA, GCG'], ['Glutamate (Glu)', 'GAA, GAG']]});
  const mrnaKey = key('mRNA codons and the amino acids they code for', {label: 'mRNA codons', items: [
    ['Methionine (Met)', 'AUG'], ['Proline (Pro)', 'CCU, CCC'], ['Lysine (Lys)', 'AAA, AAG'], ['Alanine (Ala)', 'GCU, GCC'], ['Phenylalanine (Phe)', 'UUU'], ['Glutamate (Glu)', 'GAA, GAG'], ['Valine (Val)', 'GUA, GUG'], ['Stop', 'UAA, UAG, UGA']]});

  const teaching = {
    code: '<p>A sequence of three DNA bases, a <b>triplet</b>, codes for a specific amino acid. The genetic code is <b>universal</b> (the same triplets code for the same amino acids in almost all organisms), <b>non-overlapping</b> (each base is read in only one triplet) and <b>degenerate</b> (more than one triplet codes for most amino acids).</p><p>In eukaryotes much nuclear DNA does not code for polypeptides. Within a gene, <b>exons</b> code for amino acids and are separated by non-coding <b>introns</b>.</p>',
    transcription: '<p>In the nucleus, hydrogen bonds between the DNA strands break and one strand acts as the <b>template</b>. Free RNA nucleotides line up by complementary base pairing (A with U, T with A, C with G, G with C). <b>RNA polymerase</b> joins them, forming <b>phosphodiester bonds</b>.</p><p>Prokaryotes make mRNA directly. Eukaryotes make <b>pre-mRNA</b>, which is <b>spliced</b> to remove the introns, forming mRNA. RNA contains uracil instead of thymine.</p>',
    translation: '<p>At a ribosome, a tRNA with an <b>anticodon</b> complementary to the first codon brings its specific amino acid. A second tRNA binds to the next codon and a <b>peptide bond</b> forms between the amino acids (condensation). The ribosome moves along the mRNA and the first tRNA leaves. <b>ATP</b> provides energy, for example to attach amino acids to tRNA. Translation continues until a <b>stop codon</b>.</p>',
    mutation: '<p>A <b>gene mutation</b> is a change in the base sequence of DNA. A <b>substitution</b> may not change the amino acid, because the code is degenerate. An <b>addition or deletion</b> of a base causes a <b>frame shift</b>, changing how later bases are grouped into triplets, so many amino acids may change.</p><p>A change in the amino acid sequence (primary structure) can change the hydrogen, ionic and disulfide bonds that hold the <b>tertiary structure</b>, changing the protein’s shape and function. <b>Mutagenic agents</b>, such as ionising radiation and some chemicals, increase the mutation rate.</p>'
  };

  const genesTable = table('Two genes from the same organism', ['Gene', 'Length of gene / base pairs', 'Length of protein-coding sequence in exons / base pairs'], [['A', '3000', '900'], ['B', '1500', '1200']]);
  const amanitinTable = table('Simulated results: labelled uracil built into RNA in isolated nuclei in 30 minutes / arbitrary units', ['Nuclei', 'Labelled RNA'], [['Without α-amanitin', '100'], ['With α-amanitin', '12']]);
  const tetracyclineTable = table('Simulated results: protein synthesis with tetracycline, as a percentage of the rate without it', ['Cells', 'Protein synthesis / %'], [['Bacterial cells', '10'], ['Human cells', '95']]);
  const mutagenTable = table('Simulated results: mutant colonies of bacteria on each plate', ['Plate', 'Mutant colonies'], [['No chemical', '20'], ['Chemical X', '180']]);

  const sets = {
    code: {
      'code-read': {
        teaching: "<ul><li>A key maps each DNA triplet in this exercise to an amino acid.</li><li>For example, the supplied key gives alanine for GCT. Keep the triplets in their original order.</li></ul>",
        route: 'challenge', title: 'Read the key',
        intro: `<p>Use the key to read part of a gene. For this simplified example, read the coding DNA strand 5′ to 3′ in triplets from the left.</p>${dnaKey}<p class="sequence">DNA: ATG TTT AAG</p>`,
        prompt: 'Which amino acid sequence does this DNA code for?', kind: 'choice',
        choices: [['right', 'Met–Phe–Lys'], ['order', 'Met–Lys–Phe'], ['start', 'Phe–Met–Lys'], ['four', 'Met–Phe–Phe–Lys']],
        answer: 'right', hints: ['Split the bases into triplets, then find each triplet in the key.'],
        correct: 'ATG codes for methionine, TTT for phenylalanine and AAG for lysine.', retry: 'Read one triplet at a time, in order.',
        model: 'Met–Phe–Lys.', next: 'code-insulin'
      },
      'code-insulin': {
        teaching: "<ul><li>A coding triplet contains three bases.</li><li>For example, eight amino acids require eight coding triplets, or 24 bases in the coding strand, under the stated assumptions.</li></ul>",
        route: 'challenge', title: 'How many bases?',
        intro: '<p>Mature human insulin has two polypeptide chains containing 51 amino acids in total. For this calculation, count only the coding triplets for those 51 amino acids, not other parts of the precursor or stop codons.</p>',
        prompt: 'How many bases are in the coding strand for these 51 amino acids?', kind: 'number', answer: 153, tolerance: 0,
        hints: ['How many bases code for one amino acid?'],
        correct: 'Each amino acid is coded for by a triplet of three bases: 51 × 3 = 153.', retry: 'Each amino acid needs one triplet of bases.',
        model: '153 (51 × 3).', next: 'code-score'
      },
      'code-score': {
        teaching: "<ul><li>When comparing two descriptions, check the direction of the relationship in each.</li><li>Several inputs mapping to one output is different from one input mapping to several outputs.</li></ul>",
        route: 'challenge', title: 'Which answer scores more?',
        intro: `${dnaKey}<p>Two students explained what “degenerate” means.</p><p><strong>Answer 1:</strong> “One triplet codes for more than one amino acid.”</p><p><strong>Answer 2:</strong> “More than one triplet codes for the same amino acid, for example GCT and GCC both code for alanine.”</p>`,
        prompt: 'Which is the best judgement?', kind: 'choice',
        choices: [['two', 'Answer 2 is correct; Answer 1 has the idea the wrong way round'], ['one', 'Answer 1 is correct; Answer 2 describes a different property'], ['both', 'Both are correct ways of saying the same thing'], ['neither', 'Neither is correct, because degenerate means non-overlapping']],
        answer: 'two', hints: ['Look at the key: does any triplet appear against two amino acids?'],
        correct: 'Several triplets can code for the same amino acid. Each triplet specifies at most one amino acid; some signal stop.', retry: 'In the key, count the triplets for alanine, then check whether any triplet codes for two amino acids.',
        model: 'Answer 2: more than one triplet codes for the same amino acid.', next: 'code-overlap'
      },
      'code-overlap': {
        teaching: "<ul><li>A reading frame groups a sequence into consecutive triplets.</li><li>Compare whether a base is reused in another triplet or belongs to only one group.</li></ul>",
        route: 'challenge', title: 'Read in triplets',
        intro: '<p class="sequence">DNA: ATG TTT AAG</p><p>These nine bases code for three amino acids. If the code were read from every base in turn (ATG, TGT, GTT, and so on), the same bases would give seven triplets.</p>',
        prompt: 'Which property of the genetic code means the nine bases give only three triplets?', kind: 'choice',
        choices: [['non', 'It is non-overlapping: each base is read in only one triplet'], ['deg', 'It is degenerate: more than one triplet codes for most amino acids'], ['uni', 'It is universal: the same triplets are used in almost all organisms'], ['intron', 'Some of the bases are introns']],
        answer: 'non', hints: ['How many triplets is each base part of?'],
        correct: 'Each base belongs to only one triplet: the code is non-overlapping.', retry: 'The question is about how the bases are grouped, not which amino acids they code for.',
        model: 'Non-overlapping: each base is read in only one triplet.', next: 'code-universal'
      },
      'code-universal': {
        teaching: "<ul><li>The genetic code relates base triplets to amino acids.</li><li>Compare how the same triplet is interpreted in the two organisms before drawing a conclusion about their proteins.</li></ul>",
        route: 'challenge', title: 'Human insulin from bacteria',
        intro: '<p>Scientists put a copy of the human insulin gene, containing no introns, into bacteria. The bacteria make a polypeptide with the same amino acid sequence as human insulin.</p>',
        prompt: 'Explain why the bacteria make the same amino acid sequence as human cells. (2 marks)', kind: 'written',
        hints: ['Which property of the genetic code is shared by bacteria and humans?'],
        criteria: marks(['The genetic code is universal.', 'So the same triplets code for the same amino acids in bacteria and in humans.']),
        model: 'The genetic code is universal, so each triplet codes for the same amino acid in bacteria as in human cells.', next: 'code-exons'
      },
      'code-exons': {
        teaching: "<ul><li>A coding triplet consists of three bases on one strand.</li><li>For example, 24 coding bases form eight triplets when all are read and none is a stop.</li></ul>",
        route: 'challenge', title: 'Count the coding bases',
        intro: '<p>In a simplified eukaryotic gene, 450 base pairs of exon sequence code for amino acids. Assume all 450 are translated and ignore other sequences and stop codons.</p>',
        prompt: 'How many amino acids does this gene code for? Ignore any triplet that does not code for an amino acid.', kind: 'number', answer: 150, tolerance: 0,
        hints: ['Use the stated protein-coding part of the exons.'],
        correct: 'The stated coding sequence contains 450 bases: ⟦450|3⟧ = 150 amino acids.', retry: 'Introns do not code for amino acids. Use only the stated protein-coding sequence.',
        model: '150 (⟦450|3⟧).', next: 'code-evaluate'
      },
      'code-evaluate': {
        teaching: "<ul><li>A claim using “always” can be tested with a counterexample.</li><li>Use comparable quantities from the table, and distinguish total length from the part used in the calculation.</li></ul>",
        route: 'challenge', title: 'Evaluate the claim',
        intro: `${genesTable}<p>Assume all the protein-coding sequence shown is translated, with no other coding bases. A student says: “A longer gene always codes for a longer polypeptide.”</p>`,
        prompt: 'Use the data to evaluate this claim. (3 marks)', kind: 'written',
        hints: ['Work out how many amino acids each gene codes for.'],
        criteria: marks(['Gene A is longer but codes for 300 amino acids; gene B is shorter but codes for 400 amino acids.', 'Introns are removed; not all bases in a gene code for amino acids.', 'Polypeptide length depends on the translated coding sequence, not the whole-gene length.']),
        model: 'The data do not support the claim. Gene A is longer (3000 base pairs) but its coding sequence specifies 300 amino acids, while gene B (1500 base pairs) specifies 400. Polypeptide length depends on the translated coding sequence, not the whole-gene length.', next: null
      }
    },
    transcription: {
      'tr-mrna': {
        teaching: "<ul><li>RNA is built complementary and antiparallel to the DNA template; it uses uracil instead of thymine.</li><li>For example, template DNA 3′–AAC–5′ pairs with RNA 5′–UUG–3′.</li></ul>",
        route: 'challenge', title: 'Transcribe the template',
        intro: '<p class="sequence">DNA template strand: 3′–TAC GGA TTC–5′</p>',
        prompt: 'Which mRNA sequence, written 5′ to 3′, is transcribed from this template strand?', kind: 'choice',
        choices: [['right', 'AUG CCU AAG'], ['thymine', 'ATG CCT AAG'], ['copy', 'UAC GGA UUC'], ['mixed', 'AUG CCT AAG']],
        answer: 'right', hints: ['Pair each template base: A with U, T with A, C with G, G with C.'],
        correct: 'mRNA is complementary to the template, with uracil in place of thymine.', retry: 'RNA contains U, not T, and is complementary to the template, not a copy of it.',
        model: 'AUG CCU AAG.', next: 'tr-enzyme'
      },
      'tr-enzyme': {
        teaching: "<ul><li>Enzymes catalyse particular reactions. DNA and RNA are assembled by enzymes with different substrates.</li><li>Distinguish bonds along a nucleotide chain from interactions between paired bases.</li></ul>",
        route: 'challenge', title: 'Joining the nucleotides',
        intro: '<p>During transcription, RNA nucleotides line up along the template strand.</p>',
        prompt: 'Which enzyme joins the RNA nucleotides, and which bond does it form?', kind: 'choice',
        choices: [['rnap', 'RNA polymerase; phosphodiester bonds'], ['dnap', 'DNA polymerase; phosphodiester bonds'], ['hbond', 'RNA polymerase; hydrogen bonds'], ['helicase', 'DNA helicase; phosphodiester bonds']],
        answer: 'rnap', hints: ['The enzyme makes RNA. Which bond joins nucleotides in a strand?'],
        correct: 'RNA polymerase joins RNA nucleotides by phosphodiester bonds. Hydrogen bonds hold base pairs together.', retry: 'Hydrogen bonds form between bases; the bond along the strand is different.',
        model: 'RNA polymerase; phosphodiester bonds.', next: 'tr-percent'
      },
      'tr-percent': {
        teaching: "<ul><li>Under the stated assumptions, each base in the template is matched by one nucleotide in the RNA.</li><li>Find the matching template base, then use its percentage from the table.</li></ul>",
        route: 'challenge', title: 'Predict the bases',
        intro: table('Bases in one DNA template strand / %', ['Base', 'Percentage'], [['Adenine', '22'], ['Thymine', '30'], ['Cytosine', '28'], ['Guanine', '20']]),
        prompt: 'Assuming the entire strand shown is transcribed and no bases are removed or added during processing, what percentage of bases in the mRNA are uracil?', unitLabel: '%', kind: 'number', answer: 22, tolerance: 0,
        hints: ['Which template base pairs with uracil?'],
        correct: 'Uracil pairs with adenine on the template, so the mRNA has 22% uracil.', retry: 'Uracil in mRNA pairs with one base in the template.',
        model: '22%: uracil pairs with adenine.', next: 'tr-splice'
      },
      'tr-splice': {
        teaching: "<ul><li>In eukaryotes, a primary RNA transcript can be processed before it leaves the nucleus.</li><li>Compare the lengths by tracking which parts remain in the processed transcript.</li></ul>",
        route: 'challenge', title: 'Pre-mRNA and mRNA',
        intro: '<p>In a simplified eukaryotic example, the pre-mRNA transcribed from one gene is 6000 nucleotides long. After introns are removed, 1500 nucleotides remain; ignore other RNA-processing changes.</p>',
        prompt: 'Explain the difference. (2 marks)', kind: 'written',
        hints: ['What is removed from pre-mRNA before it leaves the nucleus?'],
        criteria: marks(['Pre-mRNA is spliced.', 'Introns are removed and the remaining exons are joined.']),
        model: 'The pre-mRNA is spliced: introns are removed and exons joined, so the mRNA is shorter.', next: 'tr-bacteria'
      },
      'tr-bacteria': {
        teaching: "<ul><li>Gene expression involves both making RNA and using RNA to make a polypeptide.</li><li>Different organisms do not necessarily process a primary RNA transcript in the same way.</li></ul>",
        route: 'challenge', title: 'A gene in bacteria',
        intro: '<p>Scientists put a human gene, including its introns, into a bacterial strain without eukaryotic pre-mRNA splicing. The gene is transcribed, but the bacteria do not make the intended human protein.</p>',
        prompt: 'Which is the most likely explanation?', kind: 'choice',
        choices: [['splice', 'The strain does not remove the introns from the RNA'], ['code', 'Bacteria use a different genetic code'], ['nucleus', 'Bacteria have no nucleus, so they cannot transcribe DNA'], ['uracil', 'Bacteria have no uracil']],
        answer: 'splice', hints: ['What step does this bacterial strain not carry out?'],
        correct: 'This strain does not remove the introns, so they remain in the RNA.', retry: 'Bacteria transcribe DNA and use an almost universal genetic code. What happens to introns in eukaryotes?',
        model: 'This strain does not remove the introns, so they remain in the RNA.', next: 'tr-uracil'
      },
      'tr-uracil': {
        teaching: "<ul><li>A labelled nucleotide can be incorporated into a nucleic acid during synthesis.</li><li>To choose a label, compare the standard bases found in the molecules being studied.</li></ul>",
        route: 'challenge', title: 'Choosing a label',
        intro: '<p>α-Amanitin is a toxin from the death cap mushroom. Researchers supplied isolated nuclei with labelled uracil-containing RNA nucleotides and measured how much label was incorporated into RNA.</p>',
        prompt: 'Why did they use labelled uracil rather than labelled thymine?', kind: 'choice',
        choices: [['rna', 'Uracil is found in RNA but not ordinarily DNA, so it can label newly made RNA'], ['dna', 'Uracil is found in DNA but not RNA'], ['both', 'Uracil is in both RNA and DNA, so it measures all nucleic acids'], ['protein', 'Uracil is built into proteins during transcription']],
        answer: 'rna', hints: ['Which standard base is found in RNA rather than DNA?'],
        correct: 'Uracil is a standard RNA base, so labelled uracil can be incorporated into new RNA.', retry: 'RNA contains uracil instead of thymine.',
        model: 'Uracil is a standard RNA base, so it can label newly made RNA.', next: 'tr-calc'
      },
      'tr-calc': {
        teaching: "<ul><li>Percentage decrease compares the size of the fall with the original value.</li><li>For example, a fall from 50 to 40 is a decrease of 10 out of 50, or 20%.</li></ul>",
        route: 'challenge', title: 'Calculate the effect',
        intro: amanitinTable,
        prompt: 'Calculate the percentage decrease in labelled RNA with α-amanitin.', unitLabel: '%', kind: 'number', answer: 88, tolerance: 0,
        hints: ['⟦100 − 12|100⟧ × 100.'],
        correct: '⟦100 − 12|100⟧ × 100% = 88%.', retry: 'Find the decrease, divide by the original value and multiply by 100.',
        model: '88%.', next: 'tr-evaluate'
      },
      'tr-evaluate': {
        teaching: "<ul><li>A change in a measurement may be consistent with a proposed mechanism without establishing it uniquely.</li><li>Consider possible alternative explanations and how much evidence a single simulated comparison provides.</li></ul>",
        route: 'challenge', title: 'Evaluate the conclusion',
        intro: `${amanitinTable}<p>A student concludes: “α-Amanitin inhibits RNA polymerase.”</p>`,
        prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What do the data show? What else could affect the label incorporated? How strong is the evidence?'],
        criteria: marks(['For: labelled RNA fell by 88%, consistent with reduced transcription.', 'For: RNA polymerase joins RNA nucleotides, so inhibiting it would reduce RNA made.', 'Against: the data do not show which step or molecule is affected, e.g. it could reduce nucleotide supply or DNA unwinding.', 'Against: simulated data / no repeats / one concentration.']) + '<p>Any three, including at least one point for and one against.</p>',
        model: 'Labelled RNA fell by 88%, consistent with reduced transcription and possible RNA polymerase inhibition. The data do not establish total RNA production or which step was affected: altered nucleotide supply or labelling could also affect the result. The results are simulated, from one concentration, with no repeats.', next: null
      }
    },
    translation: {
      'tl-anticodon': {
        teaching: "<ul><li>Codons and anticodons interact by complementary base pairing.</li><li>For example, an RNA codon GCU pairs with the RNA bases CGA.</li></ul>",
        route: 'challenge', title: 'Match the anticodon',
        intro: '<p class="sequence">mRNA codon: AUG</p>',
        prompt: 'Which anticodon does the tRNA that binds to this codon have?', kind: 'choice',
        choices: [['uac', 'UAC'], ['tac', 'TAC'], ['aug', 'AUG'], ['gua', 'GUA']],
        answer: 'uac', hints: ['The anticodon is complementary to the codon, and tRNA contains RNA bases.'],
        correct: 'UAC is complementary to AUG: U with A, A with U, C with G.', retry: 'tRNA is RNA, so it contains U, not T. The anticodon pairs with the codon.',
        model: 'UAC.', next: 'tl-read'
      },
      'tl-read': {
        teaching: "<ul><li>A codon is a sequence of three mRNA bases read in order.</li><li>Use the supplied key for each codon; a stop codon signals termination rather than adding an amino acid.</li></ul>",
        route: 'challenge', title: 'Read the mRNA',
        intro: `${mrnaKey}<p class="sequence">mRNA: AUG CCU GCU AAG UUU UAA</p>`,
        prompt: 'Which polypeptide is made?', kind: 'choice',
        choices: [['right', 'Met–Pro–Ala–Lys–Phe'], ['stop', 'Met–Pro–Ala–Lys–Phe–Stop, with Stop as a sixth amino acid'], ['nomet', 'Pro–Ala–Lys–Phe'], ['order', 'Met–Ala–Pro–Lys–Phe']],
        answer: 'right', hints: ['Read the codons in order. Does a stop codon add an amino acid?'],
        correct: 'Five codons code for amino acids; UAA is a stop codon, which ends translation without adding an amino acid.', retry: 'A stop codon does not code for an amino acid.',
        model: 'Met–Pro–Ala–Lys–Phe.', next: 'tl-bonds'
      },
      'tl-bonds': {
        teaching: "<ul><li>In an unbranched chain, each link joins neighbouring units.</li><li>For example, four amino acids joined in one chain have three links.</li></ul>",
        route: 'challenge', title: 'Count the bonds',
        intro: '<p>A ribosome translates one mRNA to make a polypeptide of 120 amino acids.</p>',
        prompt: 'How many peptide bonds are formed?', kind: 'number', answer: 119, tolerance: 0,
        hints: ['How many bonds join 120 units in a chain?'],
        correct: '120 amino acids in a chain are joined by 119 peptide bonds.', retry: 'Count the bonds between the amino acids, not the amino acids.',
        model: '119.', next: 'tl-atp'
      },
      'tl-atp': {
        teaching: "<ul><li>ATP hydrolysis can be coupled to energy-requiring processes in a cell.</li><li>Distinguish a role in preparing components for translation from a claim that ATP is a structural part of the polypeptide.</li></ul>",
        route: 'challenge', title: 'The role of ATP',
        intro: '<p>In a simplified experiment, ATP becomes depleted in a cell and translation stops.</p>',
        prompt: 'Which statement explains why translation needs ATP?', kind: 'choice',
        choices: [['energy', 'ATP provides energy, for example to attach amino acids to tRNA'], ['base', 'ATP supplies the bases for the anticodons'], ['carry', 'ATP carries amino acids to the ribosome'], ['code', 'ATP is part of the codon that starts translation']],
        answer: 'energy', hints: ['What does hydrolysis of ATP release?'],
        correct: 'ATP is used to attach amino acids to tRNA. Energy stored in the aminoacyl-tRNA helps drive peptide-bond formation.', retry: 'tRNA carries the amino acids. What does ATP provide?',
        model: 'ATP provides energy, for example to attach amino acids to tRNA.', next: 'tl-explain'
      },
      'tl-explain': {
        teaching: "<ul><li>Transfer RNA carries a specific amino acid and has an anticodon that pairs with an mRNA codon.</li><li>Track the first and second codons in order using the supplied key, then consider how amino acids become linked.</li></ul>",
        route: 'challenge', title: 'Explain the first step',
        intro: `${mrnaKey}<p class="sequence">mRNA: AUG CCU …</p>`,
        prompt: 'Describe how a ribosome joins the first two amino acids of this polypeptide. (4 marks)', kind: 'written',
        hints: ['Start with the tRNAs. What must match the codons, and what does each tRNA carry?'],
        criteria: marks(['A tRNA with the anticodon UAC, complementary to the codon AUG, binds and brings methionine.', 'A second tRNA with an anticodon complementary to CCU (GGA) brings proline.', 'A peptide bond forms between the two amino acids (condensation reaction).', 'Using energy from ATP / the ribosome moves along to the next codon and the first tRNA leaves.']),
        model: 'A tRNA with the anticodon UAC, complementary to AUG, binds and brings methionine. A second tRNA with anticodon GGA, complementary to CCU, brings proline. A peptide bond forms between methionine and proline by condensation. ATP is used to attach amino acids to their tRNAs. The ribosome moves along the mRNA and the first tRNA leaves.', next: 'tl-stop'
      },
      'tl-stop': {
        teaching: "<ul><li>Read codons in the stated reading frame, one triplet at a time.</li><li>A stop codon ends translation and does not specify an amino acid. Later triplets are not translated in that same polypeptide.</li></ul>",
        route: 'challenge', title: 'An early stop',
        intro: `${mrnaKey}<p class="sequence">mRNA: AUG GAA GCU UAG CCU AAG UUU UAA</p>`,
        prompt: 'How many amino acids are in the polypeptide made from this mRNA?', kind: 'number', answer: 3, tolerance: 0,
        hints: ['Read the codons in order until you reach the first stop codon.'],
        correct: 'AUG, GAA and GCU code for Met–Glu–Ala; UAG is a stop codon, so translation ends there.', retry: 'Translation ends at the first stop codon.',
        model: '3 (Met–Glu–Ala, then stop).', next: 'tl-calc'
      },
      'tl-calc': {
        teaching: "<ul><li>Percentage decrease compares the drop with the original value.</li><li>For example, a fall from 100 to 60 represents a 40% decrease.</li></ul>",
        route: 'challenge', title: 'An antibiotic',
        intro: `<p>Tetracycline is an antibiotic. It prevents tRNA from binding to bacterial ribosomes.</p>${tetracyclineTable}`,
        prompt: 'By what percentage did tetracycline reduce protein synthesis in bacterial cells?', unitLabel: '%', kind: 'number', answer: 90, tolerance: 0,
        hints: ['The rate without tetracycline is 100%.'],
        correct: '100% − 10% = 90% reduction.', retry: 'Subtract the percentage with tetracycline from 100%.',
        model: '90%.', next: 'tl-evaluate'
      },
      'tl-evaluate': {
        teaching: "<ul><li>A statement that an effect is impossible is stronger than a statement that it was not seen in one measurement.</li><li>Compare the evidence for each cell type and consider the limits of a single simulated condition.</li></ul>",
        route: 'challenge', title: 'Evaluate the claim',
        intro: `${tetracyclineTable}<p>A student concludes: “Tetracycline cannot affect protein synthesis in humans.”</p>`,
        prompt: 'Use the data and your knowledge of cells to evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Compare the two cell types. Are human ribosomes all the same type? How strong is the evidence?'],
        criteria: marks(['For: protein synthesis in human cells fell only to 95%, compared with 10% in bacteria.', 'For: bacterial (70S) and human cytoplasmic (80S) ribosomes differ, which may affect how the antibiotic binds.', 'Against: synthesis in human cells was 5% lower than the control in these simulated data, though no repeats are shown.', 'Against: mitochondria contain 70S ribosomes, like bacteria.', 'Against: simulated data / one concentration / no repeats.']) + '<p>Any three, including at least one point for and one against.</p>',
        model: 'Protein synthesis in human cells stayed at 95%, compared with 10% in bacteria, which fits tetracycline affecting bacterial 70S ribosomes more than human 80S ribosomes. The simulated human-cell result is 5% lower than the control, and mitochondria contain 70S ribosomes, so “cannot affect” is not established. These are simulated results from one concentration.', next: null
      }
    },
    mutation: {
      'mu-type': {
        route: 'challenge', title: 'Name the mutation',
        intro: `<p>Sickle cell anaemia is caused by a mutation in the gene for one polypeptide of haemoglobin.</p>${mrnaKey}<p class="sequence">Normal mRNA codon 6: GAG<br>Sickle cell mRNA codon 6: GUG</p>`,
        prompt: 'Which type of gene mutation is this?', kind: 'choice',
        choices: [['sub', 'Substitution'], ['del', 'Deletion'], ['add', 'Addition'], ['frame', 'Frame shift']],
        answer: 'sub', hints: ['Compare the two codons: has a base been added, lost or replaced?'],
        correct: 'One base has been replaced by another (A by U in the mRNA): a substitution.', retry: 'Both codons have three bases. What has happened to the middle base?',
        model: 'Substitution.', next: 'mu-effect'
      },
      'mu-effect': {
        route: 'challenge', title: 'The effect on the polypeptide',
        intro: `${mrnaKey}<p class="sequence">Normal mRNA codon 6: GAG<br>Sickle cell mRNA codon 6: GUG</p>`,
        prompt: 'What is the effect on the polypeptide?', kind: 'choice',
        choices: [['val', 'Glutamate is replaced by valine at one position'], ['all', 'Every amino acid after position 6 changes'], ['stop', 'Translation stops at codon 6'], ['none', 'No effect, because the code is degenerate']],
        answer: 'val', hints: ['Use the key to translate both codons. Does a substitution shift the reading frame?'],
        correct: 'GAG codes for glutamate and GUG for valine; a substitution changes only this codon.', retry: 'Translate both codons with the key. A substitution does not shift the reading frame.',
        model: 'Glutamate is replaced by valine at one position.', next: 'mu-silent'
      },
      'mu-silent': {
        route: 'challenge', title: 'A different substitution',
        intro: `${mrnaKey}<p>In another person, mRNA codon 6 has changed from GAG to GAA.</p>`,
        prompt: 'Why does this mutation have no effect on the polypeptide?', kind: 'choice',
        choices: [['deg', 'The code is degenerate: GAA and GAG both code for glutamate'], ['non', 'The code is non-overlapping, so only one codon is read'], ['uni', 'The code is universal'], ['intron', 'Codon 6 is in an intron']],
        answer: 'deg', hints: ['Look up GAA and GAG in the key.'],
        correct: 'Both codons code for glutamate, so the amino acid sequence is unchanged.', retry: 'Check which amino acid each codon codes for.',
        model: 'The code is degenerate: both codons code for glutamate.', next: 'mu-structure'
      },
      'mu-structure': {
        route: 'challenge', title: 'From one amino acid to function',
        intro: '<p>In sickle cell haemoglobin, one glutamate is replaced by valine. At low oxygen concentrations, the altered haemoglobin molecules can stick together.</p>',
        prompt: 'Explain how a change in one amino acid can change the haemoglobin molecule. (3 marks)', kind: 'written',
        hints: ['Compare the amino acid side groups and how haemoglobin molecules interact.'],
        criteria: marks(['The primary structure / amino acid sequence changes.', 'A hydrophobic valine side group replaces a charged glutamate side group.', 'This altered surface can cause haemoglobin molecules to stick together when oxygen concentration is low.']),
        model: 'Replacing glutamate with valine changes the primary structure and replaces a charged side group with a hydrophobic one. The altered surface can cause haemoglobin molecules to stick together at low oxygen concentrations.', next: 'mu-frame'
      },
      'mu-frame': {
        route: 'challenge', title: 'Deletion or substitution?',
        intro: '<p>Two different mutations occur near the start of the same gene: a substitution of one base, and a deletion of one base.</p>',
        prompt: 'Which is more likely to change many amino acids, and why?', kind: 'choice',
        choices: [['del', 'The deletion, because it causes a frame shift, so every later triplet is grouped differently'], ['sub', 'The substitution, because the new base changes every later triplet'], ['same', 'Both change exactly one amino acid'], ['delstop', 'The deletion, because a deletion always creates a stop codon']],
        answer: 'del', hints: ['After a deletion, how are the following bases grouped into triplets?'],
        correct: 'Deleting a base shifts the reading frame, so later triplets can change; a substitution changes at most one triplet.', retry: 'A substitution affects one triplet. What does losing a base do to the grouping of all later bases?',
        model: 'The deletion: it causes a frame shift, so later triplets are grouped differently.', next: 'mu-mutagen'
      },
      'mu-mutagen': {
        route: 'challenge', title: 'Testing a chemical',
        intro: `<p>Researchers spread equal numbers of bacteria on plates with and without chemical X, then counted colonies with a particular mutation.</p>${mutagenTable}`,
        prompt: 'How many times more mutant colonies grew with chemical X?', kind: 'number', answer: 9, tolerance: 0,
        hints: ['⟦180|20⟧.'],
        correct: '⟦180|20⟧ = 9 times more.', retry: 'Divide the number with chemical X by the number without it.',
        model: '9 times (⟦180|20⟧).', next: 'mu-evaluate'
      },
      'mu-evaluate': {
        route: 'challenge', title: 'Evaluate the claim',
        intro: `${mutagenTable}<p>A student concludes: “Chemical X is a mutagen in humans.”</p>`,
        prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What do the data show, and in which organism? How strong is the evidence?'],
        criteria: marks(['For: nine times as many mutant colonies with chemical X, consistent with an effect on mutation.', 'Against: tested on bacteria, not human cells; it may not enter or affect human cells in the same way.', 'Against: one plate each / no repeats / one concentration / simulated data.', 'Against: mutations can arise without a mutagen (20 colonies on the control plate).']) + '<p>Any three, including at least one point for and one against.</p>',
        model: 'There were nine times as many mutant colonies with chemical X, consistent with an effect on mutation. But it was tested on bacteria, not human cells, so the effect in humans is not shown. There is one simulated plate for each condition at one concentration, with no repeats.', next: null
      }
    }
  };

  window.OcrGeneExpressionLessonChallenges = {sets, teaching};
})();
