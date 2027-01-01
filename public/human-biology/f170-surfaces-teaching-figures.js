/* Original schematic teaching models, checked against the OCR Human Biology specification
 * F170 sections 1.1.1 and 1.2.2:
 * https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * Supporting descriptions: https://pubmed.ncbi.nlm.nih.gov/21035933/
 * https://pubmed.ncbi.nlm.nih.gov/15591243/
 * These diagrams simplify cell arrangements; they are not to scale.
 */
(function () {
  'use strict';
  const lesson = window.KeystoneHumanLessons?.['f170/1.1.1.surfaces'];
  if (!lesson) return;
  const figure = (name, height, alt, caption) => ({src: '/human-biology/' + name + '.svg', width: 280, height, compact: true, alt, caption});
  const surfaces = figure('f170-surface-comparison', 495,
    'Microvilli increase the membrane area facing a lumen. Cilia extend from a lining and move mucus along it. A thin alveolar lining lies between air and blood, providing a short diffusion path.',
    'Compare movement at each surface: microvilli increase area for transport, cilia move material along the lining, and gas diffuses across a thin alveolar barrier. Diagrams are not to scale.');
  const tubule = figure('f170-tubule-transport', 395,
    'A renal tubule cell has microvilli on the surface that faces the filtrate. Glucose is reabsorbed through the cell into the blood by active transport, which needs energy released by a mitochondrion.',
    'Follow glucose from the filtrate, through the cell, into the blood. Other steps in reabsorption are left out.');
  const limits = figure('f170-tubule-limits', 380,
    'Two renal tubule cells face filtrate. One has few microvilli and less membrane surface area; the other has many microvilli but few mitochondria, so little energy for active transport.',
    'Compare the two changes. Either less surface area or less energy for active transport can reduce reabsorption.');
  const liver = figure('f170-hepatocyte-features', 262,
    'A simplified hepatocyte with labels for rough ER (membranes with dots for ribosomes), smooth ER (tubes with no ribosomes), the nucleus and glycogen granules. A wavy arrow labelled protein runs from the rough ER out across the cell membrane.',
    'Locate rough and smooth ER and the stored glycogen. Rough ER makes proteins for secretion; smooth ER processes lipids and drugs; glycogen stores glucose. The route for protein secretion is simplified; the Golgi and vesicles are omitted.');
  const stomach = figure('f170-gastric-mucus', 338,
    'Two tall surface mucous cells of the stomach lining, each with a nucleus near its base and vesicles of mucus near its top. One vesicle has fused with the cell surface and is releasing mucus. A mucus layer containing bicarbonate lies between the cells and the acid and enzymes in the stomach lumen.',
    'Follow a vesicle to the cell surface, where it releases mucus. The mucus layer holds bicarbonate and protects the lining from stomach acid and digestive enzymes.');
  const cilia = figure('f170-cilia-movement', 330,
    'Cilia on the tracheal lining move mucus and trapped particles towards the throat. Cilia in the oviduct help move an oocyte towards the uterus.',
    'Follow the arrows along each lining. Oviduct muscle contractions also help move the oocyte; the views are simplified.');
  const alveolus = figure('f170-alveolar-barrier', 288,
    'Oxygen diffuses from alveolar air across a thin alveolar cell and capillary wall into blood; carbon dioxide diffuses the other way.',
    'Follow oxygen to blood and carbon dioxide to the air. The layers are enlarged and separated for clarity.');
  lesson.explainDiagrams = {...lesson.explainDiagrams, 0: [surfaces]};
  lesson.comparisonFigures = {...lesson.comparisonFigures, 0: [tubule], 1: [liver], 2: [cilia], 3: [alveolus], 4: [stomach]};
  lesson.modelDiagrams = {...lesson.modelDiagrams, 0: tubule, 1: tubule, 2: limits};
}());
