/* Immune responses and vaccines: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Highest antibody concentration after the first and second injections of one vaccine.
  var SETS = {
    A: { first: 10, second: 60 },
    B: { first: 8, second: 56 },
    C: { first: 12, second: 60 }
  };
  function derive(set) {
    var s = SETS[set];
    return { first: String(s.first), second: String(s.second), times: String(s.second / s.first) };
  }
  var phago = { href: '/ocr-biology-a/module4/phagocytosis/', label: 'Learn: antigens and phagocytosis' };
  var cellmed = { href: '/ocr-biology-a/module4/cellmed/', label: 'Learn: T lymphocytes' };
  var humoral = { href: '/ocr-biology-a/module4/humoral/', label: 'Learn: B lymphocytes and antibodies' };
  var vaccines = { href: '/ocr-biology-a/module4/vaccines/', label: 'Learn: vaccines and immunity' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/module4/immunity-practice',
    title: 'Immune responses and vaccines',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: humoral,
    back: { href: '/ocr-biology-a/#module-4', label: 'Return to Module 4' },
    next: { practice: { href: '/ocr-biology-a/module4/humoral/#ocr-module4-humoral?route=challenge', label: 'Challenge: specific immunity' } },
    questions: [
      { n: 1, model: [
        'The phagocyte **engulfs** the bacterium into a **phagosome**. A **lysosome** fuses with it, and its **enzymes hydrolyse** the bacterium.'
      ], parts: [
        { id: '1', marks: 3, learn: phago, points: [
          'The phagocyte engulfs the bacterium, forming a vesicle (phagosome)',
          'A lysosome fuses with the vesicle',
          'Enzymes from the lysosome hydrolyse the bacterium'
        ] }
      ] },
      { n: 2, model: [
        'The phagocyte **presents the antigen** on its cell-surface membrane. A **helper T cell** with a complementary receptor binds to it and stimulates a **B cell** with a complementary antibody. The B cell divides by **mitosis** to form a clone, and **plasma cells** release antibodies.',
        'Antibodies bind to antigens, forming **antigen–antibody complexes**. This causes **agglutination**, so phagocytes can engulf many bacteria at once.',
        'A **cytotoxic T cell**.'
      ], parts: [
        { id: '2a', marks: 4, any: 'any four', learn: cellmed, ask: 'Start with what the phagocyte does with the antigen. Then name each cell in order and say what it does to the next.', points: [
          'The phagocyte presents the antigen on its cell-surface membrane',
          'A helper T cell with a complementary receptor binds to the antigen',
          'The helper T cell stimulates a B cell with a complementary antibody',
          'The B cell divides by mitosis to form a clone',
          { short: 'Plasma cells release antibodies', small: 'Reject: B cells release antibodies, with no mention of plasma cells.' }
        ] },
        { id: '2b', marks: 2, learn: humoral, points: [
          'Antibodies bind to the antigens, forming antigen–antibody complexes',
          { short: 'This causes agglutination, so phagocytes can engulf many bacteria at once', small: 'Reject: antibodies “kill” the bacteria.' }
        ] },
        { id: '2c', marks: 1, learn: cellmed, points: ['Cytotoxic T cell'] }
      ] },
      { n: 3, model: [
        '⟦{second}|{first}⟧ = **{times} times**',
        '**Memory cells** were made after the first injection. They recognise the antigen and divide rapidly into **plasma cells**, so **more antibodies are made, sooner**.'
      ], parts: [
        { id: '3a', marks: 1, points: ['{times} (times)'] },
        { id: '3b', marks: 3, learn: vaccines, ask: 'Say what was left behind by the first injection, then what it does when the antigen returns.', points: [
          'Memory cells were made after the first injection',
          'They recognise the antigen and divide rapidly into plasma cells',
          'So more antibodies are made, sooner'
        ] }
      ] },
      { n: 4, model: [
        'Fewer people become infected, so fewer can pass the pathogen on: **herd immunity**. An unvaccinated person is **less likely to meet** an infected person.',
        'The antibodies are **already made**, so there is no wait for a response. They are **broken down** and **no memory cells** are made.',
        'The new strain has **antigens with a different shape**, so the antibodies and memory cells are **not complementary** to them.'
      ], parts: [
        { id: '4a', marks: 2, learn: vaccines, points: [
          'Fewer people become infected, so fewer can pass the pathogen on (herd immunity)',
          'So an unvaccinated person is less likely to meet an infected person'
        ] },
        { id: '4b', marks: 2, learn: vaccines, points: [
          'The antibodies are already made, so there is no wait for a response',
          'The antibodies are broken down and no memory cells are made'
        ] },
        { id: '4c', marks: 2, learn: vaccines, points: [
          'The antigens of the new strain have a different shape',
          'So the antibodies or memory cells are not complementary to them'
        ] }
      ] }
    ]
  };
}());
