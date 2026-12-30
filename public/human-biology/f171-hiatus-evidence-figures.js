/* Hiatus hernia scans from Radiopaedia, with labels and tracing added, and a symptom card.
 * OCR F171: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NHS hiatus hernia: https://www.nhs.uk/conditions/hiatus-hernia/
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.2.1.hiatus']; if(!lesson)return;
 const scan=(name,height,who,id,alt,caption)=>({src:'/human-biology/f171-hiatus-'+name+'.svg',width:360,height,assessmentSensitive:true,alt,caption,
  credit:'Case courtesy of '+who+', Radiopaedia.org, rID '+id,source:'https://radiopaedia.org/cases/'+id,
  licence:'https://radiopaedia.org/licence',licenceName:'CC BY-NC-SA 3.0 (Radiopaedia licence)',adaptation:'Cropped, labelled and traced'});
 const barium=scan('barium',454,'Mohamed El Deen','47593','Barium swallow of a small sliding hiatus hernia, traced and labelled. The white oesophagus runs down the middle of the chest. A small pouch of the top of the stomach sits above the diaphragm, then narrows where it passes through. The rest of the stomach is below.','Barium swallow: a small sliding hiatus hernia.');
 const card={src:'/human-biology/f171-hiatus-symptom-card.svg',width:300,height:118,compact:true,assessmentSensitive:true,caption:'A symptom, in the patient\u2019s own words.',
  alt:'A patient says: I wake with a burning feeling. Symptoms are what a patient reports.'};
 lesson.modelDiagrams={...lesson.modelDiagrams,2:[barium,card]};
 lesson.ctDiagrams=[
  scan('ct-across',381,'Adam Ramsey','71373','CT slice across the chest. The stomach, holding black gas above grey fluid, lies in the chest between the heart and the spine.','CT slice across the chest: a large hiatus hernia.'),
  scan('ct-front',402,'Adam Ramsey','71373','CT view from the front. A large part of the stomach, full of gas, sits above a wide gap in the diaphragm, between the two lungs.','CT view from the front: stomach above the diaphragm.'),
  scan('ct-side',442,'Adam Ramsey','71373','CT view from the side. The stomach, with gas inside, sits above the diaphragm behind the heart and in front of the aorta.','CT view from the side: stomach behind the heart.')];
}());
