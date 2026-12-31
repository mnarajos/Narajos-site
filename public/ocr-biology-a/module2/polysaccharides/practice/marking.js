/* Polysaccharides and enzymes: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Percentage of M left in large fragments with preparation X and with buffer only, and a number of xylose molecules.
  var SETS = {
    A: { x5: 80, x10: 65, x15: 55, b: [99, 98, 97], n: 4, word: 'Four' },
    B: { x5: 76, x10: 60, x15: 50, b: [99, 99, 98], n: 10, word: 'Ten' },
    C: { x5: 85, x10: 72, x15: 64, b: [99, 97, 96], n: 6, word: 'Six' }
  };
  function derive(set) {
    var s = SETS[set], xd = 100 - s.x15, bd = 100 - s.b[2];
    return { x5: String(s.x5), x10: String(s.x10), x15: String(s.x15), b5: String(s.b[0]), b10: String(s.b[1]), b15: String(s.b[2]),
      n: s.word, water: String(s.n - 1), xd: String(xd), bd: String(bd), corr: String(xd - bd), drop: String(100 - s.x5), per: String((100 - s.x5) / 5) };
  }
  var sugars = { href: '/ocr-biology-a/module2/sugars/', label: 'Learn: monosaccharides and disaccharides' };
  var polysac = { href: '/ocr-biology-a/module2/polysaccharides/', label: 'Learn: starch, glycogen and cellulose' };
  var enzymes = null; // OCR enzyme lesson is still in development.
  var main = polysac;

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/polymer-evidence',
    title: 'Polysaccharides and enzymes',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/ocr-biology-a/module2/polysaccharides/', label: 'Return to polysaccharides' },
    next: { practice: { href: '/ocr-biology-a/module2/polysaccharides/polymer/#polymer-polysac?route=challenge', label: 'Challenge: polymers' } },
    questions: [
      { n: 1, model: [
        'M has **β(1→4)** glycosidic bonds and N has **β(1→3)**.',
        '**Condensation** forms a **glycosidic bond**.',
        '**{water}** water molecules, one for each bond formed.',
        'Cellulose has long, straight, **unbranched chains** of β-glucose. Many **hydrogen bonds** link neighbouring chains, which form **microfibrils**.'
      ], parts: [
        { id: '1a', marks: 1, learn: polysac, points: ['M has β(1→4) glycosidic bonds and N has β(1→3)'] },
        { id: '1b', marks: 2, learn: sugars, points: ['Condensation', 'Glycosidic bond'] },
        { id: '1c', marks: 1, learn: sugars, points: ['{water}'] },
        { id: '1d', marks: 3, learn: polysac, ask: 'Start with one chain, then say how chains are held together, then what they form.', points: [
          'Long, straight, unbranched chains of β-glucose',
          'Many hydrogen bonds link neighbouring chains',
          'These form microfibrils'
        ] }
      ] },
      { n: 2, model: [
        'The buffer shows how much M is lost **without added protein preparation**, so extra loss with X or Y can be compared with the **buffer-only baseline**.',
        'With X, 100 − {x15} = {xd}. With buffer, 100 − {b15} = {bd}. So {xd} − {bd} = **{corr} percentage points**.',
        '⟦100 − {x5}|5⟧ = **{per} percentage points per minute**',
        '**Less substrate may be available**, so **fewer enzyme–substrate complexes may form** each minute.'
      ], parts: [
        { id: '2a', marks: 2, points: ['To show how much M is lost without added protein preparation', 'So extra loss with X or Y can be compared with the buffer-only baseline'] },
        { id: '2b', marks: 2, points: ['100 − {x15} = {xd} and 100 − {b15} = {bd}', '{xd} − {bd} = {corr} percentage points'] },
        { id: '2c', marks: 1, points: ['{per} percentage points per minute'] },
        { id: '2d', marks: 2, points: ['Less substrate may be available to break down', 'So fewer enzyme–substrate complexes may form each minute'] }
      ] },
      { n: 3, model: [
        'N has **β(1→3)** bonds, which can change its shape compared with M. It **may not be complementary** to the active site, so **enzyme–substrate complexes may not form**.',
        'The enzyme may have been **denatured**. **Hydrogen bonds** may have broken, changing its **tertiary structure**. The active site may no longer be complementary, so fewer complexes form.',
        'Only the M **remaining in large fragments** was measured, not xylose. M could have been broken into **shorter chains** rather than single xylose molecules.'
      ], parts: [
        { id: '3a', marks: 3, ask: 'Compare the bonds, then link to the active site and what may not form.', points: [
          'N has β(1→3) bonds, which can change its shape compared with M',
          'It may not be complementary to the enzyme’s active site',
          'So enzyme–substrate complexes may not form'
        ] },
        { id: '3b', marks: 3, points: [
          'The enzyme may have been denatured',
          'Hydrogen bonds may have broken, changing the tertiary structure',
          { short: 'The active site may no longer be complementary, so fewer complexes form', small: 'Enzymes are not living; describe them as denatured.' }
        ] },
        { id: '3c', marks: 2, points: [
          'Only the M remaining in large fragments was measured, not xylose',
          'M could have been broken into shorter chains rather than single xylose molecules'
        ] }
      ] }
    ]
  };
})();
