/* The A-level Biology questions for "One step at a time", the first level of a maths skill (engine: assets/skill-steps.js).
   Skills with several stages or a change of unit have it. The slips are ones that AQA's examiners' reports describe,
   such as taking the recessive phenotype as q, or using a diameter as a radius. */
(function () {
  "use strict";
  var T = window.SkillSteps.tools, pick = T.pick, r = T.r, f = T.f, frac = T.frac, num = T.num, choose = T.choose;
  function d2(x) { return Math.round(x * 100 + 1e-9) / 100; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  /* The first step, as in the GCSE skills: which equation? */
  function equation(words, wrong, hint) { return choose("Start with the equation. Which one do you need?", [words].concat(wrong), T.capital(words), hint); }
  function put(opts, line, hint) { return choose("Substitute the values into the equation.", opts, line, hint); }
  function rearrange(what, opts, line, hint) { return choose("Rearrange the equation to find " + what + ".", opts, line, hint); }
  window.SkillSteps.add({
    magu: function () {
      var M = pick([5000, 10000, 20000, 40000]), um = pick([0.5, 1.5, 2, 2.5, 4]), mm = r(um * M / 1000), I = mm * 1000;
      return {
        q: "In an electron micrograph, the image of a mitochondrion is " + mm + " mm long. The magnification is ×" + f(M) + ". Calculate the actual length of the mitochondrion in µm.",
        steps: [
          equation("actual size = " + frac("size of image", "magnification"), [["actual size = " + frac("magnification", "size of image"), "This is the wrong way round. The actual size is much smaller than the image."], ["actual size = size of image × magnification", "This would give a size larger than the image. The actual size is smaller."], ["actual size = magnification − size of image", "Magnification is how many times larger the image is, so divide."]], "The image is larger than the real object."),
          num("Check the units. The answer must be in µm. Change " + mm + " mm into µm.", I, "µm", "Size of image = " + mm + " × 1000 = " + f(I) + " µm", [[mm / 1000, "Multiply by 1000. A micrometre is smaller than a millimetre."], [mm * 1e6, "This changes mm into nm. 1 mm = 1000 µm."], [mm * 100, "There are 1000 µm in 1 mm, not 100."]], "1 mm = 1000 µm."),
          put([frac(f(I), f(M)), [frac(f(M), f(I)), "This is upside down. The size of the image goes on the top."], [frac(mm, f(M)), "This uses the image size in mm. Use µm."], [f(I) + " × " + f(M), "Do not multiply. The equation divides."]], "Actual size = " + frac(f(I), f(M)), "The size of the image goes on the top. Use µm."),
          num("What is the actual length?", um, "µm", "Actual size = " + um + " µm", [[M / I, "This is upside down. Divide " + f(I) + " by " + f(M) + "."], [mm / M, "This is in mm. Use the image size in µm, " + f(I) + "."]], "Divide " + f(I) + " by " + f(M) + ".")]
      };
    },
    mitidx: function () {
      var N = pick([200, 250, 400, 500]), x = pick([0.04, 0.06, 0.08, 0.1, 0.12]), n = Math.round(N * x), c = pick([15, 20, 24]), t = r(x * c * 60);
      return {
        q: "A student counted " + N + " cells in a root tip squash. " + n + " of the cells were in mitosis. One cell cycle takes " + c + " hours. Estimate how many minutes a cell spends in mitosis.",
        steps: [
          equation("mitotic index = " + frac("number of cells in mitosis", "total number of cells"), [["mitotic index = " + frac("total number of cells", "number of cells in mitosis"), "This is upside down. The mitotic index is a fraction of all the cells."], ["mitotic index = " + frac("number of cells in mitosis", "number of cells not in mitosis"), "Divide by all of the cells that were counted."], ["mitotic index = total number of cells − number of cells in mitosis", "This gives the number of cells that are not in mitosis."]], "It is the fraction of all the cells that are in mitosis."),
          put([frac(n, N), [frac(N, n), "This is upside down. The cells in mitosis go on the top."], [frac(n, N - n), "Divide by all of the cells that were counted."], [N + " − " + n, "This gives the number of cells that are not in mitosis."]], "Mitotic index = " + frac(n, N), "Cells in mitosis go on the top. All of the cells go on the bottom."),
          num("What is the mitotic index? Give it as a decimal.", x, "", "Mitotic index = " + x, [[x * 100, "This is the percentage. Give a decimal."], [N / n, "This is the wrong way round. Divide the cells in mitosis by the total."], [n / (N - n), "Divide by the total number of cells, not by the cells that are not in mitosis."]], "Mitotic index = " + frac("number of cells in mitosis", "total number of cells") + "."),
          num("Check the units. The answer must be in minutes. Change " + c + " hours into minutes.", c * 60, "minutes", "Cell cycle = " + c + " × 60 = " + c * 60 + " minutes", [[c * 100, "There are 60 minutes in an hour, not 100."], [c / 60, "Multiply by 60. There are 60 minutes in each hour."]], "1 hour = 60 minutes."),
          num("The fraction of cells in mitosis estimates the fraction of the cycle spent in mitosis. How many minutes is this?", t, "minutes", "Time in mitosis = " + x + " × " + c * 60 + " = " + t + " minutes", [[c * 60 / x, "Multiply by the mitotic index. Do not divide."], [x * c, "This is in hours. Use " + c * 60 + " minutes."]], "Multiply " + c * 60 + " by " + x + ".")]
      };
    },
    pct: function () {
      var s = pick([2.4, 2.5, 3.2, 4, 4.5, 5]), p = pick([-20, -15, -10, -5, 5, 10, 15, 20]), e = r(s * (1 + p / 100)), up = p > 0, d = r(Math.abs(e - s)), a = Math.abs(p), w = d / e * 100;
      if (Math.abs(+e.toFixed(2) - e) > 1e-9) return this.pct();
      var S = s.toFixed(2), E = e.toFixed(2), D = d.toFixed(2), way = up ? "increase" : "decrease";
      return {
        q: "A potato cylinder has a mass of " + S + " g. After one hour in a sucrose solution, its mass is " + E + " g. Calculate the percentage " + way + " in mass.",
        steps: [
          equation("percentage change = " + frac("change in mass", "initial mass") + " × 100%", [["percentage change = " + frac("change in mass", "final mass") + " × 100%", "A percentage change is always compared with the value at the start."], ["percentage change = " + frac("final mass", "initial mass") + " × 100%", "The change in mass goes on the top."], ["percentage change = " + frac("initial mass", "change in mass") + " × 100%", "This is upside down. The change in mass goes on the top."]], "The change is compared with the mass at the start."),
          num("What is the change in mass?", d, "g", "Change in mass = " + (up ? E + " − " + S : S + " − " + E) + " = " + D + " g", [[s + e, "Do not add. Find the difference between the two masses."]], "Subtract the smaller mass from the larger mass."),
          put([frac(D, S) + " × 100%", [frac(D, E) + " × 100%", "This divides by the final mass. Divide by the initial mass."], [frac(S, D) + " × 100%", "This is upside down. The change in mass goes on the top."], [frac(E, S) + " × 100%", "The change in mass goes on the top, not the final mass."]], "Percentage change = " + frac(D, S) + " × 100%", "Change in mass goes on the top. Initial mass goes on the bottom."),
          num("What is the percentage " + way + "?", a, "%", "Percentage " + way + " = " + a + "%", [[d / s, "Multiply by 100 to give a percentage."], [w, "This divides by the final mass. Divide by " + S + "."], [Math.round(w * 10) / 10, "This divides by the final mass. Divide by " + S + "."]], "Divide " + D + " by " + S + ". Then multiply by 100.")],
        why: "Water moved " + (up ? "into the cells by osmosis, because the water potential of the solution was higher than that of the cells." : "out of the cells by osmosis, because the water potential of the solution was lower than that of the cells.")
      };
    },
    savc: function () {
      var a = pick([1, 2, 3]), b = pick([2, 3, 4]), c = pick([4, 5, 6, 8]), h = a * b + b * c + a * c, S = 2 * h, V = a * b * c, x = d2(S / V);
      return {
        q: "A cuboid-shaped organism is " + a + " mm × " + b + " mm × " + c + " mm. Calculate its surface area to volume ratio, as ? : 1. Give your answer to 2 decimal places.",
        steps: [
          num("Three faces have different areas: " + a + " × " + b + ", " + b + " × " + c + " and " + a + " × " + c + ". What do they add up to?", h, "mm²", "Three faces = (" + a + " × " + b + ") + (" + b + " × " + c + ") + (" + a + " × " + c + ") = " + h + " mm²", [[V, "This multiplies the three sides, which gives the volume."], [a + b + c, "Work out each area first. Then add the three areas."]], "Work out each area. Then add them."),
          num("What is the total surface area?", S, "mm²", "Surface area = 2 × " + h + " = " + S + " mm²", [[h, "This is three faces. A cuboid has six."], [6 * h, "The three areas are already added. There are two of each face, so multiply by 2."]], "A cuboid has two of each face."),
          num("What is the volume?", V, "mm³", "Volume = " + a + " × " + b + " × " + c + " = " + V + " mm³", [[a + b + c, "Multiply the three sides. Do not add them."]], "Volume = length × width × height."),
          num("What is the ratio, ? : 1?", x, ": 1", "Surface area to volume ratio = " + frac(S, V) + " : 1 = " + x.toFixed(2) + " : 1", [[V / S, "This is the volume divided by the surface area. Turn it round."]], "Divide " + S + " by " + V + ".", 0.0051)]
      };
    },
    ventco: function () {
      var t = pick([0.5, 0.6, 0.75, 0.8, 1]), h = r(60 / t), sv = pick([60, 65, 70, 75, 80, 90]), co = sv * h;
      return {
        q: "One cardiac cycle takes " + t + " s. The stroke volume is " + sv + " cm³. Calculate the cardiac output in dm³ min⁻¹.",
        steps: [
          equation("cardiac output = stroke volume × heart rate", [["cardiac output = " + frac("stroke volume", "heart rate"), "Do not divide. It is the volume in each beat multiplied by the number of beats per minute."], ["cardiac output = " + frac("heart rate", "stroke volume"), "Do not divide. It is the volume in each beat multiplied by the number of beats per minute."], ["cardiac output = tidal volume × breathing rate", "This gives the pulmonary ventilation rate."]], "It is the volume of blood pumped by one ventricle in one minute."),
          num("What is the heart rate, in beats per minute?", h, "beats min⁻¹", "Heart rate = " + frac(60, t) + " = " + h + " beats min⁻¹", [[60 * t, "Divide 60 by the time for one cycle. Do not multiply."], [1 / t, "This is the number of beats in one second. There are 60 seconds in a minute."]], "One beat takes " + t + " s. How many beats fit into 60 s?"),
          put([sv + " × " + h, [sv + " × " + t, "Use the heart rate, not the time for one cycle."], [frac(sv, h), "Do not divide. The equation multiplies."], [sv + " + " + h, "Do not add. The equation multiplies."]], "Cardiac output = " + sv + " × " + h, "Use the heart rate that you calculated."),
          num("What is the cardiac output in cm³ min⁻¹?", co, "cm³ min⁻¹", "Cardiac output = " + f(co) + " cm³ min⁻¹", [[sv / h, "Do not divide. Multiply the stroke volume by the heart rate."], [sv * t, "Use the heart rate, " + h + ", not the time for one cycle."]], "Multiply " + sv + " by " + h + "."),
          num("Check the units. Change " + f(co) + " cm³ into dm³.", co / 1000, "dm³ min⁻¹", "Cardiac output = " + frac(f(co), 1000) + " = " + r(co / 1000) + " dm³ min⁻¹", [[co / 100, "Divide by 1000, not by 100."], [co * 1000, "Divide by 1000. One dm³ is larger than one cm³."]], "1 dm³ = 1000 cm³.")]
      };
    },
    indiv: function () {
      var c = [ri(5, 12), ri(3, 9), ri(2, 6)], N = c[0] + c[1] + c[2], top = N * (N - 1), low = c.reduce(function (t, n) { return t + n * (n - 1); }, 0), sq = c.reduce(function (t, n) { return t + n * n; }, 0), d = d2(top / low);
      return {
        q: "A sample contains three species. The numbers of individuals are " + c.join(", ") + ". Calculate the index of diversity, d = " + frac("N(N − 1)", "Σn(n − 1)") + ". Give your answer to 2 decimal places.",
        steps: [
          num("N is the total number of organisms of all species. What is N?", N, "", "N = " + c.join(" + ") + " = " + N, [[3, "This is the number of species. N is the total number of individuals."]], "Add all of the individuals."),
          num("What is N(N − 1)?", top, "", "N(N − 1) = " + N + " × " + (N - 1) + " = " + top, [[N * N, "Multiply by N − 1, not by N."], [N * N - 1, "Work out N − 1 first. Then multiply by N."]], "Multiply " + N + " by " + (N - 1) + "."),
          num("Work out n(n − 1) for each species, then add. What is Σn(n − 1)?", low, "", "Σn(n − 1) = " + c.map(function (n) { return "(" + n + " × " + (n - 1) + ")"; }).join(" + ") + " = " + low, [[sq, "Multiply each n by n − 1, not by n."], [top, "This is N(N − 1). Work out n(n − 1) for each species separately."]], c.map(function (n) { return n + " × " + (n - 1); }).join(", then ") + ". Add the three answers."),
          num("What is d?", d, "", "d = " + frac(top, low) + " = " + d.toFixed(2), [[low / top, "This is the wrong way round. N(N − 1) goes on the top."]], "Divide " + top + " by " + low + ".", 0.0051)]
      };
    },
    zone: function () {
      var D = pick([12, 14, 16, 18, 22, 24, 26]), R = D / 2, A = Math.round(3.14 * R * R * 10) / 10;
      return {
        q: "The clear zone around an antibiotic disc is circular. Its diameter, measured across the disc, is " + D + " mm. Calculate the area of this circle. Use π = 3.14. Give your answer to 1 decimal place.",
        steps: [
          equation("area = πr²", [["area = 2πr", "This gives the circumference."], ["area = πd²", "Use the radius, not the diameter."], ["area = πr", "The radius must be squared."]], "Area is in mm², so the equation has a square in it."),
          num("What is the radius?", R, "mm", "Radius = " + frac(D, 2) + " = " + R + " mm", [[D, "This is the diameter. The radius is half of it."], [D * 2, "The radius is half of the diameter. Do not double it."]], "The radius is half of the diameter."),
          put(["3.14 × " + R + "²", ["3.14 × " + D + "²", "This uses the diameter. Use the radius."], ["3.14 × " + R, "The radius must be squared."], ["(3.14 × " + R + ")²", "Square only the radius."]], "Area = 3.14 × " + R + "²", "Use the radius. Square only the radius."),
          num("What is the area?", A, "mm²", "Area = " + A.toFixed(1) + " mm²", [[2 * 3.14 * R, "This is the circumference, 2πr. Area = πr²."], [3.14 * R, "Square the radius first."], [3.14 * D * D, "This uses the diameter. Use the radius, " + R + " mm."]], "Work out " + R + " × " + R + " first. Then multiply by 3.14.", 0.6)]
      };
    },
    respvol: function () {
      var D = pick([0.8, 1.2, 1.6, 2]), R = D / 2, l = pick([10, 15, 20, 25, 30, 40]), t = pick([4, 5, 10, 20]), V = r(3.14 * R * R * l), x = d2(V / t);
      return {
        q: "In a respirometer, the coloured liquid moved " + l + " mm in " + t + " minutes. The capillary tube has a diameter of " + D + " mm. Calculate the rate of oxygen uptake in mm³ min⁻¹. Use π = 3.14. Give your answer to 2 decimal places.",
        steps: [
          equation("rate = " + frac("volume of oxygen", "time"), [["rate = " + frac("distance moved", "time"), "The unit is mm³ min⁻¹, so you need the volume."], ["rate = " + frac("time", "volume of oxygen"), "This is upside down. The unit mm³ min⁻¹ tells you: mm³ for each minute."], ["rate = volume of oxygen × time", "Do not multiply. The unit mm³ min⁻¹ tells you: mm³ for each minute."]], "The unit is mm³ min⁻¹: the volume for each minute."),
          num("What is the radius of the tube?", R, "mm", "Radius = " + frac(D, 2) + " = " + R + " mm", [[D, "This is the diameter. The radius is half of it."], [D * 2, "The radius is half of the diameter. Do not double it."]], "The radius is half of the diameter."),
          num("The oxygen fills a cylinder. Volume = πr²l. What is the volume?", V, "mm³", "Volume = 3.14 × " + R + " × " + R + " × " + l + " = " + V + " mm³", [[3.14 * D * D * l, "This uses the diameter. Use the radius, " + R + " mm."], [3.14 * R * l, "The radius must be squared."], [3.14 * 2 * R * l, "r² means r × r. Do not multiply by 2."], [R * R * l, "Multiply by π as well."]], "3.14 × radius × radius × distance moved.", 0.02),
          put([frac(V, t), [frac(t, V), "This is upside down. The volume goes on the top."], [frac(l, t), "Use the volume, not the distance moved."], [V + " × " + t, "Do not multiply. The equation divides."]], "Rate = " + frac(V, t), "The volume goes on the top."),
          num("What is the rate?", x, "mm³ min⁻¹", "Rate = " + x.toFixed(2) + " mm³ min⁻¹", [[V * t, "Do not multiply. Divide the volume by the time."], [t / V, "This is the wrong way round. Divide the volume by the time."], [l / t, "Use the volume, not the distance moved."]], "Divide " + V + " by " + t + ".", 0.0051)]
      };
    },
    hw: function () {
      var q = pick([0.1, 0.2, 0.3, 0.4, 0.6]), q2 = r(q * q), P = r(q2 * 100), p = r(1 - q), h = r(2 * p * q);
      return {
        q: "In a population, " + P + "% of individuals show a phenotype caused by a recessive allele. Use the Hardy–Weinberg equation to calculate the percentage of the population that is heterozygous.",
        steps: [
          choose("These individuals are homozygous recessive. Which part of the equation is their frequency?", ["q²", ["q", "q is the frequency of the recessive allele. Two copies are needed for this phenotype."], ["2pq", "2pq is the frequency of heterozygotes. They have one dominant allele."], ["p²", "p² is the frequency of homozygous dominant individuals."]], "Homozygous recessive = q² = " + q2, "They have two recessive alleles, so multiply q by q."),
          num("q² = " + q2 + ". What is q?", q, "", "q = √" + q2 + " = " + q, [[q2 / 2, "Find the square root. Do not halve."], [q2 * q2, "Find the square root. Do not square it again."]], "Use the square root button on your calculator."),
          num("p + q = 1. What is p?", p, "", "p = 1 − " + q + " = " + p, [[1 - q2, "This uses q². Subtract q from 1."]], "Subtract " + q + " from 1."),
          num("What is 2pq? Give it as a decimal.", h, "", "2pq = 2 × " + p + " × " + q + " = " + h, [[p * q, "Multiply by 2 as well. There are two ways to be heterozygous."], [h * 100, "This is the percentage. Give the decimal first."]], "Multiply 2 by p by q."),
          num("Change " + h + " into a percentage.", h * 100, "%", "Percentage heterozygous = " + h + " × 100% = " + r(h * 100) + "%", [[h, "Multiply by 100 to give a percentage."]], "Multiply by 100.")]
      };
    },
    chi: function () {
      var u = pick([20, 25, 40, 50]), E1 = 3 * u, d = pick([4, 5, 6, 8]) * pick([1, -1]), O1 = E1 + d, O2 = u - d, n = 4 * u, s = d * d, a = d2(s / E1), b = d2(s / u), x = d2(s / E1 + s / u);
      if (Math.abs(a + b - x) > 0.001) return this.chi();
      return {
        q: "A genetic cross is expected to give a 3 : 1 ratio of phenotypes. The observed numbers are " + O1 + " and " + O2 + ". Calculate chi-squared, χ² = Σ" + frac("(O − E)²", "E") + ". Give your answer to 2 decimal places.",
        steps: [
          num("What is the total number of offspring?", n, "", "Total = " + O1 + " + " + O2 + " = " + n, [], "Add the two observed numbers."),
          num("The expected ratio is 3 : 1. What is the expected number for the larger group?", E1, "", "Expected numbers = " + E1 + " and " + u, [[n / 3, "3 : 1 has four parts. Divide the total by 4, then multiply by 3."], [n / 2, "This is for a 1 : 1 ratio."], [u, "This is the smaller group. Multiply by 3."], [O1, "This is the observed number."]], "3 + 1 = 4 parts. Divide the total by 4, then multiply by 3."),
          num("Larger group: what is " + frac("(O − E)²", "E") + "? Give your answer to 2 decimal places.", a, "", "Larger group: " + frac("(" + O1 + " − " + E1 + ")²", E1) + " = " + frac(s, E1) + " = " + a.toFixed(2), [[s, "Now divide by the expected number, " + E1 + "."], [Math.abs(d) / E1, "Square the difference before you divide."], [s / O1, "Divide by the expected number, not by the observed number."]], "O − E = " + (O1 - E1 < 0 ? "−" + Math.abs(d) : d) + ". Square it, then divide by " + E1 + ".", 0.0051),
          num("Smaller group: what is " + frac("(O − E)²", "E") + "? Give your answer to 2 decimal places.", b, "", "Smaller group: " + frac("(" + O2 + " − " + u + ")²", u) + " = " + frac(s, u) + " = " + b.toFixed(2), [[s, "Now divide by the expected number, " + u + "."], [s / E1, "This is the larger group’s expected number. Divide by " + u + "."], [Math.abs(d) / u, "Square the difference before you divide."], [s / O2, "Divide by the expected number, not by the observed number."]], "O − E = " + (O2 - u < 0 ? "−" + Math.abs(d) : Math.abs(d)) + ". Square it, then divide by " + u + ".", 0.0051),
          num("Σ means ‘sum of’. What is χ²?", x, "", "χ² = " + a.toFixed(2) + " + " + b.toFixed(2) + " = " + x.toFixed(2), [[a * b, "Add the two values. Do not multiply them."]], "Add " + a.toFixed(2) + " and " + b.toFixed(2) + ".", 0.011)]
      };
    },
    mrr: function () {
      var m = pick([5, 8, 10, 12]), a = m * ri(3, 7), b = pick([45, 55, 65, 75]), N = a / m * b;
      return {
        q: "Scientists caught, marked, and released " + a + " woodlice. A week later, they caught " + b + " woodlice, and " + m + " of these were marked. Estimate the size of the population.",
        steps: [
          equation("population = " + frac("number in first sample × number in second sample", "number marked in second sample"), [["population = " + frac("number in first sample × number marked in second sample", "number in second sample"), "Divide by the number that were marked in the second sample."], ["population = " + frac("number in second sample", "number marked in second sample"), "Include the number in the first sample as well."], ["population = number in first sample + number in second sample", "Most of the population was never caught, so adding the samples is far too low."]], "Multiply the two samples. Then divide by the number caught twice."),
          put([frac(a + " × " + b, m), [frac(a + " × " + m, b), "The number marked in the second sample goes on the bottom."], [frac(a + " + " + b, m), "Multiply the two samples. Do not add them."], [frac(b + " × " + m, a), "Multiply the numbers in the two samples. The number marked goes on the bottom."]], "Population = " + frac(a + " × " + b, m), "First sample: " + a + ". Second sample: " + b + ". Marked in the second sample: " + m + "."),
          num("What is the population size?", N, "woodlice", "Population = " + N + " woodlice", [[a * b, "Now divide by the number of marked woodlice in the second sample, " + m + "."], [a + b, "Do not add. Multiply the two samples, then divide by " + m + "."], [a * m / b, "Swap " + b + " and " + m + ". Divide by the number of marked woodlice."]], "Multiply " + a + " by " + b + ". Then divide by " + m + ".")]
      };
    },
    dil: function () {
      var c1 = pick([2, 4, 5]), c2 = pick([0.1, 0.2, 0.4, 0.5]), v2 = pick([20, 50, 100]), v1 = r(c2 * v2 / c1), water = r(v2 - v1), unit = " mmol dm⁻³";
      if (r(c2 * v2) === c1) return this.dil(); /* otherwise the upside-down option has the same value */
      return {
        q: "A student has a " + c1 + unit + " glucose solution. She needs " + v2 + " cm³ of a " + c2 + unit + " solution. Calculate the volumes of glucose solution and distilled water that she should use.",
        steps: [
          equation("C₁V₁ = C₂V₂", [["C₁V₂ = C₂V₁", "Each concentration goes with its own volume."], ["C₁ + V₁ = C₂ + V₂", "Do not add. Concentration × volume gives the amount of glucose, which stays the same."], [frac("C₁", "V₁") + " = " + frac("C₂", "V₂"), "Do not divide. Concentration × volume gives the amount of glucose, which stays the same."]], "The amount of glucose does not change. Amount = concentration × volume."),
          rearrange("V₁, the volume of the original solution", ["V₁ = " + frac("C₂V₂", "C₁"), ["V₁ = " + frac("C₁", "C₂V₂"), "This is upside down. Divide both sides by C₁."], ["V₁ = " + frac("C₁V₂", "C₂"), "Divide both sides by C₁. C₂ stays with V₂."], ["V₁ = C₁C₂V₂", "C₁ multiplies V₁, so divide by it."]], "V₁ = " + frac("C₂V₂", "C₁"), "Divide both sides by C₁."),
          put([frac(c2 + " × " + v2, c1), [frac(c1 + " × " + v2, c2), "C₁ is the original solution, " + c1 + unit + ". It goes on the bottom."], [frac(c1, c2 + " × " + v2), "This is upside down."], [c1 + " × " + c2 + " × " + v2, "The rearranged equation divides by C₁."]], "V₁ = " + frac(c2 + " × " + v2, c1), "C₁ = " + c1 + ", C₂ = " + c2 + " and V₂ = " + v2 + "."),
          num("What volume of the original glucose solution is needed?", v1, "cm³", "V₁ = " + v1 + " cm³", [[c1 * v2 / c2, "This is larger than the final volume. Check which concentration goes on the bottom."], [c2 * v2, "Now divide by " + c1 + "."]], "Multiply " + c2 + " by " + v2 + ". Then divide by " + c1 + "."),
          num("The final volume is " + v2 + " cm³. What volume of distilled water is needed?", water, "cm³", "Distilled water = " + v2 + " − " + v1 + " = " + water + " cm³", [[v2, "This is the final volume. Some of it is glucose solution."], [v2 + v1, "Subtract. The two volumes add up to " + v2 + " cm³."]], "Subtract the volume of glucose solution from " + v2 + " cm³.")]
      };
    },
    dilb: function () {
      var k = pick([2, 3, 4]), F = Math.pow(10, k), n = ri(21, 98), per = n * 10;
      return {
        q: "A student carries out " + k + " tenfold serial dilutions of a bacterial culture. She spreads 0.1 cm³ of the final dilution on an agar plate, and " + n + " colonies grow. Calculate the number of bacteria in 1 cm³ of the undiluted culture.",
        steps: [
          num("Each colony grew from one bacterium. How many bacteria are in 1 cm³ of the final dilution?", per, "", "Bacteria in 1 cm³ of the final dilution = " + n + " × 10 = " + per, [[n, "This is the number in 0.1 cm³. Find the number in 1 cm³."], [n / 10, "Multiply by 10. There is more in 1 cm³ than in 0.1 cm³."]], "1 cm³ is ten times larger than 0.1 cm³."),
          num("What is the total dilution factor after " + k + " tenfold dilutions?", F, "times", "Dilution factor = 10^" + k + " = " + f(F), [[10 * k, "Each dilution multiplies the factor by 10. Work out " + Array(k + 1).join("10 × ").slice(0, -3) + "."], [F * 10, "This is one dilution too many."], [F / 10, "This is one dilution too few."]], "Multiply by 10 for each dilution."),
          put([per + " × " + f(F), [frac(per, f(F)), "The undiluted culture has more bacteria, so multiply."], [n + " × " + f(F), "Use the number in 1 cm³, not in 0.1 cm³."], [per + " + " + f(F), "Do not add. Multiply by the dilution factor."]], "Bacteria in 1 cm³ of undiluted culture = " + per + " × " + f(F), "The undiluted culture has more bacteria in each cm³."),
          num("How many bacteria are in 1 cm³ of the undiluted culture?", per * F, "", "Bacteria in 1 cm³ of undiluted culture = " + f(per * F), [[n * F, "Use the number in 1 cm³, " + per + "."], [per / F, "Do not divide. The undiluted culture has more bacteria."], [per * 10 * k, "The dilution factor is " + f(F) + ", not " + 10 * k + "."]], "Multiply " + per + " by " + f(F) + ".")]
      };
    },
    arate: function () {
      var R = pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4]), t = pick([1, 2, 3, 5]), s = t * 60, v = r(R * s), mins = t + (t === 1 ? " minute" : " minutes");
      return {
        q: "Catalase was added to hydrogen peroxide solution. " + v + " cm³ of oxygen was released in the first " + (t === 1 ? "minute" : mins) + ". Calculate the mean rate of reaction in cm³ s⁻¹.",
        steps: [
          equation("mean rate = " + frac("volume of oxygen", "time"), [["mean rate = " + frac("time", "volume of oxygen"), "This is upside down. The unit cm³ s⁻¹ tells you: cm³ for each second."], ["mean rate = volume of oxygen × time", "Do not multiply. The unit cm³ s⁻¹ tells you: cm³ for each second."], ["mean rate = " + frac("1", "time"), "You know the volume of product, so include it."]], "The unit is cm³ s⁻¹: the volume for each second."),
          num("Check the units. Change " + mins + " into seconds.", s, "s", "Time = " + t + " × 60 = " + s + " s", [[t * 100, "There are 60 seconds in a minute, not 100."], [t / 60, "Multiply by 60. There are 60 seconds in each minute."]], "1 minute = 60 s."),
          put([frac(v, s), [frac(s, v), "This is upside down. The volume goes on the top."], [frac(v, t), "This uses the time in minutes. Use seconds."], [v + " × " + s, "Do not multiply. The equation divides."]], "Mean rate = " + frac(v, s), "The volume goes on the top. Use the time in seconds."),
          num("What is the mean rate?", R, "cm³ s⁻¹", "Mean rate = " + R + " cm³ s⁻¹", [[s / v, "This is upside down. Divide " + v + " by " + s + "."], [v / t, "This uses the time in minutes. Use " + s + " s."]], "Divide " + v + " by " + s + ".")]
      };
    },
    perr: function () {
      var x = pick([["the length of a root tip", 8], ["the diameter of a clear zone", 20], ["the length of a potato cylinder", 25], ["the width of a leaf", 40], ["the diameter of a stoma on a photograph", 5]]), L = x[1], e = r(100 / L);
      return {
        q: "A student uses a ruler marked in mm to measure " + x[0] + ". The measurement is " + L + " mm. Calculate the percentage error of this measurement.",
        steps: [
          equation("percentage error = " + frac("uncertainty", "measurement") + " × 100%", [["percentage error = " + frac("measurement", "uncertainty") + " × 100%", "This is upside down. The error is a small part of the measurement."], ["percentage error = uncertainty × measurement × 100%", "Divide the uncertainty by the measurement."], ["percentage error = " + frac("uncertainty", "100") + " × measurement", "Divide by the measurement. Then multiply by 100."]], "How large is the uncertainty, compared with the measurement?"),
          num("Each end is read to ± 0.5 mm. What is the uncertainty of the measurement?", 1, "mm", "Uncertainty = 0.5 + 0.5 = 1 mm", [[0.5, "This is the uncertainty at one end. There is a reading at each end of the ruler."], [0.25, "Add the two uncertainties. Do not multiply them."], [2, "Each end is ± 0.5 mm, not ± 1 mm."]], "A measurement with a ruler has two readings, one at each end. Add the two uncertainties."),
          put([frac(1, L) + " × 100%", [frac(0.5, L) + " × 100%", "This uses the uncertainty at one end only."], [frac(L, 1) + " × 100%", "This is upside down. The uncertainty goes on the top."], [frac(1, 100) + " × " + L, "Divide by the measurement. Then multiply by 100."]], "Percentage error = " + frac(1, L) + " × 100%", "The uncertainty goes on the top."),
          num("What is the percentage error?", e, "%", "Percentage error = " + e + "%", [[50 / L, "This uses ± 0.5 mm. The uncertainty is ± 1 mm."], [1 / L, "Multiply by 100 to give a percentage."], [L * 100, "This is upside down. Divide 1 by " + L + "."]], "Divide 1 by " + L + ". Then multiply by 100.")]
      };
    },
    logs: function () {
      var x = pick([[20, 1], [20, 2], [30, 2], [30, 3], [15, 1]]), g = x[0], h = x[1], T = h * 60, n = T / g, s = pick([5, 10, 20, 50]), two = Math.pow(2, n), N = s * two, hours = h + (h === 1 ? " hour" : " hours");
      return {
        q: "A culture contains " + s + " bacteria. Each bacterium divides every " + g + " minutes. Calculate the number of bacteria after " + hours + ". Assume that none die.",
        steps: [
          equation("final number = initial number × 2ⁿ", [["final number = initial number × 2n", "The number doubles in each generation. 2 × n only adds the same number each time."], ["final number = initial number × n²", "The number doubles each time, so it is 2 that is raised to a power."], ["final number = initial number + 2ⁿ", "Every bacterium in the culture divides, so multiply."]], "n is the number of generations. The number doubles in each one."),
          num("Check the units. Change " + hours + " into minutes.", T, "minutes", "Time = " + h + " × 60 = " + T + " minutes", [[h * 100, "There are 60 minutes in an hour, not 100."]], "1 hour = 60 minutes."),
          num("One generation takes " + g + " minutes. How many generations is this?", n, "", "n = " + frac(T, g) + " = " + n + " generations", [[T * g, "Do not multiply. How many " + g + "s fit into " + T + "?"], [n + 1, "Count the divisions, not the number of times that you counted the bacteria."]], "Divide " + T + " by " + g + "."),
          put([s + " × 2^" + n, [s + " × 2 × " + n, "2^" + n + " means 2 multiplied by itself, " + n + " times over."], [s + " × " + n + "^2", "It is 2 that is raised to the power " + n + "."], [s + " + 2^" + n, "Do not add. The equation multiplies."]], "Final number = " + s + " × 2^" + n, "n is the number of generations, " + n + "."),
          num("How many bacteria are there after " + hours + "?", N, "bacteria", "Final number = " + f(N) + " bacteria", [[two, "This starts from one bacterium. Multiply by " + s + "."], [s * 2 * n, "Work out 2^" + n + " first. It is not 2 × " + n + "."], [Math.pow(2 * s, n), "Only the 2 is raised to the power " + n + "."]], "Work out 2^" + n + " first. Then multiply by " + s + ".")]
      };
    },
    prodeff: function () {
      var x = pick([[20000, 12000], [18000, 8000], [25000, 13000], [16000, 11000], [30000, 14000]]), G = x[0], R = x[1], N = G - R, p = pick([4, 5, 8, 10, 12]), C = r(N * p / 100), u = " kJ m⁻² year⁻¹";
      return {
        q: "In a grassland, the gross primary production (GPP) is " + f(G) + u + ". The producers lose " + f(R) + u + " in respiration. The net production of the primary consumers is " + f(C) + u + ". Calculate the percentage efficiency of energy transfer from producers to primary consumers.",
        steps: [
          choose("First, find the net primary production (NPP). Which equation do you need?", ["NPP = GPP − R", ["NPP = GPP + R", "Energy is lost in respiration, so subtract it."], ["NPP = R − GPP", "GPP is larger. Subtract the respiratory losses from it."], ["NPP = GPP × R", "Do not multiply. Subtract the respiratory losses."]], "NPP = GPP − R", "R is the energy lost in respiration."),
          num("What is the NPP?", N, "kJ m⁻² year⁻¹", "NPP = " + f(G) + " − " + f(R) + " = " + f(N) + u, [[G + R, "Subtract the respiratory losses. Do not add them."], [G, "This is the GPP. Subtract the respiratory losses."]], "Subtract " + f(R) + " from " + f(G) + "."),
          choose("Which equation gives the percentage efficiency?", ["efficiency = " + frac("net production of consumers", "net production of producers") + " × 100%", ["efficiency = " + frac("net production of producers", "net production of consumers") + " × 100%", "This is upside down. Efficiency cannot be more than 100%."], ["efficiency = " + frac("net production of consumers", "GPP") + " × 100%", "Use the NPP. The energy lost in respiration cannot be passed on."], ["efficiency = net production of producers − net production of consumers", "This gives the energy that is not transferred. It is not a percentage."]], "Efficiency = " + frac("net production of consumers", "net production of producers") + " × 100%", "Energy after the transfer goes on the top. Energy before the transfer goes on the bottom."),
          put([frac(f(C), f(N)) + " × 100%", [frac(f(N), f(C)) + " × 100%", "This is upside down. The consumers go on the top."], [frac(f(C), f(G)) + " × 100%", "This uses the GPP. Use the NPP."], [frac(f(C), f(R)) + " × 100%", "This uses the energy lost in respiration. Use the NPP."]], "Efficiency = " + frac(f(C), f(N)) + " × 100%", "The NPP that you calculated goes on the bottom."),
          num("What is the percentage efficiency?", p, "%", "Efficiency = " + p + "%", [[C / N, "Multiply by 100 to give a percentage."], [C / G * 100, "This uses the GPP. Use the NPP, " + f(N) + "."], [Math.round(C / G * 1000) / 10, "This uses the GPP. Use the NPP, " + f(N) + "."]], "Divide " + f(C) + " by " + f(N) + ". Then multiply by 100.")]
      };
    },
    nerve: function () {
      var v = pick([10, 20, 40, 50, 60, 80]), ms = pick([0.5, 2, 2.5, 4, 5]), m = r(v * ms / 1000), cm = r(m * 100), sec = r(ms / 1000);
      return {
        q: "Two electrodes are " + cm + " cm apart on an axon. An impulse takes " + ms + " ms to travel between them. Calculate the speed of conduction in m s⁻¹.",
        steps: [
          equation("speed = " + frac("distance", "time"), [["speed = " + frac("time", "distance"), "This is upside down. The unit m s⁻¹ tells you: metres for each second."], ["speed = distance × time", "Do not multiply. The unit m s⁻¹ tells you: metres for each second."], ["speed = distance − time", "Do not subtract. The unit m s⁻¹ tells you: metres for each second."]], "The unit is m s⁻¹: metres for each second."),
          num("Check the units. Change " + cm + " cm into m.", m, "m", "Distance = " + frac(cm, 100) + " = " + m + " m", [[cm / 1000, "Divide by 100, not by 1000. There are 100 cm in 1 m."], [cm * 100, "Divide by 100. A metre is larger than a centimetre."], [cm / 10, "There are 100 cm in 1 m, not 10."]], "1 m = 100 cm."),
          num("Check the units. Change " + ms + " ms into s.", sec, "s", "Time = " + frac(ms, 1000) + " = " + sec + " s", [[ms / 100, "Divide by 1000, not by 100."], [ms * 1000, "Divide by 1000. A second is longer than a millisecond."]], "1 s = 1000 ms."),
          put([frac(m, sec), [frac(sec, m), "This is upside down. The distance goes on the top."], [frac(cm, ms), "This uses cm and ms. Use m and s."], [m + " × " + sec, "Do not multiply. The equation divides."]], "Speed = " + frac(m, sec), "Distance goes on the top. Use metres and seconds."),
          num("What is the speed of conduction?", v, "m s⁻¹", "Speed = " + v + " m s⁻¹", [[cm / ms, "This uses cm and ms. Use " + m + " m and " + sec + " s."], [m / ms, "This uses the time in ms. Use " + sec + " s."], [sec / m, "This is upside down. Divide " + m + " by " + sec + "."]], "Divide " + m + " by " + sec + ".")]
      };
    },
    basefreq: function () {
      var A = pick([18, 20, 22, 24, 28, 30, 32, 35]), G = 50 - A, n = pick([400, 600, 1000, 2000]);
      return {
        q: "A double-stranded DNA molecule contains " + f(n) + " bases. " + A + "% of the bases are adenine. Calculate the number of guanine bases in this molecule.",
        steps: [
          num("What percentage of the bases are thymine?", A, "%", "Thymine = adenine = " + A + "%", [[100 - A, "This is all of the other bases together."], [G, "This is guanine or cytosine. Adenine pairs with thymine."]], "Adenine pairs with thymine, so their percentages are equal."),
          num("What percentage of the bases are guanine and cytosine together?", 2 * G, "%", "Guanine + cytosine = 100 − " + A + " − " + A + " = " + 2 * G + "%", [[100 - A, "Subtract the thymine as well as the adenine."], [G, "This is only one of them. Find both together first."]], "The four bases add up to 100%."),
          num("What percentage of the bases are guanine?", G, "%", "Guanine = " + frac(2 * G, 2) + " = " + G + "%", [[2 * G, "This is guanine and cytosine together. Halve it."]], "Guanine pairs with cytosine, so their percentages are equal."),
          num("How many guanine bases are there?", n * G / 100, "bases", "Number of guanine bases = " + frac(G, 100) + " × " + f(n) + " = " + f(n * G / 100), [[n * A / 100, "This is the number of adenine bases."], [n * 2 * G / 100, "This is guanine and cytosine together."], [n * G, "Divide by 100, because " + G + " is a percentage."]], "Find " + G + "% of " + f(n) + ".")]
      };
    },
    gratio: function () {
      var c = pick(["cystic fibrosis", "albinism", "phenylketonuria"]), boy = pick(["boy", "girl"]);
      return {
        q: "A recessive allele that is not sex-linked causes " + c + ". Two parents are both heterozygous. Calculate the probability that their next child is a " + boy + " with " + c + ".",
        steps: [
          choose("The alleles are A and a. What are the possible genotypes of the children?", ["AA, Aa, Aa, aa", ["AA, AA, Aa, aa", "Each parent makes A and a gametes in equal numbers. Draw the Punnett square again."], ["Aa, Aa, aa, aa", "This is the cross Aa × aa. Both parents are heterozygous here."], ["AA, Aa, aa, aa", "Each parent makes A and a gametes in equal numbers. Draw the Punnett square again."]], "Aa × Aa gives AA, Aa, Aa, aa", "Draw a Punnett square for Aa × Aa."),
          num("What is the probability that a child has " + c + "? Give a decimal.", 0.25, "", "Probability of " + c + " = " + frac(1, 4) + " = 0.25", [[0.75, "This is the probability that a child does not have it. The condition is recessive."], [0.5, "Two of the four are Aa. They are carriers and do not have the condition."], [25, "This is the percentage. Give a decimal."]], "The allele is recessive, so only aa has the condition."),
          num("What is the probability that a child is a " + boy + "? Give a decimal.", 0.5, "", "Probability of a " + boy + " = 0.5", [[50, "This is the percentage. Give a decimal."], [0.25, "Half of all children are expected to be " + boy + "s."]], "There are two equally likely sexes."),
          put(["0.25 × 0.5", ["0.25 + 0.5", "Both must happen, so multiply."], [frac("0.25", "0.5"), "Both must happen, so multiply."], ["0.75 × 0.5", "0.75 is the probability of not having the condition."]], "Probability of both = 0.25 × 0.5", "Both must happen. Multiply the two probabilities."),
          num("What is the probability of a " + boy + " with " + c + "?", 0.125, "", "Probability of both = 0.125", [[0.75, "This adds the probabilities. Multiply them."], [0.25, "This does not include the sex of the child."], [0.5, "This divides the probabilities. Multiply them."]], "Multiply 0.25 by 0.5.")]
      };
    },
    sdbar: function () {
      var x = pick([["mean mass of fruit", " g", "plants grown in shade", "plants grown in sunlight", 24, 58], ["mean root length", " mm", "seedlings grown in the dark", "seedlings grown in light", 24, 58], ["mean shell length", " mm", "snails from an exposed shore", "snails from a sheltered shore", 24, 40], ["mean resting heart rate", " beats min⁻¹", "athletes", "non-athletes", 50, 62]]);
      var over = Math.random() < 0.5, a = ri(x[4], x[5]), s = ri(3, 7), t = ri(3, 7), b = a + (over ? ri(2, s + t - 1) : s + t + ri(1, 6)), top = a + s, low = b - t, u = x[1], unit = u.trim();
      var yes = "The displayed ranges overlap; this alone does not establish statistical significance", no = "The displayed ranges do not overlap; this alone does not establish statistical significance";
      return {
        q: "The " + x[0] + " is " + a + " ± " + s + u + " for " + x[2] + " and " + b + " ± " + t + u + " for " + x[3] + ". The ± values are 2 standard deviations. How do the displayed ranges compare?",
        steps: [
          num("Look at the lower mean, " + a + u + ". What is the top of its range?", top, unit, "Top of the lower range = " + a + " + " + s + " = " + top + u, [[a - s, "This is the bottom of the range. Add the ± value."], [a + 2 * s, "The ± value is already 2 standard deviations. Do not double it."]], "Add the ± value to the mean."),
          num("Look at the higher mean, " + b + u + ". What is the bottom of its range?", low, unit, "Bottom of the higher range = " + b + " − " + t + " = " + low + u, [[b + t, "This is the top of the range. Subtract the ± value."], [b - 2 * t, "The ± value is already 2 standard deviations. Do not double it."]], "Subtract the ± value from the mean."),
          choose("Compare " + top + " with " + low + ". Which conclusion is correct?", [over ? yes : no, [over ? no : yes, over ? "The higher range starts at " + low + ", which is not above " + top + "." : "The higher range starts at " + low + ", which is above " + top + "."], ["The means are different, so the difference cannot be due to chance", "Different sample means do not by themselves establish statistical significance."], ["The standard deviations are different, so the results are not repeatable", "Standard deviation shows the spread around each mean. Compare the ranges."]], over ? yes : no, "Does the higher range start above " + top + "?")]
      };
    },
    chromo: function () {
      var x = pick([["human", 46], ["horse", 64], ["cat", 38], ["pea plant", 14], ["mouse", 40], ["onion plant", 16], ["tomato plant", 24]]), D = x[1], n = D / 2;
      return {
        q: "The diploid number of a " + x[0] + " is " + D + ". A cell divides by meiosis. Calculate the number of chromatids in each cell at metaphase II.",
        steps: [
          num("How many chromosomes are in each cell after meiosis I?", n, "chromosomes", "Chromosomes after meiosis I = " + frac(D, 2) + " = " + n, [[D, "This is the diploid number. Meiosis I separates the homologous chromosomes, so the number halves."], [2 * D, "Meiosis I halves the number of chromosomes."], [n / 2, "The number halves only once in meiosis, in meiosis I."]], "Homologous chromosomes are separated in meiosis I."),
          num("How many chromatids does each chromosome have at metaphase II?", 2, "chromatids", "Each chromosome has 2 sister chromatids", [[1, "The sister chromatids separate in anaphase II, after metaphase II."], [4, "A pair of homologous chromosomes has four chromatids. One chromosome has two."]], "DNA replicated before meiosis. The sister chromatids have not separated yet."),
          num("How many chromatids are in each cell?", D, "chromatids", "Chromatids in each cell = " + n + " × 2 = " + D, [[n, "This is the number of chromosomes. Each one has two chromatids."], [2 * D, "This is the number at metaphase I, before the homologous chromosomes separate."]], "Multiply the number of chromosomes by the number of chromatids in each one.")]
      };
    }
  });
})();
