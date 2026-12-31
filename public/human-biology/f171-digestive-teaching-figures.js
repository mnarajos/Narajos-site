/* Original F171 digestive-structure teaching schematics.
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * NIDDK Crohn's disease: https://www.niddk.nih.gov/health-information/digestive-diseases/crohns-disease
 * NIDDK GER and GERD: https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults
 * Disease distribution and effects vary; the examples are schematic, not clinical images.
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f171/1.2.1.digestive'];
 if(!lesson)return;
 const uptake={src:'/human-biology/f171-intestinal-absorption.svg',width:280,height:390,compact:true,assessmentSensitive:true,
  alt:'A simplified comparison shows nutrients crossing a section of intestinal lining into blood. If extensive small-intestinal inflammation impairs absorption, fewer nutrients may enter the blood despite similar intake. The arrows are illustrative, not measurements.',
  caption:'Follow nutrients across the lining. If sufficient absorptive intestine is inflamed, uptake can fall despite similar intake; the arrows are illustrative rather than measured amounts.'};
 const hiatus={src:'/human-biology/f171-hiatus-position.svg',width:480,height:262,compact:true,
  alt:"Two front views compared. In the usual position the oesophagus passes through the diaphragm and the junction with the stomach is below it. In the sliding hiatus hernia the junction and the top of the stomach are above the diaphragm. Acidic stomach contents can reflux upwards into the oesophagus when the barrier is weakened.",
  caption:"Compare where the junction is. In a sliding hiatus hernia the junction itself slides up through the opening in the diaphragm, and it can slide back down. In the other main type, a rolling hiatus hernia, the junction stays below the diaphragm and part of the stomach pushes up beside the oesophagus. Symptoms are not inevitable."};
 lesson.explainDiagrams={...lesson.explainDiagrams,0:[uptake,hiatus],1:[uptake],2:[hiatus]};
 lesson.modelDiagrams={...lesson.modelDiagrams,0:hiatus,1:[hiatus,uptake]};
}());
