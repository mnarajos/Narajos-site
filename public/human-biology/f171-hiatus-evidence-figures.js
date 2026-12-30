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
 const barium=scan('barium',360,'Mohamed El Deen','47593','Barium swallow of a small sliding hiatus hernia, traced and labelled. The oesophagus, the hernia and the stomach are shaded as one continuous tube, with dashed lines showing the oesophagus carrying on up towards the neck. The hernia is a small pouch of stomach above the diaphragm.','Barium swallow X-ray, seen from the front.');
 const card={src:'/human-biology/f171-hiatus-symptom-card.svg',width:300,height:118,compact:true,assessmentSensitive:true,caption:'A symptom, in the patient\u2019s own words.',
  alt:'A patient says: I wake with a burning feeling. Symptoms are what a patient reports.'};
 lesson.modelDiagrams={...lesson.modelDiagrams,2:[barium,card]};
 lesson.ctDiagrams=[
  scan('ct-across',301,'Adam Ramsey','71373','Axial CT slice of the chest, labelled. The hernia lies between the heart and the spine. The aorta, pulmonary artery and vena cava are shaded at the front, and the aorta again beside the spine.','Axial CT: a slice across the chest.'),
  scan('ct-front',316,'Adam Ramsey','71373','Coronal CT of the chest, labelled. The hernia sits above a wide gap in the diaphragm, between the right and left lungs. The aorta and pulmonary arteries are shaded above it.','Coronal CT: a view from the front.'),
  scan('ct-side',356,'Adam Ramsey','71373','Sagittal CT of the chest, labelled. The hernia sits above the diaphragm, behind the heart. The pulmonary artery leaves the heart and the aorta arches over it.','Sagittal CT: a view from the side.')];
}());
