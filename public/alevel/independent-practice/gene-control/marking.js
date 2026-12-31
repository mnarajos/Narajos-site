/* Control of gene expression: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // mRNA from gene P with no oestrogen, with oestrogen, with oestrogen and drug T;
  // receptor protein before and 48 hours after siRNA.
  var SETS = {
    A: { m: [12, 84, 18], r: [250, 55] },
    B: { m: [15, 96, 20], r: [240, 60] },
    C: { m: [16, 120, 22], r: [300, 54] }
  };
  function derive(set) {
    var s = SETS[set], m = s.m, r = s.r;
    return {
      m0: String(m[0]), m1: String(m[1]), mT: String(m[2]), mDiff: String(m[1] - m[0]),
      inc: String(Math.round((m[1] - m[0]) / m[0] * 100)), wrongInc: String(Math.round(m[1] / m[0] * 100)),
      r0: String(r[0]), r1: String(r[1]), rDiff: String(r[0] - r[1]),
      dec: String(Math.round((r[0] - r[1]) / r[0] * 100)), wrongDec: String(Math.round(r[1] / r[0] * 100))
    };
  }
  var transfac = { href: '/alevel/#catchup-a8-transfac', label: 'Learn: transcription factors and oestrogen' };
  var epigen = { href: '/alevel/#catchup-a8-epigen', label: 'Learn: epigenetics' };
  var rnai = { href: '/alevel/#catchup-a8-rnai', label: 'Learn: RNA interference' };

  window.NARAJOS_IP = {
    id: 'alevel/gene-control',
    title: 'Control of gene expression',
    time: 'about 40 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: transfac,
    back: { href: '/alevel/#topic-a8', label: 'Return to Topic 8: Gene expression & technologies' },
    next: { practice: { href: '/alevel/independent-practice/recombinant-dna/', label: 'Independent Practice: recombinant DNA and PCR' } },
    questions: [
      { n: 1, model: [
        'Oestrogen is **lipid soluble**, so it **diffuses through the phospholipid bilayer**.',
        'Oestrogen **binds to a receptor** on a transcription factor.',
        'The transcription factor **changes shape**.',
        'The transcription factor **binds to DNA** at the promoter and **stimulates RNA polymerase**, so gene P is transcribed.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          'Lipid soluble',
          { short: 'Diffuses through the phospholipid bilayer', small: 'Reject: through channel or carrier proteins.' }
        ] },
        { id: '1b', marks: 3, ask: 'The question gives you the start and the end. Fill in the steps between them, and say what binds to what.', any: 'any three', points: [
          { short: 'Oestrogen binds to a receptor (on a transcription factor)', small: 'Reject: “active site”.' },
          'Receptor (or transcription factor) changes shape or is activated',
          'Transcription factor binds to DNA (or the promoter)',
          { short: 'Stimulates __RNA__ polymerase', small: 'Reject: DNA polymerase.' }
        ] }
      ] },
      { n: 2, model: [
        '⟦{m1} − {m0}|{m0}⟧ × 100% = {inc}%',
        'With drug T bound to the receptor, **oestrogen cannot bind to the receptor**.',
        'So the transcription factor does not bind to DNA and **RNA polymerase is not stimulated**. There is **less transcription** of gene P.'
      ], parts: [
        { id: '2a', marks: 2, points: [
          { short: '{m1} − {m0} = {mDiff}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{inc} (%)', small: 'Reject: {wrongInc}, from not subtracting first.' }
        ] },
        { id: '2b', marks: 2, points: [
          'Oestrogen cannot bind to the receptor (or less oestrogen binds)',
          { short: 'Transcription factor does not bind to DNA or RNA polymerase is not stimulated, so less transcription', small: 'Reject: “less translation”.' }
        ] }
      ] },
      { n: 3, model: [
        'In the tumour cells, there is **increased methylation** of the promoter of gene S.',
        'This **prevents transcription factors binding**, so **gene S is not transcribed**.',
        'Less of the protein that **slows cell division** is made, so there is **uncontrolled cell division**.',
        'This is an **epigenetic** change.',
        'With drug H, **acetyl groups are not removed** from the histones. The DNA is **less tightly wound** around the histones, so transcription factors and RNA polymerase can bind.'
      ], parts: [
        { id: '3a', marks: 2, learn: epigen, points: [
          'Increased methylation (of the DNA or promoter) prevents transcription factors (or RNA polymerase) binding',
          { short: 'So gene S is not transcribed (or less transcription)', small: 'Reject: “methylation is a mutation”.' }
        ] },
        { id: '3b', marks: 2, learn: epigen, points: [
          'Less of the protein that slows (or controls) cell division is made',
          { short: 'Uncontrolled (or rapid) cell __division__', small: 'Reject: “cell growth”.' }
        ] },
        { id: '3c', marks: 1, learn: epigen, points: ['Epigenetics (or epigenetic change)'] },
        { id: '3d', marks: 2, learn: epigen, points: [
          'More acetylation of histones (or acetyl groups are not removed)',
          'DNA is less tightly wound around the histones, so transcription factors (or RNA polymerase) can bind'
        ] }
      ] },
      { n: 4, model: [
        'The siRNA **binds to the mRNA** for the receptor by **complementary base pairing**.',
        'The **mRNA is broken down**, so there is **less translation**.',
        '⟦{r0} − {r1}|{r0}⟧ × 100% = {dec}%',
        'The base sequence of the siRNA is **complementary only to the mRNA for the receptor**.',
        'siRNA acts on mRNA **after transcription**, so the rate of transcription does not change.'
      ], parts: [
        { id: '4a', marks: 3, ask: 'The siRNA acts on the mRNA, not on the protein. Follow the mRNA, then finish with the protein.', learn: rnai, points: [
          { short: 'siRNA binds to the mRNA (by complementary base pairing)', small: 'Reject: binds to DNA, the gene or the protein.' },
          'mRNA is broken down (or hydrolysed)',
          { short: 'So less translation', small: 'Reject: “less transcription”.' }
        ] },
        { id: '4b', marks: 1, points: [{ short: '{dec} (%)', small: 'Reject: {wrongDec}, from dividing {r1} by {r0}.' }] },
        { id: '4c', marks: 1, learn: rnai, points: ['Its base sequence is complementary only to the mRNA for the receptor'] },
        { id: '4d', marks: 1, learn: rnai, points: ['siRNA acts on mRNA (after transcription) or does not affect transcription factors (or RNA polymerase)'] }
      ] },
      { n: 5, model: [
        'Supports: the receptor protein **decreased by {dec}%**.',
        'Does not support: the cells were **in a culture**, not in a person.',
        'Does not support: **some receptor protein is still made**, so oestrogen can still have an effect.',
        'Does not support: **cell division was not measured**.'
      ], parts: [
        { id: '5', marks: 3, ask: 'An “effective treatment” is a bigger claim than the table can show. Say what the table supports, then what was not tested.', learn: rnai, any: 'any three, from both sides', needs: { point: [[0], [1, 2, 3, 4]], otherwiseMax: 2 }, points: [
          'Supports: receptor protein decreased by {dec}% (or to {r1})',
          'Does not support: cells in a culture, not in a person or a tumour',
          'Does not support: some receptor protein is still made, so oestrogen can still have an effect',
          'Does not support: cell division (or tumour size) was not measured',
          { short: 'Does not support: only measured at 48 hours, so the effect may not last', small: 'Ignore “small sample size” on its own.' }
        ] }
      ] }
    ]
  };
})();
