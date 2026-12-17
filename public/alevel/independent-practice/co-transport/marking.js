/* Co-transport: mark scheme for the shared Independent Practice component
   (/assets/independent-practice.js). One problem set for the pilot.
   Wording approved by the teacher in the pilot content review, 12 December 2026. */
(function () {
  'use strict';
  var learn = { href: '/alevel/#catchup-a2-active', label: 'Learn: active transport and co-transport' };
  var D = '/alevel/independent-practice/co-transport/diagrams/';

  window.NARAJOS_IP = {
    id: 'alevel/co-transport',
    title: 'Co-transport',
    time: 'about 25 to 35 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen and another colour pen for marking, for example purple.',
    problemSets: null,
    back: { href: '/alevel/', label: 'Return to A-level Biology' },
    next: {
      practice: { href: '/alevel/#lesson-a2-active', label: 'Revise: active transport and co-transport' }
    },
    blocks: [
      {
        id: 'ileum', section: 'ileum', label: 'Questions 1 and 2',
        answerFigure: { src: D + 'ileum-answer.svg', caption: 'Completed ileum membrane.',
          alt: 'Completed ileum diagram. Sodium enters from 100 to 10, down its gradient. Glucose enters from 2 to 8, against its gradient.' },
        questions: [
          { n: 1, marks: 2, points: [
            { text: 'Glucose moves against its concentration gradient.', accept: ['“up its gradient”'], reject: ['“down its gradient”'], learn: learn },
            { text: 'The values: glucose is 2 outside and 8 inside, so it moves from a lower to a higher concentration.', reject: ['using the Na⁺ values for glucose'], learn: learn }
          ] },
          { n: 2, marks: 2, points: [
            { text: 'Na⁺ moving down its gradient provides the energy.', accept: ['“drives” glucose in'], reject: ['“the carrier uses ATP”'], ignore: ['“pushes” or “pulls”, if you also gave the energy link'], learn: learn },
            { text: 'So glucose can move into the cell against its own gradient, through the same carrier.', accept: ['“even when glucose is more concentrated inside”'], learn: learn }
          ] }
        ]
      },
      {
        id: 'kidney', section: 'kidney', label: 'Questions 3 and 4',
        answerFigure: { src: D + 'kidney-answer.svg', caption: 'Completed kidney membrane.',
          alt: 'Completed kidney diagram. Sodium enters from 80 to 20, down its gradient. Glucose enters from 3 to 9, against its gradient.' },
        questions: [
          { n: 3, marks: 3, points: [
            { text: 'Na⁺ enters the cell down its concentration gradient. You do not need the values, 80 outside and 20 inside, for this mark.', learn: learn },
            { text: 'Na⁺ and glucose move through the same carrier protein.', accept: ['“co-transport”', '“co-transporter”'], reject: ['“channel”'], learn: learn },
            { text: 'The movement of Na⁺ drives glucose in against its gradient.', accept: ['“provides the energy for”'], reject: ['“glucose diffuses in”', '“the carrier uses ATP”'], ignore: ['glucose then leaving the cell into the blood, which is true but not asked'], learn: learn }
          ] },
          { n: 4, marks: 3, points: [
            { text: 'The sodium–potassium pump uses ATP directly.', accept: ['“hydrolyses ATP”'], reject: ['naming the co-transporter', '“the pump moves glucose”'], learn: learn },
            { text: 'The pump moves Na⁺ out of the cell, keeping the Na⁺ concentration inside low.', ignore: ['K⁺ moving in, if you also gave this point'], learn: learn },
            { text: 'This keeps the Na⁺ gradient, so Na⁺ keeps entering through the co-transporter and carries glucose with it.', learn: learn }
          ] }
        ]
      },
      {
        id: 'plant', section: 'plant', label: 'Questions 5 to 7',
        answerFigure: { src: D + 'plant-answer.svg', caption: 'Completed carrier X diagram.',
          alt: 'Completed leaf cell diagram. Hydrogen ions enter from 60 to 5, down their gradient. Sucrose enters from 3 to 12, against its gradient.' },
        questions: [
          { n: 5, marks: 2, points: [
            { text: 'Co-transport.', accept: ['“secondary active transport”'], reject: ['“facilitated diffusion”', '“diffusion”', '“active transport” on its own'], learn: learn },
            { text: 'H⁺ moves down its gradient while sucrose moves against its gradient, through the same carrier. You need both substances. You can describe the directions or use the values: H⁺ 60 to 5, sucrose 3 to 12.', learn: learn }
          ] },
          { n: 6, marks: 2, points: [
            { text: 'The energy comes from H⁺ moving down its concentration gradient.', reject: ['“from ATP used by carrier X”'], ignore: ['that a proton pump uses ATP to make the H⁺ gradient'], learn: learn },
            { text: 'This drives sucrose against its own gradient.', learn: learn }
          ] },
          { n: 7, marks: 3, points: [
            { text: 'Sucrose uptake decreases.', accept: ['“slower”'], reject: ['“stops”, because there is still a gradient: 15 outside and 5 inside'], learn: learn },
            { text: 'The H⁺ gradient is smaller.', learn: learn },
            { text: 'So less H⁺ moves in, giving less energy to move sucrose against its gradient.', accept: ['“less driving force”'], learn: learn }
          ] }
        ]
      }
    ]
  };
})();
