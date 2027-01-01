(function () {
  "use strict";
  const families = window.ALevelTeachingFamilies;
  const drawing = window.ALevelDrawingBank;
  const storageKey = () => window.ALevelExamSkillsConfig?.storageKey || "keystone.alevel.exam-skills.v1";
  const paperRoutes = {
    passages: { stimulus: "Passage", back: ["Paper 2", "#paper-p2"], related: [["Passage and topic questions", "#ptopics-p2"], ["Understand the question", "#exam-interpret"]] },
    investigations: { stimulus: "Investigation", back: ["Evidence practice", "/alevel/evidence/"], related: [["Paper 3 Maths Skills", "#pskills-p3"], ["Practical reasoning", "#exam-practical"]] },
    essaywriting: { stimulus: "Essay title", back: ["Paper 3 essay", "#topic-p3w"], related: [["Develop extended answers", "#exam-extended"]] },
  };
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey()));
      return data && typeof data === "object" && !Array.isArray(data)
        ? data
        : {};
    } catch {
      return {};
    }
  }
  function save(value) {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined && text !== null) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  function button(text, action) {
    const b = node("button", text, "btn");
    b.type = "button";
    b.onclick = action;
    return b;
  }
  function link(text, href) {
    const a = node("a", text, "btn");
    a.href = href;
    return a;
  }
  function focus(element) {
    element.tabIndex = -1;
    element.focus();
  }
  customElements.define("al-paper-scroll", class extends HTMLElement {
    connectedCallback() {
      const update = () => {
        if (this.scrollWidth > this.clientWidth || this.scrollHeight > this.clientHeight) {
          this.tabIndex = 0;
          this.setAttribute("role", "region");
          this.setAttribute("aria-label", this.dataset.label);
        } else {
          this.removeAttribute("tabindex");
          this.removeAttribute("role");
          this.removeAttribute("aria-label");
        }
      };
      this.sizeObserver = new ResizeObserver(update);
      this.sizeObserver.observe(this);
      this.sizeObserver.observe(this.firstElementChild);
      update();
    }
    disconnectedCallback() {
      this.sizeObserver.disconnect();
    }
  });

  function table(caption, headers, rows, highlights = [], paper = false, gene = false, compact = false) {
    const wrap = node("al-paper-scroll", null, "al-table"),
      t = node("table");
    wrap.dataset.label = caption;
    const tableCaption = t.createCaption();
    tableCaption.textContent = caption;
    if (gene) tableCaption.classList.add("sr-only");
    const hr = t.createTHead().insertRow();
    headers.forEach((h, i) => {
      const th = node("th", h);
      th.scope = "col";
      if (highlights.includes(i)) th.classList.add("al-highlight-cell");
      hr.append(th);
    });
    const body = t.createTBody();
    rows.forEach((row) => {
      const r = body.insertRow();
      row.forEach((value, i) => {
        const cell = node(i ? "td" : "th", value);
        if (!i) cell.scope = "row";
        if (highlights.includes(i)) cell.classList.add("al-highlight-cell");
        r.append(cell);
      });
    });
    wrap.append(t);
    if (!gene) return wrap;
    const container = node("div", null, compact ? "al-gene-table al-gene-table-compact" : "al-gene-table");
    const visibleCaption = node("p", caption, "al-gene-caption");
    visibleCaption.setAttribute("aria-hidden", "true");
    container.append(visibleCaption, node("p", "Scroll the table horizontally to see all columns.", "al-gene-scroll-hint"), wrap);
    return container;
  }
  function pressureGraph(step) {
    const samples = [
      [0, 7, 5, 82], [.12, 10, 7, 78], [.20, 8, 35, 75], [.28, 7, 86, 74],
      [.36, 7, 115, 112], [.45, 8, 106, 101], [.50, 9, 90, 93], [.57, 10, 40, 86],
      [.65, 9, 7, 82], [.72, 7, 5, 79], [.80, 7, 5, 77],
    ];
    const traces = [
      ["Atrium", "2 4"], ["Ventricle", ""], ["Aorta", "8 5"],
    ];
    const stages = [
      [null, "Compare the pressure on opposite sides of one valve."],
      ["B", "After B, ventricular pressure exceeds atrial pressure. The mitral valve closes."],
      [null, "Between B and C, ventricular pressure is above atrial pressure and below aortic pressure. Both valves are closed."],
      ["C", "After C, ventricular pressure exceeds aortic pressure. The aortic valve opens."],
      ["D", "After D, aortic pressure exceeds ventricular pressure. The aortic valve closes."],
      ["E", "After E, atrial pressure exceeds ventricular pressure. The mitral valve opens."],
    ];
    const [mark, explanation] = stages[step] || ["D", "At D, the falling ventricular trace crosses the aortic trace."];
    const x = t => 42 + 280 * t / .8;
    const y = p => 185 - 1.18 * p;
    function crossover(name, other, at) {
      const a = samples[at], b = samples[at + 1];
      const delta = a[2] - a[other];
      const fraction = delta / (delta - (b[2] - b[other]));
      return { name, x: x(a[0] + fraction * (b[0] - a[0])), y: y(a[2] + fraction * (b[2] - a[2])) };
    }
    const points = [crossover("B", 1, 1), crossover("C", 3, 2), crossover("D", 3, 5), crossover("E", 1, 7)];
    const comparison = step === 1 || step === 5 ? [0, 1] : step === 0 || step === 2 ? [0, 1, 2] : [1, 2];
    const paths = traces.map(([name, dash], i) => {
      const line = samples.map(sample => x(sample[0]).toFixed(2) + "," + y(sample[i + 1]).toFixed(2)).join(" ");
      return '<polyline data-trace="' + name + '" class="' + (comparison.includes(i) ? "al-trace-current" : "al-trace-context") +
        '" points="' + line + '" stroke-dasharray="' + dash + '"/>';
    }).join("");
    const markers = points.map(({name, x: cx, y: cy}) =>
      '<g data-crossover="' + name + '"' + (mark === name ? ' class="al-crossover-current"' : '') +
      '><circle cx="' + cx + '" cy="' + cy + '" r="' + (mark === name ? 6 : 3) +
      '"/><text x="' + (cx + (name === "B" ? -16 : name === "C" ? 14 : 8)) + '" y="' + (cy + (name === "C" ? 13 : -7)) + '">' + name + '</text></g>').join("");
    const figure = node("figure", null, "al-science-plot");
    figure.innerHTML = '<svg role="img" aria-label="Illustrative left-heart pressures. The solid trace represents the ventricle, the dashed trace the aorta and the dotted trace the atrium. ' +
      explanation + '" viewBox="0 0 350 229"><g stroke="currentColor" fill="none"><path d="M42 25V185H328"/>' +
      paths + '</g>' + markers + '<text x="42" y="18">Pressure / mmHg</text><text x="45" y="210">Time after start / s</text>' +
      '<text x="6" y="188">0</text><text x="6" y="71">100</text><text x="286" y="210">0.8</text></svg>';
    figure.append(node("figcaption", explanation),
      node("p", "Solid: ventricle · dashed: aorta · dotted: atrium", "al-figure-key"));
    return figure;
  }

  function graph() {
    const figure = node("figure", null, "al-science-plot");
    figure.innerHTML =
      '<svg role="img" aria-label="Plant-tissue calibration. The best-fit line crosses zero percentage change in mass at minus 400 kPa." viewBox="0 0 360 245"><g fill="none" stroke="currentColor"><path d="M40 15V190H330"/><polyline stroke-width="2.5" points="55,164 115,130 175,96 235,62 295,28"/><path stroke-dasharray="4 4" d="M40 96H320M175 96V190"/></g><text x="43" y="208">−800</text><text x="156" y="208">−400</text><text x="290" y="208">0</text><text x="16" y="100">0</text><text x="8" y="168">−10</text><text x="12" y="31">10</text><text x="65" y="235">Solution water potential / kPa</text><text x="42" y="16">Change in mass / %</text></svg>';
    figure.append(node("figcaption", "Read across from zero change, then down to the water potential axis."));
    return figure;
  }

  function pathway(step) {
    const box = node("figure", null, "al-causal-visual");
    if (step === 3 || step === 4 || step === "double") box.classList.add("al-causal-double");
    function line(parts, active = -1) {
      const diagram = node("p", null, "al-causal-line");
      parts.forEach((part, i) => {
        const term = ["→", "┤"].includes(part) ? node("span", part, "al-causal-edge") : node("span", part, "al-causal-node");
        if (part === "→" || part === "┤") {
          term.setAttribute("aria-hidden", "true");
          diagram.append(term, node("span", part === "→" ? "promotes" : "inhibits", "al-edge-label"));
        } else diagram.append(term);
        if (i === active) term.classList.add("al-causal-focus");
      });
      box.append(diagram);
    }
    if (step === 0) {
      line(["Signal", "→", "Target"]);
      line(["Inhibitor", "┤", "Target"]);
    } else if (step === 1 || step === 2 || step === "enzyme") {
      line(["Reversible inhibitor", "┤", "Protease (enzyme)"], step === "enzyme" ? -1 : step === 1 ? 1 : 2);
      line(["Protease", "→", "Hydrolysis"], step === 1 ? 2 : -1);
      box.append(node("p", "Protein substrate → shorter peptide products"));
    } else if (step === 3 || step === 4 || step === "double") {
      line(["A", "┤", "B", "┤", "C"], step === "double" ? -1 : step === 3 ? 1 : 3);
    } else if (step === 5 || step === "neural") {
      line(["Excitatory input", "→", "Postsynaptic neurone"]);
      line(["Inhibitory neurone", "┤", "Postsynaptic neurone"], step === "neural" ? -1 : 1);
      if (step === 5) box.append(node("p", "Less inhibition makes reaching threshold more likely if other inputs stay the same."));
    } else {
      line(["Activation", "→", "Enzyme activity"]);
      line(["Inhibitor", "┤", "Enzyme activity"]);
    }
    return box;
  }

  // Number answers: accept sensible rounding (the shared 0.5% tolerance, or the
  // question's stated precision), and explain a percentage typed as a decimal
  // or the other way round instead of just marking it wrong.
  function markNumber(value, item) {
    if (NarajosAssessment.matches(value, item.answer, undefined, item.prompt, item.unit)) return { correct: true };
    const near = target => NarajosAssessment.matches(target, item.answer, undefined, "", item.unit);
    let feedback = item.numberFeedback?.[value];
    if (!feedback && item.unit === "%" && near(value * 100))
      feedback = "That is the decimal. Give it as a percentage: multiply by 100.";
    if (!feedback && item.unit !== "%" && Math.abs(item.answer) <= 1 && near(value / 100))
      feedback = "That looks like a percentage. Give it as a decimal: divide by 100.";
    return { correct: false, feedback };
  }
  function visual(type, step = 99) {
    if (type === "calibration") return graph();
    if (type === "pressure") return pressureGraph(step);
    if (type === "countercurrent") {
      const box = node("div");
      const columns = ["Fluid", "Left", "2", "3", "Right"];
      const counter = ["Countercurrent model · dissolved oxygen concentration", columns,
        [["Water →", 100, 80, 60, 40], ["Blood ←", 90, 70, 50, 30]]];
      const parallel = ["Parallel-flow model · dissolved oxygen concentration", columns,
        [["Water →", 100, 75, 60, 55], ["Blood →", 10, 35, 50, 55]]];
      if (step < 3) {
        box.append(table(...counter, step < 2 ? [3] : [1, 2, 3, 4]));
        if (step >= 2) box.append(node("p", "At each paired position, the model gives water a dissolved oxygen concentration 10 units higher than blood."));
      } else {
        box.append(table(...parallel, [4]), node("p", "At the right, both fluids are at 55 units. The model shows no dissolved oxygen concentration gradient there."));
        const comparison = node("details", null, "al-key-notes");
        comparison.append(node("summary", "Compare the countercurrent values"), table(...counter));
        box.append(comparison);
      }
      return box;
    }
    if (type === "punnett") {
      const gametes = ["AB", "Ab", "aB", "ab"];
      const box = node("div");
      if (step < 2) {
        box.append(node("p", "AaBb × AaBb", "al-cross"));
        if (step === 1) box.append(node("p", "Gametes for each parent · AB, Ab, aB, ab"));
      } else {
        const combine = (x, y) => [x[0], y[0]].sort().join("") + [x[1], y[1]].sort().join("");
        const title = step === 2 ? "Put one parent's gametes along each edge" :
          step === 3 ? "Combine the highlighted row and column" : "AaBb × AaBb · worked cross";
        const cross = table(title, ["Gamete", ...gametes], gametes.map((x, i) =>
          [x, ...gametes.map((y, j) => step >= 4 || (step === 3 && i === 0 && j === 0) ? combine(x, y) : "—")]),
        step === 3 ? [1] : []);
        cross.classList.add("al-punnett");
        box.append(cross);
        if (step >= 5) box.append(node("p", "Expected phenotypes · 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb"));
        if (step === 5 && window.ALevelInheritanceDetails) {
          const figures = node("div");
          figures.innerHTML = window.ALevelInheritanceDetails.render("a7", "dihybrid", 1);
          const testCross = Array.from(figures.querySelectorAll("figure"))
            .find(figure => figure.querySelector("strong")?.textContent === "A dihybrid test cross");
          if (testCross) box.append(testCross);
        }
      }
      return box;
    }
    if (type === "calvin") {
      const parts = [
        "CO₂ + RuBP (5C) → unstable 6C → 2 GP (3C)",
        "GP + ATP + reduced NADP → TP + NADP",
        "Most TP + ATP → RuBP regenerated",
        "Net TP → carbohydrates, lipids, and other organic compounds",
      ];
      const box = node("div", null, "al-path");
      parts.slice(0, Math.min(parts.length, step + 1)).forEach(p => box.append(node("p", p)));
      return box;
    }
    if (type === "regulation") {
      const box = node("div", null, "al-science-plot");
      box.innerHTML =
        '<svg viewBox="0 0 400 235" role="img" aria-label="Two regulatory models. Closely packed nucleosomes restrict access to DNA. Acetylated, more separated nucleosomes permit greater access. A repressor bound at regulatory DNA inhibits transcription, and removal of it reduces repression."><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 68Q55 25 90 68T160 68T230 68"/><circle cx="65" cy="63" r="20"/><circle cx="108" cy="63" r="20"/><circle cx="151" cy="63" r="20"/><path d="M20 158Q60 110 100 158T180 158T260 158T340 158"/><circle cx="63" cy="151" r="17"/><circle cx="162" cy="151" r="17"/><circle cx="261" cy="151" r="17"/></g><text x="20" y="20">Compact chromatin · access restricted</text><text x="20" y="111">Histone acetylation · access increased</text><text x="20" y="197">Promoter methylation can reduce access.</text><text x="20" y="222">Repressor ┤ transcription</text></svg>';
      return box;
    }
    if (type === "pathway") return pathway(step);
    if (type?.startsWith("pathway-")) return pathway(type.slice("pathway-".length));
    return node("div");
  }
  const icons = {
    idea: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
    model: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    guided: '<path d="m3 6 1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2M9 6h12M9 12h12M9 18h12"/>',
    independent: '<path d="M5 5h14v14H5zM9 12h6m-3-3v6"/>',
    review: '<path d="M9 4H5v16h14V4h-4M9 3h6v4H9zm0 11 2 2 4-4"/>',
    bulb: '<path d="M9 19h6m-4 3h2M9 16c0-2-3-3-3-7a6 6 0 1 1 12 0c0 4-3 5-3 7Z"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    retry: '<path d="M4 11a8 8 0 1 1 1 6m-1-6V5m0 6h6"/>',
    pen: '<path d="m5 16-1 4 4-1L20 7l-3-3ZM14 7l3 3"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h2m4 0h2m-8 4h2m4 0h2"/>',
    pathway: '<path d="M4 5h7v6H4zM13 13h7v6h-7zM11 8h5v5M8 11v5h5"/>',
    diagram: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="1"/><path d="m4 17 5-4 3 3 4-5 5 5"/>',
  };

  function icon(name) {
    const element = node("span", null, "al-icon");
    element.setAttribute("aria-hidden", "true");
    element.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + "</svg>";
    return element;
  }

  const stages = [
    ["idea", "Key idea"], ["model", "Worked example"], ["guided", "With support"],
    ["independent", "Your turn"], ["review", "Review"],
  ];

  function stageBar(sequence = stages) {
    const list = node("ol", null, "al-stages");
    list.setAttribute("aria-label", "Learning stages");
    list.setAttribute("role", "list");
    for (const [id, label] of sequence) {
      const item = node("li");
      item.dataset.stage = id;
      item.append(icon(id), node("span", label));
      list.append(item);
    }
    return list;
  }

  function currentStage(bar, id, symbol) {
    for (const item of bar.children) {
      if (item.dataset.stage === id) {
        item.setAttribute("aria-current", "step");
        if (symbol && item.dataset.icon !== symbol) {
          item.firstChild.replaceWith(icon(symbol));
          item.dataset.icon = symbol;
        }
      } else item.removeAttribute("aria-current");
    }
  }

  // These diagrams explain the current worked step. They are not mounted in
  // independent practice, and do not change progress or mastery state.
  // A step that teaches an equation shows it as a card (/assets/alevel-equation-cards.js).
  function stepText(family, index) {
    return window.ALevelEquationCards?.step(family.id, index, family.model[index]) || [node("p", family.model[index])];
  }

  function workedStepVisual(family, index) {
    const control = window.ALevelGeneControlFigures;
    const energy = window.ALevelEnergyMechanismFigures;
    // Step-by-step lessons name each step's figure; a step without one (such as
    // the opening check of earlier learning) shows none.
    const keyIdea = index < 0;
    const slot = keyIdea ? "key" : "step" + index;
    if (family.stepFigures) {
      const chosen = index < 0 ? family.keyFigure : family.stepFigures[index];
      if (chosen == null) return null;
      // A step can name a drawn step figure ("family/index") alongside the lesson's own figures.
      if (typeof chosen === "string") {
        // "fig/i" is a guided figure; "Registry:group/i" reuses a figure from another
        // catch-up registry, such as "ALevelCatchupFigures:mitosis/1".
        const [registry, ref] = chosen.includes(":") ? chosen.split(":") : [null, chosen];
        const [fig, figIndex] = ref.split("/");
        const box = node("div", null, "al-guided-visual");
        box.innerHTML = (registry ? window[registry]?.render(family.topics?.[0], fig, Number(figIndex))
          : window.ALevelGuidedFigures?.render(fig, Number(figIndex))) || "";
        // The key figure keeps any looping animations placed above that note group's still figure.
        if (index < 0 && ["ALevelCatchupFigures", "ALevelCompactCells"].includes(registry) && box.firstElementChild)
          box.insertAdjacentHTML("afterbegin", window.ALevelLessonAnimations?.render(family.topics?.[0], fig, Number(figIndex)) || "");
        // One figure per step; wide scrollable diagrams keep their own layout.
        [...box.querySelectorAll(":scope > figure")].slice(1).forEach(extra => extra.remove());
        for (const diagram of box.querySelectorAll(registry ? ".kc-visual-art-compact svg, figure > img" : "svg")) { diagram.style.maxWidth = "min(320px, 100%)"; diagram.style.margin = "auto"; diagram.style.display = "block"; }
        return box.firstElementChild ? box : null;
      }
      index = chosen;
    }
    if (family.figureFamily) {
      const box = node("div", null, "al-guided-visual");
      box.innerHTML = window.ALevelGuidedFigures?.render(family.figureFamily, index) || "";
      // The Key idea and each step keep any looping animation placed above their still figure (lesson-animations.js).
      if (box.firstElementChild) box.insertAdjacentHTML("afterbegin", window.ALevelLessonAnimations?.render(family.topics?.[0], family.catchup?.split("-")[1], slot) || "");
      // Keep step diagrams phone-sized on wide screens, like the other Topic 7 figures.
      const diagram = box.querySelector("svg");
      if (diagram) { diagram.style.maxWidth = "320px"; diagram.style.margin = "auto"; }
      return box.firstElementChild ? box : null;
    }
    if (family.id === "hardy" || (family.id === "pressures" && index === 0) || (["osmosis", "dihybrid"].includes(family.id) && index < 2)) {
      const box = node("div", null, "al-guided-visual");
      box.innerHTML = window.ALevelGuidedFigures?.render(family.id, index) || "";
      // Osmosis, net movement: the looping animation sits above the still figure, which stays.
      if (family.id === "osmosis" && index === 1 && box.firstElementChild) box.insertAdjacentHTML("afterbegin", '<lesson-animation resource="osmosis-utube-ks5"></lesson-animation>');
      return box.firstElementChild ? box : null;
    }
    if (family.id === "a2fractionation" && index === 0 && window.ALevelCatchupFigures) {
      const box = node("div", null, "al-guided-visual");
      box.innerHTML = window.ALevelCatchupFigures.render("a2", "fract", 0) + window.ALevelCatchupFigures.render("a2", "fract", 1);
      return box.firstElementChild ? box : null;
    }
    if (family.id === "a7epistasis") {
      const box = node("div", null, "al-guided-visual");
      box.innerHTML = '<figure class="kc-visual"><div class="kc-visual-heading"><strong>How E masks B</strong></div><div class="kc-visual-art kc-visual-art-compact"><svg viewBox="0 0 300 190" role="img" aria-label="In this model, E underscore permits pigment and B underscore gives black, while bb gives brown. Genotype ee prevents pigment, whatever the B genotype." xmlns="http://www.w3.org/2000/svg" style="font:16px system-ui,sans-serif;fill:#233e4c"><text x="20" y="35">E_ → pigment made</text><text x="40" y="75">B_ → black</text><text x="40" y="110">bb → brown</text><path d="M20 125h260" stroke="#a6b8b2"/><text x="20" y="160">ee → no pigment, regardless of B</text></svg></div><figcaption>First check E. When pigment is absent, the B genotype cannot affect its colour.</figcaption></figure>';
      return box;
    }
    const topic7Figures = {
      a7pedigree: [window.ALevelPedigreeFigures, "pedigree", 2],
      a7familytrees: [window.ALevelPedigreeFigures, "pedigree", 0],
      a7selection: [window.ALevelSelectionFrequency, "varsel", 2],
      a7fieldwork: [window.ALevelPopulationFigures, "fieldwork", 0],
      a7recapture: [window.ALevelPopulationProcesses, "mrrc", 1],
      a7codom: [window.ALevelInheritanceDetails, "codom", 0],
      a7linkage: [window.ALevelPopulationProcesses, "linkage", 1],
      a7speciation: [window.ALevelPopulationProcesses, "speciation", 0],
      a7succession: [window.ALevelEnergyNeuralFigures, "succession", 0],
      a7mono: [window.ALevelPopulationFigures, "genterms", 1],
      a7genepool: [window.ALevelPopulationProcesses, "genepool", 0],
      a7chisq: [window.ALevelChiSquaredFigures, "chisq", 0],
      a7ecosystem: [window.ALevelPopulationProcesses, "ecosys", 0],
      a7interact: [window.ALevelPopulationFigures, "interact", 1],
      a7conserve: [window.ALevelConservationDetails, "conserve", 0],
    };
    const topic7 = topic7Figures[family.id];
    if (topic7?.[0]) {
      const box = node("div", null, "al-guided-visual");
      const group = family.stepFigures ? index : topic7[2];
      box.innerHTML = topic7[0].render("a7", topic7[1], group);
      if (["a7selection", "a7fieldwork", "a7recapture", "a7codom", "a7linkage", "a7speciation", "a7succession", "a7mono", "a7genepool", "a7chisq", "a7ecosystem", "a7interact", "a7conserve", "a7familytrees"].includes(family.id)) {
        // Step lessons cap every figure at phone width; older lessons only the compact ones.
        for (const diagram of box.querySelectorAll(family.stepFigures ? "svg" : ".kc-visual-art-compact svg")) {
          diagram.style.maxWidth = "320px"; diagram.style.margin = "auto";
          if (!family.stepFigures) break;
        }
      }
      return box.firstElementChild ? box : null;
    }
    const maps = {
      regulation: [[window.ALevelTranscriptionAccess, "a8", "transfac", 0], [control, "a8", "epigen", 0],
        [control, "a8", "epigen", 1], [control, "a8", "transfac", 2]],
      calvin: [[window.ALevelCalvinSupply, "a5", "calvin", 0], [energy, "a5", "calvin", 0],
        [energy, "a5", "calvin", 1], [energy, "a5", "calvin", 2], [energy, "a5", "calvin", 2]],
    };
    const selected = maps[family.id]?.[index];
    if (!selected?.[0]) return null;
    const box = node("div", null, "al-guided-visual");
    box.innerHTML = selected[0].render(selected[1], selected[2], selected[3]);
    return box.firstElementChild ? box : null;
  }

  // Contents of a step-by-step lesson: one closed fold-out that says where the learner is
  // and opens to a list of every step, so any step can be reached in one go.
  function stepContents(family, state, { current = null, idea = null, open, questions = null }) {
    const total = family.model.length;
    const box = node("details", null, "al-contents");
    box.append(node("summary", current === null ? "Contents: " + total + " steps" : "Contents: step " + (current + 1) + " of " + total));
    const nav = node("nav");
    nav.setAttribute("aria-label", "Steps in this lesson");
    const list = node("ul");
    function entry(text, action, { here = false, done = false } = {}) {
      const item = node("li"), b = node("button", null);
      b.type = "button";
      b.append(node("span", text));
      if (here) b.setAttribute("aria-current", "step");
      if (here || done) b.append(node("small", here ? "You are here" : "Done"));
      b.onclick = () => { box.open = false; action(); };
      item.append(b);
      list.append(item);
    }
    if (idea) entry("Key idea", idea);
    family.model.forEach((_, i) => {
      const saved = state.stepChecks?.[i];
      entry(family.stepHeadings?.[i] || family.checks[i]?.label || "Step " + (i + 1), () => open(i),
        { here: i === current, done: Boolean(saved?.correct || saved?.revealed) });
    });
    if (questions) entry("Questions", questions);
    if (window.ALevelExamTrapPanel?.available()) entry("Exam traps", () => window.ALevelExamTrapPanel.open());
    nav.append(list);
    box.append(nav);
    return box;
  }
  function model(host, family, state, persist, finish, finishLabel = family.checks ? "Go to the questions" : "Try with support", backToIdea = null) {
    const paper = paperRoutes[family.id] || (family.id === "geneExpression" ? { stimulus: "Investigation" } : null);
    const block = node("section", null, "al-teaching al-model");
    // Step-by-step lessons alternate a short input (text and figure) with a
    // checked question, as the learning sequence standard asks.
    const checks = family.checks || null;
    const heading = node("h2", checks ? "Step by step" : "Worked example");
    if (checks && (!state.stepChecks || typeof state.stepChecks !== "object")) state.stepChecks = {};
    const checkHost = node("div", null, "al-step-check-host");
    const panel = node("div", null, "al-step");
    const announcement = node("div", null, "sr-only");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    const art = node("div", null, "al-model-visual");
    const controls = node("div", null, "al-controls");
    const last = family.model.length - 1;
    let index = Math.min(last, Math.max(0, state.modelIndex || 0));
    const contentsHost = node("div", null, "al-contents-host");
    function show(i) {
      index = i;
      state.modelIndex = index;
      persist();
      update();
      // Start each step at its top, not wherever the last button happened to be.
      if (checks && block.getBoundingClientRect().top < 0) block.scrollIntoView({ block: "start" });
    }
    function jump(i) {
      show(i);
      const target = panel.querySelector(".al-step-heading") || checkHost.querySelector(".al-step-check-label");
      if (target) focus(target);
    }
    const previous = button("Previous step", () => index ? show(index - 1) : backToIdea?.());
    const next = button("Next step", () => index < last ? show(index + 1) : finish());
    next.classList.add("primary");
    previous.classList.add("al-secondary");
    previous.classList.add("al-step-previous");
    next.classList.add("al-step-next");
    controls.classList.add("al-step-controls");
    controls.append(previous, next);
    block.append(heading, ...(checks ? [contentsHost] : []), panel, announcement, art, checkHost, controls);
    const count = node("span", null, "al-task-count");
    if (paper) {
      const context = node("div", null, "al-task-stimulus");
      context.append(node("h3", paper.stimulus, "al-stimulus-heading"));
      context.append(node("p", family.modelStimulus, family.id === "essaywriting" ? "al-essay-title" : null));
      if (family.evidence) context.append(art);
      heading.append(count);
      block.replaceChildren(heading, context, node("h3", family.modelQuestion, "al-task-prompt"), panel, announcement, controls);
    }
    host.append(block);
    function renderCheck(i, target = checkHost, redraw = update) {
      target.replaceChildren();
      const c = checks[i];
      if (!c) return true;
      const saved = state.stepChecks[i] ||= {};
      const done = Boolean(saved.correct || saved.revealed);
      const box = node("div", null, "al-step-check");
      box.append(node("h3", c.label || "Check", "al-step-check-label"));
      const prompt = node("p", c.prompt, "al-task-prompt");
      prompt.id = "al-step-check-" + family.id + "-" + i;
      const form = node("form");
      form.setAttribute("aria-labelledby", prompt.id);
      if (c.kind === "choice") {
        const field = node("fieldset");
        field.append(node("legend", "Choose one answer"));
        // Shown in a fixed, mixed order; the value stays the option's place in the data.
        NarajosOptionOrder.stable(c.options.map(option => option[0]), c.prompt).forEach(j => {
          const text = c.options[j][0];
          const label = node("label", null, "al-choice");
          const input = node("input");
          input.type = "radio";
          input.name = "step-answer";
          input.value = j;
          input.checked = saved.response === j;
          input.disabled = done;
          label.append(input, node("span", text));
          field.append(label);
        });
        form.append(field);
      } else if (c.kind === "square") {
        if (saved.revealed && !saved.correct) window.ALevelCross.fill(c, saved);
        form.append(window.ALevelCross.square(c, saved, persist, done));
      } else {
        const quantity = NarajosAssessment.quantityInfo(c.unit, c.prompt);
        const label = node("label", "Your answer");
        if (quantity.prefix) label.append(node("span", quantity.prefix));
        const input = node("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.name = "number";
        input.autocomplete = "off";
        input.value = saved.response ?? "";
        input.disabled = done;
        label.append(input);
        if (quantity.unit) label.append(node("span", quantity.unit));
        if (quantity.notation) label.append(node("span", quantity.notation));
        form.append(label, node("p", quantity.hint, "al-number-hint"));
      }
      function retainStepDraft() {
        if (done) return;
        if (c.kind === "choice") {
          const selected = form.querySelector('input[name="step-answer"]:checked');
          if (selected) saved.response = +selected.value;
        } else if (form.elements.number) {
          saved.response = form.elements.number.value;
        } else return;
        persist();
      }
      form.addEventListener("input", retainStepDraft);
      form.addEventListener("change", retainStepDraft);
      const status = node("div", null, "al-feedback");
      status.setAttribute("role", "status");
      status.setAttribute("aria-atomic", "true");
      function announce(text, kind) {
        const symbol = { improve: "retry", hint: "bulb", explained: "model" }[kind];
        status.replaceChildren();
        if (symbol) status.append(icon(symbol));
        if (text) status.append(node("span", text));
        status.dataset.kind = kind;
      }
      if (saved.correct) {
        const message = node("span");
        message.innerHTML = KeystoneFeedback.markup("correct", { key: family.id + "-step-" + i, animate: false });
        message.append(" " + c.why);
        // On the one-page lesson, tell the learner that the next section has appeared below.
        if (family.scroll && i < family.model.length - 1) message.append(" The next section is below.");
        status.dataset.kind = "correct";
        status.append(message);
      } else if (saved.revealed) announce("Answer: " + c.why, "explained");
      else if (saved.wrong) announce("Review and improve. " + saved.wrong, "improve");
      else if (saved.hint) announce("Clue · " + c.hints[0], "hint");
      else announce("", "");
      form.append(status);
      const buttons = node("div", null, "al-controls");
      if (!done) {
        const submit = node("button", saved.wrong ? "Try again" : "Check", "btn primary");
        submit.type = "submit";
        buttons.append(submit);
        if (c.hints?.length && !saved.hint) {
          const hint = button("", () => {
            retainStepDraft();
            saved.hint = true;
            saved.hintAt = Date.now();
            persist();
            redraw();
            focus(target.querySelector('[role="status"]'));
          });
          hint.replaceChildren(icon("bulb"), node("span", "Hint"));
          hint.classList.add("al-secondary");
          buttons.append(hint);
        }
        // Show answer becomes available 10 seconds after the hint is opened.
        if (saved.hint) {
          const reveal = button("Show answer", () => {
            saved.revealed = true;
            persist();
            redraw();
            focus(target.querySelector('[role="status"]'));
          });
          reveal.classList.add("al-secondary");
          const remaining = Math.max(0, 10000 - (Date.now() - (saved.hintAt || 0)));
          reveal.hidden = remaining > 0;
          if (remaining) setTimeout(() => { if (reveal.isConnected) reveal.hidden = false; }, remaining);
          buttons.append(reveal);
        }
      }
      form.append(buttons);
      form.onsubmit = event => {
        event.preventDefault();
        let correct, feedback;
        if (c.kind === "choice") {
          const picked = form.querySelector('input[name="step-answer"]:checked');
          if (!picked) { announce("Choose an answer first.", "improve"); return; }
          saved.response = +picked.value;
          correct = saved.response === c.answer;
          feedback = c.options[saved.response][1];
        } else if (c.kind === "square") {
          const result = window.ALevelCross.mark(c, saved.cross || {});
          if (result.empty) { announce("Fill every box before you check.", "improve"); return; }
          saved.response = "square";
          correct = result.correct;
          saved.crossWrong = result.wrong;
          if (!correct) {
            const [i, j, g] = result.wrong[0].split("-").map(Number);
            const name = token => window.ALevelCross.name(c, token);
            feedback = c.mode
              ? "Check the boxes marked ✗. For example, the box in row " + name(c.side[i]) + " and column " + name(c.top[j]) +
                " takes one chromosome from the row and one from the column."
              : "Check the boxes marked ✗. For example, the box in row " + c.side[i] + " and column " + c.top[j] +
                " takes " + c.side[i][g] + " from the row and " + c.top[j][g] + " from the column, with the capital letter first.";
          }
        } else {
          const raw = form.elements.number.value;
          const reading = NarajosAssessment.parse(raw, c.unit, c.prompt);
          if (!Number.isFinite(reading.value)) { announce(reading.message, "improve"); return; }
          saved.response = raw;
          ({ correct, feedback } = markNumber(reading.value, c));
        }
        if (correct) { saved.correct = true; delete saved.wrong; }
        else saved.wrong = feedback || c.retry || "Look again at the text and the diagram above, then try again.";
        persist();
        redraw();
        focus(target.querySelector('[role="status"]'));
      };
      box.append(prompt, form);
      // A posed question can carry an open worked example that uses different values.
      // It sits above the question card because a learner who is catching up needs
      // to read how the method works before trying it. It never contains this
      // question's own answer (that is the closed "Show the working" below).
      if (c.example?.steps?.length) {
        const example = node("section", null, "al-step-example");
        example.setAttribute("aria-label", "Worked example");
        example.append(node("h4", "Worked example", "al-step-example-title"), node("p", c.example.prompt, "al-step-example-question"));
        const steps = node("ol", null, "al-model-steps");
        c.example.steps.forEach(line => steps.append(node("li", line)));
        example.append(steps);
        box.prepend(example);
      }
      // A posed question can carry its own working. It is the answer to this very
      // question, so it stays closed until the learner has tried, and opens after an
      // incorrect attempt or Show answer. It is called "Show the working" because it
      // is not an example of a different question (that is the stepped model).
      if (c.worked?.length) {
        const example = node("details", null, "al-step-worked");
        example.append(node("summary", "Show the working"));
        const list = node("ol", null, "al-model-steps");
        c.worked.forEach(line => list.append(node("li", line)));
        example.append(list);
        example.open = Boolean(saved.wrong || saved.revealed || saved.exampleOpen);
        example.addEventListener("toggle", () => { saved.exampleOpen = example.open; persist(); });
        box.append(example);
      }
      target.append(box);
      return done;
    }
    function drawContents() {
      contentsHost.replaceChildren(stepContents(family, state, { current: index, idea: backToIdea, open: jump,
        questions: backToIdea ? finish : null }));
    }
    function update() {
      // Keep the opening context beside each new step. Earlier steps remain
      // available with Previous without making the controls recede down a phone.
      if (paper) {
        count.textContent = "Step " + (index + 1) + " of " + (last + 1);
        panel.replaceChildren(node("p", family.model[index]));
      } else if (checks) {
        // A step with no teaching text (the check of earlier learning) is
        // introduced by its question card alone.
        panel.replaceChildren(...(family.model[index]
          ? [node("h3", family.stepHeadings?.[index] || "", "al-step-heading"), ...stepText(family, index)] : []));
      } else {
        const steps = node("ol", null, "al-model-steps");
        family.model.forEach((text, i) => {
          if (i !== 0 && i !== index) return;
          const step = node("li", text);
          step.value = i + 1;
          if (i === index) step.setAttribute("aria-current", "step");
          steps.append(step);
        });
        panel.replaceChildren(steps, node("p", (index + 1) + " of " + (last + 1), "al-task-count"));
      }
      panel.hidden = !panel.textContent.trim();
      announcement.textContent = checks ? (family.stepHeadings?.[index] || "") + ". " + family.model[index]
        : "Step " + (index + 1) + " of " + (last + 1) + ". " + family.model[index];
      const relevantVisual = workedStepVisual(family, index);
      if (family.id === "a7pedigree" && relevantVisual && !family.figureFamily) {
        // The first figure uses a different cross; the second matches this worked example.
        relevantVisual.querySelector("figure")?.remove();
        const diagram = relevantVisual.querySelector(".kc-visual-art-compact svg");
        if (diagram) { diagram.style.maxWidth = "320px"; diagram.style.margin = "auto"; }
      } else if (checks) {
        // Step lessons pick a figure for each step, so the older "this diagram is a different example" notes do not apply.
      } else if (family.id === "a7selection" && relevantVisual) {
        relevantVisual.prepend(node("p", "This diagram shows a separate diploid population, not the bacteria in the worked example."));
      } else if (family.id === "a7fieldwork" && relevantVisual) {
        relevantVisual.prepend(node("p", "This coordinate diagram shows a separate 4 m by 4 m habitat, not the 100 m² field in the worked example."));
      } else if (family.id === "a7codom" && relevantVisual) {
        relevantVisual.prepend(node("p", "The diagram illustrates codominance in flowers; the worked cross uses ABO blood groups."));
      } else if (family.id === "a7mono" && relevantVisual) {
        relevantVisual.prepend(node("p", "The diagram uses A and a for the same cross pattern as T and t in the worked example."));
      }
      if (checks && relevantVisual) {
        // Do not repeat the step heading as the figure title.
        const title = relevantVisual.querySelector(".kc-visual-heading");
        if (title && title.textContent.trim() === family.stepHeadings?.[index]) title.remove();
      }
      // A step can instead use the family's own graph (for example the osmosis calibration line).
      const stepGraph = checks && !relevantVisual && family.visual && family.stepFigures?.[index] != null
        ? visual(family.visual, family.stepFigures[index]) : null;
      if (checks) art.replaceChildren(...(relevantVisual ? [relevantVisual] : stepGraph ? [stepGraph] : []));
      else art.replaceChildren(relevantVisual || (family.evidence ? table(...family.evidence, family.evidenceHighlights?.[index], paper, family.id === "geneExpression") : visual(family.visual, index)));
      art.hidden = checks ? !(relevantVisual || stepGraph) : false;
      // A step-by-step lesson can show a photograph (or a pair to compare) with the step it helps to explain.
      const stepPhoto = checks && family.stepPhotos?.[index];
      if (stepPhoto && window.ALevelLessonPhotos) {
        const photo = node("div", null, "al-guided-visual");
        photo.innerHTML = [].concat(stepPhoto).map(name => window.ALevelLessonPhotos.figure(name)).join("");
        art.append(photo);
        art.hidden = false;
      }
      if (checks) {
        // Next step stays available (nothing is blocked), but Check is the main
        // action until the question is answered or its answer is shown.
        const done = renderCheck(index);
        drawContents();
        next.classList.toggle("primary", done);
        next.classList.toggle("al-secondary", !done);
      }
      previous.disabled = index === 0 && !backToIdea;
      previous.textContent = index === 0 && backToIdea ? "Key idea" : "Previous step";
      next.textContent = index < last ? "Next step" : finishLabel;
    }
    if (family.scroll && checks) {
      // One long page: the big idea, then each short section with its figure and its
      // own question directly underneath. There is no Next, Previous or Skip, so the
      // only control in a question is Check. A learner who is catching up can scroll
      // back to any section, and the space between sections keeps one idea per screen.
      block.classList.add("al-scroll-lesson");
      // Saved answers are stored by question number. When a lesson's questions are
      // reordered, old answers would land on the wrong questions, so start them afresh.
      if (family.scrollLayout && state.stepLayout !== family.scrollLayout) {
        state.stepChecks = {};
        state.stepLayout = family.scrollLayout;
        persist();
      }
      block.replaceChildren(node("h2", family.scrollHeading || "Learn it step by step"), contentsHost);
      const sections = [];
      // A section is shown once every earlier question has been answered, had its
      // answer shown, or been skipped, so the learner works through them in order.
      function reveal(moveTo) {
        let open = true;
        let opened = null;
        sections.forEach(entry => {
          const wasHidden = entry.section.hidden;
          entry.section.hidden = !open;
          if (open && wasHidden && entry.shown !== undefined) opened ||= entry.section;
          entry.shown = open;
          const saved = state.stepChecks[entry.i] || {};
          const done = !checks[entry.i] || saved.correct || saved.revealed || saved.skipped;
          entry.skip.hidden = Boolean(done);
          if (open && !done) open = false;
        });
        go.hidden = sections.some(entry => entry.section.hidden);
        contentsHost.replaceChildren(stepContents(family, state, { questions: finish, open: i => {
          // Choosing a later section skips the unanswered questions before it.
          sections.forEach(entry => { if (entry.i < i && !entry.skip.hidden) (state.stepChecks[entry.i] ||= {}).skipped = true; });
          persist();
          reveal(false);
          const target = sections[i].section.querySelector(".al-step-heading, .al-step-check-label");
          if (target) focus(target);
        } }));
        if (moveTo && opened) {
          const heading = opened.querySelector(".al-step-heading, .al-step-check-label");
          if (heading) { heading.tabIndex = -1; focus(heading); }
        }
      }
      family.model.forEach((text, i) => {
        const section = node("section", null, "al-scroll-section");
        if (text) {
          section.append(node("h3", family.stepHeadings?.[i] || "", "al-step-heading"), ...stepText(family, i));
          const figure = workedStepVisual(family, i);
          if (figure) {
            const title = figure.querySelector(".kc-visual-heading");
            if (title && title.textContent.trim() === family.stepHeadings?.[i]) title.remove();
            section.append(figure);
          }
        }
        const target = node("div", null, "al-step-check-host");
        section.append(target);
        // A learner who only wants to look at a later section can skip this question.
        const skip = button("Skip this question", () => {
          (state.stepChecks[i] ||= {}).skipped = true;
          persist();
          reveal(true);
        });
        skip.classList.add("al-secondary", "al-scroll-skip");
        section.append(skip);
        const redraw = () => { renderCheck(i, target, redraw); reveal(true); };
        renderCheck(i, target, redraw);
        sections.push({ section, i, skip });
        block.append(section);
      });
      const go = button(family.scrollFinish || finishLabel, finish);
      go.classList.add("primary", "al-scroll-finish");
      block.append(go);
      reveal(false);
      return block;
    }
    update();
    return block;
  }

  function journey(host, family, options = {}) {
    if (family.id === "a2fractionation") host.classList.add("al-fractionation");
    if (family.id === "interpret") {
      interpretationJourney(host, options.back, options.catalogueHref);
      return;
    }
    const saved = loadFamily(family);
    const entryTasks = options.entryTasks || (Number.isInteger(options.entryTask) ? [options.entryTask] : null);
    const direct = Boolean(entryTasks);
    const entryIndex = options.entryTasks && entryTasks.includes(saved.challengeTask)
      ? saved.challengeTask : entryTasks?.[0];
    const state = direct
      ? { ...saved, phase: "practice", queue: [...entryTasks], index: entryIndex, completed: false }
      : saved;
    const savedPractice = ["outcomes", "drafts", "hints", "responses", "reviews"].some(field => Object.keys(state[field]).length);
    state.phase ||= savedPractice || state.completed ? "practice" : family.scroll ? "model" : "idea";
    const persist = () => saveFamily(family, direct
      ? { ...state, ...(options.entryTasks ? { challengeTask: state.index } : {}),
        phase: saved.phase, modelIndex: saved.modelIndex, queue: saved.queue, index: saved.index, completed: saved.completed }
      : state);
    const active = node("div", null, "al-journey-stage");
    const secondary = node("div", null, "al-journey-links");
    host.append(active, secondary);

    function pendingIndependent() {
      if (direct) return entryTasks.filter(i => !state.reviews[i]?.finished &&
        !["accepted", "revealed"].includes(state.results[i]?.kind));
      return family.tasks.flatMap((q, i) => q.guided || state.reviews[i]?.finished ? [] : [i]);
    }
    function skipLabel() {
      return pendingIndependent().some(i => !state.modelAssists[i]) ? "Try an independent question" : "Return to your response";
    }
    function openModel() {
      state.phase = "model";
      state.modelIndex = 0;
      persist();
      show(true);
    }
    function practiseNow(moveFocus, independent = false) {
      if (direct) {
        state.queue = [...entryTasks];
        state.completed = false;
      } else if (options.paper) {
        const pending = family.tasks.map((_, i) => i).filter(i => !state.reviews[i]?.finished);
        // Reserve a different context when a pupil leaves a question to get help.
        const unassisted = pending.filter(i => !family.tasks[i].guided && !state.modelAssists[i]);
        const written = unassisted.length ? unassisted : pendingIndependent();
        state.queue = independent ? written : [...pending.filter(i => family.tasks[i].guided), ...written];
        state.completed = !state.queue.length;
        state.index = state.queue[0] ?? state.index;
      } else if (independent) {
        state.queue = family.tasks.flatMap((q, i) => q.guided ? [] : [i]);
        state.index = state.queue[0];
      }
      state.phase = "practice";
      persist();
      show(moveFocus);
    }

    function show(moveFocus = false) {
      active.replaceChildren();
      secondary.replaceChildren();
      if (state.phase === "idea") {
        const heading = node("h2", "Key idea");
        const panel = node("section", null, "al-teaching al-key");
        const start = button(family.checks ? "Start step by step" : "See worked example", () => {
          state.phase = "model";
          persist();
          show(true);
        });
        start.classList.add("primary");
        panel.append(heading, node("p", family.principle));
        // A lesson can keep the practice links that sat in its old key idea.
        if (family.links?.length) {
          const links = node("p", null, "al-key-links");
          family.links.forEach((link, i) => {
            if (i) links.append(" · ");
            const anchor = document.createElement("a");
            anchor.href = link.href;
            anchor.textContent = link.text;
            if (link.newTab) { anchor.target = "_blank"; anchor.rel = "noopener noreferrer"; }
            links.append(anchor);
          });
          panel.append(links);
        }
        // Keep explanatory models beside the principle, before the worked steps.
        if (family.id === "regulation") {
          const access = workedStepVisual(family, 2);
          const binding = workedStepVisual(family, 0);
          if (access) panel.append(access);
          if (binding) panel.append(binding);
        } else if (family.id === "calvin") {
          const carbon = workedStepVisual(family, 2);
          if (carbon) panel.append(carbon);
        } else if (family.id === "countercurrent") {
          panel.append(visual("countercurrent", 2));
        } else if (family.id === "causal") {
          panel.append(visual("pathway", 0));
        } else if (["osmosis", "hardy", "dihybrid", "pressures", "a2fractionation", "a7pedigree", "a7familytrees", "a7selection", "a7fieldwork", "a7recapture", "a7codom", "a7linkage", "a7speciation", "a7succession", "a7mono", "a7genepool", "a7hweq", "a7epistasis", "a7chisq", "a7ecosystem", "a7interact", "a7conserve"].includes(family.id) || family.keyFigure != null) {
          const example = workedStepVisual(family, family.id === "dihybrid" ? 1 : family.stepFigures ? -1 : 0);
          if (example) panel.append(example);
          if (family.id === "a7selection" && window.ALevelVariationPool) {
            const inheritance = node("div", null, "al-guided-visual");
            inheritance.innerHTML = window.ALevelVariationPool.render("a7", "varsel", 0);
            const fertilisation = Array.from(inheritance.querySelectorAll("figure"))
              .find(figure => figure.querySelector("strong")?.textContent === "From parental genotypes to offspring");
            if (fertilisation) {
              const diagram = fertilisation.querySelector(".kc-visual-art-compact svg");
              if (diagram) { diagram.style.maxWidth = "320px"; diagram.style.margin = "auto"; }
              panel.append(fertilisation);
            }
          }
          if (family.id === "osmosis") {
            // The membrane figure with its animation (figure 1), wherever the steps place it.
            const membrane = workedStepVisual(family, family.stepFigures ? family.stepFigures.indexOf(1) : 1);
            if (membrane) panel.append(membrane);
          }
        }
        if (family.commandGuide) {
          const guide = node("details", null, "al-key-notes");
          const entries = node("dl");
          for (const [term, meaning] of family.commandGuide)
            entries.append(node("dt", term), node("dd", meaning));
          guide.append(node("summary", family.guideLabel || "Common command words"), entries);
          panel.append(guide);
        }
        // An optional pointer to another lesson (`relatedLesson: [label, href, sentence]` in the lesson data).
        if (family.relatedLesson) {
          const related = node("p", family.relatedLesson[2] ? family.relatedLesson[2] + " " : "", "al-related-lesson");
          related.append(quietLink(family.relatedLesson[0], family.relatedLesson[1]));
          panel.append(related);
        }
        panel.append(start);
        if (family.checks) panel.append(stepContents(family, state, {
          open: i => { state.phase = "model"; state.modelIndex = i; persist(); show(true); },
          questions: () => practiseNow(true, true),
        }));
        if (options.notes) panel.append(options.notes);
        active.append(panel);
        if (moveFocus) focus(heading);
      } else if (state.phase === "model") {
        const allReviewed = options.paper && family.tasks.every((_, i) => state.reviews[i]?.finished);
        const content = model(active, family, state, persist, () => practiseNow(true), direct ? "Return to your response" : allReviewed ? "Return to your responses" : undefined, () => {
          if (direct) return practiseNow(true);
          state.phase = "idea";
          persist();
          show(true);
        });
        if (moveFocus) focus(content.querySelector("h2"));
      } else if (options.paper) {
        const content = practise(active, family, state, {
          paper: options.paper,
          persist,
          openModel,
          independent: () => practiseNow(true, true),
          skipLabel,
          support: () => {
            const i = state.index;
            state.modelAssists[i] = true;
            if (state.drafts[i]?.trim()) {
              state.reviews[i] ||= { choices: {} };
              state.reviews[i].original ??= state.drafts[i];
            }
            openModel();
          },
        });
        if (moveFocus) focus(content.querySelector(".al-stimulus-heading, .al-task-prompt") || content.querySelector("h2"));
      } else {
        const review = node("details", null, "al-review-example");
        const content = practise(active, family, state, {
          context: options.context,
          topic7Learn: options.topic7Learn,
          topic7Actions: options.topic7Actions,
          back: options.back,
          catalogueHref: options.catalogueHref,
          review,
          extra: options.extra,
          moved: () => { review.open = false; },
        });
        review.append(node("summary", family.checks ? "Show an example" : "Review the worked example"));
        review.ontoggle = () => {
          if (!review.open) return;
          if (!review.querySelector(".al-model")) {
            model(review, family, state, persist, () => {
              review.open = false;
              focus(content.querySelector(".al-task-prompt") || content.querySelector("h2"));
            }, "Back to the question");
          }
          if (!state.completed && !state.outcomes[state.index] && !family.tasks[state.index].guided) {
            state.modelAssists[state.index] = true;
            persist();
          }
        };
        if (moveFocus) focus(content.querySelector(".al-stimulus-heading, .al-task-prompt") || content.querySelector("h2"));
      }
      if (state.phase !== "practice" && !family.scroll && (!options.paper || pendingIndependent().length)) {
        const skip = button(options.paper ? skipLabel() : family.checks ? "Go straight to questions" : "Skip the worked example", () => practiseNow(true, true));
        skip.classList.add("al-secondary");
        secondary.append(skip);
      }
      if (options.extra && state.phase !== "practice") secondary.append(options.extra);
      // A step lesson can always be reopened from its questions, so the earlier steps
      // (and the information in them) are never lost.
      if (state.phase === "practice" && family.checks) {
        const back = button(family.scroll ? "Back to the lesson" : "Back to the steps", () => {
          state.phase = "model";
          state.modelIndex = family.model.length - 1;
          persist();
          show(true);
        });
        back.classList.add("al-secondary");
        secondary.prepend(back);
      }
    }
    show();
  }
  const outcomeNames = {
    independent: "Correct",
    "hint-supported": "Correct",
    corrected: "Correct",
    "model-supported": "Correct",
    guided: "Correct",
    "self-reviewed": "Written response self-reviewed",
    "needs-practice": "Still needs practice",
  };

  function loadFamily(family) {
    return preparePractice(family, read()[family.id] || {});
  }

  function preparePractice(family, state) {
    for (const field of ["outcomes", "drafts", "attempts", "hints", "responses", "results", "reviews", "modelAssists"]) {
      if (!state[field] || typeof state[field] !== "object" || Array.isArray(state[field])) state[field] = {};
    }
    const valid = i => Number.isInteger(i) && i >= 0 && i < family.tasks.length;
    if (!valid(state.index)) state.index = 0;
    if (!Array.isArray(state.queue) || !state.queue.length || !state.queue.every(valid))
      state.queue = family.tasks.map((_, i) => i);
    if (!state.queue.includes(state.index)) state.index = state.queue[0];
    for (const [i, outcome] of Object.entries(state.outcomes)) {
      if (outcome === "self-reviewed" && !state.reviews[i]?.finished) {
        // The previous interface logged opening the criteria as a completed review.
        delete state.outcomes[i];
        state.reviews[i] = { open: true, choices: {} };
        if (state.completed) state.completed = false;
      }
    }
    return state;
  }

  function saveFamily(family, state) {
    const data = read();
    data[family.id] = state;
    return save(data);
  }

  function vocabularyParagraph(content) {
    const paragraph = node("p");
    window.NarajosVocabulary.append(paragraph, content);
    return paragraph;
  }

  function interpretationJourney(host, back, catalogueHref = "#exam") {
    const { principle, lessons } = window.ALevelQuestionInterpretation;
    const legacy = read().interpret || {};
    const course = legacy.sequences || { units: {} };
    const shell = node("section", null, "al-interpretation");
    const menu = node("details", null, "al-key-notes");
    const summary = node("summary", "Choose a sequence");
    const list = node("ol", null, "al-catalogue");
    const active = node("div", null, "al-journey-stage");
    const overview = node("p", principle);
    menu.append(summary, list);
    shell.append(overview, menu, active);
    if (legacy.completed || ["outcomes", "drafts", "responses"].some(field => Object.keys(legacy[field] || {}).length)) {
      const history = node("details", null, "al-key-notes");
      history.append(node("summary", "Earlier activity progress"),
        node("p", legacy.completed ? "Your earlier set was completed. The new sequences have their own progress." : "Your earlier attempts are saved. The new sequences have their own progress."));
      if (legacy.drafts?.[3]?.trim()) history.append(node("h3", "Your earlier written response"), node("p", legacy.drafts[3], "al-saved-draft"));
      shell.append(history);
    }
    host.append(shell);

    function saveUnit(lesson, unit) {
      const data = read();
      const previous = data.interpret || {};
      const units = previous.sequences?.units || {};
      data.interpret = { ...previous, sequences: { active: lesson.id, units: { ...units, [lesson.id]: unit } } };
      save(data);
    }

    function show(lesson, moveFocus = false) {
      const unit = course.units[lesson.id] ||= {};
      const persist = () => saveUnit(lesson, unit);
      course.active = lesson.id;
      overview.hidden = lesson !== lessons[0] || Boolean(unit.stage);
      list.replaceChildren();
      lessons.forEach(candidate => {
        const row = node("li");
        const control = button(candidate.title, () => {
          menu.open = false;
          saveUnit(candidate, course.units[candidate.id] ||= {});
          show(candidate, true);
        });
        control.className = "al-catalogue-row";
        if (candidate === lesson) control.setAttribute("aria-current", "step");
        if (course.units[candidate.id]?.practice?.completed) control.append(node("small", "Complete"));
        row.append(control);
        list.append(row);
      });
      const title = node("h2", lesson.title);
      active.replaceChildren(title);

      function setStage(stage) {
        unit.stage = stage;
        persist();
        show(lesson, true);
      }

      function primary(label, action) {
        const control = button(label, action);
        control.classList.add("primary");
        return control;
      }

      if (unit.stage === "worked") {
        const worked = lesson.worked;
        const panel = node("section", null, "al-teaching al-model");
        const heading = node("h3", "Worked example");
        const step = Math.min(unit.step || 0, worked.reasoning.length);
        const fullyRevealed = step === worked.reasoning.length;
        const context = node("div", null, "al-task-stimulus");
        if (worked.stimulus) context.append(vocabularyParagraph(worked.stimulus));
        if (worked.table) context.append(table(worked.table.caption, worked.table.headers, worked.table.rows));
        const question = node("p", worked.question, "al-interpretation-exam-question");
        if (step && worked.highlight) {
          const { before, target, after } = worked.highlight;
          question.replaceChildren(before, node("mark", target), after);
        }
        context.append(question);
        panel.append(heading, context);
        let focusTarget = heading;
        if (!step && worked.think) panel.append(node("p", worked.think));
        if (step) {
          const reasoning = node("ol", null, "al-model-steps al-step");
          worked.reasoning.slice(0, step).forEach(({ label, text }) => {
            const item = node("li");
            const reason = node("strong", label);
            item.append(reason, node("p", text));
            reasoning.append(item);
            focusTarget = reason;
          });
          panel.append(reasoning);
        }
        if (fullyRevealed) {
          if (worked.chain?.length) {
            const chain = node("ol", null, "al-interpretation-chain");
            worked.chain.forEach(text => chain.append(node("li", text)));
            panel.append(chain);
          }
          panel.append(node("h4", "Model response"), node("p", worked.model));
        }
        panel.append(primary(fullyRevealed ? (unit.practice ? "Return to practice" : "Try with support") : step ? "Next reasoning step" : "Show the reasoning", () => {
          if (fullyRevealed) {
            setStage(unit.practice?.completed ? "complete" : "practice");
          } else {
            unit.step = step + 1;
            persist();
            show(lesson, true);
          }
        }));
        active.append(panel);
        if (moveFocus) focus(focusTarget);
        return;
      }

      if (unit.stage === "practice") {
        const { guided, independent } = lesson;
        const guidedFeedback = guided.kind === "multi" || guided.kind === "group" ? guided.takeaway :
          [guided.options[guided.answer].feedback, guided.takeaway].filter(Boolean).join(" ");
        const practice = {
          id: "interpret",
          tasks: [{
            kind: guided.kind || "choice", guided: true, vocabulary: true,
            stimulus: guided.stimulus, examPrompt: guided.question, prompt: guided.prompt,
            options: guided.options?.map(option => option.text), answer: guided.answer,
            feedback: guided.options?.map(option => option.feedback),
            groups: guided.groups, items: guided.items, retry: guided.retry,
            evidence: guided.table && [guided.table.caption, guided.table.headers, guided.table.rows],
            hints: guided.hints, why: guidedFeedback, wordHelp: guided.wordHelp,
          }, {
            kind: "writing", stimulus: independent.stimulus, prompt: independent.question,
            evidence: independent.table && [independent.table.caption, independent.table.headers, independent.table.rows],
            modelAnswer: [independent.model], points: independent.points, reviewNote: independent.reflection,
            wordHelp: independent.wordHelp,
          }],
        };
        unit.practice = preparePractice(practice, unit.practice || {});
        const revisit = button("Revisit the worked example", () => setStage("worked"));
        revisit.classList.add("al-secondary");
        const panel = practise(active, practice, unit.practice, {
          interpretation: true, persist, finish: () => setStage("complete"), extra: revisit,
        });
        if (moveFocus) focus(panel.querySelector("h2"));
        return;
      }

      if (unit.stage === "complete") {
        const heading = node("h3", "Sequence complete");
        const next = lessons.slice(lessons.indexOf(lesson) + 1).find(candidate => !course.units[candidate.id]?.practice?.completed)
          || lessons.find(candidate => !course.units[candidate.id]?.practice?.completed);
        const responses = node("details", null, "al-key-notes");
        const firstDraft = unit.practice.reviews[1]?.original;
        const latestDraft = unit.practice.drafts[1];
        responses.append(node("summary", "Review your saved response"));
        if (firstDraft && firstDraft !== latestDraft) responses.append(node("h4", "First draft"), node("p", firstDraft, "al-saved-draft"));
        responses.append(node("p", latestDraft, "al-saved-draft"), node("h4", "Model response"), node("p", lesson.independent.model));
        const controls = node("div", null, "al-controls");
        if (next) controls.append(primary("Next sequence", () => {
          saveUnit(next, course.units[next.id] ||= {});
          show(next, true);
        }));
        else if (back) controls.append(primary("Back to your question", back));
        else controls.append(link("Choose another exam skill", catalogueHref));
        const revisit = button("Revisit the worked example", () => setStage("worked"));
        revisit.classList.add("al-secondary");
        controls.append(revisit);
        active.append(heading, node("p", lesson.independent.reflection), responses, controls);
        if (moveFocus) focus(heading);
        return;
      }

      active.append(node("p", lesson.objective, "al-interpretation-objective"), node("p", lesson.instruction));
      if (lesson.commandGuide) {
        const guide = node("details", null, "al-key-notes");
        const entries = node("dl");
        for (const [term, meaning] of lesson.commandGuide) entries.append(node("dt", term), node("dd", meaning));
        guide.append(node("summary", "Common command words"), entries);
        active.append(guide);
      }
      active.append(primary("See worked example", () => setStage("worked")));
      if (moveFocus) focus(title);
    }

    show(lessons.find(lesson => lesson.id === course.active) || lessons[0]);
  }

  function quietLink(text, href) {
    const a = node("a", text, "al-quiet-link");
    a.href = href;
    return a;
  }

  function outcomeOverview(entries) {
    const list = node("ul", null, "al-outcomes");
    for (const label of new Set(Object.values(outcomeNames))) {
      const count = entries.filter(entry => outcomeNames[entry] === label).length;
      if (count) list.append(node("li", count + " · " + label));
    }
    return list;
  }

  function practise(host, family, state = loadFamily(family), flow = {}) {
    const block = node("section", null, "al-teaching al-practice");
    host.append(block);
    const persist = flow.persist || (() => saveFamily(family, state));
    const topic7Learn = Boolean(flow.topic7Learn);
    state.hintOpenedAt ||= {};
    const hintsFor = q => q.hints || ["Identify what changes, then connect it to the effect named in the question."];
    const isAccepted = i => Boolean(state.outcomes[i] && state.outcomes[i] !== "needs-practice");
    const hasCompletedTask = i => isAccepted(i) || state.results[i]?.kind === "revealed";

    function begin(queue) {
      for (const i of queue) {
        for (const field of ["outcomes", "attempts", "hints", "responses", "results", "reviews", "modelAssists"])
          delete state[field][i];
        delete state.vocabularyHints?.[i];
        delete state.hintOpenedAt[i];
      }
      state.queue = queue;
      state.index = queue[0];
      state.completed = false;
      persist();
      render(true);
    }

    function renderReview(moveFocus, animate) {
      const outcomes = family.tasks.map((_, i) => state.outcomes[i]);
      const needsRetry = state.queue.some(i => outcomes[i] !== "independent" &&
        (outcomes[i] !== "self-reviewed" || Object.values(state.reviews[i]?.choices || {}).includes("revise")));
      const quietFinish = Boolean(family.checks) && !flow.paper && !needsRetry;
      const heading = node("h2", quietFinish ? "Lesson questions complete" : "Review your progress", "al-task-heading");
      block.append(heading);
      if (!flow.paper && !quietFinish) {
        if (state.queue.length > 1) {
          const completion = node("p");
          completion.innerHTML = KeystoneFeedback.markup("complete", { label: "Practice set complete", animate });
          block.append(completion);
        }
        block.append(outcomeOverview(outcomes));
      }
      const revisit = state.queue.filter(i => outcomes[i] !== "independent" &&
        (outcomes[i] !== "self-reviewed" || Object.values(state.reviews[i]?.choices || {}).includes("revise")));
      const actions = node("div", null, "al-controls");
      const recommendation = flow.topic7Actions ? link(flow.topic7Actions.primaryLabel, flow.topic7Actions.primaryHref) : flow.paper ? link("Back to " + flow.paper.back[0], flow.paper.back[1]) : revisit.length
        ? button("Retry questions I needed help with", () => begin(revisit))
        : flow.back ? button("Back to your question", flow.back) : link("Choose another skill", flow.catalogueHref || "#exam");
      recommendation.classList.add("primary");
      actions.append(recommendation);
      if (flow.topic7Actions && flow.topic7Actions.nextHref) actions.append(quietLink(flow.topic7Actions.nextLabel, flow.topic7Actions.nextHref));
      if (family.id === "a7familytrees" && flow.topic7Learn) {
        const transfer = quietLink("Continue: conditional carrier probability (opens in a new tab)", "/alevel/inheritance-carrier/?return=pedigree#probability");
        transfer.target = "_blank";
        transfer.rel = "opener";
        actions.append(transfer);
      }
      if (flow.paper) {
        actions.append(button("Review the worked example", flow.openModel));
        for (const related of flow.paper.related) actions.append(quietLink(...related));
      } else if (revisit.length && !flow.back) actions.append(quietLink("Exam Skills catalogue", flow.catalogueHref || "#exam"));
      const details = node("details");
      details.append(node("summary", flow.paper ? "Read or revise your responses" : "Review the completed questions"));
      const completed = node("ol");
      family.tasks.forEach((q, i) => {
        if (!outcomes[i] && !state.results[i] && !state.reviews[i]?.open && !(flow.paper && state.drafts[i])) return;
        const item = node("li");
        if (q.essayTitle) {
          item.append(node("p", q.essayTitle, "al-essay-title"), node("p", q.prompt));
        } else if (q.stimulus) {
          item.append(node("p", q.stimulus));
          for (const instruction of [q.instruction].flat()) item.append(node("p", instruction));
        } else item.append(node("p", q.prompt));
        if (q.kind === "writing") {
          const original = state.reviews[i]?.original;
          if (flow.paper && original && original !== state.drafts[i]) {
            const first = node("details");
            first.append(node("summary", "Read your first draft"), node("p", original, "al-saved-draft"));
            item.append(first);
          }
          const draft = node("p", state.drafts[i], flow.paper ? "al-saved-draft" : null);
          draft.dataset.wordHelpIgnore = "";
          item.append(draft);
          const criteria = node("ul");
          q.points.forEach((point, j) => {
            const answer = state.reviews[i]?.choices?.[j];
            if (answer) criteria.append(node("li", point + " — " + (answer === "included" ? "Included" : "Needs work")));
          });
          if (criteria.children.length) item.append(criteria);
        } else {
          const answer = state.responses[i];
          const text = Array.isArray(answer) ? answer.map((value, j) =>
            q.kind === "group" ? q.items[j][0] + " → " + q.groups[value] : q.options[value]).join(" · ") : answer;
          if (text) item.append(node("p", "Your response · " + text));
        }
        if (flow.paper) {
          item.append(button("Edit this response", () => {
            if (state.reviews[i]) state.reviews[i].finished = false;
            delete state.outcomes[i];
            state.index = i;
            state.queue = [i];
            state.completed = false;
            persist();
            render(true);
          }));
        } else item.append(node("strong", outcomeNames[outcomes[i]] || "Review still open"));
        completed.append(item);
      });
      details.append(completed);
      block.append(actions, details);
      if (moveFocus) focus(heading);
    }

    function render(moveFocus = false, animate = false) {
      block.replaceChildren();
      if (state.completed) {
        window.ALevelVocabulary?.setAssessment(block, { completed: true });
        renderReview(moveFocus, animate);
        return;
      }
      const i = state.index;
      const q = family.tasks[i];
      block.toggleAttribute("data-guided", Boolean(q.guided));
      const at = state.queue.indexOf(i);
      const writing = q.kind === "writing";
      const accepted = isAccepted(i);
      const revealed = state.results[i]?.kind === "revealed";
      const review = state.reviews[i] || { choices: {} };
      const paperReview = flow.paper && writing && review.open;
      if (paperReview) review.original ??= state.drafts[i] || "";
      const revised = paperReview && state.drafts[i] !== review.original;
      let phaseLabel = q.guided ? "With support" : "Your turn";
      if (flow.interpretation && !q.guided) phaseLabel = review.open ? "Review your response" : "Independent question";
      if (flow.paper) {
        if (review.open) phaseLabel = "Response review";
        else if (!q.guided && !state.modelAssists[i]) phaseLabel = "Independent question";
      }
      const heading = node("h2", phaseLabel, "al-task-heading");
      const count = "Task " + (at + 1) + " of " + state.queue.length;
      block.append(heading);
      if (flow.paper) heading.append(node("span", count, "al-task-count"));
      else if (!flow.interpretation) block.append(node("p", count, "al-task-count"));
      const hasStimulus = q.stimulus || q.essayTitle || q.passage?.length || q.visual || q.evidence || q.pedigreeFigure || q.photo;
      let question = block;
      if (flow.paper && review.open) {
        question = node("details", null, "al-question-review");
        question.append(node("summary", "Reread the question"));
        block.append(question);
      }
      let stimulusHeading;
      let prompt;
      if (hasStimulus) {
        const stimulus = node("div", null, "al-task-stimulus");
        const label = flow.interpretation ? "Question context" : flow.paper ? flow.paper.stimulus : q.examQuestion ? "Exam-style question to analyse" : q.passage?.length ? "Passage to analyse" : q.photo ? (q.photo.label || "Micrograph") : "Evidence to analyse";
        stimulusHeading = node("h3", label, "al-stimulus-heading");
        stimulus.append(stimulusHeading);
        if (q.essayTitle) stimulus.append(node("p", q.essayTitle, "al-essay-title"));
        if (q.stimulus) stimulus.append(q.vocabulary ? vocabularyParagraph(q.stimulus) : node("p", q.stimulus));
        for (const paragraph of q.passage || []) stimulus.append(node("p", paragraph));
        if (q.visual) stimulus.append(visual(q.visual));
        // An optional real photograph or micrograph: { src, width, height, alt, credit }. The credit is shown beneath it.
        if (q.photo) {
          const figure = node("figure", null, "al-task-photo");
          const image = node("img");
          Object.assign(image, { src: q.photo.src, width: q.photo.width, height: q.photo.height, alt: q.photo.alt, loading: "lazy" });
          image.style.maxWidth = "100%";
          image.style.height = "auto";
          const credit = node("figcaption", q.photo.credit);
          // Optional links after the credit text: [[text, href], ...]. A link to /terms/ is the author's own-work credit.
          (q.photo.creditLinks || []).forEach(([text, href], index) => {
            const anchor = node("a", text);
            anchor.href = href;
            Object.assign(anchor.style, { color: "inherit", textDecoration: "underline dotted", textUnderlineOffset: "0.2em" });
            if (href.startsWith("http")) { anchor.target = "_blank"; anchor.rel = "noopener"; }
            credit.append(credit.textContent || index ? " · " : "", anchor);
          });
          figure.style.margin = "0";
          Object.assign(credit.style, { fontSize: "0.85rem", fontWeight: "400", marginTop: "0.4rem" });
          figure.append(image, credit);
          stimulus.append(figure);
        }
        if (q.guidedFigure && window.ALevelGuidedFigures) {
          const figure = node("div", null, "al-guided-visual");
          figure.innerHTML = window.ALevelGuidedFigures.render(...q.guidedFigure) || "";
          const svg = figure.querySelector("svg");
          if (svg) { svg.style.maxWidth = "280px"; svg.style.margin = "auto"; }
          figure.querySelectorAll("figcaption, h2, h3, h4, .al-figure-title").forEach(c => c.remove());
          stimulus.append(figure);
        }
        if (q.pedigreeFigure && window.ALevelPedigreeFigures) {
          const figure = node("div", null, "al-guided-visual");
          figure.innerHTML = window.ALevelPedigreeFigures.evidence();
          stimulus.append(figure);
        }
        if (q.evidence) stimulus.append(table(...q.evidence, [], flow.paper, family.id === "geneExpression", q.compactEvidence));
        if (q.examPrompt) stimulus.append(node("p", q.examPrompt, "al-interpretation-exam-question"));
        question.append(stimulus);
        if (flow.paper) {
          const instruction = flow.paper.splitPrompt ? q.instruction : q.prompt;
          prompt = node("h3", instruction, "al-task-prompt");
        } else {
          if (!flow.interpretation) question.append(node("h3", "Your task", "al-instruction-heading"));
          prompt = node("div", null, "al-task-prompt");
          for (const instruction of [q.instruction ?? q.prompt].flat()) prompt.append(node("p", instruction));
        }
      } else {
        prompt = node("h3", q.prompt, "al-task-prompt");
      }
      prompt.id = family.id === "geneExpression" ? "al-gene-expression-question" : "al-current-question";
      question.append(prompt);

      const form = node("form");
      form.setAttribute("aria-labelledby", prompt.id);
      if (q.kind === "choice" || q.kind === "multi") {
        const field = node("fieldset");
        field.append(node("legend", q.kind === "multi" ? "Select every applicable answer" : "Choose one answer"));
        const order = q.options.map((option, j) => ({ option, j }));
        const rotation = i + family.id.length;
        order.sort((a, b) => ((a.j + rotation) % order.length) - ((b.j + rotation) % order.length));
        for (const { option, j } of order) {
          const label = node("label", null, "al-choice");
          const input = node("input");
          input.type = q.kind === "multi" ? "checkbox" : "radio";
          input.name = "answer";
          input.value = j;
          input.checked = (state.responses[i] || []).includes(j);
          label.append(input, node("span", option));
          field.append(label);
        }
        form.append(field);
      } else if (q.kind === "number") {
        const label = node("label", "Your answer" + (q.unit ? " (" + q.unit + ")" : ""));
        const input = node("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.name = "number";
        input.autocomplete = "off";
        input.value = state.responses[i] ?? "";
        label.append(input);
        form.append(label);
      } else if (q.kind === "group") {
        const checked = state.results[i]?.kind === "incorrect" ? state.results[i].matched || [] : [];
        q.items.forEach(([text], j) => {
          const label = node("label", text, "al-group-row");
          const select = node("select");
          select.name = "group" + j;
          select.append(new Option("Choose a category", ""));
          q.groups.forEach((name, k) => select.append(new Option(name, k)));
          select.value = (state.responses[i] || [])[j] ?? "";
          if (checked.length) {
            select.disabled = checked[j];
            if (!checked[j]) select.setAttribute("aria-invalid", "true");
            label.append(node("span", checked[j] ? "Correct group" : "Reconsider this group", "al-row-result"));
          }
          label.append(select);
          form.append(label);
        });
      } else {
        let labelText = flow.paper || flow.interpretation ? "Your response" : "Your explanation";
        if (paperReview && (!accepted || revised)) labelText = "Your revised response";
        const label = node("label", null, flow.paper ? "al-response-label" : null);
        label.append(node("span", labelText, paperReview && !accepted ? "sr-only" : null));
        const text = node("textarea");
        if (!flow.paper) text.maxLength = 4000;
        text.name = "draft";
        text.value = state.drafts[i] || "";
        text.readOnly = accepted;
        label.append(text);
        form.append(label);
      }
      if (accepted || revealed) {
        for (const input of form.querySelectorAll("input, select")) input.disabled = true;
      }

      const status = node("div", null, "al-feedback");
      status.setAttribute("role", "status");
      status.setAttribute("aria-atomic", "true");
      const controls = node("div", null, "al-controls");
      const help = node("details", null, "al-practice-help");
      help.append(node("summary", "Help with this question"));
      function announce(text, kind) {
        const symbol = { improve: "retry", hint: "bulb", explained: "model", review: "review" }[kind];
        status.replaceChildren();
        if (symbol) status.append(icon(symbol));
        if (text) status.append(node("span", text));
        status.dataset.kind = kind;
      }
      const result = state.results[i];
      if (accepted && writing) announce("Review finished. Your draft and judgements are saved.", "review");
      else if (accepted) {
        const kind = state.outcomes[i] === "corrected" ? "corrected" : "correct";
        const label = flow.interpretation && kind === "correct" ? "Correct." : undefined;
        const message = node("span");
        message.innerHTML = KeystoneFeedback.markup(kind, { key: i, animate, label });
        if (q.why) message.append(" " + q.why);
        status.dataset.kind = "correct";
        status.append(message);
      } else if (revealed) announce("Explanation revealed. " + q.why, "explained");
      else if (result?.clue && state.hints[i]) announce("Clue · " + hintsFor(q)[state.hints[i] - 1], "hint");
      else if (result?.kind === "incorrect")
        announce(q.kind === "group" ? "Review and improve the flagged rows. Your correct groups are kept." :
          "Review and improve. " + (result.feedback ?? q.retry ?? q.why), "improve");
      else if (state.hints[i]) announce("Clue · " + hintsFor(q)[state.hints[i] - 1], "hint");
      else announce("", "");

      let previousDraft;
      form.oninput = () => {
        if (hasCompletedTask(i)) return;
        if (writing) {
          state.drafts[i] = form.elements.draft.value;
          if (previousDraft) previousDraft.hidden = review.original === state.drafts[i];
        }
        else if (q.kind === "number") state.responses[i] = form.elements.number.value;
        else if (q.kind === "group") state.responses[i] = [...form.querySelectorAll("select")].map(select => select.value);
        else state.responses[i] = [...form.querySelectorAll('input[name="answer"]:checked')].map(input => +input.value);
        persist();
      };

      form.append(status);
      if (review.open && writing) {
        const criteria = node("section", null, "al-criteria");
        if (flow.paper) {
          const first = node("div", null, "al-first-draft");
          const title = node("h3", "Your first draft");
          const excerpt = node("al-paper-scroll", null, "al-draft-text");
          excerpt.dataset.label = title.textContent;
          const cue = node("span", "Scroll to read", "al-draft-cue");
          cue.setAttribute("aria-hidden", "true");
          title.append(cue);
          excerpt.append(node("p", review.original, "al-saved-draft"));
          first.append(title, excerpt);
          criteria.append(first, node("h3", "Check your reasoning"));
          // With enlarged fonts the heading can wrap past the CSS scroll clearance.
          const clearFirstDraft = event => {
            const control = event.target;
            if (first.contains(control)) return;
            requestAnimationFrame(() => {
              if (document.activeElement !== control) return;
              const target = control.closest("label") || control;
              const gap = target.getBoundingClientRect().top - first.getBoundingClientRect().bottom;
              if (gap < 4) window.scrollBy({ top: gap - 4, behavior: "instant" });
            });
          };
          criteria.addEventListener("focusin", clearFirstDraft);
          criteria.addEventListener("change", clearFirstDraft);
        } else criteria.append(node("h3", "Check and improve"), node("p", flow.interpretation
          ? "Check your response against each criterion. Revise any part of your answer before finishing the review."
          : "Compare each point with your draft. Add any missing scientific link before finishing your review."));
        const model = node("details");
        const summary = node("summary", "Compare with a model explanation");
        model.append(summary);
        for (const paragraph of q.modelAnswer || [q.points.join(" ")]) model.append(node("p", paragraph));
        if (flow.paper) summary.onclick = () => {
          if (!model.open && !review.modelRead) { review.modelRead = true; persist(); }
        };
        if (!flow.paper && review.original) {
          previousDraft = node("details");
          previousDraft.dataset.wordHelpIgnore = "";
          previousDraft.hidden = review.original === state.drafts[i];
          previousDraft.append(node("summary", "Read your first draft"), node("p", review.original));
          criteria.append(previousDraft);
        }
        if (!flow.paper) criteria.append(model);
        q.points.forEach((point, j) => {
          const field = node("fieldset");
          field.append(node("legend", point));
          const repair = q.repairs && node("p", q.repairs[j], "al-repair");
          if (repair) {
            repair.id = "al-repair-" + (family.id === "geneExpression" ? "gene-expression-" : "") + j;
            repair.hidden = review.choices[j] !== "revise";
          }
          for (const [value, text] of [["included", "Included"], ["revise", "Needs work"]]) {
            const label = node("label", null, "al-choice");
            const input = node("input");
            input.type = "radio";
            input.name = "criterion-" + j;
            input.value = value;
            input.checked = review.choices[j] === value;
            input.disabled = accepted;
            if (repair && value === "revise") input.setAttribute("aria-controls", repair.id);
            input.onchange = () => {
              review.choices[j] = value;
              if (repair) {
                repair.hidden = value !== "revise";
                if (!repair.hidden) {
                  review.repairsSeen ||= {};
                  review.repairsSeen[j] = (review.repairsSeen[j] || 0) + 1;
                }
              }
              persist();
            };
            label.append(input, node("span", text));
            field.append(label);
          }
          if (repair) field.append(repair);
          criteria.append(field);
        });
        if (q.reviewNote) criteria.append(node("p", q.reviewNote));
        if (flow.paper) criteria.append(model);
        if (flow.paper && !accepted) {
          const revision = node("details", null, "al-revision");
          revision.open = revised;
          revision.append(node("summary", "Revise your response"), form.querySelector(".al-response-label"));
          criteria.append(revision);
        }
        if (flow.paper && accepted) {
          const checklist = node("details", null, "al-completed-review");
          checklist.append(node("summary", "Review your checklist"), criteria);
          form.append(form.querySelector(".al-response-label"), checklist);
        } else form.append(criteria);
      }

      const submit = node("button", accepted || revealed ? "" : review.open ? "Finish review" :
        writing ? (topic7Learn ? "Review answer" : "Compare with the checklist") : result?.kind === "incorrect" ? "Try again" : "Check", "btn primary");
      submit.type = "submit";
      if (accepted || revealed) {
        const last = at === state.queue.length - 1;
        const nextQuestion = family.tasks[state.queue[at + 1]];
        const nextLabel = flow.interpretation ? "Try the independent question" : flow.paper && !last && !nextQuestion.guided ? "Try a different question" : "Next task";
        const next = button(last ? (flow.interpretation ? "Finish sequence" : "Review progress") : nextLabel, () => {
          if (at === state.queue.length - 1) state.completed = true;
          else state.index = state.queue[at + 1];
          persist();
          if (last && flow.interpretation) {
            flow.finish();
            return;
          }
          flow.moved?.();
          render(true, last);
        });
        next.classList.add("primary");
        controls.append(next);
      } else {
        controls.append(submit);
        const hints = hintsFor(q);
        function labelHint(text) {
          hint.replaceChildren(icon("bulb"), node("span", text));
        }
        const hint = button("", () => {
          const previous = state.hints[i] || 0;
          if (previous >= hints.length) return;
          const count = previous + 1;
          state.hints[i] = count;
          if (topic7Learn && !state.hintOpenedAt[i]) state.hintOpenedAt[i] = Date.now();
          state.results[i] = { ...state.results[i], clue: true };
          announce("Clue · " + hints[count - 1], "hint");
          focus(status);
          labelHint(count < hints.length ? "Another hint" : "Clues shown");
          hint.setAttribute("aria-disabled", String(count >= hints.length));
          persist();
          if (topic7Learn) render();
        });
        labelHint(topic7Learn ? (state.hints[i] ? "Hint shown" : "Hint") : (state.hints[i] ? "Another hint" : "Hint"));
        hint.classList.add("al-secondary");
        if (topic7Learn) {
          if (!review.open && !state.hints[i]) controls.append(hint);
        } else if ((!flow.interpretation || q.hints) && (!writing || (q.hints && !review.open)) && (state.hints[i] || 0) < hints.length) help.append(hint);
        if (!writing) {
          const reveal = button("Show answer", () => {
            state.results[i] = { kind: "revealed" };
            state.outcomes[i] = "needs-practice";
            persist();
            render();
            focus(block.querySelector('[role="status"]'));
          });
          reveal.classList.add("al-secondary");
          if (topic7Learn && state.hintOpenedAt[i]) {
            const remaining = Math.max(0, 10000 - (Date.now() - state.hintOpenedAt[i]));
            reveal.hidden = remaining > 0;
            controls.append(reveal);
            if (remaining) setTimeout(() => { if (block.isConnected && state.index === i) reveal.hidden = false; }, remaining);
          } else if (!topic7Learn && (!flow.interpretation || state.attempts[i])) help.append(reveal);
        } else if (topic7Learn && state.hintOpenedAt[i] && !review.open) {
          const reveal = button("Show answer", () => {
            announce("Model points: " + q.points.join(" "), "explained");
            focus(status);
          });
          reveal.classList.add("al-secondary");
          const remaining = Math.max(0, 10000 - (Date.now() - state.hintOpenedAt[i]));
          reveal.hidden = remaining > 0;
          controls.append(reveal);
          if (remaining) setTimeout(() => { if (block.isConnected && state.index === i) reveal.hidden = false; }, remaining);
        }
      }
      form.append(controls);
      block.append(form);
      if (flow.paper) {
        const hasIndependent = family.tasks.some((task, index) => !task.guided && !state.reviews[index]?.finished);
        if (q.guided && hasIndependent && (!accepted || family.tasks[state.queue[at + 1]]?.guided)) {
          const skip = button(flow.skipLabel(), flow.independent);
          skip.classList.add("al-secondary");
          block.append(skip);
        } else if (!q.guided && !review.open && !accepted) {
          const model = button("Work through an example", flow.support);
          model.classList.add("al-secondary");
          block.append(model);
        }
      }
      const catchup = flow.context ? flow.context(q) : (family.catchup ? ["Revisit catch-up teaching", "#catchup-" + family.catchup] : null);
      /* In a step-by-step lesson the learner is already in the teaching, and "Back to the steps" is the one way back to
         it: no Reteach link to the same lesson, no link to the Revise questions (the Revise tab is above), and the
         worked example sits beside the question rather than inside a "Help" wrapper. */
      // A step lesson already holds its own teaching, so a Reteach link back to this same page is circular.
    const stepLesson = Boolean(family.checks) && Boolean(catchup) && location.hash.startsWith(catchup[1].split("?")[0]);
      if (catchup && !stepLesson) {
        if (topic7Learn) block.append(quietLink("Reteach", catchup[1]));
        else help.append(quietLink(...catchup));
      }
      if (flow.review) (stepLesson ? block : help).append(flow.review);
      if (flow.extra && !stepLesson && (!flow.interpretation || q.guided)) help.append(flow.extra);
      if (help.children.length > 1) block.append(help);
      window.ALevelVocabulary?.setAssessment(block, {
        completed: accepted || revealed || Boolean(review.open),
        ...q.wordHelp,
        reveal() {
          if (!block.isConnected || state.index !== i || hasCompletedTask(i) || state.reviews[i]?.open) return false;
          if (!q.guided && !writing && !state.attempts[i] && !state.vocabularyHints?.[i]) {
            state.vocabularyHints ||= {};
            state.vocabularyHints[i] = true;
            persist();
          }
          return true;
        },
      });
      if (moveFocus) focus(question.tagName === "DETAILS" ? question.querySelector("summary") : stimulusHeading || prompt);

      form.onsubmit = event => {
        event.preventDefault();
        if (hasCompletedTask(i)) return;
        if (writing) {
          if (form.elements.draft.value.trim().length < 12) {
            const revision = form.querySelector(".al-revision");
            if (revision) revision.open = true;
            announce(flow.interpretation ? "Write a response before opening the checklist." :
              revision ? "Write your revised explanation before finishing." : "Write an explanation before comparing it.", "improve");
            if (flow.paper || flow.interpretation) form.elements.draft.focus();
            return;
          }
          state.drafts[i] = form.elements.draft.value;
          if (!review.open) {
            review.open = true;
            review.original ??= state.drafts[i];
            if (flow.paper) state.attempts[i] = (state.attempts[i] || 0) + 1;
            state.reviews[i] = review;
            persist();
            render();
            focus(block.querySelector(".al-criteria h3"));
          } else if (q.points.some((_, j) => !review.choices[j])) {
            announce("Choose Included or Needs work for each criterion.", "improve");
            if (flow.paper) form.querySelector("fieldset:not(:has(:checked)) input").focus();
            else focus(status);
          } else {
            if (flow.paper && state.drafts[i] !== (review.lastSubmission || review.original)) {
              state.attempts[i] = (state.attempts[i] || 0) + 1;
              review.lastSubmission = state.drafts[i];
            }
            review.finished = true;
            state.outcomes[i] = "self-reviewed";
            persist();
            render();
            focus(block.querySelector('[role="status"]'));
          }
          return;
        }

        let correct, matched, feedback;
        if (q.kind === "number") {
          const reading = NarajosAssessment.parse(form.elements.number.value, q.unit, q.prompt);
          if (!Number.isFinite(reading.value)) {
            announce(reading.message, "improve");
            return;
          }
          state.responses[i] = form.elements.number.value;
          const value = reading.value;
          ({ correct, feedback } = markNumber(value, q));
        } else if (q.kind === "group") {
          const values = [...form.querySelectorAll("select")].map(select => select.value);
          if (values.some(value => value === "")) {
            announce("Choose a category for every statement.", "improve");
            return;
          }
          state.responses[i] = values;
          matched = values.map((value, j) => +value === q.items[j][1]);
          correct = matched.every(Boolean);
        } else {
          const values = [...form.querySelectorAll('input[name="answer"]:checked')].map(input => +input.value);
          if (!values.length) {
            announce("Choose an answer first.", "improve");
            return;
          }
          state.responses[i] = values;
          correct = q.kind === "multi"
            ? values.length === q.answer.length && q.answer.every(value => values.includes(value))
            : values[0] === q.answer;
          if (!correct && q.kind === "choice") feedback = q.feedback?.[values[0]];
          if (!correct && q.kind === "multi" && flow.interpretation) {
            const extra = values.find(value => !q.answer.includes(value));
            feedback = q.feedback?.[extra] || "Check whether your selections answer all parts of the question.";
          }
        }
        const attempts = (state.attempts[i] || 0) + 1;
        state.attempts[i] = attempts;
        state.results[i] = { kind: correct ? "accepted" : "incorrect", ...(matched ? { matched } : {}), ...(feedback ? { feedback } : {}) };
        state.outcomes[i] = !correct ? "needs-practice" : q.guided ? "guided" :
          attempts > 1 ? "corrected" : (state.hints[i] || state.vocabularyHints?.[i]) ? "hint-supported" :
            state.modelAssists[i] ? "model-supported" : "independent";
        persist();
        render(false, correct);
        focus(block.querySelector('[role="status"]'));
      };
    }
    render();
    return block;
  }
  function drawingCredit(item) {
    const s = item.specimen, credit = node("small", null, "al-drawing-credit");
    const source = node("a", s.author), licence = node("a", s.licence);
    source.href = item.credit;
    licence.href = s.licenceUrl;
    credit.append(source, " · ", licence, " · photograph cropped for comparison. Drawing adapted under the same terms.");
    return credit;
  }

  function workedCredit(worked) {
    const credit = node("small", null, "al-drawing-credit");
    const source = node("a", worked.author), licence = node("a", worked.licence);
    source.href = worked.credit;
    licence.href = worked.licenceUrl;
    credit.append(source, " · ", licence, " · ", worked.alterations);
    return credit;
  }

  function drawingWorked(bar) {
    const worked = window.ALevelDrawingWorked;
    const panel = node("details", null, "al-drawing-worked al-drawing-example");
    panel.append(node("summary", "Worked example · From a micrograph to a drawing"));
    const figures = node("div", null, "al-figures");
    const reference = node("figure"), photo = node("div");
    photo.innerHTML = worked.observationSvg();
    reference.append(node("figcaption", worked.name), photo);
    figures.append(reference);
    const reveal = button("Show the worked drawing", () => {
      const figure = node("figure", null, "al-worked-model");
      const title = node("figcaption", "Worked drawing"), model = node("div");
      model.innerHTML = worked.modelSvg();
      figure.append(title, model);
      figures.append(figure);
      const steps = node("ol");
      worked.steps.forEach(step => steps.append(node("li", step)));
      reveal.replaceWith(steps, node("p", "On paper, write the explanatory title beside your drawing. Include a calibrated scale bar, actual size or a magnification calculated for the drawing itself."));
      currentStage(bar, "model");
      focus(title);
    });
    panel.append(node("p", worked.observe), figures, node("p", worked.decide), reveal, workedCredit(worked));
    panel.ontoggle = () => {
      if (panel.open) currentStage(bar, figures.children.length === 1 ? "idea" : "model");
    };
    return panel;
  }

  function paperDrawing(bar) {
    const item = drawing.paper, s = item.specimen, panel = node("details", null, "al-paper");
    panel.append(node("summary", "Draw a specimen on paper"));
    const prompt = node("section", null, "al-paper-prompt");
    const picture = node("div");
    picture.innerHTML = drawing.svg(item,true);
    prompt.append(node("h3", s.name), node("p", s.task + " Use a sharp pencil. Add a short annotation explaining how you identified the nucleus."), picture,
      node("p", "Use the reference bar to set the length on your page. If you enlarge the cell, enlarge the bar in the same proportion."), drawingCredit(item));
    const print = button("Print observation and instructions", () => window.print());
    print.classList.add("al-secondary");
    panel.append(prompt, print);
    const review = node("section", null, "al-paper-review");
    const points = [
      "I followed the changes in direction around this cell.",
      "My label lines reach the cell wall and nucleus.",
      "My bar has the same length relative to the cell as the reference bar.",
      "My title names the specimen and the cell I drew.",
      "I used clear, single pencil lines and left out shading and unresolved detail.",
      "I ruled both label lines and kept the outlines clear.",
      "I labelled my scale bar in µm.",
      "I checked the relative sizes of the cell and nucleus. My annotation explains how I identified the nucleus."
    ];
    function getPaper(saved = read()) {
      const paper = saved.drawingPaper || {};
      // Keep the student's note, but require a fresh check of this photograph.
      return paper.image === s.image ? paper : {improvement:paper.improvement};
    }
    function update(patch) {
      const saved = read();
      saved.drawingPaper = {...getPaper(saved), ...patch, image:s.image};
      save(saved);
    }
    const reveal = button("I’ve drawn it · compare with the model", () => {
      update({compared:true});
      showReview(true);
    });
    function showReview(moveFocus) {
      reveal.hidden = true;
      const state = getPaper(), heading = node("h4", "Self-review your paper drawing");
      const picture = node("div");
      picture.innerHTML = drawing.svg(item);
      const checks = node("fieldset");
      checks.append(node("legend", "Check your drawing against the model"));
      points.forEach((point,index) => {
        const input = node("input"), label = node("label");
        input.type = "checkbox";
        input.checked = Boolean(state.checks?.[index]);
        input.onchange = () => update({checks:{...getPaper().checks,[index]:input.checked}});
        label.append(input, " ", point);
        checks.append(label);
      });
      const note = node("label", "One change I would make"), response = node("textarea");
      response.rows = 2;
      response.value = state.improvement || "";
      response.oninput = () => update({improvement:response.value});
      note.append(response);
      review.replaceChildren(heading, picture, checks, note, node("p","Your checklist and improvement are saved on this device as self-review."));
      if (moveFocus) focus(heading);
    }
    panel.append(reveal, review);
    panel.ontoggle = () => { if (panel.open) currentStage(bar, "review"); };
    if (getPaper().compared) showReview(false);
    return panel;
  }

  function drawingComparison(item, session, persist) {
    const root = node("div", null, "al-drawing-comparison");
    const switcher = node("div", null, "al-drawing-switch");
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Drawing comparison");
    const figures = node("div", null, "al-figures");
    const labels = [["reference", "Reference observation"], ["candidate", "Candidate drawing"]];
    function update() {
      root.dataset.active = session.view || "reference";
      for (const choice of switcher.children)
        choice.setAttribute("aria-pressed", String(choice.dataset.view === root.dataset.active));
    }
    for (const [id, label] of labels) {
      const isReference = id === "reference";
      const choose = button(label, () => {
        session.view = id;
        persist();
        update();
      });
      choose.dataset.view = id;
      switcher.append(choose);
      const figure = node("figure");
      figure.dataset.view = id;
      const image = node("div");
      image.innerHTML = drawing.svg(item, isReference, Boolean(session.outcome));
      figure.append(node("figcaption", label), image);
      if (item.specimen.id === "buttercup") {
        const detail = node("div", null, "al-vascular-detail");
        detail.innerHTML = drawing.vascularDetail(item, isReference);
        figure.append(node("p", "Vascular region · enlarged"), detail);
      }
      figures.append(figure);
    }
    const descriptions = node("details", null, "al-drawing-evidence");
    descriptions.append(node("summary", "Read the visual evidence"),
      node("h4","Observation"), node("p",drawing.evidence(item,true)),
      node("h4","Candidate"), node("p",drawing.evidence(item,false)));
    const full = node("details");
    full.append(node("summary","Inspect the full photograph"));
    const photo = node("img");
    photo.loading = "lazy";
    photo.src = "/assets/micrographs/" + item.specimen.image;
    photo.alt = "Full field before cropping. " + drawing.scaleText(item.specimen);
    full.append(photo, drawingCredit(item));
    root.append(switcher, figures, descriptions, full);
    update();
    return root;
  }

  function drawingTypes() {
    const comparison = node("details", null, "al-drawing-example");
    comparison.append(node("summary", "Cell drawing or tissue plan?"));
    const figures = node("div", null, "al-figures");
    const worked = window.ALevelDrawingWorked;
    const section = drawing.bank.find(item => item.specimen.id === "leaf");
    const examples = [
      ["Cell drawing · " + worked.name, worked.observationSvg(), "Trace the cell boundaries and the internal structures you can resolve. Preserve their positions and proportions.", workedCredit(worked)],
      ["Tissue plan · " + section.specimen.name, drawing.svg(section, true), "Follow the boundaries between the tissue regions. Compare their relative thickness and position. A plan shows the distribution of tissues and leaves out individual cells.", drawingCredit(section)]
    ];
    for (const [title, svg, instruction, credit] of examples) {
      const figure = node("figure"), observation = node("div");
      observation.innerHTML = svg;
      figure.append(node("figcaption", title), observation, node("p", instruction), credit);
      figures.append(figure);
    }
    comparison.append(figures, node("p", "In a dissection, a body plan records the arrangement of the organs or other anatomical structures visible in the specimen."));
    return comparison;
  }

  function scalePractice() {
    const panel = node("details", null, "al-scale-practice");
    const title = "Calculate a scale bar for a resized drawing";
    panel.append(node("summary", title),
      node("p", "The buttercup micrograph’s 0.31 mm bar spans 123 image units. A pupil draws a 246-unit length from the same field as 36 mm on paper."));
    const form = node("form"), label = node("label", "How long on paper should a 100 µm scale bar be? Give the length in mm to 1 decimal place.");
    const input = node("input"), check = node("button", "Check length"), hint = node("details");
    input.type = "text";
    input.inputMode = "decimal";
    input.autocomplete = "off";
    label.append(input);
    check.type = "submit";
    hint.append(node("summary", "Hint about the two scales"),
      node("p", "First find the real length of the 246-unit segment in µm. Then find the same fraction of the 36 mm drawing."));
    const feedback = node("p", null, "al-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-atomic", "true");
    const state = {...read().drawingCalibration};
    function persist() {
      const data = read();
      data.drawingCalibration = {...state};
      save(data);
    }
    function refreshVocabulary() {
      window.ALevelVocabulary?.setAssessment(panel, {
        completed: !panel.open || Boolean(state.outcome),
        incidental: ["micrograph"],
        targets: ["magnification", "scale-bar"],
        reveal() {
          if (!panel.open || !panel.isConnected || state.outcome) return false;
          state.helped = true;
          persist();
          return true;
        },
      });
    }
    function render(animate = false) {
      input.value = state.draft || "";
      input.readOnly = Boolean(state.outcome);
      check.hidden = Boolean(state.outcome);
      refreshVocabulary();
      if (state.outcome) {
        feedback.dataset.kind = "correct";
        feedback.innerHTML = KeystoneFeedback.markup(state.outcome === "corrected" ? "corrected" : "correct", { animate });
      } else feedback.textContent = state.feedback || "";
    }
    input.oninput = () => {
      state.draft = input.value;
      if (state.feedback) {
        state.feedback = "Answer changed. Check your new length.";
        feedback.textContent = state.feedback;
      }
      persist();
    };
    hint.ontoggle = () => {
      if (hint.open && !state.outcome) { state.helped = true; persist(); }
    };
    panel.ontoggle = refreshVocabulary;
    form.onsubmit = event => {
      event.preventDefault();
      if (state.outcome) return;
      const answer = input.value.trim(), quantity = window.NarajosAssessment.parse(answer, "mm");
      if (!Number.isFinite(quantity.value)) {
        state.draft = input.value;
        state.feedback = quantity.message;
        if (answer) state.helped = true;
        persist(); render(); input.focus(); return;
      }
      const correct = window.NarajosAssessment.matches(quantity.value, 36*100/620, 0, "to 1 decimal place", "mm");
      state.attempts = (state.attempts || 0) + 1;
      state.firstAttempt ||= {answer, correct, helped:Boolean(state.helped || hint.open)};
      state.draft = input.value;
      if (correct) {
        state.outcome = state.attempts > 1 ? "corrected" : state.helped || hint.open ? "hint-supported" : "independent";
        state.feedback = "Correct!";
      } else {
        state.feedback = Math.abs(quantity.value - 18) < 1e-6 ? "18 mm is the drawn length for 310 µm. Use the fraction that represents 100 µm." :
          Math.abs(quantity.value - 0.1) < 1e-6 ? "0.1 mm is the real length of 100 µm. Use the enlargement to find the length on paper." :
          "Recheck the scale. The 246-unit segment spans two reference bars. Use its real length and the 36 mm drawn length, then round.";
        state.helped = true;
      }
      persist(); render(correct); focus(feedback);
    };
    form.append(label, check, feedback);
    panel.append(hint, form, node("p", "Drawing magnification is the length on the page divided by the actual length, in the same units. When you resize a drawing, resize its bar in the same proportion. The bar still represents the same actual length."));
    render();
    return panel;
  }

  function drawings(host) {
    const stored = read();
    if (stored.drawingVersion !== drawing.version) {
      const outcomes = Object.entries(stored.drawingOutcomes || {});
      const oldObservation = id => typeof id === "string" && id.includes(".");
      const observations = outcomes.filter(([id]) => oldObservation(id));
      const hasObservationSet = stored.drawingVersion === 2 ||
        stored.drawingSession?.ids?.some(oldObservation) || stored.drawingReview?.entries?.some(entry => oldObservation(entry.id));
      const prior = {session:stored.drawingSession, review:stored.drawingReview, round:stored.drawingRound};
      if (stored.drawingVersion === 3 && (hasObservationSet || observations.length)) {
        // The images and criteria changed. Keep the previous attempts as
        // history rather than applying their scores to the revised bank.
        stored.batch27DrawingSet = {...(hasObservationSet ? prior : {}), outcomes:Object.fromEntries(observations)};
        stored.drawingOutcomes = Object.fromEntries(outcomes.filter(([id]) => !oldObservation(id)));
      } else if (hasObservationSet || observations.length) {
        stored.earlierObservationSet = {...(hasObservationSet ? prior : {}), outcomes:Object.fromEntries(observations)};
        stored.drawingOutcomes = Object.fromEntries(outcomes.filter(([id]) => !oldObservation(id)));
      }
      if (!hasObservationSet && (prior.session || prior.review)) stored.previousDrawingSet = prior;
      delete stored.drawingSession;
      delete stored.drawingReview;
      stored.drawingRound = 0;
      stored.drawingVersion = drawing.version;
      save(stored);
    }
    if (stored.earlierObservationSet) {
      const prior = stored.earlierObservationSet, history = node("details");
      history.append(node("summary", "Earlier observation judgements"),
        node("p", "These attempts used the earlier drawings and criteria. Your current set starts with the revised questions."));
      if (prior.session) history.append(node("p", "Your earlier set reached drawing " + (prior.session.index + 1) + " of 6."));
      if (prior.review) history.append(node("p", "Your completed earlier set contains " + prior.review.entries.length + " judgements."));
      const records = node("ul");
      for (const [id, result] of Object.entries(prior.outcomes || {}))
        records.append(node("li", id + " · " + (outcomeNames[result] || result)));
      history.append(records);
      host.append(history);
    }
    if (stored.batch27DrawingSet) {
      const prior = stored.batch27DrawingSet, history = node("details");
      history.append(node("summary", "Previous drawing judgements"),
        node("p", "These attempts used the previous photographs and drawings. They are kept separately from the revised practice."));
      const records = node("ul");
      for (const [id, result] of Object.entries(prior.outcomes || {}))
        records.append(node("li", id + " · " + (outcomeNames[result] || result)));
      history.append(records);
      host.append(history);
    }
    if (stored.previousDrawingSet || Object.keys(stored.drawingOutcomes || {}).some(id => /-\d$/.test(id))) {
      const history = node("details");
      history.append(node("summary", "Earlier schematic drawing practice"));
      const previous = stored.previousDrawingSet || {};
      history.append(node("p", previous.session ? "Your earlier set was saved at drawing " + (previous.session.index + 1) + " of 6." : "Your earlier practice is saved."));
      const records = node("ul");
      for (const [id, result] of Object.entries(stored.drawingOutcomes || {})) {
        if (/-\d$/.test(id)) records.append(node("li", id + " · " + (outcomeNames[result] || result)));
      }
      history.append(records);
      host.append(history);
    }
    if (!drawing.bank.length) {
      host.append(node("p", "The schematic examples have been retired for scientific review."));
      return;
    }
    const block = node("section", null, "al-teaching al-drawing");
    const bar = stageBar([["idea", "Observe and decide"], ["model", "Worked drawing"],
      ["guided", "Evaluate examples"], ["review", "Draw and review"]]);
    currentStage(bar, "idea");
    host.append(bar, block);
    const introduction = drawingWorked(bar);
    introduction.open = !stored.drawingSession && !stored.drawingReview;
    block.append(introduction, drawingTypes());
    const conventions = node("section", null, "al-drawing-conventions");
    conventions.append(node("h3", "Before you judge a drawing"));
    const reminders = node("ul");
    [
      "Use single continuous lines and leave out shading or hatching. Show the observed relative sizes.",
      "Put labels beside the drawing. Follow each line to the structure it names. The nucleus label line may enter the cell, but it must end on the nucleus.",
      "Draw only structures the observation supports. In a tissue map, show tissue boundaries rather than individual cells.",
      "Give the drawing an explanatory title and an indication of size. A calibrated scale bar must change length in proportion when the drawing is resized."
    ].forEach(text => reminders.append(node("li", text)));
    conventions.append(reminders, node("p", "Start with a guided onion-cell comparison, then practise cell drawings before the tissue maps."));
    block.append(conventions);
    const start = button(
      read().drawingSession ? "Resume drawing set" : "Start a six-drawing set",
      () => round(true),
    );
    start.classList.add("primary");
    block.append(start);
    const exercise = node("section", null, "al-drawing-judgement");
    block.append(exercise, scalePractice(), paperDrawing(bar));
    function drawReview(review, moveFocus) {
      currentStage(bar, "review");
      window.ALevelVocabulary?.setAssessment(exercise, { completed: true });
      const heading = node("h3", "Review your drawings");
      const completion = node("p");
      completion.innerHTML = KeystoneFeedback.markup("complete", { label: "Drawing set complete", animate: moveFocus });
      exercise.replaceChildren(heading, completion, outcomeOverview(review.entries.map(entry => entry.outcome)),
        node("p","These results record your judgements of supplied drawings. Use the paper task to practise producing your own."));
      const detail = node("details");
      detail.append(node("summary", "Review the completed drawings"));
      const entries = node("ol");
      for (const entry of review.entries) {
        const item = drawing.bank.find(candidate => candidate.id === entry.id);
        if (item) entries.append(node("li", item.specimen.name + " · " + (item.scope === "complete" ? "complete drawing judgement" : "focused judgement") + " · " + outcomeNames[entry.outcome] + ". " + item.why));
      }
      detail.append(entries);
      exercise.append(detail);
      if (moveFocus) focus(heading);
    }
    const savedDrawing = read();
    if (savedDrawing.drawingSession) round();
    else if (savedDrawing.drawingReview) drawReview(savedDrawing.drawingReview, false);
    function round(moveFocus = false) {
      const data = read();
      let session = data.drawingSession;
      if (
        !session ||
        !Number.isInteger(session.round) ||
        !Number.isInteger(session.index) ||
        session.index < 0 ||
        session.index > 5 || !Array.isArray(session.ids) || session.ids.length !== 6 ||
        !session.ids.every(id => drawing.bank.some(item => item.id === id))
      ) {
        const round = Number.isInteger(data.drawingRound)
          ? data.drawingRound
          : 0;
        session = { round, index: 0, attempts: 0, helped: false, ids: drawing.setFor(round).map(item => item.id) };
        data.drawingRound = round + 1;
      }
      const round = session.round;
      session.entries ||= [];
      let at = session.index;
      function persistDrawing() {
        const stored = read();
        stored.drawingVersion = drawing.version;
        stored.drawingRound = data.drawingRound;
        stored.drawingSession = session;
        save(stored);
      }
      persistDrawing();
      start.hidden = true;
      introduction.open = false;
      const pool = session.ids.map(id => drawing.bank.find(item => item.id === id));
      function show(animate = false) {
        exercise.replaceChildren();
        const item = pool[at];
        window.ALevelVocabulary?.setAssessment(exercise, { completed: Boolean(session.outcome) });
        const complete = item.scope === "complete";
        currentStage(bar, "guided");
        exercise.append(
          node(
            "h3",
            (at === 0 ? "Guided judgement" : "Independent judgement") +
              " · " +
              (at + 1) +
              " of 6",
          ),
          node("p", item.specimen.name),
          node("strong", complete ? "Complete drawing" : "Focused practice · " + item.focus),
        );
        const criteria = node("ul", null, "al-drawing-criteria");
        criteria.append(node("li", item.criterion));
        if (complete) {
          criteria.append(node("li", "Check which structures are shown and compare their relative sizes. Look for single continuous lines, no shading or hatching, and labels that clearly identify the structures."),
            node("li", "Read the title on the drawing. Check that it explains what is shown and that the scale bar agrees with the calibrated observation."));
        } else {
          criteria.append(node("li", "Judge only the named features. The source lacks verified size information, so this exercise cannot establish whether the drawing is complete."));
        }
        exercise.append(criteria, drawingComparison(item, session, persistDrawing));
        const verdict = node("fieldset");
        verdict.append(node("legend", complete ? "Is this a complete drawing for the stated task?" : "How well do the specified features match the observation and task?"));
        const choices = complete ? ["Accept", "Reject"] : ["Features match", "Features need correction"];
        choices.forEach((text, j) => {
          const label = node("label"),
            input = node("input");
          input.type = "radio";
          input.name = "drawing-verdict";
          input.value = j;
          input.checked = session.verdict === j;
          input.disabled = Boolean(session.outcome);
          label.append(input, document.createTextNode(text));
          verdict.append(label);
        });
        const categories = node("fieldset");
        categories.hidden = session.verdict !== 1;
        verdict.onchange = () => {
          if (session.outcome) return;
          session.verdict = Number(verdict.querySelector("input:checked").value);
          categories.hidden = session.verdict !== 1;
          if (categories.hidden) {
            categories.querySelectorAll("input").forEach(input => { input.checked = false; });
            session.categories = [];
          }
          persistDrawing();
        };
        categories.append(node("legend", "Which features need correcting?"),
          node("p","Choose “Structures shown” when a structure is added or left out. Choose “Relative size” when a structure is drawn too large or too small compared with the rest."));
        drawing.categories.forEach((name, j) => {
          if (item.allowedCategories && !item.allowedCategories.includes(j)) return;
          const label = node("label"),
            input = node("input");
          input.type = "checkbox";
          input.value = j;
          input.checked = (session.categories || []).includes(j);
          input.disabled = Boolean(session.outcome);
          label.append(input, document.createTextNode(name));
          categories.append(label);
        });
        categories.onchange = () => {
          session.categories = [...categories.querySelectorAll("input:checked")].map(input => +input.value);
          persistDrawing();
        };
        const feedback = node("p", null, "al-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-atomic", "true");
        if (session.outcome) {
          const reason = item.defects.map(index => drawing.categories[index]).join(", ");
          const message = node("span");
          message.innerHTML = KeystoneFeedback.markup(session.outcome === "corrected" ? "corrected" : "correct", { key: at, animate });
          if (reason) message.append(" " + reason + ". " + item.why);
          feedback.dataset.kind = "correct";
          feedback.append(message);
        } else if (session.attempts) {
          const previous = session.lastAttempt || session.firstAttempt;
          const extra = (previous?.categories || []).find(category => !item.defects.includes(category));
          const lead = extra === undefined ? "Compare again. " : "Recheck your choice of " + drawing.categories[extra].toLowerCase() + ". ";
          feedback.textContent = lead + (session.attempts > 1 ? item.why : drawing.cues[item.id]?.[1] || item.specimen.clue);
        }
        const next = button(at < pool.length - 1 ? "Next drawing" : "Review progress", () => {
          if (!session.outcome) return;
          session.entries[at] = { id:item.id, scope:item.scope, outcome:session.outcome, firstAttempt:session.firstAttempt, attempts:session.attempts };
          const entries = session.entries;
          at++;
          session = { round, index: at, attempts: 0, helped: false, entries, ids: session.ids };
          if (at < pool.length) {
            persistDrawing();
            show();
            focus(exercise.querySelector("h3"));
          } else {
            const finished = read();
            delete finished.drawingSession;
            finished.drawingReview = { entries: entries.filter(Boolean) };
            save(finished);
            start.hidden = false;
            start.textContent = "Start a six-drawing set";
            drawReview(finished.drawingReview, true);
          }
        });
        next.classList.add("primary");
        const check = button(session.attempts ? "Try judgement again" : "Check judgement", () => {
          if (session.outcome) return;
          if (session.verdict === undefined) {
            feedback.textContent = "Choose “" + choices[0] + "” or “" + choices[1] + "” first.";
            return;
          }
          const cats = session.categories || [];
          if (session.verdict === 1 && !cats.length) {
            feedback.textContent = "Select the feature that needs correcting.";
            focus(categories.querySelector("input"));
            return;
          }
          const ok = session.verdict === Number(item.defects.length > 0) &&
            cats.length === item.defects.length && item.defects.every(value => cats.includes(value));
          session.lastAttempt = {verdict:session.verdict, categories:cats.slice(), correct:ok, withClue:session.helped};
          session.firstAttempt ||= session.lastAttempt;
          session.attempts++;
          session.view = "candidate";
          if (ok) session.outcome = session.attempts > 1 ? "corrected" : at === 0 ? "guided" : session.helped ? "hint-supported" : "independent";
          persistDrawing();
          if (ok) {
            const stored = read();
            stored.drawingOutcomes ||= {};
            stored.drawingOutcomes[item.id] = session.outcome;
            save(stored);
          }
          show(ok);
          focus(exercise.querySelector('[role="status"]'));
        });
        check.classList.add("primary");
        exercise.append(verdict, categories, feedback, session.outcome ? next : check);
        if (!session.outcome) {
          const hint = node("details");
          hint.append(
            node("summary", "Help with this judgement"),
            node(
              "p",
              drawing.cues[item.id]?.[1] || item.specimen.clue,
            ),
          );
          hint.ontoggle = () => {
            if (hint.open) {
              session.helped = true;
              persistDrawing();
            }
          };
          exercise.append(hint);
        }
      }
      show();
      if (moveFocus) focus(exercise.querySelector("h3"));
    }
  }
  const catalogue = [
    ["1. Interpret questions and command words", ["interpret"]],
    ["2. Construct precise linked biological explanations", ["precision", "points", "mechanisms", "pressures", "regulation", "wording-p1", "wording-p2"]],
    ["3. Interpret unfamiliar passages, diagrams and data", ["causal", "drawings", "countercurrent", "calvin"]],
    ["4. Select and execute mathematical methods", ["osmosis", "dihybrid", "hardy"]],
    ["5. Explain practical decisions and evaluate methods", ["practical", "plan-investigation"]],
    ["6. Evaluate evidence, uncertainty and conclusions", ["evidence", "wording-p3"]],
    ["7. Make synoptic connections", ["extended"]],
    ["8. Plan and write essays", ["essaywriting"]],
  ];
  const skillDetails = {
    interpret: ["Understand the question", "Identify the target, select evidence and build a relevant answer.", "idea", "interpret question command words task target use data relevant answering suggest explain"],
    "plan-investigation": ["Plan an investigation", "Build and revise a practical investigation, from supported planning to a fresh attempt.", "guided", "plan investigation experiment comparison control variables measurement allocation repetition method practical"],
    precision: ["Explain precisely", "Compare scientific statements and improve your own explanation.", "pen", "precise terminology scientific language osmosis chromatids homologous transcription translation"],
    "wording-p1": ["Exam wording: Paper 1", "Choose biological terms that express the intended mechanism.", "pen", "Paper 1 exam wording precise terminology"],
    "wording-p2": ["Exam wording: Paper 2", "Distinguish the molecules and processes in linked explanations.", "pen", "Paper 2 exam wording precise terminology"],
    "wording-p3": ["Exam wording: data and methods", "State what measurements and evidence support.", "pen", "Paper 3 exam wording data methods evidence"],
    practical: ["Reason through practicals", "Explain how the method affects the result and the claim.", "guided", "practical reasoning method controls confounding accuracy repeatability colorimeter stain chromatography"],
    evidence: ["Interpret data", "Choose the method and decide what the evidence supports.", "calculator", "interpret data statistical significance p values graph rate percentage calibration uncertainty extrapolation"],
    extended: ["Develop extended answers", "Connect relevant mechanisms and develop the answer to a title.", "pen", "extended response synoptic essay title relevance application breadth"],
    essaywriting: ["Essay skills", "Plan and write a Paper 3 synoptic essay.", "pen", "Paper 3 essay planning writing synoptic"],
    drawings: ["Biological drawings", "Compare real specimens with drawings, then try drawing on paper.", "diagram", "biological drawing scientific drawing tissue plan observation accept reject scale bar"],
    points: ["Independent marking points", "Recognise distinct criteria in an answer.", "review", "marking points mark schemes marking scheme group criteria"],
    mechanisms: ["Biological mechanisms", "Connect a biological change to its effect.", "pen", "scientific explanations diffusion distance mechanism active transport synapse"],
    pressures: ["Cardiac valve movements", "Compare pressures across the heart valves.", "pathway", "cardiac pressure cardiac pressures heart valves ventricular atrial aortic", "a3-heart"],
    regulation: ["Gene regulation", "Explain how gene access and regulators affect transcription.", "pathway", "transcription factors gene expression epigenetics methylation histone", "a8-epigen"],
    causal: ["Causal reasoning", "Trace a chain of effects in unfamiliar contexts.", "pathway", "disinhibition enzyme inhibition unfamiliar context causal reasoning inhibitor"],
    osmosis: ["Water potential and calibration", "Use gradients and read the zero-change intercept.", "calculator", "water potential calibration osmosis", "a2-osmosis"],
    countercurrent: ["Countercurrent exchange", "Compare the fluids at the same position.", "pathway", "countercurrent exchange fish gills oxygen diffusion", "a3-fish"],
    calvin: ["Calvin cycle", "Follow carbon fixation, reduction and regeneration.", "pathway", "calvin cycle light independent photosynthesis", "a5-calvin"],
    dihybrid: ["Dihybrid crosses", "Derive gametes and build a Punnett square.", "calculator", "dihybrid cross dihybrid inheritance punnett square", "a7-dihybrid"],
    hardy: ["Hardy–Weinberg calculations", "Distinguish allele and genotype frequencies.", "calculator", "hardy weinberg hardy-weinberg population genetics", "a7-hardy"],
  };
  function activityStatus(id, saved) {
    if (id === "plan-investigation") return window.ALevelPlanInvestigation?.status?.() || ["Start", ""];
    if (id === "drawings") {
      if (saved.drawingVersion !== drawing.version) return ["Start", ""];
      if (saved.drawingSession) return ["Resume", "Drawing " + (saved.drawingSession.index + 1) + " of 6"];
      return saved.drawingReview ? ["Review", "Six-drawing set"] : ["Start", ""];
    }
    const state = saved[id];
    if (!state) return ["Start", ""];
    if (id === "interpret") {
      const lessons = window.ALevelQuestionInterpretation.lessons;
      const units = state.sequences?.units;
      if (!units) return ["Start", ""];
      const complete = lessons.filter(lesson => units[lesson.id]?.practice?.completed).length;
      return [complete === lessons.length ? "Review" : "Resume", complete + " of " + lessons.length + " sequences complete"];
    }
    if (state.completed) return ["Review", "Completed set"];
    if (state.phase === "model") return ["Resume", "Worked example"];
    if (state.phase === "practice" || ["responses", "outcomes", "drafts", "hints", "reviews"].some(field => Object.keys(state[field] || {}).length)) {
      const at = Math.max(0, state.queue?.indexOf(state.index) ?? state.index ?? 0);
      return ["Resume", "Question " + (at + 1) + " of " + (state.queue?.length || families[id]?.tasks?.length || 1)];
    }
    return ["Start", ""];
  }

  // These maintained wording lessons keep their original routes and progress keys.
  const wordingLessons = {
    "wording-p1": { paper: "p1", href: "#lesson-a4-wordp1" },
    "wording-p2": { paper: "p2", href: "#lesson-a8-wordp2" },
    "wording-p3": { paper: "p3", href: "#lesson-p3e-wordp3" },
  };

  const paperActivities = {
    passages: ["p2"],
    investigations: ["p3"],
    essaywriting: ["p3"],
    extended: ["p3"],
  };

  function skillRoute(id, paper) {
    return "exam" + (paper ? "-" + paper : "") + (id ? "-" + id : "");
  }

  function skillScope(route) {
    const match = /^(p[123])(?:-([a-z0-9-]+))?$/.exec(route);
    return match ? { paper: match[1], id: match[2] || "" } : { paper: null, id: route };
  }

  function availableOnPaper(id, paper) {
    if (!paper) return true;
    if (wordingLessons[id]) return wordingLessons[id].paper === paper;
    const papers = Object.hasOwn(paperActivities, id) ? paperActivities[id]
      : Object.hasOwn(families, id) ? families[id].papers : null;
    return !papers || papers.includes(paper);
  }

  function index(host, paper) {
    host.append(node("h1", paper ? "Paper " + paper[1] + " Exam Skills" : "Exam Skills"));
    const shortcuts = node("nav", null, "al-journey-links");
    shortcuts.setAttribute("aria-label", "Exam Skills resources");
    const maths = quietLink(null, paper ? "#pskills-" + paper : "#practice");
    maths.append(icon("calculator"), "\u00a0Maths skills");
    shortcuts.append(maths);
    if (availableOnPaper("essaywriting", paper)) shortcuts.append(quietLink("Essay skills", "#" + skillRoute("essaywriting", paper)));
    host.append(shortcuts);

    const saved = read();
    for (const [title, group] of catalogue) {
      const ids = group.filter(id => availableOnPaper(id, paper));
      if (!ids.length) continue;
      const section = node("section", null, "al-catalogue-group");
      const rows = node("ul", null, "al-catalogue");
      section.append(node("h2", title));
      for (const id of ids) {
        const [name, description] = skillDetails[id];
        const [action, progress] = activityStatus(id, saved);
        const row = node("li");
        const entry = node("a", null, "al-catalogue-row");
        entry.href = wordingLessons[id]?.href || "#" + skillRoute(id, paper);
        const copy = node("span", null, "al-catalogue-copy");
        copy.append(node("strong", name), node("span", description));
        if (progress) copy.append(node("small", progress));
        entry.append(copy);
        if (action !== "Start") entry.append(node("span", action, "al-row-action"));
        row.append(entry);
        rows.append(row);
      }
      section.append(rows);
      host.append(section);
    }
    if (availableOnPaper("investigations", paper)) {
      const other = node("p", null, "al-journey-links");
      other.append(quietLink("Evaluate unfamiliar data", "/alevel/evidence/"));
      host.append(other);
    }
  }

  function searchActivities() {
    const saved = read();
    return Object.entries(skillDetails).map(([id, [title, description, , keywords, equivalent]]) => {
      return { group: "exam", title, keywords, context: "Exam Skills · " + description,
        equivalent, actions: [["Practise", wordingLessons[id]?.href || "#exam-" + id]] };
    });
  }
  const contextualLabels = {
    "a2-fract": "Reteach",
    "a2-mitosis": "Review mitosis",
    "a4-translation": "Review translation",
    "a5-chromat": "Review chromatography",
    "a6-glucal": "Review glucose calibration",
    "a2-diffusion": "Review diffusion distance",
    "a2-active": "Review active transport",
    "a2-osmosis": "Review water potential",
    "a3-fish": "Review countercurrent exchange",
    "a3-heart": "Review valve pressures",
    "a5-calvin": "Review the Calvin cycle",
    "a6-glucose": "Review control of blood glucose",
    "a6-adh": "Review ADH and water balance",
    "a6-synapse": "Review synaptic transmission",
    "a6-homeo": "Review feedback in homeostasis",
    "a7-dihybrid": "Review dihybrid crosses",
    "a7-hardy": "Review Hardy–Weinberg",
    "a7-pedigree": "Review inheritance probabilities",
    "a7-varsel": "Review natural selection",
    "a7-fieldwork": "Review quadrat sampling",
    "a7-mrrc": "Review mark–release–recapture",
    "a4-biodiv": "Review the index of diversity",
    "a5-productivity": "Review production and efficiency",
    "a6-glucal": "Review dilutions and calibration",
    "a6-muscle": "Review sarcomere structure and calculations",
    "a6-taxes": "Review taxes, kineses and choice-chamber data",
    "a7-codom": "Review codominance",
    "a7-linkage": "Review linkage",
    "a7-speciation": "Review speciation",
    "a7-succession": "Review succession",
    "a7-genterms": "Review monohybrid crosses",
    "a7-epistasis": "Review epistasis",
    "a7-chisq": "Review chi-squared",
    "a7-ecosys": "Review populations and niches",
    "a7-niche": "Review niche overlap and coexistence",
    "a7-capacity": "Review carrying capacity and population size",
    "a7-interact": "Review competition and predation",
    "a7-conserve": "Review conservation",
    "a8-epigen": "Review epigenetic control",
    "a8-transfac": "Review transcription factors",
    "a1-enzfactors": "Review enzyme inhibition",
    "p3s-methods": "Review practical methods",
  };

  function contextualLink(family, returnTo) {
    return question => {
      const destination = question.catchup === undefined ? family.catchup : question.catchup;
      if (!destination || !contextualLabels[destination]) return null;
      return [contextualLabels[destination], "#catchup-" + destination + "?return=" + returnTo];
    };
  }

  function breadcrumb(label, href) {
    const line = node("p", null, "crumb");
    line.append(quietLink("← " + label, href));
    return line;
  }
  const catchupMap = {
    "a2-fract": "a2fractionation",
    "a2-osmosis": "osmosis",
    "a2-euk": "a2euk",
    "a2-prok": "a2prok",
    "a2-mitindex": "a2mitindex",
    "a2-membrane": "a2membrane",
    "a2-diffusion": "a2diffusion",
    "a2-phago": "a2phago",
    "a2-active": "a2active",
    "a2-active": "a2active",
    "a2-micro": "a2micro",
    "a2-hiv": "a2hiv",
    "a2-cellmed": "a2cellmed",
    "a2-humoral": "a2humoral",
    "a3-fish": "countercurrent",
    "a5-calvin": "calvin",
    "a7-dihybrid": "dihybrid",
    "a7-hardy": "hardy",
    "a7-genepool": "a7genepool",
    "a7-hweq": "a7hweq",
    "a7-pedigree": "a7familytrees",
    "a7-sexlink": "a7pedigree",
    "a7-varsel": "a7selection",
    "a7-fieldwork": "a7fieldwork",
    "a7-mrrc": "a7recapture",
    "a4-biodiv": "a4biodiv",
    "a5-productivity": "a5prodeff",
    "a6-glucal": "a6dilution",
    "a6-muscle": "a6sarcomere",
    "a6-taxes": "a6taxes",
    "a7-codom": "a7codom",
    "a7-linkage": "a7linkage",
    "a7-speciation": "a7speciation",
    "a7-succession": "a7succession",
    "a7-genterms": "a7mono",
    "a7-epistasis": "a7epistasis",
    "a7-chisq": "a7chisq",
    "a7-ecosys": "a7ecosystem",
    "a7-niche": "a7niche",
    "a7-capacity": "a7capacity",
    "a7-interact": "a7interact",
    "a7-conserve": "a7conserve",
    "a8-epigen": "regulation",
    "a8-transfac": "regulation",
    "a3-heart": "pressures",
  };
  const questionSkills = {
    "a2-mitosis": "interpret",
    "a2-mitindex": "practical",
    "a2-membrane": "practical",
    "a2-osmosis": "evidence",
    "a3-digestion": "interpret",
    "a3-heart": "precision",
    "a4-translation": "precision",
    "a5-chromat": "practical",
    "a5-respiro": "practical",
    "a6-adh": "interpret",
    "a6-glucal": "evidence",
    "a8-transfac": "interpret",
    "p3e-usedata": "evidence",
    "p3s-methods": "practical",
    "p3w-planning": "extended",
  };

  function addQuestionSupport() {
    const main = document.getElementById("main");
    if (!main) return;
    function offer() {
      const family = families[questionSkills[location.hash.slice("#lesson-".length)]];
      const feedback = main.querySelector("#qf #fb");
      if (!location.hash.startsWith("#lesson-") || !family || !feedback || feedback.hidden ||
          !feedback.matches(".bad, .idk") || feedback.querySelector(".al-question-skill")) return;

      const open = button(family.title, () => {
        const dialog = node("dialog", null, "al-question-dialog al-exam");
        const heading = node("h2", family.title);
        const close = () => dialog.close();
        heading.id = "al-question-skill-title";
        dialog.setAttribute("aria-labelledby", heading.id);
        dialog.append(heading, button("Close skill lesson", close));
        journey(dialog, family, { context: () => null, back: close });
        // Keep activity-wide shortcuts from changing the question behind the modal.
        dialog.addEventListener("keydown", event => event.stopPropagation());
        dialog.addEventListener("close", () => {
          dialog.remove();
          open.focus();
        }, { once: true });
        main.append(dialog);
        dialog.showModal();
        focus(heading);
      });
      open.classList.add("al-question-skill");
      feedback.append(open);
    }
    // Topic questions replace the main content and then expose their existing feedback panel.
    new MutationObserver(records => {
      if (records.some(record => record.target === main || record.target.id === "fb")) offer();
    }).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    offer();
  }
  // This file loads after the page itself (stage 3 in index.html), so the event may already have passed.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addQuestionSupport, { once: true });
  else addQuestionSupport();

  function modelEssays(essays) {
    const section = node("section", null, "al-model-essays");
    section.append(node("h2", "Model essays"), node("p", "Each one is written to just reach 24 out of 25. No examiner has marked them. Without its last paragraph, an essay like this could score 23 at most, which is still an excellent result."));
    essays.forEach(essay => {
      const box = node("details");
      box.append(node("summary", essay.title));
      essay.parts.forEach(([label, text]) => box.append(node("h3", label), node("p", text)));
      const words = essay.parts.reduce((total, [, text]) => total + text.split(/\s+/).length, 0);
      box.append(node("p", "About " + Math.round(words / 50) * 50 + " words. The headings are to help you read it. Do not write them in the exam. No introduction or conclusion is needed."));
      section.append(box);
    });
    const why = node("p", "What makes it work: four different areas, a clear reason why each one matters, no significant errors, and one paragraph beyond the specification. ");
    const guide = node("a", "AQA’s essay guidance");
    guide.href = "https://www.aqa.org.uk/files/829c8012-6276-4ee2-a8f9-24fc2c18c720/7436cd47f318b57e8b9bf230da205ecc61916116.pdf";
    why.append(guide);
    section.append(why);
    return section;
  }

  window.ALevelExamSkills = {
    // Standalone course copies use the same journey without AQA-specific return links.
    mountCourseLesson(host, family, { revise = false, homeHref = location.pathname } = {}) {
      host.classList.add("al-exam");
      journey(host, family, {
        ...(revise ? { entryTasks: family.tasks.map((_, i) => i) } : {}),
        context: () => null,
        topic7Learn: true,
        topic7Actions: { primaryLabel: "Back to this lesson", primaryHref: homeHref },
      });
    },
    families,
    model,
    practise,
    regulationEvidence(host, concept) {
      if (concept === "transfac") {
        host.classList.add("al-exam", "al-paper-practice");
        const family = families.regulation;
        const entryTasks = family.tasks.flatMap((task, index) => task.catchup === "a8-transfac" ? [index] : []);
        journey(host, family, {
          entryTasks,
          paper: { stimulus: "Context", splitPrompt: true, back: ["Transcription factors and oestrogen", "#catchup-a8-transfac"], related: [] },
        });
        return;
      }
      const family = window.ALevelPaperPractice.geneExpression;
      host.classList.add("al-exam", "al-paper-practice", "al-gene-expression");
      journey(host, family, {
        entryTask: concept === "rnai" ? 1 : 2,
        paper: { stimulus: "Investigation", back: ["Gene regulation Exam Skills", "#exam-regulation"], related: [] },
      });
    },
    hasCatchup(topic, concept) {
      return Boolean(catchupMap[topic + "-" + concept]);
    },
    isStepLesson(topic, concept) {
      return Boolean(families[catchupMap[topic + "-" + concept]]?.checks);
    },
    catchup(host, topic, concept, options) {
      const source = topic + "-" + concept;
      const family = families[catchupMap[source]];
      if (family) journey(host, family, { ...options, topic7Learn: topic === "a7" || source === "a2-fract" || Boolean(family.checks), context: contextualLink(family, "catchup-" + source) });
    },
    searchActivities,
    validFamily(route) {
      const { id, paper } = skillScope(route);
      return Object.hasOwn(families, id) && availableOnPaper(id, paper);
    },
    route(host, route) {
      const { id, paper } = skillScope(route);
      const parent = window.ALevelCourseNavigation.parent();
      const catalogueHref = "#" + skillRoute("", paper);
      const catalogueLabel = paper ? "Paper " + paper[1] + " Exam Skills" : "Exam Skills";
      host.classList.add("al-exam");
      if (Object.hasOwn(paperRoutes, id) && availableOnPaper(id, paper)) {
        const config = paperRoutes[id];
        const family = window.ALevelPaperPractice[id];
        const activity = paper ? {
          ...config,
          back: [catalogueLabel, catalogueHref],
          related: config.related.map(([label, href]) => [label, href.startsWith("#exam-")
            ? "#" + skillRoute(href.slice(6), paper) : href]),
        } : config;
        host.classList.add("al-paper-practice");
        host.append(breadcrumb(...(paper ? activity.back : parent || activity.back)), node("h1", family.title));
        journey(host, family, { paper: activity });
        if (family.essays) host.append(modelEssays(family.essays));
        return;
      }
      if (!availableOnPaper(id, paper) || (!Object.hasOwn(families, id) && id !== "drawings" && id !== "plan-investigation")) {
        const source = paper ? ["Paper " + paper[1], "#paper-" + paper] : parent || ["A-level Biology", "#"];
        host.append(breadcrumb(...source));
        index(host, paper);
        return;
      }
      host.append(breadcrumb(catalogueLabel, catalogueHref));
      if (id === "plan-investigation") {
        if (window.ALevelPlanInvestigation?.mount) window.ALevelPlanInvestigation.mount(host);
        else host.append(node("h1", "Plan an investigation"), node("p", "This activity could not be loaded. Please reload the page and try again."));
        return;
      }
      if (id === "drawings") {
        host.append(node("h1", "Biological drawings"));
        drawings(host);
        return;
      }
      const family = families[id];
      host.append(node("h1", family.title));
      const original = id === "regulation" ? node("div", null, "al-regulation-original") : host;
      if (original !== host) host.append(original);
      journey(original, family, { context: contextualLink(family, skillRoute(id, paper)), catalogueHref });
      if (id === "regulation") {
        const investigation = node("section", null, "al-paper-practice al-gene-expression");
        investigation.append(node("h2", "Gene expression investigations"));
        host.append(investigation);
        journey(investigation, window.ALevelPaperPractice.geneExpression, { paper: { stimulus: "Investigation", back: [catalogueLabel, catalogueHref], related: [] } });
      }
      const followOn = { interpret: "passages", practical: "investigations", evidence: "investigations", extended: "essaywriting" }[id];
      if (followOn && availableOnPaper(followOn, paper)) {
        host.append(quietLink(window.ALevelPaperPractice[followOn].title, "#" + skillRoute(followOn, paper)));
      }
      if (id === "interpret" || id === "practical") {
        host.append(quietLink("Plan an investigation", "#" + skillRoute("plan-investigation", paper)));
      }
    },
    links(topic) {
      const ids = Object.values(families)
        .filter((f) => Object.hasOwn(skillDetails, f.id) && f.topics.includes(topic))
        .map((f) => f.id);
      return ids
        .map(
          (id) =>
            '<a class="btn" href="#exam-' +
            id +
            '">' +
            families[id].title +
            "</a>",
        )
        .join("");
    },
  };
})();
