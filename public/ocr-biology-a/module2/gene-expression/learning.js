/* Topic 4 teaching: a short, original strand-to-protein worked sequence. */
(function () {
  'use strict';
  const key = `<details class="codon-key"><summary>Supplied mRNA codon key</summary><p>Read mRNA codons 5′ → 3′. A stop codon ends translation and does not add an amino acid.</p><dl class="codon-list"><div><dt>AUG</dt><dd>methionine (Met)</dd></div><div><dt>GCU, GCC</dt><dd>alanine (Ala)</dd></div><div><dt>UUU</dt><dd>phenylalanine (Phe)</dd></div><div><dt>UUA</dt><dd>leucine (Leu)</dd></div><div><dt>GAA</dt><dd>glutamate (Glu)</dd></div><div><dt>GGU</dt><dd>glycine (Gly)</dd></div><div><dt>UAA</dt><dd>stop</dd></div></dl></details>`;
  const context = `<p>In this simplified example, an intron-free segment begins at the start of a coding sequence. Assume the mature mRNA is translated from its first codon, in consecutive triplets.</p>`;
  const worked = `<p>RNA polymerase uses the template DNA strand to make a complementary RNA transcript. The strands run in opposite directions. In eukaryotes the initial RNA is processed; this example has no introns in the segment shown.</p><p>The template runs 3′ → 5′ from left to right. Coding DNA and mRNA run 5′ → 3′. Read the two tables in order.</p><table class="strand-table"><caption>Triplets 1–3</caption><thead><tr><th scope="col">Strand</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th></tr></thead><tbody><tr><th scope="row">Template DNA</th><td>3′–TAC</td><td>CGA</td><td>AAA</td></tr><tr><th scope="row">Coding DNA</th><td>5′–ATG</td><td>GCT</td><td>TTT</td></tr><tr><th scope="row">mRNA</th><td>5′–AUG</td><td>GCU</td><td>UUU</td></tr></tbody></table><table class="strand-table"><caption>Triplets 4–6</caption><thead><tr><th scope="col">Strand</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr></thead><tbody><tr><th scope="row">Template DNA</th><td>CTT</td><td>CCA</td><td>ATT–5′</td></tr><tr><th scope="row">Coding DNA</th><td>GAA</td><td>GGT</td><td>TAA–3′</td></tr><tr><th scope="row">mRNA</th><td>GAA</td><td>GGU</td><td>UAA–3′</td></tr></tbody></table><p>Compare the mRNA with the template: A pairs with U and C pairs with G. The coding strand has the same base order as the mRNA when both are read 5′ → 3′, except DNA has T where RNA has U.</p><p>Read the mRNA from AUG. Using the key: <strong>Met–Ala–Phe–Glu–Gly</strong>, then UAA signals stop. The stop codon does not add an amino acid.</p>`;
  const teaching = `${worked}${key}<p>A substitution can change a codon without changing its amino acid because the genetic code is degenerate. A changed amino acid may affect the protein, but the sequence alone does not prove a change in function.</p>`;
  const tasks = {
    'learn-complement': {
      route:'learn',title:'From DNA to mRNA',intro:`${context}${worked}${key}`,
      prompt:'Which statement explains why the coding strand and mRNA look similar when both are written 5′ → 3′?',kind:'choice',
      choices:[['correct','Both are complementary to the template; RNA uses U where coding DNA uses T'],['template','The mRNA is a direct copy of the template in the same direction'],['protein','Each DNA base specifies one amino acid']],answer:'correct',
      hints:['Compare each base in the template with the base opposite it in each of the other two rows.'],
      correct:'The mRNA and coding strand are each complementary to the template. Their base order is the same in the 5′ → 3′ direction, except that RNA uses U in place of DNA’s T.',
      retry:'The template and mRNA are complementary and run in opposite directions. Three RNA bases form a codon, not one.',
      model:'Coding DNA and mRNA are complementary to the template. When written 5′ → 3′, they have the same base order except for T in DNA and U in RNA.',next:'learn-synonymous'
    },
    'learn-synonymous': {
      route:'learn',title:'A change without an amino-acid change',intro:`${context}<p>In the original example the coding DNA triplet is <strong>5′–GCT–3′</strong>, paired with template DNA <strong>3′–CGA–5′</strong>. A substitution changes the coding triplet to <strong>5′–GCC–3′</strong>.</p>${key}`,
      prompt:'Which mRNA codon does the changed coding triplet produce, and what happens to the amino acid?',kind:'choice',
      choices:[['correct','GCC; the amino acid stays alanine'],['same','GCU; the codon does not change'],['wrong','CGG; the amino acid stays alanine']],answer:'correct',
      hints:['Write each coding triplet as RNA in the 5′ → 3′ direction, then compare the codons using the supplied key.'],
      correct:'The original coding GCT gives mRNA GCU; changed coding GCC gives mRNA GCC. Both codons specify alanine. The DNA changed even though the amino acid did not.',
      retry:'Use the coding strand in the same 5′ → 3′ direction to obtain the RNA codon, then use the supplied key.',
      model:'GCT → GCC in coding DNA gives GCU → GCC in mRNA. Both code for alanine: the genetic code is degenerate.',next:'learn-transfer'
    },
    'learn-transfer': {
      route:'learn',title:'Your turn: use the template',intro:`${context}<p>A different template DNA segment is:</p><p class="sequence">3′–TAC CGA AAT CTT CCA ATT–5′</p>${key}`,
      prompt:'Write the mRNA sequence 5′ → 3′ and the amino-acid sequence. Compare its third amino acid with the worked example. Does the change alone establish a change in protein function?',kind:'written',
      hints:['Pair each template base with its RNA complement and group the resulting RNA into triplets, starting at the first base.'],
      criteria:'Produce 5′–AUG GCU UUA GAA GGU UAA–3′ and Met–Ala–Leu–Glu–Gly; compare leucine with phenylalanine in the worked example; distinguish a possible functional effect from proof.',
      model:'The mRNA is 5′–AUG GCU UUA GAA GGU UAA–3′, giving Met–Ala–Leu–Glu–Gly, then stop. The third amino acid is Leu rather than Phe. This may alter interactions or folding, but the sequence alone does not establish that function changes.',next:null
    }
  };
  /* Lesson-scoped Learn steps (17 December 2026). The genetic code steps use DNA triplets only. */
  const lmarks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const dnaKey = `<details class="codon-key"><summary>Supplied DNA triplet key (coding strand)</summary><dl class="codon-list"><div><dt>ATG</dt><dd>methionine (Met)</dd></div><div><dt>GCT, GCC, GCA, GCG</dt><dd>alanine (Ala)</dd></div><div><dt>TTT, TTC</dt><dd>phenylalanine (Phe)</dd></div><div><dt>GAA, GAG</dt><dd>glutamate (Glu)</dd></div><div><dt>TGG</dt><dd>tryptophan (Trp)</dd></div></dl></details>`;
  Object.assign(tasks, {
    'learn-code-triplet': {
      route:'learn',title:'Reading triplets',intro:`<p>A sequence of three DNA bases, a <strong>triplet</strong>, codes for one amino acid. Triplets are read one after another from a fixed starting point.</p><p><strong>Worked example:</strong> the coding DNA ATG GCT TTT codes for Met–Ala–Phe: three triplets, three amino acids.</p>${dnaKey}`,
      prompt:'How many amino acids are coded for by a coding DNA sequence of 36 bases, read as consecutive triplets with no stop triplet?',kind:'choice',
      choices:[['12','12'],['36','36'],['108','108'],['18','18']],answer:'12',
      hints:['Each amino acid needs three bases.'],
      correct:'⟦36|3⟧ = 12 triplets, so 12 amino acids.',
      retry:'One amino acid is coded by a triplet of three bases.',
      model:'12 amino acids.'
    },
    'learn-code-degenerate': {
      route:'learn',title:'Degenerate and non-overlapping',intro:`<p>The code is <strong>degenerate</strong>: most amino acids are coded for by more than one triplet. It is <strong>non-overlapping</strong>: each base is part of only one triplet. It is <strong>universal</strong>: the same triplets code for the same amino acids in almost all organisms.</p><p><strong>Worked example:</strong> in the key, GCT, GCC, GCA and GCG all code for alanine. Changing the third base of GCT to C does not change the amino acid.</p>${dnaKey}`,
      prompt:'Human insulin can be made by bacteria given the human insulin gene. Which property of the code makes this possible?',kind:'choice',
      choices:[['universal','It is universal: bacteria read the same triplets as the same amino acids'],['degenerate','It is degenerate: bacteria have extra triplets'],['overlap','It is overlapping: bacteria read each base twice'],['introns','It has introns, which bacteria remove']],answer:'universal',
      hints:['Do bacteria and humans use the same triplet for each amino acid?'],
      correct:'Because the code is universal, a bacterium translates the human triplets into the same amino acid sequence.',
      retry:'Degenerate means several triplets per amino acid; that does not explain why another species makes the same protein.',
      model:'The code is universal.'
    },
    'learn-code-exons': {
      route:'learn',title:'Your turn: exons and introns',intro:'<p>In eukaryotes, a gene can contain <strong>exons</strong> separated by <strong>introns</strong>. Introns are removed from pre-mRNA. Protein-coding sequences are in exons, but some exon bases are untranslated. Much nuclear DNA between genes is non-coding, including multiple repeats of base sequences.</p><p>A eukaryotic gene is 4,500 base pairs long. Its exons total 900 base pairs. For this simplified example, assume all these bases are in the coding region, including one stop triplet.</p>',
      prompt:'How many amino acids does this gene code for? Explain why it is not 1,500. (3 marks)',kind:'written',
      hints:['Use the stated coding-region length; the stop triplet does not add an amino acid.'],
      criteria:lmarks(['Introns are removed; only the stated coding region is translated.','⟦900|3⟧ = 300 triplets.','The stop triplet codes for no amino acid, so 299 amino acids.']),
      model:'The stated coding region contains ⟦900|3⟧ = 300 triplets. One is a stop triplet, so the polypeptide has 299 amino acids. ⟦4,500|3⟧ = 1,500 would wrongly include the introns.'
    },
    'learn-tr-splice': {
      route:'learn',title:'Splicing pre-mRNA',intro:'<p>In eukaryotes, a gene containing introns can be transcribed to produce <strong>pre-mRNA</strong>. The pre-mRNA is <strong>spliced</strong>: introns are removed and exons joined. Bacteria generally produce mRNA directly without this splicing.</p><p><strong>Worked example:</strong> a gene has exon 1 (90 bases), an intron (300 bases) and exon 2 (60 bases). The transcribed region is 450 bases; after splicing, 150 exon bases remain. Ignore any other processing changes.</p>',
      prompt:'A gene has three exons of 120, 90 and 150 bases and two introns of 400 bases each. How long is the RNA after splicing, ignoring any other processing changes?',kind:'choice',
      choices:[['360','360 bases'],['1160','1,160 bases'],['800','800 bases'],['120','120 bases']],answer:'360',
      hints:['Add only the exons.'],
      correct:'120 + 90 + 150 = 360 bases; the 800 bases of introns are removed.',
      retry:'Splicing removes the introns and joins the exons.',
      model:'360 bases.'
    },
    'learn-tr-apply': {
      route:'learn',title:'Your turn: transcribe',intro:'<p>A template DNA strand has the sequence <span class="sequence">3′–TAC GGT CTT AAC–5′</span>.</p>',
      prompt:'Write the mRNA transcribed from this template, 5′ → 3′, and name the enzyme that joins the RNA nucleotides. (2 marks)',kind:'written',
      hints:['Pair each template base: A–U, T–A, C–G, G–C.'],
      criteria:lmarks(['5′–AUG CCA GAA UUG–3′.','RNA polymerase (joins nucleotides by phosphodiester bonds).']),
      model:'The mRNA is 5′–AUG CCA GAA UUG–3′. RNA polymerase joins the RNA nucleotides by forming phosphodiester bonds.'
    },
    'learn-tl-trna': {
      route:'learn',title:'Codon and anticodon',intro:`<p>At a ribosome, a tRNA with an <strong>anticodon</strong> complementary to the mRNA <strong>codon</strong> brings its specific amino acid.</p><p><strong>Worked example:</strong> the codon AUG pairs with the anticodon UAC; this tRNA carries methionine.</p>${key}`,
      prompt:'Which anticodon pairs with the codon GAA, and which amino acid does its tRNA carry?',kind:'choice',
      choices:[['cuu','CUU; glutamate'],['gaa','GAA; glutamate'],['ctt','CTT; glutamate'],['cuu2','CUU; leucine']],answer:'cuu',
      hints:['tRNA is RNA, so it has U, not T. Use the key for the codon, not the anticodon.'],
      correct:'GAA pairs with CUU. The amino acid is set by the codon: GAA codes for glutamate.',
      retry:'Anticodons are complementary to codons and contain U rather than T.',
      model:'CUU; glutamate.'
    },
    'learn-tl-peptide': {
      route:'learn',title:'Building the polypeptide',intro:'<p>A second tRNA binds to the next codon. A <strong>peptide bond</strong> forms between the two amino acids. The ribosome moves along the mRNA and the first tRNA leaves. <strong>ATP</strong> provides energy, for example to attach amino acids to tRNA. Translation continues until a <strong>stop codon</strong>.</p>',
      prompt:'Which bond joins the amino acids in the polypeptide?',kind:'choice',
      choices:[['peptide','Peptide bonds'],['hydrogen','Hydrogen bonds between codon and anticodon'],['phospho','Phosphodiester bonds'],['glyco','Glycosidic bonds']],answer:'peptide',
      hints:['Codons and anticodons are held by hydrogen bonds; amino acids are joined differently.'],
      correct:'A condensation reaction forms a peptide bond between adjacent amino acids.',
      retry:'Phosphodiester bonds join nucleotides.',
      model:'Peptide bonds.'
    },
    'learn-tl-apply': {
      route:'learn',title:'Your turn: translate',intro:`<p>An mRNA has the sequence <span class="sequence">5′–AUG UUU GCC GGU UAA–3′</span>.</p>${key}`,
      prompt:'Write the amino acid sequence, and give the number of tRNA molecules that bring an amino acid. (2 marks)',kind:'written',
      hints:['UAA is a stop codon.'],
      criteria:lmarks(['Met–Phe–Ala–Gly.','Four tRNAs: the stop codon has no tRNA / no amino acid.']),
      model:'Met–Phe–Ala–Gly. Four tRNA molecules bring amino acids; UAA is a stop codon, which adds no amino acid.'
    },
    'learn-mu-frameshift': {
      route:'learn',title:'Adding a base',intro:'<p>Adding or deleting one base shifts the reading frame: every later triplet is regrouped.</p><p><strong>Worked example:</strong> inserting A after the first triplet of ATG CCC GAA gives ATG ACC CGA A… . Every triplet after the insertion has changed.</p>',
      prompt:'Why does deleting one base usually change the protein more than substituting one base?',kind:'choice',
      choices:[['frame','A deletion shifts the reading frame, so later triplets can change; a substitution changes one triplet'],['more','A deletion always produces a stop triplet immediately'],['none','A substitution never changes the amino acid'],['enzyme','A deletion changes the tRNA molecules']],answer:'frame',
      hints:['How many triplets does each mutation change?'],
      correct:'A deletion shifts the reading frame, so later triplets can change; a substitution changes one triplet, which may still code for the same amino acid.',
      retry:'Substitutions can sometimes change an amino acid, but only one triplet is affected.',
      model:'A deletion is a frameshift; a substitution affects one triplet.'
    }
  });
  const pilot = window.NarajosLearningPilot.create({practicalId:'gene-expression-learn',pageHeadingId:'gene-learn-heading',topicHref:'/ocr-biology-a/',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.ocr-a.biology.gene-expression.v1.',tasks,previousTask:{'learn-synonymous':'learn-complement','learn-transfer':'learn-synonymous'},routeInfo:{learn:{title:'Learn',description:'Follow strand direction from DNA to an amino-acid sequence.',first:'learn-complement'}},teaching});
  window.OcrGeneExpressionLearn = {tasks, teaching, mount(host,options={}) { return pilot.mount(host,{route:'learn',...options}); }};
})();
