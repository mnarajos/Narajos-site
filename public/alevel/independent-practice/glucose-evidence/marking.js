/* Control of blood glucose: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Mean blood glucose at 0, 30 and 120 minutes; glucose release for treatments 1 to 4;
  // absorbance with no glucose and its fall per mmol dm⁻³; glucose in the diluted sample and parts of water added to 1 part of urine.
  var SETS = {
    A: { c: [4.8, 9.6, 6.0], y: [4.8, 11.2, 9.6], t: [1.0, 5.0, 1.2, 4.8], a: [0.80, 0.08], dil: [3.5, 3] },
    B: { c: [5.0, 10.4, 6.1], y: [5.0, 11.6, 9.9], t: [1.2, 6.0, 1.4, 5.7], a: [0.90, 0.09], dil: [2.5, 4] },
    C: { c: [4.6, 9.4, 5.9], y: [4.6, 12.1, 10.2], t: [0.8, 4.4, 1.0, 4.3], a: [0.70, 0.07], dil: [1.5, 9] }
  };
  function derive(set) {
    var s = SETS[set], v = {};
    ['c', 'y'].forEach(function (g) {
      s[g].forEach(function (x, i) { v[g + [0, 30, 120][i]] = x.toFixed(1); });
      v[g + 'Pct'] = ((s[g][1] - s[g][2]) / s[g][1] * 100).toFixed(1);
    });
    s.t.forEach(function (x, i) { v['t' + (i + 1)] = x.toFixed(1); });
    [0, 2, 4, 6, 8].forEach(function (c) { v['abs' + c] = (s.a[0] - s.a[1] * c).toFixed(2); });
    v.dilute = String(s.dil[0]); v.water = String(s.dil[1]); v.factor = String(s.dil[1] + 1);
    v.urine = String(s.dil[0] * (s.dil[1] + 1)); v.wrongUrine = String(s.dil[0] * s.dil[1]);
    return v;
  }
  var glucose = { href: '/alevel/#catchup-a6-glucose', label: 'Learn: blood glucose' };
  var messenger = { href: '/alevel/#catchup-a6-secondmsg', label: 'Learn: the second messenger model' };
  var diabetes = { href: '/alevel/#catchup-a6-diabetes', label: 'Learn: diabetes' };
  var calibration = { href: '/alevel/#catchup-a6-glucal', label: 'Learn: glucose calibration curve' };

  window.NARAJOS_IP = {
    id: 'alevel/glucose-evidence',
    title: 'Control of blood glucose',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: glucose,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    next: { practice: { href: '/alevel/#challenge-a6-glucose', label: 'Challenge: blood glucose' } },
    questions: [
      { n: 1, model: [
        'Rats have different masses. The same dose per kilogram means that the **increase in blood glucose concentration can be compared**.',
        'Control group: ⟦{c30} − {c120}|{c30}⟧ × 100% = **{cPct}%**',
        'Group Y: ⟦{y30} − {y120}|{y30}⟧ × 100% = **{yPct}%**',
        '**Insulin binds to receptors** on target cells, and **more channel proteins for glucose are added to the membrane**.',
        'So more glucose enters the cells by **facilitated diffusion**. Insulin also activates **enzymes that convert glucose to glycogen**, so glucose keeps diffusing in.',
        '**Insulin was not measured**. The rats in group Y **may not produce insulin**, as in type I diabetes.'
      ], parts: [
        { id: '1a', marks: 1, points: ['So the increase in blood glucose concentration can be compared between rats of different mass'] },
        { id: '1b', marks: 2, points: ['Control group: {cPct} (%)', 'Group Y: {yPct} (%)'], note: 'Reject: answers that are not to 1 decimal place.' },
        { id: '1c', marks: 4, ask: '“Explain how” needs the whole sequence, from insulin reaching the cell to glucose leaving the blood. “Insulin lowers blood glucose” only repeats the question.', points: [
          'Insulin binds to receptors (on target cells)',
          'More channel (or carrier) proteins for glucose are added to the cell-surface membrane',
          { short: 'Glucose enters cells by __facilitated diffusion__', small: 'Reject: “active transport”.' },
          'Enzymes are activated that convert glucose to glycogen (glycogenesis)'
        ] },
        { id: '1d', marks: 2, learn: diabetes, points: [
          'The concentration of insulin was not measured',
          'The rats may not produce insulin (or may have type I diabetes)'
        ] }
      ] },
      { n: 2, model: [
        '**Glucagon binds to receptors** on liver cells and **activates adenylate cyclase**.',
        'Adenylate cyclase **converts ATP to cyclic AMP (cAMP)**, the second messenger.',
        'cAMP **activates protein kinase**. This leads to **glycogen being hydrolysed to glucose**.',
        'With glucagon, Z **decreases glucose release from {t2} to {t3}**. With cAMP, release **stays high ({t4})**, so Z does not stop the steps after cAMP.',
        'Z may **inhibit adenylate cyclase**. This would also stop cAMP being produced.',
        'Testing Z on its own shows whether **Z alone affects the release of glucose**.'
      ], parts: [
        { id: '2a', marks: 4, learn: messenger, ask: 'The question names the second messenger model, so give each molecule that is activated, in order. The start and the end alone are not enough.', points: [
          'Glucagon binds to receptors and activates adenylate cyclase',
          'Adenylate cyclase converts ATP to cyclic AMP (cAMP)',
          'cAMP activates protein kinase',
          { short: 'Glycogen is hydrolysed to glucose (glycogenolysis)', small: 'Reject: “glucagon hydrolyses glycogen”, because enzymes do this.' }
        ] },
        { id: '2b', marks: 2, learn: messenger, points: [
          'With glucagon, Z decreases glucose release, from {t2} to {t3}',
          'With cAMP, glucose release stays high ({t4}), so Z does not stop the steps after cAMP'
        ] },
        { id: '2c', marks: 1, learn: messenger, points: ['Z may inhibit adenylate cyclase'] },
        { id: '2d', marks: 1, learn: messenger, points: ['To show whether Z alone affects the release of glucose'] }
      ] },
      { n: 3, model: [
        'Glucose **reduces copper(II) ions**, which are blue. More glucose leaves **less blue colour to absorb light**.',
        'Plot absorbance against concentration of glucose and draw a **line of best fit**. This is a calibration curve.',
        'Treat the urine sample **in the same way** and measure its absorbance. Then **read the concentration from the line**.',
        '1 cm³ of urine in {factor} cm³ in total is a dilution of {factor} times: {dilute} × {factor} = **{urine} mmol dm⁻³**',
        'A person with untreated diabetes has a **high concentration of glucose in the blood**, so there is a high concentration in the filtrate.',
        'The **carrier proteins work at their maximum rate**, so **not all the glucose is reabsorbed** at the proximal convoluted tubule.'
      ], parts: [
        { id: '3a', marks: 2, learn: calibration, points: [
          'More glucose reduces more copper(II) ions',
          'So less blue colour is left to absorb light'
        ] },
        { id: '3b', marks: 3, learn: calibration, ask: '“Describe how” needs a method that another student could follow. Say what to do with the known results first, then with the urine.', points: [
          'Plot absorbance against concentration of glucose and draw a line of best fit (a calibration curve)',
          'Treat the urine sample in the same way and measure its absorbance',
          'Read the concentration from the line'
        ] },
        { id: '3c', marks: 1, learn: calibration, points: [{ short: '{urine} (mmol dm⁻³)', small: 'Reject: {wrongUrine}, from multiplying by {water}.' }] },
        { id: '3d', marks: 3, learn: diabetes, ask: 'The answer links the blood to the kidney. Say why there is so much glucose in the filtrate, then why it is not all taken back.', points: [
          'High concentration of glucose in the blood, so a high concentration in the filtrate',
          { short: 'Not all the glucose is reabsorbed at the proximal convoluted tubule', small: 'Reject: “no glucose is reabsorbed”.' },
          { short: 'Carrier (co-transport) proteins are working at their maximum rate', small: 'Accept: “saturated”. Reject: “used up”.' }
        ] }
      ] }
    ]
  };
})();
