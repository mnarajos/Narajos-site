/* F170 1.1.2 "Microscopy measurements and cell fractionation" as one page that alternates
   input and questions. Only the opening check is GCSE level. Every later question needs the
   specification content or a Level 3 use of it (see the progression standard, section 6).
   Saved answers are keyed by the explicit ids below, so keep them when teaching is added or moved.
   New questions are drafts for teacher review. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.2"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (id, label, prompt, answer, options, explanation, hints, reteach) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {id, label, reteach});

  const units = choice("pre", "", "How many micrometres (µm) are in 1 millimetre (mm)?", 2,
    [["10 µm", "1 mm is divided into 1,000 µm. Each step from millimetre to micrometre is a factor of 1,000."],
     ["100 µm", "1 mm is divided into 1,000 µm, not 100."],
     ["1,000 µm", ""],
     ["1,000,000 µm", "That is the number of nanometres in 1 mm. A micrometre is 1,000 times smaller than a millimetre."]],
    "1 mm = 1,000 µm, and 1 µm = 1,000 nm. Convert to the same unit before dividing two lengths.",
    ["A micrometre is a thousandth of a millimetre."], lesson.activate[1]);

  const scale = [
    choice("scale-ratio", "Recall", "A micrograph is enlarged on a screen. Which value stays the same?", 1,
      [["The width of a cell, measured in pixels.", "Enlarging the image makes every length cover more pixels."],
       ["The ratio of a cell's width to the scale bar's length.", ""],
       ["The actual length that one pixel of the image represents.", "After enlargement one pixel represents a smaller actual length."],
       ["The magnification of the image.", "Enlarging the image increases its magnification."]],
      "The structure and the scale bar are enlarged together, so the ratio of their lengths does not change. That ratio is what you use to find actual size.",
      ["Which two measurements are scaled together when an image is resized?"],
      "Read the scale bar paragraph and look at the two measured lengths in the diagram."),
    choice("scale-pixels", "Apply", "On a micrograph a cell is 66 pixels wide. The 20 µm scale bar is 110 pixels long. What is the cell's actual width?", 2,
      [["About 33 µm", "You divided the bar by the cell. Divide the cell's width by the bar's length first, then multiply by 20 µm."],
       ["About 0.6 µm", "0.6 is the fraction of one bar. Multiply it by the bar's 20 µm label to find actual size."],
       ["About 12 µm", ""],
       ["About 66 µm", "Pixels are units of the image, not micrometres. Use the ratio with the bar's label."]],
      "⟦66|110⟧ = 0.6 of one bar, and 0.6 × 20 µm = 12 µm.",
      ["Divide the cell's width by the bar's length, then multiply by what the bar represents."],
      "Read the scale bar paragraph and follow the worked numbers in the diagram."),
    choice("scale-mito", "Link", "A different micrograph has a 2 µm scale bar that measures 25 mm. A mitochondrion on the print measures 30 mm. What is its actual length?", 0,
      [["About 2.4 µm", ""],
       ["About 1.7 µm", "You divided the bar by the mitochondrion. Divide the mitochondrion's length by the bar's length, then multiply by 2 µm."],
       ["About 15 µm", "You divided 30 by 2. Compare the 30 mm with the bar's length on the print (25 mm), not with its label."],
       ["About 24 µm", "Check the label: this bar represents 2 µm, not 20 µm."]],
      "⟦30 mm|25 mm⟧ = 1.2 of one bar, and 1.2 × 2 µm = 2.4 µm. Both lengths are in millimetres, so the units cancel.",
      ["Compare the two lengths on the print first. They are in the same units."],
      "Go back to the scale bar paragraph and repeat the three steps with the new numbers.")
  ];

  const magnification = [
    choice("mr-enlarge", "Recall", "The same micrograph is printed twice as wide. Which statement is correct?", 0,
      [["Magnification has doubled, but the resolution is unchanged.", ""],
       ["Both the magnification and the resolution have doubled.", "Enlarging does not make two close points easier to tell apart. Resolution is unchanged."],
       ["Resolution has doubled, because the image is larger.", "Resolution is the ability to distinguish two nearby points. A larger print does not improve it."],
       ["Neither has changed, because the scale bar is enlarged too.", "The print is twice as wide for the same structure, so magnification has doubled."]],
      "Magnification is image size divided by actual size, so a print twice as wide has twice the magnification. Resolution is set by the microscope and is not improved by enlarging.",
      ["Separate how large the image is from how much detail it contains."],
      "Read the magnification and resolution paragraph and look at the enlarged blur."),
    choice("mr-print", "Apply", "A nucleus is 12 mm wide on a print at ×2,000. Two structures inside it merge into one blur. Which gives its actual width and the effect of a larger print?", 3,
      [["0.006 µm; a larger print reveals the two structures.", "⟦12 mm|2,000⟧ is 0.006 mm, which is 6 µm. Enlarging the print does not resolve detail."],
       ["24,000 µm; the structures stay merged.", "Actual size is image size divided by magnification. Multiply only to find image size."],
       ["6 µm; a larger print resolves them because magnification is greater.", "The width is correct, but magnification does not add resolution. A larger print spreads out the same blur."],
       ["6 µm; the structures stay merged.", ""]],
      "⟦12 mm|2,000⟧ = 0.006 mm = 6 µm. A larger print enlarges the same blur without resolving the two structures.",
      ["Rearrange magnification = ⟦image size|actual size⟧, then convert the answer to µm."],
      "Go back to the magnification paragraph. Find the formula, then check the units of your answer."),
    choice("mr-bar", "Strategy", "A 2 µm scale bar is 8 mm long on a print. What is the magnification of the print?", 1,
      [["×4", "The two lengths must be in the same units. Convert 8 mm to µm before dividing."],
       ["×4,000", ""],
       ["×400", "8 mm is 8,000 µm, not 800 µm. Check the conversion."],
       ["×0.00025", "That divides the actual length by the image length. Magnification is image size ÷ actual size."]],
      "Magnification = ⟦image size|actual size⟧. 8 mm = 8,000 µm. Magnification = ⟦8,000|2⟧ = × 4,000. The image is 4,000 times its actual size.",
      ["Convert both lengths to the same unit, then divide image length by actual length."],
      "Go back to the magnification paragraph and the printed bar diagram.")
  ];

  const preparation = [
    choice("prep-thin", "Recall", "Why is a thin section used for light microscopy of tissue?", 2,
      [["A thin section is easier to keep alive on the slide.", "A fixed section is not alive. Thinness reduces how many layers overlap."],
       ["It reflects more light back from its surface.", "Light passes through the specimen in transmitted light microscopy. Surface reflection is not used."],
       ["Light passes through with less overlap of layers.", ""],
       ["It increases the resolution of the objective lens.", "The resolution is set by the microscope, not by how thin the specimen is."]],
      "In transmitted light microscopy a thin specimen lets light pass through and reduces overlapping layers, so the image is clearer. A microtome cuts the sections.",
      ["Light has to pass through the specimen. What gets in the way if the specimen is thick?"],
      "Read the preparation paragraph and find the sentence about thin specimens."),
    choice("prep-living", "Apply", "A student wants to watch cilia on cells from a fresh airway sample beat. Which preparation is most suitable?", 2,
      [["A fixed, stained thin section viewed with a light microscope.", "Fixing kills the cells, so no movement can be seen."],
       ["A thin section coated for scanning electron microscopy.", "Preparing a specimen for an electron microscope does not keep it alive, so it cannot show beating."],
       ["A temporary wet mount of the living cells, viewed with a light microscope.", ""],
       ["A stained thin section viewed with a transmission electron microscope.", "A stained, thin, prepared section is not alive. Stain improves contrast, not movement."]],
      "Only living cells can show movement. A wet mount keeps them alive under a coverslip, and a light microscope can image living material.",
      ["Which of these keeps the cells alive?"],
      "Read the preparation paragraph and compare a wet mount with a preparation that kills cells."),
    choice("prep-stain", "Evaluate", "A stained thin section of airway lining shows nuclei and cilia clearly but no movement. Which conclusion is justified?", 1,
      [["The cilia cannot move, because none can be seen moving.", "A fixed section cannot show movement either way, so it gives no evidence that they cannot move."],
       ["Stain improves contrast, but this preparation cannot show movement.", ""],
       ["The stain has increased the resolution of the light microscope.", "A stain changes contrast. It does not let the microscope tell apart closer points."],
       ["The section is too thin to include whole cilia.", "The cilia are visible in the image, so the section contains them."]],
      "A stain improves contrast, but a preparation that kills cells cannot show motion. A still image of fixed tissue is not evidence about movement.",
      ["Ask what a preparation that kills cells can and cannot show."],
      "Read the preparation paragraph again: stain, contrast and motion.")
  ];

  const images = [
    choice("img-method", "Apply", "Which question is best answered by a transmission electron micrograph of a thin section?", 1,
      [["How are the projections on the cell surface arranged in three dimensions?", "Surface detail is shown by scanning electron microscopy."],
       ["Are ribosomes attached to the endoplasmic reticulum in this cell?", ""],
       ["Do the cells in this sample move?", "A transmission electron micrograph shows a prepared specimen, so it cannot show movement."],
       ["How many nuclei are in this stained section of tissue?", "Nuclei can be counted in a stained section with a light microscope. No electron microscope is needed."]],
      "A transmission electron micrograph shows internal detail in a thin section at a resolution well beyond a light microscope. That is what is needed to see ribosomes on the endoplasmic reticulum.",
      ["Which question needs finer internal detail than a light microscope can give?"],
      "Look at the table of image types and compare transmission and scanning electron micrographs."),
    choice("img-claim", "Evaluate", "A student says an electron micrograph is better than a light micrograph for every investigation. Which example is the best counter-example?", 3,
      [["Seeing the cristae (inner membrane folds) inside a mitochondrion.", "That is a case where electron microscopy is the better choice."],
       ["Seeing the pattern of projections on a cell surface.", "A scanning electron micrograph is the better choice for surface detail."],
       ["Telling apart two structures very close together.", "Finer detail is an advantage of electron microscopy."],
       ["Showing living cells moving across a slide.", ""]],
      "Electron microscopy gives finer detail but needs a prepared specimen. A light microscope can image living material, so it is the only choice for watching living cells move.",
      ["Which example needs the cells to stay alive?"],
      "Look at the table again and compare what each image type needs from the specimen.")
  ];

  const isotonic = choice("frac-iso", "Recall", "Why is the solution used to break open the cells isotonic?", 0,
    [["So that organelles do not gain or lose water by osmosis and burst.", ""],
     ["So that the organelles sediment more quickly during the first spin.", "Sedimentation depends on size, shape, density and the spin conditions. An isotonic solution protects organelles from osmotic damage."],
     ["So that the enzymes in the mixture keep working at their fastest rate.", "Cold conditions slow enzymes that could damage the organelles. They are not kept active."],
     ["So that the pH of the mixture stays the same throughout the spins.", "A buffer keeps the pH stable. An isotonic solution prevents osmotic damage."]],
  "An isotonic solution has the same water potential as the organelles, so there is no net movement of water into or out of them. They stay intact.",
    ["What would happen to an organelle in pure water?"],
    "Read the fractionation paragraph again and find the reason for each condition.");

  const spin = [
    choice("frac-where", "Recall", "A particle stays in the liquid after the first spin but sediments during the second. Where is it now?", 3,
      [["In the first pellet.", "The first pellet holds what sedimented in the first spin. This particle stayed in the liquid."],
       ["In the second supernatant.", "It sedimented during the second spin, so it is in the pellet and not in the liquid."],
       ["In both pellets.", "A particle is in one place. It sedimented only in the second spin."],
       ["In the second pellet.", ""]],
      "The liquid from the first spin was spun again, and this particle sedimented in the second spin, so it is in the second pellet.",
      ["Follow the liquid, not the first pellet."],
      "Read the worked example and follow the liquid from the first tube to the second spin."),
    choice("frac-plan", "Strategy", "A student wants a fraction enriched in mitochondria. Which plan fits?", 0,
      [["Low speed first, keep the liquid, then spin it faster for the pellet.", ""],
       ["Spin once at low speed and keep the pellet that forms.", "A low-speed spin brings down mostly nuclei, so the pellet is enriched in nuclei."],
       ["Spin at low speed, keep the pellet, then spin that pellet faster.", "Most nuclei are in the first pellet. Mitochondria remain in the liquid that was discarded."],
       ["Spin at high speed first and keep the liquid it leaves.", "A fast first spin brings down nuclei and mitochondria together, so the liquid has neither."]],
      "Nuclei sediment first at a low speed. The mitochondria stay in the liquid, which is spun faster so that many of them form the second pellet.",
      ["Which particles sediment at low speed, and where are the others?"],
      "Read the worked example and follow where nuclei and mitochondria end up after each spin."),
    choice("frac-pure", "Evaluate", "The second pellet is rich in mitochondria but also contains other particles. What does this show?", 2,
      [["The fractionation has failed, because the second pellet should contain only mitochondria.", "A fraction is enriched in particular components. It is not expected to be pure."],
       ["The solution was not isotonic, so some organelles were damaged during homogenising.", "Nothing in the result points to an osmotic problem. Other particles are expected in any fraction."],
       ["Particles differ in size, shape and density, so the fraction is enriched, not pure.", ""],
       ["The first pellet must have been collected too early, so some particles were left behind.", "The first pellet holds mostly nuclei. It does not explain other particles in the second pellet."]],
      "Particles sediment according to size, shape and density, as well as the spin conditions. Different particles can overlap, so a fraction is enriched in some components rather than pure.",
      ["What decides whether a particle ends up in a given pellet?"],
      "Read the last sentence of the worked example about enriched fractions.")
  ];

  const recap = [
    choice("recap-claim", "Evaluate", "Two neighbouring structures merge into one blur in a light micrograph. A student says a higher magnification will show them separately. Which response is best?", 1,
      [["Agree, because magnification increases the detail that can be distinguished.", "Magnification enlarges the image. Telling two close points apart depends on resolution."],
       ["Disagree: enlarging spreads out the same information, so better resolution is needed.", ""],
       ["Disagree: a thinner section will separate them.", "A thinner section reduces overlapping layers. It does not change the resolution of the microscope."],
       ["Agree, but only if the stain is darker.", "A darker stain changes contrast. It does not let the microscope tell apart closer points."]],
      "A higher magnification enlarges the same blur. Separating two close structures needs better resolution, which is why electron microscopes show finer detail.",
      ["Separate how big the image is from how much detail it contains."],
      "Go back to the magnification and resolution paragraph."),
    choice("recap-steps", "Strategy", "Which order of steps correctly finds the actual size of a structure on a micrograph with a scale bar?", 3,
      [["Measure the structure in pixels and read the result in µm.", "Pixels are units of the image. The scale bar is needed to convert them."],
       ["Divide the bar's length by the structure's length, then multiply by the bar's label.", "This inverts the ratio and gives a size that is too large. Divide the structure by the bar."],
       ["Multiply the structure's length by the bar's label.", "That gives a quantity with no meaning. Compare the two lengths by dividing first."],
       ["Measure both in the same units, divide the structure by the bar, then multiply by the bar's label.", ""]],
      "Measure both lengths in the same units, divide the structure's length by the bar's length to get the ratio, then multiply by the bar's label to give the actual size.",
      ["What must be true about the two measurements before dividing?"],
      "Go back to the scale bar paragraph and repeat the three steps.")
  ];

  const apply = Object.assign(T.written(
    "A student plans two investigations. Investigation 1: do cilia on cells from a fresh airway sample beat? Investigation 2: are ribosomes attached to the endoplasmic reticulum in a pancreatic cell? Choose a microscope method for each and explain each choice.",
    ["Investigation 1: a light microscope with a wet mount of living cells, because the cells must stay alive to show movement.",
     "Investigation 2: a transmission electron micrograph of a thin section, because ribosomes on the endoplasmic reticulum are too small for a light microscope to resolve.",
     "An electron microscope cannot show movement because the specimen is prepared, and a light microscope does not resolve ribosomes."],
    "Cilia can only be seen beating in living cells, so a light microscope with a wet mount is chosen. Ribosomes on the endoplasmic reticulum are too small for a light microscope to resolve, so a transmission electron micrograph of a thin section is needed. Each method fails the other investigation: electron microscopy needs a prepared specimen, and light microscopy cannot resolve ribosomes.",
    ["Decide for each investigation whether the cells must be alive and how much detail is needed."]),
    {id: "apply", reteach: "Read the preparation paragraph and the table of image types. For each investigation ask whether the cells must be alive and how small the structure is."});

  lesson.flow = [
    {type: "ask", id: "pre", heading: "Check your prior understanding", q: units},
    {type: "input", key: "instrument", heading: "Find and focus the specimen", explain: [3, 4]},
    {type: "ask", id: "instrument-focus", q: choice("instrument-focus", "Apply", "A specimen is near the edge of the low-power field. What should a student do before selecting a higher-power objective?", 1,
      [["Switch to higher power first, then use coarse focus to search for it.", "Higher power gives a narrower field, so the specimen may be lost. A large focus movement risks contact with the slide."],
       ["Centre the specimen at low power, then use fine focus after changing objective.", ""],
       ["Keep it at the edge, because higher power makes the field wider.", "Higher power normally narrows the field of view."],
       ["Move the eyepiece farther from the objective instead of centring the specimen.", "Changing this distance is not the method for locating the specimen or selecting magnification."]],
      "Centring at low power keeps the specimen within the narrower high-power field. Fine focus makes small adjustments after the change, reducing the risk of an abrupt movement towards the slide.",
      ["Compare the field of view before and after changing objective."], "Return to the focusing sequence and the light-path model.")},
    {type: "input", key: "scale", heading: "Scale bars", explain: [0]},
    {type: "set", id: "scale", heading: "Use a scale bar", reteachInput: "scale", qs: scale},
    {type: "input", key: "magres", heading: "Magnification and resolution", explain: [1]},
    {type: "set", id: "magres", heading: "Magnification and resolution", reteachInput: "magres", qs: magnification},
    {type: "input", key: "prep", heading: "Preparing specimens for light microscopy", explain: [2]},
    {type: "set", id: "prep", heading: "Choose and interpret a preparation", reteachInput: "prep", qs: preparation},
    {type: "input", key: "images", explanation: "comparison", heading: "Light and electron micrographs", paragraphs: ["Different kinds of image answer different questions. Compare what each can show and what it needs from the specimen."], table: true,
      afterTable: () => [...(lesson.comparisonFigures?.[0] || []), ...(lesson.comparisonPhotos?.[1] || []), ...(lesson.comparisonPhotos?.[2] || [])]},
    {type: "set", id: "images", heading: "Choose an image type", reteachInput: "images", qs: images},
    {type: "input", key: "frac", heading: "Cell fractionation", paragraphs: [
      "To separate cell components, cells are broken open in a cold, buffered isotonic solution. The solution is isotonic so organelles do not gain or lose water by osmosis, buffered to keep the pH stable and cold to slow enzymes that could damage them. The mixture of broken cell parts (the homogenate) is filtered to remove larger debris."
    ], figures: () => lesson.afterComparisonDiagrams?.[0] || []},
    {type: "ask", id: "frac-iso", q: isotonic},
    {type: "input", key: "spin", explanation: "fractionation", heading: "Separating components by centrifugation", paragraphs: [
      "Differential centrifugation separates the remaining particles by how readily they sediment. The material that collects at the bottom is the pellet and the liquid above is the supernatant. A first, relatively low-speed spin sediments most nuclei into a pellet. Mitochondria that have not sedimented remain in the supernatant. Transfer that supernatant to a fresh tube and spin faster: many mitochondria now form a second pellet, while many smaller particles remain suspended in the new supernatant. The first pellet is not carried forward in this example.",
      "A fraction is enriched in particular components, not necessarily pure. Sedimentation also depends on size, shape and density, as well as the spin conditions."
    ], figures: () => lesson.afterComparisonDiagrams?.[1] || []},
    {type: "set", id: "spin", heading: "Plan and interpret a separation", reteachInput: "spin", qs: spin},
    {type: "set", id: "recap", heading: "Check the lesson", qs: recap},
    {type: "ask", id: "apply", heading: "Try it yourself", q: apply}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.2"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-microscope-final-magnification", "Apply: microscope magnification"]];
})();
