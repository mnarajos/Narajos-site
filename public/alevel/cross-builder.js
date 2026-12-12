(function () {
  "use strict";
  // Shared helpers for genetic crosses: colour-coded alleles and a tap-to-fill
  // Punnett square. In every cross the first gene uses teal for the dominant
  // allele and orange for the recessive allele. A second gene uses blue and
  // raspberry. The same colours are used in figures and in the builder.
  //
  // Three kinds of square:
  //   (default)     one or two autosomal genes, such as genes ["Tt"] or ["Rr","Yy"].
  //   "sexlinked"   an X-linked gene: allele "Hh" gives gametes "H", "h" and "Y"
  //                 and boxes X^H X^H, X^H X^h, X^h X^h, X^H Y and X^h Y.
  //   "sexdet"      sex determination: gametes "X" and "Y", boxes XX and XY.
  const esc = text => String(text).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const SUP = { A: "ᴬ", B: "ᴮ", D: "ᴰ", E: "ᴱ", G: "ᴳ", H: "ᴴ", R: "ᴿ", T: "ᵀ", a: "ᵃ", b: "ᵇ", d: "ᵈ", e: "ᵉ", g: "ᵍ", h: "ʰ", r: "ʳ", t: "ᵗ" };

  // colour("Tt", ["Tt"]) wraps each allele letter in a coloured span.
  function colour(text, genes) {
    return [...String(text)].map(ch => {
      for (let g = 0; g < genes.length; g++) {
        if (genes[g].includes(ch)) return `<span class="gen-${ch === ch.toUpperCase() ? "d" : "r"}${g + 1}">${esc(ch)}</span>`;
      }
      return esc(ch);
    }).join("");
  }

  const capitalFirst = (a, b) => [a, b].sort((x, y) => (x === x.toUpperCase() ? 0 : 1) - (y === y.toUpperCase() ? 0 : 1) || x.localeCompare(y)).join("");

  // Everything that depends on the kind of square: how a gamete and a box are
  // shown, which genotype a pair of gametes makes, and which genotypes a box can take.
  function view(config) {
    if (config.mode === "sexlinked") {
      const [dominant, recessive] = config.allele;
      const one = ch => ch === "Y" ? "Y" : `<span class="gen-${ch === dominant ? "d" : "r"}1">X<sup>${esc(ch)}</sup></span>`;
      const plainOne = ch => ch === "Y" ? "Y" : "X" + (SUP[ch] || ch);
      return {
        genes: [config.allele],
        gamete: t => one(t),
        box: code => [...code].map(one).join(""),
        plain: code => [...code].map(plainOne).join(""),
        genotype: (s, t) => (s === "Y" || t === "Y") ? (s === "Y" ? t : s) + "Y" : capitalFirst(s, t),
        options: () => [dominant + dominant, dominant + recessive, recessive + recessive, dominant + "Y", recessive + "Y"],
        legend: `Dominant allele ${one(dominant)} (not affected), recessive allele ${one(recessive)}`
      };
    }
    if (config.mode === "sexdet") {
      return {
        genes: ["XY"],
        gamete: t => esc(t),
        box: code => esc(code),
        plain: code => code,
        genotype: (s, t) => [s, t].sort().join(""),
        options: () => ["XX", "XY"],
        legend: "Mothers make eggs with X. Fathers make sperm with X or Y."
      };
    }
    const genes = config.genes;
    return {
      genes,
      gamete: t => colour(t, genes),
      box: (code, g) => colour(code, genes),
      plain: code => code,
      genotype: (s, t, g) => capitalFirst(s[g], t[g]),
      options: g => [genes[g][0] + genes[g][0], genes[g][0] + genes[g][1], genes[g][1] + genes[g][1]],
      legend: genes.map((pair, g) => `Gene ${g + 1}: dominant ${colour(pair[0], genes)}, recessive ${colour(pair[1], genes)}`).join(" · ")
    };
  }

  // The genotype for one gene in one box: one allele from each gamete, capital first.
  function genotype(rowGamete, columnGamete, gene) {
    return capitalFirst(rowGamete[gene], columnGamete[gene]);
  }

  const options = pair => [pair[0] + pair[0], pair[0] + pair[1], pair[1] + pair[1]];
  const key = (i, j, g) => i + "-" + j + "-" + g;

  // A full table of genotypes for the figures: rows are the side gametes.
  function table(config) {
    const v = view(config);
    const { top, side, caption } = config;
    const head = top.map(t => `<th scope="col">${v.gamete(t)}</th>`).join("");
    const rows = side.map(s => `<tr><th scope="row">${v.gamete(s)}</th>${top.map(t => {
      const boxes = v.genes.map((_, g) => v.genotype(s, t, g));
      const label = config.labels ? config.labels(boxes) : "";
      return `<td>${boxes.map(b => v.box(b)).join("")}${label ? `<small>${label}</small>` : ""}</td>`;
    }).join("")}</tr>`).join("");
    return `<table class="gen-table"><caption>${caption || ""}</caption><thead><tr><td></td>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  // Mark a set of answers against the gametes. Returns the wrong box keys.
  function mark(config, answers) {
    const v = view(config);
    const wrong = [];
    let empty = 0;
    config.side.forEach((s, i) => config.top.forEach((t, j) => v.genes.forEach((_, g) => {
      if ((config.given || []).some(([a, b]) => a === i && b === j)) return;
      const value = answers[key(i, j, g)];
      if (!value) empty++;
      else if (value !== v.genotype(s, t, g)) wrong.push(key(i, j, g));
    })));
    return { empty, wrong, correct: !empty && !wrong.length };
  }

  // Fill every box with the correct genotype (used by Show answer).
  function fill(config, saved) {
    const v = view(config);
    const answers = saved.cross ||= {};
    config.side.forEach((s, i) => config.top.forEach((t, j) => v.genes.forEach((_, g) => { answers[key(i, j, g)] = v.genotype(s, t, g); })));
    saved.crossWrong = [];
  }

  // The interactive square. `saved` holds answers (saved.cross) and flagged boxes.
  function square(config, saved, onChange, locked) {
    const v = view(config);
    const { top, side } = config;
    const genes = v.genes;
    const answers = saved.cross ||= {};
    const flagged = new Set(saved.crossWrong || []);
    const root = document.createElement("div");
    root.className = "gen-builder";
    const legend = document.createElement("p");
    legend.className = "gen-legend";
    legend.innerHTML = v.legend;
    const grid = document.createElement("table");
    grid.className = "gen-table gen-build" + (genes.length > 1 ? " gen-two" : "") + (config.mode ? " gen-sex" : "");
    grid.innerHTML = `<caption class="sr-only">Punnett square. Gametes from one parent are along the top and from the other parent down the side. Press a box to choose its genotype.</caption>`;
    const thead = grid.createTHead().insertRow();
    thead.insertCell();
    top.forEach(t => { const th = document.createElement("th"); th.scope = "col"; th.innerHTML = v.gamete(t); thead.append(th); });
    const body = grid.createTBody();
    side.forEach((s, i) => {
      const tr = body.insertRow();
      const th = document.createElement("th");
      th.scope = "row";
      th.innerHTML = v.gamete(s);
      tr.append(th);
      top.forEach((t, j) => {
        const td = tr.insertCell();
        const given = (config.given || []).some(([a, b]) => a === i && b === j);
        genes.forEach((pair, g) => {
          if (given) { const span = document.createElement("span"); span.className = "gen-given"; span.innerHTML = v.box(v.genotype(s, t, g), g); td.append(span); return; }
          const button = document.createElement("button");
          button.type = "button";
          button.className = "gen-pick";
          const id = key(i, j, g);
          const set = () => {
            const value = answers[id] || "";
            button.innerHTML = value ? v.box(value, g) : "?";
            button.dataset.set = value ? "yes" : "";
            button.classList.toggle("gen-wrong", flagged.has(id));
            const word = value ? v.plain(value) : "empty";
            button.setAttribute("aria-label", `Row ${v.plain(s)}, column ${v.plain(t)}${genes.length > 1 ? ", gene " + (g + 1) : ""}: ${word}${flagged.has(id) ? ", needs checking" : ""}. Press to change.`);
          };
          set();
          button.disabled = locked;
          button.addEventListener("click", () => {
            const list = [""].concat(v.options(g));
            answers[id] = list[(list.indexOf(answers[id] || "") + 1) % list.length];
            flagged.delete(id);
            saved.crossWrong = [...flagged];
            set();
            onChange?.();
          });
          td.append(button);
        });
      });
    });
    root.append(legend, grid);
    return root;
  }

  // name(config, gamete): a gamete in words, such as "Xᴴ" or "Y".
  const name = (config, token) => view(config).plain(token);

  window.ALevelCross = { colour, genotype, table, mark, fill, square, options, name };
})();
