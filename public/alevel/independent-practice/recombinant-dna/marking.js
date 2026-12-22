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
    back: { href: '/alevel/#topic-a8', label: 'Return to Topic 8: The control of gene expression' },
    next: { practice: { href: '/alevel/independent-practice/probe-screening/', label: 'Independent Practice: DNA probes and screening' } },
    questions: [
      { n: 1, parts: [
        { id: '1a', marks: 2, points: [
          { text: 'Reverse transcriptase was used.',
            reject: ['“DNA polymerase” or “RNA polymerase” as the enzyme that copies mRNA'] },
          { text: 'It makes DNA that is complementary to the mRNA, from DNA nucleotides. You need complementary or DNA nucleotides.',
            accept: ['“the mRNA is used as a template”'], reject: ['“it makes RNA from DNA”'] }
        ] },
        { id: '1b', marks: 2, points: [
          { text: 'The human gene contains introns, and cDNA made from mRNA does not.',
            accept: ['“non-coding sequences” for introns'] },
          { text: 'Bacteria cannot remove introns.', accept: ['“bacteria cannot splice pre-mRNA”'] }
        ] }
      ] },
      { n: 2, model: [
        'The mixture contains the cDNA, **primers, DNA nucleotides and DNA polymerase**.',
        'At 95 °C, the **hydrogen bonds break**, so the two **strands separate**.',
        'At 55 °C, the **primers bind** to the strands.',
        'At 72 °C, **DNA polymerase joins nucleotides** to make the new strands. The cycle is repeated.',
        'Molecules = {start} × {pow} = **{total}**'
      ], parts: [
        { id: '2a', marks: 4, points: [
          { text: 'The mixture contains the cDNA, primers, DNA nucleotides and DNA polymerase. You need all four.',
            accept: ['“Taq polymerase”'], reject: ['“polymerase” on its own', '“RNA polymerase”'] },
          { text: 'Heating to 95 °C breaks the hydrogen bonds, so the two DNA strands separate.',
            accept: ['any temperature from 90 to 95 °C'] },
          { text: 'Cooling to 55 °C lets the primers bind to the strands.',
            accept: ['any temperature from 40 to 65 °C', '“primers anneal”'] },
          { text: 'At 72 °C, DNA polymerase joins nucleotides to make the new strands, and the cycle is repeated.',
            accept: ['any temperature from 70 to 75 °C'], reject: ['“DNA polymerase joins the two strands together”'] }
        ] },
        { id: '2b', marks: 2, answer: { text: 'Is your answer {total}?' }, points: [
          { ask: 'You can still get 1 mark. Did you:', text: 'Show {pow} or {powVal} in your working?',
            accept: ['{plain}, which is not in standard form'],
            reject: ['{wrongLin}, from {start} × 2 × {cycles}'] }
        ] },
        { id: '2c', marks: 1, points: [
          { text: 'The primers or the nucleotides have been used up. Either is enough.',
            accept: ['“DNA polymerase is eventually denatured”'],
            reject: ['“DNA polymerase is used up”, because enzymes are not used up', 'a description of the number levelling off, with no reason'] }
        ] }
      ] },
      { n: 3, parts: [
        { id: '3a', learn: invivo, marks: 2, points: [
          { text: 'The restriction endonuclease cuts the plasmid.',
            accept: ['“it cuts the plasmid to produce sticky ends”'],
            reject: ['“it cuts the DNA” or “it produces sticky ends”, because you must say the plasmid', '“it cuts out the gene”'] },
          { text: 'DNA ligase joins the cDNA to the plasmid.',
            accept: ['“joins the sticky ends of the cDNA and the plasmid”'],
            reject: ['“it joins DNA together”, because you must say the plasmid'],
            ignore: ['the name of the bond'] }
        ] },
        { id: '3b', learn: invivo, marks: 1, points: [
          { text: 'RNA polymerase binds to the promoter, so the cDNA is transcribed.',
            accept: ['“so that transcription can start”'], reject: ['“DNA polymerase binds”'] }
        ] },
        { id: '3c', learn: invivo, marks: 2, points: [
          { text: 'The genetic code is universal, so the same triplets code for the same amino acids in bacteria and in humans.',
            accept: ['“the same codons code for the same amino acids”'] },
          { text: 'Transcription and translation work in the same way in bacteria and in humans.',
            accept: ['“the ribosomes of the bacteria can translate the mRNA”'] }
        ] }
      ] },
      { n: 4, model: ['⟦{colN}|{colT}⟧ × 100% = **{pct}%**'], parts: [
        { id: '4a', learn: invivo, marks: 2, points: [
          { text: 'Most of the bacteria did not take up a plasmid.' },
          { text: 'So they did not have the gene for resistance to ampicillin, and the ampicillin killed them.',
            accept: ['“they were not resistant, so they could not grow”'], reject: ['“they were not immune”'] }
        ] },
        { id: '4b', learn: invivo, marks: 2, points: [
          { text: 'The colonies that do not glow green.' },
          { text: 'The cDNA was inserted in the middle of the GFP gene, so these bacteria cannot make GFP.',
            accept: ['“the GFP gene is no longer expressed”', '“the GFP made does not work”'],
            reject: ['“they did not take up a plasmid”, because they grew on ampicillin'] }
        ] },
        { id: '4c', learn: invivo, marks: 1, answer: { text: 'Is your answer {pct}%?', reject: ['{wrongPct}%, from dividing {colN} by {colG}'] } }
      ] },
      { n: 5, model: [
        'Supports: {colN} colonies **do not glow**, so they contain plasmids with **DNA inserted in the GFP gene**.',
        'Does not support: the results **do not show that the gene is transcribed or translated**.',
        'Does not support: the scientists **did not test the colonies for insulin**.'
      ], parts: [
        { id: '5', learn: invivo, marks: 3, needs: { point: 0, otherwiseMax: 2, text: 'To get all 3 marks, you need both sides of the argument.' }, points: [
          { text: 'Supports: {colN} colonies do not glow, so they contain plasmids with DNA inserted in the GFP gene.' },
          { text: 'Does not support: the results do not show that the gene is transcribed or translated.',
            accept: ['“the gene may not be expressed”'] },
          { text: 'Does not support: the inserted DNA may not be the whole insulin cDNA, or it may be the wrong way round.',
            accept: ['“a different piece of DNA may have been inserted”'] },
          { text: 'Does not support: the scientists did not test the colonies for insulin.',
            accept: ['“they should test for the protein, for example with an antibody”'] }
        ] }
      ] }
    ]
  };
})();
