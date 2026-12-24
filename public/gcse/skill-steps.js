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
          equation("concentration = " + frac("mass", "volume"), "", [["concentration = " + frac("volume", "mass"), "This is upside down. The unit g/dm³ means grams divided by dm³."], ["concentration = mass × volume", "Do not multiply. The unit g/dm³ means grams divided by dm³."], ["concentration = " + frac("mass", "relative formula mass"), "This gives the number of moles."]], "The unit g/dm³ tells you: grams divided by dm³."),
          num("Check the units. Change " + v + " cm³ into dm³.", d, "dm³", "Volume = " + frac(v, 1000) + " = " + d + " dm³", [[v / 100, "Divide by 1000, not by 100."], [v / 10, "Divide by 1000, not by 10."], [v * 1000, "Divide by 1000. One dm³ is larger than one cm³."]], "1 dm³ = 1000 cm³, so divide by 1000."),
          choose("Put the numbers into the equation.", [frac(m, d), [frac(d, m), "This is upside down. The mass goes on the top."], [frac(m, v), "This uses the volume in cm³. Use dm³."], [m + " × " + d, "Do not multiply. The equation divides."]], "Concentration = " + frac(m, d), "The mass goes on the top. Use the volume in dm³."),
          num("What is the concentration?", c, "g/dm³", "Concentration = " + c + " g/dm³", [[m * d, "This multiplies. Divide the mass by the volume."], [d / m, "This is the volume divided by the mass. Turn it round."], [m / v, "This uses the volume in cm³. Use " + d + " dm³."]], "Divide " + m + " by " + d + ".")]
      };
    },
    moles: function () {
      var s = pick([["calcium carbonate", "CaCO_3"], ["carbon dioxide", "CO_2"], ["water", "H_2O"], ["magnesium oxide", "MgO"], ["sodium hydroxide", "NaOH"], ["ammonia", "NH_3"], ["methane", "CH_4"]]), list = atoms(s[1]), M = mass(list), n = pick([0.1, 0.2, 0.25, 0.5, 2, 3]), m = r(n * M);
      var slips = once(list) === M ? [] : [[once(list), "This counts each type of atom once. Look at the small number in the formula."]];
      return {
        q: "Calculate the number of moles in " + m + " g of " + s[0] + ", " + s[1] + ". (A_r: " + values(list) + ")",
        steps: [
          equation("moles = " + frac("mass", "M_r"), "", [["moles = " + frac("M_r", "mass"), "This is upside down. The mass goes on the top."], ["moles = mass × M_r", "Do not multiply. The M_r is the mass of one mole, so divide by it."], ["moles = " + frac("mass", "volume"), "This gives a concentration or a density."]], "The M_r in grams is the mass of one mole. How many of those are in the mass?"),
          num("Work out the M_r of " + s[1] + ".", M, "", "M_r = " + sum(list) + " = " + M, slips, "Add the A_r of every atom in the formula."),
          choose("Put the numbers into the equation.", [frac(m, M), [frac(M, m), "This is the wrong way round. Divide the mass by the M_r."], [m + " × " + M, "Do not multiply. Divide the mass by the M_r."], [Math.max(m, M) + " − " + Math.min(m, M), "Do not subtract. Divide the mass by the M_r."]], "Moles = " + frac(m, M), M + " g is one mole. Do you have more or less than one mole?"),
          num("How many moles is this?", n, "mol", "Moles = " + n + " mol", [[M / m, "This is " + M + " divided by " + m + ". Turn it round."], [m * M, "Do not multiply. Divide " + m + " by " + M + "."]], "Divide " + m + " by " + M + ".")]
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
          choose("Put the numbers into the equation.", [frac(D, S) + " × 100%", [frac(D, E) + " × 100%", "This divides by the final mass. Divide by the mass at the start."], [frac(S, D) + " × 100%", "This is upside down. The change goes on the top."], [frac(E, S) + " × 100%", "The change in mass goes on the top, not the final mass."]], capital(word) + " = " + frac(D, S) + " × 100%", "The change goes on the top. The mass at the start goes on the bottom."),
          num("Calculate the percentage " + (up ? "increase" : "decrease") + ".", a, "%", capital(word) + " = " + a + "%", [[d / s, "Multiply by 100 to give a percentage."], [wrong, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 10) / 10, "This divides by the final mass. Divide by " + S + "."], [Math.round(wrong * 100) / 100, "This divides by the final mass. Divide by " + S + "."]], "Divide " + D + " by " + S + ". Then multiply by 100.")],
        why: "The mass " + (up ? "increased because water moved into" : "decreased because water moved out of") + " the cells by osmosis."
      };
    },
    density: function () {
      var x = pick([["An aluminium block", 2.7], ["A steel block", 7.8], ["A copper block", 8.9], ["A block of wood", 0.6], ["A plastic block", 1.2]]), rho = x[1], v = pick([50, 100, 200, 500]), g = r(rho * v), kg = r(g / 1000);
      return {
        q: x[0] + " has a mass of " + kg + " kg and a volume of " + v + " cm³. Calculate its density in g/cm³.",
        steps: [
          equation("density = " + frac("mass", "volume"), "ρ = " + frac("m", "V"), [["density = " + frac("volume", "mass"), "This is upside down. The unit g/cm³ means grams divided by cm³."], ["density = mass × volume", "Do not multiply. The unit g/cm³ means grams divided by cm³."], ["density = mass − volume", "Do not subtract. The unit g/cm³ means grams divided by cm³."]], "The unit g/cm³ tells you: grams divided by cm³."),
          num("Check the units. The answer must be in g/cm³. Change " + kg + " kg into grams.", g, "g", "Mass = " + kg + " × 1000 = " + f(g) + " g", [[g / 10, "There are 1000 g in 1 kg, not 100 g."], [kg / 1000, "Multiply by 1000. A gram is smaller than a kilogram."]], "1 kg = 1000 g."),
          choose("Put the numbers into the equation.", [frac(f(g), v), [frac(v, f(g)), "This is upside down. The mass goes on the top."], [frac(kg, v), "This uses the mass in kilograms. Use grams."], [f(g) + " × " + v, "Do not multiply. The equation divides."]], "Density = " + frac(f(g), v), "The mass goes on the top. Use grams."),
          num("What is the density?", rho, "g/cm³", "Density = " + rho + " g/cm³", [[v / g, "This is the volume divided by the mass. Turn it round."], [Math.round(v / g * 100) / 100, "This is the volume divided by the mass. Turn it round."], [kg / v, "This uses the mass in kilograms. Use " + f(g) + " g."]], "Divide " + f(g) + " by " + v + ".")]
      };
    },
    eff: function () {
      var T = pick([200, 400, 500, 800, 2000]), p = pick([15, 20, 30, 35, 40, 60, 70, 75, 80]), u = r(T * p / 100), kJ = r(T / 1000);
      return {
        q: pick(["A motor", "A lamp", "A heater", "A pump"]) + " is supplied with " + kJ + " kJ of energy. It usefully transfers " + f(u) + " J. Calculate its efficiency as a percentage.",
        steps: [
          equation("efficiency = " + frac("useful output energy transfer", "total input energy transfer"), "", [["efficiency = " + frac("total input energy transfer", "useful output energy transfer"), "This is upside down. An efficiency is never more than 1."], ["efficiency = total input energy transfer − useful output energy transfer", "This is the wasted energy."], ["efficiency = useful output energy transfer × total input energy transfer", "Do not multiply. Divide the useful energy by the total energy."]], "Useful goes on the top. Total goes on the bottom."),
          num("Check the units. They must match. Change " + kJ + " kJ into joules.", T, "J", "Total input = " + kJ + " × 1000 = " + f(T) + " J", [[T / 10, "There are 1000 J in 1 kJ, not 100 J."], [kJ / 1000, "Multiply by 1000. A joule is smaller than a kilojoule."]], "1 kJ = 1000 J."),
          choose("Put the numbers into the equation.", [frac(f(u), f(T)), [frac(f(T), f(u)), "This is upside down. The useful energy goes on the top."], [frac(f(u), kJ), "This uses the total energy in kilojoules. Use joules."], [frac(f(r(T - u)), f(T)), "This uses the wasted energy. Use the useful energy."]], "Efficiency = " + frac(f(u), f(T)), "The useful energy goes on the top. Use joules for both."),
          num("What is the efficiency as a percentage?", p, "%", "Efficiency = " + frac(f(u), f(T)) + " × 100% = " + p + "%", [[p / 100, "This is correct as a decimal. Multiply by 100 to give a percentage."], [100 - p, "This is the percentage that is wasted."]], "Divide " + f(u) + " by " + f(T) + ". Then multiply by 100.")]
      };
    },
    /* Every skill that uses an equation follows the owner's order: equation, rearrange, units, numbers in, answer with its unit. */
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
  /* The first step: which equation? The finished line also gives it in symbols. */
  function equation(words, symbols, wrong, hint) {
    return choose("Start with the equation. Which one do you need?", [words].concat(wrong), capital(words) + (symbols ? " (" + symbols.replace(/ /g, "\u00a0") + ")" : ""), hint);
  }
  function capital(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function same(a, b) { return Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 1e-6); }
  /* higher: the pupil is on the Higher tier, so some questions rearrange the equation. */
  function make(id, higher) {
    var q = GEN[id](higher); q.t = "steps"; q.a = q.steps[q.steps.length - 1].a;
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
