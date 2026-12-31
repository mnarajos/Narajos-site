(function () {
  'use strict';
  // Challenge routes for crosses: every route is a short chain of scaffolded steps
  // and exam-worded parts that build the multiplication of probabilities.
  const T = (title, kind, intro, prompt, answer, extra) => ({ route: 'challenge', title, kind, intro, prompt, answer, ...extra });
  const num = (title, intro, prompt, answer, tolerance, unitLabel, hints, correct, retry, model) =>
    T(title, 'number', intro, prompt, answer, { tolerance, unitLabel, hints, correct, retry, model });

  const C = window.ALevelLessonChallenges;
  // Pedigree symbols: square = male, circle = female, diamond = sex not stated; filled = has cystic fibrosis.
  const sym = (shape, x, y, filled) => {
    const f = filled ? '#5d8ab5' : '#fff', st = 'stroke="#333" stroke-width="1.8"';
    if (shape === 'sq') return `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="${f}" ${st}/>`;
    if (shape === 'ci') return `<circle cx="${x}" cy="${y}" r="14" fill="${f}" ${st}/>`;
    return `<path d="M${x} ${y - 17}L${x + 17} ${y}L${x} ${y + 17}L${x - 17} ${y}Z" fill="${f}" ${st}/>`;
  };
  const pt = (x, y, text) => `<text x="${x}" y="${y}" font-size="14" text-anchor="middle" fill="#000">${text}</text>`;
  const pl = d => `<path d="${d}" stroke="#333" stroke-width="1.6" fill="none"/>`;
  const pedigreeFig = C.figure('pedigree-cf-fig', 'Pedigree of one family. Generation I: a healthy man I-1 and a healthy woman I-2. Generation II: their daughter II-1, who has cystic fibrosis, and their son II-2, who is healthy. II-2 and his partner, who has no family history of cystic fibrosis, have a child III-1.', '35 0 300 245',
    pl('M124 40H176') + pl('M150 40V80M100 80H200M100 80V96M200 80V96') + pl('M214 110H256') + pl('M235 110V178')
    + sym('sq', 110, 40) + sym('ci', 190, 40) + sym('ci', 100, 110, true) + sym('sq', 200, 110) + sym('ci', 270, 110) + sym('di', 235, 195)
    + pt(110, 68, 'I-1') + pt(190, 68, 'I-2') + pt(100, 138, 'II-1') + pt(200, 138, 'II-2') + pt(270, 138, 'Partner') + pt(235, 228, 'III-1'),
    '', '20rem');

  const sets = {
    genterms: {
      title: 'Monohybrid crosses: probability challenge',
      description: 'Work out probabilities across more than one child.',
      stem: '<p>Phenylketonuria (PKU) is caused by a recessive allele. A healthy couple have a child with PKU. Use A for the dominant allele and a for the recessive allele.</p>',
      tasks: {
        'challenge-genotypes': T('Step 1: The parents’ genotypes', 'choice', null,
          'What are the genotypes of the two healthy parents?', 'both-Aa', {
            choices: [['both-AA', 'Both AA'], ['both-Aa', 'Both Aa'], ['mixed', 'One Aa and one aa']],
            hints: ['The child has PKU, so the child is aa. Each parent must have passed on one a allele.'],
            correct: 'The child is aa, so each parent passed on a. The parents are healthy, so each also has A: both are Aa.',
            retry: 'The child is aa, so each parent must carry an a allele. An aa parent would have PKU, but both parents are healthy.',
            model: 'The child is aa, so each parent has an a allele. Both parents are healthy, so each also has A. Both are Aa.',
            next: 'challenge-one'
          }),
        'challenge-one': num('Step 2: One child', null,
          'Both parents are Aa. What is the probability that their next child has PKU? Give a decimal.', 0.25, 0, 'probability',
          ['Draw the Punnett square for Aa × Aa.', 'One of the four boxes is aa.'],
          'Aa × Aa gives AA, Aa, Aa and aa. One of the four boxes is aa, so the probability is ¼ = 0.25.',
          'Draw the Punnett square for Aa × Aa. Count the boxes that are aa and divide by the total number of boxes.',
          'Aa × Aa gives AA, Aa, Aa, aa. P(aa) = 1/4 = 0.25.'),
        'challenge-two': num('Exam question (a): two children', null,
          'Calculate the probability that their next two children both have PKU. Show your working on paper. Give your answer as a decimal, not rounded. (2 marks)', 0.0625, 0.0005, 'probability',
          ['Each child is an independent event with the same probability.', 'To find the probability that both events happen, multiply: ¼ × ¼.'],
          'Each birth is independent, with a probability of ¼ of PKU. Both: ¼ × ¼ = 1/16 = 0.0625.',
          'Each child has a probability of 0.25. The second child is not affected by what happened to the first. To combine independent events that must both happen, multiply the probabilities.',
          'P(each child has PKU) = 1/4. The births are independent, so P(both) = 1/4 × 1/4 = 1/16 = 0.0625.'),
        'challenge-carrier': num('Step 3: A healthy child', null,
          'Their next child is healthy. Out of the healthy outcomes AA, Aa and Aa, what is the probability that this child is a carrier (Aa)? Give a decimal to 2 decimal places.', 0.67, 0.005, 'probability',
          ['The child is healthy, so the aa box is no longer possible.', 'Three outcomes are left and two are Aa.'],
          'The child is healthy, so aa is removed. Two of the three remaining outcomes are Aa: 2/3 = 0.67.',
          'Do not use ½. We know the child is healthy, so the aa outcome has gone. Count what is left: AA, Aa, Aa.',
          'Healthy outcomes are AA, Aa and Aa. P(carrier) = 2/3 = 0.67.'),
        'challenge-grandchild': num('Exam question (b): the next generation', null,
          'Their next child is healthy. When this child grows up, they have a child with a partner who is known to be a carrier of the PKU allele. Calculate the probability that this grandchild has PKU. Show your working on paper. Give your answer as a decimal to 2 decimal places. (3 marks)', 0.17, 0.005, 'probability',
          ['Two things must both be true: the healthy child is a carrier, and two carriers have an affected child.', 'Multiply 2/3 by ¼.'],
          'The healthy child is a carrier with probability 2/3. Two carriers have an affected child with probability ¼. 2/3 × 1/4 = 1/6 = 0.17.',
          'Multiply two probabilities: the healthy child is a carrier (2/3, not 1) and two carriers have an affected child (1/4).',
          'The healthy child is Aa with probability 2/3. Aa × Aa gives aa with probability 1/4. P(grandchild has PKU) = 2/3 × 1/4 = 1/6 = 0.17.'),
        'challenge-explain': T('Exam question (c): explain', 'written', null,
          'The couple say: “We have already had a child with PKU, so our next child will not have it.” Explain why they are wrong. (2 marks)', null, {
            hints: ['Does the first child change the gametes for the next one?'],
            criteria: '<p>Mark points:</p><ul><li>Which gametes fuse is random / each child is an independent event.</li><li>So the probability of PKU is still ¼ (0.25) for each child.</li></ul>',
            model: 'Which egg and sperm fuse is random each time, so each child is an independent event. The probability of PKU is still ¼ for every child, whatever happened before.'
          }),
      },
      order: ['challenge-genotypes', 'challenge-one', 'challenge-two', 'challenge-carrier', 'challenge-grandchild', 'challenge-explain'],
      teaching: {
        'challenge-genotypes': '<p>A recessive phenotype needs two recessive alleles. A child with PKU is aa, so each parent passed on a. A healthy parent also has A, so the parents are Aa.</p>',
        'challenge-one': '<p>Draw the Punnett square for Aa × Aa. Each box has a probability of ¼, so one aa box means a probability of ¼ for each child.</p>',
        'challenge-two': '<p>Each child is an independent event. Multiply the probabilities when two independent events must both happen.</p>',
        'challenge-carrier': '<p>If you are told a child is healthy, remove the aa box from the Punnett square. Count the outcomes that are left: the denominator is 3, not 4.</p>',
        'challenge-grandchild': '<p>Use the multiplication of probabilities for events that must both happen: the healthy child is a carrier (2/3) and then two carriers have an affected child (1/4).</p>'
      }
    },
    pedigree: {
      title: 'Pedigrees: carrier probability challenge',
      description: 'Work out the chance that a child is affected from a family history.',
      stem: '<p>Cystic fibrosis is caused by a recessive allele. The pedigree shows one family; shaded symbols show people who have cystic fibrosis. The partner of II-2 has no family history of cystic fibrosis. In the population, 1 in 25 people is a carrier.</p>' + pedigreeFig,
      tasks: {
        'challenge-parents': T('Step 1: Parents of an affected child', 'choice', null,
          'What are the genotypes of I-1 and I-2?', 'both-Aa', {
            choices: [['both-AA', 'Both AA'], ['both-Aa', 'Both Aa'], ['mixed', 'One AA and one Aa']],
            hints: ['II-1 has cystic fibrosis, so II-1 is aa. Each parent passed on a.'],
            correct: 'II-1 is aa, so each parent passed on a. I-1 and I-2 are healthy, so both are Aa.',
            retry: 'II-1 is aa. Each parent must have an a allele. They are healthy, so each also has A.',
            model: 'II-1 is aa, so each parent has an a allele. Both are healthy, so both are Aa.',
            next: 'challenge-sibling'
          }),
        'challenge-sibling': num('Exam question (a): the healthy sibling', null,
          'Calculate the probability that II-2 is a carrier. Show your working on paper. Give your answer as a decimal to 2 decimal places. (2 marks)', 0.67, 0.005, 'probability',
          ['Two Aa parents have children AA, Aa, Aa and aa. II-2 is healthy.', 'Remove the aa box. Two of the three outcomes left are Aa.'],
          'Aa × Aa gives AA, Aa, Aa and aa. II-2 is healthy, so aa is removed: 2 of the 3 remaining outcomes are Aa, 2/3 = 0.67.',
          'II-2 is healthy, so aa is not possible. Of AA, Aa and Aa, count how many are carriers. Do not use ½.',
          'Aa × Aa: AA, Aa, Aa, aa. II-2 is healthy, so not aa. P(carrier) = 2/3 = 0.67.'),
        'challenge-partner': num('Step 2: The partner', null,
          'The partner has no family history, so treat them as a random member of the population, where 1 in 25 people is a carrier. Write this probability as a decimal.', 0.04, 0, 'probability',
          ['Divide 1 by 25.', '⟦1|25⟧ = 0.04.'],
          '1 in 25 means ⟦1|25⟧ = 0.04.',
          'Divide 1 by 25. Check by multiplying your answer by 25: you should get 1.',
          '1 in 25 = ⟦1|25⟧ = 0.04.'),
        'challenge-two-carriers': num('Step 3: Two carriers', null,
          'Both parents of a child are carriers (Aa). What is the probability that the child has cystic fibrosis? Give a decimal.', 0.25, 0, 'probability',
          ['Draw the Punnett square for Aa × Aa.', 'One of the four boxes is aa.'],
          'Aa × Aa gives AA, Aa, Aa and aa, so P(aa) = ¼ = 0.25.',
          'Draw the Punnett square for Aa × Aa. One box in four is aa.',
          'Aa × Aa: P(aa) = 1/4 = 0.25.'),
        'challenge-family-child': num('Exam question (b): the next generation', null,
          'Calculate the probability that the child of II-2 and the partner has cystic fibrosis. Show your working on paper. Give your answer as a decimal to 2 significant figures. (4 marks)', 0.0067, 0.0003, 'probability',
          ['Three things must all be true: II-2 is a carrier, the partner is a carrier, and the child inherits a from both.', 'Multiply the three probabilities you have found: 2/3 × 0.04 × ¼.'],
          'II-2 is a carrier with probability 2/3. The partner is a carrier with probability 0.04. Two carriers have an affected child with probability ¼. 2/3 × 0.04 × 1/4 = 0.0067, about 1 in 150.',
          'Multiply three probabilities: II-2 is a carrier (2/3, not 1), the partner is a carrier (0.04) and two carriers have an affected child (¼).',
          'P(II-2 is Aa) = 2/3. P(partner is Aa) = 1/25. P(aa from Aa × Aa) = 1/4. Probability = 2/3 × 1/25 × 1/4 = 1/150 = 0.0067.'),
        'challenge-family-explain': T('Exam question (c): explain', 'written', null,
          'Explain why the probability that II-2 is a carrier is 2/3, not 1/2. (2 marks)', null, {
            hints: ['Which outcome from Aa × Aa can II-2 not have?'],
            criteria: '<p>Mark points:</p><ul><li>II-2 is healthy, so II-2 cannot be aa / the aa outcome is removed.</li><li>Of the three remaining outcomes (AA, Aa, Aa), two are Aa.</li></ul>',
            model: 'II-2 does not have cystic fibrosis, so the aa outcome is not possible. Of the remaining outcomes AA, Aa and Aa, two are carriers, so the probability is 2/3.'
          }),
      },
      order: ['challenge-parents', 'challenge-sibling', 'challenge-partner', 'challenge-two-carriers', 'challenge-family-child', 'challenge-family-explain'],
      teaching: {
        'challenge-parents': '<p>Two healthy parents with an affected child are both carriers. The child is aa, so each parent passed on a. Healthy parents also have A.</p>',
        'challenge-sibling': '<p>A healthy child of two carriers can be AA, Aa or Aa. The aa outcome is removed because we know the person is healthy, so the denominator is 3, not 4.</p>',
        'challenge-partner': '<p>When a family history is not known, use the frequency of carriers in the population. A frequency of 1 in 25 is ⟦1|25⟧ as a decimal.</p>',
        'challenge-two-carriers': '<p>Two carriers (Aa × Aa) have a ¼ probability of an affected child at each pregnancy.</p>',
        'challenge-family-child': '<p>The events must all happen, so multiply: the first person is a carrier, the partner is a carrier, and the child inherits a from both.</p>'
      }
    },
    dihybrid: {
      title: 'Dihybrid crosses: product rule challenge',
      description: 'Use probabilities for each gene instead of a 16-box square.',
      stem: '<p>In pea plants, round seeds (R) are dominant to wrinkled seeds (r), and yellow seeds (Y) are dominant to green seeds (y). The two genes are on different chromosomes. A plant with genotype RrYy is crossed with a plant with genotype Rryy.</p>',
      tasks: {
        'challenge-shape': num('Step 1: Seed shape alone', null,
          'Look at the shape gene only: Rr × Rr. What is the probability that an offspring has round seeds? Give a decimal.', 0.75, 0, 'probability',
          ['Draw a Punnett square for Rr × Rr. Round is RR or Rr.', '3 of the 4 boxes have at least one R.'],
          'Rr × Rr gives RR, Rr, Rr and rr. Round is RR or Rr: 3 of 4 boxes, ¾ = 0.75.',
          'Round is dominant, so RR and Rr are both round. Count the boxes with at least one R.',
          'Rr × Rr: RR, Rr, Rr, rr. P(round) = 3/4 = 0.75.'),
        'challenge-colour': num('Step 2: Seed colour alone', null,
          'Look at the colour gene only: Yy × yy. What is the probability that an offspring has yellow seeds? Give a decimal.', 0.5, 0, 'probability',
          ['Draw a Punnett square for Yy × yy.', 'Half of the offspring are Yy.'],
          'Yy × yy gives Yy, Yy, yy and yy. Yellow is Yy: 2 of 4 boxes, ½ = 0.5.',
          'The yy parent can only give y. An offspring is yellow only if it also receives Y from the Yy parent.',
          'Yy × yy: Yy, Yy, yy, yy. P(yellow) = 2/4 = 0.5.'),
        'challenge-why': T('Step 3: Why multiply?', 'choice', null,
          'The probability of round and yellow is the probability of round multiplied by the probability of yellow. Why can the two probabilities be multiplied?', 'independent', {
            choices: [['independent', 'The genes are on different chromosomes, so the alleles assort independently'], ['same', 'The two genes have the same dominant allele'], ['sum', 'Probabilities of two phenotypes are always multiplied']],
            hints: ['Think about how the alleles of two genes on different chromosomes are separated in meiosis.'],
            correct: 'The genes are on different chromosomes, so the alleles of one gene assort independently of the alleles of the other. The probability of one outcome does not change the probability of the other.',
            retry: 'We can multiply because the two outcomes do not affect each other. This is true when the genes assort independently, which happens when they are on different chromosomes.',
            model: 'The genes are on different chromosomes, so they assort independently in meiosis. Independent events that must both happen have probabilities that are multiplied.'
          }),
        'challenge-both': num('Exam question (a): two traits', null,
          'Calculate the probability that an offspring has round yellow seeds. Show your working on paper. Give your answer as a decimal. (3 marks)', 0.375, 0.0005, 'probability',
          ['The genes assort independently, so multiply the probability for each gene.', 'You found ¾ for round and ½ for yellow.'],
          'The genes are unlinked, so P(round and yellow) = ¾ × ½ = 3/8 = 0.375.',
          'Multiply the probability of round (0.75) by the probability of yellow (0.5).',
          'P(round) = 3/4. P(yellow) = 1/2. Unlinked genes assort independently, so P(round and yellow) = 3/4 × 1/2 = 3/8 = 0.375.'),
        'challenge-count': num('Exam question (b): a number of offspring', null,
          'The cross produces 160 offspring. Calculate the number expected to have wrinkled green seeds. Show your working on paper. (3 marks)', 20, 0, 'offspring',
          ['Find the probability of wrinkled (rr) and the probability of green (yy), then multiply them.', 'rr from Rr × Rr is ¼. yy from Yy × yy is ½. Then multiply by 160.'],
          'P(wrinkled) = ¼ and P(green) = ½, so P(wrinkled green) = 1/8. Then 1/8 × 160 = 20 offspring.',
          'Find the probability for each gene separately (wrinkled is rr; green is yy), multiply them, then multiply by 160.',
          'From Rr × Rr: P(rr) = 1/4. From Yy × yy: P(yy) = 1/2. P(rryy) = 1/4 × 1/2 = 1/8. 1/8 × 160 = 20 offspring.'),
        'challenge-ratio-explain': T('Exam question (c): explain', 'written', null,
          'When the cross was carried out, 26 of the 160 offspring had wrinkled green seeds instead of the expected 20. Suggest why the observed number differs from the expected number. (2 marks)', null, {
            hints: ['Is fertilisation random?'],
            criteria: '<p>Mark points:</p><ul><li>Fertilisation / which gametes fuse is random.</li><li>So observed numbers vary by chance from expected ratios, especially in small samples.</li></ul>',
            model: 'Which gametes fuse at fertilisation is random, so observed numbers differ by chance from the expected ratio. Chance is one possible explanation for the difference of six offspring.'
          }),
      },
      order: ['challenge-shape', 'challenge-colour', 'challenge-why', 'challenge-both', 'challenge-count', 'challenge-ratio-explain'],
      teaching: {
        'challenge-shape': '<p>Take one gene at a time. Rr × Rr gives RR, Rr, Rr and rr. Round seeds need at least one R, so three of the four boxes are round.</p>',
        'challenge-colour': '<p>Take one gene at a time. Yy × yy gives Yy, Yy, yy and yy. Yellow needs a Y allele, which comes only from the Yy parent.</p>',
        'challenge-why': '<p>Genes on different chromosomes assort independently, so the outcome for one gene tells you nothing about the other. You can then multiply the probabilities.</p>',
        'challenge-both': '<p>This is quicker than drawing a 16-box square. Find the probability for each gene, then multiply them.</p>',
        'challenge-count': '<p>Expected number = probability × total offspring. Find the probability for wrinkled and for green separately, multiply them, and then multiply by 160.</p>'
      }
    }
  };

  const pilots = {};
  for (const [concept, set] of Object.entries(sets)) {
    set.order.forEach((id, i) => { set.tasks[id].next = set.order[i + 1] || null; });
    const previous = Object.fromEntries(set.order.slice(1).map((id, i) => [id, set.order[i]]));
    for (const id of set.order) set.tasks[id].intro = set.stem + (set.tasks[id].intro || '');
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId: 'challenge-a7-' + concept, pageHeadingId: 'cross-challenge-heading', topicHref: '#topic-a7',
      storagePrefix: 'narajos.alevel.cross-challenge.' + concept + '.v1.', tasks: set.tasks, previousTask: previous,
      routeInfo: { challenge: { title: 'Challenge', description: set.description, first: set.order[0] } },
      singleReteach: true, targetedTeaching: (route, id) => set.teaching[id] || '', reteachTarget: () => set.order[0]
    });
  }
  window.ALevelCrossChallenge = {
    title(concept) { return sets[concept]?.title || ''; },
    mount(host, options = {}) {
      const concept = Object.hasOwn(sets, options.concept) ? options.concept : 'genterms';
      const set = sets[concept];
      const task = Object.hasOwn(set.tasks, options.task) ? options.task : set.order[0];
      const unmount = pilots[concept].mount(host, { ...options, route: 'challenge', task });
      const nav = host.querySelector('.osm-routes');
      if (nav) {
        const learn = document.createElement('a');
        learn.href = '#catchup-a7-' + concept;
        learn.textContent = 'Learn';
        const revise = document.createElement('a');
        revise.href = '#lesson-a7-' + concept;
        revise.textContent = 'Revise';
        nav.prepend(revise);
        nav.prepend(learn);
      }
      return unmount;
    }
  };
})();
