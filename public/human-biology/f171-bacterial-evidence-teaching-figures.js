/* F171 bacterial examples: routes and evidence are schematic, not diagnosis.
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NHS Lyme disease: https://www.nhs.uk/conditions/lyme-disease/
 * NHS MRSA: https://www.nhs.uk/conditions/mrsa/
 * NHS tuberculosis: https://www.nhs.uk/conditions/tuberculosis-tb/
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.3.1.bacteria'];if(!lesson)return;
 const fig=(name,height,alt,caption,sensitive=false)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,assessmentSensitive:sensitive,alt,caption});
 const tick=fig('f171-tick-bacterium',335,
  'A schematic tick is attached to skin. A separate enlarged spiral represents Borrelia bacteria. An infected tick can transfer the bacterium through a bite; the tick is the vector, not the bacterial cause. Not every tick carries it.',
  'Separate the vector from the pathogen: an infected tick can transmit Borrelia through a bite. The shapes are schematic and not at a common scale.');
 const contact=fig('f171-mrsa-contact',442,
  'A flow chart for MRSA: carried on skin or in the nose, spread by touch on hands or equipment, entering through a wound or drip line, then infection of the skin and sometimes the blood. Washing hands, disinfecting shared equipment and covering wounds and lines interrupt the route.',
  'In hospital MRSA mostly spreads by touch. In England, skin and soft tissue infection is the most common known source of MRSA in the blood.',true);
 const tb=fig('f171-tb-ventilation',330,
  'A flow chart for tuberculosis: a person with active TB in the lungs coughs droplets into room air, and others breathe them in. Antibiotic treatment and open windows interrupt the route.',
  'Follow the route through the air, and the two places to stop it. Latent TB does not spread to others.');
 const rash={src:'/assets/micrographs/hb-lyme-erythema.webp',width:640,height:952,
  alt:'A photograph of a lighter-skinned upper arm shows a broad reddish rash with a darker centre and paler ring. This is one appearance of erythema migrans.',
  caption:'This shows one possible appearance of erythema migrans on lighter skin. A rash can look different across skin tones and may be harder to see on brown or black skin. Some people do not notice a rash, and other conditions can look similar.',
  source:'https://phil.cdc.gov/Details.aspx?pid=9875',credit:'James Gathany / CDC, PHIL 9875',
  licence:'Public domain (US federal work)',licenceUrl:'https://commons.wikimedia.org/wiki/Template:PD-USGov-HHS-CDC',
  changes:'Resized; no crop'};
 lesson.explainDiagrams={...lesson.explainDiagrams,0:[tick]};
 lesson.comparisonFigures={...lesson.comparisonFigures,0:[tick],1:[contact],2:[tb]};
 lesson.comparisonPhotos={...lesson.comparisonPhotos,0:[rash]};
 lesson.modelDiagrams={...lesson.modelDiagrams,0:tick,1:tick};
 lesson.modelPhotos={...lesson.modelPhotos,1:[rash]};
}());
