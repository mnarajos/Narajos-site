/* F171 initial assessment: schematic methods and fictional worked values.
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NHS blood pressure: https://www.nhs.uk/tests-and-treatments/blood-pressure-test/
 * CDC BMI: https://www.cdc.gov/bmi/faq/
 * Icons and graphs are illustrative and do not show patient results.
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/4.1'];if(!lesson)return;
 const fig=(name,height,alt,caption)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,alt,caption});
 const pressure=fig('f171-blood-pressure-reading',320,'A fictional cuff reading is 128 over 76 millimetres of mercury. A schematic pulse identifies the first number as systolic pressure during ventricular contraction and the second as diastolic pressure between contractions. The waveform is not a recording.','Read the first and second values against the illustrative pulse. Rest, position and cuff fit can affect a reading.');
 const bmi=fig('f171-bmi-example',260,'A fictional person of mass 80 kilograms and height 2.00 metres has BMI 80 divided by 2.00 squared, giving 20 kilograms per square metre. BMI alone does not distinguish muscle from fat or diagnose disease.','Square the height before dividing mass by it. The result is a mass-to-height measure, not a diagnosis or direct body-composition measurement.');
 lesson.explainDiagrams={...lesson.explainDiagrams,1:[pressure],2:[bmi]};
}());
