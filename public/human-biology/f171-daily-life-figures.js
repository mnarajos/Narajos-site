/* F171 applied impact schematics; all examples are conditional, not prescriptions.
 * OCR Human Biology specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NHS motor neurone disease: https://www.nhs.uk/conditions/motor-neurone-disease/
 * NHS abdominal aortic aneurysm: https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/
 * NHS Crohn's disease: https://www.nhs.uk/conditions/crohns-disease/
 * NHS kidney disease treatments: https://www.nhs.uk/conditions/kidney-disease/treatment/
 * Images are original teaching examples; no real person or schedule is represented.
 */
(function(){
 'use strict';
 function fig(file,height,alt,caption){return {src:'/human-biology/'+file+'.svg',width:280,height,compact:true,assessmentSensitive:true,alt,caption};}
 const measures=fig('f171-aorta-measurements',350,'A schematic scan view can show aortic diameter, while a cuff measures arterial pressure. These are different measurements; the diagram is not a patient scan.','Compare the measurements. Monitoring can involve different checks for aortic diameter and blood pressure; the image does not show a patient result.');
 const activity=fig('f171-activity-breathlessness',334,'A flow chart: climbing stairs raises the muscles’ need for oxygen; if the lungs or airways limit the supply, breathlessness can lead a person to pause. Experiences vary.','Follow the chain from extra demand to limited supply to a pause. This explains one possible experience; it is not a diagnosis.');
 const fatigueActivity=fig('f171-activity-breathlessness',334,'A flow chart: climbing stairs raises the muscles’ need for oxygen; if the supply is limited, tiredness can lead a person to pause. Experiences vary.','Follow the chain from extra demand to limited supply to a pause. Fatigue can restrict exercise, but the effect differs between people.');
 const walking=fig('f171-walking-mechanisms',456,'Schematic examples show a disrupted nerve signal, inflammation restricting a joint and a weakened curved bone under load. Each may affect walking by a different route. The diagrams do not establish an individual diagnosis.','Compare the three possible mechanisms. Different nervous, joint or bone changes can contribute to walking difficulties; symptoms and support needs vary.');
 function add(key,index,items){const lesson=window.KeystoneHumanLessons?.['f171/1.2.1.'+key];if(!lesson)return;lesson.explainDiagrams={...lesson.explainDiagrams,[index]:[...(lesson.explainDiagrams?.[index]||[]),...items]};}
 window.KeystoneF171DailyLifeRecaps={
  'f171/1.2.1.aorta/3':[measures],
  'f171/1.2.1.airways/3':[activity],
  'f171/1.2.1.oxygen/4':[fatigueActivity],
  'f171/1.2.1.tissues/3':[walking]
 };
 add('aorta',3,[measures]);add('airways',3,[activity]);add('oxygen',4,[fatigueActivity]);add('tissues',3,[walking]);
})();
