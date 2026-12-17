(function () {
  'use strict';
  const tasks = {
    'challenge-invasion': {
      route: 'challenge', kind: 'written', title: 'Distinguish growth from invasion',
      intro: '<p>In this fictional example, two tumours were removed after being observed at two visits. Tumour A doubled in size but remained localised in the tissue examined. Tumour B grew less and cells were observed invading adjacent tissue.</p>',
      prompt: 'Which observation is stronger evidence of malignancy? Explain why growth alone is insufficient.',
      hints: ['Separate how much the tumour grew from where its cells were found.'],
      criteria: 'Identify invasion by B and distinguish this from growth rate. State what the observations do and do not establish.',
      model: 'B invaded adjacent tissue, which is stronger evidence of malignancy than a change in size. A grew quickly in the period observed, but rapid growth alone does not show that a tumour has invaded or spread. The samples also do not establish whether B spread to distant sites.',
      next: 'challenge-expression'
    },
    'challenge-expression': {
      route: 'challenge', kind: 'written', title: 'Connect expression to cell division',
      intro: '<p>In a simulated comparison, cells from B have higher methylation at the promoter of a gene whose protein normally limits division. They have less of its mRNA and fewer copies of the protein per cell, compared with neighbouring cells.</p>',
      prompt: 'Explain why the observations are consistent with reduced control of division. What does the methylation result tell you about the DNA base sequence?',
      hints: ['Trace the proposed effect from promoter access to mRNA, protein and the protein’s normal role.'],
      criteria: 'Link reduced transcription to less of a protein that limits division. Distinguish promoter methylation from mutation.',
      model: 'If methylation reduces access at this promoter, transcription can decrease, giving less mRNA for translation and less protein to limit cell division. This could contribute to reduced control of division. Methylation can change gene expression without changing the DNA base sequence. The measurements do not rule out separate mutations.',
      next: 'challenge-inference'
    },
    'challenge-inference': {
      route: 'challenge', kind: 'written', title: 'Evaluate the causal claim',
      intro: '<p>In the same example, tumour B has higher promoter methylation, lower mRNA and less of the protein that normally limits division. A student says the methylation must have caused the tumour.</p>',
      prompt: 'Give two reasons why the data do not establish this claim. Identify one additional observation that would strengthen the proposed explanation.',
      hints: ['Ask when the differences arose and what other changes could affect control of division.'],
      criteria: 'Separate association from cause. Identify a relevant comparison or a time sequence, and explain what it would add.',
      model: 'The comparison was made after the tumour formed, so the order of events is unknown. Other changes, such as a separate mutation affecting division, could contribute. If earlier samples showed methylation increased before expression fell, that would support the proposed sequence. Timing alone would still not establish that methylation caused the tumour.',
      next: null
    }
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId: 'challenge-a8-cancer',
    pageHeadingId: 'cancer-evidence-heading',
    topicHref: '#topic-a8',
    storagePrefix: 'narajos.alevel.cancer-evidence.v1.',
    tasks,
    previousTask: {'challenge-expression': 'challenge-invasion', 'challenge-inference': 'challenge-expression'},
    routeInfo: {challenge: {title: 'Challenge', description: 'Weigh evidence about tumour behaviour and gene expression.', first: 'challenge-invasion'}},
    singleReteach: true,
    targetedTeaching: (_, id) => ({
      'challenge-invasion': '<p>Benign tumours remain localised. Malignant tumours invade neighbouring tissue and can spread to other sites. Growth rate varies.</p>',
      'challenge-expression': '<p>Promoter methylation can reduce transcription in some contexts. Less mRNA can lead to less protein. If the protein normally limits division, control may be reduced.</p>',
      'challenge-inference': '<p>A comparison after a change can show association. Time sequence and evidence for competing explanations help evaluate a proposed cause.</p>'
    })[id],
    reteachTarget: id => id
  });

  window.ALevelCancerEvidence = {
    mount(host, task) {
      const unmount = pilot.mount(host, {route: 'challenge', task: Object.hasOwn(tasks, task) ? task : 'challenge-invasion'});
      const nav = host.querySelector('.osm-routes');
      for (const [label, href] of [['Revise', '#lesson-a8-cancer'], ['Learn', '#catchup-a8-cancer']]) {
        const link = document.createElement('a');
        link.textContent = label;
        link.href = href;
        nav.prepend(link);
      }
      return unmount;
    }
  };
})();
