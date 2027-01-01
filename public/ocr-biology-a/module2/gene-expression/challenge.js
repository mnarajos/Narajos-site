/* Original Topic 4 strand-to-protein evidence practice; all contexts are illustrative. */
(function () {
  'use strict';
  const key = `<details class="codon-key"><summary>Supplied mRNA codon key</summary><p>Read each codon 5′ → 3′. A stop codon ends translation and does not add an amino acid.</p><dl class="codon-list"><div><dt>AUG</dt><dd>methionine (Met)</dd></div><div><dt>GCU, GCC</dt><dd>alanine (Ala)</dd></div><div><dt>UUU</dt><dd>phenylalanine (Phe)</dd></div><div><dt>UUA, UUG</dt><dd>leucine (Leu)</dd></div><div><dt>GAA, GAG</dt><dd>glutamate (Glu)</dd></div><div><dt>GGU</dt><dd>glycine (Gly)</dd></div><div><dt>AAG</dt><dd>lysine (Lys)</dd></div><div><dt>GUU</dt><dd>valine (Val)</dd></div><div><dt>UAA</dt><dd>stop</dd></div></dl></details>`;
  const original = `<p>In a simplified model, this intron-free DNA segment begins at the start of a coding sequence. Assume the segment is transcribed and translated in the reading frame shown.</p><p class="sequence">Template DNA: 3′–TAC CGA AAA CTT CCA ATT–5′</p><p class="sequence">Coding DNA: 5′–ATG GCT TTT GAA GGT TAA–3′</p>${key}`;
  const teaching = `<p>RNA is made complementary to the template strand, with U in place of T. When both are written 5′ → 3′, coding DNA and mRNA have the same base order except T becomes U.</p><p>Read mRNA in consecutive triplets. Different codons can specify the same amino acid. A substitution can change a codon without changing the amino acid; a one-base deletion shifts the reading frame. A changed sequence alone does not establish a change in protein function.</p><p><a href="/alevel/#catchup-a4-code">Genetic code</a> · <a href="/alevel/#catchup-a4-transcription">Transcription</a> · <a href="/alevel/#catchup-a4-translation">Translation</a> · <a href="/alevel/#catchup-a4-mutation">Mutations</a></p>`;
  const tasks = {
    'challenge-read': {
      route:'challenge', title:'Read the strands', intro:original,
      prompt:'Which mRNA and amino-acid sequence follows from the segment?',kind:'choice',
      choices:[['correct','5′–AUG GCU UUU GAA GGU UAA–3′; Met–Ala–Phe–Glu–Gly'],['template','5′–UAC CGA AAA CUU CCA AUU–3′; use the template base order unchanged'],['reverse','5′–UAA UGG AAG UUU UCG CAU–3′; reverse the template without base pairing']],answer:'correct',
      hints:['Compare the template bases with complementary RNA bases, then read the RNA 5′ → 3′.'],
      correct:'The mRNA is complementary and antiparallel to the template. AUG GCU UUU GAA GGU specifies Met–Ala–Phe–Glu–Gly; UAA is a stop codon.',
      retry:'The RNA bases must be complementary to the template, not identical to it. Check strand directions and use U rather than T.',
      model:'5′–AUG GCU UUU GAA GGU UAA–3′ gives Met–Ala–Phe–Glu–Gly followed by stop.',next:'challenge-substitute'
    },
    'challenge-substitute': {
      route:'challenge',title:'Compare substitutions',intro:original,
      prompt:'Consider two separate substitutions in the coding strand: GCT → GCC and TTT → TTA. For each, give the original and changed mRNA codons and explain the effect on the amino-acid sequence. What can you conclude about protein function?',kind:'written',
      hints:['Write the changed mRNA codons first; compare the amino acids using the supplied key.'],
      criteria:'Compare GCU with GCC and UUU with UUA; identify Ala → Ala and Phe → Leu; recognise that unchanged amino-acid sequence does not mean no DNA change, and a changed amino acid does not by itself establish a change in function.',
      model:'GCT → GCC produces GCU → GCC; both codons specify alanine, so this amino acid stays the same. TTT → TTA produces UUU → UUA, changing phenylalanine to leucine. The first is a DNA change even though this amino acid is unchanged. The second may alter folding or function, but the sequence alone does not establish that it does.',next:'challenge-delete'
    },
    'challenge-delete': {
      route:'challenge',title:'A deleted base',intro:original,
      prompt:'In a separate variant, delete the first T from the coding strand’s TTT triplet. Starting from the same AUG, write the resulting mRNA in codons and the amino acids specified by complete codons in the supplied fragment. Explain what the result does and does not establish.',kind:'written',
      hints:['Remove one base before regrouping every following base into triplets.'],
      criteria:'Obtain AUG GCU UUG AAG GUU followed by the incomplete bases AA; translate the five complete codons as Met–Ala–Leu–Lys–Val; explain the changed reading frame and do not claim a stop or final protein length from an incomplete fragment.',
      model:'After the deletion, coding DNA is 5′–ATG GCT TTG AAG GTT AA–3′. The mRNA is 5′–AUG GCU UUG AAG GUU AA–3′: the complete codons shown specify Met–Ala–Leu–Lys–Val. The last AA is incomplete. Grouping shifts after the deletion, but not every later amino acid must change, and this fragment does not show where translation stops.',next:'challenge-evidence'
    },
    'challenge-evidence': {
      route:'challenge',title:'What does the evidence show?',intro:`<p>In a simulated investigation, a protein from the original sequence gives an activity reading of 100 units. A protein containing the Phe → Leu substitution gives 98 units. Each is measured once under the same stated conditions.</p>${key}`,
      prompt:'Evaluate the claim that the substitution has no effect on protein function. Suggest a useful next investigation and explain one limitation of the current measurements.',kind:'written',
      hints:['Compare one measured activity under one condition with all possible effects on function.'],
      criteria:'Report the close readings under the tested condition without claiming equivalence is proved; identify that there are no repeats or uncertainty estimates; propose independent repeats and justified additional conditions or a relevant assay.',
      model:'The readings are similar in this single comparison, but they do not prove the proteins have identical function. There are no repeats or uncertainty estimates, and other conditions or functions were not tested. Repeat independently with appropriate controls, then compare activity under another relevant condition or measure a different function.',next:null
    }
  };
  const pilot = window.NarajosLearningPilot.create({practicalId:'gene-expression-challenge',pageHeadingId:'gene-challenge-heading',topicHref:'/ocr-biology-a/',showTopicLink:false,singleReteach:true,allowPaperResponses:true,storagePrefix:'narajos.ocr-a.biology.gene-expression.v1.',tasks,previousTask:{'challenge-substitute':'challenge-read','challenge-delete':'challenge-substitute','challenge-evidence':'challenge-delete'},routeInfo:{challenge:{title:'Challenge',description:'Use strand direction, the genetic code and evidence to reason about mutations.',first:'challenge-read'}},teaching});
  window.OcrGeneExpressionChallenge = {tasks, teaching, mount(host,options={}) { return pilot.mount(host,{route:'challenge',...options}); }};
})();
