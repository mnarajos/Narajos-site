/* "One step at a time": the first level of a maths skill. One calculation with new values each time, split into steps.
   Finished steps stay on the page as the working. Feedback names the slip behind a typical wrong answer.
   This file is the engine for both courses. The questions are in gcse/skill-steps.js and alevel/skill-steps.js.
   The finished working is the explanation, so a question needs "why" only for something more.
   A step is {ask, a, unit, line, slips:[[value, feedback]], hint, tol} for a number,
   or {ask, opts, line, hint} for a choice: the correct answer, then three pairs of a wrong answer and its feedback. */
(function () {
  "use strict";
  var GEN = {};
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function r(x) { return +(+x).toPrecision(6); }
  function f(x) { x = r(x); return x >= 10000 ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(x); }
  function frac(a, b) { return "⟦" + a + "|" + b + "⟧"; }
  /* tol is for an answer that is rounded, for example to 2 decimal places. */
  function num(ask, a, unit, line, slips, hint, tol) { var s = { ask: ask, a: r(a), unit: unit, line: line, slips: slips.map(function (x) { return [r(x[0]), x[1]]; }), hint: hint }; if (tol) s.tol = tol; return s; }
  function choose(ask, opts, line, hint) { return { ask: ask, opts: opts, line: line, hint: hint }; }
  function capital(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function same(a, b) { return Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 1e-6); }
  function right(x, s) { return Math.abs(x - s.a) <= (s.tol || Math.max(1e-9, Math.abs(s.a) * 0.001)); }
  /* A typed slip may be rounded to 2 or more decimal places. */
  function isSlip(x, v) { return same(x, v) || Math.abs(v) >= 0.1 && Math.abs(x - v) <= 0.006; }
  /* higher: the pupil is on the Higher tier, so some GCSE questions rearrange the equation. */
  function make(id, higher) {
    var q = GEN[id].call(GEN, higher); q.t = "steps"; q.a = q.steps[q.steps.length - 1].a;
    /* A slip that happens to equal the right answer is never listed as a slip. */
    q.steps.forEach(function (s) { if (s.slips) s.slips = s.slips.filter(function (x) { return isFinite(x[0]) && !right(x[0], s); }); });
    return q;
  }
  function has(id) { return Object.prototype.hasOwnProperty.call(GEN, id); }
  function working(q, n, fmt) { return n ? '<ol class="stepwork">' + q.steps.slice(0, n).map(function (s) { return "<li>" + fmt(s.line) + "</li>"; }).join("") + "</ol>" : ""; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  /* api: {fmt, options, say, parse, message, finish, next} from the page; next runs when a new step appears. cur is the state of the question on screen. */
  function draw(box, q, cur, api, focus) {
    var n = cur.step || 0, s = q.steps[n], h = working(q, n, api.fmt);
    if (s) {
      h += '<p class="stepcount">Step ' + (n + 1) + " of " + q.steps.length + "</p>";
      if (s.opts) h += '<fieldset class="q stepq"><legend>' + api.fmt(s.ask) + "</legend>" + api.options("step", s.opts.map(function (o, i) { return i ? o[0] : o; })) + "</fieldset>";
      else h += '<label class="numlab" for="stepin">' + api.fmt(s.ask) + '</label><div class="numrow"><input id="stepin" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"' + (s.unit ? ' aria-describedby="stepunit"' : "") + ">" + (s.unit ? '<span class="unit" id="stepunit">' + esc(s.unit) + "</span>" : "") + "</div>";
    }
    box.innerHTML = h;
    if (focus) { var t = box.querySelector("#stepin, .opt input"); if (t) t.focus(); }
  }
  /* Returns null while there are steps left, then {ok:true}. */
  function check(box, q, cur, api) {
    var n = cur.step || 0, s = q.steps[n], ok, note = "";
    if (!s) { return { ok: true }; }
    if (s.opts) {
      var c = box.querySelector("input[name=step]:checked"); if (!c) { api.message("Choose an answer first."); return null; }
      ok = +c.value === 0; if (!ok) note = s.opts[+c.value][1];
    } else {
      var raw = box.querySelector("#stepin").value.trim(); if (!raw) { api.message("Type an answer first."); return null; }
      var read = api.parse(raw, s.unit, s.ask); if (!isFinite(read.value)) { api.message(read.message || "Type a number."); return null; }
      ok = right(read.value, s);
      if (!ok) { s.slips.some(function (x) { if (isSlip(read.value, x[0])) { note = x[1]; return true; } }); if (!note) note = s.hint; }
    }
    if (ok) {
      cur.step = n + 1; cur.stepWrong = 0; api.message("");
      if (cur.step === q.steps.length) { draw(box, q, cur, api); return { ok: true }; }
      draw(box, q, cur, api, true); if (api.next) api.next(); api.say("Correct. Step " + (n + 2) + " of " + q.steps.length + "."); return null;
    }
    cur.stepWrong = (cur.stepWrong || 0) + 1;
    /* After two wrong tries nobody is stuck: the step can be shown. The question then counts as answered with help. */
    if (cur.stepWrong === 2) {
      box.insertAdjacentHTML("beforeend", '<p><button type="button" class="btn" id="stepshow">Show this step</button></p>');
      box.querySelector("#stepshow").onclick = function () { cur.hinted = true; cur.step = n + 1; cur.stepWrong = 0; api.message(""); if (cur.step < q.steps.length) { draw(box, q, cur, api, true); if (api.next) api.next(); } else { draw(box, q, cur, api); api.finish(); } };
    }
    api.message("Not quite. " + note + " Try again."); return null;
  }
  window.SkillSteps = {
    has: has, make: make, draw: draw, check: check, working: working,
    add: function (list) { Object.keys(list).forEach(function (id) { GEN[id] = list[id]; }); },
    ids: function () { return Object.keys(GEN); },
    tools: { pick: pick, r: r, f: f, frac: frac, num: num, choose: choose, capital: capital }
  };
})();
