/* DNA probes and screening: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All sequences and results are invented for practice. */
(function () {
  'use strict';
  // Target sequence 5' to 3'; probe readings for DNA with R, DNA without R, sample X and sample Y;
  // samples with R (bound, not bound) and without R (bound, not bound).
  var SETS = {
    A: { target: 'GACT', read: [8.2, 0.6, 2.3, 1.4], n: [12, 3, 4, 56] },
    B: { target: 'TCAG', read: [7.6, 0.5, 3.1, 1.2], n: [18, 2, 7, 63] },
    C: { target: 'AGGC', read: [9.0, 0.7, 2.8, 1.1], n: [21, 9, 4, 66] }
  };
  var PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
  function pct(x) { return String(Number(x.toFixed(1))); }
  function derive(set) {
    var s = SETS[set], n = s.n, r = s.read;
    var probe = s.target.split('').map(function (b) { return PAIR[b]; });
    var withR = n[0] + n[1], bound = n[0] + n[2], total = n[0] + n[1] + n[2] + n[3];
    return {
      target: s.target, probe: probe.join(''), probeRev: probe.slice().reverse().join(''),
      rPos: r[0].toFixed(1), rNeg: r[1].toFixed(1), rX: r[2].toFixed(1), rY: r[3].toFixed(1),
      tp: String(n[0]), fn: String(n[1]), fp: String(n[2]), tn: String(n[3]),
      withR: String(withR), bound: String(bound), total: String(total),
      missed: pct(n[1] / withR * 100), wrongMissed: pct(n[1] / total * 100),
      right: pct(n[0] / bound * 100), wrongRight: pct(n[0] / withR * 100), wrongCalls: pct(n[2] / bound * 100)
    };
  }
  var probes = { href: '/alevel/#catchup-a8-probes', label: 'Learn: DNA probes' };

  window.NARAJOS_IP = {
    id: 'alevel/probe-screening',
    title: 'DNA probes and screening',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: probes,
    back: { href: '/alevel/#topic-a8', label: 'Return to Topic 8: Gene expression & technologies' },
    next: { practice: { href: '/alevel/#theory-a8-probes?route=challenge', label: 'Challenge: DNA probes and genetic screening' } },
    questions: [
      { n: 1, model: [
        'A DNA probe is a **short, single strand of DNA** with **bases complementary to the target DNA**.',
        'The probe is **3′–{probe}–5′**, opposite 5′–{target}–3′. Written from the 5′ end, it is 5′–{probeRev}–3′.',
        'Making the DNA single-stranded **exposes the bases**.',
        'So the probe can bind by **complementary base pairing**.',
        'The label **shows where the probe has bound**.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          '(Short) __single__ strand of DNA',
          'Bases __complementary__ to the target DNA (or allele or gene)'
        ] },
        { id: '1b', marks: 2, points: [
          '{probe}, written opposite {target}',
          { short: '3′ end opposite the 5′ end of the target: 3′–{probe}–5′', small: 'Accept: 5′–{probeRev}–3′ for both marks.' }
        ] },
        { id: '1c', marks: 2, points: [
          'Exposes the bases',
          'So the probe can bind by complementary base pairing (or can hybridise)'
        ] },
        { id: '1d', marks: 1, points: ['To show where the probe has bound (or that it has bound)'] }
      ] },
      { n: 2, model: [
        'The DNA known to contain R shows that the probe **binds when R is present**.',
        'The DNA known not to contain R shows that the probe **does not bind when R is absent**.',
        'The reading for sample X is **{rX} units, which is above 2.0 units**.',
        'The **DNA control is absent** for sample Y, so there may be **no DNA that can be tested**.',
        'So the probe **could not bind, even if R was in the sample**.'
      ], parts: [
        { id: '2a', marks: 2, points: [
          'DNA with R shows that the probe binds when R is present',
          'DNA without R shows that the probe does not bind when R is absent'
        ] },
        { id: '2b', marks: 1, points: ['Reading is {rX}, which is above 2.0 (units)'] },
        { id: '2c', marks: 2, points: [
          'DNA control is absent, so there may be no DNA that can be tested',
          'So the probe could not bind, even if R was in the sample'
        ] }
      ] },
      { n: 3, model: [
        'Variant R **only increases the risk**. Not everyone with R develops the condition.',
        '**Other genes or environmental factors** also affect whether the condition develops.',
        'The test **only looks for R**, so the second person could have **other variants** that increase the risk.',
        '**Environmental factors** could also cause the condition.',
        'A genetic counsellor could explain the **person’s risk** of developing the condition.',
        'They could also explain the **chance of passing R on to children**.'
      ], parts: [
        { id: '3a', marks: 2, points: [
          'R only increases the risk',
          'Other genes or environmental factors also affect whether the condition develops'
        ] },
        { id: '3b', marks: 2, points: [
          'Test only looks for R, so the person could have other variants (or alleles) that increase the risk',
          'Environmental factors could also cause the condition'
        ] },
        { id: '3c', marks: 2, any: 'any two', points: [
          'Explain the person’s risk of developing the condition',
          'Explain the chance of passing R on to children',
          'Give advice on reducing the risk (e.g. through lifestyle)',
          'Discuss regular check-ups or treatment that suits the person'
        ] }
      ] },
      { n: 4, model: [
        'Samples containing R = {tp} + {fn} = {withR}',
        '⟦{fn}|{withR}⟧ × 100% = {missed}%',
        'Samples where the probe bound = {tp} + {fp} = {bound}',
        '⟦{tp}|{bound}⟧ × 100% = {right}%',
        'The probe **also bound in {fp} samples that did not contain R**.',
        'So **{fp} out of {bound}** ({wrongCalls}%) of the results where the probe bound were wrong.'
      ], parts: [
        { id: '4a', marks: 2, points: [
          { short: '{tp} + {fn} = {withR}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{missed} (%)', small: 'Reject: {wrongMissed}, from dividing by all {total} samples.' }
        ] },
        { id: '4b', marks: 2, points: [
          { short: '{tp} + {fp} = {bound}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{right} (%)', small: 'Reject: {wrongRight}, from dividing by {withR}.' }
        ] },
        { id: '4c', marks: 2, points: [
          'Probe also bound in {fp} samples that did not contain R',
          'So {fp} out of {bound} (or {wrongCalls}%) of these results were wrong'
        ] }
      ] }
    ]
  };
})();
