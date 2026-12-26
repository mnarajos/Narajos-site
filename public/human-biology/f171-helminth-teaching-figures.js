/* F171 parasite routes and evidence; route diagrams plus two outside images (Radiopaedia, CC BY-NC-SA 3.0).
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * CDC Fasciola: https://www.cdc.gov/liver-flukes/fasciola/
 * CDC cystic echinococcosis: https://www.cdc.gov/echinococcosis/about/about-cystic-echinococcosis-ce.html
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.3.1.worms'];if(!lesson)return;
 const fig=(name,height,alt,caption,sensitive=false)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,assessmentSensitive:sensitive,alt,caption});
 const fluke=fig('f171-fluke-ingestion',282,
  'A flow diagram: fluke larvae on raw watercress, a person eats the watercress, flukes live in the bile ducts of the liver.',
  'Not all watercress carries flukes. Cooking freshwater plants, or not eating them raw from unsafe water, breaks the route.');
 const hydatid=fig('f171-hydatid-ingestion',380,
  'A flow diagram: tapeworm eggs in the faeces of an infected dog, eggs get onto hands, eggs are swallowed with food, a cyst grows, often in the liver. Washing hands breaks the route before the eggs are swallowed.',
  'Not every dog carries the tapeworm. Washing hands before eating reduces the chance of swallowing eggs.',true);

 const outside=(src,width,height,alt,caption,who,source)=>({src:'/assets/micrographs/'+src+'.webp',width,height,alt,caption,source,credit:'Case courtesy of '+who+', Radiopaedia.org',licence:'CC BY-NC-SA 3.0 (Radiopaedia licence)',licenceUrl:'https://radiopaedia.org/licence',changes:'Converted to WebP'});
 const ct=outside('radiopaedia-hydatid-liver-spleen-ct',471,365,
  'A grey CT scan across the upper abdomen, seen from below. Several round, darker grey areas of different sizes lie in the liver and beside it. The spine is at the bottom centre and the ribs curve around the body.',
  'A CT scan across the upper abdomen. Several round, darker areas of fluid lie in and beside the liver. A scan shows structure; other evidence is needed to name the cause.',
  'Mohammad T. Niknejad','https://radiopaedia.org/cases/hepatic-splenic-and-pulmonary-hydatid-cysts');
 const gross=outside('radiopaedia-hydatid-cyst-liver-gross',630,630,
  'A photograph of a specimen on a dark blue background. Many round, glassy, fluid-filled cysts of different sizes lie together beside a pale, folded sac. A scale bar at the bottom right is labelled 1.0 cm.',
  'A specimen from a case of hydatid disease of the liver. Round fluid-filled cysts of different sizes lie beside a pale, collapsed sac. The scale bar shows 1.0 cm.',
  'Dharam Ramnani','https://radiopaedia.org/cases/hydatid-cyst-of-liver-gross-pathology-1');
 lesson.explainDiagrams={...lesson.explainDiagrams,0:[fluke,hydatid]};
 lesson.comparisonFigures={...lesson.comparisonFigures,0:[fluke],1:[hydatid]};
 lesson.modelDiagrams={...lesson.modelDiagrams,1:hydatid};
 lesson.modelPhotos={...lesson.modelPhotos,0:[ct,gross]};
}());
