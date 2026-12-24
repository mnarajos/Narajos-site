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
  window.SkillSteps.add({
    magu: function () {
      var M = pick([5000, 10000, 20000, 40000]), um = pick([0.5, 1.5, 2, 2.5, 4]), mm = r(um * M / 1000), I = mm * 1000;
      return {
        q: "In an electron micrograph, the image of a mitochondrion is " + mm + " mm long. The magnification is ×" + f(M) + ". Calculate the actual length of the mitochondrion in µm.",
        steps: [
          equation("actual size = " + frac("size of image", "magnification"), [["actual size = " + frac("magnification", "size of image"), "This is the wrong way round. The actual size is much smaller than the image."], ["actual size = size of image × magnification", "This would give a size larger than the image. The actual size is smaller."], ["actual size = magnification − size of image", "Magnification is how many times larger the image is, so divide."]], "The image is larger than the real object."),
          num("The answer must be in µm. Change " + mm + " mm into µm.", I, "µm", "Size of image = " + mm + " × 1000 = " + f(I) + " µm", [[mm / 1000, "Multiply by 1000. A micrometre is smaller than a millimetre."], [mm * 1e6, "This changes mm into nm. 1 mm = 1000 µm."], [mm * 100, "There are 1000 µm in 1 mm, not 100."]], "1 mm = 1000 µm."),
          num("What is the actual length?", um, "µm", "Actual size = " + frac(f(I), f(M)) + " = " + um + " µm", [[M / I, "This is the wrong way round. Divide the image size by the magnification."], [mm / M, "This is in mm. Use the image size in µm, " + f(I) + "."]], "Divide " + f(I) + " by " + f(M) + ".")]
      };
    },
    mitidx: function () {
      var N = pick([200, 250, 400, 500]), x = pick([0.04, 0.06, 0.08, 0.1, 0.12]), n = Math.round(N * x), c = pick([15, 20, 24]), t = r(x * c * 60);
      return {
        q: "A student counted " + N + " cells in a root tip squash. " + n + " of the cells were in mitosis. One cell cycle takes " + c + " hours. Estimate how many minutes a cell spends in mitosis.",
        steps: [
          equation("mitotic index = " + frac("number of cells in mitosis", "total number of cells"), [["mitotic index = " + frac("total number of cells", "number of cells in mitosis"), "This is upside down. The mitotic index is a fraction of all the cells."], ["mitotic index = " + frac("number of cells in mitosis", "number of cells not in mitosis"), "Divide by all of the cells that were counted."], ["mitotic index = total number of cells − number of cells in mitosis", "This gives the number of cells that are not in mitosis."]], "It is the fraction of all the cells that are in mitosis."),
          num("What is the mitotic index? Give it as a decimal.", x, "", "Mitotic index = " + frac(n, N) + " = " + x, [[N / n, "This is the wrong way round. Divide the cells in mitosis by the total."], [n / (N - n), "Divide by the total number of cells, not by the cells that are not in mitosis."], [x * 100, "This is the percentage. Give a decimal."]], "Mitotic index = " + frac("number of cells in mitosis", "total number of cells") + "."),
          num("The answer must be in minutes. Change " + c + " hours into minutes.", c * 60, "minutes", "Cell cycle = " + c + " × 60 = " + c * 60 + " minutes", [[c * 100, "There are 60 minutes in an hour, not 100."], [c / 60, "Multiply by 60. There are 60 minutes in each hour."]], "1 hour = 60 minutes."),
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
          num("What is the change in mass?", d, "g", "Change = " + (up ? E + " − " + S : S + " − " + E) + " = " + D + " g", [[s + e, "Do not add. Find the difference between the two masses."]], "Subtract the smaller mass from the larger mass."),
          choose("Which mass do you divide by?", ["The initial mass, " + S + " g", ["The final mass, " + E + " g", "A percentage change is always compared with the value at the start."], ["The mean mass, " + r((s + e) / 2).toFixed(2) + " g", "A percentage change is always compared with the value at the start."], ["The change in mass, " + D + " g", "The change goes on the top of the fraction."]], "Divide by the initial mass", "The change is compared with the mass at the start."),
          num("Calculate the percentage " + way + ".", a, "%", "Percentage " + way + " = " + frac(D, S) + " × 100% = " + a + "%", [[d / s, "Multiply by 100 to give a percentage."], [w, "This divides by the final mass. Divide by " + S + "."], [Math.round(w * 10) / 10, "This divides by the final mass. Divide by " + S + "."]], "Divide " + D + " by " + S + ". Then multiply by 100.")],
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
          num("What is the cardiac output in cm³ min⁻¹?", co, "cm³ min⁻¹", "Cardiac output = " + sv + " × " + h + " = " + f(co) + " cm³ min⁻¹", [[sv / h, "Do not divide. Multiply the stroke volume by the heart rate."], [sv * t, "Use the heart rate, " + h + ", not the time for one cycle."]], "Multiply " + sv + " by " + h + "."),
          num("Change " + f(co) + " cm³ into dm³.", co / 1000, "dm³ min⁻¹", "Cardiac output = " + frac(f(co), 1000) + " = " + r(co / 1000) + " dm³ min⁻¹", [[co / 100, "Divide by 1000, not by 100."], [co * 1000, "Divide by 1000. One dm³ is larger than one cm³."]], "1 dm³ = 1000 cm³.")]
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
        q: "A clear zone around an antibiotic disc is circular. Its diameter is " + D + " mm. Calculate the area of the circle. Use πr² and π = 3.14. Give your answer to 1 decimal place.",
        steps: [
          num("What is the radius?", R, "mm", "Radius = " + frac(D, 2) + " = " + R + " mm", [[D, "This is the diameter. The radius is half of it."], [D * 2, "The radius is half of the diameter. Do not double it."]], "The radius is half of the diameter."),
          num("What is r²?", R * R, "mm²", "r² = " + R + " × " + R + " = " + R * R + " mm²", [[2 * R, "r² means r × r. Do not multiply by 2."], [D * D, "Use the radius, " + R + " mm, not the diameter."]], "Multiply " + R + " by " + R + "."),
          num("What is the area?", A, "mm²", "Area = 3.14 × " + R * R + " = " + A.toFixed(1) + " mm²", [[2 * 3.14 * R, "This is the circumference, 2πr. Area = πr²."], [3.14 * R, "Use r², which is " + R * R + "."]], "Multiply " + R * R + " by 3.14.", 0.6)]
      };
    },
    respvol: function () {
      var D = pick([0.8, 1, 1.6, 2]), R = D / 2, l = pick([10, 15, 20, 25, 30, 40]), t = pick([4, 5, 10, 20]), V = r(3.14 * R * R * l), x = d2(V / t);
      return {
        q: "In a respirometer, the coloured liquid moved " + l + " mm in " + t + " minutes. The capillary tube has a diameter of " + D + " mm. Calculate the rate of oxygen uptake in mm³ min⁻¹. Use π = 3.14. Give your answer to 2 decimal places.",
        steps: [
          num("What is the radius of the tube?", R, "mm", "Radius = " + frac(D, 2) + " = " + R + " mm", [[D, "This is the diameter. The radius is half of it."], [D * 2, "The radius is half of the diameter. Do not double it."]], "The radius is half of the diameter."),
          num("Volume of oxygen = πr²l. What is the volume?", V, "mm³", "Volume = 3.14 × " + R + " × " + R + " × " + l + " = " + V + " mm³", [[3.14 * D * D * l, "This uses the diameter. Use the radius, " + R + " mm."], [3.14 * R * l, "The radius must be squared."], [3.14 * 2 * R * l, "r² means r × r. Do not multiply by 2."], [R * R * l, "Multiply by π as well."]], "3.14 × radius × radius × distance moved.", 0.02),
          num("What is the rate?", x, "mm³ min⁻¹", "Rate = " + frac(V, t) + " = " + x.toFixed(2) + " mm³ min⁻¹", [[V * t, "Do not multiply. Divide the volume by the time."], [t / V, "This is the wrong way round. Divide the volume by the time."], [l / t, "Use the volume, not the distance moved."]], "Divide " + V + " by " + t + ".", 0.0051)]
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
      var u = pick([20, 25, 40, 50]), E1 = 3 * u, d = pick([3, 4, 5, 6, 8]) * pick([1, -1]), O1 = E1 + d, O2 = u - d, n = 4 * u, s = d * d, a = d2(s / E1), b = d2(s / u), x = d2(s / E1 + s / u);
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
      var m = pick([5, 8, 10, 12]), a = m * ri(3, 7), b = pick([40, 50, 60, 80]), N = a / m * b;
      return {
        q: "Scientists caught, marked, and released " + a + " woodlice. A week later, they caught " + b + " woodlice, and " + m + " of these were marked. Estimate the size of the population.",
        steps: [
          choose("Which calculation gives the population size?", [frac("number in first sample × number in second sample", "number marked in second sample"), [frac("number in first sample × number marked in second sample", "number in second sample"), "Divide by the number that were marked in the second sample."], [frac("number in second sample", "number marked in second sample"), "Include the number in the first sample as well."], ["number in first sample + number in second sample", "Most of the population was never caught, so adding the samples is far too low."]], "Population = " + frac("number in first sample × number in second sample", "number marked in second sample"), "Multiply the two samples. Then divide by the number caught twice."),
          num("Multiply the numbers in the two samples.", a * b, "", a + " × " + b + " = " + f(a * b), [[a + b, "Multiply. Do not add."], [a * m, "Use the total number in the second sample, " + b + "."], [b * m, "Use the number in the first sample, " + a + "."]], "First sample: " + a + ". Second sample: " + b + "."),
          num("Divide by the number marked in the second sample. What is the population size?", N, "woodlice", "Population = " + frac(f(a * b), m) + " = " + N, [[a * b / a, "Divide by the number of marked woodlice in the second sample, " + m + "."], [a * b / b, "Divide by the number of marked woodlice in the second sample, " + m + "."]], "Divide " + f(a * b) + " by " + m + ".")]
      };
    }
  });
})();
