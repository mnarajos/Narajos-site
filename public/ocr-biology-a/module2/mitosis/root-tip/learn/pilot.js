(function () {
  "use strict";

  // RP2 reuses the root-tip photograph and counting convention from the existing
  // practical. The counts in other questions are illustrative, not measured data.
  const teaching = `<p>A root-tip meristem contains cells that divide. Hydrochloric acid softens the tissue and helps separate the cells, and a suitable stain makes chromosomes easier to see. Follow the supervised method for acid concentration, time and temperature, and handle the blade and coverslip safely. Pressing the coverslip straight down spreads cells into a thin layer so that neighbouring cells can be distinguished.</p><p>Locate the root-tip region at low power first; centre and focus it before changing to a higher-power objective. Use fine focus at high power. The online activity supports understanding of the practical; it does not demonstrate hands-on competence.</p>`;
  const counting = `<p>The mitotic index is the number of cells in mitosis divided by the total number of clearly classifiable cells counted, including those in interphase. It is a proportion; multiply by 100 to express it as a percentage.</p><p>Use the centre of a nucleus, or the midpoint between two chromosome groups in one cell, to decide whether it is in the frame. Include centres on the top and left edges; exclude those on the bottom and right. At corners, include only the top-left corner. Record unclear cells separately and exclude them from both numerator and denominator. Sample several fields from the same root-tip region using positions chosen without selecting for visible dividing cells.</p>`;
  const sizeTeaching = `<p>Actual size = image size ÷ magnification. If the image is measured in millimetres, multiply the answer by 1,000 to convert it to micrometres (µm).</p><p>For example, an image that measures 12.0 mm at ×300 represents an actual length of ⟦12.0|300⟧ = 0.040 mm = 40 µm. A stated magnification applies to that particular physical image size; resizing a picture changes its effective magnification. The root-tip photographs in this practical have no verified scale for measuring actual cell size.</p>`;
  const fieldA = `<figure class="osm-figure"><img src="/assets/required-practicals/rp2-onion-field-a.webp" width="515" height="221" alt="Onion root-tip micrograph: a cell with condensed chromosomes lies to the left of two diffuse nuclei. A partial nucleus at the far left has its centre outside the frame."><figcaption>Field A: onion root-tip micrograph. <a href="https://www.cellimagelibrary.org/images/CIL_43552">Shoba Shanti · CIL:43552</a>, public domain; cropped and converted to WebP.</figcaption></figure>`;
  const tasks = {
    "learn-index": {
      route:"learn",title:"What does mitotic index measure?",
      intro:`<p>The mitotic index is a snapshot: cells in mitosis divided by all cells counted, including interphase. It is not the rate at which individual cells divide.</p><p><strong>Worked example:</strong> Of 100 clearly classified cells, 20 are in mitosis and 80 in interphase. The mitotic index is ⟦20|100⟧ = 0.20, or 20%.</p><p>A larger index can reflect more cells entering mitosis or cells spending longer there. Comparing growth needs further evidence. Estimating time from the fraction also requires representative sampling and assumptions about cycling cells and their distribution through the cycle. For this teaching model, assume a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions.</p>` + window.ALevelCatchupFigures.render("a2","mitindex",2),
      prompt:"Which denominator should be used when 15 cells are in mitosis and 45 are in interphase?",kind:"choice",
      choices:[["all","60 cells"],["interphase","45 cells"],["mitosis","15 cells"]],answer:"all",
      hints:["The denominator represents every clearly classified cell counted."],correct:"Use all 60 cells. The mitotic index is ⟦15|60⟧ = 0.25.",retry:"Count both interphase and mitotic cells in the total.",model:"15 + 45 = 60; ⟦15|60⟧ = 0.25.",next:"learn-rate"
    },
    "learn-rate": {
      route:"learn",title:"Snapshot or rate?",
      intro:`<p>Two onion root-tip samples are counted using the same rules. In sample X, 0.10 of the clearly classified cells are in mitosis. In sample Y, 0.20 are in mitosis.</p>`,
      prompt:"A student says, “Cells in sample Y divide twice as fast as cells in sample X.” What do the two mitotic indices show?",kind:"choice",
      choices:[["snapshot","A larger proportion of counted cells in Y were in mitosis when fixed"],["rate","Cells in Y complete the whole cell cycle in half the time of cells in X"],["count","Sample Y contains twice as many cells in total as sample X"]],answer:"snapshot",
      hints:["Does a proportion taken at one moment tell you how long a cell cycle lasts?"],
      correct:"Correct. A mitotic index is a snapshot proportion. A higher value could come from more cells entering mitosis or from cells spending longer in it, so it does not give a rate on its own.",
      retry:"The index compares cells in mitosis with all the cells counted at one moment. Does that measure the time a cycle takes, or the number of cells?",
      model:"The index is the proportion of counted cells in mitosis at the moment the tissue was fixed. It does not measure how long the cell cycle takes or how many cells there are.",next:"learn-squash"
    },
    "learn-squash": {
      route: "learn", title: "Prepare cells to observe", intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea</p>${teaching}${window.ALevelCatchupFigures.render("a2","mitindex",1)}<p><strong>Worked example:</strong> If cells overlap, it is difficult to decide where one cell ends and another begins. A thin squash helps make the cells distinguishable, making a count more accurate.</p></div>${fieldA}</div>`,
      prompt: "Why is the stained root-tip tissue gently squashed under a coverslip?", kind: "choice",
      choices: [["spread", "To spread cells into a thinner layer so they can be distinguished"], ["divide", "To make the cells divide more quickly"], ["stain", "To make the chromosomes absorb the stain after observation"]], answer: "spread",
      hints: ["Think about what happens when cells in the meristem overlap in the microscope image."],
      correct: "Correct. Squashing spreads the tissue, helping you distinguish cells rather than counting overlapping material as one cell.",
      retry: "Think about whether the purpose is to change the cells' appearance for observation or to make living cells divide. Try again.",
      model: "The squash spreads the tissue into a thin layer, so neighbouring cells are easier to distinguish and count.", next: "learn-count"
    },
    "learn-count": {
      route: "learn", title: "Count cells in a field", intro: `<div class="osm-explanation"><div><p>In Field A, the partial nucleus at the far left has its centre outside the frame. There is one cell with condensed chromosomes and two cells in interphase whose centres lie inside.</p>${counting}<p><strong>Worked example:</strong> The mitotic index for these three clearly classified cells is ⟦1|3⟧ ≈ 0.33. A single field is practice, not a representative estimate for the whole root tip.</p></div>${fieldA}</div>`,
      prompt: "Why are the two interphase cells included in the total, even though they are not counted as cells in mitosis? Write your explanation, then compare it with the criteria.", kind: "written",
      hints: ["What group of cells does the denominator of the mitotic index represent?"],
      criteria: "State that the denominator includes all clearly classified cells counted, including interphase; distinguish this from the numerator, which includes cells in mitosis.",
      model: "The denominator is all clearly classified cells counted, including interphase. The numerator is only the cells in mitosis, so the index is the fraction of the counted cells in mitosis.", next: "learn-apply"
    },
    "learn-size": {
      route: "learn", title: "Estimate actual cell size", intro: `<p class="osm-eyebrow">Worked example</p>${sizeTeaching}<p>On a printed micrograph, an image of a root-tip cell is 18.0 mm long. The magnification is ×300 at this exact printed size.</p>`,
      prompt: "Calculate the cell's actual length. Enter a number in µm.", kind: "number", answer: 60, tolerance: 0.01,
      hints: ["If the image length is in millimetres, what unit will the calculated size be in, and what unit does the answer require?"],
      correct: "Correct. ⟦18.0|300⟧ = 0.060 mm; 0.060 × 1,000 = 60 µm.",
      retry: "Divide image size by magnification first. One millimetre is 1,000 micrometres.",
      model: "⟦18.0 mm|300⟧ = 0.060 mm = 60 µm. The stated magnification applies to the printed image at its given size.", next: "revise-index"
    },
    "learn-apply": {
      route: "learn", title: "Apply the counting rule", intro: `<p>A different illustrative field is described after applying the same boundary rule. It contains 36 clearly classified cells in interphase, 9 with chromosomes at the equator, and 3 with two chromosome groups moving apart. Four other cells are too unclear to classify and are recorded separately.</p><p>This description gives a counting practice; it is not a photograph or a representative estimate for a whole root tip.</p>`,
      prompt: "Calculate the mitotic index for the clearly classified cells. Enter the proportion as a decimal.", kind: "number", answer: 0.25, tolerance: 0.000001,
      hints: ["Which described cells are in mitosis, and which clearly classified cells belong in the denominator?"],
      correct: "Correct. The 9 equator cells and 3 separating-group cells are in mitosis. There are 48 clearly classified cells, so the index is ⟦12|48⟧ = 0.25. The four unclear cells are excluded.",
      retry: "Include both described mitotic stages in the numerator and all clearly classified cells, including interphase, in the denominator. Exclude the unclear cells.",
      model: "Nine cells at the equator and three with separating chromosome groups are in mitosis: ⟦12|36 + 9 + 3⟧ = 0.25. The four unclear cells are excluded from both counts.", next: "learn-size"
    },
    "revise-index": {
      route: "revise", title: "Calculate a mitotic index", intro: `<p>In an illustrative root-tip sample, 12 cells are in mitosis out of 80 clearly classified cells in total, including interphase.</p>`,
      prompt: "Calculate the mitotic index. Enter the proportion as a decimal.", kind: "number", answer: 0.15, tolerance: 0.000001,
      hints: ["Divide the number of cells in mitosis by the total number of cells counted."],
      correct: "Correct. The mitotic index is ⟦12|80⟧ = 0.15. This is a proportion, equivalent to 15%.",
      retry: "Check that you divided the number in mitosis by all 80 clearly classified cells. Enter the proportion as a decimal.",
      model: "⟦12|80⟧ = 0.15. The numerator is the number in mitosis; the denominator is all clearly classified cells counted.", next: "revise-apply"
    },
    "revise-apply": {
      route: "revise", title: "Apply the calculation again", intro: `<p>In another illustrative sample, 14 of 70 clearly classified root-tip cells are in mitosis.</p>`,
      prompt: "Calculate the mitotic index. Enter the proportion as a decimal.", kind: "number", answer: 0.2, tolerance: 0.000001,
      hints: ["Use all 70 clearly classified cells as the denominator."],
      correct: "Correct. The mitotic index is ⟦14|70⟧ = 0.20, equivalent to 20%.",
      retry: "Which cells belong in the numerator, and which counted cells belong in the denominator? Enter a decimal proportion.",
      model: "⟦14|70⟧ = 0.20. This means 20% of the clearly classified cells counted were in mitosis.", next: "revise-size"
    },
    "revise-size": {
      route: "revise", title: "Calculate actual size", intro: `<p>On another printed micrograph, the image of a root-tip cell is 20.0 mm long at a stated magnification of ×400 for that exact printed size.</p>`,
      prompt: "Calculate the cell's actual length. Enter a number in µm.", kind: "number", answer: 50, tolerance: 0.01,
      hints: ["Divide the printed image size by the magnification and convert millimetres to micrometres."],
      correct: "Correct. ⟦20.0|400⟧ = 0.050 mm, which is 50 µm.",
      retry: "Use actual size = ⟦image size|magnification⟧, then multiply millimetres by 1,000 to get micrometres.",
      model: "⟦20.0 mm|400⟧ = 0.050 mm = 50 µm. The calculation uses the magnification for the stated print size.", next: "challenge-sample"
    },
    "challenge-sample": {
      teaching: "<ul><li>Selection bias arises when the way observations are chosen favours a particular outcome.</li><li>Define the population of interest and consider whether the selection method depends on the feature being measured.</li></ul>",
      route: "challenge", title: "Choose fields fairly", intro: `<p>A student wants an estimate of the mitotic index for the meristem of an onion root tip. The slide contains many microscope fields.</p>`,
      prompt: "Which sampling decision best reduces bias towards dividing cells?", kind: "choice",
      choices: [["positions", "Choose field positions across the meristem before looking for dividing cells"], ["clusters", "Choose only fields with many clear chromosome clusters"], ["first", "Count one field chosen because it gives the highest index"]], answer: "positions",
      hints: ["How can the way fields are chosen affect whether the sample reflects the meristem?"],
      correct: "Correct. Choosing positions without selecting for visible dividing cells reduces selection bias. Use the same region and consistent counting rules.",
      retry: "Consider whether selecting fields because they contain many dividing cells makes them representative of the meristem. Try again.",
      model: "Choose field positions across the same meristem region without selecting for visible dividing cells. This reduces selection bias; it does not guarantee a representative sample.", next: "challenge-evaluate"
    },
    "challenge-evaluate": {
      teaching: "<ul><li>A proportion compares a part with the total. For example, five out of 20 is 0.25.</li><li>Differences between samples can reflect selection and sampling variation as well as a real difference in the populations.</li></ul>",
      route: "challenge", title: "Interpret and evaluate an estimate", intro: `<p>Two students use the same counting rules on illustrative onion root-tip samples. Student A chooses fields across the meristem before looking for dividing cells and finds 12 cells in mitosis out of 60 clearly classified cells. Student B selects the fields with the most visible dividing cells and finds 15 cells in mitosis out of 100 clearly classified cells.</p>`,
      prompt: "Calculate each mitotic index and explain why these results alone cannot establish that the root tips differ in their underlying mitotic index. Write your reasoning, then review it against the criteria.", kind: "written",
      hints: ["First calculate each proportion, then consider how the fields were selected and what else could vary."],
      criteria: "Calculate A as 0.20 and B as 0.15; explain the difference in field selection and a source of uncertainty; avoid concluding that the root tips necessarily differ.",
      model: "A: ⟦12|60⟧ = 0.20. B: ⟦15|100⟧ = 0.15. B selected fields for visible dividing cells, which can bias an estimate; A chose positions without that criterion. The results may also vary with the fields or roots sampled. The two figures alone do not establish a difference between the root tips; comparable sampling of several fields and roots would strengthen the comparison.", next: null
    }
  };
  const previousTask = { "learn-squash":"learn-rate", "learn-rate":"learn-index", "learn-count": "learn-squash", "learn-apply": "learn-count", "learn-size": "learn-apply", "revise-apply": "revise-index", "revise-size": "revise-apply", "challenge-evaluate": "challenge-sample" };
  const hintTerms = { "learn-squash": ["meristem", "meristem"] };
  const wordHelpTargets = {
    "learn-count": ["mitotic-index"], "learn-apply": ["mitotic-index"], "revise-index": ["mitotic-index"], "revise-apply": ["mitotic-index"]
  };
  const routeInfo = {
    learn: { title: "Learn", description: "Understand the root-tip squash and mitotic index.", first: "learn-index" },
    revise: { title: "Revise", description: "Retrieve and apply the mitotic-index calculation.", first: "revise-index" },
    challenge: { title: "Challenge", description: "Apply sampling and evaluation to practical evidence.", first: "challenge-sample" }
  };
  window.OcrMitosisPracticalPilot = window.NarajosLearningPilot.create({
    practicalId: "ocr-mitosis-practical", pageHeadingId: "mitosis-page-heading", topicHref: "/ocr-biology-a/module2/mitosis/", storagePrefix: "narajos.ocr-a.biology.mitosis.pilot.v1.",
    tasks, previousTask, hintTerms, wordHelpTargets, routeInfo, teaching,
    modeMatches: { "learn-size": { revise: "revise-size" }, "revise-size": { learn: "learn-size" }, "learn-apply": { revise: "revise-index" }, "revise-index": { learn: "learn-apply" } },
    incidentalTerms: ["meristem", "interphase", "mitosis"],
    targetedTeaching: (route, id) => id === "learn-size" || id === "revise-size" ? sizeTeaching : route === "revise" ? counting + teaching : teaching + counting,
    targetedTeachingTitle: (route, id) => id === "learn-size" || id === "revise-size" ? "Revisit actual size and magnification" : route === "revise" ? "Revisit mitotic index and sampling" : "Revisit the root-tip practical",
    invalidNumberMessage: id => id === "learn-size" || id === "revise-size" ? "Enter a number in µm, without a unit or % sign." : "Enter the mitotic index as a decimal proportion, without a % sign.",
    reteachTarget: (id, route) => id === "learn-rate" ? "learn-index" : id === "revise-size" ? "learn-size" : id === "learn-apply" || route === "revise" || route === "challenge" ? "learn-count" : "learn-squash"
  });
})();
