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
  const pilot = window.NarajosLearningPilot.create({practicalId:'gene-expression-learn',pageHeadingId:'gene-learn-heading',topicHref:'/alevel/#topic-a4',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.gene-expression.v1.',tasks,previousTask:{'learn-synonymous':'learn-complement','learn-transfer':'learn-synonymous'},routeInfo:{learn:{title:'Learn',description:'Follow strand direction from DNA to an amino-acid sequence.',first:'learn-complement'}},teaching});
  window.ALevelGeneExpressionLearn = {tasks, teaching, mount(host,options={}) { return pilot.mount(host,{route:'learn',...options}); }};
})();
