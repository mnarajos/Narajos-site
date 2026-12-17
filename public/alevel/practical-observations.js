(() => {
  "use strict";

  const { register } = window.ALevelPracticals;
  const assets = "/assets/required-practicals/";
  const svgNamespace = "http://www.w3.org/2000/svg";
  const shareAlike = "https://creativecommons.org/licenses/by-sa/4.0/";
  const shareAlike3 = "https://creativecommons.org/licenses/by-sa/3.0/";

  function element(tag, text, className) {
    const result = document.createElement(tag);
    if (text) result.textContent = text;
    if (className) result.className = className;
    return result;
  }

  function link(text, href) {
    const anchor = element("a", text);
    anchor.href = href;
    return anchor;
  }

  function details(summary, ...content) {
    const disclosure = element("details");
    disclosure.append(element("summary", summary), ...content);
    return disclosure;
  }

  function card(host, heading, text) {
    const section = element("section", null, "rp-card");
    section.append(element("h2", heading), element("p", text));
    host.append(section);
    return section;
  }

  function marker(letter, labelX, labelY, targetX, targetY) {
    return `<path d="M${labelX} ${labelY}L${targetX} ${targetY}" stroke="#122429" stroke-width="8"/>
      <path d="M${labelX} ${labelY}L${targetX} ${targetY}" stroke="white" stroke-width="4"/>
      <circle cx="${targetX}" cy="${targetY}" r="6" fill="white" stroke="#122429" stroke-width="3"/>
      <circle cx="${labelX}" cy="${labelY}" r="24" fill="#122429" stroke="white" stroke-width="3"/>
      <text x="${labelX}" y="${labelY}" dy=".35em" fill="white" text-anchor="middle" font-size="28" font-weight="700" font-family="sans-serif">${letter}</text>`;
  }

  // Keep RP2 stage letters readable when the source micrographs shrink on phones.
  // The scientific target coordinates and the other practicals' markers stay unchanged.
  function rp2Marker(letter, labelX, labelY, targetX, targetY) {
    return marker(letter, labelX, labelY, targetX, targetY)
      .replace('r="24"', 'r="36" data-rp2-marker-badge=""').replace('font-size="28"', 'font-size="54" data-rp2-marker-letter=""');
  }

  function photo(host, info) {
    const figure = element("figure", null, "rp-diagram");
    const frame = element("div");
    frame.style.position = "relative";
    frame.style.maxWidth = `${Math.min(info.width, 520)}px`;
    const img = element("img");
    img.src = assets + info.file;
    img.width = info.width;
    img.height = info.height;
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = info.alt;
    Object.assign(img.style, { display: "block", width: "100%", height: "auto" });
    frame.append(img);
    if (info.marks) {
      const overlay = document.createElementNS(svgNamespace, "svg");
      overlay.setAttribute("viewBox", `0 0 ${info.width} ${info.height}`);
      overlay.setAttribute("aria-hidden", "true");
      Object.assign(overlay.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" });
      overlay.innerHTML = info.marks;
      frame.append(overlay);
    }
    const caption = element("figcaption", info.caption + " ");
    const credit = element("small");
    credit.append(link(info.author, info.source), " · ", info.licence ? link(info.licenceName || "CC BY-SA 4.0", info.licence) : "Public domain", " · " + info.modifications);
    caption.append(credit);

    const dialog = element("dialog", null, "al-figure-dialog");
    dialog.setAttribute("aria-label", info.title);
    const enlarge = element("button", "Enlarge " + info.title, "btn");
    const close = element("button", "Close", "btn");
    const view = element("div", null, "al-drawing-zoom");
    view.tabIndex = 0;
    view.setAttribute("role", "region");
    view.setAttribute("aria-label", "Enlarged photograph. Scroll to inspect it.");
    enlarge.type = close.type = "button";
    dialog.append(element("h2", info.title), close, view);
    enlarge.addEventListener("click", () => {
      const enlarged = frame.cloneNode(true);
      enlarged.style.width = `${Math.max(info.width, 740)}px`;
      enlarged.style.maxWidth = "none";
      enlarged.querySelector("img").loading = "eager";
      const marks = enlarged.querySelector("svg");
      if (marks) {
        marks.style.minWidth = "0";
        // Full-resolution photos already have enough space for the original badges.
        marks.querySelectorAll("[data-rp2-marker-badge]").forEach(badge => badge.setAttribute("r", "24"));
        marks.querySelectorAll("[data-rp2-marker-letter]").forEach(letter => letter.setAttribute("font-size", "28"));
      }
      view.replaceChildren(enlarged);
      dialog.showModal();
      view.scrollTo(0, 0);
      close.focus();
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => enlarge.focus());
    figure.append(frame, caption);
    host.append(figure, enlarge, dialog);
  }

  function squashDiagram() {
    const figure = element("figure", null, "rp-diagram");
    figure.innerHTML = `<svg viewBox="0 0 600 146" role="img" aria-label="A root tip is softened and stained, spread under a coverslip, then viewed through a light microscope.">
      <defs>
        <marker id="rp2-sequence-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="#26605d"/>
        </marker>
      </defs>
      <g fill="#eef7f3" stroke="#96aaa3" stroke-width="2">
        <rect x="4" y="4" width="176" height="135" rx="13"/>
        <rect x="212" y="4" width="176" height="135" rx="13"/>
        <rect x="420" y="4" width="176" height="135" rx="13"/>
      </g>
      <g fill="none" stroke="#26605d" stroke-width="3" marker-end="url(#rp2-sequence-arrow)">
        <path d="M186 63h18"/><path d="M394 63h18"/><path d="M300 33v23"/>
      </g>
      <path d="M63 32v53q0 11 12 11h34q12 0 12-11V32M65 80h54" fill="#d4eaf0" stroke="#235765" stroke-width="3"/>
      <path d="M99 40q-3 17-11 23q-7 6-6 20" fill="none" stroke="#8a3b55" stroke-width="6" stroke-linecap="round"/>
      <rect x="236" y="82" width="128" height="11" rx="4" fill="#d4eaf0" stroke="#235765" stroke-width="3"/>
      <path d="M280 79h37" stroke="#8a3b55" stroke-width="6" stroke-linecap="round"/>
      <path d="M268 73h64" stroke="#235765" stroke-width="5"/>
      <g fill="none" stroke="#235765" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M530 33c20 10 24 48 0 63h-52h80M486 72h42M493 24l23 13-13 24-23-13"/>
      </g>
      <g fill="#172e35" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700">
        <text x="92" y="125">Soften and stain</text><text x="300" y="125">Squash on slide</text><text x="508" y="125">Focus and scan</text>
      </g>
    </svg><figcaption>Soften and stain → squash on slide → focus and scan.</figcaption>`;
    return figure;
  }

  register(2, (host, ui) => {
    const setup = card(host, "From root tip to microscope", "Cells divide in the meristem, a region just behind the root tip. Staining makes chromosomes visible. A squash spreads the cells into a thin layer so you can distinguish neighbouring cells and count them.");
    const prep = element("ol");
    [["Leave the roots in hydrochloric acid, then rinse them in distilled water.", "The acid breaks down the links between neighbouring cells, so they separate and can be spread into a single layer. It also lets the stain pass into the cells and stops mitosis, so each cell stays at the stage it had reached. Rinsing removes the acid."],
      ["Cut off the tip of the root and place it on a slide.", "The tip contains the meristem, where cells are dividing. Cells further from the tip are not dividing."],
      ["Cover the tip with stain and macerate it with a mounted needle.", "The stain binds to DNA, so the chromosomes show up against the background. Without it they are hard to see. Macerating separates the cells."],
      ["Lower a coverslip over the tissue, then press straight down on it between paper without sliding it sideways.", "Pressing spreads the cells into a layer one cell thick, so light passes through and cells do not overlap. Sliding the coverslip would roll or tear the cells and could move chromosomes."],
      ["Find the meristem at low power. Centre and focus it before moving to a higher-power objective. At high power, use the fine focus.", "Low power gives the widest field of view, so the meristem is easier to find. Centring first keeps the cells in view when the magnification increases, and the fine focus gives the sharpness needed to tell stages apart."]]
      .forEach(([step, reason]) => prep.append(element("li", `${step} Why: ${reason}`)));
    setup.append(squashDiagram(), details("Why each preparation step matters", prep));

    const worked = card(host, "Count the cells in Field A", "Mitotic index is the number of cells in mitosis divided by all counted cells, including interphase. Use the centre of the nucleus or the midpoint between two chromosome groups to decide whether a cell is in the frame. Include centres on the top and left edges and exclude those on the bottom and right. Record unclear cells separately and leave them out of both counts.");
    photo(worked, {
      file: "rp2-onion-field-a.webp", width: 515, height: 221, title: "Field A",
      alt: "Onion root-tip micrograph. The included centres show one set of thick pink threads on the left and two round, diffuse pink patches, one in the middle and one on the right. A further patch is clipped at the left with its centre outside the image.",
      caption: "Field A · onion root-tip micrograph.", author: "Shoba Shanti · CIL:43552",
      source: "https://www.cellimagelibrary.org/images/CIL_43552", modifications: "cropped and converted to WebP"
    });
    worked.append(element("p", "Worked example. The cell on the left has visibly condensed chromosomes and counts as one dividing cell. The two other nuclei whose centres lie inside the frame are in interphase. The partial nucleus at the far left has its centre outside. Mitotic index = 1 ÷ 3 ≈ 0.33."),
      details("Review the visible signs of each stage", element("p", "Interphase has an intact nucleus with diffuse staining. In prophase, chromosomes condense and become individually visible, and the nuclear envelope breaks down. Late prophase, sometimes called prometaphase, counts as prophase here. In metaphase they line up at the equator. In anaphase two sets move apart. In telophase two nuclei reform in a single cell and chromosomes become less distinct. In plant cells a cell plate then forms between the two nuclei and grows into a new cell wall, which divides the cell in two (cytokinesis).")));

    const practice = card(host, "Apply the same rule to Field B", "In this second onion root-tip micrograph, mark the faint patch at the lower left and the mottled round patch midway down the right as unclear. Apply the same count to the rest of the frame. The two practice fields help you learn the rule. For a real estimate, choose positions in advance across the same region at fixed stage intervals or by random coordinates.");
    photo(practice, {
      file: "rp2-onion-field-b.webp", width: 901, height: 1120, title: "Field B",
      alt: "Onion root-tip micrograph. Left of the pale channel from top to bottom are four oval bodies with rounded outlines and diffuse staining, then a cell showing two dark groups separated by a paler region. To the right are two sets of curved rods separated across one cell at the top, a mottled round body halfway down, and an oval, diffusely stained body with its centre inside the lower-right frame. At the bottom right only part of a further stained body is visible, with its centre outside. A faint patch near the lower left is also visible.",
      caption: "Field B · onion root-tip micrograph.", author: "Natalierussell77", licence: shareAlike,
      source: "https://commons.wikimedia.org/wiki/File:Mitosis_in_Onion_Root_-_various_stages_(Anaphase_and_Telophase).jpg", modifications: "cropped, resized and converted to WebP"
    });
    ui.choice(practice, {
      prompt: "Which stage does the top-right cell in Field B show?",
      options: ["Interphase", "Metaphase", "Anaphase", "Telophase"], correct: 2,
      feedback: ["An interphase nucleus would show diffuse staining. Here two groups of distinct chromosomes are separating.",
        "Metaphase would show the chromosomes clustered at one equator. Here two groups are visibly separated.",
        "The separated groups of visibly condensed chromosomes are moving towards opposite poles. This is anaphase.",
        "The distinct chromosome groups are still clearly visible in this cell. In telophase, the daughter nuclei reform and chromosomes begin to decondense."],
      hint: "Look for separate groups of clearly condensed chromosomes. Compare their positions with the patterns described in the stage guide.", independent: true
    });
    ui.number(practice, {
      prompt: "What is the mitotic index for Field B as a decimal? Round to two decimal places.", answer: .29, tolerance: .005,
      feedback: "Count two dividing cells and five in interphase, giving 2 ÷ 7 = 0.29 to two decimal places. The two unclear patches and the nucleus centred outside the frame stay out of the denominator.",
      retry: "Check the two separated groups in each dividing cell count as one cell. Include interphase cells in the denominator.",
      hint: "Scan down the left column, then the right. The partial interphase nucleus centred inside the lower-right edge still counts.", independent: true
    });
    ui.stretch(practice, "Would choosing fields with the clearest clusters affect the estimate?",
      "Choosing fields because they have visible chromosome clusters tends to overestimate the proportion dividing. Agree the sampling positions before looking at division and keep the focus, region and counting rules consistent. Report how many cells were excluded because they were unclear.");

    const stages = card(host, "Name the stage in Field C", "Cells A to E in this onion root-tip micrograph are in interphase or one of the stages of mitosis. Decide whether a nuclear envelope is present, whether the chromosomes are visible, and where they are in the cell. Use the stage guide in the Field A section if you need it.");
    photo(stages, {
      file: "rp2-onion-stages.webp", width: 900, height: 450, title: "Field C",
      alt: "Onion root-tip micrograph with five lettered cells. A and E each have a round, evenly stained nucleus with a smooth outline. B has two separate groups of dark chromosomes at opposite ends of one cell, with a paler region between them. C has a bundle of dark threads with no nuclear outline. D has dark rod-shaped chromosomes spread across the middle of a cell with no nuclear outline.",
      caption: "Field C · onion root-tip micrograph.", author: "Shoba Shanti · CIL:43552",
      source: "https://www.cellimagelibrary.org/images/CIL_43552", modifications: "cropped, resized, converted to WebP, with separate letter markers",
      marks: rp2Marker("A", 150, 40, 98, 74) + rp2Marker("B", 130, 238, 72, 298) + rp2Marker("C", 258, 52, 190, 120) + rp2Marker("D", 548, 300, 636, 360) + rp2Marker("E", 860, 118, 806, 184)
    });
    stages.append(details("Worked example: cell C", element("p", "Cell C has no nuclear outline, and its chromosomes are condensed into dark threads that are individually visible. Nothing is lined up at the equator and no groups are moving apart. This is prophase.")));
    ui.choice(stages, {
      prompt: "Cells A and E each have a round nucleus that is evenly stained and smoothly outlined. Which stage are they in?",
      options: ["Interphase", "Prophase", "Metaphase", "Telophase"], correct: 0,
      feedback: ["The intact nucleus with diffuse staining and no visible chromosomes shows interphase.",
        "In prophase the nuclear envelope has broken down and the chromosomes are visible as threads. These nuclei are smooth and evenly stained.",
        "In metaphase there is no nucleus and the chromosomes are lined up at the equator.",
        "In telophase the chromosomes are still visible as two groups. Each of these cells has one smooth nucleus."],
      hint: "Look for a nuclear outline and for individually visible chromosomes."
    });
    ui.choice(stages, {
      prompt: "Which stage does cell D show?",
      options: ["Interphase", "Prophase", "Metaphase", "Anaphase"], correct: 2,
      feedback: ["Cell D has no nucleus. It has dark chromosomes that are visible individually.",
        "In prophase the chromosomes are still condensing and have not lined up. In D they are arranged across the middle of the cell.",
        "The nuclear envelope has gone and the chromosomes are arranged across the middle of the cell. This is metaphase.",
        "In anaphase there are two separate groups moving towards opposite poles. D shows one group across the middle."],
      hint: "Look for where the chromosomes lie compared with the centre of the cell, and for a nuclear outline.", independent: true
    });
    ui.choice(stages, {
      prompt: "Which stage does cell B show?",
      options: ["Prophase", "Metaphase", "Anaphase", "Interphase"], correct: 2,
      feedback: ["In prophase the chromosomes are condensed in one group in the cell. B has two groups.",
        "In metaphase the chromosomes are in one line across the middle. In B they have moved apart.",
        "Two groups of visibly condensed chromosomes are moving towards opposite poles, with a paler region between them. This is anaphase.",
        "An interphase cell has one intact nucleus with diffuse staining. B has two groups of dark chromosomes."],
      hint: "Count the groups of chromosomes in the cell and compare where they are.", independent: true
    });

    const edge = card(host, "Cells you cannot classify", "Sometimes the stage cannot be named from what is in the frame. In this strip from the top edge of Field C, two cells each show a dense mass of condensed chromosomes, but the frame cuts through both cells.");
    photo(edge, {
      file: "rp2-onion-cut-off.webp", width: 760, height: 400, title: "top edge of Field C",
      alt: "Strip along the top edge of an onion root-tip micrograph. Two cells, marked A and B, each have a dense mass of dark chromosomes touching the top edge. Most of each cell lies above the frame.",
      caption: "Top edge of Field C · onion root-tip micrograph.", author: "Shoba Shanti · CIL:43552",
      source: "https://www.cellimagelibrary.org/images/CIL_43552", modifications: "cropped, resized, converted to WebP, with separate letter markers",
      marks: rp2Marker("A", 140, 200, 280, 80) + rp2Marker("B", 560, 230, 670, 100)
    });
    ui.choice(edge, {
      prompt: "Why should cells A and B be recorded as unclear and left out of the mitotic index?",
      options: ["Their chromosomes are condensed, so they must be in metaphase.",
        "The frame cuts through each cell, so you cannot tell whether it is starting prophase or finishing telophase.",
        "Any cell that touches the edge of the frame is always left out."], correct: 1,
      feedback: ["Condensed chromosomes appear in prophase, metaphase, anaphase and telophase, so they do not show metaphase on their own.",
        "Only part of each cell is in the frame. Condensed chromosomes could belong to a cell starting prophase or finishing telophase, and the rest of the cell is needed to tell.",
        "The counting rule uses the centre of each cell, so a cell touching the edge is not automatically left out. These two are unclear because the stage cannot be identified."],
      hint: "What do you need to see in the whole cell to tell the early stages from the last one?", independent: true
    });

    const telo = card(host, "Name the stage in Field D", "This photograph shows telophase in a plant cell, and another cell nearby. After the chromosomes reach the poles, a plant cell builds a new wall between the two new nuclei. The first sign is a faint line called the cell plate, which is not yet a complete wall. Look for two nuclei still in one cell.");
    photo(telo, {
      file: "rp2-onion-telophase.webp", width: 900, height: 525, title: "Field D",
      alt: "Onion root-tip micrograph. Cell A is one tall cell with two dense dark masses, one at the top and one at the bottom, and a paler region between them with a faint line across its middle. Cell B, to the left, has a round nucleus with dark threads that can be seen individually and no clear nuclear outline.",
      caption: "Field D · onion root-tip micrograph.", author: "Natalierussell77", licence: shareAlike,
      source: "https://commons.wikimedia.org/wiki/File:Mitosis_in_Onion_Root_-_various_stages_(Metaphase_and_Telophase_with_cell_plate).jpg", modifications: "cropped, resized, converted to WebP, with separate letter markers",
      marks: rp2Marker("A", 800, 60, 610, 110) + rp2Marker("B", 320, 60, 205, 160) + rp2Marker("C", 800, 290, 575, 240)
    });
    ui.choice(telo, {
      prompt: "Which stage does cell A show?",
      options: ["Anaphase", "Telophase", "Metaphase", "Interphase"], correct: 1,
      feedback: ["In anaphase the chromosomes are still moving apart and there is no sign of a new wall. In A the two groups have reached the ends of the cell.",
        "Two groups of chromosomes have reached opposite ends of one cell and a faint line is forming between them. This is telophase, with the cell not yet divided.",
        "In metaphase the chromosomes are lined up across the middle of the cell. In A they are at the two ends.",
        "An interphase cell has one nucleus. A has two dense groups of chromosomes in one cell."],
      hint: "Count the nuclei or chromosome groups and see where they are in the cell.", independent: true
    });
    ui.choice(telo, {
      prompt: "What is the faint line at C, between the two groups?",
      options: ["The cell plate, where a new cell wall starts to form", "A finished cell wall, so the two cells have already separated", "The old cell wall, which has moved to the middle"], correct: 0,
      feedback: ["The cell plate forms between the two new nuclei and grows outwards into a new cell wall that divides the cell in two.",
        "The line is faint and sits inside one cell with both groups of chromosomes. The wall is not complete yet, so the cell has not divided.",
        "The old wall is the outer boundary of the cell. The new line forms inside the cell, between the two groups."],
      hint: "The two groups are still inside one outline. Is a wall already across the whole cell?", independent: true
    });
    ui.choice(telo, {
      prompt: "Cell B has a round nucleus with dark threads that are individually visible and a nuclear outline that is fading. Which stage is it?",
      options: ["Interphase", "Prophase", "Anaphase", "Telophase"], correct: 1,
      feedback: ["Interphase nuclei are evenly stained with no individual chromosomes. B has visible chromosomes.",
        "Chromosomes are condensing and becoming individually visible while the nuclear envelope breaks down. This is the start of prophase.",
        "In anaphase two groups of chromosomes are moving apart. B has one group.",
        "In telophase there are two groups of chromosomes in one cell. B has one nucleus."],
      hint: "Look for individual chromosomes, then count the groups.", independent: true
    });

    const series = card(host, "Name the stage in Field E", "This micrograph has a scale bar. After telophase, cytokinesis divides the cell in two, so a cell that has divided has one nucleus in each daughter cell. Use what you can see in each lettered cell to decide whether mitosis is under way or has finished.");
    photo(series, {
      file: "rp2-onion-series.webp", width: 900, height: 576, title: "Field E",
      alt: "Onion root-tip micrograph with a 50 micrometre scale bar at the bottom left. A has long thin dark threads loosely spread in a round region with no nuclear outline. B has a tight cluster of dark rod-shaped chromosomes at the middle of a cell. C has two groups of thin chromosomes at opposite ends of one cell. D and E are each a pair of adjacent cells with a thin wall between them, and one compact dark nucleus in each cell.",
      caption: "Field E · onion root-tip micrograph.", author: "Josef Reischig", licence: shareAlike3, licenceName: "CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Mitosis_(261_13)_Pressed;_root_meristem_of_onion_(cells_in_prophase,_metaphase,_anaphase,_telophase).jpg", modifications: "resized and converted to WebP, with separate letter markers",
      marks: rp2Marker("A", 110, 90, 212, 146) + rp2Marker("B", 665, 120, 754, 182) + rp2Marker("C", 650, 380, 745, 332) + rp2Marker("D", 585, 195, 680, 245) + rp2Marker("E", 860, 40, 820, 93)
    });
    series.append(details("Worked example: cells A and B", element("p", "Cell A has no nuclear outline, and its chromosomes are condensed into long threads that are individually visible. This is prophase. In cell B the chromosomes are in a tight cluster across the middle of the cell. This is metaphase.")));
    ui.choice(series, {
      prompt: "Cell C has two groups of chromosomes at opposite ends of one cell and no wall between them. Which stage is it?",
      options: ["Metaphase", "Anaphase", "Telophase", "Prophase"], correct: 1,
      feedback: ["In metaphase the chromosomes are lined up in the middle. In C they have moved apart.",
        "Two sets of chromosomes are moving towards opposite poles, and the cell has not yet divided. This is anaphase.",
        "In telophase the two groups would be compact and new nuclei would be forming. In C the chromosomes are still spread out as thin threads.",
        "In prophase the chromosomes are in one group and have not yet separated."],
      hint: "Count the groups of chromosomes and compare where they are in the cell.", independent: true
    });
    ui.choice(series, {
      prompt: "D and E are each a pair of cells with one compact dark nucleus in each cell, and a thin wall between them. What does this show?",
      options: ["Mitosis has finished and cytokinesis has divided the cell into two daughter cells", "Anaphase is moving two sets of chromosomes apart in one cell", "Both cells are in metaphase, ready to divide"], correct: 0,
      feedback: ["A wall now separates the two nuclei, so each has its own cell. Mitosis is complete and these are new daughter cells, or cells finishing cytokinesis.",
        "In anaphase the two sets of chromosomes are still in one cell with no wall between them. Here each nucleus has its own cell.",
        "In metaphase the chromosomes are lined up in one cell and the nucleus has gone. These nuclei are still intact."],
      hint: "How many cells contain each nucleus, and is there a wall between the two nuclei?", independent: true
    });
  });

  register(5, (host, ui) => {
    const specimen = card(host, "Observe a dissected lamb heart", "A cut through the left ventricle exposes its chamber and the tissues beside it. The photograph looks into the cut-open chamber. The cut muscle faces are above and below the opening.");
    photo(specimen, {
      file: "rp5-lamb-heart.webp", width: 932, height: 1100, title: "dissected heart",
      alt: "The lamb's left ventricle has been held open. Marker A points to a narrow, pale strand bridging the dark chamber. Marker B points to the broad, solid cut face forming its upper edge. Forceps and a gloved hand hold the specimen.",
      caption: "Dissection photograph · left ventricle of a lamb, viewed through the opening in its wall.",
      author: "Greyzxq", licence: shareAlike,
      source: "https://commons.wikimedia.org/wiki/File:Heart_strings_in_lamb_heart.jpg",
      modifications: "resized and converted to WebP, with separate letter markers",
      marks: marker("A", 118, 440, 384, 330) + marker("B", 775, 110, 594, 216)
    });
    specimen.append(details("Worked example: find the chamber first", element("p", "Follow the broad dark opening between the cut faces. That space is the chamber that normally holds blood. A drawn outline should show the opening and the shapes visible around it. The cut itself was made during dissection.")));
    ui.choice(specimen, {
      prompt: "Which description best identifies A and B from the photograph?",
      options: ["A is the thick ventricle wall and B is a valve cord.", "A is a valve cord and B is the cut ventricle wall.", "A is a vein and B is the inner edge of an atrium."], correct: 1,
      feedback: ["Follow the leader lines. A meets a narrow strand in the opening. B ends on the broad cut muscle.",
        "A marks a thin valve cord (chorda tendinea). B marks the thick cut muscle of the ventricle wall.",
        "The thin strand inside the chamber is continuous with valve supporting tissue. The broad cut face surrounds the left ventricular chamber."],
      hint: "Compare the width and shape of the structures at the ends of the two leader lines."
    });
    ui.choice(specimen, {
      prompt: "A student says both structures pump blood. Which explanation uses what you can see to improve that claim?",
      options: ["Both contain the same kind of muscle because they lie in the same chamber.",
        "The narrow cords squeeze to pump blood and the wall holds the valve shut.",
        "The broad muscle wall contracts to generate pressure. The thin cords become taut and support the valve as pressure rises."], correct: 2,
      feedback: ["The photograph shows two different forms of tissue. The broad cut wall is muscular and the pale strands are fibrous valve supports.",
        "The thick muscle surrounding the chamber can contract and raise pressure. The cords tether the valve as the ventricle contracts.",
        "The visibly thick wall is the contracting muscle. The narrow cords connect the valve to muscle projections and keep the closed valve from inverting into the atrium."],
      independent: true
    });
    const drawing = element("p", "Draw the opening, one cord and the thick wall in proportion. Compare your outline with the photograph. Label only what you can see. Continue with ");
    drawing.append(link("Biological drawings", "#exam-drawings"), ".");
    specimen.append(drawing);
  });

  function zoneRuler(host) {
    const figure = element("figure", null, "rp-diagram");
    const mmToX = mm => 30 + 6 * mm;
    const ticks = Array.from({ length: 51 }, (_, mm) => {
      const x = mmToX(mm);
      const labelled = mm % 10 === 0;
      return `<path d="M${x} 183v${labelled ? 15 : mm % 5 === 0 ? 11 : 6}"/>` +
        (labelled ? `<text x="${x}" y="215" stroke="none" fill="#172e35">${mm}</text>` : "");
    });
    figure.innerHTML = `<svg viewBox="0 0 360 227" aria-hidden="true">
      <defs><pattern id="rp6-lawn" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1" fill="#7f9087"/></pattern></defs>
      <rect x="14" y="4" width="332" height="175" rx="18" fill="#d9e5db" stroke="#3e5c51" stroke-width="2"/>
      <rect x="15" y="5" width="330" height="173" rx="18" fill="url(#rp6-lawn)"/>
      <circle cx="216" cy="90" r="78" fill="#fff" stroke="#193d3b" stroke-width="2"/>
      <circle cx="216" cy="90" r="12" fill="#e2cea0" stroke="#193d3b" stroke-width="2"/>
      <path d="M30 90H330" stroke="#52615c" stroke-dasharray="4 4"/>
      <rect x="25" y="181" width="310" height="40" rx="5" fill="#f5f8f4" stroke="#193d3b" stroke-width="2"/>
      <g stroke="#193d3b" font-family="sans-serif" font-size="13" text-anchor="middle">${ticks.join("")}</g>
      <text x="343" y="215" fill="#172e35" font-family="sans-serif" font-size="10">mm</text>
      <path data-zone-guide="left" stroke="#264c74" stroke-width="2"/>
      <path data-zone-guide="right" stroke="#7a3d1b" stroke-width="2"/>
    </svg><figcaption>Calibrated teaching schematic · disc N. Dots represent visible growth. Each minor ruler tick represents 1 mm.</figcaption>`;
    host.append(figure);
    const controls = element("fieldset", null, "rp-options");
    controls.append(element("legend", "Align the two guide lines with the edges of the clear zone"));
    for (const edge of ["left", "right"]) {
      const label = element("label", `${edge === "left" ? "Left" : "Right"} guide `);
      const slider = element("input");
      const reading = element("span");
      slider.type = "range";
      slider.min = "0";
      slider.max = "50";
      slider.step = "1";
      slider.value = edge === "left" ? "10" : "40";
      slider.style.accentColor = "var(--acc)";
      slider.setAttribute("aria-label", `${edge} ruler guide`);
      const guide = figure.querySelector(`[data-zone-guide="${edge}"]`);
      function update() {
        const x = mmToX(Number(slider.value));
        guide.setAttribute("d", `M${x} 90V182m-4-4 4 4 4-4`);
        guide.setAttribute("stroke-dasharray", edge === "left" ? "5 3" : "2 2");
        slider.setAttribute("aria-valuetext", `${slider.value} millimetres`);
        reading.textContent = `${slider.value} mm`;
      }
      slider.addEventListener("input", update);
      update();
      label.append(slider, " ", reading);
      const line = element("p");
      line.append(label);
      controls.append(line);
    }
    const reset = element("button", "Reset ruler guides", "btn");
    reset.type = "button";
    reset.addEventListener("click", () => {
      const sliders = controls.querySelectorAll("input");
      sliders.forEach((slider, index) => {
        slider.value = index ? "40" : "10";
        slider.dispatchEvent(new Event("input"));
      });
    });
    controls.append(reset);
    host.append(controls, details("Read the ruler as text", element("p", "The clear zone's left edge lies two minor ticks before the 20 mm mark. The right edge lies four minor ticks after the 40 mm mark. Each minor tick is 1 mm.")));
  }

  register(6, (host, ui) => {
    const observation = card(host, "Find the zone of inhibition", "Where an antimicrobial diffuses from a disc and inhibits growth, a clear zone can appear in the surrounding lawn of microbes. Aseptic technique uses sterile equipment and limits exposure of the plate to reduce contamination. Keep plates closed for observation. A disc with the same solvent but no active substance checks whether the solvent or disc contributes to a zone.");
    photo(observation, {
      file: "rp6-inhibition-plate.webp", width: 900, height: 892, title: "agar plate",
      alt: "Square agar plate with rows of round paper discs. At A, a wide smooth region extends from the disc into the textured background. At B, the textured background reaches the edge of the disc.",
      caption: "Agar plate photograph · comparison of visible growth around paper discs.",
      author: "Dr Graham Beards", licence: shareAlike,
      source: "https://commons.wikimedia.org/wiki/File:Antibiotic_sensitivity_test.jpg", modifications: "resized and converted to WebP, with separate letter markers",
      marks: marker("A", 670, 240, 603, 281) + marker("B", 260, 760, 330, 750)
    });
    ui.choice(observation, {
      prompt: "Which observation supports growth inhibition around a disc?",
      options: ["The smooth area around A extends beyond the edge of its disc.", "A white paper disc is visible at B.", "The plate has a textured background around B."], correct: 0,
      feedback: ["The smooth area extends beyond the disc and interrupts the textured lawn. This is evidence of inhibited visible growth.",
        "The shape of a paper disc alone tells you where a substance was applied. Look for a clear region around the disc.",
        "The textured lawn extends up to the disc at B. Look for a break in that lawn that extends beyond a disc."],
      hint: "Compare the area immediately outside each paper disc with the background further away."
    });

    const measurement = card(host, "Measure the total zone diameter", "Measure across the centre from one edge of the clear zone to the other, including the disc. If the edges fall at 11 mm and 27 mm, the total diameter is 27 − 11 = 16 mm. Use the ruler in the schematic for the next disc.");
    zoneRuler(measurement);
    ui.number(measurement, {
      prompt: "What is the total zone diameter for disc N, in mm?", answer: 26, tolerance: 1, unit: "mm",
      feedback: "The left edge is at 18 mm and the right edge is at 44 mm. The diameter is 44 − 18 = 26 mm. Answers within 1 mm allow for reading the edge against the nearest tick.",
      retry: "Read both outer edges along the line through the centre, then subtract the left reading from the right reading.",
      hint: "Use the transition between the smooth area and the dotted lawn as the edge, including the pale disc in the span.", independent: true
    });
    ui.choice(measurement, {
      prompt: "Disc M produced an 18 mm zone. M and N carried different substances at different concentrations. What can you conclude?",
      options: ["N must be better at killing this microorganism than M.",
        "N produced the larger zone under these conditions. Concentration and diffusion can affect how far inhibition extends.",
        "M and N inhibited growth to the same distance because the discs were the same size."], correct: 1,
      feedback: ["The plate shows an absence of visible growth in the zone. Survival cannot be determined from the appearance, and concentrations and diffusion can differ.",
        "A larger zone shows inhibition further from the disc under the conditions tested. The comparison alone cannot separate antimicrobial activity from effects of concentration or diffusion.",
        "The outer edges of the clear zones are different distances from the discs. The discs' own sizes cannot establish equal inhibition."], independent: true
    });
    ui.stretch(measurement, "Estimate the total circular zone area for N", "The radius is 26 ÷ 2 = 13 mm. Total zone area = π × 13² ≈ 531 mm². This includes the area covered by the disc. To report only the clear agar area, subtract the measured disc area and state the convention.");
  });
})();
