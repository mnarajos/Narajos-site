/* Maths skills, first level: "One step at a time". One calculation with new values each time, split into steps.
   Finished steps stay on the page as the working. Feedback names the slip behind a typical wrong answer; the slips
   come from AQA reports (docs/GCSE_AQA_ASSESSMENT_EVIDENCE.md). Used by the practice engine in gcse/index.html.
   The finished working is the explanation, so a question needs "why" only for something more.
   A step is {ask, a, unit, line, slips:[[value, feedback]], hint} for a number,
   or {ask, opts, line, hint} for a choice: the correct answer, then three pairs of a wrong answer and its feedback. */
(function () {
  "use strict";
  var AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Ca: 40, Fe: 56 };
  var NAME = { H: "hydrogen", C: "carbon", N: "nitrogen", O: "oxygen", Na: "sodium", Mg: "magnesium", Al: "aluminium", S: "sulfur", Ca: "calcium", Fe: "iron" };
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function r(x) { return +(+x).toPrecision(6); }
  function f(x) { x = r(x); return x >= 10000 ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(x); }
  function frac(a, b) { return "⟦" + a + "|" + b + "⟧"; }
  function num(ask, a, unit, line, slips, hint) { return { ask: ask, a: r(a), unit: unit, line: line, slips: slips.map(function (s) { return [r(s[0]), s[1]]; }), hint: hint }; }
  function choose(ask, opts, line, hint) { return { ask: ask, opts: opts, line: line, hint: hint }; }
  /* Atoms in a formula: element, number inside its bracket, number after its bracket. */
  function atoms(formula) {
    var out = [];
    formula.replace(/_/g, "").replace(/\(([^)]*)\)(\d+)|([A-Z][a-z]?)(\d*)/g, function (all, inside, times, el, n) {
      if (inside) inside.replace(/([A-Z][a-z]?)(\d*)/g, function (x, e, m) { out.push({ el: e, inner: +m || 1, outer: +times }); });
      else out.push({ el: el, inner: +n || 1, outer: 1 });
    });
    return out;
  }
  function mass(list) { return list.reduce(function (t, x) { return t + AR[x.el] * x.inner * x.outer; }, 0); }
  function values(list) { return list.map(function (x) { return x.el; }).filter(function (e, i, all) { return all.indexOf(e) === i; }).map(function (e) { return e + " = " + AR[e]; }).join(", "); }
  function sum(list) { return list.map(function (x) { var n = x.inner * x.outer; return n === 1 ? String(AR[x.el]) : "(" + n + " × " + AR[x.el] + ")"; }).join(" + "); }
  function once(list) { return list.reduce(function (t, x) { return t + AR[x.el]; }, 0); }
  function noBracket(list) { return list.reduce(function (t, x) { return t + AR[x.el] * x.inner; }, 0); }

  var GEN = {
    mr: function () {
      var name = pick(["H_2SO_4", "Na_2CO_3", "Al_2O_3", "Fe_2O_3", "Mg(NO_3)_2", "Ca(NO_3)_2", "Ca(OH)_2", "Al(OH)_3", "Mg(OH)_2"]), list = atoms(name), total = mass(list);
      var steps = list.filter(function (x) { return x.inner * x.outer > 1; }).slice(-2).map(function (x) {
        var n = x.inner * x.outer, slips = [];
        if (x.outer > 1) {
          slips.push([x.inner, "The small " + x.outer + " after the bracket multiplies everything inside the bracket."]);
          if (x.inner > 1) slips.push([x.inner + x.outer, "Multiply " + x.inner + " by " + x.outer + ". Do not add them."]);
        } else slips.push([1, "The small " + n + " after " + x.el + " shows how many atoms there are."]);
        return num("How many " + NAME[x.el] + " atoms are in " + name + "?", n, "", capital(NAME[x.el]) + " atoms: " + (x.outer > 1 && x.inner > 1 ? x.inner + " × " + x.outer + " = " + n : n), slips,
          x.outer > 1 ? "There " + (x.inner === 1 ? "is 1" : "are " + x.inner) + " in each bracket. The small number after the bracket shows how many brackets there are." : "Look at the small number after " + x.el + ".");
      });
      steps.push(num("Add the masses: " + sum(list) + ". What is the M_r?", total, "", "M_r = " + sum(list) + " = " + total,
        [[once(list), "This counts each type of atom once. Multiply by the number of atoms."], [noBracket(list), "Multiply everything inside the bracket by the number after it."]], "Work out each part in brackets first. Then add."));
      return { q: "Calculate the relative formula mass (M_r) of " + name + ". (A_r: " + values(list) + ")", steps: steps };
    },
    conc: function () {
      var c = pick([20, 25, 40, 50, 60]), v = pick([100, 200, 250, 400, 500]), d = r(v / 1000), m = r(c * d);
      return {
        q: "A student dissolves " + m + " g of salt to make " + v + " cm³ of solution. Calculate the concentration in g/dm³.",
        steps: [
          choose("What must you do first?", ["Change " + v + " cm³ into dm³", ["Change " + m + " g into kg", "The unit of the answer is g/dm³, so the mass stays in grams."], ["Multiply " + m + " by " + v, "Concentration is mass divided by volume."], ["Divide " + v + " by " + m, "This is the wrong way round, and the volume is not in dm³ yet."]], "The volume must be in dm³", "Look at the unit in the question: g/dm³. Which unit does not match?"),
          num("Change " + v + " cm³ into dm³.", d, "dm³", "Volume = " + frac(v, 1000) + " = " + d + " dm³", [[v / 100, "Divide by 1000, not by 100."], [v / 10, "Divide by 1000, not by 10."], [v * 1000, "Divide by 1000. One dm³ is larger than one cm³."]], "1 dm³ = 1000 cm³, so divide by 1000."),
          num("Concentration = " + frac("mass", "volume") + ". What is the concentration?", c, "g/dm³", "Concentration = " + frac(m, d) + " = " + c + " g/dm³", [[m * d, "This multiplies. Divide the mass by the volume."], [d / m, "This is the volume divided by the mass. Turn it round."], [m / v, "This uses the volume in cm³. Use " + d + " dm³."]], "Divide " + m + " by " + d + ".")]
      };
    },
    moles: function () {
      var s = pick([["calcium carbonate", "CaCO_3"], ["carbon dioxide", "CO_2"], ["water", "H_2O"], ["magnesium oxide", "MgO"], ["sodium hydroxide", "NaOH"], ["ammonia", "NH_3"], ["methane", "CH_4"]]), list = atoms(s[1]), M = mass(list), n = pick([0.1, 0.2, 0.25, 0.5, 2, 3]), m = r(n * M);
      var slips = once(list) === M ? [] : [[once(list), "This counts each type of atom once. Look at the small number in the formula."]];
      return {
        q: "Calculate the number of moles in " + m + " g of " + s[0] + ", " + s[1] + ". (A_r: " + values(list) + ")",
        steps: [
          num("First, work out the M_r of " + s[1] + ".", M, "", "M_r = " + sum(list) + " = " + M, slips, "Add the A_r of every atom in the formula."),
          choose("Which calculation gives the number of moles?", [frac(m, M), [frac(M, m), "This is the wrong way round. Divide the mass by the M_r."], [m + " × " + M, "Do not multiply. Divide the mass by the M_r."], [Math.max(m, M) + " − " + Math.min(m, M), "Do not subtract. Divide the mass by the M_r."]], "Moles = " + frac("mass", "M_r"), M + " g is one mole. Do you have more or less than one mole?"),
          num("How many moles is this?", n, "mol", "Moles = " + frac(m, M) + " = " + n + " mol", [[M / m, "This is " + M + " divided by " + m + ". Turn it round."], [m * M, "Do not multiply. Divide " + m + " by " + M + "."]], "Divide " + m + " by " + M + ".")]
      };
    },
    rmass: function () {
      /* equation, reactant, its relative mass, number in front, product, its relative mass, number in front */
      var e = pick([["N_2 + 3H_2 → 2NH_3", "nitrogen", 28, 1, "ammonia", 17, 2], ["Fe_2O_3 + 3CO → 2Fe + 3CO_2", "iron oxide", 160, 1, "iron", 56, 2], ["CH_4 + 2O_2 → CO_2 + 2H_2O", "methane", 16, 1, "water", 18, 2], ["2H_2 + O_2 → 2H_2O", "oxygen", 32, 1, "water", 18, 2], ["4Al + 3O_2 → 2Al_2O_3", "aluminium", 27, 4, "aluminium oxide", 102, 2], ["CaCO_3 → CaO + CO_2", "calcium carbonate", 100, 1, "calcium oxide", 56, 1]]);
      var n = pick([0.1, 0.2, 0.5, 2]), mA = r(n * e[2]), nB = r(n * e[6] / e[3]), mB = r(nB * e[5]), k = r(e[6] / e[3]);
      var ratio = k === 1 ? "1 mole of " + e[1] + " makes 1 mole of " + e[4] : k === 2 ? "1 mole of " + e[1] + " makes 2 moles of " + e[4] : "2 moles of " + e[1] + " make 1 mole of " + e[4];
      return {
        q: e[0] + ". Calculate the mass of " + e[4] + " made from " + mA + " g of " + e[1] + ". (Relative masses: " + e[1] + " = " + e[2] + ", " + e[4] + " = " + e[5] + ")",
        steps: [
          num("How many moles is " + mA + " g of " + e[1] + "?", n, "mol", "Moles of " + e[1] + " = " + frac(mA, e[2]) + " = " + n + " mol", [[e[2] / mA, "This is the wrong way round. Divide the mass by the relative mass."], [mA * e[2], "Do not multiply. Divide the mass by the relative mass."]], "Moles = mass divided by relative mass."),
          num("Use the numbers in front of the formulae. How many moles of " + e[4] + " does this make?", nB, "mol", "The ratio is " + (k === 0.5 ? "2 : 1" : "1 : " + k) + ", so moles of " + e[4] + " = " + nB + " mol", k === 1 ? [[n * 2, "The ratio is 1 to 1. The number of moles stays the same."]] : [[n, "The ratio is not 1 to 1. Look at the numbers in front of the formulae."], [n / k, k === 2 ? "Multiply by 2. Do not divide." : "Divide by 2. Do not multiply."]], "In this equation, " + ratio + "."),
          num("Change " + nB + " mol of " + e[4] + " into a mass.", mB, "g", "Mass = " + nB + " × " + e[5] + " = " + mB + " g", [[e[5] / nB, "Do not divide. Mass = moles × relative mass."], [nB * e[5] * e[6], "You used the ratio in the last step. Use " + nB + " × " + e[5] + "."], [n * e[5], "Use the moles of " + e[4] + ", " + nB + " mol."]], "Mass = moles × relative mass.")]
      };
    },
    pct: function () {
      var s = pick([2.4, 2.5, 3.2, 4, 4.5, 5]), p = pick([-20, -15, -10, -5, 5, 10, 15, 20]), e = r(s * (1 + p / 100)), up = p > 0, d = r(Math.abs(e - s)), a = Math.abs(p), wrong = d / e * 100;
      var S = s.toFixed(2), E = e.toFixed(2), D = d.toFixed(2);
      if (Math.abs(+E - e) > 1e-9) return GEN.pct();
      return {
        q: "A potato cylinder has a mass of " + S + " g. After one hour in a sugar solution, its mass is " + E + " g. Calculate the percentage " + (up ? "increase" : "decrease") + " in mass.",
        steps: [
          num("What is the change in mass?", d, "g", "Change = " + (up ? E + " − " + S : S + " − " + E) + " = " + D + " g", [[s + e, "Do not add. Find the difference between the two masses."]], "Subtract the smaller mass from the larger mass."),
          choose("Which mass do you divide by?", ["The initial mass, " + S + " g", ["The final mass, " + E + " g", "A percentage change is always compared with the mass at the start."], ["The mean mass, " + r((s + e) / 2).toFixed(2) + " g", "A percentage change is always compared with the mass at the start."], ["The change in mass, " + D + " g", "The change goes on the top of the fraction."]], "Divide by the initial mass", "The change is compared with the mass at the start."),
          num("Calculate the percentage " + (up ? "increase" : "decrease") + ".", a, "%", "Percentage " + (up ? "increase" : "decrease") + " = " + frac(D, S) + " × 100% = " + a + "%", [[d / s, "Multiply by 100 to give a percentage."], [wrong, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 10) / 10, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 100) / 100, "This divides by the final mass. Divide by " + S + "."]], "Divide " + D + " by " + S + ". Then multiply by 100.")],
        why: "The mass " + (up ? "increased because water moved into" : "decreased because water moved out of") + " the cells by osmosis."
      };
    },
    density: function () {
      var x = pick([["An aluminium block", 2.7], ["A steel block", 7.8], ["A copper block", 8.9], ["A block of wood", 0.6], ["A plastic block", 1.2]]), rho = x[1], v = pick([50, 100, 200, 500]), g = r(rho * v), kg = r(g / 1000);
      return {
        q: x[0] + " has a mass of " + kg + " kg and a volume of " + v + " cm³. Calculate its density in g/cm³.",
        steps: [
          num("The answer must be in g/cm³. Change " + kg + " kg into grams.", g, "g", "Mass = " + kg + " × 1000 = " + f(g) + " g", [[g / 10, "There are 1000 g in 1 kg, not 100 g."], [kg / 1000, "Multiply by 1000. A gram is smaller than a kilogram."]], "1 kg = 1000 g."),
          choose("Which calculation gives the density?", [frac(f(g), v), [frac(v, f(g)), "This is the wrong way round. Density is mass divided by volume."], [f(g) + " × " + v, "Do not multiply. Density is mass divided by volume."], [f(Math.max(g, v)) + " − " + f(Math.min(g, v)), "Do not subtract. Density is mass divided by volume."]], "Density = " + frac("mass", "volume"), "The unit g/cm³ tells you: grams divided by cm³."),
          num("What is the density?", rho, "g/cm³", "Density = " + frac(f(g), v) + " = " + rho + " g/cm³", [[v / g, "This is the volume divided by the mass. Turn it round."], [Math.round(v / g * 100) / 100, "This is the volume divided by the mass. Turn it round."], [kg / v, "This uses the mass in kilograms. Use " + f(g) + " g."]], "Divide " + f(g) + " by " + v + ".")]
      };
    },
    eff: function () {
      var T = pick([200, 400, 500, 800, 2000]), p = pick([15, 20, 30, 35, 40, 60, 70, 75, 80]), u = r(T * p / 100), kJ = r(T / 1000);
      return {
        q: pick(["A motor", "A lamp", "A heater", "A pump"]) + " is supplied with " + kJ + " kJ of energy. It usefully transfers " + f(u) + " J. Calculate its efficiency as a percentage.",
        steps: [
          num("The units must match. Change " + kJ + " kJ into joules.", T, "J", "Total input = " + kJ + " × 1000 = " + f(T) + " J", [[T / 10, "There are 1000 J in 1 kJ, not 100 J."], [kJ / 1000, "Multiply by 1000. A joule is smaller than a kilojoule."]], "1 kJ = 1000 J."),
          choose("Which calculation gives the efficiency?", [frac(f(u), f(T)), [frac(f(T), f(u)), "This is the wrong way round. An efficiency is never more than 1."], [f(T) + " − " + f(u), "This is the wasted energy."], [f(u) + " × " + f(T), "Do not multiply. Divide the useful energy by the total energy."]], "Efficiency = " + frac("useful output energy transfer", "total input energy transfer"), "Useful goes on the top. Total goes on the bottom."),
          num("What is the efficiency as a percentage?", p, "%", "Efficiency = " + frac(f(u), f(T)) + " × 100% = " + p + "%", [[p / 100, "This is correct as a decimal. Multiply by 100 to give a percentage."], [100 - p, "This is the percentage that is wasted."]], "Divide " + f(u) + " by " + f(T) + ". Then multiply by 100.")]
      };
    }
  };
  function capital(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function same(a, b) { return Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 1e-6); }
  function make(id) {
    var q = GEN[id](); q.t = "steps"; q.a = q.steps[q.steps.length - 1].a;
    /* A slip that happens to equal the right answer is never listed as a slip. */
    q.steps.forEach(function (s) { if (s.slips) s.slips = s.slips.filter(function (x) { return !same(x[0], s.a); }); });
    return q;
  }
  function has(id) { return Object.prototype.hasOwnProperty.call(GEN, id); }
  function working(q, n, fmt) { return n ? '<ol class="stepwork">' + q.steps.slice(0, n).map(function (s) { return "<li>" + fmt(s.line) + "</li>"; }).join("") + "</ol>" : ""; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  /* api: {fmt, options, say} from the page. cur is the state of the question on screen. */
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
      ok = Math.abs(read.value - s.a) <= Math.max(1e-9, Math.abs(s.a) * 0.001);
      if (!ok) { s.slips.some(function (x) { if (same(read.value, x[0])) { note = x[1]; return true; } }); if (!note) note = s.hint; }
    }
    if (ok) {
      cur.step = n + 1; cur.stepWrong = 0; api.message("");
      if (cur.step === q.steps.length) { draw(box, q, cur, api); return { ok: true }; }
      draw(box, q, cur, api, true); api.say("Correct. Step " + (n + 2) + " of " + q.steps.length + "."); return null;
    }
    cur.stepWrong = (cur.stepWrong || 0) + 1;
    /* After two wrong tries nobody is stuck: the step can be shown. The question then counts as answered with help. */
    if (cur.stepWrong === 2) {
      box.insertAdjacentHTML("beforeend", '<p><button type="button" class="btn" id="stepshow">Show this step</button></p>');
      box.querySelector("#stepshow").onclick = function () { cur.hinted = true; cur.step = n + 1; cur.stepWrong = 0; api.message(""); if (cur.step < q.steps.length) draw(box, q, cur, api, true); else { draw(box, q, cur, api); api.finish(); } };
    }
    api.message("Not quite. " + note + " Try again."); return null;
  }
  window.GcseSkillSteps = { has: has, make: make, draw: draw, check: check, working: working, ids: Object.keys(GEN) };
})();
