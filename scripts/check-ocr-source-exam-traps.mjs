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
    };
    const replacement = replacements[source];
    if (replacement && item.from === replacement[0]) {
      assert(current.some(candidate => candidate.from.includes(replacement[1])), `${source}: missing OCR-evidenced replacement`);
    } else {
      assert(current.some(candidate => candidate.from === item.from), `${source}: missing original exam-practice item`);
    }
    count++;
  }
}
console.log(`OCR lessons retain or explicitly replace ${count} copied exam-practice items with source metadata.`);
