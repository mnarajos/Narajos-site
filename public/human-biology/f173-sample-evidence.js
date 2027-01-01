/* OCR F173 §§2.2.1–2.2.2. Reuses two credited course photographs. */
(function () {
  "use strict";
  const key = "f173/2.2.1";
  const lesson = {
    title: "What can a cell sample or a tissue section show?",
    goal: "Match the sample to the feature a scientist needs to see and explain how collection can limit the conclusion.",
    practice: false, revision: 1,
    explain: [
      "Cytology examines cells. In exfoliative cytology, cells shed from a surface or collected by brushing it can be examined. A cervical brush sample contains surface cells. It may reveal unusual cell shapes, but cannot show the full depth of the tissue.",
      "Intervention cytology obtains cells from a selected site, for example when a clinician takes a fine-needle aspirate from a lump. It can sample cells below a surface. An aspirate can miss the affected part of a lump, and separated cells give limited evidence about how they were arranged."
    ],
    takeHome: [
      "A cell sample can reveal cell size, shape and nuclei. Its collection method affects which cells it contains.",
      "A tissue section can preserve boundaries and layers, so it can answer questions about the arrangement of cells.",
      "Interpret an abnormal appearance alongside the site, sample quality and other findings. A small sample may miss a local change."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const independent = window.KeystoneHumanTeaching.written(
    "A laboratory receives two samples from a patch in the mouth. A surface brushing contains some unusually shaped cells. A small biopsy includes the surface and tissue beneath it. Which sample could show whether the unusual cells extend into the deeper tissue? Explain what each sample contributes and one limit that remains.",
    ["Choose the biopsy for the question about depth.", "Explain how cell detail in the brushing differs from evidence about the position of cells in a section.", "Give a relevant sampling limitation."],
    "The brushing shows the shape of individual cells from the surface. Their appearance gives a reason to investigate but loses their positions in the original layers. A section through the biopsy can show the surface boundary and whether unusual cells are present beneath it. The small biopsy represents the sampled patch; it may miss changes elsewhere. Abnormal shape alone does not establish a diagnosis.",
    ["Which question can you answer by looking at one cell? Which requires the boundary between layers?"]
  );
  const photos = window.KeystoneCourseworkPhotos;
  const coeliac = photos && {...photos.coeliac, caption: "Small-intestine biopsy from a person with coeliac disease. Trace the lining across the field. The broad, blunted projections have less surface than the usual tall villi."};
  kit.finish([
    {type: "input", key: "collect", heading: "Which cells enter the sample?", paragraphs: lesson.explain},
    {type: "input", key: "film", heading: "What can you recognise in a blood film?", photos: photos ? [photos.bloodFilm] : [], paragraphs: [
      "Look for the outlines of individual cells. Most are red cells, with a paler centre and no nucleus. The lymphocyte has a conspicuous nucleus. Compare like with like: a nucleus is normal in a lymphocyte and absent from a mature human red cell.",
      "In a school cheek-cell preparation, methylene blue helps the nucleus stand out from the surrounding cytoplasm. Staining changes contrast. Crowding or damaged cells can make outlines difficult to interpret. For example, a long, curved red cell with pointed ends differs from the usual round outline and can suggest sickling. Confirming the cause requires further evidence."
    ]},
    {type: "input", key: "disposal", heading: "What happens to used slides?", paragraphs: [
      "A slide carrying human cells can pose both a contamination risk and a sharps risk. Follow the laboratory’s procedure for contaminated slides and sharps. Other contaminated disposables go into the designated biological waste stream."
    ]},
    {type: "input", key: "biopsy", heading: "When does the arrangement of cells matter?", photos: coeliac ? [coeliac] : [], paragraphs: [
      "Histopathology examines tissue. Fixation preserves the sample. A thin section transmits more light than a thick one. Fewer layers of cells overlap, so individual cell outlines are easier to see. Staining increases contrast and mounting supports and protects the section for examination.",
      "In the small intestine, the normal lining has projecting villi. To assess whether they have become blunted, trace the surface of an intact, suitably oriented section. Loose cells cannot show the height of a villus. An oblique cut through a projection can also make it appear short."
    ]},
    {type: "ask", id: "missing-architecture", q: kit.choice("missing-architecture","Interpret","A sample contains well-preserved separate cells from the intestinal lining. Which question still needs an intact section?",1,[
      ["Do the individual cells have visible nuclei?","A suitably stained cell can show a nucleus without neighbouring cells."],
      ["Are the villi shortened across the sampled lining?",""],
      ["Do the outlines of individual cells differ in shape?","The boundaries of separated cells can be examined if they are preserved."]
    ],"Villi are projections formed by many cells and underlying tissue. Their height and arrangement require the tissue structure to remain visible.",["Which feature exists only when cells are arranged together?"],"Revisit the small-intestine section.")},
    {type: "ask", id: "mouth-samples", heading: "Try it yourself", q: independent}
  ]);
})();
