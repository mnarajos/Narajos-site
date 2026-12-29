/* Co-transport: mark scheme for the shared Independent Practice component
   (/assets/independent-practice.js). One problem set for the pilot.
   Wording approved by the teacher in the pilot content review, 12 December 2026. */
(function () {
  'use strict';
  var learn = { href: '/ocr-biology-a/module2/active/', label: 'Learn: active transport and co-transport' };
  var D = '/ocr-biology-a/module2/active/practice/diagrams/';

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/co-transport',
    title: 'Co-transport',
    time: 'about 25 to 35 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen and another colour pen for marking, for example purple.',
    problemSets: null,
    learn: learn,
    back: { href: '/ocr-biology-a/module2/active/', label: 'Return to active transport' },
    next: {
      practice: { href: '/ocr-biology-a/cells/revise/?lesson=active#lesson-a2-active', label: 'Revise: active transport and co-transport' }
    },
    questions: [
      { n: 1,
        answerFigure: { src: '/ocr-biology-a/module2/active/practice/diagrams/ileum-answer.svg', caption: 'Completed ileum membrane.', alt: 'Completed ileum diagram. Sodium enters from 100 to 10, down its gradient. Glucose enters from 2 to 8, against its gradient.' },
        model: ['Glucose enters from 2 to 8, so it moves **against its own concentration gradient**.'],
        parts: [{ id: '1', marks: 2, points: [
          { short: '__Against__ its concentration gradient', small: 'Reject: “down its gradient”.' },
          'From 2 (lumen) to 8 (cell) or lower to higher concentration'
        ] }] },
      { n: 2,
        model: [
          'Na⁺ moving **down its gradient** through the **same carrier** provides the energy for glucose to move against its gradient.',
          'So glucose can still enter when its concentration is **already higher inside the cell**.'
        ],
        parts: [{ id: '2', marks: 2, any: 'any two', points: [
          { short: 'Na⁺ moving down its gradient provides the energy', small: 'The co-transporter does not hydrolyse ATP directly; the sodium gradient depends on ATP used by the pump.' },
          'Glucose moves against its gradient or into the cell even when its concentration is higher inside',
          'Through the same carrier or co-transport'
        ] }] },
      { n: 3,
        answerFigure: { src: '/ocr-biology-a/module2/active/practice/diagrams/kidney-answer.svg', caption: 'Completed kidney membrane.', alt: 'Completed kidney diagram. Sodium enters from 80 to 20, down its gradient. Glucose enters from 3 to 9, against its gradient.' },
        model: [
          'Na⁺ enters the lining cell **down its concentration gradient**, from 80 to 20.',
          'Na⁺ and glucose move through the **same carrier protein**.',
          'Na⁺ entry drives glucose into the cell **against its own gradient**, from 3 to 9.'
        ],
        parts: [{ id: '3', marks: 3, ask: 'Glucose cannot diffuse in, so something else must move it. Follow the sodium ions first, then the glucose.', points: [
          'Na⁺ enters down its concentration gradient (80 to 20)',
          { short: 'Na⁺ and glucose use the same carrier or co-transport', small: 'Reject: “channel”.' },
          { short: 'Glucose enters against its gradient (3 to 9)', small: 'Reject: “glucose diffuses in”.' }
        ] }] },
      { n: 4,
        model: [
          'The **sodium–potassium pump** uses ATP directly. The carrier that brings Na⁺ and glucose into the cell does not.',
          'The pump **moves Na⁺ out of the cell**, keeping a **low Na⁺ concentration inside**.',
          'So Na⁺ **keeps entering down its gradient** through the shared carrier.',
          'This drives **glucose uptake against its gradient**.'
        ],
        parts: [{ id: '4', marks: 3, ask: 'There are two things to do. Name the protein, then link it to the sodium ions, and the sodium ions to glucose.', any: 'any three', points: [
          'Sodium–potassium pump (not the co-transport carrier)',
          'Pump moves Na⁺ out of the cell, so low Na⁺ concentration inside',
          'Maintains the Na⁺ gradient, so Na⁺ keeps entering',
          'Glucose keeps entering with Na⁺ or against its gradient'
        ] }] },
      { n: 5,
        answerFigure: { src: '/ocr-biology-a/module2/active/practice/diagrams/plant-answer.svg', caption: 'Completed carrier X diagram.', alt: 'Completed leaf cell diagram. Hydrogen ions enter from 60 to 5, down their gradient. Sucrose enters from 3 to 12, against its gradient.' },
        model: [
          'This is **co-transport**: H⁺ and sucrose move together through the same carrier.',
          'H⁺ moves from 60 to 5, **down its gradient**. Sucrose moves from 3 to 12, **against its gradient**.'
        ],
        parts: [{ id: '5', marks: 2, any: 'any two', points: [
          { short: 'Co-transport', small: 'Name co-transport. Describe carbohydrate moving together with protons; “active transport of sucrose” alone does not explain the mechanism.' },
          'H⁺ moves down its gradient (60 to 5)',
          'Sucrose moves against its gradient (3 to 12)'
        ] }] },
      { n: 6,
        model: ['H⁺ moving **down its gradient** provides the energy that drives sucrose uptake **against its gradient**.'],
        parts: [{ id: '6', marks: 2, points: [
          { short: 'H⁺ moving down its concentration gradient provides the energy', small: 'Reject: “from ATP used by carrier X”.' },
          'This drives sucrose against its own gradient'
        ] }] },
      { n: 7,
        model: [
          'Sucrose uptake **may decrease**.',
          'With external H⁺ at 15, the inward **H⁺ concentration gradient is smaller**.',
          'So there is **less energy** to move sucrose against its gradient.'
        ],
        parts: [{ id: '7', marks: 3, ask: '“Suggest” needs a possible direction: more or less uptake. “Explain” needs the reason, so use the numbers to say what happens to the gradient.', points: [
          { short: 'Sucrose uptake may decrease', small: 'In this model the remaining proton driving force is sufficient for uptake.' },
          'Smaller H⁺ concentration gradient (15, not 60, outside)',
          'Less energy or driving force for co-transport'
        ] }] }
    ]
  };
})();
