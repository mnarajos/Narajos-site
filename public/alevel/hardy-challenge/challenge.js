(function () {
  'use strict';
  const stem = '<p>Cystic fibrosis is caused by a recessive allele. It affects 1 in 2500 babies born in the UK. Assume that the UK population is in Hardy–Weinberg equilibrium.</p>';
  const school = '<p>A school has 1710 students.</p>';
  const T = (title, kind, intro, prompt, answer, tolerance, unitLabel, hints, correct, retry, model, next, extra = {}) =>
    ({ route: 'challenge', title, kind, intro, prompt, answer, tolerance, unitLabel, hints, correct, retry, model, next, ...extra });
  const tasks = {
    'challenge-decimal': T('Step 1: Write the frequency as a decimal', 'number', stem,
      'Cystic fibrosis only shows in homozygous recessive babies (aa). Write 1 in 2500 as a decimal. This is the frequency of aa, which is q².',
      0.0004, 0, 'q²',
      ['Divide 1 by 2500.', 'Between 1 ÷ 1000 and 1 ÷ 10000, where should the result lie?'],
      '1 ÷ 2500 = 0.0004, so q² = 0.0004.',
      'Divide 1 by 2500. If you got 0.04, check how many zeros you need: 1 ÷ 100 is 0.01, 1 ÷ 1000 is 0.001, so 1 ÷ 2500 is smaller still.',
      '1 in 2500 = 1 ÷ 2500 = 0.0004. Babies with cystic fibrosis are aa, so q² = 0.0004.', 'challenge-cases'),
    'challenge-cases': T('Exam question (a): expected cases', 'number', stem + school,
      'Calculate the number of students in the school you would expect to have cystic fibrosis. Show your working on paper. Give your answer to the nearest whole number. (2 marks)',
      1, 0, 'students',
      ['Students with cystic fibrosis are aa. You found their frequency in Step 1.', 'Multiply the frequency of aa (0.0004) by the number of students.'],
      '0.0004 × 1710 = 0.684. To the nearest whole number, about 1 student is expected.',
      'The frequency of aa is 0.0004, which is the fraction of the population with cystic fibrosis. Multiply it by 1710, then round to the nearest whole number.',
      'q² = 0.0004. Expected number = 0.0004 × 1710 = 0.684, so about 1 student.', 'challenge-q'),
    'challenge-q': T('Step 2: Find q', 'number', stem,
      'q² = 0.0004. What is q, the frequency of the recessive allele?',
      0.02, 0, 'frequency',
      ['q is the number that gives 0.0004 when it is multiplied by itself.', 'Which operation reverses squaring? Check your result by squaring it.'],
      'q = √0.0004 = 0.02, because 0.02 × 0.02 = 0.0004.',
      'Take the square root of 0.0004. If you got 0.2, check: 0.2 × 0.2 = 0.04, which is too big. If you got 0.0002, you divided by 2 instead of taking the square root.',
      'q = √0.0004 = 0.02.', 'challenge-carriers'),
    'challenge-carriers': T('Exam question (b): expected carriers', 'number', stem + school,
      'Calculate the number of students in the school you would expect to be carriers of the cystic fibrosis allele. Show your working on paper. Give your answer to the nearest whole number. (3 marks)',
      67, 0, 'students',
      ['Carriers are heterozygous (Aa), so their frequency is 2pq. You know q = 0.02. Find p first.', 'How can you find p from q, then use 2pq and the school size?'],
      'p = 0.98, so 2pq = 2 × 0.98 × 0.02 = 0.0392. Then 0.0392 × 1710 = 67.0, so about 67 students are carriers.',
      'Which genotype represents a carrier, and how can its frequency be scaled to the school population?',
      'q = 0.02, so p = 0.98. 2pq = 2 × 0.98 × 0.02 = 0.0392. 0.0392 × 1710 = 67 students.', 'challenge-student'),
    'challenge-student': T('Step 3: Is the student a carrier?', 'number',
      '<p>A male student is healthy. Both of his parents are heterozygous (Aa) for the cystic fibrosis allele. Two Aa parents can have children AA, Aa, Aa or aa.</p>',
      'The student is healthy, so he is not aa. What is the probability that he is a carrier (Aa)? Give your answer as a decimal to 2 decimal places.',
      0.67, 0.005, 'probability',
      ['List the four possible children: AA, Aa, Aa, aa. Cross out the one that would have cystic fibrosis.', 'Among outcomes compatible with being healthy, what fraction are carriers?'],
      'Of the three healthy outcomes (AA, Aa, Aa), two are carriers, so the probability is 2/3 = 0.67.',
      'A healthy child cannot be aa. Among the remaining outcomes, which are carriers?',
      'Two Aa parents: AA, Aa, Aa, aa. He is healthy, so not aa. Probability of Aa = 2/3 = 0.67.', 'challenge-partner'),
    'challenge-partner': T('Step 4: Is his partner a carrier?', 'number', stem,
      'His partner is healthy and has no known family history of cystic fibrosis. For this estimate, approximate her carrier probability by the population carrier frequency. What is that probability? Give your answer as a decimal to 3 decimal places.',
      0.039, 0.0005, 'probability',
      ['Estimate her carrier probability using the frequency of heterozygotes in the population.', 'How can you find the heterozygote frequency from p and q?'],
      'Approximating with the population carrier frequency gives 2pq = 0.0392, or 0.039 to 3 decimal places. For a randomly selected unaffected person, the exact conditional probability is 2pq ÷ (1 − q²), which rounds to the same value here.',
      'Is q an allele frequency or a genotype frequency? Which genotype describes a carrier?',
      'Using the population frequency as an approximation gives 2pq = 0.0392, or 0.039 to 3 decimal places. The exact probability for a randomly selected unaffected person is 2pq ÷ (1 − q²).', 'challenge-child'),
    'challenge-child': T('Exam question (c): probability for a child', 'number', stem,
      'A male student is healthy. Both of his parents are heterozygous for the cystic fibrosis allele. His partner is also healthy, and there is no known family history of cystic fibrosis in her family. For this estimate, approximate her carrier probability by the population carrier frequency. Calculate the probability that their first child will have cystic fibrosis. Show your working on paper. Give your answer as a decimal to 2 significant figures. (4 marks)',
      0.0065, 0.0003, 'probability',
      ['Multiply three probabilities: he is a carrier, she is a carrier, and two carriers have an affected child. You found the first two in Steps 3 and 4; two carriers have an affected child with probability ¼.', 'How do you combine the three probabilities, and when should you round?'],
      'He is a carrier with probability 2/3. Approximate her carrier probability by 2pq = 0.0392. Two carriers have an affected child with probability 1/4. 2/3 × 0.0392 × 1/4 = 0.0065, about 1 in 153.',
      'Which three probabilities must be combined? Is the student certainly a carrier?',
      'He is a carrier: 2/3. Approximate her carrier probability by 2pq = 0.0392. Two carriers have an affected child: 1/4. Probability = 2/3 × 0.0392 × 1/4 = 0.0065 (about 1 in 153).', 'challenge-assume'),
    'challenge-assume': T('Exam question (d): the assumptions', 'written', stem + school,
      'Suggest two reasons why the number of carriers in the school might be different from your estimate of 67. (2 marks)',
      null, null, null,
      ['The Hardy–Weinberg principle only applies if certain conditions are met. Is a school a random sample of the UK?'],
      null, null,
      'The school is not a random sample of the UK population, and carrier frequency varies between populations. The Hardy–Weinberg principle assumes a large population with random mating, no migration, no mutation and no selection, which may not all be true. The estimate is also an expected value, so chance affects the actual number.', null,
      { criteria: '<p>Mark points:</p><ul><li>The school population may not be representative of the UK / carrier frequency differs between ethnic or regional groups.</li><li>The population may not meet Hardy–Weinberg conditions: non-random mating, migration, mutation or selection.</li><li>Chance: 67 is an expected value, so the actual number will vary.</li></ul><p>Any two.</p>' }),
    'challenge-offspring': T('Extra practice: two carriers', 'number',
      '<p>Both parents of a child are heterozygous (Aa) for the cystic fibrosis allele.</p>',
      'What is the probability that their child has cystic fibrosis? Give your answer as a decimal.',
      0.25, 0, 'probability',
      ['The child needs to receive the recessive allele a from both parents.', 'What is the chance that each parent passes on a, and how do the chances combine?'],
      'The child must receive a from both parents: 1/2 × 1/2 = 1/4 = 0.25.',
      'Draw the Punnett square for Aa × Aa. One of the four outcomes is aa.',
      'Aa × Aa gives AA, Aa, Aa, aa, so the probability of aa is 1/4 = 0.25.', 'challenge-child')
  };
  const order = Object.keys(tasks);
  const previous = Object.fromEntries(order.slice(1).map((id, i) => [id, order[i]]));
  previous['challenge-offspring'] = 'challenge-partner';
  const teaching = {
    'challenge-decimal': '<p>A frequency is a fraction of the population written as a decimal. 1 in 2500 means 1 ÷ 2500. Only aa babies have cystic fibrosis, and the frequency of aa is q².</p>',
    'challenge-cases': '<p>To turn a frequency into a number of people, multiply the frequency by the number of people. A result below 1 is an expected value, so it can be rounded.</p>',
    'challenge-q': '<p>q² is the frequency of aa. Take the square root to find q, the frequency of the recessive allele.</p>',
    'challenge-carriers': '<p>Use p + q = 1 to find p. Carriers are heterozygous (Aa), so their frequency is 2pq. Multiply the frequency by the number of students.</p>',
    'challenge-student': '<p>A cross between two heterozygotes gives AA, Aa, Aa and aa. If you are told the child is healthy, remove aa. Count the outcomes that are left.</p>',
    'challenge-partner': '<p>For this estimate use the population carrier frequency, 2pq. For a randomly selected unaffected person, the exact conditional probability is 2pq ÷ (1 − q²); the approximation rounds to the same value here.</p>',
    'challenge-offspring': '<p>A heterozygous parent passes on each allele with probability 1/2. For an aa child, both parents must pass on a: multiply 1/2 × 1/2.</p>',
    'challenge-child': '<p>The events happen one after the other, and each must happen. To combine independent probabilities, multiply them: he is a carrier × she is a carrier × the child inherits a from both.</p>'
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId: 'challenge-a7-hardy', pageHeadingId: 'hardy-challenge-heading', topicHref: '#topic-a7',
    storagePrefix: 'narajos.alevel.hardy-challenge.v1.', tasks, previousTask: previous,
    routeInfo: { challenge: { title: 'Challenge', description: 'Combine Hardy–Weinberg with probability.', first: 'challenge-decimal' } },
    singleReteach: true, targetedTeaching: (route, id) => teaching[id] || '', reteachTarget: () => 'challenge-decimal'
  });
  window.ALevelHardyChallenge = {
    mount(host, options = {}) {
      const task = Object.hasOwn(tasks, options.task) ? options.task : 'challenge-decimal';
      const unmount = pilot.mount(host, { ...options, route: 'challenge', task });
      const nav = host.querySelector('.osm-routes');
      if (nav) {
        const learn = document.createElement('a');
        learn.href = '#catchup-a7-hardy';
        learn.textContent = 'Learn';
        const revise = document.createElement('a');
        revise.href = '#lesson-a7-hardy';
        revise.textContent = 'Revise';
        nav.prepend(revise);
        nav.prepend(learn);
      }
      return unmount;
    }
  };
})();
