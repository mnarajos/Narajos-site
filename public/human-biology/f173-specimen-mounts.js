/* F173 2.1: choose a light-microscope mount and distinguish an error from a hazard. */
(function () {
  "use strict";
  const key = "f173/2.1.mounts";
  const lesson = {
    title: "Which mount suits the observation?",
    goal: "Choose a wet or dry mount, explain a misleading observation and link a microscope hazard to a control.",
    revision: 1, practice: "a2",
    explain: ["A mount holds a specimen in place so light can pass through it to the objective lens. First decide what you need to see. A dry, thin strand of hair can be viewed on a slide without adding a liquid. Its outline is visible and its shape is stable in air."],
    takeHome: [
      "A dry mount suits a thin, dry specimen that keeps its shape in air. A wet mount holds the specimen in a suitable liquid.",
      "Air bubbles or folded material can obscure the feature you want to see. Check another field before interpreting an unfamiliar outline.",
      "Begin at low power to find the specimen. Leave clearance between slide and objective to protect the glass and the lens."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "choice", heading: "What feature needs to stay visible?", paragraphs: [
      ...lesson.explain,
      "A thin piece of onion epidermis dries and curls in air. A drop of water under a coverslip holds the peel flat and hydrated for a short observation. A wet mount can also allow a living specimen to move, provided the liquid and conditions suit it."
    ]},
    {type: "input", key: "error", heading: "Does every outline belong to the specimen?", paragraphs: [
      "Suppose the onion slide shows rows of joined, brick-shaped outlines. There is also one large, perfectly round outline with a dark rim that crosses several rows. Air trapped under the coverslip can produce that appearance. Compare another part of the peel to see whether the round outline follows the pattern of the cells.",
      "A folded peel can show overlapping cell outlines from two layers. More magnification enlarges the overlap too. Finding a flat region can reveal a clear single layer."
    ]},
    {type: "ask", id: "flat-region", q: kit.choice("flat-region", "Interpret", "Two layers of onion cell outlines cross in a fold. The aim is to measure one cell's width. Which change gives the clearest boundaries?", 1, [
      ["Use higher magnification on the fold.", "This enlarges both layers and leaves their boundaries overlapping."],
      ["Move to a flat, single-layer region.", ""],
      ["Include both layers in the width measurement.", "That distance may combine parts of two cells."]
    ], "A single layer lets you follow both edges of the same cell.", ["Decide which edges the measurement needs."], "Revisit the folded peel.")},
    {type: "input", key: "handling", heading: "Which problem could injure someone?", paragraphs: [
      "An unclear image is an observation error. A cracked slide is a hazard because broken glass can cut skin. Report damaged glass and follow the laboratory's glass-disposal procedure. Handle intact slides by their edges.",
      "Locate and centre the specimen in the wider field at low power. A higher-power objective shows a smaller area, so an off-centre specimen may disappear from view. When switching to a higher-power objective, watch the clearance as the lens moves into position and use fine focus. Driving the lens into the slide can break the glass and damage the objective."
    ]},
    {type: "ask", id: "select-mount", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "One student wants to see the outline of a dry wool fibre. Another wants to see movement in living cells supplied in a suitable liquid. Choose a mount for each and justify it. A third student finds a cracked coverslip. Explain why changing the focus is insufficient.",
      ["A dry mount preserves the outline of the thin fibre without added liquid.", "A temporary wet mount with the suitable liquid supports the living cells during observation.", "The crack is a physical hazard. Stop using the damaged glass and follow the laboratory procedure."],
      "The fibre holds its shape in air, so a dry mount suits an outline observation. The cells need to remain in their suitable liquid to observe movement, so use a wet mount. Changing focus might move the crack out of view, but the glass could still cut someone. Report and replace the damaged coverslip safely.",
      ["Consider what each specimen needs during the observation. What risk remains even if the image looks clear?"]
    )}
  ]);
})();
