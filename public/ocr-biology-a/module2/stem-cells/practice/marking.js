/* Stem cells and cell specialisation: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  var FORMS = {
    totipotent: 'Any type of body cell and the cells of the placenta',
    pluripotent: 'Any type of body cell, but not the cells of the placenta',
    multipotent: 'Several types of blood cell only',
    unipotent: 'Heart muscle cells only'
  };
  // Living cells and cells with protein N in groups A and B; the type of stem cells P to S.
  var SETS = {
    A: { a: [80, 48], b: [120, 54], types: ['totipotent', 'pluripotent', 'multipotent', 'unipotent'] },
    B: { a: [90, 63], b: [150, 75], types: ['unipotent', 'totipotent', 'pluripotent', 'multipotent'] },
    C: { a: [60, 39], b: [140, 56], types: ['multipotent', 'unipotent', 'totipotent', 'pluripotent'] }
  };
  function derive(set) {
    var s = SETS[set], v = {
      aAll: String(s.a[0]), aN: String(s.a[1]), bAll: String(s.b[0]), bN: String(s.b[1]),
      aPct: String(s.a[1] / s.a[0] * 100), bPct: String(s.b[1] / s.b[0] * 100)
    };
    ['P', 'Q', 'R', 'S'].forEach(function (k, i) { v['type' + k] = s.types[i]; v['forms' + k] = FORMS[s.types[i]]; });
    return v;
  }
  var stem = { href: '/ocr-biology-a/module2/stem-cells/', label: 'Learn: totipotency and stem cells' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/stem-cell-evidence',
    title: 'Stem cells and cell specialisation',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: stem,
    back: { href: '/ocr-biology-a/module2/stem-cells/', label: 'Return to Totipotency and stem cells' },
    next: { practice: { href: '/ocr-biology-a/module2/stem-cells/evidence/', label: 'Challenge: stem cells' } },
    questions: [
      { n: 1, model: [
        'Group A: ⟦{aN}|{aAll}⟧ × 100% = **{aPct}%**',
        'Group B: ⟦{bN}|{bAll}⟧ × 100% = **{bPct}%**',
        'Group B had **more living cells in total**. Group A had the **higher percentage** of cells with protein N. Protein N alone does not establish that a cell is a nerve cell or when it changed.',
        'Group A may have had **more cells with protein N at the start**.',
        'Cells with protein N may have **divided more** in group A.',
        'The scientists could **count the cells with protein N at the start** as well.'
      ], parts: [
        { id: '1a', marks: 2, points: ['A: {aPct} (%)', 'B: {bPct} (%)'] },
        { id: '1b', marks: 2, any: 'any two', points: [
          'Group B had more living cells in total',
          'Group A had the higher percentage of cells with protein N',
          'Protein N alone does not prove a cell is a nerve cell',
          'The number of cells with protein N at the start was not measured'
        ] },
        { id: '1c', marks: 2, any: 'any two', points: [
          'Group A may have had more cells with protein N at the start',
          'Cells with protein N may have divided more in group A',
          'Cells with protein N may have survived better in group A',
          'Protein N alone does not prove a cell is a nerve cell'
        ] },
        { id: '1d', marks: 1, any: 'any one', points: [
          'Count the cells with protein N at the start as well',
          'Follow individual cells over time'
        ] }
      ] },
      { n: 2, model: [
        'All the cells have **the gene for protein N**.',
        'For example, the gene may be **transcribed to mRNA only in some cells**.',
        'In these cells, the **mRNA is translated** to make protein N.'
      ], parts: [
        { id: '2', marks: 3, ask: 'The first sentence rules out one answer: the cells do not have different genes. Suggest how expression of the same gene could differ between cells.', points: [
          'All the cells have the gene for protein N',
          { short: 'The gene may be transcribed (to mRNA) only in some cells', small: 'This is one possible explanation; regulation can also occur at other stages.' },
          'The mRNA is translated to make protein N'
        ] }
      ] },
      { n: 3, model: [
        'P is **{typeP}**, Q is **{typeQ}**, R is **{typeR}** and S is **{typeS}**.',
        'T formed one type of cell **under these conditions**.',
        'T **may form other types of cell under different conditions**, so the results do not show that T are unipotent.'
      ], parts: [
        { id: '3a', marks: 4, points: ['P: {typeP}', 'Q: {typeQ}', 'R: {typeR}', 'S: {typeS}'] },
        { id: '3b', marks: 2, points: [
          'T formed one type of cell under these conditions only',
          'T may form other types of cell under different conditions'
        ] }
      ] },
      { n: 4, model: [
        'iPS cells are produced from **adult somatic (body) cells**, using **transcription factors**.',
        'iPS cells **divide** and then **differentiate into heart muscle cells** (cardiomyocytes).',
        'The cells have the **patient’s own antigens**, so they are **less likely to be rejected** by the immune system.',
        'The iPS cells may **divide out of control**. This could form a **tumour**.'
      ], parts: [
        { id: '4a', marks: 2, points: ['From adult somatic (body) cells', 'Using (protein) transcription factors'] },
        { id: '4b', marks: 2, points: [
          'iPS cells divide',
          { short: 'iPS cells differentiate (or specialise) into heart muscle cells (cardiomyocytes)', small: 'Accept: other types of heart cell.' }
        ] },
        { id: '4c', marks: 2, points: [
          'The cells have the patient’s own antigens',
          'So they are less likely to be rejected (by the immune system)'
        ] },
        { id: '4d', marks: 2, points: ['The cells may divide out of control', 'This could form a tumour (or cancer)'] }
      ] }
    ]
  };
})();
