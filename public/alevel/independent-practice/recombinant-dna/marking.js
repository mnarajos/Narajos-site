/* Recombinant DNA and PCR: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // starting cDNA molecules, PCR cycles, colonies in total, colonies that do not glow
  var SETS = { A: [50, 20, 240, 36], B: [30, 25, 320, 56], C: [80, 18, 200, 34] };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function spaced(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f'); }
  function sf3(x) {
    var places = Math.max(0, 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10));
    return x.toFixed(places);
  }
  function derive(set) {
    var s = SETS[set], total = s[0] * Math.pow(2, s[1]), exp = Math.floor(Math.log(total) / Math.LN10);
    return {
      start: String(s[0]), cycles: String(s[1]), pow: '2' + sup(s[1]), powVal: spaced(Math.pow(2, s[1])),
      total: (total / Math.pow(10, exp)).toFixed(2) + ' × 10' + sup(exp), plain: spaced(total),
      wrongLin: String(s[0] * 2 * s[1]),
      colT: String(s[2]), colN: String(s[3]), colG: String(s[2] - s[3]),
      pct: String(Number((s[3] / s[2] * 100).toFixed(1))), wrongPct: sf3(s[3] / (s[2] - s[3]) * 100)
    };
  }
  var fragments = { href: '/alevel/#catchup-a8-fragments', label: 'Learn: making DNA fragments and PCR' };
  var invivo = { href: '/alevel/#catchup-a8-invivo', label: 'Learn: vectors and in vivo cloning' };

  window.NARAJOS_IP = {
    id: 'alevel/recombinant-dna',
    title: 'Recombinant DNA and PCR',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: fragments,
    back: { href: '/alevel/#topic-a8', label: 'Return to Topic 8: Gene expression & technologies' },
    next: { practice: { href: '/alevel/independent-practice/probe-screening/', label: 'Independent Practice: DNA probes and screening' } },
    questions: [
      { n: 1, model: [
        '**Reverse transcriptase** makes DNA that is **complementary to the mRNA**, from DNA nucleotides.',
        'The human gene contains **introns**, and cDNA made from mRNA does not.',
        '**Bacteria cannot remove introns**, so they could not make insulin from the human gene.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          { short: 'Reverse transcriptase', small: 'Reject: DNA polymerase or RNA polymerase.' },
          'Makes DNA complementary to the mRNA or mRNA used as a template or from DNA nucleotides'
        ] },
        { id: '1b', marks: 2, points: [
          'Human gene (or DNA) contains introns or cDNA (or mRNA) has no introns',
          'Bacteria cannot remove introns or cannot splice (pre-mRNA)'
        ] }
      ] },
      { n: 2, model: [
        'The mixture contains the cDNA, **primers, DNA nucleotides and DNA polymerase**.',
        'At 95 °C, the **hydrogen bonds break**, so the two **strands separate**.',
        'At 55 °C, the **primers bind** to the strands.',
        'At 72 °C, **DNA polymerase joins nucleotides** to make the new strands. The cycle is repeated.',
        'Molecules = {start} × {pow} = **{total}**',
        'The number stops increasing because the **primers or nucleotides are used up**.'
      ], parts: [
        { id: '2a', marks: 4, ask: 'Give what is in the mixture first. Then, for each temperature, say what happens to the DNA.', points: [
          { short: 'Mixture: DNA (or cDNA), primers, nucleotides AND __DNA__ polymerase', small: 'Accept Taq polymerase. Reject: “polymerase” on its own.' },
          { short: 'Heat to 95 °C: hydrogen bonds break or strands separate', small: 'Accept 90 to 95 °C.' },
          { short: 'Cool to 55 °C: primers bind (or anneal)', small: 'Accept 40 to 65 °C.' },
          { short: '72 °C: DNA polymerase joins nucleotides AND the cycle is repeated', small: 'Accept 70 to 75 °C. Reject: “joins the two strands together”.' }
        ] },
        { id: '2b', marks: 2, points: [
          { short: '{pow} or {powVal}', small: 'Also tick this for a correct answer with no working, or for {plain}.' },
          { short: '{total}', small: 'Reject: {wrongLin}, from {start} × 2 × {cycles}.' }
        ] },
        { id: '2c', marks: 1, points: [
          { short: 'Primers or nucleotides used up', small: 'Accept: DNA polymerase denatures. Reject: “DNA polymerase is used up”.' }
        ] }
      ] },
      { n: 3, model: [
        'The **restriction endonuclease cuts the plasmid**, and **DNA ligase joins the cDNA to the plasmid**.',
        '**RNA polymerase binds to the promoter**, so the cDNA is **transcribed**.',
        'The **genetic code is universal**: the same triplets code for the same amino acids in bacteria and in humans.',
        '**Transcription and translation** work in the same way in bacteria and in humans.'
      ], parts: [
        { id: '3a', learn: invivo, marks: 2, points: [
          { short: 'Restriction endonuclease cuts the __plasmid__', small: 'Reject: “cuts the DNA” or “produces sticky ends” with no plasmid.' },
          { short: 'DNA ligase joins the cDNA (or gene) to the __plasmid__', small: 'Reject: “joins DNA together”.' }
        ] },
        { id: '3b', learn: invivo, marks: 1, points: [
          { short: 'RNA polymerase binds (to the promoter) or so the cDNA is transcribed', small: 'Reject: “DNA polymerase binds”.' }
        ] },
        { id: '3c', learn: invivo, marks: 2, points: [
          'Genetic code is universal or the same triplets (or codons) code for the same amino acids',
          'Transcription and translation are the same in bacteria and humans or bacterial ribosomes can translate the mRNA'
        ] }
      ] },
      { n: 4, model: [
        'Most bacteria **did not take up a plasmid**, so they had no gene for resistance and **the ampicillin killed them**.',
        'The colonies that **do not glow green** contain the cDNA, because the cDNA was **inserted in the middle of the GFP gene**, so these bacteria cannot make GFP.',
        '⟦{colN}|{colT}⟧ × 100% = {pct}%'
      ], parts: [
        { id: '4a', learn: invivo, marks: 2, points: [
          'Most bacteria did not take up a plasmid',
          { short: 'No gene for resistance, so killed by the ampicillin', small: 'Reject: “not immune”.' }
        ] },
        { id: '4b', learn: invivo, marks: 2, points: [
          'The colonies that do not glow green',
          { short: 'cDNA is inside the GFP gene, so no (working) GFP is made', small: 'Reject: “they did not take up a plasmid”.' }
        ] },
        { id: '4c', learn: invivo, marks: 1, points: [{ short: '{pct} (%)', small: 'Reject: {wrongPct}, from dividing {colN} by {colG}.' }] }
      ] },
      { n: 5, model: [
        'Supports: {colN} colonies **do not glow**, so they contain plasmids with **DNA inserted in the GFP gene**.',
        'Does not support: the results **do not show that the gene is transcribed or translated**.',
        'Does not support: the scientists **did not test the colonies for insulin**.'
      ], parts: [
        { id: '5', learn: invivo, marks: 3, ask: 'The number shows only that DNA was inserted. Say what else must happen before a cell makes insulin.', any: 'any three, from both sides', needs: { point: 0, otherwiseMax: 2 }, points: [
          'Supports: {colN} colonies do not glow, so DNA has been inserted in the GFP gene',
          'Does not support: does not show the gene is transcribed or translated (or expressed)',
          'Does not support: inserted DNA may not be the whole insulin cDNA or may be the wrong way round',
          'Does not support: colonies were not tested for insulin (e.g. with an antibody)'
        ] }
      ] }
    ]
  };
})();
