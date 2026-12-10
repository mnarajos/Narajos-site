/* F173 practical-method lessons (a2 microscopy and scale, a3 controls and chromatography) as one page
   that alternates teaching and questions. Only the opening check is GCSE level. New questions are
   drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // The staged layout showed these lesson-level diagrams with the explanation, so the first teaching
  // section of each flow keeps them (without repeating a figure that is already placed).
  const lead = lesson => [lesson.explanationDiagram, ...(lesson.explanationDiagrams || []),
    lesson.teachingDiagramModelOnly ? null : lesson.teachingDiagram].filter(Boolean);
  const finishWith = (k, flow) => {
    const first = flow.find(item => item.type === "input");
    const later = flow.filter(item => item.type === "input" && item !== first)
      .map(item => typeof item.figures === "function" ? item.figures() : item.figures || []).flat();
    const own = first.figures;
    first.figures = () => {
      const base = typeof own === "function" ? own() : own || [];
      const seen = new Set([...later, ...base].map(figure => figure.src));
      const added = lead(k.lesson).filter((figure, at, all) => !seen.has(figure.src) && all.findIndex(other => other.src === figure.src) === at);
      return [...added, ...base];
    };
    k.finish(flow);
  };

  // ------------------------------------------------------------ a2 imaging methods and scale
  (function () {
    const k = kit.begin("f173/a2");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const vesicle = lesson.apply;

    const pre = mc("pre", "", "Is a larger image always more informative?", 3,
      "No: resolution decides which nearby structures can be told apart.",
      [["Yes: a larger image always shows finer detail.", "Magnification increases image size. It does not add resolution."],
       ["Yes: magnification and resolution mean the same thing in practice.", "Resolution is about telling nearby structures apart."],
       ["No: a larger image always hides some of the detail.", "A larger image does not hide detail. It may add none."]],
      "Magnification increases image size. Resolution determines which nearby structures can be distinguished.",
      ["Which one tells two close structures apart?"], "Read the opening question and its answer.");

    const methods = [
      mc("tem", "Recall", "Which method shows detail within thin prepared sections?", 1,
        "Transmission electron microscopy.",
        [["Scanning electron microscopy.", "SEM shows surface topography."],
         ["Light microscopy of living material.", "Light microscopy shows many whole cells or living material."],
         ["Magnifying a light micrograph print.", "Enlarging a print does not add resolved detail."]],
        "Transmission electron microscopy (TEM) shows detail within thin prepared sections.",
        ["Which method looks through a thin section?"], "Go back to the three methods."),
      mc("sem", "Recall", "Which method shows the surface topography of a cell?", 0,
        "Scanning electron microscopy.",
        [["Transmission electron microscopy.", "TEM shows detail within thin sections."],
         ["Light microscopy of a stained section.", "A stained section shows internal structure, not surface topography."],
         ["Any microscope with a higher magnification.", "Magnification alone does not show the surface."]],
        "Scanning electron microscopy (SEM) shows surface topography.",
        ["Which method shows the outside of a cell?"], "Go back to the three methods."),
      mc("light", "Apply", "A researcher wants to see whole living cells moving. Which method fits best?", 2,
        "Light microscopy, which can show whole cells or living material.",
        [["TEM, which shows detail in thin prepared sections.", "TEM sections are prepared and not living."],
         ["SEM, which shows surface topography of prepared samples.", "SEM samples are also prepared. It does not show living cells."],
         ["Any method, since all of them show living material.", "Light microscopy can show living material. The others use prepared samples."]],
        "Light microscopy can show many whole cells or living material.",
        ["Which method can show living material?"], "Go back to the three methods.")
    ];

    const worked = [
      mc("surface", "Apply", "To compare projections on the outside of a prepared cell, which view is best?", 0,
        "SEM, which provides a view of the surface.",
        [["TEM, which shows closely spaced membranes inside.", "TEM would be more useful for closely spaced membranes inside a thin section."],
         ["A light micrograph enlarged to a bigger print.", "Enlarging a print would not reveal unresolved detail."],
         ["Any of them, since all show the surface well.", "Only SEM gives a view of the surface."]],
        "To compare projections on the outside of a prepared cell, choose a view of the surface. SEM provides that view.",
        ["Is the feature on the surface or inside?"], "Go back to the worked example."),
      mc("membranes", "Apply", guided.prompt, 2,
        "A thin TEM section.",
        [["A larger copy of a blurred light image.", "Enlarging a blurred image does not resolve internal detail."],
         ["An SEM view of the exterior of the cell.", "SEM shows the exterior, not internal membranes."],
         ["A light micrograph of the whole cell outline.", "A light micrograph can show outlines, not closely spaced membranes."]],
        guided.explanation, guided.hints, "Go back to the worked example."),
      mc("enlarged", "Interpret", "A light micrograph of red cells is printed at twice the size. What does the larger print add?", 3,
        "Nothing resolved: unresolved internal detail stays unresolved.",
        [["New internal detail that the original could not show.", "Enlarging a print would not reveal unresolved internal detail."],
         ["Surface topography of each cell in the image.", "A light micrograph does not give an SEM view."],
         ["A clearer view that is equal to a TEM section.", "A bigger print does not become a TEM image."]],
        "A light micrograph can show outlines of cells where they are distinct. Enlarging its print would not reveal unresolved internal detail.",
        ["Does making it bigger add resolution?"], "Go back to the worked example."),
      mc("scale", "Calculate", "A cell’s marked width is 40% of the length of a bar labelled 20 µm. What is the width?", 1,
        "8 µm",
        [["4 µm", "40% of 20 µm is 8 µm, so a value of 4 µm is half of that."],
         ["12 µm", "That is 60% of the bar, not 40%."],
         ["20 µm", "That is the whole bar, which is longer than the cell."]],
        "The label is the actual length represented by the bar. 40% of 20 µm is 0.4 × 20 = 8 µm.",
        ["Multiply the bar length by the fraction."], "Go back to the worked example.")
    ];

    const apply = {
      prompt: "A student wants to compare the projections on the outside of a cell and the spacing of membranes inside it. Choose a method for each, justify your choices, and say what enlarging a light micrograph cannot do.",
      points: ["SEM suits the outside of the cell because it shows surface topography.",
        "A thin TEM section suits closely spaced internal membranes because it resolves detail within the section.",
        "Enlarging a light micrograph makes the image bigger but cannot resolve detail that the light microscope did not resolve."],
      explanation: "Choose the view for the feature: SEM for the surface and TEM for internal detail in a thin section. Magnification does not replace resolution.",
      hints: ["Say where each feature is, then which method shows that location."],
      reteach: "Decide whether each feature is on the surface or inside the cell. Then match a method to each, and finish with what an enlarged print cannot do."
    };

    const recap = [
      mc("vesicle", "Calculate", vesicle.prompt, 0,
        "TEM and 200 nm.",
        [["SEM and 200 nm.", "A small vesicle inside a thin section needs TEM, not SEM."],
         ["TEM and 1,250 nm.", "16 ÷ 40 × 500 gives 200 nm, not 1,250 nm."],
         ["SEM and 1,250 nm.", "SEM shows surfaces, and 1,250 nm is a calculation error."]],
        "The vesicle is inside a thin tissue section, so TEM fits. Its width is 16 ÷ 40 × 500 nm = 200 nm.",
        ["Use the pixel ratio and the scale bar value."], "Go back to the scale bar step.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "methods", prior: true, heading: "Three imaging methods", paragraphs: [lesson.explain[0]], photos: () => flat(lesson.explainPhotos, [0]) },
      { type: "set", id: "methods", heading: "Match the method to the sample", reteachInput: "methods", qs: methods },
      { type: "input", key: "worked", heading: "Choose a view and read the scale", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, photos: () => flat(lesson.modelPhotos, [0]), figures: () => flat(lesson.modelDiagrams, [1]), visual: true },
      { type: "set", id: "worked", heading: "Interpret the micrographs", reteachInput: "worked", qs: worked },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 controls and chromatography
  (function () {
    const k = kit.begin("f173/a3");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Measure both distances from the same baseline. Divide the spot distance by the solvent-front distance. Then say what a match does and does not establish.";

    const pre = mc("pre", "", "What is the purpose of a control in an investigation?", 2,
      "To show the expected result when the factor is not acting.",
      [["To make the main result larger than expected.", "A control is not used to enlarge a result."],
       ["To replace the main part of the investigation.", "A control is run alongside, not in place of the investigation."],
       ["To check that the equipment is the correct colour.", "A control gives a comparison result, not a check on colour."]],
      "A control gives a comparison result, so a change can be interpreted.",
      ["What does a comparison show?"], "Read the opening question and its answer.");

    const controls = [
      mc("positive", "Recall", "What does a positive control show?", 1,
        "That the method can detect a known substance.",
        [["The expected result when the substance is absent.", "That describes a negative control."],
         ["That the unknown sample contains the substance.", "A positive control uses a known sample, not the unknown."],
         ["That the experiment has no sources of error.", "A control does not remove every error."]],
        "A positive control shows that a method can detect a known substance.",
        ["Is the sample known or unknown?"], "Go back to the paragraph on controls."),
      mc("negative", "Recall", "What does a negative control show?", 3,
        "The expected result without the substance.",
        [["That the method can detect a known substance.", "That describes a positive control."],
         ["That the unknown sample contains the substance.", "A negative control does not contain the unknown."],
         ["That the substance is present in all samples.", "A negative control lacks the substance."]],
        "A negative control shows the expected result without the substance.",
        ["What result do you expect with nothing to detect?"], "Go back to the paragraph on controls."),
      mc("benedict", "Interpret", guided.prompt, 2,
        "The positive control failed, so the unknown result is inconclusive.",
        [["The unknown definitely contains no reducing sugar.", "If the method cannot detect a known sugar, a blue unknown shows nothing."],
         ["The unknown definitely contains reducing sugar.", "A blue unknown does not show the presence of the sugar."],
         ["The negative control has changed to a different colour after heating.", "The problem is the failed positive control."]],
        guided.explanation, guided.hints, "Go back to the paragraph on controls.")
    ];

    const chromatography = [
      mc("standards", "Interpret", "Why are spots compared with standards run under the same conditions?", 0,
        "Distances can only be compared fairly under the same conditions.",
        [["Standards make the unknown spot travel further up the paper.", "Standards are references and do not change the unknown."],
         ["Standards guarantee the unknown’s identity.", "A match is consistent with identity but does not prove it."],
         ["Conditions do not affect how far substances travel.", "Different distributions affect how far they travel."]],
        "In chromatography, compare spots with standards run under the same conditions.",
        ["What would change if the conditions differed?"], "Go back to the paragraph on chromatography."),
      mc("partition", "Explain", "Why do different substances travel different distances on the paper?", 2,
        "They distribute differently between the mobile solvent and the paper.",
        [["They are all pulled equally by the mobile solvent.", "Different distributions between phases affect the distance travelled."],
         ["They all stick equally to the stationary paper.", "Different distributions between phases affect the distance travelled."],
         ["They are all carried at the same speed by the solvent front.", "Substances move between the phases and travel different distances."]],
        "Substances move between the mobile solvent and the stationary paper. Different distributions affect how far they travel.",
        ["What are the two phases?"], "Go back to the paragraph on chromatography.")
    ];

    const worked = [
      mc("rf-x", "Calculate", "A spot for standard X is 2 cm from the baseline and the solvent front is 10 cm. What is its Rf?", 1,
        "0.20",
        [["5.0", "That divides the front distance by the spot distance. Rf is spot ÷ front."],
         ["0.02", "That is a decimal error. 2 ÷ 10 is 0.20."],
         ["8.0", "That subtracts the distances instead of dividing them."]],
        "Measure from the same baseline. Divide the spot distance by the solvent-front distance: 2 ÷ 10 = 0.20.",
        ["Spot distance divided by solvent-front distance."], "Go back to the worked example."),
      mc("match", "Interpret", "One unknown spot also has an Rf of 0.20. Which conclusion is justified?", 3,
        "It is consistent with X, but other substances may share this Rf.",
        [["It is definitely X, since the Rf values match.", "Other substances may share an Rf, so this alone cannot establish identity."],
         ["It is definitely not X, because the distances clearly differ.", "The Rf values are the same."],
         ["It has no relation to X, since it is an unknown.", "A matching Rf is consistent with X."]],
        "One unknown spot gives 0.20, which is consistent with X under these conditions. Other substances may share an Rf, so this alone cannot establish identity.",
        ["Does a match prove identity?"], "Go back to the worked example."),
      mc("second", "Interpret", "A second unknown spot is 5 cm from the baseline with the front at 10 cm. What does the run show?", 0,
        "Rf 0.50, which matches neither supplied reference.",
        [["Rf 0.20, which matches standard X exactly in this run.", "5 ÷ 10 is 0.50, not 0.20."],
         ["Rf 0.50, which matches standard Y within the same run.", "Standard Y is at 4 cm, so its Rf is 0.40."],
         ["Rf 2.0, which cannot be correct.", "5 ÷ 10 is 0.50. Dividing the other way gives 2.0."]],
        "The second spot has Rf 0.50 and does not match either supplied reference in this run.",
        ["Compare 5 ÷ 10 with the Rf of each standard."], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "controls", heading: "Positive and negative controls", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "controls", heading: "Use the controls", reteachInput: "controls", qs: controls },
      { type: "input", key: "chromatography", heading: "Comparing spots with standards", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "chromatography", heading: "Compare with standards", reteachInput: "chromatography", qs: chromatography },
      { type: "input", key: "worked", heading: "Worked example: calculating Rf", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, dataTable: true, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: worked },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
