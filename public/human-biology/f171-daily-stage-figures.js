/* Conditional examples of symptoms and daily activities, not individual advice.
 * OCR F171: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NHS reflux: https://www.nhs.uk/conditions/heartburn-and-acid-reflux/
 * NHS Parkinson's: https://www.nhs.uk/conditions/parkinsons-disease/symptoms/
 */
(function () {
 'use strict';
 const lessons=window.KeystoneHumanLessons||{};
 const fig=(name,height,alt,caption)=>({src:'/human-biology/'+name+'.svg',width:280,height,compact:true,assessmentSensitive:true,alt,caption});
 const start=fig('f171-starting-movement',382,'A flow chart: dopamine-producing neurones are lost, less dopamine reaches movement control areas, starting a movement becomes harder, and a pause may come before the first step.','Follow the chain from lost neurones to a pause before the first step. Not everyone with Parkinson’s has this symptom.');
 const management=lessons['f171/2.2'];if(management)management.modelDiagrams={...management.modelDiagrams,0:start};
}());
