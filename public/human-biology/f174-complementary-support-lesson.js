/* F174 Learn lesson: evaluating evidence for meditation, counselling and other complementary support.
 * OCR specification 4.3.3.
 */
(function () {
 'use strict';
 const lessons = window.KeystoneHumanLessons;
 if (!lessons) return;
 lessons['f174/4.3.3'] = {
  revision: 1,
  practice: false,
  title: 'Evaluating evidence for meditation, counselling and other support',
  goal: 'Judge what evidence about meditation, counselling or other complementary support can and cannot show.',
  explain: [
   'Meditation involves practising attention, for example by focusing on breathing. Some people find it helps them manage stress. Counselling gives someone time with a trained practitioner to discuss concerns, such as anxiety around eating. Some people value that support, while cost, waiting times or the need for regular sessions can limit access.',
   'Hypnotherapy uses focused attention and suggestion to try to change an experience or behaviour. A person may find a session helpful, but improvement in one symptom cannot establish that a nutritional deficiency has been corrected. For example, feeling calmer does not tell us whether iron stores have recovered.',
   'Personal preference and access both matter. Someone who values a private conversation may prefer counselling. Someone working changing shifts may find fixed appointments difficult. Extra support can be offered alongside nutritional care.',
   'Choose a measure that answers the question. Ask people about their experience to investigate wellbeing. Use a relevant biological measurement to investigate a change in body function. A comparison group helps distinguish the effect of the sessions from changes that might have happened anyway.'
  ]
 };
 const kit = window.KeystoneHumanFlowKit.begin('f174/4.3.3');
 const teaching = kit.lesson.explain;
 const practice = window.KeystoneHumanTeaching.written(
  'Two groups receive the same dietary treatment. One group also attends counselling. After six weeks, that group reports less anxiety about meals. Neither group has a follow-up blood test. What benefit does the evidence support, and what would you need to assess a change in iron status?',
  ['Link the reported difference to anxiety about meals.', 'Distinguish a reported experience from evidence of a biological change.', 'Compare a relevant iron-status measure before and after treatment in both groups.'],
  'The counselling group reported less anxiety about meals. This supports a possible wellbeing benefit. To investigate iron status, compare the change in an iron-status measure such as serum ferritin in both groups. The anxiety ratings alone cannot show whether iron stores increased.',
  ['Which outcome did the groups report? Which outcome would require another measurement?']
 );
 kit.finish([
  { type: 'input', key: 'support', heading: 'What might a person gain from extra support?', paragraphs: teaching.slice(0, 3) },
  { type: 'input', key: 'measure', heading: 'Which outcome did the study measure?', paragraphs: [teaching[3]] },
  { type: 'input', key: 'worked', heading: 'Worked example: interpreting a change in stress', paragraphs: [
   'Ten volunteers rate their stress before and after four meditation sessions. Seven report lower stress. We can report that seven volunteers felt less stressed. Without a comparison group we cannot tell how many would have felt better anyway. Asking the same question of a similar group over the same four weeks would improve the comparison.'
  ] },
  { type: 'ask', id: 'comparison-purpose', q: kit.choice('comparison-purpose', 'Interpret', 'Both groups report lower stress over four weeks. Which comparison best evaluates the extra sessions?', 1, [
   ['Compare the two groups only before the sessions.', 'Starting values help describe the groups. They cannot show how either group changed.'],
   ['Compare the change in stress in the two groups.', ''],
   ['Count everyone whose stress fell across both groups together.', 'Combining the groups loses the distinction between receiving the sessions and usual support.']
  ], 'Compare change over the same period. Improvement in both groups could reflect something they experienced in common.', ['Which comparison keeps the two groups distinguishable?'], 'Return to the volunteer example.') },
  { type: 'ask', id: 'iron-outcome', heading: 'Try it yourself', q: practice }
 ]);
}());
