/* Asthma and COPD (F171): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice. Every set is worked out
   from one rule; scripts/check-human-practice.mjs recalculates each one. */
(function () {
  'use strict';
  // Five morning peak flow readings and the personal best (L/min); FEV1 and FVC
  // expected for the man's age and height, and his own (dm3); hospital visits.
  var SETS = {
    A: { pf: [420, 400, 300, 330, 410], best: 450, exp: [3.2, 4.0], dev: [1.5, 3.0], town: [12, 18] },
    B: { pf: [470, 450, 340, 360, 480], best: 500, exp: [3.6, 4.5], dev: [1.8, 3.4], town: [10, 16] },
    C: { pf: [380, 360, 270, 290, 350], best: 400, exp: [3.0, 3.8], dev: [1.4, 2.9], town: [14, 20] }
  };
  function sf3(x) {
    var places = Math.max(0, 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10));
    return x.toFixed(places);
  }
  function derive(set) {
    var s = SETS[set], sum = s.pf.reduce(function (a, b) { return a + b; }, 0);
    var v = {
      best: String(s.best), sum: String(sum), mean: String(sum / 5),
      pct: sf3(s.pf[2] / s.best * 100), line: String(s.best * 0.8),
      eF: s.exp[0].toFixed(1), eV: s.exp[1].toFixed(1), dF: s.dev[0].toFixed(1), dV: s.dev[1].toFixed(1),
      eP: String(Math.round(s.exp[0] / s.exp[1] * 100)), dP: sf3(s.dev[0] / s.dev[1] * 100),
      diff: (s.exp[0] - s.dev[0]).toFixed(1), dec: sf3((s.exp[0] - s.dev[0]) / s.exp[0] * 100),
      t1: String(s.town[0]), t2: String(s.town[1])
    };
    s.pf.forEach(function (x, i) { v['pf' + (i + 1)] = String(x); });
    return v;
  }
  var airways = { href: '/human-biology/#catchup/f171/1.2.1.airways', label: 'Learn: asthma and COPD' };
  var measures = { href: '/human-biology/#catchup/f171/4.1', label: 'Learn: choosing and reading measurements' };

  window.NARAJOS_IP = {
    id: 'human-biology/asthma-copd',
    title: 'Asthma and COPD',
    course: 'OCR Level 3 Human Biology · F171',
    time: 'about 45 to 60 minutes. You can do Section 6 on another day.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: airways,
    back: { href: '/human-biology/', label: 'Return to Human Biology' },
    questions: [
      { n: 1, model: [
        '**1a:** The muscle in the walls of the bronchioles **contracts**, and the lining **swells** and makes **more mucus**.',
        '**1b:** This makes the airway **narrower**, so there is more resistance and **less air can leave each second**.',
        '**1c:** When alveolar walls break down, the **surface area is smaller**, so **less oxygen diffuses into the blood** each minute. So the muscles get **less oxygen for aerobic respiration**, and the person feels breathless.'
      ], parts: [
        { id: '1a', marks: 2, any: 'any two', points: [
          { short: 'Muscle in the bronchiole (or airway) wall contracts', small: 'Reject: “the lungs contract”.' },
          'Lining of the airway becomes inflamed or swollen',
          'More mucus is made'
        ] },
        { id: '1b', marks: 2, points: [
          'Airway (or lumen) is narrower',
          'So less air can flow out each second or there is more resistance to air flow'
        ] },
        { id: '1c', marks: 3, ask: 'Start with what changes in the alveoli, then say what happens to oxygen, then what that does to the body.', points: [
          '__Surface area__ is smaller',
          { short: 'So less oxygen diffuses into the blood each minute (or more slowly)', small: 'Reject: “less oxygen is breathed in” on its own.' },
          { short: 'So less oxygen reaches muscles for aerobic respiration', small: 'Reject: “less energy is made”.' }
        ] }
      ] },
      { n: 2, model: [
        '**2a:** ⟦{sum}|5⟧ = **{mean} L/min**',
        '**2b:** ⟦{pf3}|{best}⟧ × 100% = **{pct}%**',
        '**2c:** 80% of {best} = {line} L/min, so **Wednesday and Thursday** are below it.',
        '**2d:** One reading depends on **effort and technique**. Several readings show a **pattern over time**.'
      ], parts: [
        { id: '2a', marks: 1, learn: measures, points: [{ short: '{mean} (L/min)' }] },
        { id: '2b', marks: 2, learn: measures, points: [
          { short: '{pf3} divided by {best}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{pct} (%)', small: 'Accept: the value rounded to 2 significant figures.' }
        ] },
        { id: '2c', marks: 2, learn: measures, points: [
          { short: '80% of {best} is {line} (L/min)' },
          'Wednesday AND Thursday'
        ] },
        { id: '2d', marks: 2, any: 'any two', learn: measures, points: [
          'Effort or technique can change a reading',
          'Several readings show a pattern (or trend) over time',
          'Peak flow can change during the day or with triggers'
        ] }
      ] },
      { n: 3, model: [
        '**3a:** ⟦{dF}|{dV}⟧ × 100% = **{dP}%**',
        '**3b:** ⟦{eF} − {dF}|{eF}⟧ × 100% = **{dec}%**',
        '**3c:** He breathes out much less in the first second, so air leaves **slowly**. This suggests his **airways are narrowed**.',
        '**3d:** A diagnosis also uses his **symptoms and history**, and further tests such as repeating spirometry after a medicine that widens the airways.'
      ], parts: [
        { id: '3a', marks: 1, learn: measures, points: [{ short: '{dP} (%)' }] },
        { id: '3b', marks: 2, learn: measures, points: [
          { short: '{eF} − {dF} = {diff}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{dec} (%)' }
        ] },
        { id: '3c', marks: 2, points: [
          'He breathes out less (or a smaller percentage) in the first second, so air leaves more slowly',
          'So his airways are narrowed (or obstructed)'
        ] },
        { id: '3d', marks: 2, any: 'any two', learn: measures, points: [
          'Other conditions can give a similar result',
          'Symptoms or smoking history are also needed',
          'Repeat the test, for example after a medicine that widens the airways',
          'Another investigation, for example a chest X-ray, gives different evidence'
        ] }
      ] },
      { n: 4, model: [
        '**4a:** Damaged cilia **cannot move mucus out** of the airways, so mucus and **pathogens stay** and can cause infection.',
        '**4b:** Supports: there were **more asthma visits** in the town with busy traffic. Does not support: this is a **correlation**, which does not show cause. **Other factors**, such as smoking or damp homes, could differ.'
      ], parts: [
        { id: '4a', marks: 2, points: [
          'Cilia cannot move (or remove) mucus',
          { short: 'So pathogens (or bacteria) stay in the airways and cause infection', small: 'Ignore “germs stick to the lungs” without mucus.' }
        ] },
        { id: '4b', marks: 3, any: 'any three, from both sides', needs: { point: [[0], [1, 2, 3]], otherwiseMax: 2 },
          ask: 'This question needs both sides. Say what the numbers do show, then look at the word “causes” and at what was counted.', points: [
          'Supports: more asthma hospital visits in the town with busy traffic',
          'Does not support: a correlation does not show cause',
          'Does not support: other factors could differ (e.g. smoking, damp homes or age)',
          'Does not support: hospital visits were counted, not new cases of asthma'
        ] }
      ] },
      { n: 5, model: [
        'Person: breathlessness can make walking, stairs or washing hard, and may cause **low mood**.',
        'Family: relatives may **give care** or take time off work, and there may be **less income**.',
        'Society: **costs to the NHS** for medicines and hospital stays, and **working days are lost**.'
      ], parts: [
        { id: '5', marks: 4, any: 'any four, from all three groups', needs: { point: [[0, 1], [2, 3], [4, 5]], otherwiseMax: 3 },
          ask: 'Write about the person, the family and society. Give a reason or an example for each.', points: [
          'Person: breathlessness limits everyday activities (e.g. stairs or shopping)',
          'Person: may feel anxious or low, or have to stop work',
          'Family: relatives give care or help with daily tasks',
          'Family: less income or relatives take time off work',
          'Society: cost to the NHS (e.g. medicines, appointments or hospital stays)',
          'Society: lost working days'
        ] }
      ] },
{
 "n": 6,
 "model": [
  "When the pollen level is low, Dev’s mean peak flow is **about 460 L/min**. When it is very high, his peak flow **falls to 320 L/min**.",
  "Pollen is one of his triggers. It makes the lining of his airways **inflamed**, the muscle in the walls **contracts**, and **more mucus** is made. So his airways are **narrower** and air **flows out more slowly**.",
  "He uses his reliever **11 times** in week 4, but only once in week 1. The reliever **relaxes the muscle**, so he can breathe more easily. It does **not remove the inflammation**, so his symptoms come back.",
  "The results show **a link** between pollen and his asthma. Something else, such as a cold, could also have made it worse."
 ],
 "parts": [
  {
   "id": "6",
   "marks": 6,
   "levels": true,
   "ask": "“Analyse” means use the results and your biology together. After each result, write “because”.",
   "learn": {
    "href": "/human-biology/#catchup/f171/1.2.1.airways",
    "label": "Learn: asthma and COPD"
   },
   "points": [
    "Uses the data: peak flow falls from 460 to 320 L/min as the pollen level goes from low to very high",
    "Pollen is a trigger, so the lining of his airways becomes inflamed and swollen",
    "Muscle in the walls of the bronchioles contracts",
    "More mucus is made",
    "So the airways are narrower and air flows out more slowly, which gives a lower peak flow",
    "He uses his reliever more, from 1 to 11 times, because he has more symptoms",
    "The reliever relaxes the muscle for a short time, but does not remove the trigger or the inflammation",
    "The results show a link, but something else may also have changed, such as a cold or exercise"
   ]
  }
 ]
}
]
  };
})();
