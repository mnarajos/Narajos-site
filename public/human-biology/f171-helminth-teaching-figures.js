/* F171 parasite routes and evidence; schematics plus two outside images (Radiopaedia, CC BY-NC-SA 3.0).
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * CDC Fasciola: https://www.cdc.gov/liver-flukes/fasciola/
 * CDC cystic echinococcosis: https://www.cdc.gov/echinococcosis/about/about-cystic-echinococcosis-ce.html
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.3.1.worms'];if(!lesson)return;
 const fig=(name,height,alt,caption,sensitive=false)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,assessmentSensitive:sensitive,alt,caption});
 const fluke=fig('f171-fluke-ingestion',305,
  'A schematic shows a freshwater plant carrying liver-fluke larvae, followed by ingestion of the raw contaminated plant. Eating contaminated raw freshwater plants can transmit Fasciola; not every plant is contaminated.',
  'Follow the possible route from contaminated freshwater plants to ingestion. Avoiding uncooked aquatic plants from unsafe sources can reduce risk; the symbols are schematic.');
 const hydatid=fig('f171-hydatid-ingestion',335,
  'A schematic shows eggs from infected dog faeces contaminating a hand and potentially reaching the mouth before eating. Handwashing interrupts this possible route; not every dog carries the parasite.',
  'Follow the possible hand-to-mouth route from infected dog faeces. Handwashing before eating reduces the chance of swallowing eggs; contact alone does not establish infection.',true);
 const cyst=fig('f171-cyst-evidence',300,
  'A schematic scan display shows a circular cyst in an outline of the liver. The image is structural evidence; a cyst alone does not identify a parasite or establish its cause.',
  'Locate the cyst on this fictional scan schematic. It shows a structural change, but its appearance alone does not identify the organism or cause.');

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
 lesson.comparisonFigures={...lesson.comparisonFigures,0:[fluke],1:[hydatid,cyst]};
 lesson.modelDiagrams={...lesson.modelDiagrams,0:cyst,1:hydatid};
 lesson.modelPhotos={...lesson.modelPhotos,0:[ct,gross]};
}());
