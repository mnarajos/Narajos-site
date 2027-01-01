/* Simplified liver-function models for OCR Human Biology F170 2.1.3.
 * https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis/definition-facts
 * https://www.ncbi.nlm.nih.gov/books/NBK554597/
 * These are schematic, not patient images; bruising and ascites have multiple causes.
 */
(function () {
  'use strict';
  const lesson = window.KeystoneHumanLessons?.['f170/2.1.3.cirrhosis'];
  if (!lesson) return;
  const figure = (file,height,alt,caption) => ({src:'/human-biology/'+file+'.svg',width:280,height,compact:true,alt,caption});
  const liver = figure('f170-liver-cirrhosis',365,
    'A liver outline is compared with a schematic cirrhotic liver. Dashed bands mark scar tissue around areas of liver tissue.',
    'Compare the illustrative outlines and locate the scar tissue. Cirrhosis can change liver structure and function; these are not scans.');
  const functions = figure('f170-bilirubin-albumin',440,
    'Old red blood cells are broken down, releasing bilirubin. Bilirubin enters the liver and leaves it in bile. The liver also makes albumin, which enters the blood. In a capillary, water is drawn in from outside, where albumin helps to hold it in the blood.',
    'Follow bilirubin from the red blood cells into the liver and out in bile. Then follow albumin from the liver into the blood, where it helps to hold water in the capillaries. Other forces also act on this water.');
  const bruise = figure('f170-liver-bruising',390,
    'Scarred liver tissue may produce fewer clotting proteins. Blood can escape for longer from a damaged small vessel, making bruising more likely.',
    'Trace one possible link from liver damage to bruising. Other factors can also contribute to bleeding or bruising.');
  lesson.explainDiagrams = {...lesson.explainDiagrams,0:[liver],1:[functions]};
  lesson.modelDiagrams = {...lesson.modelDiagrams,0:bruise,1:bruise,2:bruise};
}());
