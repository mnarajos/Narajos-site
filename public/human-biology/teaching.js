/* Progressive teaching in Catch-up. All questions and feedback are authored. */
(function () {
  "use strict";

  const storageKey = "narajos-human-catchup-v1";
  const main = document.getElementById("main");
  // Only unsaved opt-in records live here. Successfully saved records continue
  // to come from localStorage, so a course reset cannot revive a stale copy.
  const volatileRecords = Object.create(null);
  const unreadableRecords = new Set();

  function escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function load() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (_) {
      return {};
    }
  }

  function readStrict() {
    const all = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (!all || typeof all !== "object" || Array.isArray(all)) throw new Error("Invalid saved progress");
    return all;
  }

  function save(key, value, strictRead = false) {
    try {
      // Never replace the course record with an empty object when a read or
      // parse fails on the opt-in lesson. Existing lessons retain their logic.
      const all = strictRead ? readStrict() : load();
      all[key] = value;
      localStorage.setItem(storageKey, JSON.stringify(all));
      return true;
    } catch (_) {
      // The current page still works if local storage is unavailable.
      return false;
    }
  }

  function canStore() {
    const probe = storageKey + ".probe." + Math.random().toString(36).slice(2);
    try {
      readStrict();
      localStorage.setItem(probe, "1"); localStorage.removeItem(probe); return true;
    }
    catch (_) { return false; }
  }

  function savedStages() {
    const saved = load();
    const started = state => state && (
      Number.isInteger(state.selected) || state.draft?.trim() || state.original ||
      state.outcome || state.wrong || state.hint || state.vocabularyHelp
    );
    const complete = state => state && (state.accepted || state.outcome === "selfReview");
    return Object.fromEntries(Object.entries(saved).flatMap(([key, record]) => {
      if (!record || typeof record !== "object") return [];
      if (started(record.followup) && !complete(record.followup)) return [[key, "followup"]];
      if (complete(record.independent)) return [];
      if (started(record.independent) || complete(record.guided)) return [[key, "independent"]];
      return started(record.guided) ? [[key, "guided"]] : [];
    }));
  }

  const icon = name => window.KeystoneHumanChallenge?.icon(name) || "";
  const paragraphs = lines => (lines || []).flatMap(line => (window.KeystoneSplitParagraph ? window.KeystoneSplitParagraph(line) : [line])).map(line => '<p>' + escape(line) + '</p>').join("");
  const list = lines => '<ul>' + lines.map(line => '<li>' + escape(line) + '</li>').join("") + '</ul>';

  function table(data, markCells) {
    if (!data) return "";
    return '<div class="hb-teach-table-scroll" role="region" tabindex="0" aria-label="' + escape(data.caption) + '"><table class="hb-teach-table' + (data.compactScreening ? ' hb-teach-table--screening' : '') + '"><caption>' + escape(data.caption) + '</caption><thead><tr>' +
      data.head.map(cell => '<th scope="col">' + escape(cell) + '</th>').join("") + '</tr></thead><tbody>' +
      data.rows.map((row, r) => '<tr><th scope="row">' + escape(row[0]) + '</th>' +
        row.slice(1).map((cell, c) => '<td' + (markCells ? ' data-hb-cell="' + r + ':' + c + '"' : '') +
          '>' + escape(cell) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
  }

  function illustration(item) {
    if (!item) return "";
    return '<img class="hb-evidence-image" src="' + escape(item.src) + '" alt="' + escape(item.alt) +
      '" width="' + (item.width || 360) + '" height="' + (item.height || 212) + '">';
  }

  function teachingDiagram(item) {
    if (!item) return "";
    // A looping animation (see /assets/lesson-animation.js) shown in place of a still figure.
    if (item.animation) return '<lesson-animation resource="' + escape(item.animation) + '"></lesson-animation>';
    return '<figure class="hb-teach-photo"' + (item.assessmentSensitive ? ' data-hb-assessment-sensitive' : '') + '><div class="hb-teaching-diagram' + (item.compact ? ' hb-teaching-diagram-compact' : '') + '"' + (item.compact ? '' : ' role="region" tabindex="0" aria-label="Scrollable teaching diagram"') + '><img src="' + escape(item.src) + '" alt="' + escape(item.alt) +
      '" width="' + item.width + '" height="' + item.height + '"></div>' + (item.compact ? '' : '<span class="hb-diagram-scroll-hint">Scroll sideways to see the whole diagram.</span>') + figcaptionFor(item) + '</figure>';
  }

  // Images the site owner generated with Canva AI (files in /assets/clinical-photos/) carry a linked credit.
  function figcaptionFor(item) {
    const generated = /^\/assets\/clinical-photos\//.test(item.src);
    if (!item.caption && !generated) return '';
    return '<figcaption>' + (item.caption ? escape(item.caption) : '') + (generated ? (item.caption ? ' ' : '') + '<small class="own-work-credit-line"><a class="own-work-credit" href="/terms/">Image generated by author</a></small>' : '') + '</figcaption>';
  }

  function teachingDiagrams(items) {
    return (Array.isArray(items) ? items : [items]).filter(Boolean).map(teachingDiagram).join("");
  }

  function figure(photo, field) {
    if (!photo) return "";
    const externalLink = photo.linksNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
    const externalNote = photo.linksNewTab ? ' (opens in a new tab)' : '';
    const credit = (field ? '<strong>Field ' + field + '</strong> · ' : '') + '<a href="' + escape(photo.source) + '"' + externalLink + '>' + escape(photo.credit) + externalNote + '</a> · ' +
      '<a href="' + escape(photo.licenceUrl) + '"' + externalLink + '>' + escape(photo.licence) + externalNote + '</a> · ' + escape(photo.changes || 'Resized and converted to WebP');
    return '<figure class="hb-teach-photo"' + (photo.assessmentSensitive ? ' data-hb-assessment-sensitive' : '') + '><img src="' + escape(photo.src) + '" alt="' +
      escape(photo.alt) + '" width="' + photo.width + '" height="' + photo.height + '" loading="lazy" decoding="async">' +
      '<figcaption>' + (photo.caption ? escape(photo.caption) + ' ' : '') + (photo.creditDisclosure ? '<details class="hb-image-credit"><summary>Image credit</summary>' + credit + '</details>' : '<span class="hb-photo-credit">' + credit + '</span>') + '</figcaption></figure>';
  }

  function teachingPhotos(items) {
    return (Array.isArray(items) ? items : [items]).filter(Boolean).map(photo => figure(photo)).join("");
  }

  function explanationParagraphs(lesson) {
    return (lesson.explain || []).map((line, index) =>
      (index === 2 && lesson.explanationTargets?.includes("testis")
        ? '<p data-hb-explanation="testis" tabindex="-1">' + escape(line) + '</p>'
        : index === 2 && lesson.explanationTargets?.includes("reflex")
        ? '<p data-hb-explanation="reflex" tabindex="-1">' + escape(line) + '</p>'
        : index === 1 && lesson.explanationTargets?.includes("myelin")
        ? '<p data-hb-explanation="myelin" tabindex="-1">' + escape(line) + '</p>'
        : index === 0 && lesson.explanationTargets?.includes("reproductive-hormones")
        ? '<p data-hb-explanation="reproductive-hormones" tabindex="-1">' + escape(line) + '</p>'
        : index === 0 && lesson.explanationTargets?.includes("septum")
        ? '<p data-hb-explanation="septum" tabindex="-1">' + escape(line) + '</p>'
        : index === 1 && lesson.explanationTargets?.includes("diabetes")
        ? '<p data-hb-explanation="diabetes" tabindex="-1">' + escape(line) + '</p>'
        : paragraphs([line])) + (lesson.explainPhotos?.[index] || []).map(photo => figure(photo)).join("") + (lesson.explainDiagrams?.[index] || []).map(teachingDiagram).join("")
    ).join("");
  }

  function comparisonContent(lesson) {
    const comparison = lesson.compare;
    if ((!lesson.comparisonFigures && !lesson.comparisonPhotos) || !comparison) {
      return teachingDiagram(lesson.comparisonDiagram) + (lesson.comparisonDiagrams || []).map(teachingDiagram).join("") + table(comparison);
    }
    return '<section class="hb-compare-groups"><h3>' + escape(comparison.caption) + '</h3>' +
      comparison.rows.map((row, index) => '<section class="hb-compare-group"><h4>' + escape(row[0]) + '</h4>' +
        teachingPhotos(lesson.comparisonPhotos?.[index]) + (lesson.comparisonFigures?.[index] || []).map(teachingDiagram).join("") + paragraphs(row.slice(1)) + '</section>').join("") + '</section>';
  }

  function afterComparisonContent(lesson) {
    if (!lesson.afterComparison) return "";
    return '<h3>' + escape(lesson.afterComparison.heading) + '</h3>' +
      (lesson.afterComparison.lines || []).map((line, index) =>
        paragraphs([line]) + (lesson.afterComparisonDiagrams?.[index] || []).map(teachingDiagram).join("")
      ).join("");
  }

  function writingExample(example) {
    if (!example) return "";
    return '<details class="hb-prerequisite hb-writing-example"><summary>' + escape(example.title) +
      '</summary>' + paragraphs([example.prompt, example.choose].filter(Boolean)) + '<dl>' + example.responses.map(([name, response]) =>
        '<dt><strong>' + escape(name) + '</strong></dt><dd>' + escape(response) + '</dd>').join("") +
      '</dl><details><summary>Compare the reasoning</summary>' + paragraphs(example.compare) + '</details></details>';
  }

  function stageSummary(symbol, label, detail, booklet) {
    if (booklet) return '<h2 class="hb-stage-heading" tabindex="-1">' + escape(label) +
      (detail ? '<small>' + escape(detail) + '</small>' : '') + '</h2>';
    return '<summary>' + icon(symbol) + '<span>' + escape(label) + '</span>' +
      (detail ? '<small>' + escape(detail) + '</small>' : '') + '</summary>';
  }

  function task(stage, title, question, sequence, booklet, extra, commonSupport) {
    if (!question) return "";
    const id = "hb-" + stage;
    const choice = Array.isArray(question.options);
    const inputs = choice ? question.options.map((option, i) =>
      '<label class="hb-teach-option"><input name="' + id + '" type="radio" value="' + i +
      '" required> <span>' + escape(option[0]) + '</span></label>').join("") :
      '<textarea id="' + id + '" rows="4" maxlength="3000" aria-labelledby="' + id + '-prompt" required></textarea>';
    const tag = booklet ? "section" : "details";
    const help = (question.hints?.length ? '<button type="button" class="button secondary" data-hb-action="hint">' + icon("bulb") + '<span>Hint</span></button>' : '') +
      '<button type="button" class="button quiet" data-hb-action="explain">Show answer</button>';
    const commonHelp = '<button type="button" class="button secondary" data-hb-action="hint"><span>Hint</span></button>' +
      '<button type="button" class="button quiet" data-hb-action="explain" hidden>Show answer</button>';
    const teaching = commonSupport ? '<details class="hb-targeted-teaching"><summary data-hb-reteach>Reteach</summary><p>' +
      escape(question.supportTeaching || "") + '</p><button type="button" class="button quiet" data-hb-return-question>Return to question</button></details>' : '';
    return '<' + tag + ' class="paper panel hb-teach-stage" data-hb-stage="' + stage + '"' + (booklet ? ' hidden' : '') + '>' +
      stageSummary(stage === "guided" ? "steps" : choice ? "target" : "pen", title, null, booklet) +
      (commonSupport ? openStageButton(stage === "guided" ? "model" : stage === "independent" ? "guided" : "independent", "Back", "quiet") : '') + (extra || '') + '<form novalidate><fieldset><legend id="' + id + '-prompt">' + escape(question.prompt) +
      '</legend>' + illustration(question.illustration) + figure(question.photo) + (question.photos || []).map((photo, index) => figure(photo, index + 1)).join("") + table(question.table) + paragraphs(question.starter ? [question.starter] : []) +
      inputs + '</fieldset>' + (commonSupport ? '' : '<ol class="hb-hints" hidden></ol>') + '<div class="actions hb-controls">' +
      '<button type="submit" class="button primary">' + (!choice && sequence ? icon("pen") : "") +
      (choice ? "Check" : commonSupport ? "Review answer" : "Compare my explanation") + '</button>' +
      (commonSupport ? commonHelp + '</div><ol class="hb-hints" hidden></ol><p class="sr-only" role="status" aria-live="polite" data-hb-help-status></p>' + teaching :
       booklet ? '</div><details class="hb-help"><summary>Hint and answer</summary><div class="actions">' + help +
        (stage === "independent" ? openStageButton("guided", "Try with support", "quiet") : '') +
        openStageButton("model", "Revisit worked example", "quiet") + '</div></details>' : help) +
      (!commonSupport && !booklet ? '</div>' : '') + '<div class="hb-feedback" role="status" aria-atomic="true" tabindex="-1"></div>' +
      '<div data-hb-review hidden></div>' + (commonSupport ? '<button type="button" class="button quiet" data-hb-retry hidden>Try again</button>' : '') + '<div class="actions hb-stage-next" hidden></div></form></' + tag + '>' +
      (booklet && stage === "guided" && !commonSupport ? '<div class="hb-skip" data-hb-guided-skip hidden>' + openStageButton("independent", "Skip to independent practice", "quiet") + '</div>' : '');
  }

  function openStageButton(stage, label, style) {
    return '<button type="button" data-hb-open="' + stage + '" class="button ' + style + '">' +
      (stage === "model" && label !== "Back" ? icon("eye") : "") + label + '</button>';
  }

  function render(lesson, context) {
    const commonSupport = Boolean(lesson.commonSupportPilot && context.booklet);
    const comparison = comparisonContent(lesson);
    const afterComparison = afterComparisonContent(lesson);
    const targeted = (content, name) => content && lesson.explanationTargets?.includes(name)
      ? '<div data-hb-explanation="' + name + '" tabindex="-1">' + content + '</div>' : content;
    const prior = lesson.prior ?
      '<a href="#catchup/' + escape(lesson.prior[0]) + '">' + escape(lesson.prior[1]) + '</a>' : "";
    const activate = lesson.activate
      ? '<details class="hb-prerequisite"><summary>' + escape(lesson.activate[0]) + '</summary><p>' +
        escape(lesson.activate[1]) + '</p>' + prior + '</details>' : prior;
    const explanation = (context.booklet ? '<section class="paper panel hb-teach-explain"><h2>Understand the idea</h2>' : '<details class="paper panel hb-teach-explain" open><summary><h2>Understand the idea</h2></summary>') +
      explanationParagraphs(lesson) + figure(lesson.explanationPhoto) + figure(lesson.explanationPhoto2) + teachingDiagram(lesson.explanationDiagram) + (lesson.explanationDiagrams || []).map(teachingDiagram).join("") + (lesson.teachingDiagramModelOnly ? "" : teachingDiagram(lesson.teachingDiagram)) + targeted(targeted(comparison, "gamete-contributions"), "comparison") +
      targeted(afterComparison, "fractionation") +
      context.inline + (lesson.explanationMedia ? '<lesson-media resource="' + escape(lesson.explanationMedia) + '"></lesson-media>' : '') +
      (lesson.revision && !context.booklet ? '<div class="actions hb-start">' + openStageButton("model", "See worked example", "primary") + '</div>' : '') +
      (context.booklet ? '</section>' : '</details>');
    const evidenceModel = lesson.revision && (lesson.focusCells || lesson.graph || lesson.visual === "model");
    const modelVisualAtSteps = Array.isArray(lesson.modelVisualAtSteps) ? lesson.modelVisualAtSteps : null;
    const model = lesson.model?.length ?
      '<' + (context.booklet ? 'section' : 'details') + ' class="paper panel hb-teach-stage' + (evidenceModel ? ' hb-model-with-evidence' : '') +
      '" data-hb-model-step="1">' + stageSummary("eye", "Worked example", lesson.modelTitle, context.booklet) + (modelVisualAtSteps ? "" : context.modelVisual) + (lesson.teachingDiagramModelOnly && !lesson.skipModelTeachingDiagram ? teachingDiagram(lesson.teachingDiagram) : "") + illustration(lesson.illustration) + figure(lesson.photo) +
      (lesson.graph ? window.KeystoneHumanSkills.graphHTML(lesson.graph) : "") + table(lesson.table, lesson.focusCells) +
      '<ol class="hb-model-steps' + (lesson.nodes ? ' hb-model-path' : '') + '">' + lesson.model.map((step, i) =>
        '<li value="' + (i + 1) + '"' + (i ? ' hidden' : '') + '>' + (lesson.nodes ? '<strong>' + escape(lesson.nodes[i]) + '</strong> ' : '') +
        escape(step) + (modelVisualAtSteps?.includes(i) ? context.modelVisual : "") + teachingPhotos(lesson.modelPhotos?.[i]) + teachingDiagrams(lesson.modelDiagrams?.[i]) +
        (lesson.modelMedia?.[i] ? '<lesson-media resource="' + escape(lesson.modelMedia[i]) + '"></lesson-media>' : "") + '</li>').join("") +
      '</ol>' + (lesson.model.length > 1 ?
        '<button type="button" class="button secondary" data-hb-action="model">Show next step</button>' : '') +
      (evidenceModel ? '<button type="button" class="button quiet hb-model-back" hidden>Previous step</button>' : '') +
      (lesson.revision || context.booklet ? '<div class="actions" data-hb-after-model' + (lesson.model.length > 1 ? ' hidden' : '') + '>' +
        openStageButton("guided", "Try with support", "primary") + '</div>' : '') +
      (context.booklet ? (commonSupport ? '<div class="actions"><button type="button" class="button quiet" data-hb-return-stage hidden>Return to question</button>' + openStageButton("independent", "Go to your turn", "quiet") + '</div></section>' : '<div class="hb-skip">' + openStageButton("independent", "Skip to independent practice", "quiet") + '</div></section>') : '</details>') : "";
    return '<div class="hb-teaching' + (lesson.revision ? ' hb-teaching-sequence' : '') + (context.booklet ? ' hb-teaching-booklet' : '') + '"' + (commonSupport ? ' data-common-support' : '') + '>' + (commonSupport ? '<p class="hb-route-current"><span aria-current="page">Learn</span></p><p class="hb-storage" role="status"></p>' : '') + '<p class="lead hb-objective">' + escape(lesson.goal) + '</p>' + (window.KeystoneTakeHome ? window.KeystoneTakeHome(lesson, escape) : '') + activate +
      explanation + model + (context.booklet ? '' : context.method) + task("guided", "With support", lesson.guided, false, context.booklet, "", commonSupport) +
      (context.booklet ? '' : writingExample(lesson.writing)) +
      task("independent", "Your turn", lesson.apply, lesson.revision, context.booklet, context.booklet ? writingExample(lesson.writing) : '', commonSupport) +
      '<div data-hb-followup hidden>' + task("followup", "Try a fresh check", lesson.followup, false, context.booklet, "", commonSupport) + '</div>' +
      (context.booklet ? context.method : '') + context.related + '</div>';
  }

  const outcomeLabels = {
    explained: "Explanation shown.",
    selfReview: "Compare your reasoning with each point."
  };

  function reviewFields(stage, question, state, evidenceVisible, commonSupport) {
    const complete = state.outcome === "selfReview";
    const checks = question.points.map((point, index) => {
      const id = "hb-" + stage + "-criterion-" + index;
      const value = state.criteria?.[index];
      return '<li><label for="' + id + '">' + escape(point) + '</label><select id="' + id + '" data-hb-criterion="' +
        index + '"' + (complete ? ' disabled' : '') + '><option value="">Choose</option>' +
        '<option value="included"' + (value === "included" ? ' selected' : '') + '>Included</option>' +
        '<option value="revise"' + (value === "revise" ? ' selected' : '') + '>Needs work</option></select></li>';
    }).join("");
    return '<h3 tabindex="-1">Review your explanation</h3>' +
      (evidenceVisible ? "" : paragraphs([question.prompt])) + '<div class="hb-review-answers">' +
      '<section><h4>Your answer</h4><p>' + escape(state.original) + '</p></section>' +
      '<section><h4>Model explanation</h4><p>' + escape(question.explanation) + '</p></section></div>' +
      '<p>Compare the reasoning against each criterion.' + (commonSupport ? ' The site has not marked your writing.' : '') + '</p><ul>' + checks + '</ul>' +
      '<label for="hb-' + stage + '-revision">Improve your answer (optional)</label>' +
      '<textarea id="hb-' + stage + '-revision" data-hb-revision rows="4" maxlength="3000"' +
      (complete ? ' readonly' : '') + '>' + escape(state.revised ?? state.original) + '</textarea>' +
      (complete ? (commonSupport ? '<p>Review complete.</p>' : '<p>Your self-review is saved.</p>') : '<div class="actions"><button type="button" class="button primary" data-hb-action="finish-review">' + icon("check") + 'Finish review</button></div>');
  }

  function mount(key, lesson, reviewStep, resumeStage) {
    const root = main.querySelector(".hb-teaching");
    if (!root) return;
    // Keep responses to earlier task versions separate from the new questions.
    key += lesson.revision ? "/" + lesson.revision : "";
    const booklet = root.classList.contains("hb-teaching-booklet");
    const commonSupport = root.hasAttribute("data-common-support");
    if (commonSupport) root.querySelectorAll(".kc-visual-art:not(.kc-visual-art-compact)").forEach((art, index) => {
      const cue = document.createElement("p");
      cue.className = "hb-pilot-scroll-cue";
      cue.id = "hb-pilot-diagram-cue-" + index;
      cue.textContent = "Scroll sideways to see the full diagram.";
      cue.hidden = true;
      art.insertAdjacentElement("afterend", cue);
      let observer;
      const update = () => {
        if (!art.isConnected) { observer?.disconnect(); return; }
        const visible = window.innerWidth < 540 && art.scrollWidth > art.clientWidth + 1;
        cue.hidden = !visible;
        if (visible) art.setAttribute("aria-describedby", cue.id);
        else art.removeAttribute("aria-describedby");
      };
      if (typeof ResizeObserver !== "undefined") { observer = new ResizeObserver(update); observer.observe(art); }
      update();
    });
    const hasUnsavedRecord = commonSupport && Boolean(volatileRecords[key]);
    let savedRecords;
    try { savedRecords = commonSupport ? readStrict() : load(); }
    catch (_) { savedRecords = {}; if (!hasUnsavedRecord) unreadableRecords.add(key); }
    const record = (commonSupport && volatileRecords[key]) || savedRecords[key] || {};
    const storage = root.querySelector(".hb-storage");
    let storageAvailable = !commonSupport || (!hasUnsavedRecord && !unreadableRecords.has(key) && canStore());
    if (storage) storage.textContent = storageAvailable ? "Responses are saved in this browser on this device." : hasUnsavedRecord ? "Your response could not be saved. Avoid reloading or closing this page to retain it." : "Saving is unavailable. Avoid reloading or closing this page to retain your responses.";
    function persistRecord() {
      // If the lesson could not be read at first, it may contain unseen prior
      // work. Never overwrite it during this page session, even if reads recover.
      const saved = !(commonSupport && unreadableRecords.has(key)) && save(key, record, commonSupport);
      if (!commonSupport) return;
      if (saved) {
        delete volatileRecords[key];
        storageAvailable = true;
        if (storage.textContent !== "Responses are saved in this browser on this device.") storage.textContent = "Responses are saved in this browser on this device.";
      } else {
        volatileRecords[key] = record;
        storageAvailable = false;
        if (storage.textContent !== "Your response could not be saved. Avoid reloading or closing this page to retain it.") storage.textContent = "Your response could not be saved. Avoid reloading or closing this page to retain it.";
      }
    }
    const helpTimers = new Map();
    let resetModel = () => {};
    const questions = { guided: lesson.guided, independent: lesson.apply, followup: lesson.followup };
    const recommended = root.querySelector("[data-hb-resume], [data-hb-build], [data-hb-practice]");

    function updateFollowup() {
      const state = record.independent;
      root.querySelector("[data-hb-followup]").hidden = !lesson.followup || (!commonSupport &&
        (!state || !(state.wrong || state.hint || state.vocabularyHelp || state.revealed || state.outcome === "selfReview")));
    }

    function nextAction(section, state) {
      if (!lesson.revision && !root.classList.contains("hb-teaching-booklet")) return;
      const stage = section.dataset.hbStage;
      const actions = section.querySelector(".hb-stage-next");
      const completed = state.accepted || state.outcome === "selfReview";
      const canContinue = completed || (commonSupport && state.revealed);
      const controls = section.querySelector(".hb-controls");
      if (completed) controls.hidden = true;
      const skip = root.querySelector("[data-hb-guided-skip]");
      if (skip && stage === "guided" && completed) skip.hidden = true;
      actions.innerHTML = "";
      if (canContinue && stage === "guided") {
        actions.innerHTML = openStageButton("independent", commonSupport ? "Continue: Your turn" : "Apply it independently", "primary");
      } else if (canContinue && stage === "independent" && !root.querySelector("[data-hb-followup]").hidden) {
        actions.innerHTML = openStageButton("followup", commonSupport ? "Continue: Try a fresh check" : record.followup?.accepted ? "Review fresh check" : "Try a fresh check", "primary");
      } else if (canContinue && recommended) {
        const next = document.createElement("a");
        next.className = "button primary";
        next.href = recommended.href;
        next.textContent = recommended.hasAttribute("data-hb-resume") ? "Continue your saved questions" : "Continue to practice";
        actions.append(next);
      } else if ((state.wrong || state.revealed) && !root.classList.contains("hb-teaching-booklet")) {
        actions.innerHTML = openStageButton("model", "Revisit worked example", "quiet");
      }
      if (completed && booklet) actions.insertAdjacentHTML("beforeend", openStageButton("model", "Review worked example", "quiet"));
      actions.hidden = !actions.hasChildNodes();
      if (commonSupport && !controls.hidden) {
        const submit = controls.querySelector('[type="submit"]');
        submit.classList.toggle("primary", !canContinue);
        submit.classList.toggle("secondary", canContinue);
      }
    }

    function showState(section, state, question, animate = false) {
      const hintList = section.querySelector(".hb-hints");
      const feedback = section.querySelector(".hb-feedback");
      const review = section.querySelector("[data-hb-review]");
      const comparing = state.original !== undefined;
      const wordHelp = question.wordHelp || {};
      window.SiteVocabulary?.setAssessment(section, state.accepted || state.outcome || comparing ? { completed: true } : {
        incidental: commonSupport && section.dataset.hbStage === "guided" && state.hint ? ["aaq-concentration"] : wordHelp.incidental,
        targets: wordHelp.targets,
        reveal() {
          if (!section.isConnected || state.accepted || state.outcome || state.original !== undefined) return false;
          state.vocabularyHelp = true;
          persistRecord();
          return true;
        }
      });
      const help = section.querySelector(".hb-help");
      if (help) help.hidden = comparing || Boolean(state.accepted);
      const count = state.hint || 0;
      hintList.hidden = !count;
      hintList.innerHTML = count ? question.hints.slice(0, count).map(hint => '<li>' + escape(hint) + '</li>').join("") : "";
      if (commonSupport && count && section.dataset.hbStage === "guided") {
        const li = hintList.querySelector("li"), clue = question.hints[0], word = "concentrations", at = clue.indexOf(word);
        if (li && at >= 0 && window.SiteVocabulary) {
          li.textContent = "";
          window.SiteVocabulary.append(li, [clue.slice(0, at), {term: "aaq-concentration", label: word}, clue.slice(at + word.length)]);
        }
      }
      const hint = section.querySelector('[data-hb-action="hint"]');
      if (hint) {
        hint.setAttribute("aria-disabled", String(commonSupport ? count > 0 : count >= question.hints.length));
        if (commonSupport) hint.disabled = count > 0;
        hint.querySelector("span").textContent = commonSupport ? count ? "Hint shown" : "Hint" : count >= question.hints.length ? "All hints shown" : count ? "Another hint" : "Get a hint";
      }
      if (commonSupport) {
        const helpButton = section.querySelector('[data-hb-action="explain"]');
        const remaining = typeof state.hintOpenedAt === "number" ? Math.max(0, Math.min(10000, 10000 - (Date.now() - state.hintOpenedAt))) : 0;
        helpButton.hidden = !count || remaining > 0 || Boolean(state.revealed) || Boolean(state.accepted) || comparing;
        const timer = helpTimers.get(section);
        if (timer) { window.clearTimeout(timer); helpTimers.delete(section); }
        if (count && remaining > 0 && !state.revealed && !state.accepted && !comparing) {
          helpTimers.set(section, window.setTimeout(() => {
            helpTimers.delete(section);
            if (!section.isConnected) return;
            // Do not rebuild the hint: it may contain the focused glossary
            // trigger for an open definition panel.
            if (state.hint && !state.revealed && !state.accepted && state.original === undefined) {
              helpButton.hidden = false;
              section.querySelector("[data-hb-help-status]").textContent = "Help is available.";
            }
          }, remaining));
        }
        section.querySelector("[data-hb-retry]").hidden = !(state.accepted || state.outcome === "selfReview");
        window.SiteVocabulary?.update();
      }
      let html = "";
      const submitted = state.outcome && state.outcome !== "explained" && !question.points;
      if (commonSupport && !comparing) {
        section.querySelector("fieldset").hidden = false;
        const text = section.querySelector("fieldset textarea");
        if (text) text.hidden = false;
        section.querySelectorAll('input[type="radio"]').forEach(input => { input.disabled = Boolean(submitted); });
        section.querySelector('button[type="submit"]').disabled = Boolean(submitted);
        section.querySelector(".hb-controls").hidden = false;
      }
      if (submitted) {
        section.querySelectorAll('input[type="radio"]').forEach(input => { input.disabled = true; });
        section.querySelector('button[type="submit"]').disabled = true;
      }
      if (state.note) html = '<p>' + escape(state.note) + '</p>';
      if (state.outcome === "selfReview" && comparing && !commonSupport) html = '<p>Self-review saved.</p>';
      if (state.outcome && !comparing) {
        let heading = outcomeLabels[state.outcome];
        if (commonSupport && state.accepted) {
          const feedbackKey = "human-biology/" + key + "/" + section.dataset.hbStage;
          heading = window.KeystoneFeedback.markup("correct", { key: feedbackKey, animate });
        } else if (state.accepted && state.outcome === "explained") {
          heading = "Answer checked after seeing the explanation.";
        } else if (["guided", "independent", "corrected", "followup"].includes(state.outcome)) {
          const kind = state.outcome === "corrected" ? "corrected" : "correct";
          const label = state.outcome === "guided" ? "Correct with support." : undefined;
          const feedbackKey = key + "/" + section.dataset.hbStage;
          heading = window.KeystoneFeedback.markup(kind, { key: feedbackKey, animate, label });
        }
        html = '<p><strong>' + heading + '</strong></p>' + html;
        if (question.points) html += list(question.points);
        if ((commonSupport && state.accepted) || !booklet || !state.accepted || state.wrong || state.revealed) {
          html += '<p>' + escape(question.explanation) + '</p>';
        } else {
          html += '<details><summary>Why?</summary><p>' + escape(question.explanation) + '</p></details>';
        }
      }
      review.hidden = !comparing;
      if (comparing) {
        const fieldset = section.querySelector("fieldset");
        const evidenceVisible = Boolean(fieldset.querySelector("img, table"));
        review.innerHTML = reviewFields(section.dataset.hbStage, question, state, evidenceVisible, commonSupport);
        fieldset.hidden = !evidenceVisible;
        fieldset.querySelector("textarea").hidden = true;
        section.querySelector(".hb-controls").hidden = true;
      }
      feedback.innerHTML = html;
      feedback.classList.toggle("hb-feedback-visible", Boolean(html));
      updateFollowup();
      nextAction(section, state);
    }

    root.querySelectorAll("[data-hb-stage]").forEach(section => {
      const stage = section.dataset.hbStage;
      const question = questions[stage];
      const form = section.querySelector("form");
      const textarea = form.querySelector("textarea");
      const detailedReview = (lesson.revision || commonSupport) && textarea;
      const state = record[stage] ||= {};
      if (textarea) textarea.value = state.draft || "";
      else if (Number.isInteger(state.selected)) {
        const choice = form.querySelector('input[value="' + state.selected + '"]');
        if (choice) choice.checked = true;
      }

      form.addEventListener("input", event => {
        const input = event.target;
        const clearOldFeedback = commonSupport && Boolean(state.note) && (input === textarea || input.matches('input[type="radio"]'));
        if (input.matches("[data-hb-revision]")) state.revised = input.value;
        else if (input.matches("[data-hb-criterion]")) (state.criteria ||= {})[input.dataset.hbCriterion] = input.value;
        else if (input === textarea) state.draft = textarea.value;
        else if (input.matches('input[type="radio"]')) state.selected = Number(input.value);
        if (clearOldFeedback) state.note = "";
        persistRecord();
        if (clearOldFeedback) showState(section, state, question);
      });

      form.addEventListener("click", event => {
        const button = event.target.closest("[data-hb-action]");
        if (!button || button.hasAttribute("data-hb-open")) return;
        if (button.dataset.hbAction === "finish-review") {
          state.outcome = "selfReview";
          state.note = "";
        } else if (button.dataset.hbAction === "hint") {
          if (commonSupport && state.hint || (state.hint || 0) >= question.hints.length) return;
          state.hint = (state.hint || 0) + 1;
          if (commonSupport) state.hintOpenedAt = Date.now();
        } else {
          state.revealed = true;
          state.note = "";
          state.outcome ||= textarea && !detailedReview ? "selfReview" : "explained";
        }
        persistRecord();
        showState(section, state, question);
        if (commonSupport && button.dataset.hbAction === "hint") section.querySelector("[data-hb-help-status]").textContent = "Hint shown.";
        if (button.dataset.hbAction === "finish-review") section.querySelector("[data-hb-review] h3").focus();
      });

      form.addEventListener("submit", event => {
        event.preventDefault();
        const wasAccepted = state.accepted;
        state.note = "";
        if (textarea) {
          if (detailedReview && textarea.value.trim()) state.original = textarea.value.trim();
          else if (textarea.value.trim()) state.outcome = "selfReview";
          else state.note = commonSupport ? "Write an explanation first. You can use Hint or Reteach." : "Write an explanation first, or show the model for help.";
        } else {
          const selected = form.querySelector("input:checked");
          if (!selected) state.note = "Choose one answer.";
          else if (Number(selected.value) !== question.answer) {
            state.note = (commonSupport ? "Not quite. " : "") + question.options[Number(selected.value)][1];
            state.wrong = true;
          } else if (!state.outcome || state.outcome === "explained") {
            state.accepted = true;
            state.outcome = state.revealed ? "explained" : state.wrong ? "corrected" :
              stage === "guided" || state.hint || state.vocabularyHelp || (commonSupport && state.teachingViewed) ? "guided" : stage === "followup" ? "followup" : "independent";
          }
        }
        persistRecord();
        showState(section, state, question, !wasAccepted && Boolean(state.accepted));
        if (state.original !== undefined) section.querySelector("[data-hb-review] h3").focus();
        else if (lesson.revision && state.accepted) section.querySelector(".hb-feedback").focus();
      });

      showState(section, state, question);
      if (commonSupport) {
        const targeted = section.querySelector(".hb-targeted-teaching");
        const markTeachingViewed = () => { if (!state.teachingViewed) { state.teachingViewed = true; persistRecord(); } };
        targeted.querySelector("summary").addEventListener("click", () => { if (!targeted.open) markTeachingViewed(); });
        targeted.addEventListener("toggle", () => { if (targeted.open) markTeachingViewed(); });
        section.querySelector("[data-hb-return-question]").addEventListener("click", () => { targeted.open = false; const legend = section.querySelector("legend"); legend.tabIndex = -1; legend.focus(); });
        section.querySelector("[data-hb-retry]").addEventListener("click", () => {
          if (textarea && state.original !== undefined) {
            // Keep an intentionally empty revision as well as improved text.
            const revision = section.querySelector("[data-hb-revision]");
            state.draft = revision ? revision.value : (state.revised ?? state.original);
            textarea.value = state.draft;
          }
          delete state.outcome; delete state.accepted; delete state.original; delete state.criteria; delete state.revised; state.note = "";
          persistRecord(); showState(section, state, question);
          (textarea || form.querySelector('input[type="radio"]:checked') || form.querySelector('input[type="radio"]'))?.focus();
        });
      }
    });
    const modelButton = root.querySelector('[data-hb-action="model"]');
    if (modelButton) {
      const model = modelButton.closest(".hb-teach-stage");
      const steps = modelButton.previousElementSibling;
      const cells = Array.from(model.querySelectorAll("[data-hb-cell]"));
      const advance = model.querySelector("[data-hb-after-model]");
      const back = model.querySelector(".hb-model-back");
      function showModelStep(index, focus, persist) {
        model.dataset.hbModelStep = index + 1;
        Array.from(steps.children).forEach((step, i) => {
          step.hidden = i > index;
          if (i === index) step.setAttribute("aria-current", "step");
          else step.removeAttribute("aria-current");
        });
        const active = lesson.focusCells?.[index] || [];
        cells.forEach(cell => cell.classList.toggle("hb-cell-focus", active.includes(cell.dataset.hbCell)));
        const finished = index === steps.children.length - 1;
        if (booklet) modelButton.hidden = finished;
        if (persist && booklet) { record.modelStep = index; persistRecord(); }
        if (back) back.hidden = index === 0;
        modelButton.textContent = finished ? "Replay example" : "Show next step";
        if (advance) {
          advance.hidden = !finished;
          modelButton.classList.toggle("primary", !finished);
          modelButton.classList.toggle("secondary", finished);
        }
        if (focus) {
          steps.children[index].tabIndex = -1;
          steps.children[index].focus();
        }
      }
      modelButton.addEventListener("click", () => {
        const next = Array.from(steps.children).findIndex(step => step.hidden);
        showModelStep(next < 0 ? 0 : next, true, true);
      });
      back?.addEventListener("click", () => showModelStep(Number(model.dataset.hbModelStep) - 2, true, true));
      resetModel = () => showModelStep(0, false, true);
      if (reviewStep) {
        model.open = true;
        showModelStep(Math.min(reviewStep, steps.children.length) - 1, true);
        const target = steps.children[Math.min(reviewStep, steps.children.length) - 1];
        // Fonts and models above the worked example can settle after initial focus.
        // Realign only while the requested step still has focus; never pull a
        // learner back after they have moved to another control or stage.
        let userMoved = false;
        const userEvents = ["pointerdown", "wheel", "touchstart", "keydown"];
        const stopListening = () => userEvents.forEach(type => window.removeEventListener(type, cancelAlignment, true));
        const cancelAlignment = () => { userMoved = true; stopListening(); };
        userEvents.forEach(type => window.addEventListener(type, cancelAlignment, {capture: true, passive: true}));
        const alignReview = () => {
          const fontsReady = document.fonts?.ready || Promise.resolve();
          fontsReady.then(() => requestAnimationFrame(() => {
            if (!userMoved && target.isConnected && document.activeElement === target && target.getClientRects().length) {
              target.scrollIntoView({block: "start", behavior: "instant"});
            }
            stopListening();
          }));
        };
        if (document.readyState === "complete") alignReview();
        else window.addEventListener("load", alignReview, {once: true});
      } else showModelStep(booklet ? Math.min(record.modelStep || 0, steps.children.length - 1) : 0, false);
    }
    const explanation = root.querySelector(".hb-teach-explain");
    function setAssessmentVisuals(id) {
      root.querySelectorAll("[data-hb-assessment-sensitive]").forEach(figure => {
        figure.hidden = id === "independent" || id === "followup";
      });
    }
    function showBookletStage(id, focus, persist) {
      const stages = {
        model: root.querySelector("[data-hb-model-step]"),
        guided: root.querySelector('[data-hb-stage="guided"]'),
        independent: root.querySelector('[data-hb-stage="independent"]'),
        followup: root.querySelector('[data-hb-stage="followup"]')
      };
      const next = stages[id];
      if (!next || (id === "followup" && root.querySelector("[data-hb-followup]").hidden)) return;
      // Hidden stages keep their DOM. Remove the one-shot animation marker
      // before switching so returning to feedback cannot replay its success.
      if (commonSupport) root.querySelectorAll("[data-feedback-animate]").forEach(feedback => {
        feedback.removeAttribute("data-feedback-animate");
      });
      Object.entries(stages).forEach(([name, stage]) => { if (stage) stage.hidden = name !== id; });
      // Some teaching figures answer a later independent question directly.
      // Restore them when a learner returns to a teaching or guided stage.
      setAssessmentVisuals(id);
      const skip = root.querySelector("[data-hb-guided-skip]");
      if (skip) skip.hidden = id !== "guided" || Boolean(record.guided?.accepted || record.guided?.outcome === "selfReview");
      if (persist) {
        record.view = id;
        persistRecord();
        if (commonSupport && /^#catchup\/f170\/1\.1\.4(?:\?|$)/.test(location.hash)) {
          const direct = "#catchup/f170/1.1.4" + (id === "model" ? "" : "?continue=" + id);
          try {
            if (window.KeystoneHumanApp?.replaceRoute) window.KeystoneHumanApp.replaceRoute(direct.slice(1));
            else history.replaceState(history.state, "", direct);
          } catch (_) { /* The activity still works if URL updates are blocked. */ }
        }
      }
      const returnButton = root.querySelector("[data-hb-return-stage]");
      if (returnButton) returnButton.hidden = !(id === "model" && ["guided", "independent", "followup"].includes(record.returnStage));
      if (focus) next.querySelector(".hb-stage-heading")?.focus();
    }
    function prepareStage(next) {
      setAssessmentVisuals(next.dataset.hbStage || "model");
      root.querySelectorAll("details.hb-teach-stage[open]").forEach(stage => {
        if (stage !== next) stage.open = false;
      });
      if (next.hasAttribute("data-hb-stage")) explanation.open = false;
    }
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-hb-open]");
      if (button) {
        const id = button.dataset.hbOpen;
        const next = id === "model" ? root.querySelector("[data-hb-model-step]") :
          root.querySelector('[data-hb-stage="' + id + '"]');
        if (!next) return;
        if (booklet) {
          if (id === "model") {
            if (commonSupport) {
              const source = button.closest("[data-hb-stage]");
              if (source) { record.returnStage = source.dataset.hbStage; persistRecord(); }
            }
            if (!commonSupport) resetModel();
          }
          showBookletStage(id, true, true); return;
        }
        prepareStage(next);
        next.open = true;
        next.querySelector("summary").focus();
      } else {
        const summary = event.target.closest(".hb-teach-stage > summary");
        if (summary && !summary.parentElement.open) prepareStage(summary.parentElement);
      }
    });
    root.querySelector("[data-hb-return-stage]")?.addEventListener("click", () => {
      const stage = record.returnStage;
      if (!["guided", "independent", "followup"].includes(stage)) return;
      delete record.returnStage; persistRecord(); showBookletStage(stage, true, true);
    });
    updateFollowup();
    if (booklet) {
      showBookletStage(resumeStage || (reviewStep ? "model" : record.view) || "model", Boolean(resumeStage), false);
      return;
    }
    const resume = resumeStage && root.querySelector('[data-hb-stage="' + resumeStage + '"]');
    if (resume && !resume.closest("[hidden]")) {
      prepareStage(resume);
      resume.open = true;
      resume.querySelector("summary").focus();
    }
  }

  const choice = (prompt, answer, options, explanation, hints, extra) =>
    ({ prompt, answer, options, explanation, hints, ...extra });
  const written = (prompt, points, explanation, hints) => ({ prompt, points, explanation, hints });

  window.KeystoneHumanTeaching = { render, mount, savedStages, storageKey, choice, written, renderDiagram: teachingDiagram, renderPhoto: figure };
})();
