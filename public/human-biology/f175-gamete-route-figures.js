/* F175 gamete routes: original schematic and existing F170 pathway.
 * OCR specification: https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * Oviduct anatomy and transport: https://www.ncbi.nlm.nih.gov/books/NBK547660/
 * Schematics show routes, not an anatomical section or patient data.
 */
(function () {
 'use strict';
 const lesson=window.KeystoneHumanLessons?.['f175/a1'];if(!lesson)return;
 const sperm={src:'/human-biology/f170-male-side-view.svg',width:340,height:340,compact:true,
  alt:'A simplified side view with the front of the body on the left. Labels name the vas deferens, bladder, seminal vesicle, prostate, epididymis, testis and urethra. The vas deferens runs from the epididymis up and over the bladder.',
  caption:'Follow sperm from the testis into the epididymis, along the vas deferens and out through the urethra. The seminal vesicle and the prostate add fluid. Simplified side view, not to scale; only one testis is shown.'};
 const oocyte={src:'/human-biology/f170-female-reproductive-anatomy.svg',width:480,height:290,compact:true,assessmentSensitive:true,
  alt:'Frontal section of the female reproductive system. An oviduct curves from each side of the uterus and ends in a fringed opening near an ovary. The uterus leads down through the cervix to the vagina.',
  caption:'Follow the released oocyte from the ovary, into the fringed opening of the oviduct and along the oviduct towards the uterus. Cilia and muscular contractions help move it. Simplified, not to scale.'};
 lesson.explainDiagrams={...lesson.explainDiagrams,0:[sperm],1:[oocyte]};
}());
