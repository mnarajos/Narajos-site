/* F171 parasite routes and evidence; route diagrams plus two outside images (Radiopaedia, CC BY-NC-SA 3.0).
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * CDC Fasciola: https://www.cdc.gov/liver-flukes/fasciola/
 * CDC cystic echinococcosis: https://www.cdc.gov/echinococcosis/about/about-cystic-echinococcosis-ce.html
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.3.1.worms'];if(!lesson)return;
 const fig=(name,height,alt,caption,sensitive=false)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,assessmentSensitive:sensitive,alt,caption});
 const fluke=fig('f171-fluke-ingestion',620,
  'A life cycle in six stages: egg in water, larva multiplying in a water snail, cysts on watercress, eaten by a person, young fluke migrating through the gut wall and liver, adult fluke in the bile ducts whose eggs leave in faeces. Cooking the watercress kills the cysts.',
  'Sheep and cattle are the usual animals infected. People join the cycle by eating raw watercress. Cooking kills the cysts, but washing cannot be relied on to remove them.');
 const hydatid=fig('f171-hydatid-ingestion',650,
  'A life cycle in six stages: egg in dog faeces, egg swallowed and larva hatching in the small intestine, larva carried in the blood to the liver or lungs, hydatid cyst, dog eating the infected organ, adult tapeworm in the dog. Washing hands and not giving raw offal to dogs break the cycle.',
  'The animal that swallows the eggs is usually a sheep. A person can swallow them by accident, but the cycle only continues if a dog eats an organ with a cyst in it.',true);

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
