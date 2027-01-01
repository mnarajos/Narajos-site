(function () {
  'use strict';
  const evidence = `<p>In this simulated study, the same 60 living cells are tracked as they develop. At the start, none has detectable muscle protein M. Later, 36 contain M and 24 do not. Of the 36 with M, 21 shorten when stimulated. None of the 24 without M shortens.</p>`;
  const tasks = {
    'challenge-expression': {
      teaching: "<ul><li>Genes contain information used to make polypeptides.</li><li>A DNA sequence and the amount of a protein are different measurements. Ribosomes use mRNA when making a polypeptide.</li></ul>",
      route: 'challenge', title: 'Explain the new protein', kind: 'written', intro: evidence,
      prompt: 'Explain how M can appear in a cell without a change in its DNA base sequence.',
      hints: ['Separate the information in DNA from which genes are used and what ribosomes translate.'],
      criteria: 'Distinguish gene expression from mutation. Connect transcription of DNA to translation of mRNA.',
      model: 'The cells can contain the same gene for M even when the protein is undetectable. Increased expression could involve more transcription of the gene into mRNA, followed by translation of that mRNA at ribosomes. The result does not identify which step changed.',
      next: 'challenge-function'
    },
    'challenge-function': {
      teaching: "<ul><li>A percentage compares a count with the relevant group. For example, four out of ten is 40%.</li><li>A marker describes a measurable feature; a functional test measures something a cell does.</li></ul>",
      route: 'challenge', title: 'Use two kinds of evidence', kind: 'written', intro: evidence,
      prompt: 'Calculate the percentage of cells containing M that shortened. Explain why the claim “every cell containing M functions like a muscle cell” is too strong.',
      hints: ['Only cells containing M belong in the denominator. What did the other cells in that group do?'],
      criteria: 'Use 21 out of 36. Distinguish detection of a marker protein from an observed function.',
      model: '⟦21|36⟧ × 100% = 58.3% (to one decimal place). Shortening provides evidence of a muscle-like function under these conditions. The other 15 cells with M did not shorten in this test. M is evidence of one feature, and even shortening does not establish all the properties of a mature muscle cell.',
      next: 'challenge-potency'
    },
    'challenge-potency': {
      teaching: "<ul><li>Potency describes the range of cell types a cell can give rise to.</li><li>Distinguish an observed outcome from a broader claim about all possible outcomes.</li></ul>",
      route: 'challenge', title: 'Judge the claim about potency', kind: 'written', intro: evidence,
      prompt: 'A student concludes that the starting cells were pluripotent. What does the evidence support, and what observation would give stronger evidence about the range of possible cell types?',
      hints: ['How many different specialised cell types do the observations support? What does pluripotent mean?'],
      criteria: 'Limit the conclusion to evidence for muscle-like differentiation. Explain what additional, distinct outcomes would strengthen evidence for broader potential.',
      model: 'Some tracked cells acquired the muscle marker and displayed a muscle-like function. That supports differentiation in one direction. Pluripotency means the ability to form any adult cell type. Evidence of multiple distinct lineages and appropriate functions from the same starting cell type would strengthen a claim of broader potency. A single lineage, or an unidentified mixture of starting cells, cannot establish pluripotency.',
      next: null
    }
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId: 'challenge-a8-stemcells',
    pageHeadingId: 'stem-cell-evidence-heading',
    topicHref: '/ocr-biology-a/module2/stem-cells/',
    storagePrefix: 'narajos.ocr-a.biology.stem-cells.evidence.v1.',
    tasks,
    previousTask: {'challenge-function': 'challenge-expression', 'challenge-potency': 'challenge-function'},
    routeInfo: {challenge: {title: 'Challenge', description: 'Use evidence about expression and cell function.', first: 'challenge-expression'}},
    singleReteach: true,
    targetedTeaching: (_, id) => ({
      'challenge-expression': '<p>Transcription makes RNA from a DNA template. Translation uses mRNA to make a polypeptide. During specialisation, cells can change which genes are expressed without a change in their DNA sequence.</p>',
      'challenge-function': '<p>A proportion compares the count with the size of the relevant group. A cell marker describes a feature, while a functional test measures something the cell does.</p>',
      'challenge-potency': '<p>Potency describes the range of cell types a cell can give rise to. Pluripotent cells can give rise to any adult cell type. Evidence for one specialised outcome cannot establish that range.</p>'
    })[id],
    reteachTarget: id => id
  });

  window.OcrStemCellEvidence = {
    mount(host, task) {
      const unmount = pilot.mount(host, {route: 'challenge', task: Object.hasOwn(tasks, task) ? task : 'challenge-expression'});
      const nav = host.querySelector('.osm-routes');
      for (const [label, href] of [['Revise', '/ocr-biology-a/cells/revise/?lesson=stem-cells#lesson-a8-stemcells'], ['Learn', '/ocr-biology-a/module2/stem-cells/']]) {
        const link = document.createElement('a');
        link.textContent = label;
        link.href = href;
        nav.prepend(link);
      }
      return unmount;
    }
  };
})();
