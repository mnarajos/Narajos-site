/* Topic 7 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const deerFig = C.graph('ec-deer-fig', 'Graph of the number of deer in a population over 20 years. The population starts at 50, grows slowly at first, then quickly between about years 3 and 10, and then levels off at about 800 from year 14 onwards.', {
    x: {label: 'Time / years', min: 0, max: 20, step: 5}, y: {label: 'Number of deer', min: 0, max: 1000, step: 200},
    series: [{points: [[0, 50.0], [1, 75.7], [2, 112.7], [3, 163.6], [4, 229.9], [5, 310.0], [6, 398.4], [7, 487.0], [8, 567.4], [9, 634.2], [10, 685.7], [11, 723.2], [12, 749.2], [13, 766.9], [14, 778.6], [15, 786.2], [16, 791.1], [17, 794.3], [18, 796.4], [19, 797.7], [20, 798.5]], colour: '#8c6d46', marks: false}]
  }, 'Simulated data.');
  const crit = table('Critical values of chi-squared', 'Critical values at p = 0.05', ['Degrees of freedom', 'Critical value'], [['1', '3.84'], ['2', '5.99'], ['3', '7.82']]);

  /* Codominance and multiple alleles */
  C.add('a7', 'codom', {
    teaching: '<p>Codominant alleles are both expressed in a heterozygote; they are written as a gene letter with superscripts, such as Cᴿ and Cᵂ. Some genes have multiple alleles: more than two exist in the population, but each individual has only two. In the ABO model, Iᴬ and Iᴮ are codominant and both are dominant to Iᴼ.</p>',
    tasks: [
      {id: 'cd-ab', title: 'Blood group AB', intro: '<p>A person’s red blood cells carry both A and B antigens.</p>', prompt: 'What is their genotype?', kind: 'choice',
        choices: [['ab', 'IᴬIᴮ'], ['ao', 'IᴬIᴼ'], ['bo', 'IᴮIᴼ'], ['oo', 'IᴼIᴼ']], answer: 'ab',
        hints: ['Both alleles are expressed.'], correct: 'Iᴬ and Iᴮ are codominant, so IᴬIᴮ gives both antigens: group AB.', retry: 'Iᴼ produces no antigen.', model: 'IᴬIᴮ.'},
      {id: 'cd-cattle', title: 'Roan cattle', intro: '<p>In shorthorn cattle, Cᴿ gives red hair and Cᵂ gives white hair. Cᴿ Cᵂ cattle have both red and white hairs (roan).</p>', prompt: 'Two roan cattle are crossed. What proportion of calves are expected to be roan?', kind: 'number', answer: 0.5, tolerance: 0.001, unitLabel: 'proportion',
        hints: ['Cᴿ Cᵂ × Cᴿ Cᵂ.'], correct: 'Cᴿ Cᴿ, Cᴿ Cᵂ, Cᵂ Cᴿ, Cᵂ Cᵂ: 2 of 4 are roan, so 0.5.', retry: 'Draw the Punnett square.', model: '0.5.'},
      {id: 'cd-ratio', title: 'Phenotype ratio', intro: '<p>Two roan cattle (Cᴿ Cᵂ) are crossed.</p>', prompt: 'What is the expected ratio of red : roan : white?', kind: 'choice',
        choices: [['121', '1 : 2 : 1'], ['31', '3 : 1 : 0'], ['211', '2 : 1 : 1'], ['111', '1 : 1 : 1']], answer: '121',
        hints: ['Each genotype has its own phenotype.'], correct: 'With codominance each genotype gives a different phenotype: 1 Cᴿ Cᴿ : 2 Cᴿ Cᵂ : 1 Cᵂ Cᵂ.', retry: 'A 3 : 1 ratio needs a dominant allele.', model: '1 : 2 : 1.'},
      {id: 'cd-parents', title: 'Can the child be group O?', intro: '<p>A mother is group A (IᴬIᴼ) and a father is group B (IᴮIᴼ).</p>', prompt: 'What is the probability that their child is group O?', kind: 'number', answer: 0.25, tolerance: 0.001, unitLabel: 'probability',
        hints: ['Each parent passes Iᴼ with probability ½.'], correct: '½ × ½ = ¼ = 0.25 (IᴼIᴼ).', retry: 'The child needs Iᴼ from both parents.', model: '0.25.'},
      {id: 'cd-explain', title: 'Explain the cross', intro: '<p>A group A mother and a group B father have children of all four blood groups: A, B, AB and O.</p>', prompt: 'Explain how this is possible, giving the parents’ genotypes. (3 marks)', kind: 'written',
        hints: ['Which genotype must each parent have for a group O child?'],
        criteria: marks(['A group O child is IᴼIᴼ, so both parents carry Iᴼ: mother IᴬIᴼ, father IᴮIᴼ.', 'Offspring genotypes: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), IᴼIᴼ (O).', 'Iᴬ and Iᴮ are codominant and both dominant to Iᴼ, so all four phenotypes are possible.']),
        model: 'A group O child must be IᴼIᴼ, so the mother is IᴬIᴼ and the father IᴮIᴼ. Their children can be IᴬIᴮ (AB, because Iᴬ and Iᴮ are codominant), IᴬIᴼ (A), IᴮIᴼ (B) or IᴼIᴼ (O).'},
      {id: 'cd-multiple', title: 'Multiple alleles', intro: '<p>The ABO gene has three alleles: Iᴬ, Iᴮ and Iᴼ.</p>', prompt: 'How many different genotypes are possible?', kind: 'number', answer: 6, tolerance: 0, unitLabel: 'genotypes',
        hints: ['List all pairs: IᴬIᴬ, IᴬIᴮ, …'], correct: 'IᴬIᴬ, IᴬIᴮ, IᴬIᴼ, IᴮIᴮ, IᴮIᴼ, IᴼIᴼ: 6 genotypes.', retry: 'Each person has two alleles; list every combination.', model: '6.'},
      {id: 'cd-evaluate', title: 'Evaluate the claim', intro: '<p>A man is group AB. A woman is group O. They have a child who is group O.</p>', prompt: 'A student says: “This proves the man is not the child’s biological father.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What alleles can a group AB man pass on?'],
        criteria: marks(['An AB man (IᴬIᴮ) can only pass on Iᴬ or Iᴮ.', 'A group O child (IᴼIᴼ) needs Iᴼ from each parent, so under this model the man cannot be the father.', 'Caution: rare exceptions (e.g. mutation, rare blood group variants, lab error) mean further tests (DNA) are needed before “proves”.'], 'Any three.'),
        model: 'An IᴬIᴮ man can only pass on Iᴬ or Iᴮ, but a group O child must inherit Iᴼ from both parents. So under the simple ABO model he cannot be the father. Rare variants or testing errors mean a DNA test would be needed to be certain.'}
    ]
  });

  /* Sex linkage */
  C.add('a7', 'sexlink', {
    teaching: '<p>Females are XX and males are XY. A sex-linked gene is on a sex chromosome, usually the X; the Y does not carry most of these genes. A male has one X, so a recessive allele on it is expressed; such conditions are more common in males. Write alleles as superscripts on X (Xᴴ, Xʰ). For XᴴXʰ × XᴴY, P(affected son) = ¼, but P(affected | son) = ½. A father passes his X to all daughters and his Y to all sons.</p>',
    tasks: [
      {id: 'sl-daughters', title: 'Daughters', intro: '<p>A man has haemophilia (XʰY). His partner is XᴴXᴴ.</p>', prompt: 'What are their daughters?', kind: 'choice',
        choices: [['carrier', 'All carriers (XᴴXʰ)'], ['affected', 'All affected (XʰXʰ)'], ['half', 'Half carriers, half unaffected non-carriers'], ['none', 'None carry the allele']], answer: 'carrier',
        hints: ['A father passes his X to all daughters.'], correct: 'Every daughter gets Xʰ from her father and Xᴴ from her mother: all are carriers.', retry: 'Daughters always get their father’s X.', model: 'All carriers.'},
      {id: 'sl-son', title: 'Father to son', intro: '<p>A man has haemophilia (XʰY). His partner is XᴴXᴴ.</p>', prompt: 'What is the probability that their son has haemophilia?', kind: 'number', answer: 0, tolerance: 0, unitLabel: 'probability',
        hints: ['A father passes his Y to his sons.'], correct: 'Sons get their X from their mother, who has only Xᴴ, so the probability is 0.', retry: 'Which chromosome does a father give a son?', model: '0.'},
      {id: 'sl-cond', title: 'Given a son', intro: '<p>A carrier mother (XᴴXʰ) and an unaffected father (XᴴY) have a son.</p>', prompt: 'What is the probability that he has haemophilia?', kind: 'number', answer: 0.5, tolerance: 0.001, unitLabel: 'probability',
        hints: ['Only count sons: XᴴY and XʰY.'], correct: 'Sons are XᴴY or XʰY equally: given a son, the probability is ½.', retry: 'We already know the child is a son.', model: '0.5.'},
      {id: 'sl-any', title: 'Any child', intro: '<p>The same couple (XᴴXʰ × XᴴY) is expecting a baby; the sex is not known.</p>', prompt: 'What is the probability that the baby is a son with haemophilia?', kind: 'number', answer: 0.25, tolerance: 0.001, unitLabel: 'probability',
        hints: ['Four equally likely outcomes.'], correct: 'XᴴXᴴ, XᴴXʰ, XᴴY, XʰY: 1 in 4 is an affected son, 0.25.', retry: 'Count affected sons out of all four children.', model: '0.25.'},
      {id: 'sl-why', title: 'Why more males?', intro: '<p>Red–green colour blindness is caused by a recessive allele on the X chromosome. About 8% of men but only about 0.5% of women are affected.</p>', prompt: 'Explain why. (2 marks)', kind: 'written',
        hints: ['How many X chromosomes does each sex have?'],
        criteria: marks(['Males have only one X chromosome (and the Y does not carry the gene), so one recessive allele is expressed.', 'Females need two recessive alleles to be affected; with one they are carriers.']),
        model: 'Males have only one X, and the Y does not carry this gene, so a single recessive allele causes colour blindness. Females need the recessive allele on both X chromosomes; with one they are unaffected carriers, so far fewer are affected.'},
      {id: 'sl-genotype', title: 'An affected daughter', intro: '<p>A woman has red–green colour blindness (XᵇXᵇ).</p>', prompt: 'What must her father’s phenotype be?', kind: 'choice',
        choices: [['affected', 'Colour blind (XᵇY)'], ['normal', 'Normal vision (XᴮY)'], ['either', 'Either'], ['carrier', 'A carrier']], answer: 'affected',
        hints: ['She got one X from her father.'], correct: 'She received an Xᵇ from her father, who has only one X, so he must be colour blind.', retry: 'Males cannot be carriers.', model: 'Colour blind.'},
      {id: 'sl-evaluate', title: 'Evaluate the claim', intro: '<p>A family tree shows five generations. Every affected person is male, and no affected father has an affected son.</p>', prompt: 'A student concludes: “This proves the condition is caused by a recessive allele on the X chromosome.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Which features fit, and is one family enough to prove it?'],
        criteria: marks(['For: mostly affected males fits an X-linked recessive allele (one X in males).', 'For: no father-to-son transmission fits X-linkage, as fathers give sons their Y.', 'Against: one family is a small sample; the pattern could arise by chance or from another mode of inheritance, so it supports but does not prove the claim.'], 'Any three.'),
        model: 'Only males being affected, and no father-to-son transmission, both fit an X-linked recessive allele. But this is one family, and the pattern could occur by chance with another type of inheritance, so the evidence supports the conclusion without proving it.'}
    ]
  });

  /* Autosomal linkage */
  const testcross = table('Test cross results', 'Offspring from AaBb × aabb (simulated)', ['Phenotype', 'Number'], [['A and B', '440'], ['a and b', '430'], ['A and b', '65'], ['a and B', '65']]);
  C.add('a7', 'linkage', {
    teaching: '<p>Genes on the same autosome are linked: their alleles tend to be inherited together, so they do not segregate independently. In a test cross, closely linked loci give more non-recombinant than recombinant offspring. Crossing over between the loci produces a few recombinant gametes with new combinations; these are fewer because crossing over between two nearby loci is rare.</p>',
    tasks: [
      {id: 'lk-expected', title: 'If not linked', intro: '<p>A plant heterozygous for two genes (AaBb) is test-crossed with aabb.</p>', prompt: 'If the genes are on different chromosomes, what ratio of offspring phenotypes is expected?', kind: 'choice',
        choices: [['1111', '1 : 1 : 1 : 1'], ['9331', '9 : 3 : 3 : 1'], ['31', '3 : 1'], ['11', '1 : 1 only']], answer: '1111',
        hints: ['AaBb makes four types of gamete equally.'], correct: 'Independent assortment gives AB, Ab, aB and ab gametes equally, so 1 : 1 : 1 : 1.', retry: '9 : 3 : 3 : 1 is for AaBb × AaBb.', model: '1 : 1 : 1 : 1.'},
      {id: 'lk-which', title: 'Recombinants', intro: testcross, prompt: 'Which offspring are recombinants?', kind: 'choice',
        choices: [['rec', 'A and b, and a and B'], ['par', 'A and B, and a and b'], ['all', 'All of them'], ['none', 'None of them']], answer: 'rec',
        hints: ['Recombinants are the less common, new combinations.'], correct: 'The small classes (A and b; a and B) are new combinations produced by crossing over.', retry: 'Non-recombinants are the large classes.', model: 'A and b; a and B.'},
      {id: 'lk-percent', title: 'Recombinant frequency', intro: testcross, prompt: 'Calculate the percentage of offspring that are recombinants.', kind: 'number', answer: 13, tolerance: 0.05, unitLabel: '%',
        hints: ['⟦130|1,000⟧ × 100.'], correct: '65 + 65 = 130; ⟦130|1,000⟧ × 100% = 13%.', retry: 'Add both recombinant classes, then divide by the total.', model: '13%.'},
      {id: 'lk-explain', title: 'Explain the results', intro: testcross, prompt: 'Explain why most offspring have the same combinations as the parent. (3 marks)', kind: 'written',
        hints: ['Where are the genes, and how are new combinations made?'],
        criteria: marks(['The genes are linked / on the same autosome, so their alleles are usually inherited together.', 'So most gametes are AB or ab (non-recombinant), giving large classes of A and B, and a and b.', 'Only crossing over between the loci, which is rare, makes Ab and aB gametes, so recombinants are few.']),
        model: 'The two genes are on the same autosome, so A and B (and a and b) are usually inherited together, and most gametes are AB or ab. Only crossing over between the two loci, which is rare, produces Ab and aB gametes, so there are few recombinant offspring.'},
      {id: 'lk-close', title: 'Closer genes', intro: '<p>Genes C and D are on the same chromosome as A and B. A test cross for C and D gives 2% recombinants.</p>', prompt: 'Compared with A and B (13%), what does this suggest?', kind: 'choice',
        choices: [['closer', 'C and D are closer together on the chromosome'], ['further', 'C and D are further apart'], ['diff', 'C and D are on different chromosomes'], ['same', 'They are the same distance apart']], answer: 'closer',
        hints: ['Crossing over between nearby loci is rare.'], correct: 'Fewer recombinants means crossing over between the loci is rarer, so they are closer together.', retry: 'Different chromosomes would give 50% recombinants.', model: 'C and D are closer together.'},
      {id: 'lk-gametes', title: 'Gametes', intro: '<p>A plant has A and B on one chromosome and a and b on the homologous chromosome. No crossing over occurs between the loci.</p>', prompt: 'How many types of gamete can it produce for these two genes?', kind: 'number', answer: 2, tolerance: 0, unitLabel: 'types',
        hints: ['Without crossing over, each chromosome stays intact.'], correct: 'Only AB and ab gametes: 2 types.', retry: 'No new combinations without crossing over.', model: '2.'},
      {id: 'lk-evaluate', title: 'Evaluate the conclusion', intro: testcross, prompt: 'A student says: “These results prove the two genes are on the same chromosome.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Compare with 1 : 1 : 1 : 1, and think about what the results can and cannot show.'],
        criteria: marks(['For: the results are far from the 1 : 1 : 1 : 1 expected for unlinked genes (expected 250 in each class).', 'Two large parental classes and two small, equal recombinant classes fit linkage with some crossing over.', 'Only one cross was done, so a chi-squared test (and repeat crosses) would be needed to show the difference from 250 in each class is unlikely to be due to chance; “prove” is too strong.'], 'Any three.'),
        model: 'Unlinked genes would give about 250 in each class, but here there are two large parental classes (440 and 430) and two small recombinant classes (65 each), which fits linkage with occasional crossing over. This is strong evidence, but only one cross was done, and a chi-squared test would be needed to show the difference from 250 in each class is unlikely to be due to chance, so “prove” is too strong.'}
    ]
  });

  /* Epistasis */
  C.add('a7', 'epistasis', {
    teaching: '<p>Epistasis is when one gene affects or masks the expression of another. It often happens when two genes control steps in one metabolic pathway: if the enzyme for the first step is not made, the second gene cannot have its effect. It changes the 9 : 3 : 3 : 1 ratio, for example to 9 : 3 : 4 or 9 : 7, because some classes look the same. Work ratios out from the information given.</p>',
    tasks: [
      {id: 'ep-define', title: 'What is epistasis?', intro: '<p>In mice, gene C controls whether any pigment is made; gene A controls the colour of the pigment.</p>', prompt: 'A cc mouse is white whatever alleles of A it has. What is this an example of?', kind: 'choice',
        choices: [['epi', 'Epistasis'], ['codom', 'Codominance'], ['link', 'Linkage'], ['sex', 'Sex linkage']], answer: 'epi',
        hints: ['One gene masks another.'], correct: 'Gene C masks the expression of gene A: epistasis.', retry: 'Codominance is two alleles of one gene.', model: 'Epistasis.'},
      {id: 'ep-pathway', title: 'A pathway', intro: '<p>In sweet peas, a colourless precursor → (enzyme 1, gene C) → colourless intermediate → (enzyme 2, gene P) → purple pigment. Recessive alleles c and p make no working enzyme.</p>', prompt: 'Which genotype gives purple flowers?', kind: 'choice',
        choices: [['ccpp', 'CcPp'], ['ccPP', 'ccPP'], ['CCpp', 'CCpp'], ['ccpp2', 'ccpp']], answer: 'ccpp',
        hints: ['Both enzymes must work.'], correct: 'A purple flower needs at least one C and one P, so both enzymes are made: CcPp.', retry: 'cc or pp blocks the pathway.', model: 'CcPp.'},
      {id: 'ep-ratio', title: 'Predict the ratio', intro: '<p>Two CcPp sweet peas are crossed. Purple needs at least one C and one P; all other genotypes are white.</p>', prompt: 'How many out of 16 offspring are expected to be purple?', kind: 'number', answer: 9, tolerance: 0, unitLabel: 'out of 16',
        hints: ['C_P_ is 3/4 × 3/4.'], correct: '¾ × ¾ = 9/16 purple; the other 7/16 are white, a 9 : 7 ratio.', retry: 'Use the 9 : 3 : 3 : 1 classes.', model: '9 out of 16.'},
      {id: 'ep-explain', title: 'Why 9 : 7?', intro: '<p>The sweet pea cross gives 9 purple : 7 white.</p>', prompt: 'Explain why there are only two phenotypes rather than four. (2 marks)', kind: 'written',
        hints: ['What happens if either enzyme is missing?'],
        criteria: marks(['If either enzyme is missing (cc or pp), no purple pigment is made.', 'So C_pp, ccP_ and ccpp all look the same (white): 3 + 3 + 1 = 7.']),
        model: 'Purple pigment is made only if both enzymes work. If either is missing (cc or pp), the pathway stops and the flower is white, so the three classes C_pp, ccP_ and ccpp all look white: 3 + 3 + 1 = 7.'},
      {id: 'ep-mice', title: 'Mouse coat colour', intro: '<p>In mice, A_ C_ is agouti, aaC_ is black and any cc is albino. Two AaCc mice are crossed.</p>', prompt: 'What is the expected ratio of agouti : black : albino?', kind: 'choice',
        choices: [['934', '9 : 3 : 4'], ['9331', '9 : 3 : 3 : 1'], ['97', '9 : 7'], ['121', '1 : 2 : 1']], answer: '934',
        hints: ['A_cc and aacc are both albino.'], correct: 'A_C_ 9, aaC_ 3, and A_cc + aacc = 3 + 1 = 4 albino: 9 : 3 : 4.', retry: 'cc masks gene A.', model: '9 : 3 : 4.'},
      {id: 'ep-albino', title: 'Albino offspring', intro: '<p>200 offspring come from crosses of AaCc × AaCc mice, as above.</p>', prompt: 'How many are expected to be albino?', kind: 'number', answer: 50, tolerance: 0, unitLabel: 'mice',
        hints: ['4/16 are albino.'], correct: '4/16 × 200 = 50.', retry: 'Use the 9 : 3 : 4 ratio.', model: '50.'},
      {id: 'ep-evaluate', title: 'Evaluate the conclusion', intro: '<p>A cross of two AaCc mice gave 92 agouti, 28 black and 40 albino (160 in total).</p>', prompt: 'A student concludes: “This proves the 9 : 3 : 4 epistasis model is correct.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Work out the expected numbers for 9 : 3 : 4.'],
        criteria: marks(['Expected for 9 : 3 : 4 of 160: 90, 30 and 40.', 'Observed (92, 28, 40) are very close to expected, so the data fit the model.', 'Fitting a model does not prove it; small differences could be chance, another model could fit, and a statistical test / repeats would be needed.'], 'Any three.'),
        model: 'For 160 mice, 9 : 3 : 4 predicts 90, 30 and 40. The observed 92, 28 and 40 are very close, so the data fit the model well. But a close fit does not prove the model: a statistical test and repeat crosses would be needed, and another explanation could give similar numbers.'}
    ]
  });

  /* Chi-squared test */
  C.add('a7', 'chisq', {
    teaching: '<p>The chi-squared test compares observed counts with counts expected from a model. The null hypothesis is that the offspring follow the expected proportions; samples can differ by chance. χ² = Σ (O − E)² ÷ E. Degrees of freedom = number of categories − 1. A χ² value above the critical value at the 5% level means reject the null hypothesis; below it, do not reject it (this does not prove the expected proportions are true).</p>',
    tasks: [
      {id: 'cs-null', title: 'The null hypothesis', intro: '<p>A cross is expected to give a 3 : 1 ratio of tall : short plants.</p>', prompt: 'What is the null hypothesis?', kind: 'choice',
        choices: [['null', 'There is no significant difference between the observed results and a 3 : 1 ratio'], ['diff', 'The results are significantly different from 3 : 1'], ['tall', 'All plants are tall'], ['prove', 'The ratio is exactly 3 : 1']], answer: 'null',
        hints: ['The null hypothesis assumes the model holds.'], correct: 'The null hypothesis is that any difference from 3 : 1 is due to chance.', retry: 'The null hypothesis is “no significant difference”.', model: 'No significant difference from 3 : 1.'},
      {id: 'cs-expected', title: 'Expected numbers', intro: '<p>A cross gives 200 offspring and is expected to follow 3 : 1.</p>', prompt: 'How many short plants are expected?', kind: 'number', answer: 50, tolerance: 0, unitLabel: 'plants',
        hints: ['¼ of 200.'], correct: '200 × ¼ = 50.', retry: 'Short is 1 part in 4.', model: '50.'},
      {id: 'cs-calc', title: 'Calculate χ²', intro: '<p>Observed: 140 tall and 60 short. Expected: 150 tall and 50 short.</p>', prompt: 'Calculate χ². Give your answer to two decimal places.', kind: 'number', answer: 2.67, tolerance: 0.005, unitLabel: '',
        hints: ['(140 − 150)² ÷ 150 + (60 − 50)² ÷ 50.'], correct: '⟦100|150⟧ = 0.67; ⟦100|50⟧ = 2.00; χ² = 2.67.', retry: 'Square each difference, divide by its expected value, then add.', model: '2.67.'},
      {id: 'cs-df', title: 'Degrees of freedom', intro: '<p>A dihybrid cross has four phenotype categories.</p>', prompt: 'How many degrees of freedom are there?', kind: 'number', answer: 3, tolerance: 0, unitLabel: '',
        hints: ['Categories − 1.'], correct: '4 − 1 = 3.', retry: 'Subtract one from the number of categories.', model: '3.'},
      {id: 'cs-decide', title: 'Make a decision', intro: `<p>For the tall/short cross, χ² = 2.67.</p>${crit}`, prompt: 'What should be concluded?', kind: 'choice',
        choices: [['accept', 'χ² is below 3.84, so do not reject the null hypothesis: no significant difference from 3 : 1'], ['reject', 'χ² is below 3.84, so reject the null hypothesis'], ['prove', 'The ratio is proved to be 3 : 1'], ['df2', 'Use the value for 2 degrees of freedom']], answer: 'accept',
        hints: ['Two categories: 1 degree of freedom.'], correct: 'With 1 degree of freedom, 2.67 < 3.84, so the difference is not significant; do not reject the null hypothesis.', retry: 'Reject only if χ² is greater than the critical value.', model: 'Do not reject the null hypothesis.'},
      {id: 'cs-explain', title: 'Explain the decision', intro: '<p>Another cross gives χ² = 9.2 with 3 degrees of freedom (critical value 7.82).</p>', prompt: 'Explain what this result means. (2 marks)', kind: 'written',
        hints: ['Compare with the critical value.'],
        criteria: marks(['9.2 is greater than the critical value of 7.82 (p = 0.05), so reject the null hypothesis.', 'There is a significant difference between observed and expected results; the difference is unlikely to be due to chance alone (e.g. the genes may be linked or show epistasis).']),
        model: 'χ² = 9.2 is greater than 7.82, so the null hypothesis is rejected. There is a significant difference between the observed and expected numbers that is unlikely to be due to chance alone; something such as linkage or epistasis may be affecting the ratio.'},
      {id: 'cs-evaluate', title: 'Evaluate the conclusion', intro: `<p>A student tested 12 offspring of a cross expected to give 1 : 1. She observed 8 and 4. χ² = 1.33.</p>${crit}`, prompt: 'She concludes: “The 1 : 1 model is correct.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What does not rejecting the null hypothesis mean, and how big is the sample?'],
        criteria: marks(['χ² = 1.33 is below 3.84 (1 degree of freedom), so do not reject the null hypothesis.', 'Not rejecting does not prove the model correct; it means the data are consistent with it.', 'The sample is very small (12), so the test has little power to detect a real difference; more offspring are needed.']),
        model: 'χ² = 1.33 is below 3.84, so there is no significant difference from 1 : 1. But that does not prove the model; it only shows the data are consistent with it. With only 12 offspring, even a real difference might not be detected, so a much larger sample is needed.'}
    ]
  });

  /* Populations, gene pools and allele frequencies */
  C.add('a7', 'genepool', {
    teaching: '<p>Each diploid individual carries two copies of a gene. A population is a group of one species in one place at one time that can interbreed. The gene pool is all the alleles of all the genes in a population. Allele frequency is the fraction of all copies of a gene that are a particular allele: count alleles, not individuals (n individuals carry 2n copies). The Hardy–Weinberg principle predicts allele frequencies stay the same if there is no selection, mutation or migration, mating is random and the population is large.</p>',
    tasks: [
      {id: 'gp-define', title: 'Gene pool', intro: '<p>An island has a population of 500 lizards.</p>', prompt: 'What is the gene pool?', kind: 'choice',
        choices: [['all', 'All the alleles of all the genes in the 500 lizards'], ['one', 'The alleles of one lizard'], ['species', 'All the species on the island'], ['dna', 'The DNA in one cell']], answer: 'all',
        hints: ['A pool of alleles across the population.'], correct: 'The gene pool is every allele of every gene in the population.', retry: 'It is about the whole population.', model: 'All alleles of all genes in the population.'},
      {id: 'gp-copies', title: 'Count the copies', intro: '<p>A population has 250 diploid individuals.</p>', prompt: 'How many copies of one gene does the population have?', kind: 'number', answer: 500, tolerance: 0, unitLabel: 'copies',
        hints: ['Each individual has two.'], correct: '250 × 2 = 500 copies.', retry: 'Each diploid individual carries two copies.', model: '500.'},
      {id: 'gp-freq', title: 'Allele frequency', intro: '<p>In a population of 100 snails: 36 are AA, 48 are Aa and 16 are aa.</p>', prompt: 'Calculate the frequency of allele a.', kind: 'number', answer: 0.4, tolerance: 0.001, unitLabel: '',
        hints: ['Count a alleles: 48 + 2 × 16; total copies = 200.'], correct: 'a alleles = 48 + 32 = 80; ⟦80|200⟧ = 0.4.', retry: 'Count alleles, not individuals.', model: '0.4.'},
      {id: 'gp-sum', title: 'Add the frequencies', intro: '<p>The frequency of allele A in a population is 0.65. There are only two alleles.</p>', prompt: 'What is the frequency of allele a?', kind: 'number', answer: 0.35, tolerance: 0.001, unitLabel: '',
        hints: ['They add to 1.'], correct: '1 − 0.65 = 0.35.', retry: 'Allele frequencies add up to 1.', model: '0.35.'},
      {id: 'gp-hw', title: 'Hardy–Weinberg conditions', intro: '<p>A scientist wants to use the Hardy–Weinberg principle for a population.</p>', prompt: 'Which condition is required?', kind: 'choice',
        choices: [['random', 'Random mating in a large population'], ['small', 'A small, isolated population'], ['select', 'Strong selection for one allele'], ['migr', 'Frequent migration']], answer: 'random',
        hints: ['No selection, mutation or migration.'], correct: 'Large population, random mating, no selection, mutation or migration.', retry: 'Selection and migration change allele frequencies.', model: 'Random mating in a large population.'},
      {id: 'gp-explain', title: 'Why count alleles?', intro: '<p>A student calculates the frequency of a as ⟦16|100⟧ = 0.16 for the snails above (16 aa out of 100).</p>', prompt: 'Explain the student’s error. (2 marks)', kind: 'written',
        hints: ['Where else is allele a found?'],
        criteria: marks(['The student counted individuals (aa genotype frequency), not alleles.', 'Allele a is also in heterozygotes and each aa has two a alleles; out of 200 copies, a = 80, so frequency 0.4.']),
        model: 'The student counted aa individuals, which gives a genotype frequency. Allele a is also found in the 48 heterozygotes, and each aa snail carries two. There are 80 a alleles out of 200 copies, so the allele frequency is 0.4.'},
      {id: 'gp-evaluate', title: 'Evaluate the claim', intro: '<p>A population of 30 birds lives on a small island. Every few years, birds from the mainland arrive.</p>', prompt: 'A student says: “Allele frequencies in this population will stay the same from generation to generation.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Check the Hardy–Weinberg conditions.'],
        criteria: marks(['Hardy–Weinberg predicts no change only if its conditions are met.', 'The population is small, so chance changes in allele frequency are likely.', 'Migration from the mainland brings new alleles; selection or non-random mating may also occur, so frequencies are likely to change.'], 'Any three.'),
        model: 'Allele frequencies stay constant only under the Hardy–Weinberg conditions. This population is small, so chance changes are likely, and birds arriving from the mainland bring in alleles (migration). Selection may also act. So the statement is unlikely to be true.'}
    ]
  });

  /* Hardy–Weinberg equations */
  C.add('a7', 'hweq', {
    teaching: '<p>At a gene with two alleles, p is the frequency of the dominant allele and q of the recessive allele: p + q = 1. In p² + 2pq + q² = 1, p² is the frequency of homozygous dominant (AA), 2pq of heterozygous (Aa) and q² of homozygous recessive (aa) individuals. p and q are allele frequencies; p², 2pq and q² are genotype frequencies. The heterozygote term is 2pq, not pq.</p>',
    tasks: [
      {id: 'hw-term', title: 'Which term?', intro: '<p>In p² + 2pq + q² = 1.</p>', prompt: 'Which term is the frequency of heterozygotes?', kind: 'choice',
        choices: [['2pq', '2pq'], ['pq', 'pq'], ['p2', 'p²'], ['q2', 'q²']], answer: '2pq',
        hints: ['There are two ways to be heterozygous.'], correct: 'Heterozygotes are 2pq: Aa can arise from A from either parent.', retry: 'pq misses the factor of 2.', model: '2pq.'},
      {id: 'hw-q', title: 'From q² to q', intro: '<p>In a population, 1 in 100 people has a recessive condition (aa).</p>', prompt: 'Calculate q, the frequency of the recessive allele.', kind: 'number', answer: 0.1, tolerance: 0.001, unitLabel: '',
        hints: ['q² = 0.01.'], correct: 'q² = 0.01, so q = √0.01 = 0.1.', retry: 'Take the square root of q².', model: '0.1.'},
      {id: 'hw-carriers', title: 'Carriers', intro: '<p>q = 0.1.</p>', prompt: 'Calculate the frequency of carriers (heterozygotes).', kind: 'number', answer: 0.18, tolerance: 0.001, unitLabel: '',
        hints: ['p = 0.9; 2pq.'], correct: '2 × 0.9 × 0.1 = 0.18.', retry: 'Find p first, then use 2pq.', model: '0.18.'},
      {id: 'hw-dominant', title: 'Dominant phenotype', intro: '<p>In a population of 4,000 plants, q = 0.3.</p>', prompt: 'How many plants are expected to show the dominant phenotype?', kind: 'number', answer: 3640, tolerance: 0, unitLabel: 'plants',
        hints: ['Dominant phenotype = p² + 2pq = 1 − q².'], correct: '1 − 0.09 = 0.91; 0.91 × 4,000 = 3,640 plants.', retry: 'The dominant phenotype includes AA and Aa.', model: '3,640.'},
      {id: 'hw-error', title: 'Spot the error', intro: '<p>A student calculates carrier frequency as pq = 0.9 × 0.1 = 0.09.</p>', prompt: 'What is wrong?', kind: 'choice',
        choices: [['2', 'The heterozygote frequency is 2pq, so it should be 0.18'], ['q2', 'It should be q² = 0.01'], ['p2', 'It should be p² = 0.81'], ['none', 'Nothing is wrong']], answer: '2',
        hints: ['Look at the equation.'], correct: 'Heterozygotes are 2pq: 2 × 0.9 × 0.1 = 0.18.', retry: 'Check the middle term of the equation.', model: 'It should be 2pq = 0.18.'},
      {id: 'hw-explain', title: 'p versus p²', intro: '<p>A student says that p = 0.9 means 90% of people are AA.</p>', prompt: 'Explain why the student is wrong. (2 marks)', kind: 'written',
        hints: ['Is p an allele frequency or a genotype frequency?'],
        criteria: marks(['p is the frequency of the allele A, not of the AA genotype.', 'The AA frequency is p² = 0.81, so 81% are AA.']),
        model: 'p = 0.9 is the frequency of the A allele among all copies of the gene, not the frequency of AA individuals. The AA genotype frequency is p² = 0.81, so 81% are AA.'},
      {id: 'hw-evaluate', title: 'Evaluate the estimate', intro: '<p>In a remote village of 200 people, where most marry within the village, 8 people have a recessive condition. A doctor uses Hardy–Weinberg to estimate that 56 are carriers.</p>', prompt: 'Evaluate the doctor’s estimate. (3 marks)', kind: 'written',
        hints: ['Check the calculation, then the conditions.'],
        criteria: marks(['Calculation: q² = 8/200 = 0.04, q = 0.2, p = 0.8, 2pq = 0.32, 0.32 × 200 = 64, so 56 is a miscalculation.', 'Hardy–Weinberg assumes random mating; marrying within the village (non-random mating) breaks this.', 'Small population (200), so chance effects are large; the estimate is unreliable.'], 'Any three.'),
        model: 'q² = ⟦8|200⟧ = 0.04, so q = 0.2 and 2pq = 0.32, giving 64 carriers, not 56. Even then, the village is small and people mostly marry within it, so mating is not random and the Hardy–Weinberg conditions are not met. The estimate is unreliable.'}
    ]
  });

  /* Populations, communities and niches */
  C.add('a7', 'ecosys', {
    teaching: '<p>Populations of different species form a community; a community and the non-living parts of its environment form an ecosystem. A species’ niche includes the conditions and resources it uses and its interactions with other organisms. Carrying capacity is the population size an environment can sustain under current conditions. Population size varies with abiotic factors (temperature, light, pH, water) and biotic factors (competition and predation).</p>',
    tasks: [
      {id: 'ec-term', title: 'Name the level', intro: '<p>A pond contains frogs, pondweed, water snails and bacteria, together with the water, mud and gases.</p>', prompt: 'What is the term for all of these together?', kind: 'choice',
        choices: [['eco', 'An ecosystem'], ['comm', 'A community'], ['pop', 'A population'], ['niche', 'A niche']], answer: 'eco',
        hints: ['Living and non-living parts together.'], correct: 'A community plus its non-living environment is an ecosystem.', retry: 'A community is just the living organisms.', model: 'An ecosystem.'},
      {id: 'ec-abiotic', title: 'Abiotic or biotic?', intro: '<p>Four factors affect a population of woodland bluebells.</p>', prompt: 'Which is an abiotic factor?', kind: 'choice',
        choices: [['light', 'Light intensity under the trees'], ['deer', 'Deer eating the leaves'], ['grass', 'Competition from grasses'], ['bees', 'Bees pollinating the flowers']], answer: 'light',
        hints: ['Abiotic means non-living.'], correct: 'Light intensity is a non-living (abiotic) factor.', retry: 'The others are living organisms.', model: 'Light intensity.'},
      {id: 'ec-warblers', title: 'Different niches', intro: `<p>Two warbler species live in the same spruce trees (simulated observations).</p>${table('Feeding positions of two warblers', 'Percentage of feeding time', ['Part of tree', 'Species A', 'Species B'], [['Top', '70', '10'], ['Middle', '25', '30'], ['Bottom', '5', '60']])}`, prompt: 'What percentage of species B’s feeding time is spent in the top or middle of the tree?', kind: 'number', answer: 40, tolerance: 0, unitLabel: '%',
        hints: ['10 + 30.'], correct: '10 + 30 = 40%.', retry: 'Add the top and middle values for species B.', model: '40%.'},
      {id: 'ec-explain', title: 'Explain coexistence', intro: `${table('Feeding positions of two warblers', 'Percentage of feeding time', ['Part of tree', 'Species A', 'Species B'], [['Top', '70', '10'], ['Middle', '25', '30'], ['Bottom', '5', '60']])}`, prompt: 'Explain how the two species can live in the same trees. (2 marks)', kind: 'written',
        hints: ['Use the word niche.'],
        criteria: marks(['They mostly feed in different parts of the tree (A at the top, B at the bottom), so they have different niches.', 'This reduces (interspecific) competition for food.']),
        model: 'Species A feeds mostly at the top (70%) and B mostly at the bottom (60%), so they occupy different niches. This reduces competition for food, so both can live in the same trees.'},
      {id: 'ec-capacity', title: 'Carrying capacity', intro: `<p>The graph shows the number of deer in a population over 20 years.</p>${deerFig}`, prompt: 'What does the level of about 800 deer represent?', kind: 'choice',
        choices: [['cc', 'The carrying capacity: the population the environment can sustain'], ['max', 'The maximum number of deer that could ever live there under any conditions'], ['birth', 'The number of births each year'], ['niche', 'The niche of the deer']], answer: 'cc',
        hints: ['The environment limits population size.'], correct: 'It is the carrying capacity under current conditions; it can change if resources change.', retry: 'Carrying capacity can change with conditions.', model: 'The carrying capacity.'},
      {id: 'ec-change', title: 'Change in carrying capacity', intro: '<p>A drought reduces the grass available to the deer.</p>', prompt: 'Explain the likely effect on the deer population. (2 marks)', kind: 'written',
        hints: ['What limits the population?'],
        criteria: marks(['Less food lowers the carrying capacity / more competition for food.', 'So more deer die or fewer young survive, and the population falls to a new lower level.']),
        model: 'Less grass means the environment can support fewer deer, so the carrying capacity falls. Competition for food increases, more deer die or reproduce less, and the population falls to a lower level.'},
      {id: 'ec-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Two species can never live in the same habitat, because they will always compete until one dies out.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Use the warblers.'],
        criteria: marks(['For: species with the same niche do compete strongly, and one may out-compete the other.', 'Against: species in the same habitat can occupy different niches (e.g. warblers feeding in different parts of a tree), reducing competition.', 'So they can coexist; “never” is wrong.']),
        model: 'Species with exactly the same niche do compete strongly, and one may replace the other. But species in one habitat can have different niches, like the warblers feeding in different parts of the tree, which reduces competition and lets them coexist. The statement is wrong.'}
    ]
  });

  /* Competition and predation */
  const lynxFig = id => C.graph(id, 'Graph of hare and lynx numbers over nine years. Hares rise from 20 thousand in year 1 to a peak of 80 thousand in year 3, fall to 40 in year 5 and 15 in year 7, then rise to 60 in year 9. Lynx rise from 10 thousand in year 1 to 15 in year 3 and peak at 45 in year 5, then fall to 20 in year 7 and 10 in year 9.', {
    x: {label: 'Year', min: 0, max: 10, step: 1}, y: {label: 'Number of animals / thousands', min: 0, max: 90, step: 10},
    series: [
      {name: 'hares', points: [[1, 20], [3, 80], [5, 40], [7, 15], [9, 60]], colour: '#c8553d', labelAt: [3.3, 83]},
      {name: 'lynx', points: [[1, 10], [3, 15], [5, 45], [7, 20], [9, 10]], colour: '#3b6fb6', dash: true, labelAt: [5.6, 51]}
    ]}, 'Simulated data.');
  C.add('a7', 'interact', {
    teaching: '<p>Intraspecific competition is between members of the same species; interspecific competition is between different species. Organisms compete for food, water, light, mineral ions, space and mates. In a simplified predator–prey model, populations may cycle: more prey supports more predators; more predation reduces prey, leaving less food for predators. Predator peaks lag behind prey peaks. Real populations need not cycle regularly.</p>',
    tasks: [
      {id: 'ic-type', title: 'Which competition?', intro: '<p>Oak seedlings growing close together compete for light.</p>', prompt: 'What type of competition is this?', kind: 'choice',
        choices: [['intra', 'Intraspecific'], ['inter', 'Interspecific'], ['pred', 'Predation'], ['none', 'Not competition']], answer: 'intra',
        hints: ['All the seedlings are the same species.'], correct: 'Competition between members of one species is intraspecific.', retry: 'Interspecific is between different species.', model: 'Intraspecific.'},
      {id: 'ic-lag', title: 'Predator lag', intro: `<p>The graph shows the numbers of hares and lynx over nine years.</p>${lynxFig('ic-lag-fig')}`, prompt: 'In which year do lynx numbers peak?', kind: 'choice',
        choices: [['5', 'Year 5'], ['3', 'Year 3'], ['1', 'Year 1'], ['9', 'Year 9']], answer: '5',
        hints: ['Find the largest lynx value.'], correct: 'Lynx peak at 45 thousand in year 5, two years after the hare peak.', retry: 'Look at the lynx column.', model: 'Year 5.'},
      {id: 'ic-fall', title: 'Hare decline', intro: `<p>The graph shows the numbers of hares and lynx over nine years.</p>${lynxFig('ic-fall-fig')}`, prompt: 'Calculate the percentage decrease in hares from year 3 to year 7. Give your answer to the nearest whole number.', kind: 'number', answer: 81, tolerance: 0.5, unitLabel: '%',
        hints: ['⟦80 − 15|80⟧ × 100.'], correct: '⟦65|80⟧ × 100% = 81.25%, so 81%.', retry: 'Divide the decrease by the year 3 value.', model: '81%.'},
      {id: 'ic-explain', title: 'Explain the cycle', intro: `<p>The graph shows the numbers of hares and lynx over nine years.</p>${lynxFig('ic-explain-fig')}`, prompt: 'Explain the changes in lynx numbers between years 3 and 7. (3 marks)', kind: 'written',
        hints: ['Link lynx numbers to food.'],
        criteria: marks(['More hares (year 3) means more food, so more lynx survive and reproduce: lynx rise to year 5.', 'More lynx eat more hares, so hare numbers fall.', 'With fewer hares, there is less food, so lynx numbers fall by year 7.']),
        model: 'In year 3 there are many hares, so lynx have plenty of food and their numbers rise to a peak in year 5. More lynx eat more hares, so hare numbers fall. With less food, lynx numbers fall again by year 7.'},
      {id: 'ic-nitrate', title: 'Competing for ions', intro: '<p>Weeds in a field take up nitrate ions from the soil.</p>', prompt: 'Explain why this reduces the growth of the crop. (2 marks)', kind: 'written',
        hints: ['Link nitrate to a process.'],
        criteria: marks(['Less nitrate is available to the crop.', 'Nitrate is needed to make proteins (and DNA), so less protein is made and the crop grows less.']),
        model: 'Weeds compete for nitrate, leaving less for the crop. Nitrate is needed to make proteins and DNA, so the crop makes less protein and grows less.'},
      {id: 'ic-ratio', title: 'Prey per predator', intro: `<p>The graph shows the numbers of hares and lynx over nine years.</p>${lynxFig('ic-ratio-fig')}`, prompt: 'How many hares are there per lynx in year 3? Give your answer to one decimal place.', kind: 'number', answer: 5.3, tolerance: 0.05, unitLabel: 'hares per lynx',
        hints: ['⟦80|15⟧.'], correct: '⟦80|15⟧ = 5.3 hares per lynx.', retry: 'Divide hares by lynx.', model: '5.3.'},
      {id: 'ic-evaluate', title: 'Evaluate the claim', intro: `<p>The graph shows the numbers of hares and lynx over nine years.</p>${lynxFig('ic-evaluate-fig')}`, prompt: 'A student concludes: “The hare population falls only because lynx eat them.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What else might limit hares?'],
        criteria: marks(['For: hares fall after lynx increase, consistent with predation.', 'Against: hares also compete for food (intraspecific competition); at high numbers food may run out.', 'Other factors (disease, weather) could contribute; the data show a pattern, not the cause / simulated / one area.'], 'Any three.'),
        model: 'Hares do fall after lynx numbers rise, which fits predation. But at 80 thousand, hares may also run short of food through intraspecific competition, and disease or weather could play a part. The data show a pattern, not that predation is the only cause.'}
    ]
  });

  /* Mark–release–recapture */
  C.add('a7', 'mrrc', {
    teaching: '<p>Mark–release–recapture estimates the population of a motile species. Catch, mark and release a sample; allow time to mix; catch a second sample. Population estimate = ⟦number marked and released × total caught in second sample|number marked in second sample⟧. Assumptions: marked animals mix fully; marks stay visible and do not affect survival or capture; marked and unmarked animals are equally likely to be caught; and births, deaths and migration are negligible.</p>',
    tasks: [
      {id: 'mr-use', title: 'Which method?', intro: '<p>An ecologist wants to estimate the number of woodlice in a garden.</p>', prompt: 'Why is mark–release–recapture used rather than quadrats?', kind: 'choice',
        choices: [['motile', 'Woodlice move around, so they cannot be counted accurately in fixed quadrats'], ['plant', 'Woodlice are plants'], ['small', 'Woodlice are too small for quadrats'], ['many', 'Quadrats only work for animals that move']], answer: 'motile',
        hints: ['Quadrats suit organisms that stay in one place.'], correct: 'Mark–release–recapture is used for motile species that move between areas.', retry: 'Quadrats are for non-motile or slow organisms.', model: 'They are motile.'},
      {id: 'mr-calc', title: 'Estimate the population', intro: '<p>60 woodlice are marked and released. Later, 80 are caught, of which 12 are marked.</p>', prompt: 'Estimate the population.', kind: 'number', answer: 400, tolerance: 0, unitLabel: 'woodlice',
        hints: ['60 × ⟦80|12⟧.'], correct: '60 × ⟦80|12⟧ = 400 woodlice.', retry: 'Multiply the two sample sizes, then divide by the number of marked recaptures.', model: '400.'},
      {id: 'mr-lost', title: 'Lost marks', intro: '<p>Some marks were washed off by rain before the second sample.</p>', prompt: 'What effect does this have on the estimate?', kind: 'choice',
        choices: [['high', 'It is too high, because fewer marked animals are recognised'], ['low', 'It is too low'], ['none', 'No effect'], ['zero', 'The estimate becomes zero']], answer: 'high',
        hints: ['The number of marked recaptures is in the denominator.'], correct: 'Fewer recognised marked animals makes the denominator smaller, so the estimate is too high.', retry: 'Think about the number marked in the second sample.', model: 'Too high.'},
      {id: 'mr-assume', title: 'Assumptions', intro: '<p>A student paints bright yellow marks on beetles.</p>', prompt: 'Explain why bright marks might make the estimate inaccurate. (2 marks)', kind: 'written',
        hints: ['Could the marks affect survival?'],
        criteria: marks(['Bright marks may make beetles more visible to predators, so more marked beetles are eaten.', 'Fewer marked beetles are recaptured, so the estimate is too high (marked and unmarked not equally likely to be caught).']),
        model: 'Bright marks may make the beetles easier for predators to see, so more marked beetles die. Fewer are recaptured, so the denominator is too small and the population is overestimated.'},
      {id: 'mr-time', title: 'Time to mix', intro: '<p>The second sample is taken 10 minutes after release, close to where the animals were released.</p>', prompt: 'Explain why this could give an inaccurate estimate. (2 marks)', kind: 'written',
        hints: ['Have the marked animals mixed with the population?'],
        criteria: marks(['Marked animals have not had time to mix / spread through the population.', 'So the proportion marked in the second sample is too high, making the estimate too low.']),
        model: 'After only 10 minutes the marked animals are still near the release point and have not mixed with the population. The second sample, taken there, contains too many marked animals, so the estimate is too low.'},
      {id: 'mr-repeat', title: 'Second survey', intro: '<p>A second survey: 50 marked, 60 caught later, 6 marked.</p>', prompt: 'Calculate the estimate from this survey.', kind: 'number', answer: 500, tolerance: 0, unitLabel: 'woodlice',
        hints: ['50 × ⟦60|6⟧.'], correct: '50 × ⟦60|6⟧ = 500.', retry: 'Use the same formula.', model: '500.'},
      {id: 'mr-evaluate', title: 'Evaluate the estimates', intro: '<p>Two surveys of the same garden gave 400 and 500 woodlice, one week apart.</p>', prompt: 'A student concludes: “The woodlouse population grew by 25% in one week.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['How precise are estimates from small samples?'],
        criteria: marks(['500 is 25% more than 400, so the calculation is correct.', 'Both are estimates from small numbers of recaptures (12 and 6), so chance variation is large.', 'Assumptions (mixing, marks, no migration, births or deaths) may not hold; repeat surveys are needed before concluding the population grew.'], 'Any three.'),
        model: 'The arithmetic is right: 500 is 25% more than 400. But each estimate rests on very few recaptures (12 and 6), so chance alone could explain the difference, and assumptions such as no migration may not hold. More surveys would be needed to show real growth.'}
    ]
  });

  /* Succession */
  const dune = table('Sand dune succession', 'Simulated measurements at increasing distance from the sea', ['Distance from sea / m', 'Soil organic matter / %', 'Plant species'], [['10', '0.2', '2'], ['100', '1.5', '8'], ['300', '4.0', '15'], ['600', '9.0', '22']]);
  C.add('a7', 'succession', {
    teaching: '<p>In primary succession, pioneer species colonise a surface without soil, such as bare rock; they survive hostile abiotic conditions. Pioneers weather rock and add organic matter when they die and decompose. The developing soil holds more water and mineral ions, so other species with different adaptations can establish and may out-compete earlier ones. Biodiversity often increases; a relatively stable climax community can develop.</p>',
    tasks: [
      {id: 'sc-pioneer', title: 'Pioneer species', intro: '<p>Lichens are the first organisms to grow on bare rock after a volcanic eruption.</p>', prompt: 'What are they called?', kind: 'choice',
        choices: [['pioneer', 'Pioneer species'], ['climax', 'A climax community'], ['predator', 'Predators'], ['decomp', 'The final community']], answer: 'pioneer',
        hints: ['They colonise first.'], correct: 'The first colonisers of a surface without soil are pioneer species.', retry: 'A climax community comes at the end.', model: 'Pioneer species.'},
      {id: 'sc-soil', title: 'Making soil', intro: '<p>Lichens grow on bare rock and die.</p>', prompt: 'Explain how lichens make the rock suitable for other plants. (2 marks)', kind: 'written',
        hints: ['Weathering and organic matter.'],
        criteria: marks(['They weather the rock / break it down into small particles.', 'When they die and decompose they add organic matter, forming soil that holds water and mineral ions.']),
        model: 'Lichens help weather the rock into particles. When they die and decompose, they add organic matter, forming a thin soil that holds water and mineral ions, so other plants can grow.'},
      {id: 'sc-read', title: 'Read the dune data', intro: dune, prompt: 'How many more plant species are there at 600 m than at 10 m?', kind: 'number', answer: 20, tolerance: 0, unitLabel: 'species',
        hints: ['22 − 2.'], correct: '22 − 2 = 20 more species.', retry: 'Subtract the two values.', model: '20.'},
      {id: 'sc-pattern', title: 'Describe the pattern', intro: dune, prompt: 'What happens as distance from the sea increases?', kind: 'choice',
        choices: [['both', 'Soil organic matter and number of plant species both increase'], ['down', 'Both decrease'], ['opp', 'Organic matter increases but species decrease'], ['none', 'There is no pattern']], answer: 'both',
        hints: ['Read both columns.'], correct: 'Both organic matter (0.2% to 9.0%) and species (2 to 22) increase further from the sea, which represents older stages of succession.', retry: 'Look at both columns.', model: 'Both increase.'},
      {id: 'sc-ratio', title: 'Organic matter', intro: dune, prompt: 'How many times more organic matter is there at 600 m than at 100 m?', kind: 'number', answer: 6, tolerance: 0.001, unitLabel: 'times',
        hints: ['⟦9.0|1.5⟧.'], correct: '⟦9.0|1.5⟧ = 6 times.', retry: 'Divide the 600 m value by the 100 m value.', model: '6.'},
      {id: 'sc-explain', title: 'More species', intro: dune, prompt: 'Explain why there are more plant species further from the sea. (3 marks)', kind: 'written',
        hints: ['Link organic matter to soil and to new species.'],
        criteria: marks(['Further from the sea is older / later in succession; earlier species have died and decomposed, adding organic matter.', 'Deeper soil holds more water and mineral ions.', 'So more species with different requirements can survive / conditions are less hostile, increasing diversity.']),
        model: 'Further from the sea the dunes are older, so more plants have died and decomposed, raising soil organic matter. The soil holds more water and mineral ions, so species with different requirements can grow, increasing the number of species.'},
      {id: 'sc-evaluate', title: 'Evaluate the claim', intro: dune, prompt: 'A student concludes: “Organic matter causes the increase in plant species.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Correlation or cause?'],
        criteria: marks(['For: there is a positive correlation, and organic matter improves water and mineral retention, which is a plausible mechanism.', 'Against: the data are a correlation; other factors (age of dune, shelter from wind and salt spray) also change with distance.', 'Plants also add organic matter, so the relationship works in both directions; one transect / simulated data.'], 'Any three.'),
        model: 'There is a positive correlation, and organic matter helps soil hold water and ions, so the idea is plausible. But other factors, such as shelter from salt spray and dune age, also change with distance, and more plants themselves add organic matter. The data show a correlation, not a single cause.'}
    ]
  });
})();
