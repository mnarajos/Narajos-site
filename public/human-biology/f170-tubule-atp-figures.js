/* Original, qualitative schematic; mechanism checked against:
 * https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney
 * https://openstax.org/books/anatomy-and-physiology-2e/pages/25-6-tubular-reabsorption
 */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.1.surfaces"];
  if (!lesson) return;
  const figure = {
    src: "/human-biology/f170-tubule-atp.svg", width: 280, height: 370, compact: true,
    alt: "A mitochondrion in a renal tubule cell releases energy. Active transport of glucose needs this energy, so glucose is reabsorbed.",
    caption: "Follow the link from the mitochondrion to active transport. Other steps in reabsorption are left out."
  };
  lesson.comparisonFigures = {...lesson.comparisonFigures, 0: [...(lesson.comparisonFigures?.[0] || []), figure]};
  const previous = lesson.modelDiagrams?.[1];
  lesson.modelDiagrams = {...lesson.modelDiagrams, 1: [...(Array.isArray(previous) ? previous : previous ? [previous] : []), figure]};
})();
