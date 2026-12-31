/* Allele frequency, selection and speciation: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Plants of genotype RR, Rr and rr in samples of 50, before the herbicide and five generations later;
  // change in the frequency of R in field 2 (no herbicide) and on the island.
  var SETS = {
    A: { before: [3, 14, 33], after: [8, 16, 26], field2: 0.01, island: -0.12 },
    B: { before: [2, 11, 37], after: [7, 14, 29], field2: -0.01, island: -0.10 },
    C: { before: [5, 15, 30], after: [10, 18, 22], field2: 0.01, island: -0.14 }
  };
  function derive(set) {
    var s = SETS[set], v = {}, b = s.before, a = s.after;
    var copies = function (g) { return 2 * g[0] + g[1]; };
    var signed = function (x) { return (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2); };
    [0, 1, 2].forEach(function (i) { v['b' + i] = String(b[i]); v['a' + i] = String(a[i]); });
    v.copies = String(copies(b));
    v.p0 = (copies(b) / 100).toFixed(2); v.wrongP = ((b[0] + b[1]) / 50).toFixed(2);
    v.p5 = (copies(a) / 100).toFixed(2); v.q5 = (1 - copies(a) / 100).toFixed(2);
    var het = 2 * v.p5 * v.q5;
    v.het = het.toFixed(4); v.exp = String(Math.round(het * 50));
    v.expExact = (het * 50).toFixed(2); v.exp1 = (het * 50).toFixed(1); v.obs = String(a[1]);
    v.change1 = signed(v.p5 - v.p0); v.change2 = signed(s.field2); v.change3 = signed(s.island);
    return v;
  }
  var pool = { href: '/alevel/#catchup-a7-genepool', label: 'Learn: allele frequencies' };
  var hardy = { href: '/alevel/#catchup-a7-hardy', label: 'Learn: Hardy–Weinberg calculations' };
  var conditions = { href: '/alevel/#catchup-a7-hweq', label: 'Learn: the Hardy–Weinberg equations' };
  var selection = { href: '/alevel/#catchup-a7-varsel', label: 'Learn: variation and selection' };
  var speciation = { href: '/alevel/#catchup-a7-speciation', label: 'Learn: speciation and genetic drift' };

  window.NARAJOS_IP = {
    id: 'alevel/population-evidence',
    title: 'Allele frequency, selection and speciation',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: selection,
    back: { href: '/alevel/#topic-a7', label: 'Return to Topic 7: Inheritance & ecosystems' },
    next: { practice: { href: '/alevel/#challenge-a7-speciation', label: 'Challenge: speciation' } },
    questions: [
      { n: 1, model: [
        '(2 × {b0}) + {b1} = {copies} copies of R. Each of the 50 plants has two alleles, so there are 100 alleles. Frequency of R = ⟦{copies}|100⟧ = **{p0}**',
        'p = {p5}, so q = 1 − {p5} = {q5}. 2pq = 2 × {p5} × {q5} = **{het}**. Expected number = {het} × 50 = **{exp} plants**.',
        'There could have been **selection**, or plants (or pollen or seeds) could have **moved into or out of the field**.'
      ], parts: [
        { id: '1a', marks: 2, learn: pool, points: [
          { short: '(2 × {b0}) + {b1} = {copies} copies of R out of 100 alleles', small: 'Also tick this for a correct answer with no working.' },
          { short: '{p0}', small: 'Reject: {wrongP}, the proportion of plants that have allele R.' }
        ] },
        { id: '1b', marks: 2, learn: hardy, points: [
          { short: '2pq = 2 × {p5} × {q5} = {het}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{exp} (plants)', small: 'Accept: {expExact} or {exp1}.' }
        ] },
        { id: '1c', marks: 2, any: 'any two', learn: conditions, points: [
          'Selection',
          'Mutation',
          'Plants (or pollen or seeds) moved into or out of the field',
          'Mating was not random'
        ] }
      ] },
      { n: 2, model: [
        '**A mutation produced allele R**. The herbicide provides a **selection pressure**.',
        'Plants with allele R are **more likely to survive and reproduce**. They **pass on allele R**, so its **frequency increases**.',
        'This is **directional** selection.',
        'Field 2 had no herbicide and almost no change, which shows that the change in field 1 was **due to the herbicide**.',
        'On the island, the alleles passed on **depend on chance**. This is **genetic drift**. It has a **larger effect in a small population**.'
      ], parts: [
        { id: '2a', marks: 4, ask: 'Tell the story in order: where the allele came from, what the herbicide does, which plants reproduce, and what happens to the allele. The herbicide does not cause the mutation.', points: [
          'A mutation produced allele R',
          'The herbicide provides a selection pressure',
          'Plants with allele R are more likely to survive and reproduce',
          { short: 'They pass on allele R, so its frequency increases', small: 'Reject: “gene” for allele.' }
        ] },
        { id: '2b', marks: 1, points: ['Directional'] },
        { id: '2c', marks: 1, points: ['To show that the change in field 1 was due to the herbicide'] },
        { id: '2d', marks: 2, learn: speciation, points: [
          'Genetic drift: the alleles passed on depend on chance',
          'This has a larger effect in a small population'
        ] }
      ] },
      { n: 3, model: [
        'The populations are **geographically isolated**, so there is **no gene flow** between them.',
        'They have **different environmental conditions**, so **different selection pressures**. **Different alleles are selected**, so **allele frequencies change**.',
        'Eventually they **cannot interbreed to produce fertile offspring**. This is allopatric speciation.',
        'In field 2, the two groups **flower at different times**, so they cannot breed with each other (**reproductive isolation**).',
        '**Different alleles are passed on**, so allele frequencies change, until the groups **cannot interbreed to produce fertile offspring**.'
      ], parts: [
        { id: '3a', marks: 5, learn: speciation, ask: 'Begin with what separates the two populations, and end with the test for a new species. In between, explain why their alleles become different.', points: [
          'The populations are geographically isolated (allopatric speciation)',
          'So there is no gene flow between them (or they have separate gene pools)',
          { short: 'They have different environmental conditions, so different selection pressures', small: 'Accept: different mutations happen in the two populations.' },
          { short: 'Different alleles are selected, so allele frequencies change', small: 'Reject: “gene frequencies”.' },
          'Eventually they cannot interbreed to produce fertile offspring'
        ] },
        { id: '3b', marks: 3, learn: speciation, ask: '“Sympatric” means in the same place, so distance is not the cause. Say what stops the plants breeding, then what happens to their alleles.', points: [
          'The two groups cannot breed with each other, because they flower at different times (reproductive isolation)',
          'Different alleles are passed on, so allele frequencies change',
          'Eventually they cannot interbreed to produce fertile offspring'
        ] }
      ] }
    ]
  };
})();
