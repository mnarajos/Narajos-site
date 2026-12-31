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
  const circulation = figure('f170-circulation-path',514,
    'Blood returns from body tissues to the right atrium and right ventricle. The pulmonary artery carries it to the lungs. Pulmonary veins return it to the left atrium, and the left ventricle pumps it to body tissues.',
    'Follow the blood from body to right heart, lungs and left heart, then back to the body. Blue shows blood low in oxygen and red shows blood high in oxygen. RA and LA are the right and left atrium. RV and LV are the right and left ventricle. The diagram is simplified, and each lung has both kinds of blood vessel.');
  const valve = figure('f170-pulmonary-valve',544,
    'The right side of the heart drawn twice. When the ventricle contracts the pulmonary valve is open and the valve to the atrium is shut. When the ventricle relaxes the pulmonary valve is shut and blood flows in from the atrium.',
    'When the ventricle wall contracts, it squeezes the blood, so pressure rises and pushes the pulmonary valve open. When the ventricle relaxes, its pressure falls. Higher pressure in the artery then shuts the valve, so blood cannot flow back.');
  const alveolus = figure('f170-alveolar-barrier',288,
    'Oxygen diffuses from alveolar air across a thin alveolar cell and capillary wall into blood; carbon dioxide diffuses in the opposite direction.',
    'Follow oxygen across the barrier into blood. The layers are enlarged and separated for clarity.');
  const delivery = figure('f170-oxygen-delivery',454,
    'Air moves in and out of an alveolus. Oxygen diffuses into blood, is carried on haemoglobin and leaves the blood for respiring tissue.',
    'Trace oxygen from the alveolus into red blood cells, then into respiring tissue. Haemoglobin in the red blood cells carries it. Air remains separate from the blood; ventilation, diffusion and circulation are different processes.');
  lesson.explainDiagrams = {...lesson.explainDiagrams,0:[circulation,delivery]};
  lesson.modelDiagrams = {...lesson.modelDiagrams,0:valve,1:[alveolus,delivery],2:circulation};
}());
