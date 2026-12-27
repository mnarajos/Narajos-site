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
    assert(current.some(candidate => candidate.from === item.from), `${source}: missing original exam-practice item`);
    count++;
  }
}
console.log(`OCR lessons retain ${count} copied exam-practice items with source metadata.`);
