/* The GCSE questions for "One step at a time", the first level of a maths skill (engine: assets/skill-steps.js).
   Skills with several stages or a change of unit have it; one-step skills such as weight do not need it.
   The slips come from AQA reports: docs/GCSE_AQA_ASSESSMENT_EVIDENCE.md. */
(function () {
  "use strict";
  var T = window.SkillSteps.tools, pick = T.pick, r = T.r, f = T.f, frac = T.frac, num = T.num, choose = T.choose, capital = T.capital;
  var AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Ca: 40, Fe: 56 };
  var NAME = { H: "hydrogen", C: "carbon", N: "nitrogen", O: "oxygen", Na: "sodium", Mg: "magnesium", Al: "aluminium", S: "sulfur", Ca: "calcium", Fe: "iron" };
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

  /* Skills that use an equation follow the order taught in class: equation, rearrange, units, numbers in, answer.
     The first step: which equation? The finished line also gives it in symbols. */
  function equation(words, symbols, wrong, hint) {
    return choose("Start with the equation. Which one do you need?", [words].concat(wrong), capital(words) + (symbols ? " (" + symbols.replace(/ /g, "\u00a0") + ")" : ""), hint);
  }
  function put(opts, line, hint) { return choose("Put the numbers into the equation.", opts, line, hint); }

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
          equation("concentration = " + frac("mass", "volume"), "", [["concentration = " + frac("volume", "mass"), "This is upside down. The unit g/dm³ tells you: grams divided by dm³."], ["concentration = mass × volume", "Do not multiply. The unit g/dm³ tells you: grams divided by dm³."], ["concentration = " + frac("mass", "relative formula mass"), "This gives the number of moles."]], "The unit is g/dm³: grams divided by dm³."),
          num("Check the units. Change " + v + " cm³ into dm³.", d, "dm³", "Volume = " + frac(v, 1000) + " = " + d + " dm³", [[v / 100, "Divide by 1000, not by 100."], [v / 10, "Divide by 1000, not by 10."], [v * 1000, "Divide by 1000. One dm³ is larger than one cm³."]], "1 dm³ = 1000 cm³, so divide by 1000."),
          put([frac(m, d), [frac(d, m), "This is upside down. The mass goes on the top."], [frac(m, v), "This uses the volume in cm³. Use dm³."], [m + " × " + d, "Do not multiply. The equation divides."]], "Concentration = " + frac(m, d), "Mass goes on the top. Use the volume in dm³."),
          num("What is the concentration?", c, "g/dm³", "Concentration = " + c + " g/dm³", [[m * d, "Do not multiply. Divide " + m + " by " + d + "."], [d / m, "This is upside down. Divide " + m + " by " + d + "."], [m / v, "This uses the volume in cm³. Use " + d + " dm³."]], "Divide " + m + " by " + d + ".")]
      };
    },
    moles: function () {
      var s = pick([["calcium carbonate", "CaCO_3"], ["carbon dioxide", "CO_2"], ["water", "H_2O"], ["magnesium oxide", "MgO"], ["sodium hydroxide", "NaOH"], ["ammonia", "NH_3"], ["methane", "CH_4"]]), list = atoms(s[1]), M = mass(list), n = pick([0.1, 0.2, 0.25, 0.5, 2, 3]), m = r(n * M);
      var slips = once(list) === M ? [] : [[once(list), "This counts each type of atom once. Look at the small number in the formula."]];
      return {
        q: "Calculate the number of moles in " + m + " g of " + s[0] + ", " + s[1] + ". (A_r: " + values(list) + ")",
        steps: [
          equation("number of moles = " + frac("mass", "relative formula mass"), "", [["number of moles = " + frac("relative formula mass", "mass"), "This is upside down. Divide the mass by the M_r."], ["number of moles = mass × relative formula mass", "Do not multiply. Divide the mass by the M_r."], ["number of moles = " + frac("mass", "volume"), "This gives the concentration."]], "The mass of one mole is the M_r in grams."),
          num("Work out the M_r of " + s[1] + ".", M, "", "M_r = " + sum(list) + " = " + M, slips, "Add the A_r of every atom in the formula."),
          put([frac(m, M), [frac(M, m), "This is upside down. The mass goes on the top."], [m + " × " + M, "Do not multiply. The equation divides."], [Math.max(m, M) + " − " + Math.min(m, M), "Do not subtract. The equation divides."]], "Number of moles = " + frac(m, M), "The mass from the question goes on the top."),
          num("How many moles is this?", n, "mol", "Number of moles = " + n + " mol", [[M / m, "This is upside down. Divide " + m + " by " + M + "."], [m * M, "Do not multiply. Divide " + m + " by " + M + "."]], "Divide " + m + " by " + M + ".")]
      };
    },
    pmass: function () {
      var e = pick([["CaCO_3", "O"], ["CaCO_3", "C"], ["Fe_2O_3", "Fe"], ["Fe_2O_3", "O"], ["SO_3", "O"], ["CH_4", "H"], ["C_2H_6", "C"], ["SO_2", "O"], ["NH_4NO_3", "O"], ["NH_4NO_3", "N"]]), list = atoms(e[0]), total = mass(list), A = AR[e[1]], el = NAME[e[1]];
      var n = list.reduce(function (t, x) { return t + (x.el === e[1] ? x.inner * x.outer : 0); }, 0), part = n * A, a = r(part / total * 100), word = "percentage by mass", top = A + " × " + n, wrong = [];
      if (n > 1) wrong.push([frac(A + " × 1", total) + " × 100%", "The formula shows " + n + " " + el + " atoms."]); else wrong.push([frac(A + " × 3", total) + " × 100%", "The formula shows only 1 " + el + " atom."]);
      return {
        q: "Calculate the percentage by mass of " + el + " in " + e[0] + ". (A_r: " + values(list) + ")",
        steps: [
          equation(word + " = " + frac("Aᵣ × number of atoms", "Mᵣ") + " × 100%", "", [[word + " = " + frac("Mᵣ", "Aᵣ × number of atoms") + " × 100%", "This is upside down. The whole compound goes on the bottom."], [word + " = " + frac("number of atoms", "total number of atoms") + " × 100%", "This compares numbers of atoms. The question is about mass."], [word + " = Aᵣ × number of atoms", "Compare this with the whole compound. Divide by the relative formula mass."]], "Compare the mass from one element with the mass of the whole compound."),
          num("What is the relative formula mass (M_r) of " + e[0] + "?", total, "", "M_r = " + sum(list) + " = " + total, once(list) === total ? [] : [[once(list), "This counts each type of atom once. Multiply by the number of atoms."]], "Multiply each relative atomic mass by the number of atoms. Then add."),
          put([frac(top, total) + " × 100%"].concat(wrong, [[frac(total, top) + " × 100%", "This is upside down. The relative formula mass goes on the bottom."], [top + " × 100%", "Divide by the relative formula mass too."]]), capital(word) + " = " + frac(top, total) + " × 100%", "There " + (n > 1 ? "are " + n + " " + el + " atoms" : "is 1 " + el + " atom") + " in the formula."),
          num("Calculate the percentage by mass.", a, "%", capital(word) + " = " + a + "%", [[r(part / total), "Multiply by 100 to give a percentage."]].concat(n > 1 ? [[r(A / total * 100), "This is for one atom. The formula shows " + n + "."]] : []), "Work out " + top + ". Divide by " + total + ". Then multiply by 100.")],
        why: "The rest of the mass, " + r(100 - a) + "%, comes from the other element" + (values(list).split(",").length > 2 ? "s" : "") + " in the compound."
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
          num("Moles = " + frac("mass", "relative mass") + ". How many moles is " + mA + " g of " + e[1] + "?", n, "mol", "Moles of " + e[1] + " = " + frac("mass", "relative mass") + " = " + frac(mA, e[2]) + " = " + n + " mol", [[e[2] / mA, "This is the wrong way round. Divide the mass by the relative mass."], [mA * e[2], "Do not multiply. Divide the mass by the relative mass."]], "Moles = mass divided by relative mass."),
          num("Use the numbers in front of the formulae. How many moles of " + e[4] + " does this make?", nB, "mol", "The ratio is " + (k === 0.5 ? "2 : 1" : "1 : " + k) + ", so moles of " + e[4] + " = " + nB + " mol", k === 1 ? [[n * 2, "The ratio is 1 to 1. The number of moles stays the same."]] : [[n, "The ratio is not 1 to 1. Look at the numbers in front of the formulae."], [n / k, k === 2 ? "Multiply by 2. Do not divide." : "Divide by 2. Do not multiply."]], "In this equation, " + ratio + "."),
          num("Rearrange the equation: mass = moles × relative mass. What is the mass of " + nB + " mol of " + e[4] + "?", mB, "g", "Mass = moles × relative mass = " + nB + " × " + e[5] + " = " + mB + " g", [[e[5] / nB, "Do not divide. Mass = moles × relative mass."], [nB * e[5] * e[6], "You used the ratio in the last step. Use " + nB + " × " + e[5] + "."], [n * e[5], "Use the moles of " + e[4] + ", " + nB + " mol."]], "Mass = moles × relative mass.")]
      };
    },
    pct: function () {
      var s = pick([2.4, 2.5, 3.2, 4, 4.5, 5]), p = pick([-20, -15, -10, -5, 5, 10, 15, 20]), e = r(s * (1 + p / 100)), up = p > 0, d = r(Math.abs(e - s)), a = Math.abs(p), wrong = d / e * 100;
      var S = s.toFixed(2), E = e.toFixed(2), D = d.toFixed(2), word = "percentage " + (up ? "increase" : "decrease");
      if (Math.abs(+E - e) > 1e-9) return GEN.pct();
      return {
        q: "A potato cylinder has a mass of " + S + " g. After one hour in a sugar solution, its mass is " + E + " g. Calculate the percentage " + (up ? "increase" : "decrease") + " in mass.",
        steps: [
          equation(word + " = " + frac("change in mass", "initial mass") + " × 100%", "", [[word + " = " + frac("change in mass", "final mass") + " × 100%", "A percentage change is always compared with the mass at the start."], [word + " = " + frac("initial mass", "change in mass") + " × 100%", "This is upside down. The change goes on the top."], [word + " = change in mass × 100%", "Divide by the initial mass too."]], "The change is compared with the mass at the start."),
          num("What is the change in mass?", d, "g", "Change = " + (up ? E + " − " + S : S + " − " + E) + " = " + D + " g", [[s + e, "Do not add. Find the difference between the two masses."]], "Subtract the smaller mass from the larger mass."),
          put([frac(D, S) + " × 100%", [frac(D, E) + " × 100%", "This divides by the final mass. Divide by the mass at the start."], [frac(S, D) + " × 100%", "This is upside down. The change goes on the top."], [frac(E, S) + " × 100%", "The change in mass goes on the top, not the final mass."]], capital(word) + " = " + frac(D, S) + " × 100%", "The change goes on the top. The mass at the start goes on the bottom."),
          num("Calculate the percentage " + (up ? "increase" : "decrease") + ".", a, "%", capital(word) + " = " + a + "%", [[d / s, "Multiply by 100 to give a percentage."], [wrong, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 10) / 10, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 100) / 100, "This divides by the final mass. Divide by " + S + "."]], "Divide " + D + " by " + S + ". Then multiply by 100.")],
        why: "The mass " + (up ? "increased because water moved into" : "decreased because water moved out of") + " the cells by osmosis."
      };
    },
    density: function () {
      var x = pick([["An aluminium block", 2.7], ["A steel block", 7.8], ["A copper block", 8.9], ["A block of wood", 0.6], ["A plastic block", 1.2]]), rho = x[1], v = pick([50, 100, 200, 500]), g = r(rho * v), kg = r(g / 1000);
      return {
        q: x[0] + " has a mass of " + kg + " kg and a volume of " + v + " cm³. Calculate its density in g/cm³.",
        steps: [
          equation("density = " + frac("mass", "volume"), "", [["density = " + frac("volume", "mass"), "This is upside down. The unit g/cm³ tells you: grams divided by cm³."], ["density = mass × volume", "Do not multiply. The unit g/cm³ tells you: grams divided by cm³."], ["density = " + frac("force", "area"), "This is the equation for pressure."]], "The unit is g/cm³: grams divided by cm³."),
          num("Check the units. The answer must be in g/cm³. Change " + kg + " kg into grams.", g, "g", "Mass = " + kg + " × 1000 = " + f(g) + " g", [[g / 10, "There are 1000 g in 1 kg, not 100 g."], [kg / 1000, "Multiply by 1000. A gram is smaller than a kilogram."]], "1 kg = 1000 g."),
          put([frac(f(g), v), [frac(v, f(g)), "This is upside down. The mass goes on the top."], [frac(kg, v), "This uses the mass in kilograms. Use grams."], [f(g) + " × " + v, "Do not multiply. The equation divides."]], "Density = " + frac(f(g), v), "Mass goes on the top. Use grams."),
          num("What is the density?", rho, "g/cm³", "Density = " + rho + " g/cm³", [[v / g, "This is upside down. Divide " + f(g) + " by " + v + "."], [kg / v, "This uses the mass in kilograms. Use " + f(g) + " g."]], "Divide " + f(g) + " by " + v + ".")]
      };
    },
    eff: function () {
      var T = pick([200, 400, 500, 800, 2000]), p = pick([15, 20, 30, 35, 40, 60, 70, 75, 80]), u = r(T * p / 100), kJ = r(T / 1000), top = "useful output energy transfer", low = "total input energy transfer";
      return {
        q: pick(["A motor", "A lamp", "A heater", "A pump"]) + " is supplied with " + kJ + " kJ of energy. It usefully transfers " + f(u) + " J. Calculate its efficiency as a percentage.",
        steps: [
          equation("efficiency = " + frac(top, low), "", [["efficiency = " + frac(low, top), "This is upside down. An efficiency is never more than 1."], ["efficiency = " + low + " − " + top, "This gives the wasted energy."], ["efficiency = " + top + " × " + low, "Do not multiply. Divide the useful energy by the total energy."]], "Useful goes on the top. Total goes on the bottom."),
          num("Check the units. Change " + kJ + " kJ into joules.", T, "J", "Total input = " + kJ + " × 1000 = " + f(T) + " J", [[T / 10, "There are 1000 J in 1 kJ, not 100 J."], [kJ / 1000, "Multiply by 1000. A joule is smaller than a kilojoule."]], "1 kJ = 1000 J."),
          put([frac(f(u), f(T)), [frac(f(T), f(u)), "This is upside down. The useful energy goes on the top."], [frac(f(u), kJ), "The units do not match. Use joules for both."], [f(T) + " − " + f(u), "This gives the wasted energy."]], "Efficiency = " + frac(f(u), f(T)) + " = " + p / 100, "Useful goes on the top. Use joules for both."),
          num("What is the efficiency as a percentage?", p, "%", "Percentage efficiency = " + p / 100 + " × 100% = " + p + "%", [[p / 100, "This is correct as a decimal. Multiply by 100 to give a percentage."], [100 - p, "This is the percentage that is wasted."]], "Divide " + f(u) + " by " + f(T) + ". Then multiply by 100.")]
      };
    },
    sav: function () {
      var n = pick([2, 3, 4, 5]), a = n * n, S = 6 * a, V = a * n;
      return {
        q: "A cube has sides of " + n + " cm. Calculate its surface area to volume ratio in the form ? : 1.",
        steps: [
          num("What is the area of one face?", a, "cm²", "Area of one face = " + n + " × " + n + " = " + a + " cm²", [[4 * n, "This adds the four sides. Area is side × side."], [2 * n, "Area is side × side, not side + side."]], "Each face is a square. Area = side × side."),
          num("What is the total surface area of the cube?", S, "cm²", "Surface area = 6 × " + a + " = " + S + " cm²", [[4 * a, "A cube has 6 faces, not 4. Count the top and the bottom."], [a, "This is only one face. A cube has 6 faces."]], "A cube has 6 faces."),
          num("What is the volume of the cube?", V, "cm³", "Volume = " + n + " × " + n + " × " + n + " = " + V + " cm³", [[3 * n, "Multiply the three sides. Do not add them."], [a, "This is the area of one face. Multiply by the side again."]], "Volume = side × side × side."),
          num("Divide the surface area by the volume. What is the ratio, ? : 1?", S / V, ": 1", "Surface area to volume ratio = " + frac(S, V) + " : 1 = " + r(S / V) + " : 1", [[V / S, "This is the volume divided by the surface area. Turn it round."], [Math.round(V / S * 100) / 100, "This is the volume divided by the surface area. Turn it round."]], "Divide " + S + " by " + V + ".")]
      };
    },
    ram: function () {
      var m = pick([10, 20, 24, 35, 63, 69, 79]), p = pick([20, 25, 30, 40, 60, 70, 75, 80, 90]), o = 100 - p, A = m * p, B = (m + 2) * o, a = r((A + B) / 100);
      return {
        q: "Element X has two isotopes. " + p + "% of its atoms have mass number " + m + " and " + o + "% have mass number " + (m + 2) + ". Calculate the relative atomic mass of X to 1 decimal place.",
        steps: [
          num("First isotope: multiply its mass number by its percentage.", A, "", m + " × " + p + " = " + f(A), [[m + p, "Multiply. Do not add."], [m * p / 100, "Do not divide by 100 yet. That is the last step."]], "Mass number " + m + ", percentage " + p + "."),
          num("Second isotope: multiply its mass number by its percentage.", B, "", (m + 2) + " × " + o + " = " + f(B), [[(m + 2) * p, "This uses the percentage of the first isotope. Use " + o + "."], [m * o, "This uses the mass number of the first isotope. Use " + (m + 2) + "."], [(m + 2) * o / 100, "Do not divide by 100 yet. That is the last step."]], "Mass number " + (m + 2) + ", percentage " + o + "."),
          num("Add the two answers, then divide by 100. What is the relative atomic mass?", a, "", "Relative atomic mass = " + frac(f(A) + " + " + f(B), 100) + " = " + a.toFixed(1), [[(A + B) / 2, "Divide by 100, because the percentages add up to 100."], [A + B, "Now divide by 100."], [m + 1, "This is the mean of the two mass numbers. There is not the same amount of each isotope."]], "Add " + f(A) + " and " + f(B) + " first. Then divide by 100.", 0.051)]
      };
    },
    rate: function () {
      var t = pick([1, 2, 3, 5]), s = t * 60, rate = pick([0.005, 0.01, 0.02, 0.03]), loss = r(rate * s), a = pick([120, 150, 200]), b = r(a - loss);
      return {
        q: "A flask of reacting chemicals has a mass of " + a.toFixed(2) + " g at the start. After " + t + (t === 1 ? " minute" : " minutes") + ", its mass is " + b.toFixed(2) + " g. Calculate the mean rate of reaction in g/s.",
        steps: [
          equation("mean rate = " + frac("mass of reactant used or product formed", "time taken"), "", [["mean rate = " + frac("time taken", "mass of reactant used or product formed"), "This is upside down. The unit g/s tells you: grams divided by seconds."], ["mean rate = mass of product formed × time taken", "Do not multiply. The unit g/s tells you: grams divided by seconds."], ["mean rate = mass of product formed − time taken", "Do not subtract. The unit g/s tells you: grams divided by seconds."]], "The unit is g/s: grams divided by seconds."),
          num("The mass falls because a gas escapes. What mass of gas was formed?", loss, "g", "Mass of gas = " + a.toFixed(2) + " − " + b.toFixed(2) + " = " + loss.toFixed(2) + " g", [[a + b, "Do not add. Find the difference between the two masses."]], "Subtract the final mass from the initial mass."),
          num("Check the units. The rate must be in g/s. Change " + t + (t === 1 ? " minute" : " minutes") + " into seconds.", s, "s", "Time = " + t + " × 60 = " + s + " s", [[t * 100, "There are 60 seconds in a minute, not 100."], [t / 60, "Multiply by 60. There are 60 seconds in each minute."]], "1 minute = 60 s."),
          put([frac(loss.toFixed(2), s), [frac(s, loss.toFixed(2)), "This is upside down. The mass goes on the top."], [frac(loss.toFixed(2), t), "This uses the time in minutes. Use seconds."], [frac(b.toFixed(2), s), "Use the mass of gas formed, not the mass at the end."]], "Mean rate = " + frac(loss.toFixed(2), s), "The mass of gas goes on the top. Use the time in seconds."),
          num("What is the mean rate?", rate, "g/s", "Mean rate = " + rate + " g/s", [[s / loss, "This is upside down. Divide " + loss.toFixed(2) + " by " + s + "."], [loss / t, "This uses the time in minutes. Use " + s + " s."]], "Divide " + loss.toFixed(2) + " by " + s + ".")]
      };
    },
    ke: function () {
      var g = pick([200, 400, 500, 800]), m = g / 1000, v = pick([3, 4, 5, 6, 8, 10]), v2 = v * v, E = r(0.5 * m * v2);
      return {
        q: "A ball has a mass of " + g + " g and moves at " + v + " m/s. Calculate its kinetic energy.",
        steps: [
          equation("kinetic energy = 0.5 × mass × speed^2", "E_k = ½ m v^2", [["kinetic energy = 0.5 × mass × speed", "The speed must be squared."], ["kinetic energy = mass × speed^2", "Multiply by 0.5 as well."], ["kinetic energy = mass × speed", "Mass × velocity gives the momentum."]], "Look for the equation with 0.5 and a square in it."),
          num("Check the units. Change " + g + " g into kg.", m, "kg", "Mass = " + frac(g, 1000) + " = " + m + " kg", [[g / 100, "Divide by 1000, not by 100."], [g * 1000, "Divide by 1000. A kilogram is larger than a gram."]], "1 kg = 1000 g."),
          put(["0.5 × " + m + " × " + v + "^2", ["0.5 × " + g + " × " + v + "^2", "This uses the mass in grams. Use kilograms."], ["0.5 × " + m + " × " + v, "The speed must be squared."], ["(0.5 × " + m + " × " + v + ")^2", "Square only the speed."]], "Kinetic energy = 0.5 × " + m + " × " + v + "^2", "Use the mass in kilograms. Square only the speed."),
          num("Square the speed first. What is " + v + "^2?", v2, "", "Speed^2 = " + v + " × " + v + " = " + v2, [[2 * v, "Squaring is not doubling. Multiply " + v + " by " + v + "."]], "Multiply " + v + " by " + v + "."),
          num("Now multiply the three numbers. What is the kinetic energy?", E, "J", "Kinetic energy = 0.5 × " + m + " × " + v2 + " = " + E + " J", [[m * v2, "Multiply by 0.5 as well."], [0.5 * m * v, "Use the speed squared, " + v2 + "."], [0.5 * g * v2, "This uses the mass in grams. Use " + m + " kg."], [Math.pow(0.5 * m * v, 2), "Only the speed is squared. Use 0.5 × " + m + " × " + v2 + "."]], "0.5 × " + m + " × " + v2 + ".")]
      };
    },
    epe: function () {
      var k = pick([20, 50, 100, 200, 400]), cm = pick([10, 20, 30, 40, 50]), e = cm / 100, e2 = r(e * e), E = r(0.5 * k * e2);
      return {
        q: "A spring has a spring constant of " + k + " N/m. It is stretched by " + cm + " cm. Calculate the elastic potential energy stored.",
        steps: [
          equation("elastic potential energy = 0.5 × spring constant × extension^2", "E_e = ½ k e^2", [["elastic potential energy = 0.5 × spring constant × extension", "The extension must be squared."], ["elastic potential energy = spring constant × extension^2", "Multiply by 0.5 as well."], ["elastic potential energy = spring constant × extension", "Spring constant × extension gives the force."]], "Look for the equation with 0.5 and a square in it."),
          num("Check the units. The extension must be in metres. Change " + cm + " cm into m.", e, "m", "Extension = " + frac(cm, 100) + " = " + e + " m", [[cm / 1000, "Divide by 100, not by 1000."], [cm * 100, "Divide by 100. A metre is larger than a centimetre."]], "1 m = 100 cm."),
          put(["0.5 × " + k + " × " + e + "^2", ["0.5 × " + k + " × " + cm + "^2", "This uses the extension in centimetres. Use metres."], ["0.5 × " + k + " × " + e, "The extension must be squared."], ["(0.5 × " + k + " × " + e + ")^2", "Square only the extension."]], "Energy = 0.5 × " + k + " × " + e + "^2", "Use the extension in metres. Square only the extension."),
          num("Square the extension first. What is " + e + "^2?", e2, "", "Extension^2 = " + e + " × " + e + " = " + e2, [[2 * e, "Squaring is not doubling. Multiply " + e + " by " + e + "."], [e2 * 10, "Check the decimal point. Use your calculator for " + e + " × " + e + "."]], "Multiply " + e + " by " + e + "."),
          num("Now multiply the three numbers. What is the energy stored?", E, "J", "Energy = 0.5 × " + k + " × " + e2 + " = " + E + " J", [[k * e2, "Multiply by 0.5 as well."], [0.5 * k * e, "Use the extension squared, " + e2 + "."], [0.5 * k * cm * cm, "This uses the extension in centimetres. Use metres."]], "0.5 × " + k + " × " + e2 + ".")]
      };
    },
    power: function () {
      var P = pick([500, 1000, 1500, 2000]), t = pick([2, 3, 5, 10]), s = t * 60, E = P * s, k = E / 1000;
      return {
        q: pick(["A kettle", "A heater", "A motor"]) + " transfers " + k + " kJ of energy in " + t + " minutes. Calculate its power in watts.",
        steps: [
          equation("power = " + frac("energy transferred", "time"), "", [["power = " + frac("time", "energy transferred"), "This is upside down. Power is the energy transferred each second."], ["power = energy transferred × time", "Do not multiply. Power is the energy transferred each second."], ["power = potential difference × current", "The question does not give a potential difference or a current."]], "Power is the energy transferred each second."),
          num("Check the units. Change " + k + " kJ into joules.", E, "J", "Energy = " + k + " × 1000 = " + f(E) + " J", [[k * 100, "There are 1000 J in 1 kJ, not 100 J."], [k / 1000, "Multiply by 1000. A joule is smaller than a kilojoule."]], "1 kJ = 1000 J."),
          num("Check the units. Change " + t + " minutes into seconds.", s, "s", "Time = " + t + " × 60 = " + s + " s", [[t * 100, "There are 60 seconds in a minute, not 100."], [t / 60, "Multiply by 60. There are 60 seconds in each minute."]], "1 minute = 60 s."),
          put([frac(f(E), s), [frac(s, f(E)), "This is upside down. The energy goes on the top."], [frac(k, s), "This uses the energy in kilojoules. Use joules."], [frac(f(E), t), "This uses the time in minutes. Use seconds."]], "Power = " + frac(f(E), s), "Energy goes on the top. Use joules and seconds."),
          num("What is the power?", P, "W", "Power = " + f(P) + " W", [[E * s, "Do not multiply. Divide the energy by the time."], [E / t, "This uses the time in minutes. Use " + s + " s."], [k / s, "This uses the energy in kJ. Use " + f(E) + " J."]], "Divide " + f(E) + " by " + s + ".")]
      };
    },
    halflife: function () {
      var A = pick([80, 160, 400, 800, 1600]), n = pick([2, 3, 4]), T = pick([2, 3, 5, 6, 8]), u = pick(["days", "hours", "years"]), end = A / Math.pow(2, n), list = [A];
      while (list.length <= n) list.push(list[list.length - 1] / 2);
      return {
        q: "The count rate of a radioactive sample falls from " + A + " to " + end + " counts per second in " + n * T + " " + u + ". Calculate its half-life.",
        steps: [
          num("What is the count rate after one half-life?", A / 2, "", "After 1 half-life: " + A + " ÷ 2 = " + A / 2, [[A / 4, "Halve it only once."], [end, "This is the final count rate. Halve " + A + " once."]], "In one half-life, the count rate halves."),
          num("Keep halving. How many half-lives does it take to fall from " + A + " to " + end + "?", n, "", list.join(" → ") + ", which is " + n + " half-lives", [[A / end, "This is " + A + " divided by " + end + ". Count how many times you halve."], [n + 1, "Count the arrows between the numbers, not the numbers."]], "Halve " + A / 2 + ", then halve again. Stop at " + end + ". Count how many times you halved."),
          num(n + " half-lives take " + n * T + " " + u + ". How long is one half-life?", T, u, "Half-life = " + frac(n * T, n) + " = " + T + " " + u, [[n * T / 2, "Divide by the number of half-lives, " + n + "."], [n * n * T, "Do not multiply. Divide the time by the number of half-lives."]], "Divide " + n * T + " by " + n + ".")]
      };
    },
    accel: function () {
      var u = pick([2, 4, 5, 8, 10]), t = pick([4, 5, 8, 10]), a = pick([0.5, 1.5, 2, 3]), d = a * t, v = u + d;
      return {
        q: pick(["A car", "A cyclist", "A train"]) + " speeds up from " + u + " m/s to " + v + " m/s in " + t + " s. Calculate the acceleration.",
        steps: [
          equation("acceleration = " + frac("change in velocity", "time taken"), "", [["acceleration = " + frac("time taken", "change in velocity"), "This is upside down. Acceleration is how much the velocity changes each second."], ["acceleration = change in velocity × time taken", "Do not multiply. Acceleration is how much the velocity changes each second."], ["acceleration = " + frac("distance travelled", "time"), "This gives the speed."]], "Acceleration is how much the velocity changes each second."),
          num("What is the change in velocity?", d, "m/s", "Change in velocity = " + v + " − " + u + " = " + d + " m/s", [[u + v, "Do not add. Find the difference between the two velocities."], [v, "This is the final velocity. Find how much it changed."]], "Subtract the initial velocity from the final velocity."),
          put([frac(d, t), [frac(t, d), "This is upside down. The change in velocity goes on the top."], [frac(v, t), "This uses the final velocity. Use the change in velocity."], [d + " × " + t, "Do not multiply. The equation divides."]], "Acceleration = " + frac(d, t), "The change in velocity goes on the top."),
          num("What is the acceleration?", a, "m/s²", "Acceleration = " + a + " m/s²", [[t / d, "This is the wrong way round. Divide " + d + " by " + t + "."], [v / t, "Use the change in velocity, " + d + " m/s."]], "Divide " + d + " by " + t + ".")]
      };
    },
    shc: function (h) {
      var s = pick([["water", 4200], ["aluminium", 900], ["iron", 450], ["copper", 385], ["oil", 2000]]), c = s[1], m = pick([0.2, 0.5, 0.8, 2]), t1 = pick([15, 18, 20, 22]), d = pick([5, 10, 15, 20, 40]), t2 = t1 + d, E = r(m * c * d), given = " The specific heat capacity of " + s[0] + " is " + f(c) + " J/kg °C. ";
      var eq = equation("energy = mass × specific heat capacity × temperature change", "ΔE = m c Δθ", [["energy = mass × specific latent heat", "This is for a change of state. Here, the temperature changes."], ["energy = power × time", "The question does not give a power or a time."], ["energy = " + frac("mass", "specific heat capacity") + " × temperature change", "Do not divide. The equation multiplies all three."]], "Look for the equation that has a temperature change in it.");
      if (h && Math.random() < 0.6) {
        var kJ = r(E / 1000), bottom = m + " × " + c;
        return {
          q: kJ + " kJ of energy is transferred to " + m + " kg of " + s[0] + "." + given + "Calculate the temperature change.",
          steps: [eq,
            choose("Rearrange the equation to find the temperature change.", ["temperature change = " + frac("energy", "mass × specific heat capacity"), ["temperature change = " + frac("mass × specific heat capacity", "energy"), "This is upside down. Divide both sides by mass × specific heat capacity."], ["temperature change = energy × mass × specific heat capacity", "Mass and specific heat capacity multiply the temperature change, so divide by them."], ["temperature change = " + frac("energy", "mass"), "Divide by the specific heat capacity too."]], "Temperature change = " + frac("energy", "mass × specific heat capacity"), "Divide both sides by mass × specific heat capacity."),
            num("Check the units. Change " + kJ + " kJ into joules.", E, "J", "Energy = " + kJ + " × 1000 = " + f(E) + " J", [[E / 10, "There are 1000 J in 1 kJ, not 100 J."], [kJ / 1000, "Multiply by 1000. A joule is smaller than a kilojoule."]], "1 kJ = 1000 J."),
            choose("Put the numbers into the equation.", [frac(f(E), bottom), [frac(kJ, bottom), "This uses the energy in kilojoules. Use joules."], [frac(bottom, f(E)), "This is upside down. The energy goes on the top."], [frac(f(E), m), "Put the specific heat capacity on the bottom too."]], "Temperature change = " + frac(f(E), bottom), "Energy goes on the top. Mass × specific heat capacity goes on the bottom."),
            num("What is the temperature change?", d, "°C", "Temperature change = " + d + " °C", [[E / m * c, "Work out the bottom first: " + bottom + ". Then divide."], [kJ / (m * c), "This uses the energy in kilojoules. Use " + f(E) + " J."], [m * c / E, "This is upside down. Divide " + f(E) + " by the bottom number."]], "Work out " + bottom + " first. Then divide " + f(E) + " by it.")]
        };
      }
      var g = r(m * 1000);
      return {
        q: f(g) + " g of " + s[0] + " is heated from " + t1 + " °C to " + t2 + " °C." + given + "Calculate the energy transferred.",
        steps: [eq,
          num("Check the units. Change " + f(g) + " g into kg.", m, "kg", "Mass = " + frac(f(g), 1000) + " = " + m + " kg", [[g / 100, "Divide by 1000, not by 100."], [g * 1000, "Divide by 1000. A kilogram is larger than a gram."]], "1 kg = 1000 g, so divide by 1000."),
          num("What is the temperature change?", d, "°C", "Temperature change = " + t2 + " − " + t1 + " = " + d + " °C", [[t2, "This is the final temperature. Find how much it changed."], [t1 + t2, "Do not add. Find the difference between the two temperatures."]], "Subtract the starting temperature from the final temperature."),
          choose("Put the numbers into the equation.", [m + " × " + c + " × " + d, [m + " × " + c + " × " + t2, "This uses the final temperature. Use the temperature change."], [f(g) + " × " + c + " × " + d, "This uses the mass in grams. Use kilograms."], [m + " + " + c + " + " + d, "Do not add. The equation multiplies all three."]], "Energy = " + m + " × " + c + " × " + d, "Use the mass in kilograms and the temperature change."),
          num("What is the energy transferred?", E, "J", "Energy = " + f(E) + " J", [[g * c * d, "This uses the mass in grams. Use " + m + " kg."], [m * c * t2, "This uses the final temperature. Use the change, " + d + " °C."], [m * c, "Multiply by the temperature change too."]], "Multiply " + m + " by " + c + ". Then multiply by " + d + ".")]
      };
    },
    ohm: function (h) {
      var I = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), R = pick([8, 12, 15, 20, 30, 40]), V = r(I * R), mA = r(I * 1000), find = h && Math.random() < 0.6;
      var eq = equation("potential difference = current × resistance", "V = I R", [["power = potential difference × current", "The question is not about power."], ["charge flow = current × time", "The question does not give a time or a charge."], ["potential difference = " + frac("current", "resistance"), "Do not divide. Potential difference is current multiplied by resistance."]], "Look for the equation that has potential difference, current and resistance.");
      var units = num("Check the units. Change " + mA + " mA into amps.", I, "A", "Current = " + frac(mA, 1000) + " = " + I + " A", [[mA / 100, "Divide by 1000, not by 100."], [mA * 1000, "Divide by 1000. An amp is larger than a milliamp."]], "1 A = 1000 mA, so divide by 1000.");
      if (find) return {
        q: "The potential difference across a resistor is " + V + " V. The current in it is " + mA + " mA. Calculate its resistance.",
        steps: [eq,
          choose("Rearrange the equation to find the resistance.", ["resistance = " + frac("potential difference", "current"), ["resistance = " + frac("current", "potential difference"), "This is upside down. Divide both sides by the current."], ["resistance = potential difference × current", "The current multiplies the resistance, so divide by it."], ["resistance = potential difference − current", "Do not subtract. The current multiplies the resistance, so divide by it."]], "Resistance = " + frac("potential difference", "current"), "Divide both sides by the current."),
          units,
          choose("Put the numbers into the equation.", [frac(V, I), [frac(I, V), "This is upside down. The potential difference goes on the top."], [frac(V, mA), "This uses the current in milliamps. Use amps."], [V + " × " + I, "The rearranged equation divides."]], "Resistance = " + frac(V, I), "Potential difference goes on the top. Use the current in amps."),
          num("What is the resistance?", R, "Ω", "Resistance = " + R + " Ω", [[I / V, "This is upside down. Divide " + V + " by " + I + "."], [V * I, "Do not multiply. Divide " + V + " by " + I + "."], [V / mA, "This uses the current in milliamps. Use " + I + " A."]], "Divide " + V + " by " + I + ".")]
      };
      return {
        q: "The current in a " + R + " Ω resistor is " + mA + " mA. Calculate the potential difference across the resistor.",
        steps: [eq, units,
          choose("Put the numbers into the equation.", [I + " × " + R, [mA + " × " + R, "This uses the current in milliamps. Use amps."], [frac(R, I), "Do not divide. The equation multiplies."], [I + " + " + R, "Do not add. The equation multiplies."]], "Potential difference = " + I + " × " + R, "Use the current in amps."),
          num("What is the potential difference?", V, "V", "Potential difference = " + V + " V", [[mA * R, "This uses the current in milliamps. Use " + I + " A."], [R / I, "Do not divide. Multiply " + I + " by " + R + "."], [I / R, "Do not divide. Multiply " + I + " by " + R + "."]], "Multiply " + I + " by " + R + ".")]
      };
    },
    charge: function (h) {
      var I = pick([0.2, 0.3, 0.5, 1.5, 2, 4]), min = pick([2, 3, 4, 5, 10]), t = min * 60, Q = r(I * t), find = h && Math.random() < 0.6;
      var eq = equation("charge flow = current × time", "Q = I t", [["potential difference = current × resistance", "The question does not give a resistance."], ["energy = power × time", "The question is not about energy or power."], ["charge flow = " + frac("current", "time"), "Do not divide. Charge flow is current multiplied by time."]], "Look for the equation that has charge flow, current and time.");
      var units = num("Check the units. Change " + min + " minutes into seconds.", t, "s", "Time = " + min + " × 60 = " + t + " s", [[min * 100, "There are 60 seconds in a minute, not 100."], [min / 60, "Multiply by 60. A second is shorter than a minute."]], "1 minute = 60 s.");
      if (find) return {
        q: "A charge of " + f(Q) + " C flows through a lamp in " + min + " minutes. Calculate the current in the lamp.",
        steps: [eq,
          choose("Rearrange the equation to find the current.", ["current = " + frac("charge flow", "time"), ["current = " + frac("time", "charge flow"), "This is upside down. Divide both sides by the time."], ["current = charge flow × time", "The time multiplies the current, so divide by it."], ["current = charge flow − time", "Do not subtract. The time multiplies the current, so divide by it."]], "Current = " + frac("charge flow", "time"), "Divide both sides by the time."),
          units,
          choose("Put the numbers into the equation.", [frac(f(Q), t), [frac(t, f(Q)), "This is upside down. The charge flow goes on the top."], [frac(f(Q), min), "This uses the time in minutes. Use seconds."], [f(Q) + " × " + t, "The rearranged equation divides."]], "Current = " + frac(f(Q), t), "Charge flow goes on the top. Use the time in seconds."),
          num("What is the current?", I, "A", "Current = " + I + " A", [[Q / min, "This uses the time in minutes. Use " + t + " s."], [t / Q, "This is upside down. Divide " + f(Q) + " by " + t + "."]], "Divide " + f(Q) + " by " + t + ".")]
      };
      return {
        q: "The current in a lamp is " + I + " A. Calculate the charge flow in " + min + " minutes.",
        steps: [eq, units,
          choose("Put the numbers into the equation.", [I + " × " + t, [I + " × " + min, "This uses the time in minutes. Use seconds."], [frac(t, I), "Do not divide. The equation multiplies."], [I + " + " + t, "Do not add. The equation multiplies."]], "Charge flow = " + I + " × " + t, "Use the time in seconds."),
          num("What is the charge flow?", Q, "C", "Charge flow = " + f(Q) + " C", [[I * min, "This uses the time in minutes. Use " + t + " s."], [t / I, "Do not divide. Multiply " + I + " by " + t + "."]], "Multiply " + I + " by " + t + ".")]
      };
    },
    epower: function (h) {
      if (h && Math.random() < 0.5) {
        var kW = pick([0.46, 0.92, 1.15, 2.3, 2.76]), P = r(kW * 1000), i = r(P / 230);
        return {
          q: pick(["A kettle", "A heater", "An oven"]) + " has a power of " + kW + " kW. The potential difference across it is 230 V. Calculate the current in it.",
          steps: [
            equation("power = potential difference × current", "P = V I", [["power = current^2 × resistance", "The question does not give a resistance."], ["potential difference = current × resistance", "The question does not give a resistance."], ["power = " + frac("energy transferred", "time"), "The question does not give an energy or a time."]], "Look for the equation that has power, potential difference and current."),
            choose("Rearrange the equation to find the current.", ["current = " + frac("power", "potential difference"), ["current = " + frac("potential difference", "power"), "This is upside down. Divide both sides by the potential difference."], ["current = power × potential difference", "The potential difference multiplies the current, so divide by it."], ["current = power − potential difference", "Do not subtract. The potential difference multiplies the current, so divide by it."]], "Current = " + frac("power", "potential difference"), "Divide both sides by the potential difference."),
            num("Check the units. Change " + kW + " kW into watts.", P, "W", "Power = " + kW + " × 1000 = " + f(P) + " W", [[P / 10, "There are 1000 W in 1 kW, not 100 W."], [kW / 1000, "Multiply by 1000. A watt is smaller than a kilowatt."]], "1 kW = 1000 W."),
            choose("Put the numbers into the equation.", [frac(f(P), 230), [frac(230, f(P)), "This is upside down. The power goes on the top."], [frac(kW, 230), "This uses the power in kilowatts. Use watts."], [f(P) + " × 230", "The rearranged equation divides."]], "Current = " + frac(f(P), 230), "Power goes on the top. Use watts."),
            num("What is the current?", i, "A", "Current = " + i + " A", [[230 / P, "This is upside down. Divide " + f(P) + " by 230."], [kW / 230, "This uses the power in kilowatts. Use " + f(P) + " W."]], "Divide " + f(P) + " by 230.")]
        };
      }
      var I = pick([0.2, 0.3, 0.4, 0.5]), mA = r(I * 1000), R = pick([10, 20, 50, 100]), sq = r(I * I), p = r(sq * R);
      return {
        q: "The current in a " + R + " Ω resistor is " + mA + " mA. Calculate the power of the resistor.",
        steps: [
          equation("power = current^2 × resistance", "P = I^2 R", [["power = potential difference × current", "The question does not give the potential difference."], ["power = current × resistance", "Current × resistance gives the potential difference. For the power, square the current."], ["power = " + frac("energy transferred", "time"), "The question does not give an energy or a time."]], "Look for the equation that has power, current and resistance."),
          num("Check the units. Change " + mA + " mA into amps.", I, "A", "Current = " + frac(mA, 1000) + " = " + I + " A", [[mA / 100, "Divide by 1000, not by 100."], [mA * 1000, "Divide by 1000. An amp is larger than a milliamp."]], "1 A = 1000 mA, so divide by 1000."),
          choose("Put the numbers into the equation.", [I + "^2 × " + R, [mA + "^2 × " + R, "This uses the current in milliamps. Use amps."], [I + " × " + R, "Square the current."], ["(" + I + " × " + R + ")^2", "Square only the current, not the resistance."]], "Power = " + I + "^2 × " + R, "Use the current in amps. Square only the current."),
          num("Square the current first. What is " + I + "^2?", sq, "", "Current^2 = " + I + " × " + I + " = " + sq, [[I * 2, "Squaring is not doubling. Multiply " + I + " by " + I + "."], [I * I * 10, "Check the decimal point. " + I + " × " + I + " is smaller than " + I + "."]], "Multiply " + I + " by itself."),
          num("Now multiply by the resistance. What is the power?", p, "W", "Power = " + sq + " × " + R + " = " + p + " W", [[I * R, "This uses the current without squaring it. Use " + sq + "."], [(I * R) * (I * R), "Square only the current, not the resistance."], [R / sq, "Do not divide. Multiply " + sq + " by " + R + "."]], "Multiply " + sq + " by " + R + ".")]
      };
    },
    mag: function (h) {
      var A = pick([20, 25, 40, 50, 60, 80]), M = pick([100, 200, 400, 500, 1000]), um = A * M, I = r(um / 1000), find = h && Math.random() < 0.6, top = "size of image", low = "size of real object";
      var eq = equation("magnification = " + frac(top, low), "", [["magnification = " + frac(low, top), "This is upside down. The image is larger, so it goes on the top."], ["magnification = " + top + " × " + low, "Do not multiply. Divide the size of the image by the size of the real object."], ["magnification = " + top + " − " + low, "Do not subtract. Magnification is how many times larger the image is."]], "Magnification is how many times larger the image is than the real object.");
      var units = num((find ? "Check the units. The answer must be in µm." : "Check the units. Both sizes must have the same unit.") + " Change " + I + " mm into µm.", um, "µm", "Size of image = " + I + " × 1000 = " + f(um) + " µm", [[I * 100, "There are 1000 µm in 1 mm, not 100 µm."], [I / 1000, "Multiply by 1000. A micrometre is smaller than a millimetre."]], "1 mm = 1000 µm.");
      if (find) return {
        q: "In an image, a cell is " + I + " mm long. The magnification is ×" + M + ". Calculate the real length of the cell in micrometres (µm).",
        steps: [eq,
          choose("Rearrange the equation to find the size of the real object.", [low + " = " + frac(top, "magnification"), [low + " = " + frac("magnification", top), "This is upside down. The size of the image goes on the top."], [low + " = " + top + " × magnification", "This would make the real object larger than its image."], [low + " = " + top + " − magnification", "Do not subtract. Divide by the magnification."]], capital(low) + " = " + frac(top, "magnification"), "The real object is smaller than its image, so divide by the magnification."),
          units,
          choose("Put the numbers into the equation.", [frac(f(um), M), [frac(M, f(um)), "This is upside down. The size of the image goes on the top."], [frac(I, M), "This uses the image size in mm. Use µm."], [f(um) + " × " + M, "The rearranged equation divides."]], capital(low) + " = " + frac(f(um), M), "The size of the image goes on the top. Use µm."),
          num("What is the real length of the cell?", A, "µm", capital(low) + " = " + A + " µm", [[I / M, "This is the length in mm. Use " + f(um) + " µm."], [um * M, "Do not multiply. The real cell is smaller than its image."], [M / um, "This is upside down. Divide " + f(um) + " by " + M + "."]], "Divide " + f(um) + " by " + M + ".")]
      };
      return {
        q: "In an image, a cell is " + I + " mm long. The real length of the cell is " + A + " µm. Calculate the magnification.",
        steps: [eq, units,
          choose("Put the numbers into the equation.", [frac(f(um), A), [frac(A, f(um)), "This is upside down. The size of the image goes on the top."], [frac(I, A), "The units do not match. Use the image size in µm."], [f(um) + " × " + A, "Do not multiply. The equation divides."]], "Magnification = " + frac(f(um), A), "The size of the image goes on the top. Use µm for both."),
          num("What is the magnification?", M, "", "Magnification = " + M, [[I / A, "This uses the image size in mm. Use " + f(um) + " µm."], [A / um, "This is upside down. Divide " + f(um) + " by " + A + "."]], "Divide " + f(um) + " by " + A + ".")],
        why: "The image is " + M + " times larger than the real cell. Magnification has no unit."
      };
    }
  };
  window.SkillSteps.add(GEN);
})();
