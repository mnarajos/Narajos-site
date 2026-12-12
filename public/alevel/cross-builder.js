(function () {
  "use strict";
  // Shared helpers for genetic crosses: colour-coded alleles and a tap-to-fill
  // Punnett square. In every cross the first gene uses teal for the dominant
  // allele and orange for the recessive allele. A second gene uses blue and
  // raspberry. The same colours are used in figures and in the builder.
  const esc = text => String(text).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

  // colour("Tt", ["Tt"]) wraps each allele letter in a coloured span.
  function colour(text, genes) {
    return [...String(text)].map(ch => {
      for (let g = 0; g < genes.length; g++) {
        if (genes[g].includes(ch)) return `<span class="gen-${ch === ch.toUpperCase() ? "d" : "r"}${g + 1}">${esc(ch)}</span>`;
      }
      return esc(ch);
    }).join("");
  }

  // The genotype for one gene in one box: one allele from each gamete, capital first.
  function genotype(rowGamete, columnGamete, gene) {
    return [rowGamete[gene], columnGamete[gene]].sort((a, b) => (a === a.toUpperCase() ? 0 : 1) - (b === b.toUpperCase() ? 0 : 1) || a.localeCompare(b)).join("");
  }

  const options = pair => [pair[0] + pair[0], pair[0] + pair[1], pair[1] + pair[1]];
  const key = (i, j, g) => i + "-" + j + "-" + g;

  // A full table of genotypes for the figures: rows are the side gametes.
  function table(config) {
    const { genes, top, side, caption } = config;
    const head = top.map(t => `<th scope="col">${colour(t, genes)}</th>`).join("");
    const rows = side.map(s => `<tr><th scope="row">${colour(s, genes)}</th>${top.map(t => {
      const boxes = genes.map((_, g) => genotype(s, t, g));
      const label = config.labels ? config.labels(boxes) : "";
      return `<td style="border-color:#6d8680">${boxes.map(b => colour(b, genes)).join("")}${label ? `<small style="font-size:.875rem">${label}</small>` : ""}</td>`;
    }).join("")}</tr>`).join("");
    return `<table class="gen-table"><caption style="font-size:.875rem">${caption || ""}</caption><thead><tr><td></td>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  // Mark a set of answers against the gametes. Returns the wrong box keys.
  function mark(config, answers) {
    const wrong = [];
    let empty = 0;
    config.side.forEach((s, i) => config.top.forEach((t, j) => config.genes.forEach((_, g) => {
      if ((config.given || []).some(([a, b]) => a === i && b === j)) return;
      const value = answers[key(i, j, g)];
      if (!value) empty++;
      else if (value !== genotype(s, t, g)) wrong.push(key(i, j, g));
    })));
    return { empty, wrong, correct: !empty && !wrong.length };
  }

  // Fill every box with the correct genotype (used by Show answer).
  function fill(config, saved) {
    const answers = saved.cross ||= {};
    config.side.forEach((s, i) => config.top.forEach((t, j) => config.genes.forEach((_, g) => { answers[key(i, j, g)] = genotype(s, t, g); })));
    saved.crossWrong = [];
  }

  // The interactive square. `saved` holds answers (saved.cross) and flagged boxes.
  function square(config, saved, onChange, locked) {
    const { genes, top, side } = config;
    const answers = saved.cross ||= {};
    const flagged = new Set(saved.crossWrong || []);
    const root = document.createElement("div");
    root.className = "gen-builder";
    const legend = document.createElement("p");
    legend.className = "gen-legend";
    legend.innerHTML = genes.map((pair, g) => `Gene ${g + 1}: dominant ${colour(pair[0], genes)}, recessive ${colour(pair[1], genes)}`).join(" · ");
    const grid = document.createElement("table");
    grid.className = "gen-table gen-build" + (genes.length > 1 ? " gen-two" : "");
    grid.innerHTML = `<caption class="sr-only">Punnett square. Gametes from one parent are along the top and from the other parent down the side. Press a box to choose its genotype.</caption>`;
    const thead = grid.createTHead().insertRow();
    thead.insertCell();
    top.forEach(t => { const th = document.createElement("th"); th.scope = "col"; th.innerHTML = colour(t, genes); thead.append(th); });
    const body = grid.createTBody();
    side.forEach((s, i) => {
      const tr = body.insertRow();
      const th = document.createElement("th");
      th.scope = "row";
      th.innerHTML = colour(s, genes);
      tr.append(th);
      top.forEach((t, j) => {
        const td = tr.insertCell();
        const given = (config.given || []).some(([a, b]) => a === i && b === j);
        genes.forEach((pair, g) => {
          if (given) { const span = document.createElement("span"); span.className = "gen-given"; span.innerHTML = colour(genotype(s, t, g), genes); td.append(span); return; }
          const button = document.createElement("button");
          button.type = "button";
          button.className = "gen-pick";
          const id = key(i, j, g);
          const set = () => {
            const value = answers[id] || "";
            button.innerHTML = value ? colour(value, genes) : "?";
            button.dataset.set = value ? "yes" : "";
            button.classList.toggle("gen-wrong", flagged.has(id));
            button.setAttribute("aria-label", `Row ${s}, column ${t}${genes.length > 1 ? ", gene " + (g + 1) : ""}: ${value || "empty"}${flagged.has(id) ? ", needs checking" : ""}. Press to change.`);
          };
          set();
          button.disabled = locked;
          button.addEventListener("click", () => {
            const list = [""].concat(options(pair));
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

  window.ALevelCross = { colour, genotype, table, mark, fill, square, options };
})();
