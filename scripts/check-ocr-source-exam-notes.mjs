import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// The original exam notes must remain available in the copied lesson. OCR
// adaptations can use clearer or board-appropriate wording in take-home notes.
const lessons = [
  ['osmosis', 'osmosis/pilot.js', 'OcrOsmosisCopy', /osmosis describes the net movement of water/i],
  ['nucleic', 'nucleic/lesson.js', 'OcrNucleicCopy', /glycosidic.*ester.*peptide.*phosphodiester.*hydrogen/i],
  ['active', 'active/lesson.js', 'OcrCellCopy', /facilitated diffusion is passive.*sodium.*potassium/i],
  ['atp', 'atp/lesson.js', 'OcrAtpCopy', /energy is transferred or released, not created/i],
  ['mitosis', 'mitosis/lesson.js', 'OcrMitosisCopy', /interphase.*not mitosis.*sister chromatids.*not homologous/i],
  ['meiosis', 'meiosis/lesson.js', 'OcrMeiosisCopy', /meiosis I.*homologous.*meiosis II.*sister chromatids/i],
  ['enzymes', 'enzymes/lesson.js', 'OcrEnzymesCopy', /enzymes lower activation energy.*not used up/i],
  ['transcription', 'gene-transcription/lesson.js', 'OcrGeneCopy', /base is part of a nucleotide.*template triplet.*RNA triplet/i],
];
for (const [source, route, global, content] of lessons) {
  const original = JSON.parse(readFileSync(`data/ocr-biology-a/module2/${source}-source.json`, 'utf8'));
  assert(original.examNotes?.length, `${source}: original exam note is preserved`);
  const context = { window: {} };
  vm.runInNewContext(readFileSync(`public/ocr-biology-a/module2/${route}`, 'utf8'), context);
  const notes = context.window[global]?.takeHome;
  assert(Array.isArray(notes) && notes.some(note => content.test(note)), `${source}: exam-note teaching is visible in take-home messages`);
}
const enzymeReview = JSON.parse(readFileSync('data/ocr-biology-a/module2/enzymes-review.json', 'utf8'));
assert(enzymeReview.questions.some(q => /denatured, not killed/i.test(q.why || '')), 'The enzymes question feedback retains the denaturation distinction');
console.log('OCR copied exam-note teaching is present in the lessons or question feedback.');
