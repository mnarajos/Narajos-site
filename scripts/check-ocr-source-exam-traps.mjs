import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Every original exam-practice item remains available alongside OCR-specific
// additions. Its source stays in metadata, even when the teaching is adapted.
const routes = {
  replication:'replication', osmosis:'osmosis', nucleic:'nucleic', membrane:'membranes',
  code:'gene-code', stemcells:'stem-cells', meiosisvar:'meiosis-variation', polysac:'polysaccharides',
  enzfactors2:'enzyme-inhibitors', proteins:'proteins', active:'active', water:'water',
  transcription:'gene-transcription', tests:'tests', diffusion:'diffusion', atp:'atp',
  mitosis:'mitosis', 'model-cell-aqa':'model-cell', chromat:'chromatography', meiosis:'meiosis',
  enzymes:'enzymes', lipids:'lipids', translation:'gene-translation', mitindex:'mitindex',
};
const removed = JSON.parse(readFileSync('data/ocr-biology-a/module2/exam-practice-removals.json', 'utf8')).items;
let count = 0;
for (const [source, route] of Object.entries(routes)) {
  const original = JSON.parse(readFileSync(`data/ocr-biology-a/module2/${source}-source.json`, 'utf8'));
  const context = { window: {} };
  vm.runInNewContext(readFileSync(`public/ocr-biology-a/module2/${route}/exam-tips.js`, 'utf8'), context);
  const current = Object.values(context.window.OcrExamTraps || {}).flat();
  for (const item of original.examTraps || []) {
    const replacements = {
      transcription: ['AQA report, November 2020, Paper 1: some students said that RNA polymerase forms hydrogen bonds, or bonds between bases.', 'OCR H420/02 June 2022 Q16(b)(ii)'],
      active: ['AQA report and mark scheme, June 2024, Paper 1: ‘channel protein’ was rejected for active transport.', 'OCR H420/01 November 2020 Q16(b)(i)'],
      translation: ["AQA report, November 2020, Paper 1: students confused tRNA with amino acids, and few mentioned ATP.", "OCR H420/03 June 2025 Q4(a)"],
      enzymes: ["AQA report, June 2018, Paper 1: only 18% of students explained the effect on bonds in the substrate.", "OCR H420/01 June 2025 Q17(a)(iii)"],
      meiosisvar: ["AQA report, June 2023, Paper 1: some students wrote about natural selection or migration, and many left out homologous pairs.", "OCR H420/02 November 2020 Q19(b)(i)"],
      water: ["AQA report and mark scheme, June 2019, Paper 1: ‘aids transpiration’ was not credited.", "OCR H420/01 June 2022 Q17, which lists cohesion and a transpiration stream among its indicative points"],
      stemcells: ["AQA reports, June 2019 and November 2021, Paper 2: few students said that the stem cells divide.", "OCR H420/03 June 2024 Q5(f)(i), which credits stem cells differentiating into specialised cells"],
      code: ["AQA report and mark scheme, June 2018, Paper 1: ‘bases’ and ‘produce’ were common errors, and ‘produces’ was rejected.", "OCR H420/02 June 2022 Q16(b)(iv), which lists genetic-code degeneracy and a substitution leaving the amino acid unchanged as indicative points"],
      replication: ["AQA report, November 2020, Paper 1: students confused bases with nucleotides, and said that DNA polymerase forms hydrogen bonds.", "OCR H420/03 June 2023 Q7(b)"],
      enzfactors2: ["AQA report, June 2023, Paper 1: ‘loss of specificity’ was not enough.", "OCR H420/01 June 2025 Q17(a)(ii)"],
    };
    const replacement = replacements[source];
    const removal = removed.find(record => record.source === source && record.originalFrom === item.from);
    if (replacement && item.from === replacement[0]) {
      assert(current.some(candidate => candidate.from.includes(replacement[1])), `${source}: missing OCR-evidenced replacement`);
    } else if (removal) {
      assert.equal(removal.snapshotQuestion, item.exam, `${source}: removal is for a different source question`);
      assert(removal.reason.length > 20 && removal.retainedOcrCitation.includes('OCR H420'), `${source}: missing reason or OCR evidence`);
      assert(!current.some(candidate => candidate.from === item.from), `${source}: removed practice is still offered`);
      assert(current.some(candidate => candidate.from.includes(removal.retainedOcrCitation)), `${source}: missing retained OCR-based practice`);
    } else {
      assert(current.some(candidate => candidate.from === item.from), `${source}: missing original exam-practice item`);
    }
    count++;
  }
}
console.log(`OCR source-practice items checked: ${count} retained, replaced or recorded as removed.`);
