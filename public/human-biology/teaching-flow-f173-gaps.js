/* F173 Biomedical techniques: Learn teaching for the F173 Revise questions in knowledge-revise-f173.js.
   - f173/a1 "Biomedical laboratories" was a short Recap. It becomes a one-page lesson here.
   - f173/a2 and f173/a3 gain inputs with a check each, inserted before the final question.
   Only the opening check of a lesson is GCSE level. All new teaching and checks are Level 3 drafts
   for teacher review. Saved answers are keyed by the explicit ids below. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const T = window.KeystoneHumanTeaching;
  const L = window.KeystoneHumanLessons;
  if (!kit || !T || !L) return;
  const input = (key, heading, paragraphs, review) => Object.assign({ type: "input", key, heading, paragraphs }, review ? { review } : {});
  const fig = (file, height, alt, caption) => ({ src: "/human-biology/" + file + ".svg", width: 280, height, compact: true, alt, caption });
  const ask = (id, q, heading) => Object.assign({ type: "ask", id, q }, heading ? { heading } : {});
  // The Recap figures for f173/a1 (lab-sample workflow and contained specimen) stay with the teaching.
  const recapFigs = () => window.KeystoneF172F173RecapFigures?.["f173/a1/1"] || [];

  // ------------------------------------------------------------ a1 biomedical laboratories (new one-page lesson)
  (function () {
    L["f173/a1"] = {
      revision: 1,
      goal: "Explain how biomedical scientists produce results that clinicians can rely on.",
      explain: [
        "Biomedical scientists analyse samples to help diagnose disease, monitor treatment and support research. Different laboratory disciplines answer different questions. Haematology studies blood cells and clotting. Clinical chemistry measures substances in blood and urine, such as glucose or urea. Microbiology and virology identify bacteria, fungi and viruses. Cytology examines individual cells, and histopathology examines tissue. Immunology studies immune responses, and transfusion science matches blood for transfusion.",
        "A result is only as good as the sample. Each sample must be labelled with the patient's details so it cannot be confused with another. How it is collected, transported and stored also matters. Cells in a blood sample keep respiring, so glucose falls if the sample is left unseparated; a tube containing fluoride slows this. Damaged red cells release potassium, which can falsely raise its measured level. Safety controls, such as sealed containers, protect staff from infectious samples.",
        "A result is compared with a reference range: the values found in most healthy people from a suitable reference population. Values vary between people, and within one person from day to day. Age, sex and other factors can shift what is typical, so the right reference population matters. A result outside the range is not automatically a diagnosis, and it is read alongside the patient's signs."
      ],
      apply: T.written("A patient's blood sample was left on a bench for six hours before testing. The glucose result is lower than expected, and the potassium is higher. Explain two ways the handling could have caused these results.",
        ["Cells in the sample kept respiring and used glucose, so the measured glucose fell.",
         "If red cells were damaged, potassium released from them could raise the measured level. Delay alone does not show that haemolysis occurred.",
         "The handling makes the results less dependable. A repeat under appropriate conditions helps distinguish a sample problem from a change in the patient."],
        "Cells can continue to use glucose after collection, so a delay before separation can lower the measured value. If red cells were damaged, potassium released from them could contribute to the high result. These are possible explanations. The readings alone cannot establish the patient’s original levels or prove that the cells were damaged.",
        ["Think about what living cells in the tube do over six hours."])
    };
    const k = kit.begin("f173/a1");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Say what cells in the tube keep doing, then what happens to damaged red cells.";

    const pre = mc("pre", "", "What does a hospital laboratory test on a blood sample usually help a doctor to do?", 2,
      "Decide on a diagnosis or treatment.",
      [["Take the blood sample from the patient.", "Samples are collected first. The laboratory analyses them."],
       ["Replace the patient's lost blood.", "That is a transfusion, not a laboratory test."],
       ["Make the patient's medicine.", "Medicines are made elsewhere. Tests give information."]],
      "Laboratory results give information that helps a doctor diagnose a condition or decide on treatment.",
      ["What do doctors use test results for?"], "Laboratory tests give information for decisions about a patient.");
    const discipline = mc("discipline", "Link", "A doctor wants to know whether a urine infection is caused by bacteria. Which laboratory discipline does this?", 0,
      "Microbiology",
      [["Haematology", "Haematology studies blood cells and clotting, not infecting organisms."],
       ["Clinical chemistry", "Clinical chemistry measures substances such as glucose or urea."],
       ["Transfusion science", "Transfusion science matches blood for transfusion."]],
      "Microbiology identifies microorganisms such as bacteria, so it can find the cause of an infection.",
      ["Which discipline studies microorganisms?"], "Read the first paragraph.");
    const handling = [
      mc("label", "Link", "Why must every sample be labelled with the patient's details before it leaves the ward?", 1,
        "So the result is matched to the right patient.",
        [["So the sample stays at the right temperature.", "A label identifies the patient. Temperature is controlled by storage."],
         ["So the laboratory can repeat the test without asking.", "Labelling identifies the patient. It does not authorise extra tests."],
         ["So the sample does not need sealing.", "Labels and sealed containers do different jobs."]],
        "A mislabelled sample could give one patient another patient's result, leading to the wrong treatment.",
        ["What could go wrong if two samples were confused?"], "Read the paragraph on samples."),
      mc("fluoride", "Apply", "Why is blood for a glucose test often collected into a tube containing fluoride?", 3,
        "It slows the loss of glucose from the sample.",
        [["It makes red cells release more glucose.", "Fluoride slows glucose use. It does not make cells release glucose."],
         ["It turns the glucose into glycogen.", "Glycogen is made in liver and muscle cells, not in a blood tube."],
         ["It kills any bacteria in the sample.", "The purpose here is to reduce the loss of glucose through the blood cells’ own metabolism."]],
        "Fluoride inhibits a step in glycolysis. Its effect is not immediate, so using a suitable tube still needs to be combined with timely handling.",
        ["What do living cells in the tube do with glucose?"], "Read the paragraph on samples.")
    ];
    const ranges = [
      mc("range", "Link", "What is a reference range?", 0,
        "The values found in most healthy people in a suitable population.",
        [["The single value that every healthy person has in their blood.", "Healthy values vary between people, so a range is used."],
         ["The values found in patients who have the disease.", "A reference range describes healthy people."],
         ["The range of results the machine can measure.", "That is the measuring range of the method, not a reference range."]],
        "A reference range comes from measurements in healthy people from a suitable reference population.",
        ["Whose results are used to set the range?"], "Read the final paragraph."),
      mc("outside", "Evaluate", "A healthy adult's result is just above the reference range. Which conclusion is justified?", 2,
        "It needs interpreting with the patient's signs and perhaps a repeat.",
        [["The person definitely has a disease linked to that result.", "Some healthy people fall just outside a range."],
         ["The result must be a laboratory error.", "Values just outside the range also occur in healthy people."],
         ["The reference range must be wrong.", "Ranges are set so that some healthy people fall outside them."]],
        "A result outside the range is not a diagnosis by itself. It is read with the patient's signs and may be repeated.",
        ["Does everyone healthy fall inside the range?"], "Read the final paragraph.")
    ];
    const recap = mc("recap", "Evaluate", "Which factor would make an adult reference range unsuitable for a child's result?", 1,
      "Age can shift what values are typical.",
      [["Children's samples cannot be labelled.", "Children's samples are labelled in the same way."],
       ["Children do not have reference ranges.", "Children have their own reference ranges."],
       ["Adult ranges are always wider.", "Width is not the issue. The typical values differ with age."]],
      "Typical values change with age, so the reference population should match the patient.",
      ["Does the reference population match the patient?"], "Read the final paragraph.");

    k.finish([
      ask("pre", pre, "Check your prior understanding"),
      Object.assign(input("roles", "Laboratory disciplines", [lesson.explain[0]], [1]), { figures: () => recapFigs().slice(0, 1) }),
      ask("discipline", discipline),
      Object.assign(input("samples", "Sample labelling, handling and storage", [lesson.explain[1]], [2]), { figures: () => recapFigs().slice(1), photos: () => [].concat(window.KeystoneCourseworkPhotos?.bloodTube || []) }),
      { type: "set", id: "handling", heading: "Why handling matters", reteachInput: "samples", qs: handling },
      input("traceability", "Why does the result need a traceable identity?", [
        "A laboratory matches the identifiers on the specimen to the request, then links the result to the same record. If the identifiers disagree, a plausible result still cannot tell the team whose sample it is. The discrepancy must be resolved under the laboratory’s identification procedure.",
        "Access controls protect patient information. A record of who entered or changed a result helps staff investigate an error. Restricting access and checking specimen identity solve different problems."
      ]),
      ask("identity-mismatch", k.choice("identity-mismatch", "Interpret", "A tube carries one patient identifier that differs from the electronic request. The result is within the reference range. What does that tell the laboratory?", 1, [
        ["A normal result confirms the tube belongs to the requested patient.", "Different people can have values within the same range."],
        ["The value is plausible, but the identity discrepancy still needs resolving.", ""],
        ["Restricting access to the electronic result will correct the identity discrepancy.", "Restricting access protects confidentiality. It does not identify the person who supplied the sample."]
      ], "A reference interval describes a population. It cannot match a specimen to one individual. The team needs a verified link between the specimen, request and patient before attributing the result.", ["Could another patient have the same value?"], "Review how the specimen links to the request.")),
      Object.assign(input("reference", "Reference ranges", [lesson.explain[2]], [3]), { figures: [fig("f173-reference-range", 360, "A bell-shaped spread of values from healthy people, with dashed lines marking the middle 95%, the reference range. Some healthy people fall outside it.", "A value outside the range is not a diagnosis on its own.")] }),
      { type: "set", id: "ranges", heading: "Read a result against a range", reteachInput: "reference", qs: ranges },
      ask("recap", recap, "Check the lesson"),
      ask("apply", lesson.apply, "Try it yourself")
    ]);
  })();

  // ------------------------------------------------------------ additions to a2 and a3
  function add(key, items) {
    const lesson = L[key];
    if (!lesson?.flow) return;
    const built = items(kit.begin(key).mc);
    lesson.flow.splice(lesson.flow.length - 1, 0, ...built);
  }

  add("f173/a2", mc => [
    Object.assign(input("fluorescence", "Fluorescence and confocal microscopy", [
      "A fluorescent dye absorbs light of a suitable wavelength and emits light at a longer wavelength. A dye can bind a target such as DNA. A dye attached to an antibody can mark the molecule that antibody recognises. The position of the signal helps locate the target. A dark region may simply contain other material that the chosen label does not reveal.",
      "In a thick sample, light from several depths can overlap. A confocal microscope focuses laser light into the specimen. A pinhole blocks much of the out-of-focus light before it reaches the detector. This gives an optical section: an image of a thin layer, without physically cutting the specimen. Images at successive depths can be combined to show the arrangement in three dimensions.",
      "For example, two bright spots appear to overlap in a view of a tissue. One may lie above the other. Compare successive optical sections to test whether the signals come from different depths. This takes longer than recording a single image, and repeated illumination can fade the labels."
    ]), { figures: [fig("f173-fluorescence", 300, "A cell in normal light with a faint nucleus, and a fluorescence view showing a bright nucleus against a dark background.", "The bright nucleus shows where the DNA label gives a strong signal.")], photos: () => [].concat(window.KeystoneCourseworkPhotos?.fluorescence || []) }),
    ask("fluor", mc("fluor", "Link", "Why does a fluorescence image show only some structures in a cell?", 1,
      "The chosen label reveals particular molecules.",
      [["The other structures are too small for any microscope.", "Size is not the reason. Unlabelled structures simply do not glow."],
       ["The laser destroys the unlabelled structures.", "The light excites the label. It does not remove other structures."],
       ["Fluorescence uses electrons instead of light.", "Fluorescence microscopy uses light, not electrons."]],
      "Here the fluorescent dye provides contrast. Its signal shows where the labelled molecules are concentrated.",
      ["What makes a structure glow?"], "Read the paragraph on fluorescence.")),
    ask("optical-depth", mc("optical-depth", "Interpret", "Two signals overlap in a single view. In a stack of optical sections, one is strongest near the surface and the other deeper in the tissue. Which conclusion is supported?", 1,
      "Their apparent overlap may come from viewing different depths together.",
      [["The two labels must bind to the same molecule wherever it occurs.", "Overlap in a single view does not identify a molecule or establish contact."],
       ["The brighter signal must mark a physically larger structure.", "Brightness depends on factors such as label concentration. It does not directly measure size."],
       ["The tissue must have been cut into slices between recordings.", "An optical section is obtained by selecting light from a depth. Physical slicing is unnecessary."]],
      "The stack provides depth information missing from the single view. Signals at different depths can line up along the same viewing direction.",
      ["What does moving the focus through the sample change?"], "Review the example of two spots in the same view.")),
    Object.assign(input("preparing", "Cells, tissues and blood", [
      "Cytology examines individual cells, for example cells brushed from the cervix (exfoliative sampling). Histopathology examines a piece of tissue, such as a biopsy, so the arrangement of cells can be seen. Tissue is fixed to preserve it, cut into thin sections so light passes through, and stained to make structures visible.",
      "A full blood count reports the numbers of red cells, white cells and platelets and the haemoglobin concentration, each compared with a reference range. A stained blood film lets a scientist look at the cells' size and shape. Antibody-based tests, such as ELISA, use antibodies that bind one specific molecule; a control with a known positive confirms the test worked. Used cultures and samples are sterilised, for example in an autoclave, before disposal so that microorganisms cannot spread."
    ]), { figures: [fig("f173-tissue-prep", 346, "Four steps in order: fix the tissue, cut thin sections, stain them, then mount on a slide and examine.", "Thin sections let light pass through, and stains add contrast.")], photos: () => [].concat(window.KeystoneCourseworkPhotos?.bloodFilm || []) }),
    ask("biopsy", mc("biopsy", "Link", "Why is a biopsy examined as a thin stained section rather than as a whole lump?", 3,
      "Light must pass through, and staining makes structures visible.",
      [["A whole lump would be too heavy for the slide.", "The issue is light passing through and contrast, not weight."],
       ["Staining kills any cancer cells present.", "Staining shows structures. It is not a treatment."],
       ["Thin sections show the patient's blood group.", "Blood groups are found with antibody tests, not tissue sections."]],
      "Thin sections let light pass through. Stains add contrast so cells and their arrangement can be seen.",
      ["What does light need to do to form an image?"], "Read the paragraph on cells and tissues."))
  ]);

  add("f173/a3", mc => [
    Object.assign(input("tests", "Tests for biological molecules", [
      "Benedict's reagent is blue. Heated with a reducing sugar such as glucose it changes to green, yellow, orange or brick-red, depending on how much sugar is present. Biuret reagent turns from blue to purple with protein. Iodine solution turns from orange-brown to blue-black with starch. For lipids, the emulsion test gives a cloudy white layer when the sample in ethanol is added to water.",
      "Reagent strips give quick results on urine or blood, for example for glucose, protein, ketones or pH. The colour of each pad is compared with a chart after a set time. A strip is a quick screen; a positive result is usually confirmed with a laboratory method."
    ]), { figures: [fig("f173-food-tests", 418, "Four food tests with negative and positive colours: Benedict's blue to brick-red, Biuret blue to purple, iodine orange-brown to blue-black, emulsion clear to cloudy white.", "Each colour is named as well as shown.")] }),
    ask("sugar-colour", mc("sugar-colour", "Interpret", "After heating with Benedict's reagent, sample P stays blue and sample Q turns brick-red. What can you conclude?", 0,
      "Q contains much more reducing sugar than P.",
      [["P contains more reducing sugar than Q.", "Blue means no reducing sugar was detected. Brick-red means a lot."],
       ["Both contain protein.", "Benedict's tests for reducing sugars. Biuret tests for protein."],
       ["Q contains starch.", "Starch is tested with iodine. It is not a reducing sugar."]],
      "Blue means no reducing sugar detected. The colour moves towards brick-red as more reducing sugar is present.",
      ["What does each colour mean?"], "Read the paragraph on tests for molecules.")),
    Object.assign(input("separation", "Separating and identifying molecules", [
      "Several methods separate the parts of a mixture. Gas and liquid chromatography (GC and LC) separate substances as they move with a gas or liquid past a stationary phase; a mass spectrometer can then identify them by their mass. Electrophoresis separates molecules such as DNA or proteins by size in a gel using an electric field; smaller pieces move further. Differential centrifugation spins a sample so heavier parts settle first."
    ]), { figures: [fig("f173-gel-electrophoresis", 358, "Two DNA samples run from wells at the negative end towards the positive end of a gel. Bands further from the wells are smaller fragments.", "Smaller fragments move further in the same time.")], photos: () => [].concat(window.KeystoneCourseworkPhotos?.gel || []) }),
    ask("gel", mc("gel", "Interpret", "In a gel, DNA fragment X has moved further than fragment Y. What does this show?", 2,
      "X is smaller than Y.",
      [["X is larger than Y.", "Larger fragments move more slowly through the gel."],
       ["X carries a positive charge and Y does not.", "DNA fragments share the same kind of charge. Size sets the distance."],
       ["X and Y are the same size.", "Different distances mean different sizes."]],
      "Smaller fragments pass through the gel more easily, so they move further in the same time.",
      ["Which pieces move through the gel more easily?"], "Read the paragraph on separating molecules."))
  ]);
})();
