/* F174 Learn lesson: physical activity, energy needs and lifestyle change.
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * Draws on 2.1.1 (dietary reference values change with activity), 3.1.2 (metabolic rates; pathway detail excluded)
 * and 4.3.1 (lifestyle change in treatment of obesity and non-alcoholic fatty liver disease).
 * All numbers are fictional and are not recommended intakes.
 */
(function () {
 'use strict';
 const lessons = window.KeystoneHumanLessons;
 if (!lessons) return;
 lessons['f174/3.1.2'] = {
  practice: 'a3',
  revision: 1,
  title: 'Physical activity, energy needs and lifestyle change',
  goal: 'Explain why physical activity changes the energy a person needs, and describe what lifestyle change can and cannot show in a treatment plan.',
  activate: ['Which nutrients release energy, and do equal masses release equal amounts?', 'Carbohydrate, fat and protein release energy. Fat releases about twice as much energy per gram as carbohydrate or protein.'],
  prior: ['f174/a1', 'Review energy from nutrients'],
  explain: [
   'Cells use energy to stay alive. The heart keeps beating, you keep breathing and your body stays warm. Metabolic rate is the rate at which the body uses energy. It is energy used per unit of time, for example kilojoules (kJ) per hour.',
   'Moving makes muscles contract. Contracting muscles use energy. Cells release this energy by respiration and transfer it to ATP. Muscle cells break ATP down to ADP and phosphate, and this releases the energy for contraction. Muscles store very little ATP, so respiration must rebuild it as fast as it is used. In very hard activity, anaerobic respiration also contributes and makes lactate. So when a person is more active, respiration speeds up, oxygen use rises and metabolic rate rises. Walking quickly uses more energy in an hour than sitting. How much more depends on how hard, how long and how heavy the person is.',
   'Dietary reference values (DRVs) are estimates of the energy and nutrients that a group of people typically needs. They change with age, gender, activity, pregnancy and lactation. Two adults of the same age and gender can have different energy estimates because one is more active. A DRV is an estimate for a group. It is not a measurement for one person.',
   'Energy use varies with activity, body size, body composition, age and hormone levels. With other factors similar, a person with more metabolically active tissue will generally use more energy in total. Muscle tissue uses more energy at rest than fat tissue does. To compare rates fairly, use like terms: the same time period, the same units and, where it helps, energy per kilogram of body mass.',
   'Lifestyle changes can be part of treatment and diet plans for obesity and non-alcoholic fatty liver disease (NAFLD). A plan may combine changes to what a person eats with more physical activity. More activity increases the energy used. If a person eats less energy than they use over time, stored energy can fall. A plan only works if the person can keep it up, so staff consider age, health and personal circumstances.',
   'Evidence has limits. Activity alone may change body mass slowly, because a small snack can replace the energy used in a session. Body mass can also change for other reasons, such as fluid, so a change in mass alone is weak evidence about fat. Activity can change other measures, such as fitness or fat stored in the liver, that body mass does not show. Judge a plan by the outcome it aims to change.'
  ],
  explainDiagrams: {
   4: [{ src: '/assets/clinical-photos/pool-exercise-class.webp', width: 640, height: 640, compact: true,
    alt: 'Four older women stand in a swimming pool, each holding a coloured foam pool noodle in front of her. An instructor crouches at the poolside and shows them the movement.',
    caption: 'A supervised group exercise class in a pool.' }]
  },
  modelTitle: 'Compare energy needs on like terms',
  model: [
   'Adults A and B have the same age, gender and mass of 70 kg. A has a seated job and an estimated need of 8,400 kJ per day. B has a physically active job and an estimated need of 11,000 kJ per day. The difference is 11,000 − 8,400 = 2,600 kJ per day. As a percentage increase: ⟦2,600|8,400⟧ × 100% = 31% to the nearest whole number. These numbers are fictional and are not recommended intakes.',
   'Put both on like terms. Per hour, A uses ⟦8,400|24⟧ = 350 kJ and B uses ⟦11,000|24⟧ = 458 kJ to the nearest whole number. Per kilogram per hour, A = ⟦350|70⟧ = 5.0 kJ and B = 6.5 kJ to one decimal place.',
   'Adult C has a mass of 55 kg, the same seated job as A and an estimated need of 6,600 kJ per day. C needs less per day than A. Per kilogram per hour, C = ⟦6,600|24⟧ ÷ 55 = 5.0 kJ, the same as A. The lower daily total reflects body size, not a lower rate per kilogram.'
  ],
  guided: window.KeystoneHumanTeaching.choice(
   'Two adults each use 300 kJ in one hour. One has a mass of 60 kg and the other 75 kg. Which comparison takes both mass and time into account?', 1,
   [['Both use 300 kJ per kilogram per hour.', '300 kJ is the total for each person in one hour. Divide by each person’s mass to obtain a rate per kilogram.'],
    ['They use 5 and 4 kJ per kilogram per hour respectively.', ''],
    ['They use 0.20 and 0.25 kJ per kilogram per hour respectively.', 'Those numbers come from dividing mass by energy. The requested unit has energy in the numerator.']],
   '⟦300|60⟧ = 5 and ⟦300|75⟧ = 4. The same hourly total represents a different amount of energy per kilogram.',
   ['Start with energy per hour. Divide this by the mass of the person who used that energy.']),
  apply: window.KeystoneHumanTeaching.written(
   'On a study day, Arun (60 kg) uses 7,200 kJ and Mo (80 kg) uses 8,640 kJ. A student says Mo must have been more active because his daily total was higher. Compare the energy used per kilogram per hour and judge whether these measurements support that conclusion.',
   ['Use the same 24-hour period and divide each total by the corresponding mass.', 'Arun uses 5.0 and Mo uses 4.5 kJ per kilogram per hour.', 'Mo has the higher daily total but the lower rate per kilogram. Activity was not measured directly. Body composition or other differences can also affect energy use.'],
   'Arun: ⟦7,200|24⟧ ÷ 60 = 5.0 kJ per kilogram per hour. Mo: ⟦8,640|24⟧ ÷ 80 = 4.5 in the same units. Mo used more energy overall, but less per kilogram. Neither measure isolates activity from other influences. A record of the time and intensity of their activity would help test the claim.',
   ['What two quantities must each daily total be divided by?', 'Which variable would you need to measure to compare activity directly?'])
 };
}());
