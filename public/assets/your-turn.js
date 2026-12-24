/* "Your turn": near the end of a GCSE Learn page, one question done a step at a time, then one on your own.
   Data: your-turn-data.js. Each step is checked before the next one appears, and finished steps stay on the page as the working. */
(function () {
  "use strict";
  var data = window.GcseYourTurn; if (!data) return;
  var params = new URLSearchParams(location.search), k = params.get("topic"), box = null;
  if (!Object.prototype.hasOwnProperty.call(data, k) || !/^(learn)?$/.test(params.get("route") || "") || params.get("returnToQuestion") === "1") return;
  var d = data[k], at = 0, wrong = 0, hint = false, msg = "", value = "", done = false, order = null, ticks = {}, text = "";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* One shape for a guided step and for the question on your own. */
  function task() {
    if (at < d.steps.length) { var s = d.steps[at]; return s[0] === "n" ? { a: s[2], unit: s[3], lines: [s[4]], wrong: s[5], hint: s[6], ask: s[1] } : { pick: s[2], lines: [s[3]], hint: s[4], ask: s[1] }; }
    return d.own;
  }
  function shuffle(n) { var o = [], i, j, t; for (i = 0; i < n; i++) o.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = o[i]; o[i] = o[j]; o[j] = t; } return o; }
  function number(v) { var m = String(v).replace(/[−–]/g, "-").replace(/(\d)[ ,\u00a0](?=\d{3})/g, "$1").replace(/,/g, ".").match(/^\s*([+-]?\d*\.?\d+)\s*[^\d]*(?:³|3)?\s*$/); return m ? parseFloat(m[1]) : NaN; }
  function working(list, cls) { return '<ol class="yt-work' + (cls || "") + '">' + list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ol>"; }
  function ask(t, own) {
    var h = "";
    if (t.pick) {
      if (!order) order = shuffle(t.pick.length);
      h += '<fieldset class="yt-opts"><legend' + (own ? ' class="yt-sr"' : "") + ">" + (own ? "Choose an answer" : esc(t.ask)) + "</legend>" + order.map(function (i) { var o = t.pick[i]; return '<label><input type="radio" name="yt" value="' + i + '"' + (value === String(i) ? " checked" : "") + "><span>" + esc(i ? o[0] : o) + "</span></label>"; }).join("") + "</fieldset>";
    } else if (t.write) h += '<label class="yt-label" for="yt-in">Your answer</label><textarea id="yt-in" rows="6">' + esc(text) + "</textarea>";
    else h += '<label class="yt-label" for="yt-in">' + (own ? "Your answer" : esc(t.ask)) + '</label><div class="yt-num"><input id="yt-in" type="text" inputmode="decimal" autocomplete="off" value="' + esc(value) + '"' + (t.unit ? ' aria-describedby="yt-unit"' : "") + ">" + (t.unit ? '<span id="yt-unit">' + esc(t.unit) + "</span>" : "") + "</div>";
    if (hint) h += '<p class="yt-hint"><strong>Hint:</strong> ' + esc(t.hint) + "</p>";
    h += '<button type="button" class="btn primary yt-main" data-yt="check">' + (t.write ? "Compare with a full answer" : "Check") + "</button>";
    h += '<div class="yt-row"><button type="button" class="btn" data-yt="hint"' + (hint ? " disabled" : "") + ">Hint</button>" + (wrong > 1 ? '<button type="button" class="btn" data-yt="show">' + (own ? "Show the working" : "Show this step") + "</button>" : "") + "</div>";
    return h + '<div class="yt-fb" role="status" tabindex="-1">' + (msg ? "<p>" + msg + "</p>" : "") + "</div>";
  }
  function table() { var t = d.table; return !t ? "" : '<div class="yt-table"><table><caption>' + esc(t.caption) + "</caption><thead><tr>" + t.head.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + t.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
  function draw(focusOn) {
    var n = d.steps.length, own = at >= n, h = '<h2 id="yt-h">Your turn' + (d.higher ? ' <span class="yt-tier">Higher tier</span>' : "") + "</h2>";
    h += '<p class="yt-intro">First, answer one question a step at a time. Then try one on your own.</p>' + table() + '<h3>One step at a time</h3><p class="yt-q">' + esc(d.q) + "</p>";
    if (at) h += working(d.steps.slice(0, at).map(function (s) { return s[0] === "n" ? s[4] : s[3]; }));
    if (!own) h += '<div class="yt-step"><p class="yt-count">Step ' + (at + 1) + " of " + n + "</p>" + ask(task(), false) + "</div>";
    else {
      h += '<h3 id="yt-own" tabindex="-1">On your own</h3><p class="yt-q">' + esc(d.own.q) + "</p>";
      if (!done) h += ask(d.own, true);
      else {
        h += '<div class="yt-fb yt-done" role="status" tabindex="-1"><p><strong>' + esc(done) + "</strong></p>";
        if (d.own.write) h += '<p>Read your answer again. Tick each point that you wrote.</p><blockquote class="yt-mine">' + (text.trim() ? esc(text) : "You did not write an answer.") + "</blockquote>" + d.own.write.map(function (p, i) { return '<label class="yt-tick"><input type="checkbox" data-tick="' + i + '"' + (ticks[i] ? " checked" : "") + "><span>" + esc(p) + "</span></label>"; }).join("") + '<p class="yt-label">A full answer</p><p>' + esc(d.own.lines[0]) + "</p>";
        else h += working(d.own.lines, " yt-plain");
        h += '</div><div class="yt-row"><button type="button" class="btn" data-yt="again">Start again</button></div>';
      }
    }
    box.innerHTML = h;
    if (focusOn) { var f = box.querySelector(focusOn); if (f) f.focus(); }
  }
  function reset() { wrong = 0; hint = false; msg = ""; value = ""; order = null; }
  function next(note) {
    if (at >= d.steps.length) { done = note; draw(".yt-fb"); return; }
    at++; reset(); msg = note ? "<strong>" + note + "</strong> " + (at < d.steps.length ? "Now the next step." : "Now try one on your own.") : "";
    draw(at < d.steps.length ? ".yt-fb" : "#yt-own");
  }
  function check() {
    var t = task(), i = box.querySelector("#yt-in");
    if (t.write) { text = i.value; next("Compare your answer"); return; }
    if (t.pick) {
      if (value === "") { msg = "Choose an answer first."; draw(".yt-fb"); return; }
      if (value === "0") { next("Correct."); return; }
      wrong++; msg = "<strong>Not quite.</strong> " + esc(t.pick[+value][1]) + " Try again."; draw(".yt-fb"); return;
    }
    value = i.value; var v = number(value);
    if (isNaN(v)) { msg = "Type a number."; draw("#yt-in"); return; }
    if (Math.abs(v - t.a) <= Math.abs(t.a) * 1e-6 + 1e-9) { next("Correct."); return; }
    wrong++; msg = "<strong>Not quite.</strong> " + esc((t.wrong || {})[String(v)] || t.hint) + " Try again."; draw(".yt-fb");
  }
  function place() {
    var end = document.querySelector("[data-catchup-lesson] .school-completion"); if (!end || box) return;
    box = document.createElement("section"); box.className = "your-turn"; box.setAttribute("aria-labelledby", "yt-h");
    var traps = document.querySelector(".exam-traps"); (traps && traps.parentNode === end.parentNode ? traps : end).before(box); draw();
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-yt]"); if (!b) return; var act = b.getAttribute("data-yt"), i = box.querySelector("#yt-in"); if (i) { if (i.tagName === "TEXTAREA") text = i.value; else value = i.value; }
      if (act === "check") check();
      if (act === "hint") { hint = true; draw(".yt-hint"); }
      if (act === "show") next(at < d.steps.length ? "" : "Here is the working");
      if (act === "again") { at = 0; done = false; ticks = {}; text = ""; reset(); draw("#yt-h"); }
    });
    box.addEventListener("change", function (e) { if (e.target.name === "yt") { value = e.target.value; msg = ""; box.querySelector(".yt-fb").textContent = ""; } if (e.target.hasAttribute("data-tick")) ticks[e.target.getAttribute("data-tick")] = e.target.checked; });
    box.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.id === "yt-in" && e.target.tagName === "INPUT") { e.preventDefault(); check(); } });
    watch.disconnect();
  }
  var watch = new MutationObserver(place); watch.observe(document.documentElement, { childList: true, subtree: true }); place();
})();
