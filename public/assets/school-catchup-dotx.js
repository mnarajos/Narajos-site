/* Dot and cross practice inside the Electronic structure Learn lesson.
   Uses the shared builder in /gcse/dotx.js (the same code as the course's Skills practice page). */
(function () {
  "use strict";
  if (!window.DXH || !window.DOTX_LEVELS) return;
  var state = {cur: {}, phase: "q"};
  window.DXH.L = function () { return state; };
  /* Not #qf: the vocabulary engine treats #qf as an assessed question and would switch word help off for the page. */
  window.DXH.form = function () { return section_ && section_.querySelector("#ld-form"); };
  var section_ = null;

  function mount(section) {
    section_ = section;
    var levels = window.DOTX_LEVELS, level = 0, q = null;
    section.innerHTML =
      '<h2>Practise: build a dot and cross diagram</h2>' +
      '<p class="ld-intro">Choose a level. Add the shells, then the electrons, then square brackets and a charge for an ion. Then press Check.</p>' +
      '<div class="ld-levels" role="group" aria-label="Level"></div><div class="ld-body"></div>';
    var chips = section.querySelector(".ld-levels"), body = section.querySelector(".ld-body");
    levels.forEach(function (lv, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "ld-chip"; b.textContent = lv.name;
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        level = i;
        Array.prototype.forEach.call(chips.children, function (c, k) { c.setAttribute("aria-pressed", k === i ? "true" : "false"); });
        ask();
      });
      chips.appendChild(b);
    });

    function ask() {
      q = levels[level].gen();
      state.cur = {q: q}; state.phase = "q";
      body.innerHTML =
        '<form id="ld-form" class="ld-form" novalidate><p class="ld-prompt"><strong>' + dxEsc(q.q) + '</strong></p>' + dxHTML(q) +
        '<div class="ld-actions"><button type="button" class="btn" id="act">Check</button></div>' +
        (q.hint ? '<details class="ld-hint"><summary>Hint</summary><p>' + dxEsc(q.hint) + '</p></details>' : '') +
        '<p id="msg" class="small" role="status"></p><div id="ld-result" aria-live="polite"></div></form>';
      var form = dxQS("#ld-form", body);
      form.addEventListener("submit", function (e) { e.preventDefault(); });
      wireDx(q);
      dxQS("#act", body).addEventListener("click", check);
    }

    function check() {
      var form = dxQS("#ld-form", body), r = dxCheck(q, form);
      if (!r) return;
      state.phase = "a";
      dxQS("#act", body).disabled = true;
      dxQS("#ld-result", body).innerHTML =
        '<p class="ld-verdict ' + (r.ok ? "ok" : "no") + '"><strong>' + (r.ok ? "✓ Correct." : dxEsc(r.head) + '.') + '</strong> ' + dxEsc(r.note) + '</p>' +
        (r.ok ? "" : dxAnswer(q)) +
        '<div class="ld-actions"><button type="button" class="btn" id="ld-next">Try another</button></div>';
      dxQS("#ld-next", body).addEventListener("click", function () { ask(); var f = dxQS("#ld-form", body); if (f && f.scrollIntoView) f.scrollIntoView({block: "nearest"}); });
    }
    ask();
  }
  window.GcseLessonDotX = {mount: mount};
})();
