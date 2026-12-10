/* Original teaching families. Each task states the conditions needed for its predictions. */
(() => {
function withStimulus(stimulus, instruction, { examQuestion = false, instructionFirst = false } = {}) {
  const task = Array.isArray(instruction) ? instruction.join(" ") : instruction;
  // Keep the full prompt available to the assessment parser and saved-work review.
  const prompt = instructionFirst ? task + " " + stimulus : stimulus + " " + task;
  return { prompt, stimulus, instruction, examQuestion };
}

window.ALevelTeachingFamilies = {
  osmosis: {
    id: "osmosis",
    title: "Water potential and calibration",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Water moves by osmosis from a higher (less negative) water potential to a lower (more negative) one, across a partially permeable membrane.",
    figureFamily: null,
    keyFigure: 0,
    stepFigures: [null, 0, 0, 1, null, 2, 3, null],
    stepHeadings: [
      "",
      "Water potential",
      "Comparing negative numbers",
      "The direction of osmosis",
      "Effects on cells",
      "Finding a tissue's water potential (RP3)",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Water potential (ψ) measures how likely water is to move out of a solution. Pure water has the highest water potential: 0 kPa. Adding solutes lowers it, so solutions have negative values.",
      "With negative numbers, the one closer to zero is higher. So −200 kPa is higher than −600 kPa.",
      "Osmosis is the net movement of water from a higher to a lower water potential, across a partially permeable membrane. Water molecules still cross both ways; the net flow is one way.",
      "In a solution with a higher water potential, an animal cell takes in water and may burst. In a lower one, it loses water and shrinks. Plant cells do not burst: the cell wall stops them.",
      "Put equal-sized pieces of tissue in a range of solutions. Record the percentage change in mass. Plot it against the water potential of each solution, and draw a line of best fit.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "Use the same idea without the graph.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "In diffusion, which way is the net movement of particles?", "options": [["From high to low concentration", ""], ["From low to high concentration", "That needs energy: active transport."], ["There is no net movement", "There is net movement while a concentration gradient exists."]], "answer": 0, "why": "Net movement is down the concentration gradient, from high to low.", "hints": ["Think of a drop of ink spreading."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which has the highest water potential?", "options": [["A strong sugar solution", "More solute means a lower (more negative) water potential."], ["Pure water", ""], ["A weak sugar solution", "Any solute makes the water potential lower than pure water."]], "answer": 1, "why": "Pure water is 0 kPa, the highest possible.", "hints": ["Which has no solute?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which water potential is higher?", "options": [["−900 kPa", "−900 is further from zero, so it is lower."], ["−350 kPa", ""], ["They are equal", "They are different values."]], "answer": 1, "why": "−350 kPa is closer to zero, so it is higher.", "hints": ["Which is closer to zero?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A cell is at −700 kPa. The solution around it is at −300 kPa. Which way is the net movement of water?", "options": [["Into the cell", ""], ["Out of the cell", "Water moves to the lower (more negative) water potential: the cell, at −700 kPa."], ["No net movement", "The two water potentials are different, so there is net movement."]], "answer": 0, "why": "−300 is higher than −700, so water moves from the solution into the cell.", "hints": ["Which is closer to zero?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Red blood cells are put in pure water. What happens?", "options": [["They burst", ""], ["They shrink", "Pure water has a higher water potential than the cytoplasm, so water moves in."], ["Nothing changes", "There is a water-potential gradient, so water moves."]], "answer": 0, "why": "Water enters by osmosis. With no cell wall, the cells swell and burst.", "hints": ["Pure water is 0 kPa. What is the cytoplasm?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why record the percentage change in mass, not the change in grams?", "options": [["The pieces may start with different masses", ""], ["Percentages are always more accurate", "The reason is fair comparison between pieces with different starting masses."], ["The balance only reads percentages", "A balance reads mass; you calculate the percentage."]], "answer": 0, "why": "Percentage change lets you compare pieces that started with different masses.", "hints": ["Do all pieces start at exactly the same mass?"]},
      {"label": "Try this question", "kind": "number", "prompt": "Read the graph. At what water potential does the tissue have no change in mass? Include the sign.", "answer": -400, "why": "The line crosses 0% at −400 kPa, so the tissue's water potential is about −400 kPa.", "hints": ["Start at 0% on the change-in-mass axis."], "unit": "kPa", "numberFeedback": {"400": "Water potentials here are negative: −400 kPa."}, "worked": ["Find 0% on the change-in-mass axis: no net gain or loss of water.", "Move across to the line of best fit.", "Move down to the water-potential axis and read the value: −400 kPa.", "At this point the solution and the tissue have the same water potential, so the tissue is about −400 kPa."]},
      {"label": "Try another", "kind": "choice", "prompt": "Potato pieces gain mass in a −200 kPa solution. What does this tell you about the potato's water potential?", "options": [["It is lower (more negative) than −200 kPa", ""], ["It is higher than −200 kPa", "If it were higher, water would leave the potato and it would lose mass."], ["It is exactly −200 kPa", "Then there would be no change in mass."]], "answer": 0, "why": "Water moved into the potato, so the potato has the lower water potential.", "hints": ["Water moves to the lower water potential."]},
    ],
    tasks: [
      {
        kind: "choice",
        ...withStimulus(
          "Guided practice. A cell is at −700 kPa and the surrounding solution at −300 kPa.",
          "Predict net movement.",
        ),
        options: ["Into the cell", "Out of the cell", "No net movement"],
        answer: 0,
        why: "−300 kPa is higher than −700 kPa. Water enters across the partially permeable membrane.",
        hints: ["Which of the two values is closer to zero?", "The solution has the higher water potential."],
        guided: true,
      },
      {
        kind: "number",
        wordHelp: { incidental: ["estimate"] },
        ...withStimulus(
          "A calibration line crosses 0% change at −500 kPa.",
          "Estimate the tissue water potential in kPa.",
        ),
        answer: -500,
        why: "The intercept estimates the tissue water potential. Include the negative sign.",
        hints: ["Start at 0% mass change. Which axis gives the tissue estimate?", "Read the intercept on the horizontal axis, including its sign."],
        unit: "kPa",
      },
      {
        kind: "choice",
        ...withStimulus(
          "A cell and solution are both at −450 kPa.",
          "What occurs?",
        ),
        options: [
          "Water crosses in both directions with no net movement",
          "All water movement stops",
          "Water only leaves the cell",
        ],
        answer: 0,
        why: "Equal water potentials give no net movement while molecules still cross.",
        hints: ["Compare the two water potentials before predicting net movement.", "Equal water potentials give no net movement while molecules still cross."],
      },
      {
        kind: "writing",
        prompt:
          "Explain why a tissue gains mass at −200 kPa if its initial water potential is −600 kPa.",
        points: [
          "The solution has the higher water potential.",
          "Water enters cells by osmosis across partially permeable membranes.",
          "Net water uptake increases tissue mass.",
        ],
      },
    ],
    visual: "calibration",
    catchup: "a2-osmosis",
    misconception:
      "Treating a more negative value as the higher water potential or reading a calibration intercept on the wrong axis.",
    specification: "3.2.3 / RP3",
    schemaVersion: 1,
  },
  countercurrent: {
    id: "countercurrent",
    title: "Countercurrent exchange",
    topics: ["a3"],
    papers: ["p1", "p3"],
    principle:
      "Compare the two fluids at the same physical position, following each flow direction.",
    model: [
      "Compare dissolved oxygen in water and blood at the same point. The model readings represent oxygen available for diffusion. In real gills, oxygen diffuses from higher to lower oxygen partial pressure.",
      "Follow the arrows. At the highlighted position, compare the water with the blood immediately next to it.",
      "Now compare every pair. Blood enters on the right at 30 units and leaves on the left at 90. The gradient stays in the same direction along the exchange surface.",
      "In parallel flow the fluids move in the same direction. At the last position the model readings are equal, so there is no net oxygen diffusion there. The model readings do not count oxygen bound to haemoglobin.",
    ],
    tasks: [
      {
        kind: "choice",
        ...withStimulus(
          "Guided practice. In the model, one position shows a dissolved oxygen reading of 60 units in water and 50 units in blood.",
          "In which direction is there net oxygen diffusion?",
        ),
        options: ["Water to blood", "Blood to water", "Neither"],
        answer: 0,
        why: "At that position the water has more dissolved oxygen in the model. The resulting gradient gives net diffusion into the blood.",
        hints: ["Compare water and blood at the same position.", "The model shows a higher dissolved oxygen reading in the water."],
        guided: true,
      },
      {
        kind: "choice",
        ...withStimulus(
          "Two aqueous solutions flow in opposite directions on either side of a membrane that the dissolved nutrient can cross. At every position the donor solution has a higher nutrient concentration than the receiver solution.",
          "What follows?",
        ),
        options: [
          "Net diffusion can continue along its length",
          "Opposite flow makes diffusion active transport",
          "The two fluids must have equal inlet concentrations",
        ],
        answer: 0,
        why: "The local concentration difference permits diffusion along the whole exchange surface.",
        hints: ["Can you find any point along the membrane where the two concentrations are equal?", "The local concentration difference permits diffusion along the whole exchange surface."],
      },
      {
        kind: "writing",
        prompt: "Use the model to explain why changing from parallel to countercurrent blood flow can improve oxygen uptake.",
        points: [
          "With countercurrent flow, water has a higher dissolved oxygen reading than the adjacent blood at each position in the model.",
          "Countercurrent flow maintains a gradient from water to blood along the lamella. In the parallel-flow model the gradient reaches zero at the end.",
          "Net oxygen diffusion into the blood can continue along more of the exchange surface, increasing uptake.",
        ],
        reviewNote: "Across a real gill, oxygen partial pressure is the driving gradient. In this model, dissolved oxygen readings represent that gradient.",
      },
    ],
    visual: "countercurrent",
    catchup: "a3-fish",
    misconception:
      "Comparing inlet values instead of concentrations at the same physical position.",
    specification: "3.3.2",
    schemaVersion: 1,
  },
  calvin: {
    id: "calvin",
    title: "Follow the Calvin cycle",
    topics: ["a5"],
    papers: ["p2", "p3"],
    principle:
      "Track carbon compounds separately from energy and reducing power.",
    model: [
      "Recall the light-dependent reaction supplies ATP and reduced NADP. The Calvin cycle occurs in the stroma.",
      "Rubisco catalyses fixation of one CO₂ onto a five-carbon RuBP molecule. The unstable six-carbon intermediate forms two three-carbon GP molecules.",
      "GP is reduced to triose phosphate (TP). ATP supplies energy and reduced NADP supplies reducing power. NADP returns to the light-dependent reaction.",
      "For three CO₂, six GP form and are reduced to six TP. Five TP regenerate three RuBP using ATP. One TP is a net output for making other organic substances.",
      "The cycle can continue only if RuBP is regenerated. Two net TP contain enough carbon for a six-carbon carbohydrate, through further reactions.",
    ],
    tasks: [
      {
        kind: "choice",
        ...withStimulus(
          "Guided practice. The supply of reduced NADP becomes limiting while ATP remains available.",
          "Which stage is directly restricted?",
        ),
        options: [
          "Reduction of GP to TP",
          "Fixation of CO₂ by rubisco",
          "Diffusion of CO₂ through stomata",
        ],
        answer: 0,
        why: "GP reduction requires reducing power from reduced NADP, as well as ATP.",
        hints: ["Follow carbon from carbon dioxide into the first stable product.", "GP reduction requires reducing power from reduced NADP, as well as ATP."],
        guided: true,
      },
      {
        kind: "choice",
        ...withStimulus(
          "In a chloroplast, ATP production stops. As existing ATP is used up, the supply becomes limiting.",
          "Which conclusion is justified?",
        ),
        options: [
          "Both GP reduction and RuBP regeneration are restricted",
          "Only CO₂ entry is restricted",
          "TP production continues indefinitely",
        ],
        answer: 0,
        why: "ATP is required in GP reduction and in regeneration. Predictions about pool sizes depend on timing.",
        hints: ["Find the step that makes TP. Which two light-dependent products does it use?", "ATP is required in GP reduction and in regeneration. Predictions about pool sizes depend on timing."],
      },
      {
        kind: "writing",
        prompt:
          "Explain why GP may initially accumulate after transfer to darkness.",
        points: [
          "Less ATP and reduced NADP become available from the light-dependent reaction.",
          "Reduction of GP to TP slows.",
          "GP can initially accumulate while carbon fixation continues, before substrates become limiting.",
        ],
      },
    ],
    visual: "calvin",
    catchup: "a5-calvin",
    misconception:
      "Confusing carbon fixation, reduction, energy supply and regeneration.",
    specification: "3.5.1",
    schemaVersion: 1,
  },
  dihybrid: {
    id: "dihybrid",
    title: "Derive gametes and crosses",
    topics: ["a7"],
    papers: ["p2", "p3"],
    principle:
      "Each gamete gets one allele of each gene. For genes on different chromosomes, the four gamete types are equally likely, so a cross between two double heterozygotes gives 16 equally likely boxes.",
    figureFamily: "dihy",
    keyFigure: 1,
    stepFigures: [null, 0, 1, 2, 3, 4, 5, null, null, null],
    stepHeadings: [
      "",
      "Two genes at once",
      "Gametes",
      "Independent assortment",
      "The Punnett square",
      "The 9 : 3 : 3 : 1 ratio",
      "A test cross",
      "When results do not fit",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "A dihybrid cross follows two genes at the same time. In pea seeds, R (round) is dominant to r (wrinkled), and Y (yellow) is dominant to y (green). Each plant has two alleles of each gene, so its genotype has four letters, such as RrYy.",
      "Meiosis puts one allele of each gene into every gamete. So a gamete from RrYy carries R or r, and Y or y.",
      "If the two genes are on different chromosome pairs, the pairs line up independently in meiosis. So the four gametes RY, Ry, rY and ry are equally likely.",
      "For RrYy × RrYy, write one parent's four gametes along the top and the other parent's four down the side. Fill each box with one gamete from each parent.",
      "Group the 16 boxes by phenotype. With complete dominance: 9 round yellow, 3 round green, 3 wrinkled yellow and 1 wrinkled green.",
      "Crossing RrYy with rryy is a test cross. rryy makes only ry gametes, so each offspring shows which gamete came from the other parent: 1 : 1 : 1 : 1.",
      "Real counts rarely match a ratio exactly, because fertilisation is random. A big difference can mean the genes are linked or that one gene affects the other. The next lessons cover both.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "In a monohybrid cross Tt × Tt, what fraction of the offspring are tt?", "options": [["½", "½ of the gametes from one parent are t. Both gametes must be t: ½ × ½."], ["¼", ""], ["¾", "¾ show the dominant phenotype (TT or Tt)."], ["0", "Both parents carry t, so tt is possible."]], "answer": 1, "why": "½ × ½ = ¼, the 1 in a 3 : 1 ratio.", "hints": ["Draw the 2 × 2 Punnett square."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is a dihybrid genotype?", "options": [["RY", "That is a gamete: one allele of each gene."], ["Rr", "That shows only one gene."], ["RrYy", ""], ["RrY", "Each gene needs two alleles."]], "answer": 2, "why": "RrYy: two alleles of the shape gene and two of the colour gene.", "hints": ["Count the alleles for each gene."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which of these is NOT a possible gamete from RrYy?", "options": [["RY", "RY has one allele of each gene, so it is possible."], ["Rr", ""], ["ry", "ry has one allele of each gene, so it is possible."], ["rY", "rY has one allele of each gene, so it is possible."]], "answer": 1, "why": "Rr has two alleles of the same gene and none of the colour gene. A gamete has one allele of each gene.", "hints": ["A gamete needs one letter for shape and one for colour."]},
      {"label": "Quick check", "kind": "number", "prompt": "What fraction of the gametes from RrYy are ry? Give a decimal.", "answer": 0.25, "why": "Four equally likely gametes, so each is ¼ = 0.25.", "hints": ["There are four gamete types, all equally likely."], "unit": "fraction", "numberFeedback": {"0.5": "There are four gamete types, not two. Each is ¼."}},
      {"label": "Quick check", "kind": "number", "prompt": "How many boxes does this Punnett square have?", "answer": 16, "why": "4 gametes × 4 gametes = 16 boxes.", "hints": ["Multiply the number of gametes from each parent."], "numberFeedback": {"8": "That adds 4 + 4. Multiply: 4 × 4.", "4": "Each parent makes four gametes, so 4 × 4."}},
      {"label": "Quick check", "kind": "choice", "prompt": "What fraction of the offspring are wrinkled and green (rryy)?", "options": [["1/16", ""], ["1/4", "¼ is the chance of wrinkled alone (rr). It must also be green (yy)."], ["3/16", "3/16 is round green or wrinkled yellow."], ["9/16", "9/16 is round yellow, both dominant phenotypes."]], "answer": 0, "why": "Only 1 of the 16 boxes is rryy: ¼ × ¼ = 1/16.", "hints": ["Find the box that has rr and yy."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What phenotype ratio do you expect from RrYy × rryy, if the genes are not linked?", "options": [["9 : 3 : 3 : 1", "That is for RrYy × RrYy."], ["1 : 1 : 1 : 1", ""], ["3 : 1", "That is a monohybrid ratio."], ["1 : 2 : 1", "That is a monohybrid genotype ratio."]], "answer": 1, "why": "Four equally likely gametes, each joined with ry, give four phenotypes in equal numbers.", "hints": ["How many different gametes does rryy make?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A test cross gives far more parental-type offspring than 1 : 1 : 1 : 1 predicts. Which is the best explanation?", "options": [["The genes are on different chromosomes", "Then they would assort independently and give about 1 : 1 : 1 : 1."], ["The genes are linked on the same chromosome", ""], ["One allele is dominant", "Dominance does not change a test-cross ratio."]], "answer": 1, "why": "Linked genes tend to be inherited together, so parental combinations are more common.", "hints": ["Which idea keeps alleles together?"]},
      {"label": "Try this question", "kind": "number", "prompt": "Two pea plants, both RrYy, are crossed. They produce 160 offspring. How many are expected to be round and green?", "answer": 30, "why": "R_yy is 3/16 of the offspring: 3/16 × 160 = 30.", "hints": ["Round and green is R_yy. How many of the 16 boxes is that?"], "numberFeedback": {"10": "That is 1/16, the wrinkled green (rryy) class. Round green is R_yy: 3 of 16.", "90": "That is 9/16, the round yellow class.", "40": "That is ¼. Round green is 3 of the 16 boxes."}, "worked": ["Each RrYy parent makes four equally likely gametes: RY, Ry, rY and ry.", "A 4 × 4 Punnett square gives 16 equally likely boxes.", "Round and green means at least one R and two y: R_yy.", "3 of the 16 boxes are R_yy (RRyy, Rryy, Rryy).", "Expected number = 3/16 × 160 = 30."]},
      {"label": "Try another", "kind": "number", "prompt": "RrYy × RrYy gives 320 offspring. How many are expected to be wrinkled and yellow (rrY_)?", "answer": 60, "why": "rrY_ is 3/16: 3/16 × 320 = 60.", "hints": ["Wrinkled and yellow is 3 of the 16 boxes."], "numberFeedback": {"20": "That is 1/16 (rryy). Wrinkled yellow is rrY_: 3 of 16.", "180": "That is 9/16, round yellow."}},
    ],
    tasks: [
      {
        kind: "multi",
        prompt:
          "Guided practice. Select all gametes from Aabb, with normal segregation.",
        options: ["Ab", "ab", "AB", "Aa"],
        answer: [0, 1],
        why: "The first locus contributes A or a. The second can contribute only b.",
        hints: ["Take one allele from each of the two loci.", "Both gametes end in b."],
        guided: true,
      },
      {
        kind: "number",
        prompt:
          "In an unlinked AaBb × aabb test cross, what fraction is expected to be aabb? Give a decimal.",
        answer: 0.25,
        why: "ab from AaBb has probability ¼. The other parent always supplies ab.",
        hints: ["Which gamete must each parent contribute for the offspring to be aabb?", "The aabb parent has one possible gamete. Consider the AaBb parent next."],
        unit: "fraction",
      },
      {
        kind: "choice",
        ...withStimulus(
          "A test cross AB/ab × ab/ab produces 82 AB/ab, 78 ab/ab, 21 Ab/ab and 19 aB/ab offspring. The alleles shown together are on the same chromosome.",
          "Which interpretation best explains the results?",
        ),
        options: [
          "The loci may be linked: parental combinations are more frequent than recombinants",
          "The loci must be unlinked because all four combinations occur",
          "The loci are linked because recombination never occurs",
        ],
        answer: 0,
        why: "The recessive parent supplies ab, so offspring reveal the other parent's gametes. AB and ab are parental combinations; Ab and aB can arise through crossing over. The unequal counts support linkage, but a statistical test would assess the evidence against independent assortment.",
        hints: ["Which two allele combinations were together on chromosomes in the heterozygous parent?", "Compare the two parental counts with the two recombinant counts; crossing over can produce recombinants."],
      },
    ],
    visual: "punnett",
    catchup: "a7-dihybrid",
    misconception:
      "Giving a gamete two alleles at one locus or applying 9:3:3:1 universally.",
    specification: "3.7.1",
    schemaVersion: 1,
  },
  a7genepool: {
    id: "a7genepool",
    title: "Populations, gene pools and allele frequencies",
    topics: ["a7"],
    papers: ["p2", "p3"],
    principle:
      "Each person has two alleles of each gene, one from each parent. An allele's frequency is the share of all the copies in a population that are that allele.",
    keyFigure: 1,
    stepFigures: [null, 1, 2, 3, 3, null, null, null],
    stepHeadings: [
      "Check of earlier learning",
      "Two alleles each",
      "The gene pool",
      "Allele frequency",
      "The frequencies add up to 1",
      "The Hardy–Weinberg principle",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "You inherit one copy of each gene from your mother and one from your father. So every person has two alleles of each gene. The two can be the same (AA or aa) or different (Aa).",
      "A population is a group of one species, in one place at one time, that can interbreed. Its gene pool is all of its alleles. For one gene, we take both alleles from every person.",
      "An allele frequency is the share of the copies that are that allele: copies of the allele ÷ all copies of the gene. Write it as a decimal.",
      "Every copy of this gene is either A or a, so the two allele frequencies always add up to 1.",
      "The Hardy–Weinberg principle predicts that allele frequencies stay the same from one generation to the next. This holds only if there is no mutation, no selection and no migration, mating is random and the population is large.",
      "Now count alleles in a real sample. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "What is an allele?", "options": [["A whole chromosome", "A chromosome carries many genes. An allele is one version of a single gene."], ["A version of a gene", ""], ["A characteristic, such as eye colour", "That is the characteristic. Alleles are versions of the gene that affects it."], ["Two genes that are always inherited together", "That describes linked genes. An allele is one version of a gene."]], "answer": 1, "why": "An allele is a version of a gene. For example, a gene for flower colour can have a purple allele and a white allele.", "hints": ["Think of a gene with a dominant form and a recessive form."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How many alleles of this gene does each person in the diagram carry?", "options": [["One", "Look under one person in the diagram: there are two circles, one from each parent."], ["Two", ""], ["Four", "Four would be two people's alleles. Each person has one from each parent."]], "answer": 1, "why": "Two: one from their mother and one from their father.", "hints": ["Count the circles under one person."]},
      {"label": "Quick check", "kind": "number", "prompt": "Five people each carry two alleles of the gene. How many copies of the gene are in the gene pool?", "answer": 10, "unit": "copies", "why": "5 × 2 = 10 copies. Count alleles, not people.", "hints": ["Each person adds two copies."], "numberFeedback": {"5": "That counts people. Each person carries two copies of the gene."}},
      {"label": "Quick check", "kind": "number", "prompt": "What is the frequency of allele a in this gene pool? Give a decimal.", "answer": 0.3, "unit": "frequency", "why": "3 ÷ 10 = 0.3.", "hints": ["Copies of a ÷ all 10 copies."], "numberFeedback": {"3": "That is the number of copies. Divide by all 10 copies.", "0.6": "That divides by the 5 people. Divide by the 10 copies instead."}},
      {"label": "Quick check", "kind": "number", "prompt": "The frequency of a is 0.3. What is the frequency of A?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7. Check: 7 of the 10 copies are A.", "hints": ["The two frequencies add up to 1."], "numberFeedback": {"1.3": "The two frequencies add up to 1, so subtract: 1 − 0.3."}},
      {"label": "Quick check", "kind": "choice", "prompt": "What does the Hardy–Weinberg principle predict about allele frequencies from one generation to the next?", "options": [["Dominant alleles become more common", "Being dominant does not make an allele more common. The principle predicts no change."], ["They stay the same", ""], ["Recessive alleles slowly disappear", "Heterozygotes keep recessive alleles in the gene pool. The principle predicts no change."], ["They change at random", "A large population avoids chance changes. The principle predicts no change."]], "answer": 1, "why": "They stay the same, as long as all five conditions hold.", "hints": ["Read the first sentence of the text above."]},
      {"label": "Try this question", "kind": "number", "prompt": "In a sample of 50 people, 18 are AA, 24 are Aa and 8 are aa. What is the frequency of allele a? Give a decimal.", "answer": 0.4, "why": "Copies of a = 24 + 2 × 8 = 40. All copies = 2 × 50 = 100. 40 ÷ 100 = 0.4.", "hints": ["Each aa person has two copies of a; each Aa person has one."], "numberFeedback": {"0.16": "That is the share of aa people (8 ÷ 50). Count alleles instead.", "0.32": "Each aa person has two copies of a: 24 + 2 × 8.", "0.8": "Divide by all copies (100), not by people (50)."}, "worked": ["Each person has two copies, so 50 people have 100 copies.", "Each Aa person has one a: 24 copies.", "Each aa person has two a: 2 × 8 = 16 copies.", "Copies of a = 24 + 16 = 40.", "Frequency of a = 40 ÷ 100 = 0.4."]},
      {"label": "Try another", "kind": "number", "prompt": "In 40 people, 25 are AA, 10 are Aa and 5 are aa. What is the frequency of allele A?", "answer": 0.75, "why": "Copies of A = 2 × 25 + 10 = 60. All copies = 80. 60 ÷ 80 = 0.75.", "hints": ["Each AA person has two copies of A."], "numberFeedback": {"0.625": "That is the share of AA people. Count alleles.", "1.5": "Divide by all copies (80), not people (40)."}},
    ],
    tasks: [
      {
        kind: "number",
        guided: true,
        prompt: "Four people carry 8 copies of a gene. Two copies are allele B. What is the frequency of B? Give a decimal.",
        answer: 0.25,
        unit: "frequency",
        hints: ["Four people with two alleles each carry 8 copies. Divide the copies of B by all 8 copies."],
        why: "2 ÷ 8 = 0.25.",
        numberFeedback: { 0.5: "That divides by the 4 people. Each person carries two copies, so divide by 8 copies." },
      },
      {
        kind: "number",
        prompt: "In a sample of 20 diploid individuals, 4 are AA, 10 are Aa and 6 are aa. What is the frequency of allele a? Give a decimal.",
        answer: 0.55,
        unit: "frequency",
        hints: [
          "Count alleles, not individuals. How many copies of the gene do 20 diploid individuals carry?",
          "Each aa individual has two copies of a and each Aa individual has one.",
        ],
        why: "20 individuals carry 40 copies. The aa individuals carry 12 copies of a and the Aa individuals carry 10, so 22 ÷ 40 = 0.55.",
        numberFeedback: {
          0.3: "0.3 is the proportion of individuals that are aa (6 ÷ 20). Count copies of the allele instead.",
          0.45: "0.45 is the frequency of A. Check which allele the question asks for.",
          0.5: "0.5 is the proportion of individuals that are heterozygous (10 ÷ 20), not an allele frequency.",
        },
      },
      {
        kind: "choice",
        prompt: "Which change would mean that the Hardy–Weinberg principle no longer applies to a population?",
        options: [
          "Individuals with one genotype leave more offspring than the others",
          "The population contains a large number of individuals",
          "Individuals mate at random",
        ],
        answer: 0,
        hints: ["Two of these are conditions for the principle to apply. Which one breaks a condition?"],
        why: "Different reproductive success is selection, which can change allele frequencies. A large population and random mating are conditions of the principle.",
      },
      {
        kind: "writing",
        hints: ["Is the principle a prediction under stated conditions, or a description of what always happens?"],
        prompt: "A student says: ‘The Hardy–Weinberg principle shows that allele frequencies never change in real populations.’ Explain what is wrong with this statement.",
        points: [
          "The principle is a model that predicts frequencies stay the same only if its conditions are met: no selection, mutation or migration, random mating and a large population.",
          "Real populations often break one or more of these conditions, so their allele frequencies can change.",
          "The model gives an expected value to compare with observations; it does not say that frequencies cannot change.",
        ],
      },
    ],
    catchup: "a7-genepool",
    misconception:
      "Counting individuals instead of gene copies, or treating the Hardy–Weinberg principle as a rule that real populations always follow.",
    specification: "3.7.2",
    schemaVersion: 1,
  },
  a7hweq: {
    id: "a7hweq",
    title: "The Hardy–Weinberg equations",
    topics: ["a7"],
    papers: ["p2", "p3"],
    principle:
      "p and q are allele frequencies, and p + q = 1. p², 2pq and q² are the frequencies of the genotypes AA, Aa and aa, and they also add up to 1.",
    figureFamily: "hardy",
    keyFigure: 1,
    stepFigures: [null, 1, 0, 2, 3, 4, 5, 6],
    stepHeadings: [
      "Check of earlier learning",
      "Two equations",
      "p and q",
      "p + q = 1",
      "The genotype terms",
      "Putting numbers into the terms",
      "The genotypes add up to 1",
      "Allele or genotype?",
    ],
    model: [
      "",
      "Hardy–Weinberg uses two equations. p + q = 1 is about the alleles in the gene pool. p² + 2pq + q² = 1 is about the genotypes of the individuals.",
      "p is the frequency of the dominant allele (A). q is the frequency of the recessive allele (a). This gene pool has 10 copies: 7 A and 3 a.",
      "Every copy of the gene is either A or a, so p + q = 1. If you know one allele frequency, take it away from 1 to get the other.",
      "In p² + 2pq + q² = 1, each term is the frequency of one genotype: p² for homozygous dominant (AA), 2pq for heterozygous (Aa) and q² for homozygous recessive (aa).",
      "To use a term, put in the values of p and q. p² means p × p, q² means q × q, and 2pq means 2 × p × q.",
      "Every individual is AA, Aa or aa, so the three genotype frequencies add up to 1. If you know two of them, take them away from 1 to get the third.",
      "p and q are allele frequencies. p², 2pq and q² are genotype frequencies: they describe individuals. Mixing them up is the most common mistake.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "number", "prompt": "A gene pool has 20 copies of a gene. 5 of them are allele a. What is the frequency of a? Give a decimal.", "answer": 0.25, "unit": "frequency", "why": "5 ÷ 20 = 0.25.", "hints": ["Copies of a ÷ all copies."], "numberFeedback": {"5": "That is the number of copies. Divide by all 20 copies.", "4": "That is 20 ÷ 5. Divide the other way: copies of a ÷ all copies."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which equation is about genotypes?", "options": [["p + q = 1", "That one is about the alleles in the gene pool."], ["p² + 2pq + q² = 1", ""], ["Both of them", "Only one is about genotypes. p + q = 1 is about alleles."]], "answer": 1, "why": "p² + 2pq + q² = 1 is about genotypes. p + q = 1 is about alleles.", "hints": ["Which equation has a term for each genotype (AA, Aa, aa)?"]},
      {"label": "Quick check", "kind": "number", "prompt": "What is p in this gene pool? Give a decimal.", "answer": 0.7, "unit": "frequency", "why": "7 ÷ 10 = 0.7, so p = 0.7.", "hints": ["p is the frequency of A: copies of A ÷ all copies."], "numberFeedback": {"0.3": "That is q, the frequency of the recessive allele a. p is for A.", "7": "That is the number of A copies. Divide by all 10 copies."}},
      {"label": "Quick check", "kind": "number", "prompt": "q = 0.3. What is p?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7.", "hints": ["p + q = 1"], "numberFeedback": {"1.3": "p + q = 1, so take q away from 1: 1 − 0.3."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which term is the frequency of heterozygous individuals (Aa)?", "options": [["p²", "p² is homozygous dominant (AA)."], ["pq", "The term is 2pq. The 2 is part of it."], ["2pq", ""], ["q²", "q² is homozygous recessive (aa)."]], "answer": 2, "why": "2pq is the frequency of heterozygotes (Aa).", "hints": ["Look at the middle box in the diagram."]},
      {"label": "Quick check", "kind": "number", "prompt": "p = 0.7 and q = 0.3. What is the frequency of heterozygotes (2pq)? Give a decimal.", "answer": 0.42, "unit": "frequency", "why": "2 × 0.7 × 0.3 = 0.42.", "hints": ["2pq means 2 × p × q."], "numberFeedback": {"0.21": "That is pq. Multiply by 2 as well: 2 × 0.7 × 0.3.", "1": "That adds p and q. 2pq means multiply: 2 × 0.7 × 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "p² = 0.49 and q² = 0.09. What is 2pq?", "answer": 0.42, "unit": "frequency", "why": "1 − 0.49 − 0.09 = 0.42.", "hints": ["Take both known terms away from 1."], "numberFeedback": {"0.51": "That only takes away p². Take q² away too: 1 − 0.49 − 0.09.", "0.91": "That only takes away q². Take p² away too: 1 − 0.49 − 0.09.", "0.58": "That adds p² and q². Take them away from 1 instead."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which of these is an allele frequency?", "options": [["q²", "q² is the frequency of aa individuals, a genotype frequency."], ["2pq", "2pq is the frequency of heterozygous individuals, a genotype frequency."], ["q", ""], ["p²", "p² is the frequency of AA individuals, a genotype frequency."]], "answer": 2, "why": "q is an allele frequency: the share of copies in the gene pool that are a.", "hints": ["Allele frequencies are the letters on their own."]},
    ],
    tasks: [
      {"kind": "number", "guided": true, "prompt": "At a gene with two alleles, p = 0.6. What is q?", "answer": 0.4, "unit": "frequency", "hints": ["p + q = 1"], "why": "1 − 0.6 = 0.4.", "numberFeedback": {"1.6": "p + q = 1, so take p away from 1: 1 − 0.6.", "0.36": "0.36 is p², a genotype frequency. q is 1 − p."}},
      {"kind": "choice", "guided": true, "prompt": "Which term is the frequency of homozygous recessive individuals (aa)?", "options": ["q²", "q", "2pq", "p²"], "answer": 0, "hints": ["Homozygous recessive means two recessive alleles."], "why": "q² is the frequency of aa individuals. q on its own is an allele frequency."},
      {"kind": "number", "prompt": "p = 0.6 and q = 0.4. What is the frequency of heterozygotes? Give a decimal.", "answer": 0.48, "unit": "frequency", "hints": ["Heterozygotes are 2pq: 2 × p × q."], "why": "2 × 0.6 × 0.4 = 0.48.", "numberFeedback": {"0.24": "That is pq. Multiply by 2 as well: 2 × 0.6 × 0.4."}},
      {"kind": "number", "prompt": "In a population, p² = 0.25 and q² = 0.25. What is 2pq? Give a decimal.", "answer": 0.5, "unit": "frequency", "hints": ["The three genotype frequencies add up to 1."], "why": "1 − 0.25 − 0.25 = 0.5.", "numberFeedback": {"0.75": "Take both p² and q² away from 1."}},
      {"kind": "choice", "prompt": "A student writes: ‘q² is the frequency of the recessive allele.’ What is the mistake?", "options": ["q² is the frequency of aa individuals; the recessive allele frequency is q", "q² is the frequency of heterozygous individuals", "q² is the frequency of the dominant allele"], "answer": 0, "hints": ["Is a squared term about alleles or about individuals?"], "why": "q is the recessive allele frequency. q² is a genotype frequency: the share of individuals that are aa."},
    ],
    catchup: "a7-hweq",
    misconception: "Treating q² or 2pq as an allele frequency, or using pq instead of 2pq for heterozygotes.",
    specification: "3.7.2",
    schemaVersion: 1,
  },
  a2micro: {
    id: "a2micro",
    title: "Microscopes and magnification",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Magnification = image size ÷ actual size, with both in the same unit. Resolution is how close two objects can be and still be seen as separate.",
    figureFamily: "micro",
    keyFigure: 0,
    stepFigures: [null, 0, 1, 2, 3, 0, null],
    stepHeadings: [
      "",
      "Magnification",
      "Same units first",
      "Resolution",
      "TEM and SEM",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Magnification is how many times bigger the image is than the real object: magnification = image size ÷ actual size.",
      "Both sizes must be in the same unit. To change to a smaller unit, multiply by 1000: mm to µm, or µm to nm.",
      "Resolution is the smallest distance apart two objects can be and still be seen as separate. Electron microscopes have a much higher resolution than light microscopes, because electrons have a shorter wavelength than light.",
      "A transmission electron microscope (TEM) gives 2D images of thin sections with the highest resolution. A scanning electron microscope (SEM) gives 3D images of surfaces. Both need a vacuum, so the specimens are dead.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "number", "prompt": "How many micrometres (µm) are in 1 millimetre (mm)?", "answer": 1000, "why": "1 mm = 1000 µm.", "hints": ["Micro- means one millionth of a metre; milli- means one thousandth."], "numberFeedback": {"100": "1 mm = 1000 µm.", "10": "1 mm = 1000 µm."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which equation gives the actual size?", "options": [["image size × magnification", "That gives a size bigger than the image."], ["image size ÷ magnification", ""], ["magnification ÷ image size", "Cover A in the triangle: I over M."]], "answer": 1, "why": "Actual size = image size ÷ magnification.", "hints": ["Cover A in the triangle."]},
      {"label": "Quick check", "kind": "number", "prompt": "Convert 2.5 mm into µm.", "answer": 2500, "why": "2.5 × 1000 = 2500 µm.", "hints": ["µm is the smaller unit, so multiply by 1000."], "unit": "µm", "numberFeedback": {"0.0025": "Going to a smaller unit, multiply by 1000.", "250": "Multiply by 1000, not 100."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do electron microscopes have a higher resolution?", "options": [["Electrons have a shorter wavelength than light", ""], ["They magnify more", "Magnification alone does not separate objects; resolution does."], ["They use coloured stains", "Stains add contrast, not resolution."]], "answer": 0, "why": "A shorter wavelength lets objects closer together be seen as separate.", "hints": ["Think about wavelength."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which microscope gives a 3D image of a cell's surface?", "options": [["TEM", "TEM gives 2D images of thin sections."], ["SEM", ""], ["Light microscope", "Light microscopes do not give 3D surface images at this detail."]], "answer": 1, "why": "SEM scans the surface to give a 3D image.", "hints": ["Scanning, surface."]},
      {"label": "Try this question", "kind": "number", "prompt": "An image of a mitochondrion is 30 mm long. The magnification is × 15 000. What is its actual length in µm?", "answer": 2, "why": "30 mm = 30 000 µm. 30 000 ÷ 15 000 = 2 µm.", "hints": ["Change 30 mm into µm first."], "unit": "µm", "numberFeedback": {"0.002": "That is in mm. Convert to µm: × 1000.", "450000": "Divide by the magnification; do not multiply.", "2000": "Convert the image size to µm first, then divide."}, "worked": ["Write the equation: actual size = image size ÷ magnification.", "Put the image size in µm: 30 mm × 1000 = 30 000 µm.", "Divide: 30 000 ÷ 15 000 = 2.", "The mitochondrion is 2 µm long."]},
      {"label": "Try another", "kind": "number", "prompt": "A cell is 50 µm wide. In a drawing it is 25 mm wide. What is the magnification?", "answer": 500, "why": "25 mm = 25 000 µm. 25 000 ÷ 50 = × 500.", "hints": ["Convert 25 mm to µm first."], "numberFeedback": {"0.5": "Convert 25 mm to µm (25 000 µm) before dividing.", "0.002": "Magnification = image ÷ actual, not actual ÷ image."}},
    ],
    tasks: [
      {"kind": "number", "guided": true, "prompt": "Convert 0.4 µm into nm.", "answer": 400, "unit": "nm", "hints": ["nm is the smaller unit, so multiply by 1000."], "why": "0.4 × 1000 = 400 nm.", "numberFeedback": {"0.0004": "Going to a smaller unit, multiply by 1000."}},
      {"kind": "number", "prompt": "A chloroplast is 5 µm long. It is shown at × 4000. How long is the image in mm?", "answer": 20, "unit": "mm", "hints": ["image size = actual size × magnification. Then convert µm to mm."], "why": "5 × 4000 = 20 000 µm = 20 mm.", "numberFeedback": {"20000": "That is in µm. Divide by 1000 for mm."}},
      {"kind": "choice", "prompt": "Why can a light microscope not show ribosomes?", "options": ["Ribosomes are smaller than the resolution of a light microscope", "Ribosomes are not stained", "Light microscopes cannot magnify above × 10"], "answer": 0, "hints": ["Think about resolution, not magnification."], "why": "Ribosomes are about 20 nm, far below the light microscope's resolution of about 200 nm."},
    ],
    catchup: "a2-micro",
    misconception: "Forgetting to convert units before dividing, or confusing magnification with resolution.",
    specification: "3.2.1.3",
    schemaVersion: 1,
  },
  a2hiv: {
    id: "a2hiv",
    title: "HIV and monoclonal antibodies",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "HIV infects helper T cells. Without helper T cells, the immune system cannot respond properly, leading to AIDS. Monoclonal antibodies bind one specific antigen; in an ELISA test they show whether an antibody or antigen is present.",
    figureFamily: "hiv",
    keyFigure: 0,
    stepFigures: [null, 0, 1, null, null, 2, 2, null],
    stepHeadings: [
      "",
      "The structure of HIV",
      "How HIV replicates",
      "How HIV causes AIDS",
      "Monoclonal antibodies",
      "Indirect ELISA",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "HIV is a virus. It has RNA as its genetic material and the enzyme reverse transcriptase, inside a capsid. Outside is a lipid envelope with attachment proteins.",
      "HIV's attachment proteins bind CD4 receptors on helper T cells. Its RNA and reverse transcriptase enter. DNA is made, joined into the cell's DNA, and the cell then makes new viruses.",
      "HIV destroys helper T cells. With too few helper T cells, B cells and cytotoxic T cells are not stimulated. The person then catches other infections, which is AIDS.",
      "Monoclonal antibodies come from one clone of plasma cells, so they are identical and bind only one antigen. They are used in pregnancy tests, to target drugs to cancer cells, and in ELISA tests.",
      "An indirect ELISA tests for an antibody, for example against HIV. HIV antigen is fixed in a well, the patient's serum is added and washed off, then an enzyme-linked second antibody is added and washed off. A substrate is added: a colour change means the patient's antibody is present.",
      "Now use the ELISA steps on a result. Try it first. If you get stuck, open Show an example.",
      "Use the same reasoning on a different result.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "What do helper T cells do in the immune response?", "options": [["Stimulate B cells, phagocytes and cytotoxic T cells", ""], ["Secrete antibodies", "Plasma cells secrete antibodies."], ["Kill infected cells with perforin", "That is cytotoxic T cells."]], "answer": 0, "why": "Helper T cells stimulate other immune cells.", "hints": ["They help other cells."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which enzyme in HIV makes DNA from RNA?", "options": [["DNA polymerase", "DNA polymerase copies DNA. HIV's own enzyme makes DNA from RNA."], ["Reverse transcriptase", ""], ["Lysozyme", "Lysozyme is in phagocytes."]], "answer": 1, "why": "Reverse transcriptase copies RNA into DNA.", "hints": ["‘Reverse’: RNA back to DNA."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does HIV infect helper T cells in particular?", "options": [["Its attachment proteins bind CD4 receptors on them", ""], ["Helper T cells have no cell membrane", "All cells have a membrane."], ["It is engulfed by them", "Phagocytes engulf; HIV binds to receptors."]], "answer": 0, "why": "HIV attachment proteins are complementary to CD4 receptors on helper T cells.", "hints": ["Look at step 1."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do people with AIDS get many infections?", "options": [["Too few helper T cells to stimulate the immune response", ""], ["HIV makes other pathogens stronger", "The pathogens do not change; the immune system is weakened."], ["Antibodies attack the body's own cells", "That is not how HIV causes AIDS."]], "answer": 0, "why": "Without helper T cells, B cells and cytotoxic T cells are not activated.", "hints": ["Which cells does HIV destroy?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does a monoclonal antibody bind only one antigen?", "options": [["All its binding sites have the same shape, complementary to one antigen", ""], ["It has only one binding site", "Antibodies have two binding sites."], ["It is made by many different B cells", "It is made by one clone, so the antibodies are identical."]], "answer": 0, "why": "Identical variable regions are complementary to one antigen.", "hints": ["Mono = one clone."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the well washed after each step?", "options": [["To remove unbound antibodies, so colour only shows where antibodies have bound", ""], ["To kill any HIV", "Washing removes unbound molecules; it is not for killing virus."], ["To add the substrate", "The substrate is added at the end."]], "answer": 0, "why": "Without washing, unbound enzyme-linked antibody would give a false positive.", "hints": ["What could cause colour if it were left in the well?"]},
      {"label": "Try this question", "kind": "choice", "prompt": "A patient's well turns blue. A control well with no patient serum stays colourless. What do you conclude?", "options": [["The patient has antibodies against HIV", ""], ["The patient does not have antibodies against HIV", "Colour only appears if the second antibody, with its enzyme, stayed bound."], ["The test did not work", "The control stayed colourless, so the test worked."]], "answer": 0, "why": "The second antibody only stays if the patient's antibody bound to the antigen, so the patient has HIV antibodies.", "hints": ["What must be bound for the enzyme to stay?"], "worked": ["Colour needs the enzyme, so the enzyme-linked second antibody must still be in the well.", "After washing, the second antibody only stays if it is bound to the patient's antibody.", "The patient's antibody only stays if it bound to the HIV antigen.", "The control shows colour does not appear without patient serum.", "So the patient has antibodies against HIV."]},
      {"label": "Try another", "kind": "choice", "prompt": "In another test, the control well with no patient serum also turns blue. What is the most likely explanation?", "options": [["The wells were not washed well enough, so unbound enzyme-linked antibody remained", ""], ["The patient has a very strong infection", "The control had no patient serum at all."], ["The substrate was missing", "Without substrate there would be no colour."]], "answer": 0, "why": "Colour in the control means the second antibody stayed without patient antibody: a washing problem.", "hints": ["The control had no patient antibody in it."]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "What is HIV's genetic material?", "options": ["RNA", "DNA", "Protein"], "answer": 0, "hints": ["It needs reverse transcriptase."], "why": "HIV has RNA, which reverse transcriptase copies into DNA."},
      {"kind": "choice", "prompt": "Why can antibiotics not treat HIV?", "options": ["HIV is a virus, and antibiotics work on bacteria", "HIV is too small to see", "HIV lives outside cells"], "answer": 0, "hints": ["What do antibiotics act on?"], "why": "Antibiotics target bacterial structures and processes, which viruses do not have."},
      {"kind": "writing", "prompt": "Explain how an indirect ELISA shows that a person has antibodies against HIV.", "hints": ["Antigen, patient's antibody, second antibody with enzyme, substrate, washing."], "points": ["HIV antigen is fixed to the well, and the patient's serum is added.", "If present, the patient's antibodies bind to the antigen; the well is washed to remove unbound antibodies.", "An enzyme-linked second antibody that binds the patient's antibody is added, then washed off.", "Substrate is added; a colour change shows the enzyme, and so the patient's antibody, is present."]},
    ],
    catchup: "a2-hiv",
    misconception: "Saying HIV causes AIDS symptoms directly, rather than by destroying helper T cells.",
    specification: "3.2.4",
    schemaVersion: 1,
  },
  a2active: {
    id: "a2active",
    title: "Active transport and co-transport",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Active transport moves substances against their concentration gradient using carrier proteins and ATP. In co-transport, sodium ions moving down their gradient carry glucose into the cell against its gradient.",
    figureFamily: "act",
    keyFigure: 2,
    stepFigures: [null, 0, 0, 1, 2, 2, 2, 2],
    stepHeadings: [
      "",
      "Active transport",
      "How the carrier works",
      "Co-transport",
      "Step 1: the sodium pump",
      "Step 2: the co-transporter",
      "Step 3: into the blood",
      "ATP is used indirectly",
    ],
    model: [
      "",
      "Active transport moves molecules or ions against their concentration gradient: from low to high concentration. It uses carrier proteins and energy from the hydrolysis of ATP.",
      "The molecule binds to the carrier protein. ATP is hydrolysed, and the carrier changes shape, releasing the molecule on the other side of the membrane.",
      "In co-transport, one carrier protein moves two substances together. One moves down its concentration gradient, and this pulls the other against its gradient.",
      "In the ileum, the sodium–potassium pump on the blood side of the epithelial cell uses ATP to pump Na⁺ out into the blood. This keeps the Na⁺ concentration inside the cell low.",
      "Na⁺ diffuses from the lumen into the cell through a co-transporter, down its concentration gradient. It brings glucose with it, so glucose builds up in the cell.",
      "Glucose is now more concentrated in the cell than in the blood. It moves into the blood by facilitated diffusion through a carrier protein.",
      "The co-transporter does not use ATP. ATP is used by the sodium–potassium pump to make the Na⁺ gradient, so co-transport depends on ATP indirectly.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "In facilitated diffusion, which way do molecules move?", "options": [["Down their concentration gradient", ""], ["Against their concentration gradient", "That needs energy: active transport."], ["Only through the phospholipid bilayer", "Facilitated diffusion uses channel or carrier proteins."]], "answer": 0, "why": "From high to low concentration, through channel or carrier proteins, with no ATP.", "hints": ["Is energy from ATP used?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is needed for active transport but not for facilitated diffusion?", "options": [["A carrier protein", "Facilitated diffusion can also use carrier proteins."], ["ATP", ""], ["A concentration gradient", "Facilitated diffusion relies on a concentration gradient too."]], "answer": 1, "why": "Only active transport uses energy from ATP.", "hints": ["Which one supplies energy?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What makes the carrier protein change shape?", "options": [["Hydrolysis of ATP", ""], ["Water moving by osmosis", "Osmosis is water movement; it does not drive the carrier."], ["The molecule diffusing through", "The molecule moves against its gradient, so it cannot diffuse."]], "answer": 0, "why": "Energy from ATP hydrolysis changes the shape of the carrier.", "hints": ["Where does the energy come from?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "In co-transport, what drives glucose against its concentration gradient?", "options": [["ATP binding to the co-transporter", "The co-transporter does not use ATP directly."], ["Sodium ions moving down their concentration gradient", ""], ["Glucose diffusing into the cell", "Glucose is moving against its gradient, so this is not diffusion."]], "answer": 1, "why": "Sodium ions moving down their gradient carry glucose with them.", "hints": ["Which substance moves down its gradient?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Where is the Na⁺ concentration lowest?", "options": [["In the lumen of the ileum", "The lumen has a high Na⁺ concentration."], ["Inside the epithelial cell", ""], ["In the blood", "The pump moves Na⁺ into the blood."]], "answer": 1, "why": "The pump keeps Na⁺ low inside the epithelial cell.", "hints": ["Which way does the pump move Na⁺?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does Na⁺ move from the lumen into the cell?", "options": [["It is pumped in using ATP", "The pump moves Na⁺ out of the cell, not in."], ["It diffuses down its concentration gradient", ""], ["It moves by osmosis", "Osmosis is the movement of water."]], "answer": 1, "why": "Na⁺ is high in the lumen and low in the cell, so it diffuses in through the co-transporter.", "hints": ["Compare the Na⁺ concentration in the lumen and in the cell."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How does glucose leave the epithelial cell into the blood?", "options": [["Facilitated diffusion", ""], ["Co-transport with Na⁺", "Co-transport happens on the lumen side."], ["Active transport using ATP", "Glucose is moving down its gradient here, so no ATP is needed."]], "answer": 0, "why": "Glucose moves down its gradient into the blood by facilitated diffusion.", "hints": ["Is glucose moving up or down its gradient here?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A poison stops the sodium–potassium pump. What happens to glucose absorption?", "options": [["It falls", ""], ["It rises", "Without the pump, Na⁺ builds up in the cell and the gradient is lost."], ["It stays the same", "Co-transport needs the Na⁺ gradient that the pump makes."]], "answer": 0, "why": "No pump, no Na⁺ gradient, so the co-transporter stops bringing glucose in.", "hints": ["What makes the Na⁺ gradient?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which process moves an ion from a low to a high concentration?", "options": ["Active transport", "Facilitated diffusion", "Osmosis"], "answer": 0, "hints": ["Which process uses ATP?"], "why": "Only active transport moves substances against a concentration gradient."},
      {"kind": "choice", "prompt": "Put the order right. Which happens first in glucose absorption by an ileum cell?", "options": ["Na⁺ is pumped out of the cell into the blood", "Glucose diffuses into the blood", "Na⁺ and glucose enter through the co-transporter"], "answer": 0, "hints": ["The gradient must exist before anything can move down it."], "why": "The pump first makes the Na⁺ gradient; then co-transport; then glucose diffuses into the blood."},
      {"kind": "choice", "prompt": "Ileum epithelial cells have many mitochondria. Why?", "options": ["To release ATP for the sodium–potassium pump", "To make glucose for the blood", "To provide energy for facilitated diffusion"], "answer": 0, "hints": ["Which step uses ATP?"], "why": "Respiration in mitochondria makes the ATP used by the sodium–potassium pump."},
      {"kind": "writing", "prompt": "Explain how glucose is absorbed from the lumen of the ileum into the blood.", "hints": ["Start with the sodium–potassium pump, then the co-transporter, then the blood side."], "points": ["Na⁺ is actively transported out of the epithelial cell into the blood by the sodium–potassium pump, using ATP.", "This keeps the Na⁺ concentration in the cell lower than in the lumen.", "Na⁺ diffuses into the cell down its gradient through a co-transporter, bringing glucose with it against its gradient.", "Glucose moves from the cell into the blood by facilitated diffusion."]},
    ],
    catchup: "a2-active",
    misconception: "Saying co-transport uses ATP directly, or that glucose is pumped into the blood.",
    specification: "3.2.3",
    schemaVersion: 1,
  },
  a2cellmed: {
    id: "a2cellmed",
    title: "T lymphocytes and the cellular response",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "A phagocyte presents antigens. The helper T cell with a complementary receptor binds and divides by mitosis to form a clone. The clone stimulates phagocytes, B cells (which divide and differentiate into plasma cells that secrete antibodies) and cytotoxic T cells.",
    figureFamily: "tcell",
    keyFigure: 1,
    stepFigures: [null, 0, 1, 2, 3],
    stepHeadings: [
      "",
      "Antigen presentation",
      "A matching helper T cell",
      "Clonal expansion",
      "What the clone does",
    ],
    model: [
      "",
      "After a phagocyte engulfs a pathogen, it puts the pathogen's antigens on its own cell-surface membrane. It is now an antigen-presenting cell.",
      "Each T cell has receptors of one shape. Only the helper T cell with a receptor complementary to the presented antigen binds to it and is activated.",
      "The activated helper T cell divides by mitosis to make a clone of identical helper T cells, all with the same receptor.",
      "The cloned helper T cells stimulate phagocytes to engulf more pathogens, and stimulate B cells, which divide and become plasma cells that secrete antibodies. They also activate cytotoxic T cells, which kill infected body cells using perforin.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "What is an antigen?", "options": [["A molecule, often a protein, that triggers an immune response", ""], ["A protein made by B cells to destroy pathogens", "That describes an antibody."], ["A white blood cell that engulfs pathogens", "That describes a phagocyte."]], "answer": 0, "why": "Antigens are molecules, often proteins on cell surfaces, that cause an immune response.", "hints": ["Antigens are found on the surface of cells and pathogens."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does an antigen-presenting cell display?", "options": [["Antibodies", "Antibodies are made by plasma cells."], ["The pathogen's antigens", ""], ["Its own receptor for T cells", "It displays antigens; T cells have the receptors."]], "answer": 1, "why": "It displays antigens from the pathogen it engulfed.", "hints": ["What did it take from the pathogen?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is only one type of helper T cell activated?", "options": [["Only its receptor is complementary to the antigen", ""], ["It is the only T cell in the blood", "There are millions of T cells with different receptors."], ["It has engulfed the pathogen", "Phagocytes engulf pathogens; T cells do not."]], "answer": 0, "why": "Binding needs a receptor that is complementary to that antigen.", "hints": ["Think about shape."]},
      {"label": "Quick check", "kind": "choice", "prompt": "By which process does the activated T cell divide?", "options": [["Meiosis", "Meiosis makes gametes. A clone needs identical cells."], ["Mitosis", ""], ["Binary fission", "Binary fission is how bacteria divide."]], "answer": 1, "why": "Mitosis makes genetically identical cells, so the clone shares the receptor.", "hints": ["The new cells are identical."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which cells kill body cells infected with a virus?", "options": [["Helper T cells", "Helper T cells stimulate other cells; they do not kill infected cells."], ["Plasma cells", "Plasma cells secrete antibodies."], ["Cytotoxic T cells", ""]], "answer": 2, "why": "Cytotoxic T cells kill infected cells by making holes in them with perforin.", "hints": ["Look at the third box."]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which cell first presents a pathogen's antigens to helper T cells?", "options": ["A phagocyte", "A plasma cell", "A cytotoxic T cell"], "answer": 0, "hints": ["Which cell engulfs the pathogen?"], "why": "A phagocyte engulfs the pathogen and displays its antigens."},
      {"kind": "choice", "prompt": "Put the cellular response in order. What happens straight after a helper T cell binds a presented antigen?", "options": ["It divides by mitosis to form a clone", "It engulfs the pathogen", "It releases perforin"], "answer": 0, "hints": ["The cell multiplies first."], "why": "The activated helper T cell undergoes clonal expansion before stimulating other cells."},
      {"kind": "writing", "prompt": "Describe the role of helper T cells in the cellular response.", "hints": ["Antigen presentation, binding, clone, then the cells they stimulate."], "points": ["A helper T cell with a complementary receptor binds to an antigen on an antigen-presenting cell.", "It is activated and divides by mitosis to form a clone.", "The clone stimulates phagocytes to engulf pathogens.", "It stimulates B cells to divide and secrete antibodies, and activates cytotoxic T cells."]},
    ],
    catchup: "a2-cellmed",
    misconception: "Confusing helper T cells, which stimulate other cells, with cytotoxic T cells, which kill infected cells.",
    specification: "3.2.4",
    schemaVersion: 1,
  },
  a2humoral: {
    id: "a2humoral",
    title: "B lymphocytes and antibodies",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "A B cell with complementary antibodies is selected, divides by mitosis and forms plasma cells, which secrete antibodies, and memory cells, which give a faster secondary response.",
    figureFamily: "bcell",
    keyFigure: 0,
    stepFigures: [null, 0, 1, 2, 3, 4],
    stepHeadings: [
      "",
      "Clonal selection",
      "Plasma cells and memory cells",
      "Antibody structure",
      "Agglutination",
      "Primary and secondary responses",
    ],
    model: [
      "",
      "Each B cell has antibodies of one shape on its surface. The B cell with antibodies complementary to the antigen binds it. Stimulated by a helper T cell, it is selected.",
      "The selected B cell divides by mitosis. Some of the new cells become plasma cells, which secrete large amounts of one antibody. Others become memory cells.",
      "An antibody is a protein made of four polypeptide chains. The variable region forms two antigen-binding sites and differs between antibodies. The constant region is the same.",
      "Each antibody has two binding sites, so it can bind two pathogens. This clumps pathogens together, which is called agglutination. Phagocytes then engulf the clumps.",
      "The first time an antigen is met, the response is slow: the primary response. Memory cells stay in the body. Next time, they divide quickly, so the secondary response is faster and larger.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "Which cells stimulate a selected B cell to divide?", "options": [["Helper T cells", ""], ["Red blood cells", "Red blood cells are not part of the immune response."], ["Cytotoxic T cells", "Cytotoxic T cells kill infected cells."]], "answer": 0, "why": "Activated helper T cells stimulate the selected B cell.", "hints": ["Think back to the cellular response."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is only one B cell selected?", "options": [["Only its antibodies are complementary to the antigen", ""], ["It is the largest B cell", "Size does not matter; shape does."], ["It has engulfed the pathogen", "B cells are selected by binding, not by engulfing."]], "answer": 0, "why": "The B cell with complementary antibodies binds the antigen and is selected.", "hints": ["Which antibody shape fits?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which cells secrete antibodies?", "options": [["Memory cells", "Memory cells stay in the body for a later infection."], ["Plasma cells", ""], ["Helper T cells", "Helper T cells stimulate B cells; they do not make antibodies."]], "answer": 1, "why": "Plasma cells secrete antibodies, all of the same shape.", "hints": ["Look at the cell labelled P."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which part of an antibody differs between antibodies?", "options": [["The constant region", "The constant region is the same in different antibodies."], ["The variable region", ""], ["The number of polypeptide chains", "All antibodies have four polypeptide chains."]], "answer": 1, "why": "The variable region has a different shape in each antibody, so it binds a different antigen.", "hints": ["Which part forms the binding sites?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "How does agglutination help destroy pathogens?", "options": [["Clumps are easier for phagocytes to engulf", ""], ["It makes the pathogens divide faster", "Agglutination stops spread; it does not speed division."], ["Antibodies digest the pathogens", "Antibodies bind; phagocytes digest."]], "answer": 0, "why": "Clumped pathogens are engulfed more easily by phagocytes.", "hints": ["Who engulfs pathogens?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the secondary response faster?", "options": [["Memory cells divide quickly into plasma cells", ""], ["Antibodies from the first infection stay in the blood for life", "Antibodies do not last for life; memory cells do."], ["The pathogen is weaker the second time", "The pathogen has not changed; the immune system has."]], "answer": 0, "why": "Memory cells recognise the antigen and quickly make plasma cells.", "hints": ["Which cells were left after the first infection?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "What type of molecule is an antibody?", "options": ["A protein", "A lipid", "A carbohydrate"], "answer": 0, "hints": ["It is made of polypeptide chains."], "why": "Antibodies are proteins made of four polypeptide chains."},
      {"kind": "choice", "prompt": "Why can one antibody only bind to one type of antigen?", "options": ["Its binding sites are complementary to one antigen shape", "It has only one binding site", "Its constant region matches the antigen"], "answer": 0, "hints": ["Think about the shape of the binding site."], "why": "The variable region's binding sites are complementary to one antigen."},
      {"kind": "writing", "prompt": "Explain why a person who has had a disease is unlikely to show symptoms if infected by the same pathogen again.", "hints": ["Memory cells and the secondary response."], "points": ["Memory cells were made during the first (primary) response.", "On reinfection, memory cells recognise the antigen.", "They divide rapidly to form plasma cells.", "More antibody is made more quickly, so the pathogen is destroyed before symptoms develop."]},
    ],
    catchup: "a2-humoral",
    misconception: "Saying memory cells or B cells secrete antibodies; only plasma cells do.",
    specification: "3.2.4",
    schemaVersion: 1,
  },
  hardy: {
    id: "hardy",
    title: "Hardy–Weinberg calculations",
    topics: ["a7"],
    papers: ["p2", "p3"],
    principle:
      "Exam questions usually give the share with the recessive phenotype. That share is q², so work from q² to q, then to p, then to the term you need.",
    figureFamily: "hardy",
    keyFigure: 7,
    stepFigures: [null, 7, 8, 2, 9, 10, null, null],
    stepHeadings: [
      "Check of earlier learning",
      "Start from the recessive phenotype",
      "From q² to q",
      "From q to p",
      "Find what the question asks for",
      "How many individuals?",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Exam questions usually tell you the share of a population with the recessive phenotype. Only aa individuals show it, so that share is q². Write a percentage as a decimal.",
      "Take the square root of q² to find q: the number that gives q² when it is multiplied by itself.",
      "Then use p + q = 1 to find p.",
      "Now put p and q into the term you need. Carriers are heterozygous (Aa), so their frequency is 2pq.",
      "If the question asks how many individuals, multiply the frequency by the population size.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "Which term is the frequency of homozygous recessive individuals (aa)?", "options": [["q", "q is the frequency of the recessive allele, not of aa individuals."], ["q²", ""], ["2pq", "2pq is the frequency of heterozygotes (Aa)."], ["p²", "p² is the frequency of homozygous dominant individuals (AA)."]], "answer": 1, "why": "q² is the frequency of aa individuals.", "hints": ["Homozygous recessive means two recessive alleles."]},
      {"label": "Quick check", "kind": "choice", "prompt": "9% of a population show the recessive phenotype. Which is correct?", "options": [["q = 0.09", "9% is the share of aa individuals, a genotype frequency. q is an allele frequency."], ["q² = 0.09", ""], ["p² = 0.09", "p² is AA, which shows the dominant phenotype."], ["2pq = 0.09", "2pq is Aa, which shows the dominant phenotype."]], "answer": 1, "why": "Only aa shows the recessive phenotype, and aa = q². 9% = 0.09, so q² = 0.09.", "hints": ["Which genotype shows the recessive phenotype?"]},
      {"label": "Quick check", "kind": "number", "prompt": "q² = 0.09. What is q?", "answer": 0.3, "unit": "frequency", "why": "√0.09 = 0.3, because 0.3 × 0.3 = 0.09.", "hints": ["Which number multiplied by itself gives 0.09?"], "numberFeedback": {"0.045": "That halves 0.09. Take the square root instead.", "0.0081": "That squares 0.09. Take the square root instead."}},
      {"label": "Quick check", "kind": "number", "prompt": "q = 0.3. What is p?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7.", "hints": ["p + q = 1"], "numberFeedback": {"1.3": "p + q = 1, so take q away from 1: 1 − 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "p = 0.7 and q = 0.3. What fraction of the population are carriers? Give a decimal.", "answer": 0.42, "unit": "frequency", "why": "2pq = 2 × 0.7 × 0.3 = 0.42, so 42% are carriers.", "hints": ["Carriers are Aa, so use 2pq."], "numberFeedback": {"0.21": "That is pq. Carriers are 2pq: 2 × 0.7 × 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "0.42 of a population of 500 are carriers. How many people is that?", "answer": 210, "unit": "people", "why": "0.42 × 500 = 210 people.", "hints": ["Multiply the frequency by the population size."], "numberFeedback": {"0.42": "That is the frequency. Multiply it by the population size: 0.42 × 500."}},
      {"label": "Try this question", "kind": "number", "prompt": "1 in 100 people has a recessive condition. What percentage of the population are carriers?", "answer": 18, "why": "q² = 0.01, so q = 0.1 and p = 0.9. 2pq = 2 × 0.9 × 0.1 = 0.18 = 18%.", "hints": ["Start with q² = 1 ÷ 100."], "unit": "%", "numberFeedback": {"9": "That is pq. Carriers are 2pq.", "1": "That is the percentage affected (q²).", "10": "That is q as a percentage. Find p, then 2pq."}, "worked": ["Affected people are aa, so q² = 1 ÷ 100 = 0.01.", "q = √0.01 = 0.1.", "p = 1 − 0.1 = 0.9.", "Carriers are Aa: 2pq = 2 × 0.9 × 0.1 = 0.18.", "As a percentage: 0.18 × 100 = 18%."]},
      {"label": "Try another", "kind": "number", "prompt": "36% of a population show a recessive phenotype. What fraction of the population is heterozygous? Give a decimal.", "answer": 0.48, "why": "q = √0.36 = 0.6, p = 0.4, 2pq = 2 × 0.4 × 0.6 = 0.48.", "hints": ["q² = 0.36."], "numberFeedback": {"0.24": "That is pq. Heterozygotes are 2pq.", "0.6": "That is q. Find p, then 2pq."}},
    ],
    tasks: [
      {
        kind: "number",
        ...withStimulus(
          "16% of a population show a recessive phenotype. Assume the Hardy–Weinberg conditions hold.",
          "Find q. Give a decimal.",
        ),
        answer: 0.4,
        why: "q² = 0.16, so q = √0.16 = 0.4.",
        hints: ["Identify the recessive phenotype frequency before taking a square root.", "q² = 0.16, so q = √0.16 = 0.4."],
        guided: true,
        unit: "frequency",
      },
      {
        kind: "number",
        ...withStimulus(
          "In a different equilibrium population 4% have the recessive phenotype.",
          "Find the heterozygote frequency.",
        ),
        answer: 0.32,
        why: "q² = 0.04, q = 0.2, p = 0.8, and 2pq = 0.32.",
        hints: ["Find q and p separately before multiplying the two frequencies.", "q² = 0.04, q = 0.2, p = 0.8, and 2pq = 0.32."],
        unit: "frequency",
      },
      {
        kind: "number",
        ...withStimulus(
          "In an equilibrium population of 500, q² = 0.25.",
          "How many heterozygotes are expected?",
        ),
        answer: 250,
        why: "q = 0.5, p = 0.5, 2pq = 0.5, and 0.5 × 500 = 250.",
        hints: ["Write q² for the recessive genotype and compare it with 2pq.", "q = 0.5, p = 0.5, 2pq = 0.5, and 0.5 × 500 = 250."],
        unit: "individuals",
      },
      {
        kind: "number",
        ...withStimulus(
          "In an equilibrium population, 1 in 400 newborns have a recessive condition shown only by aa individuals.",
          "Find the frequency of carriers (2pq) as a decimal.",
        ),
        answer: 0.095,
        why: "q² = 1 ÷ 400 = 0.0025, so q = 0.05 and p = 0.95. Then 2pq = 2 × 0.95 × 0.05 = 0.095, or 9.5%.",
        hints: ["Convert 1 in 400 to q² first, then find q and p.", "q² = 0.0025, so q = 0.05 and p = 0.95; carriers are 2pq."],
        unit: "frequency",
        numberFeedback: {
          0.05: "0.05 is q, the recessive allele frequency. Carriers are heterozygotes, so use 2pq.",
          0.0025: "0.0025 is q², the frequency of affected newborns. Carriers are heterozygotes, so use 2pq.",
        },
      },
      {
        kind: "choice",
        prompt: "In an equilibrium population, 16% show a recessive phenotype that occurs only in aa individuals. A student says the frequency of the recessive allele is 0.16. What is the mistake?",
        options: [
          "0.16 is q², the frequency of aa; the allele frequency q is 0.4",
          "0.16 is p, the frequency of the dominant allele",
          "0.16 is 2pq, the frequency of heterozygotes",
        ],
        answer: 0,
        hints: ["Which genotype shows the recessive phenotype, and what is its frequency in terms of q?"],
        why: "Only aa individuals show the recessive phenotype, so 0.16 is q². Taking the square root gives q = 0.4.",
      },
      {
        kind: "writing",
        hints: ["Which Hardy–Weinberg assumption is affected by a difference in reproductive success?"],
        prompt: "A different population has a recessive phenotype frequency of 0.04. A student uses 2pq = 0.32 to predict carriers. Explain why this estimate may be unreliable if individuals with the recessive phenotype leave fewer offspring.",
        points: [
          "The calculation assumes Hardy–Weinberg equilibrium and complete dominance at a two-allele locus.",
          "Differential reproductive success is selection, so the no-selection assumption is violated.",
          "Genotype and allele frequencies may change over generations; the observed recessive frequency alone does not guarantee the predicted heterozygote frequency.",
        ],
      },
    ],
    catchup: "a7-hardy",
    misconception:
      "Substituting the recessive phenotype frequency for q instead of q².",
    specification: "3.7.2",
    schemaVersion: 1,
  },
  regulation: {
    id: "regulation",
    title: "Regulate gene expression",
    topics: ["a8"],
    papers: ["p2", "p3"],
    principle:
      "Distinguish access to DNA from binding of a regulatory protein.",
    model: [
      "Recall that transcription produces RNA from a DNA template. RNA polymerase and appropriate transcription factors must be able to interact with regulatory DNA.",
      "In the introductory model, increased DNA methylation in a promoter region can reduce transcription by reducing access or recruiting repression machinery. The effect depends on where methylation occurs.",
      "Histone acetylation commonly reduces the interaction between histones and DNA, making chromatin more accessible. It can increase transcription when the required activators are present.",
      "A transcriptional activator can promote transcription. A repressor can inhibit it. Reducing a repressor can increase transcription if other requirements remain available. These mechanisms do not change the base sequence.",
    ],
    tasks: [
      {
        catchup: "a8-epigen",
        kind: "choice",
        ...withStimulus(
          "Guided practice. Promoter methylation increases at a gene where it reduces access.",
          "Predict transcription.",
        ),
        options: [
          "The transcription rate can decrease",
          "It must increase",
          "The gene changes base sequence",
        ],
        answer: 0,
        why: "Reduced access can make it harder for the transcription machinery to initiate transcription at this promoter.",
        hints: ["Check what the question says about access to this promoter.", "The supplied mechanism reduces access to the promoter."],
        guided: true,
      },
      {
        catchup: "a8-epigen",
        kind: "choice",
        ...withStimulus(
          "Histones become acetylated but a necessary activator is absent.",
          "Is increased transcription guaranteed?",
        ),
        options: [
          "No, increased access alone is insufficient",
          "Yes, acetylation replaces all activators",
          "Yes, acetylation changes the genetic code",
        ],
        answer: 0,
        why: "Accessibility can permit transcription, but does not replace necessary regulatory components.",
        hints: ["Which requirement for increased transcription is missing?", "Accessibility can permit transcription, but does not replace necessary regulatory components."],
      },
      {
        catchup: "a8-transfac",
        kind: "choice",
        ...withStimulus(
          "An activator normally increases RNA polymerase binding at a promoter. Activator activity falls, with other requirements unchanged.",
          "Predict the effect.",
        ),
        options: [
          "Transcription rate can fall because polymerase binding is reduced",
          "Transcription must rise because regulation decreased",
          "Translation immediately changes the gene base sequence",
        ],
        answer: 0,
        why: "Follow the activator-to-polymerase interaction. Less activation can reduce initiation of transcription.",
        hints: ["Connect activator activity to the probability of RNA polymerase binding.", "Follow the activator-to-polymerase interaction. Less activation can reduce initiation of transcription."],
      },
      {
        catchup: "a8-transfac",
        hints: ["What was the repressor doing before it was removed?"],
        kind: "writing",
        ...withStimulus(
          "A repressor is degraded.",
          "Explain why transcription can rise.",
        ),
        points: [
          "Less active repressor binds its regulatory site.",
          "Inhibition of transcription decreases.",
          "RNA polymerase can transcribe more frequently if required activators and substrates are available.",
        ],
      },
    ],
    visual: "regulation",
    catchup: "a8-epigen",
    misconception:
      "Confusing DNA methylation with histone acetylation or assuming accessibility guarantees transcription.",
    specification: "3.8.2.2",
    schemaVersion: 1,
  },
  pressures: {
    id: "pressures",
    title: "Explain cardiac valve movements",
    topics: ["a3"],
    papers: ["p1", "p3"],
    principle:
      "Valve position depends on a pressure difference across the valve.",
    model: [
      "Recall that blood flows down a pressure gradient and valves respond passively to pressure differences.",
      "Follow the solid ventricular and dotted atrial traces. Compare them just after crossing B.",
      "Compare ventricular pressure with both other traces between B and C. Pressure rises while ventricular volume stays approximately constant.",
      "Follow the solid ventricular and dashed aortic traces at C. Ejection then reduces ventricular volume.",
      "Follow the falling ventricular trace at D during relaxation.",
      "Compare ventricular and atrial pressure just after E. Blood can enter the ventricle again.",
    ],
    tasks: [
      {
        kind: "choice",
        ...withStimulus(
          "Guided practice. Pressures are atrium 8, ventricle 20, aorta 80 mmHg.",
          "Which valves are closed?",
        ),
        options: ["Both mitral and aortic", "Only mitral", "Only aortic"],
        answer: 0,
        why: "20 > 8 closes the mitral valve. 20 < 80 keeps the aortic valve closed.",
        hints: ["Compare ventricular pressure with atrial pressure first.", "Now compare the same ventricular pressure with the aorta."],
        guided: true,
      },
      {
        kind: "choice",
        ...withStimulus(
          "Atrium 8, ventricle 110, aorta 90 mmHg.",
          "What permits ejection?",
        ),
        options: [
          "Ventricular pressure exceeds aortic pressure",
          "The atrium contracts more strongly than the aorta",
          "Ventricular volume must already have halved",
        ],
        answer: 0,
        why: "110 > 90 opens the aortic valve. Volume falls during ejection.",
        hints: ["For ejection, compare pressure in the ventricle with pressure in the aorta.", "110 > 90 opens the aortic valve. Volume falls during ejection."],
      },
      {
        kind: "group",
        prompt:
          "Complete the causal chain for the start of ventricular systole.",
        groups: ["Increases", "Closes", "Approximately constant"],
        items: [
          ["Ventricular pressure as myocardium contracts", 0],
          ["Mitral valve when ventricular pressure exceeds atrial pressure", 1],
          ["Ventricular volume while both valves are closed", 2],
        ],
        why: "Myocardial contraction raises pressure, closing the mitral valve when ventricular pressure exceeds atrial pressure. Initially both valves are closed and volume remains approximately constant.",
        hints: ["Start with contraction, then compare ventricular pressure with atrial pressure.", "Volume decreases once the aortic valve opens."],
      },
      {
        kind: "choice",
        ...withStimulus(
          "During relaxation the atrial, ventricular and aortic pressures are 9, 4 and 75 mmHg.",
          "What happens?",
        ),
        options: [
          "The mitral valve opens and the aortic valve stays closed",
          "Both valves open because the ventricle relaxes",
          "The aortic valve opens because 75 exceeds 4",
        ],
        answer: 0,
        why: "9 > 4 permits atrial-to-ventricular flow and opens the mitral valve. Aortic pressure exceeding ventricular pressure keeps the aortic valve closed.",
        hints: ["Compare the sides of the mitral valve separately from the sides of the aortic valve.", "9 > 4 permits atrial-to-ventricular flow and opens the mitral valve. Aortic pressure exceeding ventricular pressure keeps the aortic valve closed."],
      },
      {
        kind: "choice",
        ...withStimulus(
          "“The ventricle contracts, so the mitral valve closes.”",
          "What reasoning is missing?",
        ),
        options: [
          "Ventricular pressure becomes greater than atrial pressure",
          "The name ventricular systole",
          "Blood pressure exists",
        ],
        answer: 0,
        why: "Name both compartments and compare their pressures.",
        hints: ["The mitral valve lies between the left atrium and left ventricle.", "Name both compartments and compare their pressures."],
      },
      {
        kind: "choice",
        ...withStimulus(
          "On the graph, ventricular pressure falls through aortic pressure at D.",
          "Which event follows?",
        ),
        options: [
          "Aortic valve closes",
          "Mitral valve closes",
          "Aortic valve opens",
        ],
        answer: 0,
        why: "Aortic pressure now exceeds ventricular pressure, tending to drive blood back and closing the semilunar valve.",
        hints: ["At D, decide which trace is higher just to the right of the crossing.", "Aortic pressure now exceeds ventricular pressure, tending to drive blood back and closing the semilunar valve."],
        visual: "pressure",
      },
      {
        hints: ["Describe the two valve comparisons separately during contraction and relaxation."],
        kind: "writing",
        prompt:
          "Explain the one-way flow through the left side during contraction and relaxation.",
        points: [
          "Ventricular pressure above atrial closes the mitral valve.",
          "Ventricular pressure above aortic opens the aortic valve, allowing ejection.",
          "Ventricular pressure below aortic closes the aortic valve.",
          "Ventricular pressure below atrial opens the mitral valve for filling.",
        ],
      },
    ],
    visual: "pressure",
    catchup: "a3-heart",
    misconception:
      "Naming systole or a rise in pressure without identifying the pressure difference across the valve.",
    specification: "3.3.4.1",
    schemaVersion: 1,
  },
  causal: {
    id: "causal",
    title: "Unfamiliar contexts and causal reasoning",
    topics: ["a1", "a6", "a8"],
    papers: ["p1", "p2", "p3"],
    principle:
      "Trace every intermediate relationship before predicting the final effect.",
    model: [
      "Stimulation promotes activity. Inhibition reduces activity. Disinhibition means removing or reducing an inhibitory influence. It permits activity, subject to other limiting inputs.",
      "A reversible inhibitor decreases → enzyme inhibition decreases → catalytic rate increases → protein hydrolysis is faster → less protein substrate remains after a fixed interval.",
      "This comparison assumes equal initial enzyme and substrate, temperature, pH and time, available substrate, and no replenishment or other limiting changes. Reducing free irreversible inhibitor need not restore enzymes already inactivated.",
      "A inhibits B. Increasing A lowers B activity.",
      "B inhibits C. When B is less active, it inhibits C less, so C can become more active if conditions allow.",
      "In a simplified inhibitory synapse where inhibition hyperpolarises the postsynaptic membrane, less inhibitory input reduces that hyperpolarising influence. Reaching threshold still requires sufficient net excitation. Other inhibitory mechanisms can act by shunting current.",
      "In a competing pathway, activation and inhibition can change together. Without their relative magnitudes, the net outcome may be undetermined. A pathway diagram states relationships, not the size of each effect.",
    ],
    tasks: [
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "Level 1 · Guided. A reversible inhibitor concentration falls. Other conditions stay suitable.",
          "Predict enzyme rate.",
        ),
        options: [
          "It can increase",
          "It must decrease",
          "All substrate is instantly removed",
        ],
        answer: 0,
        why: "Less reversible inhibition allows more catalytic activity when substrate remains available.",
        hints: ["First ask what the reversible inhibitor normally does to the enzyme.", "Less reversible inhibition allows more catalytic activity when substrate remains available."],
        guided: true,
      },
      {
        visual: "pathway-enzyme",
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "Level 2. Two reactions contain the same starting amounts of a protease and its intact protein substrate. A lower concentration of reversible inhibitor increases protease activity. All other conditions are the same. Stop both reactions after the same time, while substrate remains.",
          "What remains in the reaction with less inhibitor compared with the other reaction?",
        ),
        options: [
          "Less intact protein",
          "More intact protein",
          "No change because enzymes are never affected",
        ],
        answer: 0,
        why: "Protease activity rises, hydrolysing peptide bonds faster, leaving less protein substrate.",
        hints: ["Trace the change in protease activity before predicting how much protein remains.", "Protease activity rises, hydrolysing peptide bonds faster, leaving less protein substrate."],
      },
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        wordHelp: { incidental: ["infer"] },
        ...withStimulus(
          "An enzyme was irreversibly inactivated. Free inhibitor is washed away, and no new enzyme is supplied.",
          "What can be inferred?",
        ),
        options: [
          "Previously inactivated enzyme need not regain activity",
          "All enzyme activity immediately returns",
          "The enzyme concentration must increase",
        ],
        answer: 0,
        why: "Removing free inhibitor does not necessarily reverse an irreversible chemical modification of enzyme molecules.",
        hints: ["Distinguish the free inhibitor from enzyme molecules it has already inactivated.", "Removing free inhibitor does not necessarily reverse an irreversible chemical modification of enzyme molecules."],
      },
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "A reaction has already used all its substrate. Reversible inhibitor concentration then falls.",
          "What happens to product formation without added substrate?",
        ),
        options: [
          "It remains limited by lack of substrate",
          "It must immediately increase",
          "Product is converted into inhibitor",
        ],
        answer: 0,
        why: "Relieving inhibition cannot create substrate. Increased enzyme activity only increases product formation when substrate is available.",
        hints: ["Which reactant does the enzyme need in order to form product?", "Relieving inhibition cannot create substrate. Increased enzyme activity only increases product formation when substrate is available."],
      },
      {
        visual: "pathway-double",
        catchup: null,
        kind: "group",
        ...withStimulus(
          "A inhibits B, and B inhibits C.",
          "Level 3 · Complete the chain when A increases.", { instructionFirst: true },
        ),
        groups: ["Increases", "Decreases"],
        items: [
          ["B activity", 1],
          ["Inhibition of C by B", 1],
          ["C activity, other conditions suitable", 0],
        ],
        why: "A inhibits B more. Less active B inhibits C less, allowing C activity to increase.",
        hints: ["First decide what happens to B when A increases.", "Then ask how the change in B affects the restraint on C."],
      },
      {
        visual: "pathway-double",
        catchup: null,
        kind: "choice",
        ...withStimulus(
          "A inhibits B and B inhibits C. A falls. Other conditions are suitable.",
          "Predict C.",
        ),
        options: [
          "C can decrease as B becomes more active",
          "C must rise because A is lower",
          "C cannot change because there are two inhibitors",
        ],
        answer: 0,
        why: "Less A releases B from inhibition. More active B inhibits C more strongly, so C can decrease.",
        hints: ["Start with the effect of less A on B.", "Less A releases B from inhibition. More active B inhibits C more strongly, so C can decrease."],
      },
      {
        visual: "pathway-neural",
        catchup: "a6-synapse",
        kind: "choice",
        ...withStimulus(
          "Level 4. In a model inhibitory input hyperpolarises a neurone. The input decreases, but excitation remains weak.",
          "What can be concluded?",
        ),
        options: [
          "Threshold becomes more likely, but an action potential is not guaranteed",
          "An action potential must occur immediately",
          "Any action potential becomes larger",
        ],
        answer: 0,
        why: "Reduced hyperpolarisation can bring the membrane closer to threshold. Sufficient net excitation is still needed.",
        hints: ["Compare the change in inhibition with whether excitation can still reach threshold.", "Reduced hyperpolarisation can bring the membrane closer to threshold. Sufficient net excitation is still needed."],
      },
      {
        catchup: "a8-transfac",
        kind: "choice",
        ...withStimulus(
          "Level 4. A repressor is inhibited by a newly described molecule R. R increases. RNA polymerase and activators remain available.",
          "Predict transcription.",
        ),
        options: [
          "It can increase as repressor activity falls",
          "It must decrease because R is an inhibitor",
          "The DNA sequence changes",
        ],
        answer: 0,
        why: "R inhibits the repressor. Reduced repression permits increased transcription.",
        hints: ["Follow the effect of R on the repressor before deciding what happens to transcription.", "R inhibits the repressor. Reduced repression permits increased transcription."],
      },
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "Level 5. A signal both activates an enzyme and increases its inhibitor concentration. Magnitudes are unknown.",
          "Predict net rate.",
        ),
        options: [
          "The information is insufficient",
          "It must increase",
          "It must decrease",
        ],
        answer: 0,
        why: "Opposing influences occur together. Their relative effects are needed to predict the net rate.",
        hints: ["Decide whether the two effects push enzyme activity in the same direction.", "Opposing influences occur together. Their relative effects are needed to predict the net rate."],
      },
      {
        catchup: "a6-homeo",
        kind: "group",
        ...withStimulus(
          "A hypothetical homeostatic pathway uses hormone H to promote hormone J. J inhibits H release.",
          "Immediately after J rises, classify the direct change.",
        ),
        groups: ["Increases", "Decreases"],
        items: [
          ["Inhibition of H release", 0],
          ["Rate of H release", 1],
        ],
        why: "More J increases inhibitory feedback on H release. The later time course depends on secretion, clearance and other inputs.",
        hints: ["Find the direct effect of J on the release of H.", "The feedback acts on the release of H."],
      },
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "Investigators vary only the initial inhibitor concentration. All reactions start without product, and the product is stable. At 0, 2 and 4 µmol dm⁻³ inhibitor, the amounts of product after 30 s are 12, 8 and 4 nmol, respectively.",
          "What does this support?",
        ),
        options: [
          "Higher inhibitor concentrations led to less product being formed by 30 s under these conditions",
          "The rate of product formation was constant throughout the 30 s in each reaction",
          "Each further increase of 2 µmol dm⁻³ inhibitor would lower the amount formed by another 4 nmol",
        ],
        answer: 0,
        why: "The inhibitor concentration was the only variable changed. Each reaction started without product and the product was stable, so the endpoint measures how much formed by 30 s. One endpoint per reaction cannot show how its rate changed over time or what would happen at other concentrations.",
        feedback: [null, "One endpoint gives an amount formed over the whole interval. To assess how the rate changed, compare readings taken at several times.", "The three measurements establish a pattern within the tested range. Measurements at higher concentrations would be needed to establish whether it continues."],
        hints: ["What quantity was measured and at what time?", "Compare the product amounts at the tested concentrations only."],
      },
      {
        catchup: "a1-enzfactors",
        hints: ["Follow inhibitor concentration through amylase activity to starch remaining after one minute."],
        kind: "writing",
        prompt:
          "Explain why reducing a reversible inhibitor of amylase can leave less starch after one minute. State assumptions.",
        points: [
          "Inhibitor concentration decreases, reducing inhibition of amylase.",
          "The rate of starch hydrolysis increases.",
          "With equal initial starch and enzyme, suitable fixed pH and temperature, and before depletion, less starch remains after the fixed time.",
          "Irreversibly inhibited enzyme would not necessarily recover when free inhibitor falls.",
        ],
      },
    ],
    visual: "pathway",
    catchup: "a1-enzfactors",
    misconception:
      "Assuming every downstream quantity changes in the same direction, or that disinhibition guarantees output.",
    specification: "Transferable examination reasoning",
    schemaVersion: 1,
  },
  points: {
    id: "points",
    title: "Recognise distinct marking points",
    topics: ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"],
    papers: ["p1", "p2", "p3"],
    principle:
      "Count distinct criteria in the supplied framework, rather than sentences.",
    model: [
      "For the drawing framework here, “continuous line”, “do not sketch”, “no overlapping outlines” and “no hanging lines” all address one category: line quality.",
      "“Continuous outlines, no shading, correct proportions, and a scale bar” addresses four categories when those four requirements are stated.",
      "A sentence can address several criteria. Several sentences can repeat one criterion. Scientific correctness alone does not show that a new point has been made.",
      "Use the question-specific framework beside each task. When improving an answer, replace repeated ideas with a missing mechanism, evidence or consequence.",
    ],
    tasks: [
      {
        catchup: null,
        kind: "number",
        prompt:
          "Guided. In the supplied drawing framework, how many categories do “continuous lines, no sketching, no overlapping outlines, no hanging lines” address?",
        answer: 1,
        why: "All four concern line quality.",
        hints: ["Group descriptions of the same drawing feature before counting.", "All four concern line quality."],
        guided: true,
        unit: "categories",
      },
      {
        catchup: null,
        kind: "number",
        ...withStimulus(
          "Continuous outlines, no shading, correct proportions and a scale bar.",
          "How many of these drawing categories are addressed?",
        ),
        answer: 4,
        why: "Line quality, shading, proportions, and scale are four separate categories in this framework.",
        hints: ["Assign each statement to a drawing criterion before counting.", "Line quality, shading, proportions, and scale are four separate categories in this framework."],
        unit: "categories",
      },
      {
        catchup: null,
        kind: "group",
        prompt: "Group each statement by the supplied criterion.",
        groups: [
          "Surface area",
          "Diffusion distance",
          "Concentration gradient",
        ],
        items: [
          ["Many lamellae provide more area", 0],
          ["Numerous filaments provide more area", 0],
          ["A thin epithelium shortens the path", 1],
          ["Blood flow removes absorbed oxygen", 2],
        ],
        why: "Two surface-area statements repeat one criterion. Thin walls and maintenance of a gradient are distinct.",
        hints: ["Ask whether a statement describes the outline, shading, scale or another feature.", "“More area” appears twice."],
      },
      {
        catchup: "a1-enzfactors",
        kind: "choice",
        ...withStimulus(
          "An enzyme-rate answer repeats “more collisions” twice. The framework credits collision frequency and active-site shape.",
          "Which replacement adds a distinct point?",
        ),
        options: [
          "Strong heat changes active-site shape and reduces substrate binding",
          "Particles hit each other more often",
          "There are a greater number of collisions",
        ],
        answer: 0,
        why: "The replacement adds the second criterion, active-site shape, instead of rephrasing collisions.",
        hints: ["Look for a change to the active site rather than another way of describing collisions.", "The replacement adds the second criterion, active-site shape, instead of rephrasing collisions."],
      },
      {
        catchup: "p3s-methods",
        kind: "choice",
        ...withStimulus(
          "Framework: control temperature, measure rate, and repeat.",
          "Which response covers more criteria?",
        ),
        options: [
          "Keep temperature fixed, measure product per minute, repeat trials",
          "Use a water bath, keep temperature constant, avoid temperature change",
          "Repeat several times, repeat again, do many repeats",
        ],
        answer: 0,
        why: "Controlling temperature, measuring a rate and repeating trials address three different requirements.",
        hints: ["Check control, rate and repeats separately.", "Controlling temperature, measuring a rate and repeating trials address three different requirements."],
      },
      {
        catchup: "p3s-methods",
        kind: "choice",
        ...withStimulus(
          "Framework: state the trend, quote data, and qualify uncertainty.",
          "Which response covers more criteria?",
        ),
        options: [
          "Rate increases from 3 to 7 units, but the small sample limits confidence",
          "Rate rises, increases, and goes up",
          "Rate is higher and greater and larger",
        ],
        answer: 0,
        why: "The response that gives a trend, a numerical comparison and a limitation addresses three distinct criteria.",
        hints: ["Find a trend, a quoted numerical comparison and a qualifier separately.", "The response that gives a trend, a numerical comparison and a limitation addresses three distinct criteria."],
      },
      {
        catchup: "p3s-methods",
        kind: "number",
        ...withStimulus(
          "New framework: numerical comparison, trend, limitation. Answer “A is 12 and B is 8, a difference of 4.”",
          "How many categories are addressed?",
        ),
        answer: 1,
        why: "These are numerical comparisons. The answer still lacks a trend across conditions and a limitation.",
        hints: ["Decide whether the sentence describes a trend, gives a numerical comparison or identifies a limitation.", "These are numerical comparisons. The answer still lacks a trend across conditions and a limitation."],
        unit: "categories",
      },
      {
        catchup: "p3s-methods",
        hints: ["Keep one statement about repeats. Identify the two criteria it leaves uncovered."],
        kind: "writing",
        ...withStimulus(
          "Framework: random-error reduction, control of temperature, and calibration.",
          "Improve “use many repeats, repeat again, do more repeats”.", { instructionFirst: true },
        ),
        points: [
          "Use independent repeats to reduce the effect of random measurement error on the mean.",
          "Control temperature so it does not confound the comparison.",
          "Calibrate the instrument against a suitable known standard.",
        ],
      },
    ],
    catchup: "p3s-methods",
    misconception:
      "Counting statements or sentences instead of distinct question-specific criteria.",
    specification: "Transferable examination reasoning",
    schemaVersion: 1,
  },
  mechanisms: {
    id: "mechanisms",
    title: "Explain biological mechanisms",
    topics: ["a1", "a2", "a3", "a5", "a6", "a8"],
    papers: ["p1", "p2", "p3"],
    principle:
      "Connect the observation to the specific mechanism and consequence requested.",
    model: [
      "Start by answering the question. Develop it with the mechanism that connects the evidence to that answer.",
      "“The wall is thin” describes structure. “A thin wall shortens the diffusion distance, increasing diffusion rate with other factors constant” explains significance.",
      "“Pressure rises” leaves a comparison unstated. “Ventricular pressure exceeds aortic pressure, opening the aortic valve” supplies the causal relationship.",
      "Use a concluding inference when it adds a consequence. A short answer can finish once it has explained the mechanism asked for.",
    ],
    tasks: [
      {
        catchup: "a2-diffusion",
        kind: "choice",
        prompt:
          "Guided. Why does a thinner exchange surface increase diffusion rate?",
        options: [
          "It shortens the diffusion distance",
          "It is thin",
          "It always creates a higher concentration gradient",
        ],
        answer: 0,
        why: "A shorter diffusion distance links the thin surface to a higher diffusion rate when other factors are constant.",
        hints: ["Ask how far a particle must travel across a thinner surface.", "A useful explanation names the change in the route between the two sides."],
        guided: true,
      },
      {
        catchup: "a2-active",
        kind: "choice",
        ...withStimulus(
          "A membrane transport protein is inhibited.",
          "Which explanation is complete if it normally carries ions against their gradient?",
        ),
        options: [
          "Active transport falls because fewer functional carriers can move ions against the gradient",
          "Ions stop being charged",
          "The membrane becomes completely impermeable to every molecule",
        ],
        answer: 0,
        why: "Name the process and the molecular component affected, without overextending to unrelated pathways.",
        hints: ["Identify the process that moves ions against their gradient.", "Name the process and the molecular component affected, without overextending to unrelated pathways."],
      },
      {
        catchup: "a6-glucose",
        kind: "choice",
        prompt: "Which explains insulin lowering blood glucose?",
        options: [
          "Insulin promotes glucose uptake and storage, reducing its concentration in the blood",
          "Insulin is released after a meal",
          "Insulin hydrolyses glucose in the bloodstream",
        ],
        answer: 0,
        why: "Release describes an event. Uptake and storage explain the consequence. Insulin is a hormone, not a glucose-hydrolysing enzyme.",
        hints: ["Ask where glucose can go when its concentration in the blood falls.", "Release describes an event. Uptake and storage explain the consequence. Insulin is a hormone, not a glucose-hydrolysing enzyme."],
      },
      {
        catchup: "a6-adh",
        kind: "choice",
        ...withStimulus(
          "A collecting duct has more aquaporins after ADH binding. The surrounding tissue fluid has a lower water potential than the fluid in the duct. This difference is the same at the start of a comparison with and without ADH.",
          "What explains a faster initial net movement of water out of the duct after ADH treatment?",
        ),
        options: [
          "Water permeability increases, allowing faster net osmosis out of the duct at the same water-potential difference",
          "ADH pumps water against its gradient",
          "Aquaporins make water hydrolyse ATP",
        ],
        answer: 0,
        why: "ADH increases the number of aquaporins and therefore water permeability. The same water-potential gradient can then drive faster net water movement by osmosis towards the surrounding tissue fluid.",
        hints: ["Relate the number of water channels to membrane permeability.", "The water-potential difference is already present. What changes is the ease with which water crosses the membrane."],
      },
      {
        catchup: "a6-synapse",
        hints: ["First state what acetylcholinesterase normally does in the synaptic cleft."],
        kind: "writing",
        prompt:
          "Explain how inhibition of acetylcholinesterase can prolong stimulation at a cholinergic synapse.",
        points: [
          "Acetylcholinesterase hydrolyses acetylcholine in the synaptic cleft.",
          "Inhibition reduces hydrolysis, so acetylcholine remains available longer.",
          "Acetylcholine can continue binding postsynaptic receptors, prolonging depolarising stimulation.",
        ],
      },
    ],
    catchup: "a6-synapse",
    misconception:
      "Restating an observation without explaining the causal link.",
    specification: "Transferable examination reasoning",
    schemaVersion: 1,
  },
};

window.ALevelTeachingFamilies.interpret = {
  id: "interpret",
  title: "Understand the question",
  topics: ["a1", "a2", "a3", "a6", "a8"],
  papers: ["p1", "p2", "p3"],
  specification: "AO2 and AO3 across Papers 1–3",
  schemaVersion: 2,
};

window.ALevelTeachingFamilies.practical = {
  id: "practical",
  title: "Reason through practicals",
  topics: ["a1", "a2", "a5", "p3s"],
  papers: ["p1", "p2", "p3"],
  principle: "Identify what the method measures. For each decision, link the method to its purpose, the mechanism and the limit on the claim. These tasks prepare for the written papers. The practical endorsement is assessed separately through practical work.",
  commandGuide: [
    ["Validity", "Does the method and design address the intended question? A confound can prevent attributing the outcome to the tested variable."],
    ["Accuracy and precision", "Accuracy is closeness to the true value. Precision concerns how close repeated measured values are to one another. Tight agreement can coexist with a systematic error."],
    ["Repeatability and reproducibility", "Repeatability concerns agreement when the same person uses the same method and equipment. Reproducibility concerns agreement under changed conditions, such as different operators or equipment."],
    ["Error and uncertainty", "Random error contributes to scatter. Systematic error biases measurements. Uncertainty quantifies the doubt about a measured value, often given as a ± value. Repetition can reduce the effect of random variation on a mean. Calibration against a reference can help detect measurement bias."],
  ],
  guideLabel: "Measurement and investigation terms",
  evidence: [
    "Illustrative beetroot readings at 10 minutes",
    ["Treatment", "Temperature (°C)", "Absorbance"],
    [["Water", "20", "0.12"], ["20% ethanol", "30", "0.38"]],
  ],
  evidenceHighlights: [[], [1], [1], [2]],
  model: [
    "The colorimeter measures absorbance after 10 minutes. Use the same wavelength and optical path length. A calibration for each solvent converts absorbance within its calibrated range into pigment concentration.",
    "Both the solvent and temperature change. A warmer treatment can itself affect pigment release, so the difference in the readings cannot be attributed to ethanol alone.",
    "Hold temperature, tissue dimensions, solution volume and exposure time constant. Rinse pigment from the cut surfaces before treatment and use matched solvent blanks to account for background absorbance.",
    "At equal solution volumes, a higher calibrated pigment concentration means more pigment is present in the solution at 10 minutes. To estimate an initial rate of pigment release, take several early readings and use the initial gradient of pigment amount against time.",
  ],
  tasks: [
    {
      kind: "choice", guided: true, catchup: "p3s-methods",
      ...withStimulus(
          "An enzyme forms a coloured product in reactions of equal volume. After blanking, absorbance increases with product concentration on the same calibration curve for every treatment.",
          "The investigation compares time taken to reach a fixed amount of product. Which method applies a consistent endpoint?",
        ),
      options: [
        "Use the same colorimeter setting and record when each reaction reaches the same absorbance within the calibrated range.",
        "Measure the absorbance of every tube after the same elapsed time and record those readings as the endpoint times.",
        "Repeat the colour judgement three times with the same observer and average the times.",
      ],
      answer: 0,
      why: "On the shared calibration curve, the same absorbance corresponds to the same product concentration. Equal volumes mean this is the same amount of product. Record each treatment’s time to reach that endpoint.",
      feedback: [null, "This compares the amount present after a fixed interval. It does not return the time each treatment took to reach the specified amount.", "A mean can reduce the effect of random variation. It does not set an objective colour threshold or address consistent observer bias."],
      hints: ["Separate the quantity you hold fixed from the quantity you record."],
    },
    {
      kind: "choice", catchup: "a2-mitosis",
      ...withStimulus(
          "Two root-tip slides are used to compare the proportion of cells in mitosis. The observer chooses fields that contain many dark chromosome clusters.",
          "What change best addresses the bias?",
        ),
      options: [
        "Choose non-overlapping fields at random from the same defined region on both slides before checking for mitoses.",
        "Count every cell twice in the selected fields and take the mean of the two estimates.",
        "Choose the same number of fields on each slide, keeping the visible-cluster rule.",
      ],
      answer: 0,
      why: "Choosing fields for visible mitoses favours the outcome being measured. Comparable regions and an outcome-independent sampling rule address this source of bias.",
      feedback: [null, "Recounting checks counting consistency. It cannot undo the biased choice of fields.", "Equal field counts balance sample size. Both sets of fields are still selected for having the outcome of interest."],
      hints: ["Ask which decision has already biased the sample before any cells are counted."],
    },
    {
      kind: "choice", catchup: "a5-chromat",
      wordHelp: { incidental: ["solvent-front"] },
      ...withStimulus(
          "An unknown pigment and a reference pigment travel the same fraction of the distance to the solvent front on one chromatogram.",
          "Suggest the best next comparison to investigate whether they are the same compound.",
        ),
      options: [
        "Run both pigments on the same chromatogram with a different solvent and compare their Rf values again.",
        "Measure both distances from the top edge of the paper and compare the absolute distances.",
        "Repeat the readings on this chromatogram and conclude identity if the repeat measurements agree.",
      ],
      answer: 0,
      why: "Different pigments can have the same Rf value in one solvent. Using a different solvent can separate pigments whose spots travelled together in the first one. If the Rf values still match, there is more evidence for identity, but the pigments could still be different.",
      feedback: [null, "Measure from the baseline relative to the solvent front. Changing the reference point does not add independent evidence about the compounds.", "Taking more readings of this chromatogram can improve precision. It cannot reveal whether two substances travelled the same relative distance."],
      hints: ["Could different pigments have the same Rf value in one solvent?"],
    },
    {
      kind: "writing", catchup: "p3s-methods",
      ...withStimulus(
          "Two identical respirometers contain equal masses of the same species of seed and enough absorbent to remove all the carbon dioxide produced. The germinating seeds are at 25 °C and the dormant seeds at 15 °C. After each apparatus equilibrates at its own temperature, the indicator moves faster with the germinating seeds.",
          "Explain the key limitation of the comparison and justify one change.",
        ),
      points: [
        "Germination state and temperature differ. Temperature can affect enzyme-controlled respiration and hence oxygen uptake.",
        "With carbon dioxide absorbed and measurement conditions stable, the indicator movement is used to estimate oxygen uptake. The difference cannot be assigned to germination alone.",
        "Hold both groups at the same controlled temperature and allow them and the apparatus to equilibrate before recording. This removes temperature as a competing explanation.",
      ],
    },
  ],
  misconception: "Naming a technique, repeating trials or equalising sample sizes without addressing the actual source of bias.",
  specification: "7.2–7.4, PS 1.1–2.4, RP1, RP2, RP4, RP7, RP9 and RP11",
  schemaVersion: 1,
};

window.ALevelTeachingFamilies.precision = {
  id: "precision",
  title: "Explain precisely",
  topics: ["a1", "a2", "a3", "a4", "a6", "a8"],
  papers: ["p1", "p2", "p3"],
  principle: "Decide what the biology means, name the relevant entity or process, then connect it to the context. Different wording can convey the same scientific relationship.",
  model: [
    "Sodium ion channels open in a sensory neurone. Initially the inside is negative relative to the outside, and the sodium ion concentration is higher outside. Explain why opening the channels makes the membrane potential less negative.",
    "‘Sodium enters and stimulates the cell’ leaves the particle and the change imprecise. The particles moving are sodium ions, Na⁺. Their inward movement makes the inside less negative relative to the outside.",
    "‘Sodium ions diffuse into the neurone through the open channels’ and ‘Na⁺ moves passively into the neurone through the channels, down its electrochemical gradient’ express the same transport mechanism here.",
    "Carry the explanation to the target: inward movement of positive charge depolarises the membrane. Depolarisation alone does not establish that the threshold for an action potential is reached.",
  ],
  tasks: [
    {
      kind: "choice", guided: true, catchup: "a2-osmosis",
      ...withStimulus(
          "The water potential inside a plant cell is −600 kPa. Outside it is −200 kPa.",
          "Which answer accurately explains why the cell gains water?",
        ),
      options: [
        "The net movement of water by osmosis across the partially permeable membrane is from −200 kPa outside to −600 kPa inside.",
        "The net movement of water by osmosis across the partially permeable membrane is from −600 kPa inside to −200 kPa outside.",
        "Solute diffuses out down its water-potential gradient, and that movement of solute is osmosis.",
      ],
      answer: 0,
      why: "Osmosis refers to net water movement from higher to lower water potential across a partially permeable membrane. −200 is higher than −600.",
      feedback: [null, "The mechanism is osmosis, but −600 kPa is the lower value. The net movement is towards the more negative water potential.", "Water potential predicts the direction of net water movement. A movement of solute is not itself osmosis."],
      hints: ["Compare the two signed values using their positions on a number line."],
    },
    {
      kind: "choice", catchup: "a2-mitosis",
      ...withStimulus(
          "A diploid cell has completed DNA replication. One maternal chromosome and its paternal counterpart both carry a locus for the same gene.",
          "Which description preserves the distinction between the chromosome copies and the partners?",
        ),
      options: [
        "Each chromosome has two sister chromatids. The maternal and paternal chromosomes are homologues.",
        "The maternal and paternal chromosomes are sister chromatids. Each chromosome contains two homologues.",
        "The maternal and paternal chromosomes are homologues only if the alleles at that locus are identical.",
      ],
      answer: 0,
      why: "Sister chromatids are the replicated copies of one chromosome. Homologues carry corresponding loci and can carry different alleles.",
      feedback: [null, "Replication produces the two sister chromatids of each chromosome. The maternal and paternal partners were homologues before replication.", "Homologues carry the same genes at corresponding loci. Their alleles need not be identical."],
      hints: ["Which term describes two copies produced from a single chromosome?"],
    },
    {
      kind: "choice", catchup: "a4-translation",
      ...withStimulus(
          "A substitution changes an mRNA codon to one specifying a different amino acid.",
          "Which wording accurately describes how the change can affect the polypeptide?",
        ),
      options: [
        "During translation, the changed codon corresponds to a different amino acid, which is delivered by an appropriate tRNA and incorporated.",
        "During transcription, the changed codon causes RNA polymerase to add a different amino acid to the polypeptide.",
        "During translation, the ribosome uses the changed codon to make a new amino acid from nucleotides.",
      ],
      answer: 0,
      why: "The codon specifies an amino acid. A charged tRNA supplies it at translation. The nucleotide sequence does not make the amino acid.",
      feedback: [null, "RNA polymerase makes RNA from nucleotides. Adding an amino acid to a polypeptide occurs during translation at a ribosome.", "The ribosome links amino acids supplied by tRNAs. It does not turn the codon's nucleotides into an amino acid."],
      hints: ["Separate what carries the information from what carries the amino acid."],
    },
    {
      kind: "writing", catchup: "a3-heart",
      ...withStimulus(
          "A learner writes, ‘The ventricle contracts so the valve opens.’",
          "Using the left side of the heart, rewrite this to explain why the aortic valve stays shut briefly after ventricular contraction begins and then opens.",
        ),
      points: [
        "The pressure in the left ventricle is initially below the pressure in the aorta, so the aortic valve stays shut.",
        "Contraction raises the pressure in the left ventricle.",
        "The aortic valve opens when the pressure in the left ventricle rises above the pressure in the aorta.",
      ],
    },
  ],
  misconception: "Using a related term or generic event in place of the specified entity and causal link.",
  specification: "3.2.2, 3.2.3, 3.3.4.1, 3.4.2 and 3.6.2",
  schemaVersion: 1,
};

window.ALevelTeachingFamilies.evidence = {
  id: "evidence",
  title: "Interpret data",
  topics: ["a2", "a5", "a6", "a7", "p3e"],
  papers: ["p1", "p2", "p3"],
  principle: "Identify the quantity required, select a method, calculate with the appropriate units, and state what the result means in this investigation.",
  evidence: [
    "Illustrative respirometer readings",
    ["Time (min)", "Estimated cumulative O₂ uptake (µL)"],
    [["0", "0"], ["2", "8"], ["4", "14"], ["6", "14"]],
  ],
  model: [
    "Compare the mean rates of oxygen uptake between minutes 2 and 4 and between minutes 4 and 6. The readings are cumulative volumes.",
    "Divide the change in volume by the elapsed time. From 2 to 4 minutes the mean rate is (14 − 8) ÷ (4 − 2) = 3 µL min⁻¹. Dividing 14 by 4 would give the mean rate from the start to minute 4.",
    "From 4 to 6 minutes the mean rate estimated from the readings is (14 − 14) ÷ (6 − 4) = 0 µL min⁻¹. This is lower than the earlier estimate. The readings show no measurable increase in that interval. Any uptake below the measurement resolution could be missed, and the readings do not identify a cause for the plateau.",
    "A numerical change may be biologically small or large. To make a statistical claim, consider sampling variation and the test used. A significant association does not itself establish a cause.",
  ],
  tasks: [
    {
      kind: "choice", guided: true, catchup: "a6-glucal",
      wordHelp: { incidental: ["absorbance", "estimate"] },
      ...withStimulus(
          "The glucose calibration is linear from 0 to 8 mmol dm⁻³. A sample measured under the same conditions as the standards has an absorbance of 0.46. The nearest standards read 0.38 at 4 mmol dm⁻³ and 0.54 at 6 mmol dm⁻³.",
          "Which method gives the appropriate estimate?",
        ),
      options: [
        "Interpolate between the two standards. The sample absorbance is halfway between their readings, so estimate 5 mmol dm⁻³.",
        "Use the midpoint of the full concentration range and estimate 4 mmol dm⁻³.",
        "Scale the concentration of the 6 mmol dm⁻³ standard by 0.46 ÷ 0.54 and estimate 5.1 mmol dm⁻³.",
      ],
      answer: 0,
      why: "For a linear calibration, the fractional change in absorbance corresponds to the same fractional change in concentration within that interval.",
      feedback: [null, "The full range tells you where the method is calibrated. Locate the sample between the standards that bracket its absorbance.", "Scaling from a single standard assumes the line passes through the origin. The two standards give different absorbance-to-concentration ratios, so use both to interpolate."],
      hints: ["How far is 0.46 from each neighbouring absorbance?"],
    },
    {
      kind: "number", unit: "%", answer: 25, catchup: "a2-osmosis",
      wordHelp: { incidental: ["immerse"] },
      ...withStimulus(
          "A tissue sample has a mass of 1.60 g before immersion and 1.20 g afterwards.",
          "What percentage of its starting mass was lost?",
        ),
      why: "The loss is 0.40 g. Divide by the starting mass of 1.60 g and multiply by 100 to obtain 25%. The question asks for the magnitude of the loss.",
      numberFeedback: { "33.3": "The final mass is the wrong denominator. The question asks how large the loss is relative to the starting mass.", "0.25": "0.25 is the proportion. Express it as a percentage.", "-25": "−25% is the signed percentage change. Enter the magnitude because the question asks how much was lost.", "75": "That is the percentage of the starting mass left. The question asks for the fraction that was lost." },
      hints: ["Find the mass lost before choosing the reference mass."],
    },
    {
      kind: "choice",
      wordHelp: { targets: ["null-hypothesis", "significance-level", "p-value"] },
      ...withStimulus(
          "A randomised experiment compares mean leaf growth between two treatments. The null hypothesis is that the treatments produce the same mean leaf growth. The investigators set a 5% significance level before collecting data. An appropriate test gives P = 0.18.",
          "Which statement is supported?",
        ),
      options: [
        "The difference is not statistically significant at the 5% level. The results are insufficient to conclude that mean leaf growth differs between treatments.",
        "There is an 18% probability that the null hypothesis is true, so an effect is more likely than no effect.",
        "The treatments have identical effects because the test does not reach the threshold.",
      ],
      answer: 0,
      why: "P = 0.18 is greater than 0.05, so the test does not reject the null hypothesis. A real difference may still be consistent with the data. The estimated difference and a confidence interval would help show which effect sizes are plausible.",
      feedback: [null, "If the null hypothesis and test assumptions hold, P is the probability of a test result at least as extreme as the one observed. The calculation assumes the null hypothesis and gives no probability that it is true.", "Failure to detect a difference at the chosen significance level does not establish that the treatment means are equal. The size of the plausible difference depends on the evidence and its uncertainty."],
      hints: ["Compare P with the chosen significance level, then consider what that comparison can establish."],
    },
    {
      kind: "writing", catchup: "p3s-methods",
      wordHelp: { incidental: ["evaluate"] },
      ...withStimulus(
          "Researchers used the same method to sample mayfly larvae at river sites upstream and downstream of towns. At each site they also measured water temperature and dissolved oxygen.",
          "Use the data to evaluate the claim that higher temperature alone accounts for the lower mean number of larvae per sample at downstream sites.",
        ),
      evidence: [
        "Illustrative means from six sites in each group",
        ["Sites", "Temperature (°C)", "Dissolved oxygen (mg L⁻¹)", "Mayfly larvae per sample"],
        [["Upstream", "14", "9.8", "21"], ["Downstream", "19", "7.2", "8"]],
      ],
      points: [
        "The downstream group was 5 °C warmer on average and had a mean of 8 larvae per sample compared with 21 upstream. These group means describe an association.",
        "Mean dissolved oxygen was also lower downstream (7.2 compared with 9.8 mg L⁻¹). Lower oxygen could affect larval survival, and the oxygen difference could result from temperature or from other site conditions.",
        "The survey cannot isolate a direct effect of temperature. An experiment that varies temperature while keeping dissolved oxygen and other conditions constant could test whether temperature affects larvae independently of oxygen.",
      ],
    },
  ],
  misconception: "Dividing by the wrong reference, reading a cumulative volume as a rate, or treating a numerical or statistical difference as a causal explanation.",
  specification: "Section 6, especially MS 0.1, 0.3, 1.9–1.11 and 3.1–3.6, and PS 2.3–2.4",
  schemaVersion: 1,
};

window.ALevelTeachingFamilies.extended = {
  id: "extended",
  title: "Develop extended answers",
  topics: ["a3", "a5", "a6", "a7", "a8", "p3w"],
  papers: ["p1", "p2", "p3"],
  principle: "Select the concepts that explain the outcome in the title or question. Make each causal link explicit and use separate details only when they explain something new.",
  model: [
    "A runner's cardiac output rises but oxygen delivery to the working muscles plateaus. The arterial oxygen content falls and the fraction of cardiac output reaching the working muscles is unchanged. Explain why the two observations can coexist.",
    "The target is oxygen delivery per unit time. Muscle blood flow increases with cardiac output at the stated fraction. A second quantity matters: the oxygen carried in each unit volume of arterial blood.",
    "If muscle flow rises from 2.0 to 2.5 L min⁻¹ and arterial oxygen content falls from 200 to 160 mL L⁻¹, delivery remains 400 mL min⁻¹. More blood reaches muscle per minute while each litre delivers less oxygen.",
    "Review relevance. Explaining how oxygen is used in aerobic respiration would describe what happens after delivery. It does not explain why delivery plateaued. Repeating that blood moves faster adds no new causal step.",
  ],
  tasks: [
    {
      kind: "choice", guided: true,
      ...withStimulus(
          "An essay title asks why gradients matter for cell function. A pupil develops an accurate paragraph on pumping hydrogen ions across the inner mitochondrial membrane.",
          "Which ending makes that paragraph most relevant?",
        ),
      options: [
        "Link hydrogen ion flow through ATP synthase to ATP production and explain why that ATP matters for a named cellular process.",
        "Add the locations of glycolysis, the link reaction and the Krebs cycle to show breadth.",
        "Explain how hydrogen ions are pumped again, using 'protons' in place of 'hydrogen ions'.",
      ],
      answer: 0,
      why: "The title asks why the gradient matters. Hydrogen ion flow provides the missing link between the gradient and ATP production, and the use of ATP establishes importance.",
      feedback: [null, "Those locations can be accurate but do not explain the importance of the gradient in this example.", "Hydrogen ion and proton convey equivalent information here. Rephrasing the same step does not extend the causal chain."],
      hints: ["What does the gradient enable the cell to do?"],
    },
    {
      kind: "writing",
      ...withStimulus(
          "A plant grown in dry soil closes its stomata. Light intensity is stable. Over several hours its net carbon dioxide uptake falls and root growth later slows.",
          ["Explain one chain connecting the stomatal change to root growth.","State one reason the available evidence cannot isolate this effect."],
        ),
      points: [
        "Stomatal closure restricts diffusion of carbon dioxide into the leaf, reducing the supply for carbon fixation.",
        "Reduced fixation can reduce the production of carbohydrates and the supply of assimilate carried in phloem to the roots.",
        "Roots may have less substrate for respiration and less carbon for building biomass, reducing growth.",
        "The observations are consistent with this chain. Dry soil can also affect root growth directly, for example by reducing cell turgor. The evidence does not separate the two effects.",
      ],
    },
  ],
  misconception: "Adding accurate but irrelevant breadth or restating a single explanation as if it were two.",
  specification: "AO2 and AO3, 3.3.2, 3.3.4, 3.5.1–3.5.2 and Paper 3 extended responses",
  schemaVersion: 1,
};

// The fractionation Learn sequence keeps the existing Revise questions separate.
window.ALevelTeachingFamilies.a2fractionation = {
  id:"a2fractionation", title:"Cell fractionation and ultracentrifugation", topics:["a2"], papers:["p1", "p3"],
  principle:"Prepare cells to protect organelles, then follow the supernatant through successive spins. Compare marker activities to judge enrichment; enrichment does not establish purity.",
  model:[
    "Homogenise tissue in a cold, isotonic, buffered solution and filter. Spin the filtrate: retain the pellet separately and transfer the supernatant (the liquid above it) to the next, faster spin. Water crosses membranes in both directions in an isotonic solution, with no net movement when water potentials are equal.",
    "The table compares two fractions. Marker activity is measured per mg of total protein; one unit (U) converts 1 µmol of substrate per minute under the assay conditions. The mitochondrial marker is an enzyme associated with mitochondria; the lysosomal marker is associated with lysosomes.",
    "Fraction B has a higher mitochondrial marker activity per mg protein than A (8 versus 2 U mg⁻¹), which supports mitochondrial enrichment in B relative to A. B also has lysosomal marker activity (1 U mg⁻¹): these measurements do not establish that it contains only mitochondria.",
    "Now suppose pellet B contains 3 mg of total protein. Its total mitochondrial marker activity is 3 mg × 8 U mg⁻¹ = 24 U. If the starting homogenate had 60 U, the percentage recovered in B is 24 ÷ 60 × 100 = 40%. This is activity recovered, not the percentage of mitochondria.",
    "If that starting homogenate contained 30 mg protein, its specific mitochondrial marker activity was 60 ÷ 30 = 2 U mg⁻¹. B has 8 ÷ 2 = 4 times this activity per mg protein. This compares the same marker in the two samples; neither calculation proves purity or intactness."
  ],
  evidence:["Worked comparison: pellet marker activity per mg total protein",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["A","2","6"],["B","8","1"]]],
  tasks:[
    {kind:"choice",guided:true,prompt:"What is the supernatant?",options:["The liquid above the pellet after spinning","The solid pellet at the bottom of the tube","The debris removed by filtering","The solution the tissue is first placed in"],answer:0,hints:["Look for the liquid transferred after a spin."],why:"After each spin, the supernatant is the liquid above the pellet. Transfer it for the next, faster spin."},
    {kind:"choice",stimulus:"A new preparation produces three pellet fractions. Each marker enzyme is assayed using the same conditions across all fractions. Compare fractions within each marker. One unit (U) converts 1 µmol of substrate per minute; activities are per mg of total protein. The mitochondrial marker is associated with mitochondria and the lysosomal marker with lysosomes.",evidence:["Fresh preparation: pellet marker enzyme activities",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["P","2","7"],["Q","9","2"],["R","4","5"]]],instruction:"Which fraction is most likely enriched in mitochondria relative to the other fractions?",options:["P","Q","R"],answer:1,hints:["Compare mitochondrial marker activity per mg protein across the three fractions."],why:"Q has the highest mitochondrial marker activity: 9 U mg⁻¹, compared with 2 in P and 4 in R. This supports mitochondrial enrichment, not purity."},
    {kind:"writing",stimulus:"The same fresh preparation was tested for mitochondrial and lysosomal marker enzymes. One unit (U) converts 1 µmol of substrate per minute under the assay conditions; activity is per mg of total protein.",evidence:["Fresh preparation: pellet marker enzyme activities",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["P","2","7"],["Q","9","2"],["R","4","5"]]],instruction:"Explain which fraction is most likely enriched in mitochondria, cite the evidence, and state whether the results establish purity.",hints:["Compare the mitochondrial values, then consider the lysosomal marker in the same fraction."],points:["Q has the highest mitochondrial marker activity per mg protein (9 U mg⁻¹, versus 2 and 4 in P and R).","This supports mitochondrial enrichment relative to the other fractions.","Purity is not established: Q also has lysosomal marker activity (2 U mg⁻¹), and the measurements do not identify every component."]}
  ], catchup:"a2-fract", specification:"3.2.1.3", schemaVersion:1
};

// Topic 7 Learn journeys use the existing teaching and self-review controls.
Object.assign(window.ALevelTeachingFamilies, {
  a7familytrees: {
    id:"a7familytrees", title:"Interpreting family trees", topics:["a7"], papers:["p2", "p3"],
    principle:"Use the relationships and phenotypes in a pedigree to test a stated inheritance model. A family can support a model without proving it is the only possibility.",
    model:[
      "In this pedigree two unaffected parents have an affected daughter. Squares represent males, circles females, and shading identifies an affected person. Assume a single gene, full penetrance and no new mutation.",
      "Test an autosomal recessive model: let A be the unaffected allele and a the recessive affected allele. The affected daughter is aa and must receive a from each parent.",
      "Both parents are unaffected but each carries a, so each must be Aa. The observations are consistent with an autosomal recessive model; this family alone does not establish it as the only possible explanation.",
      "An X-linked recessive model is ruled out under these assumptions: an affected daughter needs an affected allele on her father's X, but her father is unaffected. An autosomal dominant model with full penetrance and no new mutation also cannot explain an affected child of two unaffected parents."
    ],
    tasks:[
      {kind:"choice", guided:true, pedigreeFigure:true, prompt:"Which family evidence is shown in the pedigree?", options:["Two unaffected parents have an affected daughter", "Two affected parents have an unaffected daughter", "An affected father has an unaffected son"], answer:0, hints:["Read the shading and follow the line from the parents to their child."], why:"Both parents are unshaded and their daughter is shaded, so two unaffected parents have an affected daughter."},
      {kind:"choice", guided:true, pedigreeFigure:true, prompt:"In this pedigree, assume the condition is autosomal recessive, with full penetrance and no new mutation. An affected daughter is aa. What genotype must each unaffected parent have?", options:["Aa", "AA", "aa"], answer:0, hints:["Which allele must each parent pass to an aa child?"], why:"Each parent passes a to the daughter. Because neither is affected, each must also have A: both are Aa."},
      {kind:"writing", pedigreeFigure:true, prompt:"Using the same pedigree and assumptions, explain why the family supports an autosomal recessive model and rules out an X-linked recessive model. Refer to the parents and daughter.", hints:["Consider the allele from each parent in an autosomal model, then follow the father's X to his daughter."], points:["The affected daughter can be aa if each unaffected heterozygous parent passes on a.","The unaffected father passes his unaffected X to his daughter.","With full penetrance and no new mutation, an affected daughter would need an affected X from her father, so this X-linked recessive model is ruled out."]}
    ], catchup:"a7-pedigree", specification:"3.7.1", schemaVersion:1
  },
  a7pedigree: {
    id: "a7pedigree", title: "Inheritance probabilities", topics: ["a7"], papers: ["p2", "p3"],
    principle:
      "Genes on the X chromosome are sex-linked. Males have one X, so one recessive allele makes them affected. Fathers pass their X to daughters and their Y to sons.",
    figureFamily: "sexl",
    keyFigure: 0,
    stepFigures: [null, 0, 1, 1, null, 2, 2],
    stepHeadings: [
      "",
      "Sex chromosomes",
      "Writing the genotypes",
      "Why more males are affected",
      "Who passes what",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Females are XX and males are XY. The Y chromosome carries very few genes. So for a gene on the X chromosome, a female has two alleles and a male has only one.",
      "Write sex-linked alleles as superscripts on the X: Xᴴ (dominant, unaffected) and Xʰ (recessive). A carrier female is XᴴXʰ. An affected male is XʰY.",
      "A male with one Xʰ is affected, because there is no second X to mask it. A female needs two Xʰ alleles to be affected.",
      "A father passes his Y to his sons and his X to his daughters. Sons get their X from their mother.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "Now the child is known to be a son.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "Hh × Hh. What fraction of the offspring are hh?", "options": [["½", "Both gametes must carry h: ½ × ½."], ["¼", ""], ["¾", "¾ have at least one H."]], "answer": 1, "why": "½ × ½ = ¼.", "hints": ["Draw a 2 × 2 Punnett square."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How many alleles of an X-linked gene does a male have?", "options": [["One", ""], ["Two", "Males have one X. The Y does not carry this gene."], ["None", "Males have one X, so one allele."]], "answer": 0, "why": "One, on his single X chromosome.", "hints": ["Count the X chromosomes in a male."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which genotype is a carrier female?", "options": [["XᴴXᴴ", "She has no recessive allele."], ["XᴴXʰ", ""], ["XʰXʰ", "She would be affected."]], "answer": 1, "why": "XᴴXʰ: one recessive allele, masked by Xᴴ.", "hints": ["A carrier has one recessive allele but is not affected."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why are X-linked recessive conditions more common in males?", "options": [["Males need only one recessive allele to be affected", ""], ["The Y chromosome carries the recessive allele", "The allele is on the X chromosome."], ["Males inherit two X chromosomes", "Males have one X."]], "answer": 0, "why": "With one X, a single recessive allele is not masked.", "hints": ["How many X chromosomes does a male have?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Can an affected father (XʰY) pass the condition to his son?", "options": [["No: sons get his Y, not his X", ""], ["Yes: sons get his X", "Fathers pass their Y to sons."], ["Only if the son is a carrier", "Males cannot be carriers: they have one X."]], "answer": 0, "why": "Sons inherit their father's Y and their mother's X.", "hints": ["Which chromosome does a father give his son?"]},
      {"label": "Try this question", "kind": "number", "prompt": "A carrier mother (XᴴXʰ) and an unaffected father (XᴴY) have a child. What is the probability that the child is an affected son? Give a decimal.", "answer": 0.25, "why": "1 of the 4 equally likely boxes is XʰY: 0.25.", "hints": ["Draw the Punnett square and count XʰY."], "numberFeedback": {"0.5": "0.5 is the chance for a son we already know is a son. Of all children, it is 1 in 4."}, "worked": ["Mother's gametes: Xᴴ and Xʰ. Father's gametes: Xᴴ and Y.", "The four equally likely children: XᴴXᴴ, XᴴXʰ, XᴴY and XʰY.", "Only XʰY is an affected son: 1 out of 4.", "Probability = ¼ = 0.25."]},
      {"label": "Try another", "kind": "number", "prompt": "The same parents have a son. What is the probability that he is affected? Give a decimal.", "answer": 0.5, "why": "Sons are XᴴY or XʰY: 1 of 2 is affected, 0.5.", "hints": ["Only count the two boxes that are sons."], "numberFeedback": {"0.25": "We already know it is a son, so only count the two son boxes."}},
    ],
    tasks: [
      {kind:"number", guided:true, prompt:"A carrier mother XᴴXʰ and unaffected father XᴴY have a daughter. What is the probability that this daughter is a carrier? Give a decimal.", answer:0.5, unit:"probability", hints:["A daughter receives her father's Xᴴ. Which X can she receive from her mother?"], why:"Among daughters, half receive Xʰ from the mother and are XᴴXʰ."},
      {kind:"number", prompt:"The same parents have another child, whose sex is not yet known. What is the probability that this child is a carrier daughter? Give a decimal.", answer:0.25, unit:"probability", hints:["A carrier daughter must receive both Xᴴ from her father and Xʰ from her mother."], why:"P(daughter) × P(Xʰ from mother) = ½ × ½ = ¼."},
      {kind:"number", prompt:"Two heterozygous parents (Aa × Aa) have a child with an autosomal recessive condition. Assuming independent births, what is the probability their next two children both have the condition? Give a decimal.", answer:0.0625, unit:"probability", hints:["Find the probability of aa for one child, then consider both births."], why:"Each child has probability ¼ of aa, so the probability for both is ¼ × ¼ = 1/16 = 0.0625. The earlier child's outcome does not alter this."}
    ], catchup:"a7-pedigree", specification:"3.7.1", schemaVersion:1
  },
  a7selection: {
    id:"a7selection", title:"Selection and allele frequencies", topics:["a7"], papers:["p2", "p3"],
    principle:"Selection acts on heritable differences in reproductive success; allele frequencies can change across generations.",
    model:[
      "Before an antibiotic is used, a bacterial population contains a resistant variant as well as susceptible bacteria. A mutation can have produced the resistance allele before exposure.",
      "The antibiotic is a selection pressure. Resistant bacteria are more likely to survive and reproduce in its presence, passing the resistance allele to their offspring.",
      "Over generations the resistance allele may form a larger proportion of the population's alleles. The antibiotic does not cause a directed mutation because the bacteria need resistance.",
      "This is a prediction about populations, not a guarantee for every individual: survival and reproduction also depend on conditions and chance."
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"After an insecticide is used, resistant insects leave more offspring than susceptible insects. What is the most direct prediction over generations?", options:["The resistance allele may increase in frequency", "Each susceptible insect acquires the resistance allele", "All mutations cease in the population"], answer:0, hints:["Which insects contribute more alleles to the next generation?"], why:"Resistant insects pass the allele to more offspring, so its frequency may increase."},
      {kind:"writing", hints:["Connect heritable beak differences to feeding and reproductive success."], prompt:"A drought makes hard seeds more common. Birds with deeper beaks leave more offspring, and beak depth is heritable. Explain how the distribution of beak depth could change over generations.", points:["There is heritable variation in beak depth before selection.","Deeper-beaked birds can use the available hard seeds and leave more offspring.","They pass on alleles associated with deeper beaks; these alleles can increase in frequency.","The population distribution may shift towards deeper beaks: directional selection."]},
      {kind:"choice", prompt:"A population's mean beak depth increases after a drought. Which additional evidence most helps establish that natural selection contributed?", options:["Before the drought, beak depth was heritable and deeper-beaked birds subsequently left more offspring", "Every bird increased its beak depth during the drought", "The drought occurred before the population was measured"], answer:0, hints:["What two ingredients link a phenotype to an evolutionary change?"], why:"Heritable variation and differences in reproductive success provide evidence for selection; a change in the mean alone does not establish its cause."}
    ], catchup:"a7-varsel", specification:"3.7.3", schemaVersion:1
  },
  a7fieldwork: {
    id:"a7fieldwork", title:"Estimate from quadrat samples", topics:["a7"], papers:["p2", "p3"],
    principle:"Use a representative sample to estimate density, then scale to the habitat area; explain the uncertainty.",
    model:[
      "A field has an area of 100 m². In randomly located 0.25 m² quadrats, the mean count is 5 plants per quadrat.",
      "First convert to density: 5 ÷ 0.25 = 20 plants per m². The quadrat area matters; five per quadrat is not five per m².",
      "Scale to the field: 20 × 100 = 2000 plants. Equivalently, multiply the mean by 100 ÷ 0.25 quadrat areas.",
      "The result is an estimate. Random coordinates reduce selection bias, but a small or unrepresentative sample can still miss clustered plants. More independent samples can improve precision."
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A 0.5 m² quadrat contains a mean of 3 plants. Calculate the estimated density in plants per m².", answer:6, unit:"plants per m²", hints:["Divide the mean count by the area of one quadrat."], why:"3 ÷ 0.5 = 6 plants per m²."},
      {kind:"number", prompt:"In a 400 m² field, randomly placed 0.5 m² quadrats contain a mean of 3 plants. Estimate the population size.", answer:2400, unit:"plants", hints:["Calculate plants per m², then scale to 400 m²."], why:"3 ÷ 0.5 = 6 plants per m²; 6 × 400 = 2400 plants."},
      {kind:"writing", hints:["Consider how coordinates are chosen and how patches affect a finite sample."], prompt:"The plants occur in patches. Suggest how to select quadrat positions and explain one limitation of the population estimate.", points:["Use random coordinates generated along two axes covering the whole field and place a quadrat at each position.","Random selection reduces the investigator's selection bias.","A finite sample can contain too many or too few patches by chance, so the estimate is uncertain; more independent quadrats can reduce sampling error."]}
    ], catchup:"a7-fieldwork", specification:"3.7.4", schemaVersion:1
  },
  a7recapture: {
    id:"a7recapture", title:"Mark–release–recapture", topics:["a7"], papers:["p2", "p3"],
    principle:"Use the marked fraction in the second sample to estimate the marked fraction in the whole population.",
    model:[
      "Suppose 40 animals are marked and released. After mixing, 50 are caught, including 10 marked animals.",
      "The marked fraction in the second sample is 10/50 = 0.2. If it represents the population, 40/N ≈ 0.2, where N is the population size.",
      "Rearrange: N ≈ 40 ÷ 0.2 = 200, or (40 × 50) ÷ 10 = 200 animals.",
      "This estimate needs mixing and equal catchability, retained marks, and little population change between samples. If marks are lost, fewer animals are recorded as marked and the estimate is inflated."
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A second sample contains 12 marked animals among 60 caught. What fraction of the sample is marked? Give a decimal.", answer:0.2, unit:"fraction", hints:["Divide the number marked by the total caught in the second sample."], why:"12 ÷ 60 = 0.2."},
      {kind:"number", prompt:"Researchers mark and release 80 animals. Later they catch 60, of which 12 are marked. Estimate the population size.", answer:400, unit:"animals", hints:["Use the marked fraction in the second sample to estimate the population fraction."], why:"N ≈ 80 × 60 ÷ 12 = 400 animals, assuming the sample's marked fraction represents the population."},
      {kind:"choice", prompt:"Some marks fall off before the second sample, but the animals are otherwise equally likely to be caught. What effect does this have on the estimate?", options:["It tends to be too high because fewer recaptured animals are recognised as marked", "It tends to be too low because the first sample becomes smaller", "It is unchanged because the second sample size is unchanged"], answer:0, hints:["What happens to the divisor when some marked animals are recorded as unmarked?"], why:"The number recognised as marked is too low, so dividing by it inflates the estimated population."}
    ], catchup:"a7-mrrc", specification:"3.7.4", schemaVersion:1
  }
});

Object.assign(window.ALevelTeachingFamilies, {
  a7codom: {
    id:"a7codom", title:"Codominance and multiple alleles", topics:["a7"], papers:["p2","p3"],
    principle:"Use the given genotype-to-phenotype relationship before combining gametes; codominance and multiple alleles describe different features.",
    model:[
      "For ABO blood groups, Iᴬ and Iᴮ are codominant, while Iᴼ is recessive to each. A diploid person has two alleles even though three exist in the population.",
      "Cross IᴬIᴼ with IᴮIᴼ. The first parent produces Iᴬ or Iᴼ gametes; the second produces Iᴮ or Iᴼ.",
      "Combine one gamete from each: IᴬIᴮ is AB, IᴬIᴼ is A, IᴮIᴼ is B and IᴼIᴼ is O. Assuming equally likely gametes, each is expected with probability ¼."
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"A parent is IᴬIᴼ. Which gametes can this parent produce?", options:["Iᴬ or Iᴼ", "IᴬIᴼ only", "Iᴬ or Iᴮ"], answer:0, hints:["Each gamete receives one allele at this locus."], why:"Each gamete receives either Iᴬ or Iᴼ."},
      {kind:"number", prompt:"A parent with blood group AB (IᴬIᴮ) has a child with a parent of group O (IᴼIᴼ). What is the probability of a group B child? Give a decimal.", answer:0.5, unit:"probability", hints:["The group O parent always supplies Iᴼ. What can the AB parent supply?"], why:"Half the offspring are IᴮIᴼ (group B) and half are IᴬIᴼ (group A)."},
      {kind:"writing", hints:["Write the parental genotypes and possible gametes first."], prompt:"In cattle, CᴿCᴿ is red, CᵂCᵂ is white and CᴿCᵂ is roan. Explain the expected phenotypes from roan × white cattle.", points:["The parents are CᴿCᵂ and CᵂCᵂ.","The roan parent produces Cᴿ and Cᵂ gametes; the white parent produces Cᵂ gametes.","The expected offspring are half CᴿCᵂ roan and half CᵂCᵂ white."]}
    ], catchup:"a7-codom", specification:"3.7.1", schemaVersion:1
  },
  a7linkage: {
    id:"a7linkage", title:"Linkage and recombination", topics:["a7"], papers:["p2","p3"],
    principle:
      "Linked genes are on the same chromosome, so their alleles are usually inherited together. Crossing over between them makes a few recombinant gametes.",
    figureFamily: "link",
    keyFigure: 0,
    stepFigures: [null, 0, 1, 2, 3, 4, null, null],
    stepHeadings: [
      "",
      "Linked genes",
      "Parental gametes",
      "Crossing over",
      "A test cross",
      "Linked or not?",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Autosomal linkage means two genes are on the same autosome (a chromosome that is not a sex chromosome). Their alleles move together into gametes. One homologue might carry A and B, and the other a and b: written AB/ab.",
      "Without crossing over between the genes, each gamete gets one whole homologue. From AB/ab, the gametes are AB or ab. These are the parental combinations.",
      "In meiosis I, chromatids of a homologous pair can cross over and swap sections. If this happens between the two genes, it makes new combinations: Ab and aB. These recombinant gametes are less common, and rarer the closer together the genes are.",
      "Cross AB/ab with ab/ab. The second parent only gives ab, so each offspring's phenotype shows which gamete came from AB/ab. Here: 42 AB, 40 ab, 9 Ab and 9 aB.",
      "If the genes were on different chromosomes, the test cross would give about 25 of each. Here, the parental types are far more common than the recombinants.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "RrYy × rryy, with the genes on different chromosomes. What phenotype ratio do you expect?", "options": [["1 : 1 : 1 : 1", ""], ["9 : 3 : 3 : 1", "That is for RrYy × RrYy."], ["3 : 1", "That is a monohybrid ratio."]], "answer": 0, "why": "A test cross of a double heterozygote gives 1 : 1 : 1 : 1 when the genes assort independently.", "hints": ["rryy only makes ry gametes."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is autosomal linkage?", "options": [["Two genes on the same autosome", ""], ["A gene on the X chromosome", "That is sex linkage."], ["Two genes on different chromosomes", "Those genes assort independently."], ["Two alleles of one gene", "That describes a heterozygote, not linkage."]], "answer": 0, "why": "Linked genes are on the same autosome, so they are usually inherited together.", "hints": ["Think about where the two genes are."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which gametes are parental for AB/ab?", "options": [["Ab and aB", "Those mix alleles from the two homologues: they are recombinants."], ["AB and ab", ""], ["All four, equally", "That would happen if the genes were on different chromosomes."]], "answer": 1, "why": "AB and ab keep the allele combinations of the parent's two homologues.", "hints": ["Which allele combinations are already on the chromosomes?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which gametes from AB/ab are recombinant?", "options": [["AB and ab", "Those are the parental combinations."], ["Ab and aB", ""], ["Aa and Bb", "A gamete has one allele of each gene, not two of one gene."]], "answer": 1, "why": "Ab and aB need a crossover between the genes, so they are recombinants.", "hints": ["Which gametes mix alleles from both homologues?"]},
      {"label": "Quick check", "kind": "number", "prompt": "How many of the 100 offspring are recombinant?", "answer": 18, "why": "9 Ab + 9 aB = 18 recombinants.", "hints": ["Add the two recombinant classes."], "numberFeedback": {"82": "That is the parental classes (42 + 40). Recombinants are Ab and aB.", "9": "There are two recombinant classes. Add them: 9 + 9."}},
      {"label": "Quick check", "kind": "choice", "prompt": "What do the counts 42 : 40 : 9 : 9 suggest?", "options": [["The genes are linked", ""], ["The genes assort independently", "That would give about 25 of each class."], ["One gene masks the other", "That is epistasis, which changes phenotypes, not the parental/recombinant pattern."]], "answer": 0, "why": "Far more parental than recombinant offspring means the genes are linked, with some crossing over.", "hints": ["Compare the counts with 25 each."]},
      {"label": "Try this question", "kind": "number", "prompt": "AB/ab × ab/ab gives 88 AB, 84 ab, 15 Ab and 13 aB offspring. What percentage of the offspring are recombinants?", "answer": 14, "why": "(15 + 13) ÷ 200 × 100 = 14%.", "hints": ["Recombinants are Ab and aB. Divide by the total and × 100."], "unit": "%", "numberFeedback": {"28": "That is the number of recombinants. Divide by the total (200) and × 100.", "86": "That is the percentage of parental types (AB and ab).", "13": "Add both recombinant classes: 15 + 13."}, "worked": ["Parental classes are the two largest: AB (88) and ab (84).", "Recombinant classes are Ab (15) and aB (13).", "Recombinants: 15 + 13 = 28.", "Total: 88 + 84 + 15 + 13 = 200.", "Percentage = 28 ÷ 200 × 100 = 14%."]},
      {"label": "Try another", "kind": "number", "prompt": "AB/ab × ab/ab gives 41 AB, 43 ab, 9 Ab and 7 aB offspring. What percentage are recombinants?", "answer": 16, "why": "(9 + 7) ÷ 100 × 100 = 16%.", "hints": ["Add Ab and aB, then divide by the total."], "unit": "%", "numberFeedback": {"84": "That is the parental percentage."}},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"For a parent AB/ab, which gametes have recombinant allele combinations?", options:["Ab and aB", "AB and ab", "AB and Ab"], answer:0, hints:["Compare each pair of alleles with the two original homologues."], why:"Ab and aB combine alleles that were on different homologues in this parent."},
      {kind:"number", prompt:"An AB/ab × ab/ab test cross gives 45 AB/ab, 43 ab/ab, 7 Ab/ab and 5 aB/ab offspring. Calculate the percentage of recombinant offspring.", answer:12, unit:"%", hints:["Add the recombinant classes and divide by the total."], why:"There are 7 + 5 = 12 recombinants out of 100 offspring, so 12%."},
      {kind:"writing", hints:["Compare the parental and recombinant classes and consider crossing over."], prompt:"Explain why observing all four offspring classes in that test cross does not rule out linkage.", points:["Crossing over between linked loci can produce recombinant gametes.","The two parental classes are much more frequent than the two recombinant classes, consistent with linkage.","Counts are subject to chance; a statistical comparison can assess evidence against independent assortment."]}
    ], catchup:"a7-linkage", specification:"3.7.1", schemaVersion:1
  },
  a7speciation: {
    id:"a7speciation", title:"Speciation and genetic drift", topics:["a7"], papers:["p2","p3"],
    principle:"Reduced gene flow allows populations to diverge; reproductive isolation may eventually arise, but separation alone does not guarantee speciation.",
    model:[
      "A river divides a population, reducing gene flow between the two sides. This is geographical isolation, an allopatric route.",
      "Mutation, selection under different conditions and genetic drift can change allele frequencies differently in the separated populations. Drift is a chance change and has a larger effect in small populations.",
      "If reproductive isolation evolves, the populations may no longer interbreed to produce fertile offspring even if they meet again. This supports their recognition as separate species under the biological species concept."
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"After a river separates a population, which process is directly reduced?", options:["Gene flow between the two populations", "Mutation within each population", "Reproduction within each population"], answer:0, hints:["Consider movement of alleles between the two sides."], why:"A barrier can prevent interbreeding between sides, reducing gene flow; mutation and reproduction can continue within each side."},
      {kind:"choice", prompt:"A few birds colonise an island. A neutral allele rare on the mainland is common among the founders. Which process best explains this initial difference?", options:["Founder effect: the small sample carried a different allele frequency by chance", "Directional selection must have favoured the allele", "The island caused the birds to mutate because they needed the allele"], answer:0, hints:["The allele is neutral and the founders are a small sample."], why:"By chance, the founders can carry a different allele frequency from the source population; this is a form of genetic drift."},
      {kind:"writing", hints:["Consider gene flow, divergence and the development of reproductive isolation."], prompt:"Two insect populations in the same woodland begin mating on different host plants. Explain how this could eventually lead to speciation.", points:["Mating on different hosts can reduce gene flow despite the shared geographical area.","Mutation, selection and/or drift can cause allele frequencies to diverge.","Reproductive isolation may develop so that they cannot interbreed to produce fertile offspring; this outcome is not inevitable."]}
    ], catchup:"a7-speciation", specification:"3.7.3", schemaVersion:1
  },
  a7succession: {
    id:"a7succession", title:"Succession", topics:["a7"], papers:["p2","p3"],
    principle:"During succession, organisms change conditions, allowing a changing community to establish over time.",
    model:[
      "On newly exposed rock, pioneer species tolerate conditions such as little soil and low water availability.",
      "Weathering and decomposed organic material contribute to soil formation. As soil develops, water and mineral ion availability can increase.",
      "Other species can establish; competition may reduce earlier populations. The community changes over time, and later stages depend on local conditions and disturbance."
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"Which change could allow larger plants to establish on previously bare rock?", options:["Developing soil retains more water and mineral ions", "Pioneers remove all water from the rock", "Every pioneer evolves directly into a larger plant"], answer:0, hints:["What resources do roots need from the substrate?"], why:"Developing soil can retain water and mineral ions, making the habitat suitable for additional species."},
      {kind:"writing", hints:["Consider which resources shrubs and grasses both use."], prompt:"After grazing stops on a grassland, shrubs become more common. Explain how changes in competition could reduce some grass species.", points:["Shrubs grow and can shade grasses.","Less light can reduce photosynthesis and growth in shade-intolerant grasses.","Shrubs and grasses may also compete for water or mineral ions; the community composition changes over time."]},
      {kind:"choice", prompt:"A manager cuts and removes shrubs from a grassland each year. What is the most likely intended effect?", options:["Maintain the open habitat by limiting progression towards scrub", "Prevent all change in every population", "Turn succession into genetic drift"], answer:0, hints:["Consider which conditions the shrub removal maintains."], why:"Removing shrubs can maintain an open habitat and the species that depend on it, though populations still change."}
    ], catchup:"a7-succession", specification:"3.7.4", schemaVersion:1
  }
});

Object.assign(window.ALevelTeachingFamilies, {
  a7mono: {
    id:"a7mono", title:"Monohybrid crosses", topics:["a7"], papers:["p2","p3"],
    principle:"Translate phenotype into possible genotypes, derive gametes and combine them before predicting offspring phenotypes.",
    model:["Let T give tall plants and be completely dominant to t, which gives dwarf plants when homozygous. A tall plant can be TT or Tt; a dwarf plant is tt.","For Tt × Tt, each parent makes T and t gametes. Combining them gives TT, Tt, Tt and tt with equal probabilities.","Three of the four genotypes produce tall plants and one is dwarf: an expected phenotype ratio of 3:1. A small observed sample can differ by chance."],
    tasks:[
      {kind:"choice", guided:true, prompt:"A dwarf plant (tt) is crossed with a tall plant. Some offspring are dwarf. What is the tall parent's genotype?", options:["Tt", "TT", "tt"], answer:0, hints:["A dwarf offspring needs t from each parent."], why:"The tall parent must pass on t, so it is Tt."},
      {kind:"number", prompt:"For Tt × tt, what is the probability that the next offspring is dwarf? Give a decimal.", answer:0.5, unit:"probability", hints:["List the gametes from Tt and from tt."], why:"The offspring are expected to be half Tt and half tt; P(dwarf) = ½."},
      {kind:"writing", hints:["What allele must each parent pass to an affected child?"], prompt:"Two unaffected parents have a child with an autosomal recessive condition. In a fully penetrant single-gene model without new mutations, explain the inheritance.", points:["Both parents are heterozygous carriers.","Each passes the recessive allele to the child.","The child is homozygous recessive and expresses the condition."]}
    ], catchup:"a7-genterms", specification:"3.7.1", schemaVersion:1
  },
  a7epistasis: {
    id:"a7epistasis", title:"Epistasis", topics:["a7"], papers:["p2","p3"],
    principle:
      "Epistasis is when one gene affects the expression of another gene. A masked class joins another, so a 9 : 3 : 3 : 1 ratio becomes, for example, 9 : 3 : 4 or 12 : 3 : 1.",
    figureFamily: "epi",
    keyFigure: 0,
    stepFigures: [null, 0, 0, 1, 2, 3, null, null],
    stepHeadings: [
      "",
      "One gene affects another",
      "A pathway",
      "Four genotype classes",
      "Masking",
      "Dominant epistasis",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Epistasis is when one gene affects, often masks, the expression of a different gene. It often happens when two genes control steps in the same pathway.",
      "In this animal, gene E codes for an enzyme that makes pigment. ee makes no enzyme, so no pigment: the animal is white. Gene B sets the pigment colour: B_ black, bb brown.",
      "EeBb × EeBb gives the usual four classes out of 16: 9 E_B_, 3 E_bb, 3 eeB_ and 1 eebb. The _ means either allele.",
      "Both ee classes are white, whatever gene B is, so they join together: 3 + 1 = 4. The ratio becomes 9 black : 3 brown : 4 white.",
      "Sometimes a dominant allele masks the other gene. If any W makes a squash white, W_Y_ and W_yy are both white: 9 + 3 = 12. The ratio becomes 12 white : 3 yellow : 1 green.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "EeBb × EeBb, with unlinked genes and complete dominance. What is the phenotype ratio if the genes act separately?", "options": [["9 : 3 : 3 : 1", ""], ["1 : 1 : 1 : 1", "That is a test-cross ratio."], ["3 : 1", "That is a monohybrid ratio."]], "answer": 0, "why": "Two double heterozygotes give 9 : 3 : 3 : 1.", "hints": ["This is a standard dihybrid cross."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is epistasis?", "options": [["Two alleles both expressed in a heterozygote", "That is codominance."], ["One gene affects the expression of another gene", ""], ["A gene carried on the X chromosome", "That is sex linkage."], ["Two genes on the same chromosome", "That is linkage."]], "answer": 1, "why": "In epistasis, one gene affects whether or how another gene is expressed.", "hints": ["It involves two different genes."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What colour is an eeBB animal?", "options": [["Black", "BB would give black pigment, but ee makes no pigment at all."], ["Brown", "bb gives brown, and this animal is BB. Also, ee makes no pigment."], ["White", ""]], "answer": 2, "why": "ee makes no enzyme and no pigment, so gene B has nothing to colour: white.", "hints": ["Can gene B act if there is no pigment?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which class is black?", "options": [["E_B_", ""], ["E_bb", "bb gives brown pigment."], ["eeB_", "ee makes no pigment."], ["eebb", "ee makes no pigment."]], "answer": 0, "why": "E_ makes pigment and B_ makes it black.", "hints": ["Black needs pigment and a B allele."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why are eeB_ and eebb animals the same colour?", "options": [["ee makes no pigment, so gene B has nothing to colour", ""], ["B is recessive to b", "B is dominant: B_ gives black when pigment is made."], ["They have the same genotype", "They differ at gene B, but it cannot show without pigment."]], "answer": 0, "why": "With no pigment, the B gene cannot change the colour, so both classes are white: 3 + 1 = 4.", "hints": ["What does ee stop?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which ratio comes from dominant epistasis in WwYy × WwYy?", "options": [["9 : 3 : 4", "That comes from recessive epistasis (ee masking)."], ["12 : 3 : 1", ""], ["9 : 3 : 3 : 1", "That is the ratio with no epistasis."]], "answer": 1, "why": "The two W_ classes (9 and 3) are both white, giving 12 : 3 : 1.", "hints": ["Which classes does W_ mask?"]},
      {"label": "Try this question", "kind": "number", "prompt": "In mice, ee mice make no pigment and are white. With pigment, B_ is black and bb is brown. EeBb × EeBb gives 64 offspring. How many are expected to be white?", "answer": 16, "why": "White is eeB_ + eebb = 4/16: 4/16 × 64 = 16.", "hints": ["Which classes out of 16 are white?"], "numberFeedback": {"4": "That is out of 16. Scale up: 4/16 × 64.", "12": "That counts only eeB_ (3/16). eebb is white too.", "36": "That is 9/16, the black class."}, "worked": ["Write the four classes out of 16: 9 E_B_, 3 E_bb, 3 eeB_ and 1 eebb.", "Give each class its phenotype: E_B_ black, E_bb brown, eeB_ white, eebb white.", "ee has no pigment, so both ee classes are white: 3 + 1 = 4 out of 16.", "Expected white = 4/16 × 64 = 16."]},
      {"label": "Try another", "kind": "number", "prompt": "Same mice. EeBb × EeBb gives 48 offspring. How many are expected to be brown?", "answer": 9, "why": "Brown is E_bb, 3/16: 3/16 × 48 = 9.", "hints": ["Brown needs pigment (E_) and bb."], "numberFeedback": {"3": "That is out of 16. Scale up: 3/16 × 48.", "12": "That is 4/16, the white classes."}},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"In this model ee prevents pigment production. What is the phenotype of eeBb?", options:["No pigment", "Black", "Brown"], answer:0, hints:["Does the B locus have an effect if no pigment is made?"], why:"Without enzyme E, no pigment is made, so B does not affect the visible colour."},
      {kind:"number", prompt:"With the same model, unlinked EeBb × EeBb produces 160 offspring. How many are expected to have no pigment?", answer:40, unit:"offspring", hints:["The no-pigment classes together occupy 4/16 of the expected offspring."], why:"4/16 × 160 = 40 expected offspring."},
      {kind:"writing", hints:["Compare the phenotypes of the two ee genotype classes."], prompt:"Explain why the expected ratio is 9:3:4 rather than 9:3:3:1 in this example.", points:["ee prevents pigment production regardless of the genotype at B.","The eeB_ and eebb genotype classes therefore have the same no-pigment phenotype.","Their expected proportions 3/16 and 1/16 combine to 4/16."]}
    ], catchup:"a7-epistasis", specification:"3.7.1", schemaVersion:1
  },
  a7chisq: {
    id:"a7chisq", title:"Chi-squared and expected counts", topics:["a7"], papers:["p2","p3"],
    principle:
      "The chi-squared test tells you whether the difference between observed and expected counts is significant, or small enough to be due to chance.",
    figureFamily: "chi",
    keyFigure: 0,
    stepFigures: [null, 0, 0, 1, 2, 3, 4, null, null, null],
    stepHeadings: [
      "",
      "What the test is for",
      "The null hypothesis",
      "Expected counts",
      "Calculate χ²",
      "Degrees of freedom",
      "The conclusion",
      "Put it together",
      "Decide",
      "Try another",
    ],
    model: [
      "",
      "A cross never gives exactly the expected ratio. Chi-squared (χ²) compares the observed counts with the expected counts, to see if the difference is just chance.",
      "Start with a null hypothesis: there is no significant difference between the observed and expected counts. Any difference is due to chance.",
      "Use the predicted ratio and the total. For a 3 : 1 ratio in 40 offspring: 40 × ¾ = 30 and 40 × ¼ = 10.",
      "For each class, work out (O − E)² ÷ E, where O is observed and E is expected. Then add the values for all the classes.",
      "Degrees of freedom = the number of classes − 1. You need it to find the critical value in a table.",
      "Look up the critical value at p = 0.05. If χ² is smaller, the difference is not significant: it is due to chance, so accept the null hypothesis. If χ² is larger, reject it.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show an example.",
      "Now use the critical value to reach a conclusion.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Check of earlier learning", "kind": "choice", "prompt": "Tt × Tt with complete dominance. What phenotype ratio do you expect?", "options": [["1 : 1", "That is a test cross, Tt × tt."], ["3 : 1", ""], ["1 : 2 : 1", "That is the genotype ratio, not the phenotype ratio."]], "answer": 1, "why": "3 dominant : 1 recessive.", "hints": ["How many of the 4 boxes show the dominant phenotype?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does the chi-squared test compare?", "options": [["Two means", "That is a t-test."], ["Observed and expected counts", ""], ["Two variables that may be correlated", "That is a correlation test."]], "answer": 1, "why": "Chi-squared compares observed counts with the counts expected from a ratio.", "hints": ["Look at the two columns in the table."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is a correct null hypothesis for this cross?", "options": [["There is no significant difference between the observed and expected numbers", ""], ["The observed numbers are different from 3 : 1", "A null hypothesis says there is no significant difference."], ["The tall allele is dominant", "That is a fact about the alleles, not a null hypothesis."]], "answer": 0, "why": "The null hypothesis is always ‘no significant difference’.", "hints": ["A null hypothesis says there is ‘no …’."]},
      {"label": "Quick check", "kind": "number", "prompt": "A 1 : 1 ratio is expected in 60 offspring. What is the expected count for each class?", "answer": 30, "why": "60 × ½ = 30 in each class.", "hints": ["Multiply the total by the fraction for each class."], "numberFeedback": {"60": "That is the total. Each class is half of it.", "0.5": "That is the fraction. Multiply it by 60."}},
      {"label": "Quick check", "kind": "number", "prompt": "Second class: O = 12 and E = 10. What is (O − E)² ÷ E?", "answer": 0.4, "why": "(12 − 10)² ÷ 10 = 4 ÷ 10 = 0.4.", "hints": ["Subtract, square, then divide by E."], "numberFeedback": {"0.2": "Square the difference first: (12 − 10)² = 4.", "4": "Now divide by E: 4 ÷ 10.", "0.33": "Divide by E (10), not by O (12)."}},
      {"label": "Quick check", "kind": "number", "prompt": "A 9 : 3 : 3 : 1 cross has 4 classes. How many degrees of freedom?", "answer": 3, "why": "4 − 1 = 3.", "hints": ["Classes − 1."], "numberFeedback": {"4": "Take away 1: 4 − 1.", "16": "Count the classes (4), not the boxes."}},
      {"label": "Quick check", "kind": "choice", "prompt": "χ² = 0.53. The critical value (1 degree of freedom, p = 0.05) is 3.84. What do you conclude?", "options": [["The difference is significant", "0.53 is smaller than 3.84, so the difference is not significant."], ["The difference is not significant and is due to chance", ""], ["The 3 : 1 ratio has been proved", "A statistical test cannot prove a ratio. It only shows the difference is likely due to chance."]], "answer": 1, "why": "0.53 < 3.84, so accept the null hypothesis: the difference is due to chance.", "hints": ["Is 0.53 bigger or smaller than 3.84?"]},
      {"label": "Try this question", "kind": "number", "prompt": "A 3 : 1 ratio is expected. A cross gives 84 tall and 16 dwarf plants. Calculate χ². Give your answer to 2 decimal places.", "answer": 4.32, "why": "Expected 75 and 25. (84 − 75)² ÷ 75 = 1.08 and (16 − 25)² ÷ 25 = 3.24. χ² = 4.32.", "hints": ["First find the expected counts from the 100 plants."], "numberFeedback": {"1.08": "That is only the tall class. Add the dwarf class (3.24).", "3.24": "That is only the dwarf class. Add the tall class (1.08).", "0": "Use the expected counts 75 and 25, not the ratio."}, "worked": ["Total = 84 + 16 = 100.", "Expected: 100 × ¾ = 75 tall and 100 × ¼ = 25 dwarf.", "Tall: (84 − 75)² ÷ 75 = 81 ÷ 75 = 1.08.", "Dwarf: (16 − 25)² ÷ 25 = 81 ÷ 25 = 3.24.", "χ² = 1.08 + 3.24 = 4.32."]},
      {"label": "Try this question", "kind": "choice", "prompt": "χ² = 4.32 with 1 degree of freedom. The critical value at p = 0.05 is 3.84. What do you conclude?", "options": [["The difference is not significant and is due to chance", "4.32 is bigger than 3.84, so the difference is significant."], ["The difference is significant, so reject the null hypothesis", ""], ["The 3 : 1 ratio is proved wrong", "A significant result suggests the ratio does not fit, but statistics never prove it."]], "answer": 1, "why": "4.32 > 3.84, so the difference is significant: it is unlikely to be due to chance.", "hints": ["Is 4.32 bigger or smaller than 3.84?"]},
      {"label": "Try another", "kind": "number", "prompt": "A 1 : 1 ratio is expected in 60 offspring. The counts are 36 and 24. Calculate χ².", "answer": 2.4, "why": "Expected 30 and 30. 36 ÷ 30 + 36 ÷ 30 = 1.2 + 1.2 = 2.4.", "hints": ["Expected counts: 60 × ½."], "numberFeedback": {"1.2": "That is one class. Add the other: 1.2 + 1.2."}},
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A 3:1 model predicts counts in a sample of 120. How many are expected in the smaller class?", answer:30, unit:"offspring", hints:["The smaller class is one quarter of the total."], why:"¼ × 120 = 30."},
      {kind:"choice", prompt:"A test gives χ² = 5.1 with 1 degree of freedom. The 5% critical value is 3.84. What is the appropriate conclusion?", options:["Reject the stated null hypothesis at the 5% level", "Accept the null hypothesis as proved", "Do not reject the null because 5.1 is greater than 3.84"], answer:0, hints:["Compare the statistic with the upper-tail critical value."], why:"5.1 exceeds 3.84, so the result is in the rejection region at the 5% level."},
      {kind:"writing", hints:["Compare the statistic with the critical value, then consider what a non-significant result means."], prompt:"A test gives χ² = 1.2, below the 5% critical value. Explain what can and cannot be concluded about the proposed genetic ratio.", points:["Do not reject the null hypothesis at the 5% level.","The difference between observed and expected counts is not statistically significant at this threshold.","The result does not prove that the proposed ratio is correct."]}
    ], catchup:"a7-chisq", specification:"3.7.1", schemaVersion:1
  },
  a7ecosystem: {
    id:"a7ecosystem", title:"Populations and niches", topics:["a7"], papers:["p2","p3"],
    principle:"A species' population depends on both the physical conditions and interactions that make up its niche.",
    model:["A pond contains populations of several species. Together these populations form a community; the community and its non-living environment form an ecosystem.","A niche includes the resources a species uses, its environmental requirements and interactions. Two species in the pond may eat different prey or feed at different depths.","If a shared resource becomes scarce, competition can limit survival or reproduction. The population size the environment can sustain can change with resource availability."],
    tasks:[
      {kind:"choice", guided:true, prompt:"Which describes the community in a pond?", options:["All populations of different species in the pond", "Only the water, light and temperature", "All individuals of one fish species"], answer:0, hints:["A community includes living populations of more than one species."], why:"The community comprises the populations of different species; adding the non-living environment describes the ecosystem."},
      {kind:"writing", hints:["Compare where the species feed and the resources they use."], prompt:"Two bird species use the same woodland. One feeds on insects high in the canopy and the other feeds mostly on seeds on the ground. Explain how they may coexist.", points:["The species use different food and feeding locations, so their niches differ.","Reduced overlap can reduce interspecific competition for limiting resources.","Coexistence also depends on other conditions and interactions."]},
      {kind:"choice", prompt:"A prolonged drought reduces the food available to a herbivore population. Which prediction is best supported?", options:["The carrying capacity may fall as resources become limiting", "The carrying capacity must remain constant", "Every individual immediately changes its genotype"], answer:0, hints:["Can the environment sustain as many herbivores with less food?"], why:"Reduced food can lower the population size that can be sustained; the outcome depends on the wider environment."}
    ], catchup:"a7-ecosys", specification:"3.7.4", schemaVersion:1
  },
  a7interact: {
    id:"a7interact", title:"Competition and predation", topics:["a7"], papers:["p2","p3"],
    principle:"Link an interaction to resource availability, survival or reproduction, and then to population change.",
    model:["In a simplified predator–prey system, an increase in prey provides more food for predators. Predator survival and reproduction may increase after a delay.","A larger predator population can increase predation, reducing prey numbers. With less food, predator numbers may then fall; prey may subsequently recover.","Real populations need not show regular cycles. Other food sources, disease, migration and changing abiotic conditions can also affect the patterns."],
    tasks:[
      {kind:"choice", guided:true, prompt:"In this simplified model, why can predator numbers peak after prey numbers?", options:["Predator survival and reproduction respond to increased food with a delay", "The prey population cannot reproduce until predators arrive", "The two populations must have the same size"], answer:0, hints:["Consider the time needed for predators to survive and reproduce."], why:"Predators respond to increased food availability over time, so their peak can lag behind the prey peak."},
      {kind:"writing", hints:["Consider the interaction suggested by the removal and what the experiment does not identify."], prompt:"In an experiment, removing plant species A allows plant species B to spread into the vacated area. Explain what the result suggests and give one limitation.", points:["Species A may have restricted B through interspecific competition for a limiting resource such as light or water.","The removal is consistent with competition but does not identify the limiting resource on its own.","Replicates and controls would help distinguish the effect of removal from other changes."]},
      {kind:"choice", prompt:"A crop and weeds both absorb nitrate ions from the same soil. Why can the weeds reduce crop growth?", options:["Less nitrate is available for amino acid and protein synthesis", "Nitrate is a source of light for photosynthesis", "Weeds necessarily stop all respiration in crop cells"], answer:0, hints:["Which biological molecules require nitrogen?"], why:"Less nitrate can restrict amino acid and protein synthesis, limiting growth."}
    ], catchup:"a7-interact", specification:"3.7.4", schemaVersion:1
  },
  a7conserve: {
    id:"a7conserve", title:"Conservation and management", topics:["a7"], papers:["p2","p3"],
    principle:"Evaluate a management action against its ecological effects, human costs and the quality of the evidence.",
    model:["Some grassland species need short, open vegetation. Without grazing or cutting, shrubs may establish and increase shade.","Grazing or cutting can limit shrub growth and maintain habitat for these species. The timing and intensity matter: too much grazing may damage plants or soil.","A management decision should weigh measured effects on target species and other biodiversity against costs and land use, and monitor outcomes over time."],
    tasks:[
      {kind:"choice", guided:true, prompt:"Why might a reserve manager remove young shrubs from species-rich grassland?", options:["To maintain open conditions for grassland species", "To stop all ecological change", "To make every species use the same niche"], answer:0, hints:["Consider how shrubs affect light at ground level."], why:"Removing shrubs can maintain open, well-lit conditions required by some grassland species."},
      {kind:"writing", hints:["Consider both effects on habitat and how a comparison could test them."], prompt:"A reserve can graze a meadow or leave it unmanaged. Suggest one benefit and one possible cost of grazing, and explain what evidence would improve the decision.", points:["Grazing can limit shrubs and maintain open habitat for target species.","Excessive grazing can reduce plant cover, damage soil or disadvantage other species; grazing also has management costs.","Compare replicated monitored areas and record target species and other biodiversity over time, alongside costs."]},
      {kind:"choice", prompt:"After grazing begins, a rare plant increases at one site. Which conclusion is justified?", options:["The increase is consistent with a benefit, but comparison sites are needed to assess causation", "Grazing has been proved beneficial to all species", "The plant increased because its alleles necessarily changed"], answer:0, hints:["What other changes might have happened at the site?"], why:"A before-and-after observation at one site does not isolate grazing from other changes."}
    ], catchup:"a7-conserve", specification:"3.7.4", schemaVersion:1
  }
});

})();
