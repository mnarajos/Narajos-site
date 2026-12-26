/* Simplified circulation and pressure models for OCR F170 2.1.2.
 * https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * https://www.nhlbi.nih.gov/health/heart/blood-flow
 * https://openstax.org/books/anatomy-and-physiology/pages/19-3-cardiac-cycle
 * Chambers and valve are schematic; no pressures or rates are invented.
 */
(function () {
  'use strict';
  const lesson = window.KeystoneHumanLessons?.['f170/2.1.2'];
  if (!lesson) return;
  const figure = (file,height,alt,caption) => ({src:'/human-biology/'+file+'.svg',width:280,height,compact:true,alt,caption});
  const circulation = figure('f170-circulation-path',436,
    'Blood returns from body tissues to the right atrium and right ventricle. The pulmonary artery carries it to the lungs. Pulmonary veins return it to the left atrium, and the left ventricle pumps it to body tissues.',
    'Follow the blood from body to right heart, lungs and left heart, then back to the body. Blue shows blood low in oxygen and red shows blood high in oxygen. This is a path diagram, not an anatomical view.');
  const valve = figure('f170-pulmonary-valve',356,
    'The pulmonary valve shown open while the right ventricle contracts, and closed while it relaxes. It opens when ventricular pressure is higher than pressure in the pulmonary artery and closes when it is lower.',
    'Compare the two views. Higher pressure below the valve pushes it open. Higher pressure above it pushes it shut, so blood cannot flow back. Two of the valve’s three cusps are shown.');
  const alveolus = figure('f170-alveolar-barrier',295,
    'Oxygen diffuses from alveolar air across a thin alveolar cell and capillary wall into blood; carbon dioxide diffuses in the opposite direction.',
    'Follow oxygen across the barrier into blood. The layers are enlarged and separated for clarity.');
  const delivery = figure('f170-oxygen-delivery',408,
    'Air moves in and out of an alveolus. Oxygen diffuses into blood, is carried on haemoglobin and leaves the blood for a respiring tissue cell.',
    'Trace oxygen from alveolar air into blood and then to a respiring cell. Air remains separate from the blood; ventilation, diffusion and circulation are different processes.');
  lesson.explainDiagrams = {...lesson.explainDiagrams,0:[circulation,delivery]};
  lesson.modelDiagrams = {...lesson.modelDiagrams,0:valve,1:[alveolus,delivery],2:circulation};
}());
