/* Original teaching models for F170 organelle evidence. Review references:
 * https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf
 * https://www.ncbi.nlm.nih.gov/books/NBK9889/
 * https://www.ncbi.nlm.nih.gov/books/NBK9897/
 * Models are simplified; the destination pattern is the lesson's fictional example.
 */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.3.evidence"];
  if (!lesson) return;
  const figure = (file, height, alt, caption) => ({src: "/human-biology/" + file + ".svg", width: 280, height, compact: true, alt, caption});
  const assembly = figure("f170-ribosome-assembly", 354,
    "Ribosomal subunits made in the nucleolus leave the nucleus through a nuclear pore. They join on messenger RNA to form a ribosome, which makes a polypeptide.",
    "Each ribosome is made of two ribosomal subunits, one large and one small. They are made in the nucleolus, leave through a nuclear pore, then join on mRNA to make a polypeptide.");
  const types = figure("f170-ribosome-types", 250,
    "A human cell with free ribosomes and ribosomes on rough ER. Both are 80S.",
    "Free ribosomes and ribosomes on rough ER are the same type, 80S. Bacterial ribosomes are smaller, 70S. Mitochondria have their own type.");
  const er = figure("cell-er-comparison", 330,
    "Rough ER is flattened sacs with ribosomes on the outer surface. Smooth ER is a network of tubes without ribosomes.",
    "Rough ER has ribosomes on its surface and receives the proteins they make. Smooth ER has none and makes many lipids.");
  const routing = figure("cell-protein-routing", 468,
    "Protein, shown as red dots, is made on rough ER and moves to the Golgi in a vesicle. The Golgi sorts proteins to a lysosome, or to a secretory vesicle that releases them outside the cell. Red dots appear at every stage.",
    "The red dots are protein. Follow them from the rough ER through the Golgi, then compare the two destinations. The drawing is simplified.");
  const misrouting = figure("f170-enzyme-misrouting", 226,
    "In a usual cell most of the enzyme goes from the Golgi to lysosomes and little goes outside. In this cell little goes to lysosomes and most goes outside.",
    "A thicker arrow means more enzyme. In this cell the enzyme is made but sent to the wrong place. This does not show which sorting step failed.");
  lesson.explainDiagrams = {...lesson.explainDiagrams, 0: [assembly], 1: [types], 2: [er, routing]};
  lesson.modelDiagrams = {...lesson.modelDiagrams, 0: routing, 1: misrouting};
})();
