/* Exam traps: a small panel near the end of a Learn page, shared by A-level, GCSE and Human Biology. One exam-style question at a time.
   A-level finds the lesson from the address after #; GCSE lesson pages load window.GcseExamTraps and use ?topic=;
   Human Biology loads window.HumanExamTraps, keyed by the lesson address after #catchup/ (for example f170/1.1.3).
   Step-by-step lessons show it once the learner reaches the questions, or opens it from Contents. */
(function () {
  "use strict";
  var gcse = window.GcseExamTraps, human = window.HumanExamTraps, ocr = window.OcrExamTraps, B = human ? "button" : "btn", S = human ? " secondary" : "", data = gcse || human || ocr || (window.ALevelExamTraps = window.ALevelExamTraps || {}), state = {}, wanted = null;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function key() {
    if (gcse) { var q = new URLSearchParams(location.search), t = q.get("topic"); return Object.prototype.hasOwnProperty.call(data, t) && /^(learn)?$/.test(q.get("route") || "") && q.get("returnToQuestion") !== "1" ? t : null; }
    if (human) { var u = /^#catchup\/(f17\d\/[a-z0-9.]+)$/.exec(location.hash || ""); return u && Object.prototype.hasOwnProperty.call(data, u[1]) ? u[1] : null; }
    if (ocr) return Object.prototype.hasOwnProperty.call(data, window.OcrExamTrapKey) ? window.OcrExamTrapKey : null;
    /* Question-card lessons keep exam warnings in yellow boxes on Learn, so their practice questions sit on the lesson's question page. */
    var m = /^#(catchup|lesson)-([a-z0-9]+-[a-z0-9]+)/.exec(location.hash || ""); if (!m || !data[m[2]]) return null;
    var cards = !!(window.ALevelCardLessons && window.ALevelCardLessons[m[2]]);
    return cards === (m[1] === "lesson") ? m[2] : null; }
  function shuffled(q) {
    var o = q.opts.map(function (_, i) { return i; });
    if (!q.fixed) for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }
  function saved(k) {
    return state[k] = state[k] || { at: 0, q: data[k].map(function (q) { return { order: shuffled(q), pick: null, wrong: 0, done: false, shown: false, hint: false, checked: false }; }) };
  }
  function body(k) {
    var s = saved(k), q = data[k][s.at], r = s.q[s.at], n = data[k].length;
    var h = '<div class="et-head"><h2 id="et-h">Exam traps</h2>' + (human ? "" : '<p class="et-count">Question ' + (s.at + 1) + " of " + n + "</p>") + "</div>"; /* Human Biology lessons show no question counters. */
    /* On a lesson's question page the panel sits under another question, so its buttons say which one they belong to. */
    var own = !gcse && !human && !ocr && /^#lesson-/.test(location.hash || "");
    if (s.at === 0) h += '<p class="et-intro">Practise giving the detail needed to earn the marks.</p>';
    h += '<p class="et-exam" id="et-q" tabindex="-1"><strong>Exam-style question:</strong> ' + esc(q.exam) + ' <span class="et-marks">(' + q.marks + (q.marks === 1 ? " mark" : " marks") + (q.higher ? ',</span> <span class="et-marks">Higher tier' : "") + ")</span></p>";
    if (q.table) h += '<div class="et-table"><table><thead><tr>' + q.table.head.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      q.table.rows.map(function (row) { return "<tr>" + row.map(function (c, i) { return i ? "<td>" + esc(c) + "</td>" : '<th scope="row">' + esc(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    if (q.pupil) h += '<blockquote class="et-pupil"><p><strong>A student’s answer:</strong> ' + esc(q.pupil) + "</p></blockquote>";
    h += '<fieldset class="et-opts"' + (r.done ? " disabled" : "") + "><legend>" + esc(q.ask) + "</legend>" + r.order.map(function (i) {
      return '<label class="' + (r.done && i === q.a ? "et-right" : "") + '"><input type="radio" name="et" value="' + i + '"' + (r.pick === i ? " checked" : "") + "><span>" + esc(q.opts[i]) + "</span></label>"; }).join("") + "</fieldset>";
    if (!r.done) h += '<div class="et-row"><button type="button" class="' + B + (own ? "" : " primary btn-primary") + '" data-et="check">' + (own ? "Check exam trap" : "Check") + '</button><button type="button" class="' + B + S + '" data-et="hint">' + (own ? "Exam trap hint" : "Hint") + '</button>' +
      (r.wrong > 1 ? '<button type="button" class="' + B + S + '" data-et="show">' + (own ? "Show exam trap answer" : "Show answer") + '</button>' : "") + "</div>";
    if (r.hint && !r.done) h += '<p class="et-hint"><strong>Hint:</strong> ' + esc(q.hint) + "</p>";
    h += '<div class="et-fb" role="status" tabindex="-1">';
    if (r.done) h += "<p><strong>" + (r.shown ? "Answer: " + esc(q.opts[q.a]) + "." : "Correct.") + "</strong> " + esc(q.why) + '</p><p class="et-write"><strong>Write this in the exam:</strong> ' + esc(q.write) + "</p>";
    else if (r.checked) h += "<p>" + (r.pick === null ? "Choose an answer first." : "<strong>Not quite.</strong> " + esc(q.fb[r.pick]) + " Try again.") + "</p>";
    h += "</div>";
    if (n > 1) h += '<div class="et-row et-nav">' + (s.at ? '<button type="button" class="' + B + S + '" data-et="prev">' + (own ? "Previous exam trap" : "Previous question") + '</button>' : "") + (s.at < n - 1 ? '<button type="button" class="' + B + S + ' et-next" data-et="next">' + (own ? "Next exam trap" : "Next question") + '</button>' : "") + "</div>";
    return h;
  }
  function draw(box, focusOn) {
    box.innerHTML = body(box.getAttribute("data-traps"));
    if (focusOn) { var t = box.querySelector(focusOn); if (t) t.focus(); }
  }
  function ready(k) {
    var journey = document.querySelector("main .al-catchup-journey");
    if (ocr) return wanted === k || !!document.querySelector('main .al-practice');
    return !journey || wanted === k || !!journey.querySelector(".al-practice") || !!journey.querySelector(".al-scroll-finish:not([hidden])");
  }
  function placeGcse() {
    /* Photosynthesis is a staged Learn page with no "What next?" box: there the panel goes last, after the tasks. */
    var k = key(), end = document.querySelector("[data-catchup-lesson] .school-completion"), staged = !end && document.querySelector("[data-catchup-lesson] .school-b4-pilot > .school-b4-route");
    if (!k || !(end || staged) || document.querySelector(".exam-traps")) return;
    var box = document.createElement("section");
    box.className = "exam-traps et-gcse"; box.setAttribute("data-traps", k); box.setAttribute("aria-labelledby", "et-h");
    if (end) end.before(box); else staged.parentNode.after(box);
    draw(box);
  }
  /* Human Biology redraws the whole page on each address change, so the panel is checked against the address each time. */
  function placeHuman() {
    var k = key(), end = document.querySelector("main .hb-next-steps"), box = document.querySelector(".exam-traps");
    if (box && (box.getAttribute("data-traps") !== k || !end)) { box.remove(); box = null; }
    if (!k || !end || box) return;
    box = document.createElement("section");
    box.className = "exam-traps et-human"; box.setAttribute("data-traps", k); box.setAttribute("aria-labelledby", "et-h");
    end.before(box); draw(box);
  }
  function place() {
    if (gcse) { placeGcse(); return; }
    if (human) { placeHuman(); return; }
    var k = key(), main = document.querySelector("main"), box = document.querySelector(".exam-traps");
    if (box && box.getAttribute("data-traps") !== k) { box.remove(); box = null; }
    if (!k || !main || !main.querySelector("h1")) return;
    var before = main.querySelector(".companion-lesson-actions, .lesson-next, .lesson-pager");
    while (before && before.parentNode !== main) before = before.parentNode;
    var fresh = !box;
    if (fresh) {
      box = document.createElement("section");
      box.className = "exam-traps"; box.setAttribute("data-traps", k); box.setAttribute("aria-labelledby", "et-h");
    }
    /* Pages without a next-lesson row (practicals, some step lessons): keep the panel last. */
    if (before ? fresh || box.hasAttribute("data-last") : main.lastElementChild !== box) {
      box.toggleAttribute("data-last", !before);
      main.insertBefore(box, before || null);
    }
    if (fresh) draw(box);
    if (box.hidden !== !ready(k)) box.hidden = !ready(k);
  }
  document.addEventListener("change", function (e) {
    var box = e.target.name === "et" && e.target.closest(".exam-traps"); if (!box) return;
    var s = saved(box.getAttribute("data-traps")), r = s.q[s.at]; r.pick = +e.target.value; r.checked = false; box.querySelector(".et-fb").textContent = "";
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-et]"); if (!b) return;
    var box = b.closest(".exam-traps"), k = box.getAttribute("data-traps"), s = saved(k), r = s.q[s.at], act = b.getAttribute("data-et");
    if (act === "check") { r.checked = true; if (r.pick === data[k][s.at].a) r.done = true; else if (r.pick !== null) r.wrong++; draw(box, ".et-fb"); }
    if (act === "hint") { r.hint = true; draw(box, '[data-et="hint"]'); }
    if (act === "show") { r.done = r.shown = true; r.pick = data[k][s.at].a; draw(box, ".et-fb"); }
    if (act === "prev" || act === "next") { s.at += act === "next" ? 1 : -1; draw(box, ".et-exam"); }
  });
  var timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(place, 40); }
  if (typeof MutationObserver !== "undefined") new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("hashchange", function () { wanted = null; schedule(); });
  window.ALevelExamTrapPanel = {
    available: function () { return !!key(); },
    open: function () { wanted = key(); place(); var t = document.querySelector(".exam-traps #et-h"); if (t) { t.tabIndex = -1; t.focus(); t.scrollIntoView({ block: "start" }); } }
  };
})();
