/* Human Biology lessons that alternate input and questions on one page.
   A lesson opts in with a `flow` list (see teaching-flow-f170.js). Lessons
   without `flow` keep using the staged layout in teaching.js. */
(function () {
  "use strict";

  const storageKey = "narajos-human-sequence-v1";
  const T = () => window.KeystoneHumanTeaching;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
  }
  // If storage cannot be read, work stays in memory and nothing is written, so earlier saved work
  // is never replaced by a partial record.
  const memory = {};
  let unreadable = false;
  function load() {
    if (unreadable) return memory;
    let raw;
    try { raw = localStorage.getItem(storageKey); } catch (_) { unreadable = true; return memory; }
    try { return Object.assign({}, JSON.parse(raw) || {}, memory); } catch (_) { return Object.assign({}, memory); }
  }
  function store(key, value) {
    memory[key] = value;
    if (unreadable) return;
    try { const all = load(); all[key] = value; localStorage.setItem(storageKey, JSON.stringify(all)); } catch (_) { /* works without storage */ }
  }

  // `focus` (optional) lists "row:column" cells of the body to emphasise, as the staged layout did.
  function table(data, focus) {
    if (!data) return "";
    const marked = new Set(focus || []);
    return '<div class="hb-teach-table-scroll" role="region" tabindex="0" aria-label="' + esc(data.caption) + '"><table class="hb-teach-table' + (data.compactScreening ? ' hb-teach-table--screening' : '') + '"><caption>' + esc(data.caption) + '</caption><thead><tr>' +
      data.head.map(c => '<th scope="col">' + esc(c) + '</th>').join("") + '</tr></thead><tbody>' +
      data.rows.map((r, ri) => '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map((c, ci) => marked.has(ri + ":" + ci) ? '<td class="hb-cell-focus" data-hb-cell="' + ri + ":" + ci + '">' + esc(c) + '</td>' : '<td>' + esc(c) + '</td>').join("") + '</tr>').join("") +
      '</tbody></table></div>';
  }

  function inputHTML(lesson, item, headingId, context, shown) {
    const parts = [];
    // A lesson shows each drawing once, in the first section that uses it.
    const once = figure => { const key = figure.src || figure.diagram; if (!key) return true; if (shown.has(key)) return false; shown.add(key); return true; };
    (item.paragraphs || []).forEach(text => window.KeystoneSplitParagraph(text).forEach(part => parts.push('<p>' + esc(part) + '</p>')));
    (typeof item.figures === "function" ? item.figures() : item.figures || []).filter(once).forEach(figure => parts.push(T().renderDiagram(figure)));
    const itemPhotos = (typeof item.photos === "function" ? item.photos() : item.photos || []).filter(once).map(photo => T().renderPhoto(photo));
    // `photoGrid: true` sets a short run of single-cell photographs side by side.
    if (itemPhotos.length && item.photoNote) parts.push('<p>' + esc(item.photoNote) + '</p>');
    if (itemPhotos.length) parts.push(item.photoGrid ? '<div class="hb-photo-grid">' + itemPhotos.join("") + '</div>' : itemPhotos.join(""));
    (item.explain || []).forEach(index => {
      window.KeystoneSplitParagraph(lesson.explain[index]).forEach(part => parts.push('<p>' + esc(part) + '</p>'));
      (lesson.explainPhotos?.[index] || []).filter(once).forEach(photo => parts.push(T().renderPhoto(photo)));
      (lesson.explainDiagrams?.[index] || []).filter(once).forEach(diagram => parts.push(T().renderDiagram(diagram)));
    });
    // A link back to the earlier lesson this one builds on (`prior: true`).
    if (item.prior && lesson.prior) parts.push('<p class="hb-seq-prior"><a href="#catchup/' + esc(lesson.prior[0]) + '">' + esc(lesson.prior[1]) + '</a></p>');
    if (item.media) parts.push('<lesson-media resource="' + esc(item.media) + '"></lesson-media>');
    if (item.graph && lesson.graph && window.KeystoneHumanSkills?.graphHTML) parts.push(window.KeystoneHumanSkills.graphHTML(lesson.graph));
    if (item.table) parts.push(table(lesson.compare || lesson.table, item.focus));
    // The lesson's own data table (`dataTable: true`), when the comparison table is a different one. A step can also carry its own table.
    if (item.dataTable) parts.push(table(item.dataTable === true ? lesson.table : item.dataTable, item.focus));
    // Photos and figures that belong after a table, such as the examples of each image type.
    (typeof item.afterTable === "function" ? item.afterTable() : item.afterTable || []).filter(once).forEach(figure =>
      parts.push(figure.credit || figure.source ? T().renderPhoto(figure) : T().renderDiagram(figure)));
    // Practice questions deep-link to the section that explains them (`explanation: "comparison"`).
    // `review: [2, 3]` names the worked steps (?review=n links from practice) this section teaches.
    const anchor = (item.explanation ? ' data-hb-explanation="' + esc(item.explanation) + '"' : "") +
      (item.review ? ' data-hb-review="' + [].concat(item.review).join(" ") + '"' : "") +
      (item.explanation || item.review ? ' tabindex="-1"' : "");
    return '<section class="paper panel hb-seq-input"' + anchor + '><h2 id="' + headingId + '">' + esc(item.heading) + '</h2>' + parts.join("") + (item.visual && context ? (context.inline || "") + (context.modelVisual || "") : "") + '</section>';
  }

  function card(q, id, reteachId, hidden) {
    const choice = Array.isArray(q.options);
    const name = "hb-seq-" + id;
    const inputs = choice
      ? q.options.map((o, i) => '<label class="hb-teach-option"><input name="' + name + '" type="radio" value="' + i + '"> <span>' + esc(o[0]) + '</span></label>').join("")
      : '<textarea rows="4" maxlength="3000" aria-labelledby="' + name + '-prompt"></textarea>';
    const reteach = q.reteach || "Read the teaching above again, then try the question.";
    return '<form class="hb-seq-card" data-hb-seq-card="' + id + '" novalidate' + (hidden ? ' hidden' : '') + '>' +
      (q.label ? '<p class="hb-seq-label">' + esc(q.label) + '</p>' : '') +
      (q.photo ? T().renderPhoto(q.photo) : "") + (q.photos || []).map(photo => T().renderPhoto(photo)).join("") + (q.diagrams || []).map(d => T().renderDiagram(d)).join("") + (q.table ? table(q.table) : "") +
      // A short extract to read with the picture, such as part of a scan report: { heading, lines, note }; note is one paragraph or a list of them.
      (q.extract ? '<div class="hb-seq-extract"><p><strong>' + esc(q.extract.heading) + '</strong></p><ul>' + q.extract.lines.map(line => '<li>' + esc(line) + '</li>').join("") + '</ul></div>' + [].concat(q.extract.note || []).map(note => '<p>' + esc(note) + '</p>').join("") : "") +
      '<fieldset><legend id="' + name + '-prompt">' + esc(q.prompt) + '</legend>' + inputs + '</fieldset>' +
      '<div class="actions hb-controls"><button type="submit" class="button primary">Check</button>' +
      ((q.hints || []).length ? '<button type="button" class="button secondary" data-hb-seq="hint">Hint</button>' : '') +
      '<button type="button" class="button secondary" data-hb-seq="reteach" aria-expanded="false">Reteach</button>' +
      '<button type="button" class="button quiet" data-hb-seq="answer" hidden>Show answer</button></div>' +
      '<ol class="hb-hints" hidden></ol>' +
      '<div class="hb-seq-reteach" hidden><p>' + esc(reteach) + '</p>' +
      (reteachId ? '<a href="#' + reteachId + '" data-hb-seq-back>Go back to the teaching</a>' : '') + '</div>' +
      '<div class="hb-feedback" role="status" aria-atomic="true" tabindex="-1"></div>' +
      '<div class="actions hb-seq-next" hidden><button type="button" class="button primary" data-hb-seq="next">Next question</button></div></form>';
  }

  // Saved answers are keyed by these ids. An item keeps its saved id by naming it
  // (`id: "q5"`), so inserting teaching earlier in the lesson never shifts answers.
  function itemId(item, at) { return item.id || "q" + at; }

  const LONG_PAGE_PANELS = 14;

  function render(lesson, context) {
    let lastInput = "";
    const shown = new Set();
    const inputIds = {};
    lesson.flow.forEach((item, at) => { if (item.type === "input") inputIds[item.key || at] = "hb-seq-input-" + (item.key || at); });
    // Long pages (14 or more panels of reading and questions) get a contents list, a clear rule between topics and a quiet link back to the contents.
    const inputs = lesson.flow.filter(item => item.type === "input" && item.heading);
    const long = inputs.length >= 4 && lesson.flow.length >= LONG_PAGE_PANELS;
    let seenInput = false;
    const contents = long
      ? '<nav class="hb-contents" id="hb-contents" tabindex="-1" aria-label="Contents of this lesson"><h2>In this lesson</h2><ol>' +
        lesson.flow.map((item, at) => item.type === "input" && item.heading ? '<li><a href="#' + inputIds[item.key || at] + '" data-hb-contents-link>' + esc(item.heading) + '</a></li>' : "").join("") + '</ol></nav>'
      : "";
    const body = lesson.flow.map((item, at) => {
      const base = itemId(item, at);
      if (item.type === "input") {
        lastInput = inputIds[item.key || at];
        const divider = long && seenInput ? '<p class="hb-back-to-contents"><a href="#hb-contents" data-hb-back-to-contents>Back to contents</a></p><hr class="hb-seq-rule">' : "";
        seenInput = true;
        return divider + inputHTML(lesson, item, lastInput, context, shown);
      }
      const back = item.reteachInput ? inputIds[item.reteachInput] : lastInput;
      if (item.type === "ask") {
        return '<section class="paper panel hb-seq-ask"><p class="hb-zone-label hb-zone-question">Question</p>' + (item.heading ? '<h2>' + esc(item.heading) + '</h2>' : '') + card(item.q, base, back, false) + '</section>';
      }
      // A set shows one question at a time in the same frame.
      return '<section class="paper panel hb-seq-set" data-hb-seq-set><p class="hb-zone-label hb-zone-question">Questions</p>' + (item.heading ? '<h2>' + esc(item.heading) + '</h2>' : '') +
        (item.intro ? '<p>' + esc(item.intro) + '</p>' : '') +
        item.qs.map((q, i) => card(q, q.id || base + "-" + i, back, i > 0)).join("") + '</section>';
    }).join("");
    // Lessons that set takeHomeAtEnd show the Take home messages after the final practice, so they do not answer the opening check early.
    const takeHome = window.KeystoneTakeHome(lesson, esc);
    return '<div class="hb-teaching hb-sequence"><p class="lead hb-objective">' + esc(lesson.goal) + '</p>' + contents + (lesson.takeHomeAtEnd ? "" : takeHome) + body +
      (lesson.takeHomeAtEnd ? takeHome : "") + (context.method || "") + (context.related || "") + '</div>';
  }

  function mount(root, key, lesson, review) {
    const record = load()[key] || {};
    const questionById = {};
    lesson.flow.forEach((item, at) => {
      const base = itemId(item, at);
      if (item.type === "ask") questionById[base] = item.q;
      if (item.type === "set") item.qs.forEach((q, i) => { questionById[q.id || base + "-" + i] = q; });
    });
    const save = () => store(key, record);

    // The site uses hash routes, so contents links scroll in place instead of changing the address.
    root.querySelectorAll("[data-hb-contents-link], [data-hb-back-to-contents]").forEach(link => {
      link.addEventListener("click", event => {
        const target = root.querySelector("#" + link.getAttribute("href").slice(1));
        if (!target) return;
        event.preventDefault();
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });

    root.querySelectorAll("[data-hb-seq-card]").forEach(form => {
      const id = form.dataset.hbSeqCard, q = questionById[id], state = record[id] ||= {};
      const choice = Array.isArray(q.options);
      const feedback = form.querySelector(".hb-feedback");
      const hintList = form.querySelector(".hb-hints");
      const answerButton = form.querySelector('[data-hb-seq="answer"]');
      const next = form.querySelector(".hb-seq-next");
      const field = choice ? null : form.querySelector("textarea");

      const HELP_DELAY = 10000, hasHints = (q.hints || []).length > 0;
      let helpTimer = 0;
      function helpReady() {
        if (!hasHints) return Boolean(state.wrong || state.vocabularyHelp);
        if (!state.hint) return false;
        // A hint opened before this rule existed has no time recorded; treat it as ready.
        return typeof state.hintAt !== "number" || Date.now() - state.hintAt >= HELP_DELAY;
      }
      function modelAnswer() {
        return choice ? q.options[q.answer][0] + " " + (q.explanation || "") : q.explanation;
      }
      // Figures that would give the answer away appear with the feedback, not beside the question.
      function afterFigures() { return (q.afterDiagrams || []).map(d => T().renderDiagram(d)).join(""); }
      function paint() {
        hintList.innerHTML = (q.hints || []).slice(0, state.hint || 0).map(h => "<li>" + esc(h) + "</li>").join("");
        hintList.hidden = !state.hint;
        // Show answer follows Hint by ten seconds. A question with no hints offers it after a wrong answer.
        const ready = helpReady();
        answerButton.hidden = !ready;
        window.clearTimeout(helpTimer);
        if (!ready && hasHints && state.hint && !state.solved && !state.revealed) {
          helpTimer = window.setTimeout(() => {
            if (form.isConnected && !state.solved && !state.revealed) answerButton.hidden = false;
          }, Math.max(0, HELP_DELAY - (Date.now() - state.hintAt)) + 20);
        }
        let html = "";
        if (state.note) html = "<p>" + esc(state.note) + "</p>";
        if (state.solved) {
          if (choice) html = '<p class="hb-seq-praise">' + (window.KeystoneFeedback?.markup("correct", {key: id}) || "<strong>Correct.</strong>") + "</p><p>" + esc(q.explanation || "") + "</p>" + afterFigures();
          else html = '<h3 tabindex="-1">Compare with the model</h3><p>' + esc(q.explanation) + "</p>" +
            "<ul>" + (q.points || []).map(p => "<li>" + esc(p) + "</li>").join("") + "</ul>" + (q.afterDiagrams || []).map(d => T().renderDiagram(d)).join("");
        } else if (state.revealed) {
          html = "<p><strong>Answer.</strong> " + esc(modelAnswer()) + "</p>" + (choice ? afterFigures() : "");
        }
        feedback.innerHTML = html;
        feedback.classList.toggle("hb-feedback-visible", Boolean(html));
        const done = state.solved || state.revealed;
        form.querySelector(".hb-controls").hidden = Boolean(state.solved);
        next.hidden = !(done && form.nextElementSibling?.matches?.("[data-hb-seq-card]"));
        if (choice && Number.isInteger(state.selected)) {
          const input = form.querySelector('input[value="' + state.selected + '"]');
          if (input) input.checked = true;
        }
        if (field && state.draft !== undefined && field.value !== state.draft) field.value = state.draft;
        words();
      }
      // Word help: definitions that would give the answer away stay behind help until the question is
      // finished. Only a question that names such words (`wordHelp`) and is on screen sets this up;
      // otherwise every glossary term on the page stays available.
      function words() {
        if (!q.wordHelp || form.hidden) return;
        window.SiteVocabulary?.setAssessment(form, state.solved || state.revealed ? { completed: true } : {
          incidental: q.wordHelp.incidental,
          targets: q.wordHelp.targets,
          reveal() {
            if (!form.isConnected || state.solved || state.revealed) return false;
            state.vocabularyHelp = true;
            save(); paint();
            return true;
          }
        });
      }
      form.hbWords = words;
      form.addEventListener("input", event => {
        if (event.target === field) state.draft = field.value;
        else if (event.target.matches('input[type="radio"]')) { state.selected = Number(event.target.value); state.note = ""; }
        save(); paint();
      });
      form.addEventListener("submit", event => {
        event.preventDefault();
        state.note = "";
        if (choice) {
          if (!Number.isInteger(state.selected)) state.note = "Choose one answer.";
          else if (state.selected !== q.answer) { state.wrong = true; state.note = "Not quite. " + (q.options[state.selected][1] || "Look again at the teaching above and try again. Hint can help."); }
          else state.solved = true;
        } else if (!(field.value || "").trim()) state.note = "Write an answer first. You can use Hint or Reteach.";
        else { state.attempted = true; state.solved = true; }
        save(); paint();
        feedback.focus();
        if (state.solved) syncSet(form);
      });
      form.addEventListener("click", event => {
        const button = event.target.closest("[data-hb-seq]");
        if (!button) return;
        if (button.dataset.hbSeq === "reteach") {
          const panel = form.querySelector(".hb-seq-reteach");
          panel.hidden = !panel.hidden;
          button.setAttribute("aria-expanded", String(!panel.hidden));
          return;
        }
        if (button.dataset.hbSeq === "hint") {
          if (!state.hint) state.hintAt = Date.now();
          state.hint = Math.min((state.hint || 0) + 1, q.hints.length);
        }
        else if (button.dataset.hbSeq === "answer") { state.revealed = true; state.note = ""; }
        else if (button.dataset.hbSeq === "next") { advance(form); return; }
        save(); paint();
        if (button.dataset.hbSeq === "answer") syncSet(form);
      });
      paint();
    });

    function advance(form) {
      const following = form.nextElementSibling;
      if (!following?.matches("[data-hb-seq-card]")) return;
      form.hidden = true;
      following.hidden = false;
      following.hbWords?.();
      const legend = following.querySelector("legend");
      legend.tabIndex = -1;
      legend.focus();
    }
    function syncSet(form) { form.querySelector(".hb-seq-next").hidden = !form.nextElementSibling?.matches?.("[data-hb-seq-card]"); }

    // Reopen a set at the first question not yet finished.
    root.querySelectorAll("[data-hb-seq-set]").forEach(set => {
      const cards = [...set.querySelectorAll("[data-hb-seq-card]")];
      const open = cards.findIndex(c => { const s = record[c.dataset.hbSeqCard]; return !(s?.solved || s?.revealed); });
      const show = open === -1 ? cards.length - 1 : open;
      cards.forEach((c, i) => { c.hidden = i !== show; });
      cards[show].hbWords?.();
    });

    // A Reteach link from practice (`?review=3`) lands on the teaching for that worked step.
    const target = review && root.querySelector('.hb-seq-input[data-hb-review~="' + review + '"]');
    if (target) { target.scrollIntoView({ block: "start" }); target.focus({ preventScroll: true }); }
  }

  window.KeystoneHumanSequence = { render, mount };
})();
