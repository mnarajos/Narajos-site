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
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "Use the same idea without the graph.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "In diffusion, which way is the net movement of particles?", "options": [["From high to low concentration", ""], ["From low to high concentration", "That needs energy: active transport."], ["There is no net movement", "There is net movement while a concentration gradient exists."]], "answer": 0, "why": "Net movement is down the concentration gradient, from high to low.", "hints": ["Think of a drop of ink spreading."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which has the highest water potential?", "options": [["A strong sugar solution", "More solute means a lower (more negative) water potential."], ["Pure water", ""], ["A weak sugar solution", "Any solute makes the water potential lower than pure water."]], "answer": 1, "why": "Pure water is 0 kPa, the highest possible.", "hints": ["Which has no solute?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which water potential is higher?", "options": [["−900 kPa", "−900 is further from zero, so it is lower."], ["−350 kPa", ""], ["They are equal", "They are different values."]], "answer": 1, "why": "−350 kPa is closer to zero, so it is higher.", "hints": ["Which is closer to zero?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A cell is at −700 kPa. The solution around it is at −300 kPa. Which way is the net movement of water?", "options": [["Into the cell", ""], ["Out of the cell", "Water moves to the lower (more negative) water potential: the cell, at −700 kPa."], ["No net movement", "The two water potentials are different, so there is net movement."]], "answer": 0, "why": "−300 is higher than −700, so water moves from the solution into the cell.", "hints": ["Which is closer to zero?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Red blood cells are put in pure water. What happens?", "options": [["They burst", ""], ["They shrink", "Pure water has a higher water potential than the cytoplasm, so water moves in."], ["Nothing changes", "There is a water-potential gradient, so water moves."]], "answer": 0, "why": "Water enters by osmosis. With no cell wall, the cells swell and burst.", "hints": ["Pure water is 0 kPa. What is the cytoplasm?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why record the percentage change in mass, not the change in grams?", "options": [["The pieces may start with different masses", ""], ["Percentages are more accurate than grams", "The reason is fair comparison between pieces with different starting masses."], ["The balance only reads percentages", "A balance reads mass; you calculate the percentage."], ["Percentages cancel out any errors in weighing", "Percentages do not remove weighing errors. They let you compare pieces with different starting masses."]], "answer": 0, "why": "Percentage change lets you compare pieces that started with different masses.", "hints": ["Do all pieces start at exactly the same mass?"]},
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
        hints: ["What does zero change in mass suggest about net water movement?", "How does the solution’s water potential at that point relate to the tissue’s?"],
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
        hints: ["Compare the two water potentials before predicting net movement.", "Do individual water molecules stop crossing, or can they move both ways? How does that relate to net movement?"],
      },
      {
        kind: "writing",
        prompt:
          "Explain why a tissue gains mass at −200 kPa if its initial water potential is −600 kPa.",
        hints: ["Compare the two water potentials, including their signs. What does the difference suggest about net water movement?"],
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
        hints: ["Can you find any point along the membrane where the two concentrations are equal?", "What does the concentration difference at each position suggest about net diffusion there?"],
      },
      {
        kind: "writing",
        prompt: "Use the model to explain why changing from parallel to countercurrent blood flow can improve oxygen uptake.",
        hints: ["In the worked example, compare water and blood at matching positions. How does the gradient change along each surface?"],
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
        hints: ["What does reduced NADP supply when carbon compounds are converted?", "After carbon fixation, which reaction needs that input?"],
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
        hints: ["Which stages use ATP after carbon dioxide is fixed?", "Consider both the formation of TP and the recycling of the CO₂ acceptor. How could each be affected?"],
      },
      {
        kind: "writing",
        prompt:
          "Explain why GP may initially accumulate after transfer to darkness.",
        hints: ["What happens to the supply of ATP and reduced NADP in darkness, and how could this affect GP?"],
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
    stepFigures: [null, 0, 1, 2, null, null, 4, null, 5],
    stepHeadings: [
      "",
      "Two genes at once",
      "Gametes",
      "How likely each gamete is",
      "The Punnett square",
      "Reading one box",
      "Reading a group of boxes",
      "Put it together",
      "One more cross",
    ],
    // One long page: every section is visible, with its question directly underneath.
    scroll: true,
    scrollLayout: 2,
    scrollHeading: "Learn it step by step",
    scrollFinish: "Go to the practice questions",
    model: [
      "",
      "A dihybrid cross follows two genes at the same time. In pea seeds, R (round) is dominant to r (wrinkled), and Y (yellow) is dominant to y (green). Each plant has two alleles of each gene, so its genotype has four letters, such as RrYy.",
      "Meiosis puts one allele of each gene into every gamete. So a gamete from RrYy carries R or r, and Y or y.",
      "If the two genes are on different chromosome pairs, the pairs line up independently in meiosis. So the four gametes RY, Ry, rY and ry are equally likely.",
      "For RrYy × RrYy, write one parent's four gametes along the top and the other parent's four down the side: 4 × 4 = 16 boxes. Each box joins the row gamete with the column gamete, so it holds two alleles of each gene. Write each pair with the capital letter first. Gene 1 (R, r) is teal and orange. Gene 2 (Y, y) is blue and raspberry.",
      "The 16 boxes are equally likely, so each box is 1/16 of the offspring. A genotype that fills only one box, such as rryy, has a chance of 1/16.",
      "Group the 16 boxes by phenotype. With complete dominance: 9 round yellow, 3 round green, 3 wrinkled yellow and 1 wrinkled green. That is the 9 : 3 : 3 : 1 ratio. A group of 3 boxes is 3/16 of the offspring.",
      "Now put the steps together on an exam-style question. Find the fraction of the boxes, then multiply by the number of offspring. Read the worked example, then try the question. If you get stuck, open Show the working.",
      "Crossing RrYy with rryy is a test cross. rryy makes only ry gametes, so each offspring shows which gamete came from the other parent: 1 : 1 : 1 : 1.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "In a monohybrid cross Tt × Tt, what fraction of the offspring are tt?", "options": [["½", "½ of the gametes from one parent are t. Both gametes must be t: ½ × ½."], ["¼", ""], ["¾", "¾ show the dominant phenotype (TT or Tt)."], ["0", "Both parents carry t, so tt is possible."]], "answer": 1, "why": "½ × ½ = ¼, the 1 in a 3 : 1 ratio.", "hints": ["Draw the 2 × 2 Punnett square."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is a dihybrid genotype?", "options": [["RY", "That is a gamete: one allele of each gene."], ["Rr", "That shows only one gene."], ["RrYy", ""], ["RrY", "Each gene needs two alleles."]], "answer": 2, "why": "RrYy: two alleles of the shape gene and two of the colour gene.", "hints": ["Count the alleles for each gene."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which of these is a possible gamete from RrYy?", "options": [["Rr", "Rr has two alleles of the same gene and none of the colour gene."], ["RrYy", "RrYy is the whole genotype. A gamete has only one allele of each gene."], ["RY", ""], ["YY", "YY has two alleles of the colour gene and none of the shape gene."]], "answer": 2, "why": "RY has one allele of each gene: R for seed shape and Y for seed colour. A gamete has one allele of each gene.", "hints": ["A gamete needs one letter for shape and one for colour."]},
      {"label": "Quick check", "kind": "number", "prompt": "What proportion of the gametes produced by an individual with genotype RrYy will be ry? Give your answer as a decimal.", "answer": 0.25, "why": "Four equally likely gametes, so each is ¼ = 0.25.", "hints": ["There are four gamete types, all equally likely."], "unit": "decimal", "numberFeedback": {"0.5": "There are four gamete types, not two. Each is ¼."}},
      {"label": "Quick check", "kind": "square", "prompt": "Some boxes of the RrYy × RrYy square are filled in. Fill in the four empty boxes. Press each part of a box to choose its genotype.", "genes": ["Rr", "Yy"], "top": ["RY", "Ry", "rY", "ry"], "side": ["RY", "Ry", "rY", "ry"], "given": [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 3], [2, 0], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3]], "why": "Each box takes one allele of each gene from its row and one from its column: RRyy, RrYy, RrYy and rrYY.", "hints": ["Do one gene at a time. Take the R or r from the row and the column for the top part, then the Y or y for the lower part. Capital letter first."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What fraction of the offspring are wrinkled and green (rryy)?", "options": [["1/16", ""], ["1/4", "¼ is the chance of wrinkled alone (rr). It must also be green (yy)."], ["3/16", "3/16 is round green or wrinkled yellow."], ["9/16", "9/16 is round yellow, both dominant phenotypes."]], "answer": 0, "why": "Only 1 of the 16 boxes is rryy: ¼ × ¼ = 1/16.", "hints": ["Find the box that has rr and yy."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What fraction of the offspring are wrinkled and yellow?", "options": [["1/16", "1/16 is one box only: wrinkled green (rryy)."], ["3/16", ""], ["9/16", "9/16 is round yellow, the largest group."], ["1/4", "¼ is 4 boxes of 16. Wrinkled yellow is 3 boxes."]], "answer": 1, "why": "Wrinkled yellow is rrY_: 3 of the 16 boxes, so 3/16.", "hints": ["Use the grouped square above. Count the boxes that are wrinkled and yellow."]},
      {"label": "Try this question", "kind": "number", "prompt": "In pea plants, round seeds (R) are dominant to wrinkled seeds (r), and yellow seeds (Y) are dominant to green seeds (y). Two pea plants, both RrYy, are crossed. They produce 160 offspring. How many are expected to have round, green seeds?", "answer": 30, "why": "R_yy is 3/16 of the offspring: 3/16 × 160 = 30.", "hints": ["Round and green is R_yy. How many of the 16 boxes is that?"], "numberFeedback": {"10": "That is 1/16, the wrinkled green (rryy) class. Round green is R_yy: 3 of 16.", "90": "That is 9/16, the round yellow class.", "40": "That is ¼. Round green is 3 of the 16 boxes."}, "example": {"prompt": "In mice, black fur (B) is dominant to brown fur (b), and short tail (S) is dominant to long tail (s). Two mice, both BbSs, are crossed. They produce 96 offspring. How many are expected to have brown fur and a short tail?", "steps": ["Each BbSs parent makes four equally likely gametes: BS, Bs, bS and bs.", "A 4 × 4 Punnett square gives 16 equally likely boxes.", "Brown and short means two b and at least one S: bbS_.", "3 of the 16 boxes are bbS_ (bbSS, bbSs and bbSs).", "The fraction is 3/16, so the expected number is 3/16 × 96 = 18."]}, "worked": ["Each RrYy parent makes four equally likely gametes: RY, Ry, rY and ry.", "A 4 × 4 Punnett square gives 16 equally likely boxes.", "Round and green means at least one R and two y: R_yy.", "3 of the 16 boxes are R_yy (RRyy, Rryy, Rryy).", "Expected number = 3/16 × 160 = 30."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What phenotype ratio do you expect from RrYy × rryy, if the genes are not linked?", "options": [["9 : 3 : 3 : 1", "That is for RrYy × RrYy."], ["1 : 1 : 1 : 1", ""], ["3 : 1", "That is a monohybrid ratio."], ["1 : 2 : 1", "That is a monohybrid genotype ratio."]], "answer": 1, "why": "Four equally likely gametes, each joined with ry, give four phenotypes in equal numbers.", "hints": ["How many different gametes does rryy make?"]},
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
          "Genes A and B are on different chromosomes. In a test cross AaBb × aabb, what proportion of the offspring is expected to be aabb? Give your answer as a decimal.",
        answer: 0.25,
        why: "ab from AaBb has probability ¼. The other parent always supplies ab.",
        hints: ["Which gamete must each parent contribute for the offspring to be aabb?", "The aabb parent has one possible gamete. Consider the AaBb parent next."],
        unit: "decimal",
      },
      {
        kind: "choice",
        ...withStimulus(
          "A test cross AaBb × aabb produces 82 AaBb, 78 aabb, 21 Aabb and 19 aaBb offspring. The diagram shows the positions of the gene loci on the homologous pair of chromosomes in the AaBb parent.",
          "Which statement best explains these results?",
        ),
        guidedFigure: ["link", 0],
        options: [
          "The two genes are on the same chromosome, so most gametes are AB or ab; crossing over between the genes is less frequent, so there are few Ab and aB gametes",
          "The two genes are on different chromosomes, so the four types of gamete are produced in equal numbers",
          "The two genes are on the same chromosome and no crossing over occurs, so only AB and ab gametes are produced",
        ],
        answer: 0,
        why: "The recessive parent supplies only ab gametes, so the offspring show the gametes made by the AaBb parent. Most offspring are AaBb and aabb, from AB and ab gametes, so the genes are on the same chromosome. The few Aabb and aaBb offspring come from Ab and aB gametes, which are made when crossing over occurs between the genes. Crossing over is less frequent between genes that are close together.",
        hints: ["Which gametes does the AaBb parent make most often? Look at the two largest offspring classes.", "Some Aabb and aaBb offspring are produced. What process between the two loci makes Ab and aB gametes?"],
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
      "Prior learning check",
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
      "An allele frequency is the share of the copies that are that allele: ⟦copies of the allele|all copies of the gene⟧. Write it as a decimal.",
      "Every copy of this gene is either A or a, so the two allele frequencies always add up to 1.",
      "The Hardy–Weinberg principle predicts that allele frequencies stay the same from one generation to the next. This holds only if there is no mutation, no selection and no migration, mating is random and the population is large. Selection means that individuals with some genotypes survive or reproduce less well than others, which changes allele frequencies. The principle models a single gene, so it cannot predict a trait that is controlled by more than one gene or one that is affected by environmental factors. If mates are chosen by phenotype, mating is not random, so observed genotype frequencies can differ from those predicted. In an exam question, give the limits that fit the scenario: do not say the population is small if the question says it is large, and do not write about births and deaths. Do not mix these conditions up with the assumptions of mark–release–recapture, which are about the animals you mark and recapture.",
      "Now count alleles in a real sample. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is an allele?", "options": [["A whole chromosome", "A chromosome carries many genes. An allele is one version of a single gene."], ["A version of a gene", ""], ["A characteristic, such as eye colour", "That is the characteristic. Alleles are versions of the gene that affects it."], ["Two genes that are always inherited together", "That describes linked genes. An allele is one version of a gene."]], "answer": 1, "why": "An allele is a version of a gene. For example, a gene for flower colour can have a purple allele and a white allele.", "hints": ["Think of a gene with a dominant form and a recessive form."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How many alleles of this gene does each person in the diagram carry?", "options": [["One", "Look under one person in the diagram: there are two circles, one from each parent."], ["Two", ""], ["Four", "Four would be two people's alleles. Each person has one from each parent."]], "answer": 1, "why": "Two: one from their mother and one from their father.", "hints": ["Count the circles under one person."]},
      {"label": "Quick check", "kind": "number", "prompt": "Five people each carry two alleles of the gene. How many copies of the gene are in the gene pool?", "answer": 10, "unit": "copies", "why": "5 × 2 = 10 copies. Count alleles, not people.", "hints": ["Each person adds two copies."], "numberFeedback": {"5": "That counts people. Each person carries two copies of the gene."}},
      {"label": "Quick check", "kind": "number", "prompt": "What is the frequency of allele a in this gene pool? Give a decimal.", "answer": 0.3, "unit": "frequency", "why": "⟦3|10⟧ = 0.3.", "hints": ["⟦Copies of a|all 10 copies⟧."], "numberFeedback": {"3": "That is the number of copies. Divide by all 10 copies.", "0.6": "That divides by the 5 people. Divide by the 10 copies instead."}},
      {"label": "Quick check", "kind": "number", "prompt": "The frequency of a is 0.3. What is the frequency of A?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7. Check: 7 of the 10 copies are A.", "hints": ["The two frequencies add up to 1."], "numberFeedback": {"1.3": "The two frequencies add up to 1, so subtract: 1 − 0.3."}},
      {"label": "Quick check", "kind": "choice", "prompt": "What does the Hardy–Weinberg principle predict about allele frequencies from one generation to the next?", "options": [["Dominant alleles become more common", "Being dominant does not make an allele more common. The principle predicts no change."], ["They stay the same", ""], ["Recessive alleles slowly disappear", "Heterozygotes keep recessive alleles in the gene pool. The principle predicts no change."], ["They change at random", "A large population avoids chance changes. The principle predicts no change."]], "answer": 1, "why": "They stay the same, as long as all five conditions hold.", "hints": ["Read the first sentence of the text above."]},
      {"label": "Try this question", "kind": "number", "prompt": "In a sample of 50 people, 18 are AA, 24 are Aa and 8 are aa. What is the frequency of allele a? Give a decimal.", "answer": 0.4, "why": "Copies of a = 24 + 2 × 8 = 40. All copies = 2 × 50 = 100. ⟦40|100⟧ = 0.4.", "hints": ["Each aa person has two copies of a; each Aa person has one."], "numberFeedback": {"0.16": "That is the share of aa people (⟦8|50⟧). Count alleles instead.", "0.32": "Each aa person has two copies of a: 24 + 2 × 8.", "0.8": "Divide by all copies (100), not by people (50)."}, "worked": ["Each person has two copies, so 50 people have 100 copies.", "Each Aa person has one a: 24 copies.", "Each aa person has two a: 2 × 8 = 16 copies.", "Copies of a = 24 + 16 = 40.", "Frequency of a = ⟦40|100⟧ = 0.4."]},
      {"label": "Try another", "kind": "number", "prompt": "In 40 people, 25 are AA, 10 are Aa and 5 are aa. What is the frequency of allele A?", "answer": 0.75, "why": "Copies of A = 2 × 25 + 10 = 60. All copies = 80. ⟦60|80⟧ = 0.75.", "hints": ["Each AA person has two copies of A."], "numberFeedback": {"0.625": "That is the share of AA people. Count alleles.", "1.5": "Divide by all copies (80), not people (40)."}},
    ],
    tasks: [
      {
        kind: "number",
        guided: true,
        prompt: "Four people carry 8 copies of a gene. Two copies are allele B. What is the frequency of B? Give a decimal.",
        answer: 0.25,
        unit: "frequency",
        hints: ["Four people with two alleles each carry 8 copies. Divide the copies of B by all 8 copies."],
        why: "⟦2|8⟧ = 0.25.",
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
        why: "20 individuals carry 40 copies. The aa individuals carry 12 copies of a and the Aa individuals carry 10, so ⟦22|40⟧ = 0.55.",
        numberFeedback: {
          0.3: "0.3 is the proportion of individuals that are aa (⟦6|20⟧). Count copies of the allele instead.",
          0.45: "0.45 is the frequency of A. Check which allele the question asks for.",
          0.5: "0.5 is the proportion of individuals that are heterozygous (⟦10|20⟧), not an allele frequency.",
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
        kind: "choice",
        prompt: "In a large population of beetles, the observed genotype frequencies for a colour gene differ significantly from those predicted by the Hardy–Weinberg equation. Which is the best reason?",
        options: [
          "The population is too small for the principle to apply",
          "More beetles are born than die each year",
          "Beetles tend to mate with beetles of the same colour, so mating is not random",
          "Crossing over during meiosis shuffles the alleles",
        ],
        answer: 2,
        hints: ["Which answer breaks a condition of the principle and fits what the question tells you?"],
        why: "Choosing mates by colour means mating is not random, which can make observed genotype frequencies differ from those predicted. The question says the population is large, so a small population does not fit. Births and deaths are not conditions of the principle, and crossing over does not change allele frequencies.",
      },
      {
        kind: "choice",
        photo: {src: "/assets/catchup-photos/peppered-moth-morphs.webp", width: 500, height: 309, label: "Photograph", alt: "Two peppered moths on a pale, lichen-covered birch trunk: a dark moth above and a pale, speckled moth below. The dark moth contrasts strongly with the pale bark. The speckled pattern of the pale moth is close in colour to the bark.", credit: "Light and dark peppered moths. Martinowsky; Chiswick Chap", creditLinks: [["Source", "https://commons.wikimedia.org/wiki/File:Lichte_en_zwarte_versie_berkenspanner_crop.jpg"], ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"]]},
        prompt: "The photograph shows a dark and a pale form of the same moth species on pale birch bark. A bird that hunts by sight searches this trunk. Which moth is it more likely to eat, and which condition of the Hardy–Weinberg principle does this break?",
        instruction: ["The photograph shows a dark and a pale form of the same moth species on pale birch bark. A bird that hunts by sight searches this trunk.", "Which moth is it more likely to eat, and which condition of the Hardy–Weinberg principle does this break?"],
        options: [
          "The dark moth, because it stands out on the pale bark. This breaks the condition that there is no selection",
          "The pale moth, because it is lighter in colour. This breaks the condition that there is no selection",
          "The dark moth, because it stands out on the pale bark. This breaks the condition that mating is random",
          "Both equally, because birds do not choose by colour. This breaks none of the conditions"
        ],
        answer: 0,
        hints: ["First compare how well each moth matches the bark. Then ask which condition is about some genotypes surviving or reproducing less well than others."],
        why: "The dark moth contrasts with the pale bark, so a bird hunting by sight finds it more easily. Predation is a selection pressure: moths that are eaten are less likely to survive and reproduce, so their alleles are less likely to be passed on and allele frequencies change. This is selection. Predation does not decide which moths mate with which, so mating can stay random.",
      },
      {
        kind: "choice",
        photo: {src: "/assets/catchup-photos/snow-goose-colour-morphs.webp", width: 960, height: 640, label: "Photograph", alt: "Two snow geese feeding side by side on short grass. The one on the left has a dark grey-brown body and a white head. The one on the right is completely white.", credit: "Blue and white colour forms of the snow goose. Hobbyfotowiki", creditLinks: [["Source", "https://commons.wikimedia.org/wiki/File:Snow_goose_(Anser_caerulescens),_white_and_blue_morph.jpg"], ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"]]},
        prompt: "The photograph shows a blue form and a white form of the snow goose. In the wild, snow geese mostly pair with a goose of the same colour as their parents. Which condition of the Hardy–Weinberg principle does this break?",
        instruction: ["The photograph shows a blue form and a white form of the snow goose. In the wild, snow geese mostly pair with a goose of the same colour as their parents.", "Which condition of the Hardy–Weinberg principle does this break?"],
        options: [
          "There is no mutation",
          "There is no selection",
          "Mating is random",
          "The population is large"
        ],
        answer: 2,
        hints: ["Do geese pair up by chance, or according to their colour?"],
        why: "Pairing by colour means mixed pairs are rarer than chance would predict, so mating is not random. The genotype frequencies in the next generation then differ from those the principle predicts.",
      },
      {
        kind: "choice",
        photo: {src: "/assets/catchup-photos/albino-muskrat.webp", width: 960, height: 640, label: "Photograph", alt: "A completely white muskrat with red eyes stands on ice in the foreground. Behind it a normally coloured, brown muskrat sits with its reflection below it.", credit: "An albino muskrat and a normally coloured muskrat. USFWS Mountain-Prairie (US Fish and Wildlife Service)", creditLinks: [["Source", "https://commons.wikimedia.org/wiki/File:Albino_Muskrat_(14539550159).jpg"], ["Public domain", "https://commons.wikimedia.org/wiki/File:Albino_Muskrat_(14539550159).jpg"]]},
        prompt: "The photograph shows an albino muskrat beside a normally coloured one. An albino has no pigment because of a changed allele. Suppose a new allele like this first appears when a gene changes in one gamete. Which condition of the Hardy–Weinberg principle does this break?",
        instruction: ["The photograph shows an albino muskrat beside a normally coloured one. An albino has no pigment because of a changed allele. Suppose a new allele like this first appears when a gene changes in one gamete.", "Which condition of the Hardy–Weinberg principle does this break?"],
        options: [
          "There is no mutation",
          "Mating is random",
          "There is no migration",
          "There is no selection"
        ],
        answer: 0,
        hints: ["What is the name for a random change in a gene that creates a new allele?"],
        why: "A random change in a gene that makes a new allele is a mutation. Mutation adds a new allele to the gene pool, so allele frequencies are no longer fixed.",
      },
      {
        kind: "choice",
        photo: {src: "/assets/own-photos/hooked-fruits-dog-fur.webp", width: 960, height: 960, label: "Photograph", alt: "Three photographs. A: a wood avens plant with spiky round seed heads. B: two small green hooked fruits on a palm. C: several green fruits caught in a dog's pale fur.", credit: "Hooked fruits of wood avens, caught in a dog's fur (panel C)", creditLinks: [["Author's own photograph", "/terms/"]]},
        prompt: "Panel C shows fruits of wood avens caught in a dog’s fur. Suppose a dog carries fruits from one population of wood avens to another population several kilometres away, and the seeds grow there. Which condition of the Hardy–Weinberg principle does this break?",
        options: [
          "Mating is random",
          "There is no selection",
          "The population is large",
          "There is no migration"
        ],
        answer: 3,
        hints: ["Seeds that move between populations carry alleles with them."],
        why: "Seeds carried between populations move alleles from one gene pool to another. This is migration, also called gene flow, even though the plants themselves do not move.",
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
      {
        kind: "choice",
        prompt: "In a population of mice, an allele causes a disease that stops most affected mice surviving to reproduce. Does the Hardy–Weinberg principle hold for this allele?",
        options: [
          "No, because mice with the disease survive and reproduce less, so the allele frequency changes",
          "Yes, because the principle always holds whenever a population is large enough",
          "Yes, because a disease allele is not passed on, so its frequency stays the same",
          "No, because the disease changes the number of births and deaths in the population",
        ],
        answer: 0,
        hints: ["Think about survival and reproduction of mice with and without the allele."],
        why: "Mice with the disease are less likely to survive or reproduce, so the allele is passed on less often and its frequency changes. This is selection, so a condition of the principle is not met.",
      },
      {
        kind: "writing",
        hints: ["The principle models one gene. Name what else could affect the trait."],
        prompt: "A trait is controlled by several genes and is also affected by diet. Explain why the Hardy–Weinberg equation cannot be used to predict how common the trait will be.",
        points: [
          "The Hardy–Weinberg principle models a single gene, but this trait is controlled by more than one gene.",
          "The equation cannot predict the effect of environmental factors such as diet on the trait.",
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
    stepFigures: [null, 1, 0, 2, 3, 4, 5, 11, 6],
    stepHeadings: [
      "Prior learning check",
      "Two equations",
      "p and q",
      "p + q = 1",
      "The genotype terms",
      "Putting numbers into the terms",
      "The genotypes add up to 1",
      "Move q and watch the genotypes",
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
      "Predict: when q = 0.3, which genotype is the most common: AA, Aa or aa? Move the slider to q = 0.3 to check. Then try smaller values of q and watch how 2pq and q² change.",
      "p and q are allele frequencies. p², 2pq and q² are genotype frequencies: they describe individuals. Mixing them up is the most common mistake.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "number", "prompt": "A gene pool has 20 copies of a gene. 5 of them are allele a. What is the frequency of a? Give a decimal.", "answer": 0.25, "unit": "frequency", "why": "⟦5|20⟧ = 0.25.", "hints": ["⟦Copies of a|all copies⟧."], "numberFeedback": {"5": "That is the number of copies. Divide by all 20 copies.", "4": "That is ⟦20|5⟧. Divide the other way: ⟦copies of a|all copies⟧."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which equation is about genotypes?", "options": [["p + q = 1", "That one is about the alleles in the gene pool."], ["p² + 2pq + q² = 1", ""], ["Both of them", "Only one is about genotypes. p + q = 1 is about alleles."]], "answer": 1, "why": "p² + 2pq + q² = 1 is about genotypes. p + q = 1 is about alleles.", "hints": ["Which equation has a term for each genotype (AA, Aa, aa)?"]},
      {"label": "Quick check", "kind": "number", "prompt": "What is p in this gene pool? Give a decimal.", "answer": 0.7, "unit": "frequency", "why": "⟦7|10⟧ = 0.7, so p = 0.7.", "hints": ["p is the frequency of A: ⟦copies of A|all copies⟧."], "numberFeedback": {"0.3": "That is q, the frequency of the recessive allele a. p is for A.", "7": "That is the number of A copies. Divide by all 10 copies."}},
      {"label": "Quick check", "kind": "number", "prompt": "q = 0.3. What is p?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7.", "hints": ["p + q = 1"], "numberFeedback": {"1.3": "p + q = 1, so take q away from 1: 1 − 0.3."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which term is the frequency of heterozygous individuals (Aa)?", "options": [["p²", "p² is homozygous dominant (AA)."], ["pq", "The term is 2pq. The 2 is part of it."], ["2pq", ""], ["q²", "q² is homozygous recessive (aa)."]], "answer": 2, "why": "2pq is the frequency of heterozygotes (Aa).", "hints": ["Look at the middle box in the diagram."]},
      {"label": "Quick check", "kind": "number", "prompt": "p = 0.7 and q = 0.3. What is the frequency of heterozygotes (2pq)? Give a decimal.", "answer": 0.42, "unit": "frequency", "why": "2 × 0.7 × 0.3 = 0.42.", "hints": ["2pq means 2 × p × q."], "numberFeedback": {"0.21": "That is pq. Multiply by 2 as well: 2 × 0.7 × 0.3.", "1": "That adds p and q. 2pq means multiply: 2 × 0.7 × 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "p² = 0.49 and q² = 0.09. What is 2pq?", "answer": 0.42, "unit": "frequency", "why": "1 − 0.49 − 0.09 = 0.42.", "hints": ["Take both known terms away from 1."], "numberFeedback": {"0.51": "That only takes away p². Take q² away too: 1 − 0.49 − 0.09.", "0.91": "That only takes away q². Take p² away too: 1 − 0.49 − 0.09.", "0.58": "That adds p² and q². Take them away from 1 instead."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Set the slider to q = 0.10. Which group is larger?", "options": [["Carriers (Aa), frequency 2pq", ""], ["aa individuals, frequency q²", "At q = 0.10, q² = 0.01 but 2pq = 0.18. Read the table under the slider."], ["They are the same size", "Read the table: 2pq = 0.18 and q² = 0.01."]], "answer": 0, "why": "2pq = 2 × 0.9 × 0.1 = 0.18 and q² = 0.01, so there are 18 carriers for every aa individual. A rare recessive allele is mostly hidden in carriers.", "hints": ["Move the slider to 0.10 and read the 2pq and q² rows."]},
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
      "Magnification = ⟦image size|actual size⟧, with both in the same unit. Resolution is how close two objects can be and still be seen as separate.",
    figureFamily: "micro",
    keyFigure: 0,
    stepFigures: [null, 0, 1, 2, 3, 0, null],
    stepPhotos: {4: ["tem-mitochondrion", "sem-blood-cells"]},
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
      "Magnification is how many times bigger the image is than the real object: magnification = ⟦image size|actual size⟧.",
      "Both sizes must be in the same unit. To change to a smaller unit, multiply by 1000: mm to µm, or µm to nm.",
      "Resolution is the smallest distance apart two objects can be and still be seen as separate. Electron microscopes have a much higher resolution than light microscopes, because electrons have a shorter wavelength than light.",
      "A transmission electron microscope (TEM) gives 2D images of thin sections with the highest resolution. A scanning electron microscope (SEM) gives 3D images of surfaces. Both need a vacuum, so the specimens are dead.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "number", "prompt": "How many micrometres (µm) are in 1 millimetre (mm)?", "answer": 1000, "why": "1 mm = 1000 µm.", "hints": ["Micro- means one millionth of a metre; milli- means one thousandth."], "numberFeedback": {"100": "1 mm = 1000 µm.", "10": "1 mm = 1000 µm."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Which equation gives the actual size?", "options": [["image size × magnification", "That gives a size bigger than the image."], ["image size ÷ magnification", ""], ["magnification ÷ image size", "Cover A in the triangle: I over M."]], "answer": 1, "why": "Actual size = ⟦image size|magnification⟧.", "hints": ["Start with magnification = ⟦image size|actual size⟧. How can you rearrange it?"]},
      {"label": "Quick check", "kind": "number", "prompt": "Convert 2.5 mm into µm.", "answer": 2500, "why": "2.5 × 1000 = 2500 µm.", "hints": ["µm is the smaller unit, so multiply by 1000."], "unit": "µm", "numberFeedback": {"0.0025": "Going to a smaller unit, multiply by 1000.", "250": "Multiply by 1000, not 100."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do electron microscopes have a higher resolution?", "options": [["Electrons have a shorter wavelength than light", ""], ["They magnify more", "Magnification alone does not separate objects; resolution does."], ["They use coloured stains", "Stains add contrast, not resolution."], ["Their lenses are made of better glass", "Electron microscopes use electromagnets, not glass lenses. Resolution depends on wavelength."]], "answer": 0, "why": "A shorter wavelength lets objects closer together be seen as separate.", "hints": ["Think about wavelength."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which microscope gives a 3D image of a cell's surface?", "options": [["TEM", "TEM gives 2D images of thin sections."], ["SEM", ""], ["Light microscope", "Light microscopes do not give 3D surface images at this detail."]], "answer": 1, "why": "SEM scans the surface to give a 3D image.", "hints": ["Compare how the electron microscopes examine a specimen."]},
      {"label": "Try this question", "kind": "number", "prompt": "An image of a mitochondrion is 30 mm long. The magnification is × 15 000. What is its actual length in µm?", "answer": 2, "why": "30 mm = 30 000 µm. ⟦30 000|15 000⟧ = 2 µm.", "hints": ["Which relationship links image size, actual size and magnification? Make the size units match."], "unit": "µm", "numberFeedback": {"0.002": "That is in mm. Convert to µm: × 1000.", "450000": "Divide by the magnification; do not multiply.", "2000": "Convert the image size to µm first, then divide."}, "worked": ["Write the equation: actual size = ⟦image size|magnification⟧.", "Put the image size in µm: 30 mm × 1000 = 30 000 µm.", "Divide: ⟦30 000|15 000⟧ = 2.", "The mitochondrion is 2 µm long."]},
      {"label": "Try another", "kind": "number", "prompt": "A cell is 50 µm wide. In a drawing it is 25 mm wide. What is the magnification?", "answer": 500, "why": "25 mm = 25 000 µm. ⟦25 000|50⟧ = × 500.", "hints": ["Which way round should you use image size and actual size to find magnification? Make their units match."], "numberFeedback": {"0.5": "Convert 25 mm to µm (25 000 µm) before dividing.", "0.002": "Magnification = ⟦image|actual⟧, not actual ÷ image."}},
    ],
    tasks: [
      {"kind": "number", "guided": true, "prompt": "Convert 0.4 µm into nm.", "answer": 400, "unit": "nm", "hints": ["nm is the smaller unit, so multiply by 1000."], "why": "0.4 × 1000 = 400 nm.", "numberFeedback": {"0.0004": "Going to a smaller unit, multiply by 1000."}},
      {"kind": "number", "prompt": "A chloroplast is 5 µm long. It is shown at × 4000. How long is the image in mm?", "answer": 20, "unit": "mm", "hints": ["image size = actual size × magnification. Then convert µm to mm."], "why": "5 × 4000 = 20 000 µm = 20 mm.", "numberFeedback": {"20000": "That is in µm. Divide by 1000 for mm."}},
      {"kind": "choice", "prompt": "Why can a light microscope not show ribosomes?", "options": ["Ribosomes are smaller than the resolution of a light microscope", "Ribosomes are not stained", "Light microscopes cannot magnify above × 10"], "answer": 0, "hints": ["Compare a ribosome’s size with the smallest detail the instrument can resolve."], "why": "Ribosomes are about 20 nm, far below the light microscope's resolution of about 200 nm."},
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
    stepFigures: [null, 0, 1, null, null, null, 2, 2, null],
    stepPhotos: {4: "lateral-flow"},
    stepHeadings: [
      "",
      "The structure of HIV",
      "How HIV replicates",
      "How HIV causes AIDS",
      "Monoclonal antibodies",
      "Ethical issues",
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
      "An ethical issue is about what is right or wrong, so give the reason and then the other view. Mice are often used to make monoclonal antibodies, and they are killed so that their B cells can be collected. Some people object because animals suffer for a human benefit. Others say that the tests and treatments save lives. People who take part in a trial take a risk, so they must be told about it and agree to it (informed consent).",
      "An indirect ELISA tests for an antibody, for example against HIV. HIV antigen is fixed in a well, the patient's serum is added and washed off, then an enzyme-linked second antibody is added and washed off. A substrate is added: a colour change means the patient's antibody is present.",
      "Now use the ELISA steps on a result. Try it first. If you get stuck, open Show the working.",
      "Use the same reasoning on a different result.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What do helper T cells do in the immune response?", "options": [["Stimulate B cells, phagocytes and cytotoxic T cells", ""], ["Secrete antibodies", "Plasma cells secrete antibodies."], ["Kill infected cells with perforin", "That is cytotoxic T cells."], ["Engulf pathogens by phagocytosis", "Phagocytes engulf pathogens. Helper T cells release signals that stimulate other cells."]], "answer": 0, "why": "Helper T cells stimulate other immune cells.", "hints": ["They help other cells."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which enzyme in HIV makes DNA from RNA?", "options": [["DNA polymerase", "DNA polymerase copies DNA. HIV's own enzyme makes DNA from RNA."], ["Reverse transcriptase", ""], ["Lysozyme", "Lysozyme is in phagocytes."], ["Protease", "Protease cuts proteins. The enzyme that makes DNA from RNA is reverse transcriptase."]], "answer": 1, "why": "Reverse transcriptase copies RNA into DNA.", "hints": ["How does the direction of ordinary transcription compare with making DNA from viral RNA?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does HIV infect helper T cells in particular?", "options": [["Its attachment proteins bind CD4 receptors on them", ""], ["Helper T cells have no cell membrane", "All cells have a membrane."], ["It is engulfed by them", "Phagocytes engulf; HIV binds to receptors."], ["They are the most common cells in the blood", "HIV targets helper T cells because they carry CD4 receptors, not because they are the most numerous."]], "answer": 0, "why": "HIV attachment proteins are complementary to CD4 receptors on helper T cells.", "hints": ["What needs to match between a viral attachment protein and a host cell for binding?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do people with AIDS get many infections?", "options": [["Too few helper T cells to stimulate the immune response", ""], ["HIV makes other pathogens stronger", "The pathogens do not change; the immune system is weakened."], ["Antibodies attack the body's own cells", "That is not how HIV causes AIDS."], ["The body makes too many antibodies and uses up its resources", "Too few helper T cells means the immune response is not stimulated. Antibody production does not rise."]], "answer": 0, "why": "Without helper T cells, B cells and cytotoxic T cells are not activated.", "hints": ["Which cells does HIV destroy?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does a monoclonal antibody bind only one antigen?", "options": [["All its binding sites have the same shape, complementary to one antigen", ""], ["It has only one binding site", "Antibodies have two binding sites."], ["It is made by many different B cells", "It is made by one clone, so the antibodies are identical."], ["Its binding sites change shape to fit different antigens", "Binding sites have a fixed shape. Each one is complementary to a single antigen."]], "answer": 0, "why": "Identical variable regions are complementary to one antigen.", "hints": ["How might antibodies from one clone compare in the shapes of their binding sites?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A student writes: “Using monoclonal antibodies is unethical.” Which sentence should the student add?", "options": [["Mice are killed to collect their B cells, so animals suffer for a human benefit.", ""], ["Many people think that this is wrong, so monoclonal antibodies should not be used.", "This repeats the opinion. It does not say why some people think that it is wrong."], ["Each monoclonal antibody binds only to one antigen, so it can target one type of cell.", "This explains how monoclonal antibodies work. It is not an ethical issue."], ["Monoclonal antibodies cost a lot to make, so some patients may not be offered them.", "Cost is a financial issue. The student wrote about an ethical issue, so the reason must fit it."]], "answer": 0, "why": "An ethical point needs its reason: what happens, and why some people think that it is wrong.", "hints": ["Which sentence says why some people think that it is wrong?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the well washed after each step?", "options": [["To remove unbound antibodies, so colour only shows where antibodies have bound", ""], ["To kill any HIV", "Washing removes unbound molecules; it is not for killing virus."], ["To add the substrate", "The substrate is added at the end."], ["To make the antibodies bind more strongly", "Washing removes unbound antibodies. It does not strengthen binding."]], "answer": 0, "why": "Without washing, unbound enzyme-linked antibody would give a false positive.", "hints": ["What could cause colour if it were left in the well?"]},
      {"label": "Try this question", "kind": "choice", "prompt": "A patient's well turns blue. A control well with no patient serum stays colourless. What do you conclude?", "options": [["The patient has antibodies against HIV", ""], ["The patient does not have antibodies against HIV", "Colour only appears if the second antibody, with its enzyme, stayed bound."], ["The test did not work", "The control stayed colourless, so the test worked."]], "answer": 0, "why": "The second antibody only stays if the patient's antibody bound to the antigen, so the patient has HIV antibodies.", "hints": ["What must be bound for the enzyme to stay?"], "worked": ["Colour needs the enzyme, so the enzyme-linked second antibody must still be in the well.", "After washing, the second antibody only stays if it is bound to the patient's antibody.", "The patient's antibody only stays if it bound to the HIV antigen.", "The control shows colour does not appear without patient serum.", "So the patient has antibodies against HIV."]},
      {"label": "Try another", "kind": "choice", "prompt": "In another test, the control well with no patient serum also turns blue. What is the most likely explanation?", "options": [["The wells were not washed well enough, so unbound enzyme-linked antibody remained", ""], ["The patient has a very strong infection", "The control had no patient serum at all."], ["The substrate was missing", "Without substrate there would be no colour."], ["The patient sample contained the substrate", "The control well has no patient serum, so the patient cannot be the source of the colour."]], "answer": 0, "why": "Colour in the control means the second antibody stayed without patient antibody: a washing problem.", "hints": ["What could remain in the well after washing and still produce a colour?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "What is HIV's genetic material?", "options": ["RNA", "DNA", "Protein"], "answer": 0, "hints": ["It needs reverse transcriptase."], "why": "HIV has RNA, which reverse transcriptase copies into DNA."},
      {"kind": "choice", "prompt": "Why can antibiotics not treat HIV?", "options": ["HIV is a virus, and antibiotics work on bacteria", "HIV is too small to see", "HIV lives outside cells"], "answer": 0, "hints": ["What do antibiotics act on?"], "why": "Antibiotics target bacterial structures and processes, which viruses do not have."},
      {"kind": "writing", "prompt": "Explain how an indirect ELISA shows that a person has antibodies against HIV.", "hints": ["What remains bound after each wash, and how could the final colour indicate the patient’s antibodies?"], "points": ["HIV antigen is fixed to the well, and the patient's serum is added.", "If present, the patient's antibodies bind to the antigen; the well is washed to remove unbound antibodies.", "An enzyme-linked second antibody that binds the patient's antibody is added; unbound second antibody is washed away.", "Substrate is added; a colour change shows the enzyme, and so the patient's antibody, is present."]},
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
      {"label": "Prior learning check", "kind": "choice", "prompt": "In facilitated diffusion, which way do molecules move?", "options": [["Down their concentration gradient", ""], ["Against their concentration gradient", "That needs energy: active transport."], ["Only through the phospholipid bilayer", "Facilitated diffusion uses channel or carrier proteins."]], "answer": 0, "why": "From high to low concentration, through channel or carrier proteins, with no ATP.", "hints": ["Is energy from ATP used?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is needed for active transport but not for facilitated diffusion?", "options": [["A carrier protein", "Facilitated diffusion can also use carrier proteins."], ["ATP", ""], ["A concentration gradient", "Facilitated diffusion relies on a concentration gradient too."]], "answer": 1, "why": "Only active transport uses energy from ATP.", "hints": ["Which process needs an energy input to move particles against their gradient?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What makes the carrier protein change shape?", "options": [["Hydrolysis of ATP", ""], ["Water moving by osmosis", "Osmosis is water movement; it does not drive the carrier."], ["The molecule diffusing through", "The molecule moves against its gradient, so it cannot diffuse."], ["A change in the pH of the cytoplasm", "In active transport the carrier protein changes shape when ATP is hydrolysed, not because of pH."]], "answer": 0, "why": "Energy from ATP hydrolysis changes the shape of the carrier.", "hints": ["What reaction transfers energy from the cell’s immediate energy source to the carrier?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "In co-transport, what drives glucose against its concentration gradient?", "options": [["ATP binding to the co-transporter", "The co-transporter does not use ATP directly."], ["Sodium ions moving down their concentration gradient", ""], ["Glucose diffusing into the cell", "Glucose is moving against its gradient, so this is not diffusion."], ["Water moving by osmosis", "Osmosis moves water, not glucose. The sodium ion gradient drives glucose uptake."]], "answer": 1, "why": "Sodium ions moving down their gradient carry glucose with them.", "hints": ["Which substance moves down its gradient?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Where is the Na⁺ concentration lowest?", "options": [["In the lumen of the ileum", "The lumen has a high Na⁺ concentration."], ["Inside the epithelial cell", ""], ["In the blood", "The pump moves Na⁺ into the blood."], ["In the tissue fluid next to the blood", "Tissue fluid has a high Na⁺ concentration. The lowest concentration is inside the epithelial cell."]], "answer": 1, "why": "The pump keeps Na⁺ low inside the epithelial cell.", "hints": ["Which way does the pump move Na⁺?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does Na⁺ move from the lumen into the cell?", "options": [["It is pumped in using ATP", "The pump moves Na⁺ out of the cell, not in."], ["It diffuses down its concentration gradient", ""], ["It moves by osmosis", "Osmosis is the movement of water."], ["It crosses the phospholipid bilayer by simple diffusion", "Na⁺ is an ion and cannot cross the phospholipid bilayer. It enters through the co-transporter protein."]], "answer": 1, "why": "Na⁺ is high in the lumen and low in the cell, so it diffuses in through the co-transporter.", "hints": ["Compare the Na⁺ concentration in the lumen and in the cell."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How does glucose leave the epithelial cell into the blood?", "options": [["Facilitated diffusion", ""], ["Co-transport with Na⁺", "Co-transport happens on the lumen side."], ["Active transport using ATP", "Glucose is moving down its gradient here, so no ATP is needed."]], "answer": 0, "why": "Glucose moves down its gradient into the blood by facilitated diffusion.", "hints": ["Is glucose moving up or down its gradient here?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A poison stops the sodium–potassium pump. What happens to glucose absorption?", "options": [["It falls", ""], ["It rises", "Without the pump, Na⁺ builds up in the cell and the gradient is lost."], ["It stays the same", "Co-transport needs the Na⁺ gradient that the pump makes."]], "answer": 0, "why": "No pump, no Na⁺ gradient, so the co-transporter stops bringing glucose in.", "hints": ["What happens to the Na⁺ gradient if Na⁺ is no longer moved out of the cell?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which process moves an ion from a low to a high concentration?", "options": ["Active transport", "Facilitated diffusion", "Osmosis"], "answer": 0, "hints": ["Is movement from low to high concentration with or against the gradient, and what does that imply about energy?"], "why": "Only active transport moves substances against a concentration gradient."},
      {"kind": "choice", "prompt": "Put the order right. Which happens first in glucose absorption by an ileum cell?", "options": ["Na⁺ is pumped out of the cell into the blood", "Glucose diffuses into the blood", "Na⁺ and glucose enter through the co-transporter"], "answer": 0, "hints": ["The gradient must exist before anything can move down it."], "why": "The pump first makes the Na⁺ gradient; then co-transport; then glucose diffuses into the blood."},
      {"kind": "choice", "prompt": "Ileum epithelial cells have many mitochondria. Why?", "options": ["To release ATP for the sodium–potassium pump", "To make glucose for the blood", "To provide energy for facilitated diffusion"], "answer": 0, "hints": ["What maintains the sodium gradient needed for absorption, and where does its energy come from?"], "why": "Respiration in mitochondria makes the ATP used by the sodium–potassium pump."},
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
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is an antigen?", "options": [["A molecule, often a protein, that triggers an immune response", ""], ["A protein made by B cells to destroy pathogens", "That describes an antibody."], ["A white blood cell that engulfs pathogens", "That describes a phagocyte."]], "answer": 0, "why": "Antigens are molecules, often proteins on cell surfaces, that cause an immune response.", "hints": ["Antigens are found on the surface of cells and pathogens."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does an antigen-presenting cell display?", "options": [["Antibodies", "Antibodies are made by plasma cells."], ["The pathogen's antigens", ""], ["Its own receptor for T cells", "It displays antigens; T cells have the receptors."]], "answer": 1, "why": "It displays antigens from the pathogen it engulfed.", "hints": ["What did it take from the pathogen?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is only one type of helper T cell activated?", "options": [["Only its receptor is complementary to the antigen", ""], ["It is the only T cell in the blood", "There are millions of T cells with different receptors."], ["It has engulfed the pathogen", "Phagocytes engulf pathogens; T cells do not."], ["Its receptors change shape to fit every antigen", "Each helper T cell has one receptor shape. Only the cell with a complementary receptor is activated."]], "answer": 0, "why": "Binding needs a receptor that is complementary to that antigen.", "hints": ["Think about shape."]},
      {"label": "Quick check", "kind": "choice", "prompt": "By which process does the activated T cell divide?", "options": [["Meiosis", "Meiosis makes gametes. A clone needs identical cells."], ["Mitosis", ""], ["Binary fission", "Binary fission is how bacteria divide."]], "answer": 1, "why": "Mitosis makes genetically identical cells, so the clone shares the receptor.", "hints": ["The new cells are identical."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which cells kill body cells infected with a virus?", "options": [["Helper T cells", "Helper T cells stimulate other cells; they do not kill infected cells."], ["Plasma cells", "Plasma cells secrete antibodies."], ["Cytotoxic T cells", ""]], "answer": 2, "why": "Cytotoxic T cells kill infected cells by making holes in them with perforin.", "hints": ["Compare direct action on infected cells with stimulating other cells or secreting antibodies."]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which cell first presents a pathogen's antigens to helper T cells?", "options": ["A phagocyte", "A plasma cell", "A cytotoxic T cell"], "answer": 0, "hints": ["Which cell engulfs the pathogen?"], "why": "A phagocyte engulfs the pathogen and displays its antigens."},
      {"kind": "choice", "prompt": "Put the cellular response in order. What happens straight after a helper T cell binds a presented antigen?", "options": ["It divides by mitosis to form a clone", "It engulfs the pathogen", "It releases perforin"], "answer": 0, "hints": ["Consider the role of a helper T cell and how its numbers change after activation."], "why": "The activated helper T cell undergoes clonal expansion before stimulating other cells."},
      {"kind": "writing", "prompt": "Describe the role of helper T cells in the cellular response.", "hints": ["How is a helper T cell activated, and what effects can it have on other immune cells?"], "points": ["A helper T cell with a complementary receptor binds to an antigen on an antigen-presenting cell.", "It is activated and divides by mitosis to form a clone.", "The clone stimulates phagocytes to engulf pathogens.", "It stimulates B cells to divide and secrete antibodies, and activates cytotoxic T cells."]},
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
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which cells stimulate a selected B cell to divide?", "options": [["Helper T cells", ""], ["Red blood cells", "Red blood cells are not part of the immune response."], ["Cytotoxic T cells", "Cytotoxic T cells kill infected cells."]], "answer": 0, "why": "Activated helper T cells stimulate the selected B cell.", "hints": ["Think back to the cellular response."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is only one B cell selected?", "options": [["Only its antibodies are complementary to the antigen", ""], ["It is the largest B cell", "Size does not matter; shape does."], ["It has engulfed the pathogen", "B cells are selected by binding, not by engulfing."], ["It is the first B cell to meet the antigen", "Selection depends on a complementary receptor, not on which cell arrives first."]], "answer": 0, "why": "The B cell with complementary antibodies binds the antigen and is selected.", "hints": ["Which antibody shape fits?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which cells secrete antibodies?", "options": [["Memory cells", "Memory cells stay in the body for a later infection."], ["Plasma cells", ""], ["Helper T cells", "Helper T cells stimulate B cells; they do not make antibodies."]], "answer": 1, "why": "Plasma cells secrete antibodies, all of the same shape.", "hints": ["Compare the roles of the cell types produced after the B cell divides."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which part of an antibody differs between antibodies?", "options": [["The constant region", "The constant region is the same in different antibodies."], ["The variable region", ""], ["The number of polypeptide chains", "All antibodies have four polypeptide chains."]], "answer": 1, "why": "The variable region has a different shape in each antibody, so it binds a different antigen.", "hints": ["Which part forms the binding sites?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "How does agglutination help destroy pathogens?", "options": [["Clumps are easier for phagocytes to engulf", ""], ["It makes the pathogens divide faster", "Agglutination stops spread; it does not speed division."], ["Antibodies digest the pathogens", "Antibodies bind; phagocytes digest."], ["It neutralises the toxins the pathogens make", "Neutralising toxins is a different action of antibodies and is not what agglutination does."]], "answer": 0, "why": "Clumped pathogens are engulfed more easily by phagocytes.", "hints": ["Who engulfs pathogens?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the secondary response faster?", "options": [["Memory cells divide quickly into plasma cells", ""], ["Plasma cells from the first infection stay in the blood for life", "Plasma cells are short-lived. Memory cells are what remain after the first infection."], ["The pathogen is weaker the second time", "The pathogen has not changed; the immune system has."]], "answer": 0, "why": "Memory cells recognise the antigen and quickly make plasma cells.", "hints": ["Which cells were left after the first infection?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "What type of molecule is an antibody?", "options": ["A protein", "A lipid", "A carbohydrate"], "answer": 0, "hints": ["It is made of polypeptide chains."], "why": "Antibodies are proteins made of four polypeptide chains."},
      {"kind": "choice", "prompt": "Why can one antibody only bind to one type of antigen?", "options": ["Its binding sites are complementary to one antigen shape", "It has only one binding site", "Its constant region matches the antigen"], "answer": 0, "hints": ["Think about the shape of the binding site."], "why": "The variable region's binding sites are complementary to one antigen."},
      {"kind": "writing", "prompt": "Explain why a person who has had a disease is unlikely to show symptoms if infected by the same pathogen again.", "hints": ["What remains after the first response, and how could it change the speed of antibody production on reinfection?"], "points": ["Memory cells were made during the first (primary) response.", "On reinfection, memory cells recognise the antigen.", "They divide rapidly to form plasma cells.", "More antibody is made more quickly, so the pathogen is destroyed before symptoms develop."]},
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
    stepFigures: [null, 7, 8, 2, 9, 10, null, null, 12, null],
    stepHeadings: [
      "Prior learning check",
      "Start from the recessive phenotype",
      "From q² to q",
      "From q to p",
      "Find what the question asks for",
      "How many individuals?",
      "Put it together",
      "Try another",
      "Estimates come from samples",
      "When is the estimate valid?",
    ],
    model: [
      "",
      "Exam questions usually tell you the share of a population with the recessive phenotype. Only aa individuals show it, so that share is q². Write the percentage as a decimal by dividing by 100: 9% is 0.09, because 1 means 100%.",
      "Take the square root of q² to find q: the number that gives q² when it is multiplied by itself.",
      "Then use p + q = 1 to find p.",
      "Now put p and q into the term you need. Carriers are heterozygous (Aa), so their frequency is 2pq.",
      "If the question asks how many individuals, multiply the frequency by the population size.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
      "Real surveys only sample part of a population, so q is an estimate. Take several samples of each size from the same population, then show the true q and compare. Notice how much the estimates vary for each sample size.",
      "The calculation only works if the population is in Hardy–Weinberg equilibrium: a large population, random mating, and no selection, mutation or migration. It also assumes that only aa individuals show the recessive phenotype."
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which term is the frequency of homozygous recessive individuals (aa)?", "options": [["q", "q is the frequency of the recessive allele, not of aa individuals."], ["q²", ""], ["2pq", "2pq is the frequency of heterozygotes (Aa)."], ["p²", "p² is the frequency of homozygous dominant individuals (AA)."]], "answer": 1, "why": "q² is the frequency of aa individuals.", "hints": ["Homozygous recessive means two recessive alleles."]},
      {"label": "Quick check", "kind": "choice", "prompt": "9% of a population show the recessive phenotype. Which is correct?", "options": [["q = 0.09", "9% is the share of aa individuals, a genotype frequency. q is an allele frequency."], ["q² = 0.09", ""], ["p² = 0.09", "p² is AA, which shows the dominant phenotype."], ["2pq = 0.09", "2pq is Aa, which shows the dominant phenotype."]], "answer": 1, "why": "Only aa shows the recessive phenotype, and aa = q². 9% = 0.09, so q² = 0.09.", "hints": ["Which genotype shows the recessive phenotype?"]},
      {"label": "Quick check", "kind": "number", "prompt": "q² = 0.09. What is q?", "answer": 0.3, "unit": "frequency", "why": "√0.09 = 0.3, because 0.3 × 0.3 = 0.09.", "hints": ["Which number multiplied by itself gives 0.09?"], "numberFeedback": {"0.045": "That halves 0.09. Take the square root instead.", "0.0081": "That squares 0.09. Take the square root instead."}},
      {"label": "Quick check", "kind": "number", "prompt": "q = 0.3. What is p?", "answer": 0.7, "unit": "frequency", "why": "1 − 0.3 = 0.7.", "hints": ["p + q = 1"], "numberFeedback": {"1.3": "p + q = 1, so take q away from 1: 1 − 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "p = 0.7 and q = 0.3. What proportion of the population are carriers? Give your answer as a decimal.", "answer": 0.42, "unit": "frequency", "why": "2pq = 2 × 0.7 × 0.3 = 0.42, so 42% are carriers.", "hints": ["Carriers are Aa, so use 2pq."], "numberFeedback": {"0.21": "That is pq. Carriers are 2pq: 2 × 0.7 × 0.3."}},
      {"label": "Quick check", "kind": "number", "prompt": "0.42 of a population of 500 are carriers. How many people is that?", "answer": 210, "unit": "people", "why": "0.42 × 500 = 210 people.", "hints": ["Multiply the frequency by the population size."], "numberFeedback": {"0.42": "That is the frequency. Multiply it by the population size: 0.42 × 500."}},
      {"label": "Try this question", "kind": "number", "prompt": "1 in 100 people has a recessive condition. What percentage of the population are carriers?", "answer": 18, "why": "q² = 0.01, so q = 0.1 and p = 0.9. 2pq = 2 × 0.9 × 0.1 = 0.18 = 18%.", "hints": ["Start with q² = ⟦1|100⟧."], "unit": "%", "numberFeedback": {"9": "That is pq. Carriers are 2pq.", "1": "That is the percentage affected (q²).", "10": "That is q as a percentage. Find p, then 2pq."}, "worked": ["Affected people are aa, so q² = ⟦1|100⟧ = 0.01.", "q = √0.01 = 0.1.", "p = 1 − 0.1 = 0.9.", "Carriers are Aa: 2pq = 2 × 0.9 × 0.1 = 0.18.", "As a percentage: 0.18 × 100% = 18%."]},
      {"label": "Try another", "kind": "number", "prompt": "36% of a population show a recessive phenotype. What proportion of the population is heterozygous? Give your answer as a decimal.", "answer": 0.48, "why": "q = √0.36 = 0.6, p = 0.4, 2pq = 2 × 0.4 × 0.6 = 0.48.", "hints": ["q² = 0.36."], "numberFeedback": {"0.24": "That is pq. Heterozygotes are 2pq.", "0.6": "That is q. Find p, then 2pq."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Two surveys of the same population estimate q. Survey A sampled 50 individuals and survey B sampled 1000. Which estimate is likely to be closer to the true q?", "options": [["Survey B, because larger samples vary less by chance", ""], ["Survey A, because a small sample is easier to count accurately", "Counting is not the problem. A small sample can, by chance, contain more or fewer aa individuals than the population does."], ["Both equally, because the population has only one q", "The population has one q, but each sample is random, so small samples give estimates that vary more."]], "answer": 0, "why": "Each sample is random, so estimates vary around the true value by chance. Larger samples vary less, so their estimates are usually closer.", "hints": ["Take several samples of 50 and several of 1000. Which set of estimates is more spread out?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "In which situation would q = √(frequency of the recessive phenotype) give a wrong estimate?", "options": [["aa individuals leave fewer offspring than the others", ""], ["The population is very large", "A large population is one of the Hardy–Weinberg conditions, so it supports the estimate."], ["Individuals mate at random", "Random mating is one of the Hardy–Weinberg conditions, so it supports the estimate."], ["The sample is chosen at random", "A random sample is what you want: it avoids bias."]], "answer": 0, "why": "If aa individuals leave fewer offspring, there is selection, so the population is not in Hardy–Weinberg equilibrium and the genotype frequencies do not follow p², 2pq and q².", "hints": ["Which option breaks one of the Hardy–Weinberg conditions?"]},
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
        numberFeedback: {
          4: "You have taken the square root of 16. 16% is 0.16 (⟦16|100⟧), so take the square root of 0.16.",
          0.16: "0.16 is the share of the population with the recessive phenotype, which is q². Take the square root to find q.",
        },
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
          "In a population of beetles, 49% had red wing cases. Red wing cases are caused by a recessive allele. Assume the population is in Hardy–Weinberg equilibrium.",
          "Use the Hardy–Weinberg equation to calculate the frequency of the recessive allele. Show your working.",
          { examQuestion: true },
        ),
        answer: 0.7,
        why: "Only beetles that are homozygous recessive have red wing cases. 49% is 0.49 as a decimal, so q² = 0.49. Then q = √0.49 = 0.7.",
        hints: ["Write 49% as a decimal before you do anything else: divide by 100.", "Red wing cases need two copies of the recessive allele, so the 0.49 is q². Take its square root."],
        unit: "frequency",
        numberFeedback: {
          7: "You have taken the square root of 49. Change 49% to a decimal first: ⟦49|100⟧ = 0.49. Then take the square root of 0.49.",
          70: "That is a percentage. How do you express it as a frequency between 0 and 1?",
          0.49: "0.49 is the proportion of beetles with red wing cases, which is q². Take the square root to find q.",
          0.3: "0.3 is p, the frequency of the dominant allele. The question asks for the recessive allele, q.",
        },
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
        why: "q² = ⟦1|400⟧ = 0.0025, so q = 0.05 and p = 0.95. Then 2pq = 2 × 0.95 × 0.05 = 0.095, or 9.5%.",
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
          "Predict the effect on the rate of transcription.",
        ),
        options: [
          "Transcription rate can fall because polymerase binding is reduced",
          "Transcription rises because less regulation always means less inhibition",
          "Transcription stays the same because the DNA sequence is unchanged",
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
          "A repressor that normally binds to regulatory DNA is degraded. The activators and RNA polymerase needed for transcription are still available.",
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
        hints: ["For ejection, compare pressure in the ventricle with pressure in the aorta.", "Which pressure must be greater to drive blood from the ventricle into the aorta?"],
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
        hints: ["Compare the sides of the mitral valve separately from the sides of the aortic valve.", "For each valve, which side has higher pressure, and would flow in that direction open it or press it shut?"],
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
        hints: ["At D, decide which trace is higher just to the right of the crossing.", "Which way would blood tend to move after the crossing, and how does the valve respond to backflow?"],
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
        hints: ["First ask what the reversible inhibitor normally does to the enzyme.", "How could less inhibition affect enzyme activity when substrate is available?"],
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
        hints: ["Trace the change in protease activity before predicting how much protein remains.", "If activity changes, how would that affect the breakdown of intact protein over the same time?"],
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
        hints: ["Distinguish the free inhibitor from enzyme molecules it has already inactivated.", "What does irreversible inactivation imply about the affected enzyme after free inhibitor is removed?"],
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
        hints: ["Which reactant does the enzyme need in order to form product?", "Can reducing inhibition replace a reactant that has already been used up?"],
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
        hints: ["Start with the effect of less A on B.", "How would a change in B affect its inhibitory effect on C?"],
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
        hints: ["Compare the change in inhibition with whether excitation can still reach threshold.", "How does less hyperpolarisation affect the distance to threshold, and what other input matters?"],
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
        hints: ["Decide whether the two effects push enzyme activity in the same direction.", "What would you need to compare about the two effects to predict their combined result?"],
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
        hints: ["Find the direct effect of J on the release of H.", "How does the strength of inhibition relate to the rate of H release?"],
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
        hints: ["Group descriptions of the same drawing feature before counting.", "Which drawing feature do these instructions concern?"],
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
        hints: ["Assign each statement to a drawing criterion before counting.", "Does each statement address a new category or repeat an earlier one?"],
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
        hints: ["Which statements concern surface area, diffusion distance or a concentration gradient?", "“More area” appears twice."],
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
        hints: ["Which criterion has already been covered twice?", "Which option addresses the other criterion in the framework?"],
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
        hints: ["Check control, rate and repeats separately.", "Does each response cover different requirements, or repeat the same one?"],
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
        hints: ["Find a trend, a quoted numerical comparison and a qualifier separately.", "Does each response address different criteria, or rephrase one idea?"],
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
        hints: ["Decide whether the sentence describes a trend, gives a numerical comparison or identifies a limitation.", "Do the numbers address different criteria, or repeat the same kind of point?"],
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
        hints: ["Ask how far a particle must travel across a thinner surface.", "How could that path length affect diffusion rate if other factors stay the same?"],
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
        hints: ["How would inhibition affect the protein’s ability to move ions?", "Consider how fewer working proteins affect that movement, and whether the evidence supports effects on every molecule."],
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
        hints: ["Ask where glucose can go when its concentration in the blood falls.", "Which response connects insulin’s action to a change in blood glucose, rather than only describing an event?"],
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
        hints: ["What role do aquaporins play in water movement across the membrane?", "How might the number of channels affect water movement when the water-potential difference stays the same?"],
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
    "Divide the change in volume by the elapsed time. From 2 to 4 minutes the mean rate is ⟦14 − 8|4 − 2⟧ = 3 µL min⁻¹. Dividing 14 by 4 would give the mean rate from the start to minute 4.",
    "From 4 to 6 minutes the mean rate estimated from the readings is ⟦14 − 14|6 − 4⟧ = 0 µL min⁻¹. This is lower than the earlier estimate. The readings show no measurable increase in that interval. Any uptake below the measurement resolution could be missed, and the readings do not identify a cause for the plateau.",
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
        "Scale the concentration of the 6 mmol dm⁻³ standard by ⟦0.46|0.54⟧ and estimate 5.1 mmol dm⁻³.",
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
    "Now suppose pellet B contains 3 mg of total protein. Its total mitochondrial marker activity is 3 mg × 8 U mg⁻¹ = 24 U. If the starting homogenate had 60 U, the percentage recovered in B is ⟦24|60⟧ × 100% = 40%. This is activity recovered, not the percentage of mitochondria.",
    "If that starting homogenate contained 30 mg protein, its specific mitochondrial marker activity was ⟦60|30⟧ = 2 U mg⁻¹. B has ⟦8|2⟧ = 4 times this activity per mg protein. This compares the same marker in the two samples; neither calculation proves purity or intactness."
  ],
  evidence:["Worked comparison: pellet marker activity per mg total protein",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["A","2","6"],["B","8","1"]]],
  tasks:[
    {kind:"choice",guided:true,prompt:"What is the supernatant?",options:["The liquid above the pellet after spinning","The solid pellet at the bottom of the tube","The debris removed by filtering","The solution the tissue is first placed in"],answer:0,hints:["After spinning, how do the settled material and the material remaining above it differ?"],why:"After each spin, the supernatant is the liquid above the pellet. Transfer it for the next, faster spin."},
    {kind:"choice",stimulus:"A new preparation produces three pellet fractions. Each marker enzyme is assayed using the same conditions across all fractions. Compare fractions within each marker. One unit (U) converts 1 µmol of substrate per minute; activities are per mg of total protein. The mitochondrial marker is associated with mitochondria and the lysosomal marker with lysosomes.",evidence:["Fresh preparation: pellet marker enzyme activities",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["P","2","7"],["Q","9","2"],["R","4","5"]]],instruction:"Which fraction is most likely enriched in mitochondria relative to the other fractions?",options:["P","Q","R"],answer:1,hints:["Compare mitochondrial marker activity per mg protein across the three fractions."],why:"Q has the highest mitochondrial marker activity: 9 U mg⁻¹, compared with 2 in P and 4 in R. This supports mitochondrial enrichment, not purity."},
    {kind:"writing",stimulus:"The same fresh preparation was tested for mitochondrial and lysosomal marker enzymes. One unit (U) converts 1 µmol of substrate per minute under the assay conditions; activity is per mg of total protein.",evidence:["Fresh preparation: pellet marker enzyme activities",["Pellet","Mitochondrial marker (U mg⁻¹)","Lysosomal marker (U mg⁻¹)"],[["P","2","7"],["Q","9","2"],["R","4","5"]]],instruction:"Explain which fraction is most likely enriched in mitochondria, cite the evidence, and state whether the results establish purity.",hints:["Compare the mitochondrial values, then consider the lysosomal marker in the same fraction."],points:["Q has the highest mitochondrial marker activity per mg protein (9 U mg⁻¹, versus 2 and 4 in P and R).","This supports mitochondrial enrichment relative to the other fractions.","Purity is not established: Q also has lysosomal marker activity (2 U mg⁻¹), and the measurements do not identify every component."]}
  ], catchup:"a2-fract", specification:"3.2.1.3", schemaVersion:1
};

// Topic 7 Learn journeys use the existing teaching and self-review controls.
Object.assign(window.ALevelTeachingFamilies, {
  a7familytrees: {
    id:"a7familytrees", title:"Interpreting family trees", topics:["a7"], papers:["p2", "p3"],
    principle:
      "Use the phenotypes in a family tree to work out genotypes. Two unaffected parents with an affected child show the condition is recessive.",
    keyFigure: 0,
    stepFigures: [null, 0, 0, 0, 0],
    stepHeadings: [
      "",
      "Reading a family tree",
      "Dominant or recessive?",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Squares are males, circles are females. Shaded symbols are affected. A horizontal line joins parents; a vertical line leads to their children.",
      "If two unaffected parents have an affected child, the condition must be recessive: both parents are carriers (Aa).",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, a different question.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "In a family tree, what does a shaded square usually show?", "options": [["An affected male", ""], ["An unaffected female", "Circles are females; shading shows affected."], ["A carrier female", "Carriers are not usually shaded as affected."]], "answer": 0, "why": "Squares are males, circles females; shaded means affected.", "hints": ["Square = male."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two unshaded parents have a shaded daughter. What does this show?", "options": [["Two unaffected parents have an affected daughter", ""], ["Both parents are affected", "The parents are unshaded, so unaffected."], ["The daughter is unaffected", "She is shaded, so affected."]], "answer": 0, "why": "Unshaded parents are unaffected; the shaded daughter is affected.", "hints": ["Shaded means affected."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two unaffected parents have an affected child. What are the parents' genotypes?", "options": [["Both Aa", ""], ["Both AA", "AA parents could not pass on a."], ["Both aa", "aa parents would be affected."]], "answer": 0, "why": "Each must carry a hidden recessive allele: Aa.", "hints": ["Unaffected but can pass on a."]},
      {"label": "Try this question", "kind": "number", "prompt": "Two carrier parents (Aa) have another child. What is the probability the child is affected? Give your answer as a decimal.", "answer": 0.25, "why": "Aa × Aa gives aa with chance ¼.", "hints": ["Draw the Punnett square for Aa × Aa."], "unit": "decimal", "numberFeedback": {"0.5": "That is the chance of passing on a from one parent. Both must pass it: ½ × ½.", "0.75": "That is the chance of being unaffected."}, "worked": ["Both parents are Aa, so each makes A and a gametes equally.", "Aa × Aa gives AA, Aa, Aa and aa.", "Only aa is affected: 1 of 4.", "Probability = 0.25."]},
      {"label": "Try another", "kind": "number", "prompt": "Two carrier parents have an unaffected child. What is the probability that this child is a carrier? Give a decimal to 2 decimal places.", "answer": 0.67, "why": "Unaffected children are AA, Aa, Aa: 2 of 3 are carriers.", "hints": ["We already know the child is unaffected: count only AA and Aa."], "numberFeedback": {"0.5": "That includes aa. The child is unaffected, so only count AA, Aa, Aa.", "0.25": "That is the chance of being affected."}},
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
    stepFigures: [null, 0, 1, 1, null, null, 2, 2],
    stepHeadings: [
      "",
      "Sex chromosomes",
      "Writing the genotypes",
      "Why more males are affected",
      "Who passes what",
      "Build a square",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Females are XX and males are XY. The Y chromosome carries very few genes. So for a gene on the X chromosome, a female has two alleles and a male has only one.",
      "Write sex-linked alleles as superscripts on the X: Xᴴ (dominant, unaffected) and Xʰ (recessive). A carrier female is XᴴXʰ. An affected male is XʰY.",
      "A male with one Xʰ is affected, because there is no second X to mask it. A female needs two Xʰ alleles to be affected.",
      "A father passes his Y to his sons and his X to his daughters. Sons get their X from their mother.",
      "Build a Punnett square for an X-linked cross. The mother's eggs go along the top and the father's sperm go down the side. Each box takes one chromosome from its column and one from its row. A box with a Y is a son.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "Now the child is known to be a son.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Hh × Hh. What fraction of the offspring are hh?", "options": [["½", "Both gametes must carry h: ½ × ½."], ["¼", ""], ["¾", "¾ have at least one H."]], "answer": 1, "why": "½ × ½ = ¼.", "hints": ["Draw a 2 × 2 Punnett square."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How many alleles of an X-linked gene does a male have?", "options": [["One", ""], ["Two", "Males have one X. The Y does not carry this gene."], ["None", "Males have one X, so one allele."]], "answer": 0, "why": "One, on his single X chromosome.", "hints": ["Count the X chromosomes in a male."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which genotype is a carrier female?", "options": [["XᴴXᴴ", "She has no recessive allele."], ["XᴴXʰ", ""], ["XʰXʰ", "She would be affected."]], "answer": 1, "why": "XᴴXʰ: one recessive allele, masked by Xᴴ.", "hints": ["A carrier has one recessive allele but is not affected."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why are X-linked recessive conditions more common in males?", "options": [["Males need only one recessive allele to be affected", ""], ["The Y chromosome carries the recessive allele", "The allele is on the X chromosome."], ["Males inherit two X chromosomes", "Males have one X."], ["Recessive alleles are more common on the Y chromosome", "X-linked alleles are on the X chromosome, not the Y chromosome."]], "answer": 0, "why": "With one X, a single recessive allele is not masked.", "hints": ["How many X chromosomes does a male have?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Can an affected father (XʰY) pass the condition to his son?", "options": [["No: sons get his Y, not his X", ""], ["Yes: sons get his X", "Fathers pass their Y to sons."], ["Only if the son is a carrier", "Males cannot be carriers: they have one X."]], "answer": 0, "why": "Sons inherit their father's Y and their mother's X.", "hints": ["Which chromosome does a father give his son?"]},
      {"label": "Quick check", "kind": "square", "mode": "sexlinked", "allele": "Hh", "genes": ["Hh"], "top": ["H", "H"], "side": ["h", "Y"], "prompt": "A father with the condition (XʰY) and a mother who does not carry the allele (XᴴXᴴ) have children. The mother's eggs are along the top and the father's sperm are down the side. Fill in every box.", "why": "Each box takes one chromosome from the mother and one from the father. Both daughters get the father's Xʰ and the mother's Xᴴ, so they are carriers (XᴴXʰ). Both sons get the father's Y and the mother's Xᴴ, so they are unaffected (XᴴY).", "hints": ["Do one box at a time: take the chromosome from the top and the one from the side. A box with a Y is a son."]},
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
    principle:
      "Individuals with alleles that help them survive and reproduce pass those alleles on more often, so the allele frequency rises over generations.",
    keyFigure: "sel/0",
    stepFigures: [null, null, 2, "sel/0", "sel/0"],
    stepHeadings: [
      "",
      "Where new alleles come from",
      "Selection",
      "Directional selection",
      "Stabilising selection",
    ],
    model: [
      "",
      "Mutation creates new alleles. Meiosis and random fertilisation shuffle alleles into new combinations, so individuals in a population differ.",
      "Some individuals have alleles that help them survive in their environment. They are more likely to reproduce and pass those alleles on. Over many generations, the advantageous allele becomes more common.",
      "In directional selection, one extreme phenotype has the advantage. The average phenotype shifts towards that extreme, as with antibiotic resistance.",
      "In stabilising selection, the middle phenotype has the advantage, so extremes are lost. The average stays the same but the range narrows. Human birth mass is an example.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What causes variation between individuals of the same species?", "options": [["Genetic differences and the environment", ""], ["Mutations in body cells that are passed to offspring", "Mutations in body cells are not passed on to offspring."], ["Learned behaviour passed on through the genes", "Learned behaviour is not inherited through genes."], ["The age of the organism", "Age can change appearance, but it is not the cause of variation between individuals."]], "answer": 0, "why": "Variation comes from differences in alleles (from mutation, meiosis and random fertilisation) and from the environment.", "hints": ["Think of identical twins growing up differently."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which process creates new alleles?", "options": [["Mutation", ""], ["Meiosis", "Meiosis shuffles existing alleles; it does not create new ones."], ["Selection", "Selection changes how common alleles are; it does not create them."], ["Crossing over", "Crossing over creates new combinations of existing alleles, not new alleles."]], "answer": 0, "why": "Only mutation makes a new allele.", "hints": ["Which process changes the DNA base sequence?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "An insecticide is used for years. Why does the resistance allele become more common?", "options": [["Resistant insects survive and reproduce more, passing the allele on", ""], ["The insecticide causes the resistance mutation", "Mutations are random; the insecticide selects existing resistant insects."], ["Insects learn to resist", "Resistance is inherited, not learned."], ["Resistant insects pass on resistance they gained during their lives", "Characteristics gained during a lifetime are not inherited. The resistance allele was already present."]], "answer": 0, "why": "Selection: resistant insects survive and pass on the allele.", "hints": ["Who survives to reproduce?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which change shows directional selection?", "options": [["The average beak depth increases over generations", ""], ["The range of beak depths narrows around the middle", "That is stabilising selection."], ["Beak depth stays the same over generations", "Directional selection shifts the average in one direction."], ["The two extremes of beak depth become more common", "That shows disruptive selection, where both extremes are favoured."]], "answer": 0, "why": "A shift in the average towards one extreme is directional selection.", "hints": ["Look at the top graph."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is human birth mass an example of stabilising selection?", "options": [["Very small and very large babies are less likely to survive", ""], ["Heavier babies survive better than lighter babies", "Stabilising selection favours the middle, not the heaviest."], ["Birth mass does not affect survival", "Survival does depend on birth mass, which is why it shows selection."]], "answer": 0, "why": "Babies at the extremes have lower survival, so the middle is favoured.", "hints": ["Which babies have the lowest survival?"]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"After an insecticide is used, resistant insects leave more offspring than susceptible insects. What is the most direct prediction over generations?", options:["The resistance allele may increase in frequency", "Each susceptible insect acquires the resistance allele", "All mutations cease in the population"], answer:0, hints:["Which insects contribute more alleles to the next generation?"], why:"Resistant insects pass the allele to more offspring, so its frequency may increase."},
      {kind:"writing", hints:["Connect heritable beak differences to feeding and reproductive success."], prompt:"A drought makes hard seeds more common. Birds with deeper beaks leave more offspring, and beak depth is heritable. Explain how the distribution of beak depth could change over generations.", points:["There is heritable variation in beak depth before selection.","Deeper-beaked birds can use the available hard seeds and leave more offspring.","They pass on alleles associated with deeper beaks; these alleles can increase in frequency.","The population distribution may shift towards deeper beaks: directional selection."]},
      {kind:"choice", prompt:"A population's mean beak depth increases after a drought. Which additional evidence most helps establish that natural selection contributed?", options:["Before the drought, beak depth was heritable and deeper-beaked birds subsequently left more offspring", "Every bird increased its beak depth during the drought", "The drought occurred before the population was measured"], answer:0, hints:["What two ingredients link a phenotype to an evolutionary change?"], why:"Heritable variation and differences in reproductive success provide evidence for selection; a change in the mean alone does not establish its cause."}
    ], catchup:"a7-varsel", specification:"3.7.3", schemaVersion:1
  },
  a7fieldwork: {
    id:"a7fieldwork", title:"Estimate from quadrat samples", topics:["a7"], papers:["p2", "p3"],
    principle:
      "Sample with quadrats placed at random (for an even habitat) or along a transect (where conditions change). Scale the sample mean up to the whole area.",
    keyFigure: 0,
    stepFigures: [null, 0, 1, null, null, null],
    stepHeadings: [
      "",
      "Random sampling",
      "Transects",
      "Density and population size",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "To avoid bias, place quadrats at random coordinates in the habitat, for example from a random number generator on a grid.",
      "Where conditions change across a habitat, such as from a path into a wood, place quadrats at regular intervals along a line: a transect.",
      "Find the mean number per quadrat, divide by the quadrat area to get the density (per m²), then multiply by the area of the habitat.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "number", "prompt": "A quadrat is 0.5 m by 0.5 m. What is its area in m²?", "answer": 0.25, "why": "0.5 × 0.5 = 0.25 m².", "hints": ["Area = length × width."], "unit": "m²", "numberFeedback": {"1": "Multiply, don't add: 0.5 × 0.5.", "0.5": "Multiply both sides: 0.5 × 0.5."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Why are quadrats placed at random coordinates?", "options": [["To avoid bias, so the sample represents the habitat", ""], ["To find the most plants", "Choosing places with most plants is biased."], ["To save time", "The reason is a fair sample."], ["To make sure the quadrats cover the whole habitat", "Random placement avoids bias. It does not make the quadrats cover the whole habitat."]], "answer": 0, "why": "Random placement avoids choosing places on purpose.", "hints": ["What would happen if you chose where to put them?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "When is a transect better than random quadrats?", "options": [["When conditions change across the habitat", ""], ["When the habitat is the same everywhere", "Then random sampling is better."], ["When counting animals that move", "Moving animals need mark–release–recapture."], ["When the species is rare", "Rarity does not decide this. A transect suits conditions that change along a line."]], "answer": 0, "why": "A transect shows how the distribution changes along a gradient.", "hints": ["Think about a gradient."]},
      {"label": "Quick check", "kind": "number", "prompt": "A 0.5 m² quadrat has a mean of 3 plants. What is the density per m²?", "answer": 6, "why": "⟦3|0.5⟧ = 6 plants per m².", "hints": ["Divide by the quadrat area."], "unit": "plants", "numberFeedback": {"1.5": "Divide by the area, don't multiply: ⟦3|0.5⟧."}},
      {"label": "Try this question", "kind": "number", "prompt": "In a 400 m² field, ten 0.25 m² quadrats contain a total of 20 daisies. Estimate the number of daisies in the field.", "answer": 3200, "why": "Mean = 2 per quadrat; density = ⟦2|0.25⟧ = 8 per m²; 8 × 400 = 3200.", "hints": ["First find the mean per quadrat."], "numberFeedback": {"800": "That uses the mean per quadrat (2) × 400. Convert to per m² first: ⟦2|0.25⟧.", "8000": "Use the mean per quadrat (⟦20|10⟧ = 2), not the total."}, "worked": ["Mean per quadrat = ⟦20|10⟧ = 2.", "Density = ⟦2|0.25 m²⟧ = 8 daisies per m².", "Population = 8 × 400 m² = 3200 daisies."]},
      {"label": "Quick check", "kind": "number", "prompt": "In a 250 m² lawn, 0.5 m² quadrats have a mean of 4 clover plants. Estimate the population.", "answer": 2000, "why": "Density = ⟦4|0.5⟧ = 8 per m²; 8 × 250 = 2000.", "hints": ["Density first, then × area."], "numberFeedback": {"1000": "Convert to per m² first: ⟦4|0.5⟧ = 8."}},
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A 0.5 m² quadrat contains a mean of 3 plants. Calculate the estimated density in plants per m².", answer:6, unit:"plants per m²", hints:["Divide the mean count by the area of one quadrat."], why:"⟦3|0.5⟧ = 6 plants per m²."},
      {kind:"number", prompt:"In a 400 m² field, randomly placed 0.5 m² quadrats contain a mean of 3 plants. Estimate the population size.", answer:2400, unit:"plants", hints:["Calculate plants per m², then scale to 400 m²."], why:"⟦3|0.5⟧ = 6 plants per m²; 6 × 400 = 2400 plants."},
      {kind:"writing", hints:["Consider how coordinates are chosen and how patches affect a finite sample."], prompt:"The plants occur in patches. Suggest how to select quadrat positions and explain one limitation of the population estimate.", points:["Use random coordinates generated along two axes covering the whole field and place a quadrat at each position.","Random selection reduces the investigator's selection bias.","A finite sample can contain too many or too few patches by chance, so the estimate is uncertain; more independent quadrats can reduce sampling error."]}
    ], catchup:"a7-fieldwork", specification:"3.7.4", schemaVersion:1
  },
  a7recapture: {
    id:"a7recapture", title:"Mark–release–recapture", topics:["a7"], papers:["p2", "p3"],
    principle:
      "Estimate the size of a population of moving animals from the fraction of marked animals in a second sample.",
    keyFigure: 1,
    stepFigures: [null, null, 1, 1, 1, 1],
    stepPhotos: {1: "marked-snails"},
    stepHeadings: [
      "",
      "Why a different method",
      "The idea",
      "The equation",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Quadrats suit plants and slow animals. For animals that move, catch a sample, mark them, release them, and catch a second sample later.",
      "Once marked animals mix back in, the fraction marked in the second sample should match the fraction marked in the whole population. So leave enough time between release and the second sample for the marked animals to disperse and mix with the rest of the population. The method also assumes that marking does not affect survival, does not make the animals easier for predators to see, and does not wear off or get lost, and that there is no significant migration, birth or death between the samples.",
      "Population = ⟦number marked first × number caught second|number marked in second sample⟧. Check each number: the first is the animals marked and released, the second is the total number caught in the second sample (marked and unmarked), and the third is only the marked animals among them.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "number", "prompt": "12 out of 60 animals are marked. What proportion is marked? Give your answer as a decimal.", "answer": 0.2, "why": "⟦12|60⟧ = 0.2.", "hints": ["Divide the marked number by the total."], "unit": "decimal", "numberFeedback": {"5": "That is ⟦60|12⟧. Divide the other way."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Why can't quadrats be used to count fish in a lake?", "options": [["Fish move, so they would be missed or counted twice", ""], ["Fish are too large", "Size is not the issue."], ["Quadrats only work in water", "Quadrats are used on land and in shallow water."]], "answer": 0, "why": "Moving animals do not stay in one place to be counted.", "hints": ["Do fish stay still?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "80 animals are marked. In the second sample, ¼ are marked. Roughly how big is the population?", "options": [["320", ""], ["80", "That is just the marked number."], ["20", "That is ¼ of 80."]], "answer": 0, "why": "If 80 is ¼ of the population, the population is 80 × 4 = 320.", "hints": ["80 is what fraction of the population?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which assumption does the method need?", "options": [["Marks do not affect survival and are not lost", ""], ["The population changes a lot between samples", "It must stay about the same."], ["Marked animals stay in one place", "They must mix back into the population."], ["Every animal in the population has been marked", "Only a sample is marked. The method does not need every animal marked."]], "answer": 0, "why": "Marks must not change survival or fall off, and there must be no big births, deaths or migration.", "hints": ["What could make the marked fraction wrong?"]},
      {"label": "Try this question", "kind": "number", "prompt": "80 animals are marked and released. Later, 60 are caught, of which 12 are marked. Estimate the population size.", "answer": 400, "why": "80 × ⟦60|12⟧ = 400.", "hints": ["Use ⟦marked × caught|recaptured marked⟧."], "numberFeedback": {"16": "That divides 80 by 5 the wrong way round. Use 80 × ⟦60|12⟧.", "9": "Use 80 × ⟦60|12⟧."}, "worked": ["Marked first time: 80.", "Second sample: 60 caught, 12 marked.", "Population = 80 × ⟦60|12⟧.", "= ⟦4800|12⟧ = 400."]},
      {"label": "Quick check", "kind": "number", "prompt": "50 snails are marked. Later, 40 are caught and 8 are marked. Estimate the population.", "answer": 250, "why": "50 × ⟦40|8⟧ = 250.", "hints": ["⟦marked × caught|recaptured marked⟧."], "numberFeedback": {"10": "Multiply first: 50 × 40, then ÷ 8."}},
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A second sample contains 12 marked animals among 60 caught. What proportion of the sample is marked? Give your answer as a decimal.", answer:0.2, unit: "decimal", hints:["Divide the number marked by the total caught in the second sample."], why:"⟦12|60⟧ = 0.2."},
      {kind:"number", prompt:"Researchers mark and release 80 animals. Later they catch 60, of which 12 are marked. Estimate the population size.", answer:400, unit:"animals", hints:["Use the marked fraction in the second sample to estimate the population fraction."], why:"N ≈ 80 × ⟦60|12⟧ = 400 animals, assuming the sample's marked fraction represents the population."},
      {kind:"choice", prompt:"Some marks fall off before the second sample, but the animals are otherwise equally likely to be caught. What effect does this have on the estimate?", options:["It tends to be too high because fewer recaptured animals are recognised as marked", "It tends to be too low because the first sample becomes smaller", "It is unchanged because the second sample size is unchanged"], answer:0, hints:["What happens to the divisor when some marked animals are recorded as unmarked?"], why:"The number recognised as marked is too low, so dividing by it inflates the estimated population."},
      {kind:"writing", hints:["Think about the proportion of marked animals in the second sample and what it is meant to represent."], prompt:"Fish in a lake are caught, marked and released. A student takes the second sample the next day. Suggest why it would be better to leave more time between the release and the second sample.", points:["Time allows the marked fish to disperse or mix with the rest of the population.","So the proportion marked in the second sample represents the proportion marked in the whole population."]},
      {kind:"writing", hints:["Name what the mark must not do to the fish."], prompt:"Suggest two features of a marking method that keep the population estimate valid.", points:["The mark does not affect the survival of the animals, for example by harming them.","The mark does not make the animals easier for predators to see, or does not wear off or get lost."]}
    ], catchup:"a7-mrrc", specification:"3.7.4", schemaVersion:1
  }
});

Object.assign(window.ALevelTeachingFamilies, {
  a7codom: {
    id:"a7codom", title:"Codominance and multiple alleles", topics:["a7"], papers:["p2","p3"],
    principle:
      "In codominance both alleles are expressed in a heterozygote. A gene can also have more than two alleles (multiple alleles), though each person has only two.",
    keyFigure: 0,
    stepFigures: [null, 0, "codom/0", "codom/0", "codom/0", "codom/0"],
    stepHeadings: [
      "",
      "Codominance",
      "Multiple alleles",
      "ABO blood groups",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "With codominance, both alleles in a heterozygote are expressed. In some cattle, CᴿCᴿ is red, CᵂCᵂ is white, and CᴿCᵂ is roan: red and white hairs together.",
      "Some genes have more than two alleles in the population. The ABO blood-group gene has three: Iᴬ, Iᴮ and Iᴼ. Each person still has only two.",
      "Iᴬ and Iᴮ are codominant. Iᴼ is recessive to both. So IᴬIᴼ is group A, IᴬIᴮ is group AB and only IᴼIᴼ is group O.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with a different cross.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "A plant is Tt, and T is dominant. Which allele shows in its phenotype?", "options": [["T only", ""], ["t only", "t is recessive, so it is masked by T."], ["Both", "With complete dominance, only the dominant allele shows."]], "answer": 0, "why": "With complete dominance, only T is expressed in Tt.", "hints": ["Which allele is dominant?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What colour is a CᴿCᵂ cow?", "options": [["Red", "Both alleles are expressed, not just Cᴿ."], ["Roan (red and white hairs)", ""], ["White", "Both alleles are expressed, not just Cᵂ."]], "answer": 1, "why": "Codominant alleles are both expressed, so the cow has red and white hairs.", "hints": ["Codominant: both show."]},
      {"label": "Quick check", "kind": "choice", "prompt": "How many ABO alleles does one person have?", "options": [["One", "Each person has two, one from each parent."], ["Two", ""], ["Three", "There are three in the population, but each person has two."]], "answer": 1, "why": "Two: one from each parent, even though three exist.", "hints": ["Think about homologous chromosomes."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What blood group is IᴮIᴼ?", "options": [["B", ""], ["O", "Iᴼ is recessive, so it is masked by Iᴮ."], ["AB", "AB needs both Iᴬ and Iᴮ."]], "answer": 0, "why": "Iᴮ is dominant to Iᴼ, so the person is group B.", "hints": ["Which allele is recessive?"]},
      {"label": "Try this question", "kind": "choice", "prompt": "A parent who is IᴬIᴼ has children with a parent who is IᴮIᴼ. What is the probability that a child is blood group O?", "options": [["0", "Both parents carry Iᴼ, so IᴼIᴼ is possible."], ["0.25", ""], ["0.5", "That is the chance of Iᴼ from one parent. Both must pass on Iᴼ: ½ × ½."]], "answer": 1, "why": "Each parent passes on Iᴼ with chance ½, so IᴼIᴼ is ¼ = 0.25.", "hints": ["Group O needs IᴼIᴼ."], "worked": ["Gametes: IᴬIᴼ gives Iᴬ or Iᴼ; IᴮIᴼ gives Iᴮ or Iᴼ.", "The four children: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B) and IᴼIᴼ (O).", "Only IᴼIᴼ is group O: 1 out of 4.", "Probability = ¼ = 0.25."]},
      {"label": "Try another", "kind": "choice", "prompt": "IᴬIᴬ × IᴮIᴼ. What fraction of the children are blood group AB?", "options": [["0.5", ""], ["0.25", "The IᴬIᴬ parent always gives Iᴬ. Only the other parent varies."], ["1", "Half the children get Iᴼ from the second parent."]], "answer": 0, "why": "Every child gets Iᴬ; half get Iᴮ (AB) and half get Iᴼ (A).", "hints": ["The first parent can only give Iᴬ."]},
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
    stepFigures: [null, null, 0, 1, 2, 3, 4, null, null, null],
    stepHeadings: [
      "",
      "Where genes are",
      "Linked genes",
      "Non-recombinant gametes",
      "Crossing over",
      "A test cross",
      "Linked or not?",
      "Percentage of recombinant offspring",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "Every gene has its own position, called a locus, on a chromosome. The two chromosomes of a homologous pair carry the same genes, but each can carry a different allele. In the dihybrid lessons the two genes were on different chromosome pairs. Each pair separates independently in meiosis I, so the four gametes AB, Ab, aB and ab were equally likely.",
      "Two genes can be at different loci on the same chromosome. The genes are then linked. If the chromosome is an autosome (not a sex chromosome), this is autosomal linkage. The genotype is still written AaBb. The figure shows where the alleles are: A and B on one chromosome, and a and b on its homologous partner. A chromosome goes into a gamete whole, so its alleles go together.",
      "Without crossing over between the genes, each gamete gets one whole chromosome. The AaBb parent in the figure makes the gametes AB or ab. These are non-recombinant gametes, because they keep the allele combinations that were already together on the parent's two chromosomes.",
      "In meiosis I, non-sister chromatids of a homologous pair can cross over and swap sections. If this happens between the two genes, it makes new combinations: Ab and aB. These are recombinant gametes. They are less common, and rarer the closer together the genes are.",
      "A test cross crosses the AaBb parent with an aabb parent. The aabb parent only makes ab gametes, so each offspring's genotype shows which gamete came from the AaBb parent: AB gives AaBb, ab gives aabb, Ab gives Aabb and aB gives aaBb. Here there were 100 offspring: 42 AaBb, 40 aabb, 9 Aabb and 9 aaBb.",
      "If the genes were on different chromosomes, the test cross would give about 25 of each genotype. Here the non-recombinant offspring (AaBb and aabb) are far more common than the recombinant offspring (Aabb and aaBb).",
      "Percentage of recombinant offspring = (number of recombinant offspring ÷ total number of offspring) × 100. In the first test cross, 18 of the 100 offspring were recombinant, so 18%. The total is not always 100, so add up all four classes.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "RrYy × rryy, with the genes on different chromosomes. What phenotype ratio do you expect?", "options": [["1 : 1 : 1 : 1", ""], ["9 : 3 : 3 : 1", "That is for RrYy × RrYy."], ["3 : 1", "That is a monohybrid ratio."]], "answer": 0, "why": "A test cross of a double heterozygote gives 1 : 1 : 1 : 1 when the genes assort independently.", "hints": ["rryy only makes ry gametes."]},
      {"label": "Quick check", "kind": "choice", "prompt": "In a dihybrid cross, why were the four types of gamete equally likely?", "options": [["The two genes were on different chromosome pairs, which separate independently in meiosis I", ""], ["Both genes had a dominant allele", "Dominance does not decide which gametes are made."], ["Crossing over always happened between the two genes", "Independent assortment does not need crossing over."]], "answer": 0, "why": "The two genes were on different chromosome pairs. Each pair separates independently in meiosis I, so all four combinations of alleles were equally likely.", "hints": ["Think about which chromosomes the two genes were on."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is autosomal linkage?", "options": [["Two genes on the same autosome", ""], ["A gene on the X chromosome", "That is sex linkage."], ["Two genes on different chromosomes", "Those genes assort independently."], ["Two alleles of one gene", "That describes a heterozygote, not linkage."]], "answer": 0, "why": "Linked genes are on the same chromosome, and an autosome is a chromosome that is not a sex chromosome.", "hints": ["Where are the loci of the two genes?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A parent is AaBb. A and B are on one chromosome, and a and b are on the homologous chromosome. Which gametes are non-recombinant?", "options": [["Ab and aB", "Those mix alleles from the two chromosomes: they are recombinants."], ["AB and ab", ""], ["All four, equally", "That would happen if the genes were on different chromosomes."]], "answer": 1, "why": "AB and ab keep the allele combinations of the parent's two chromosomes.", "hints": ["Which gametes carry a whole chromosome unchanged?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which gametes from this AaBb parent are recombinant?", "options": [["AB and ab", "Those are the non-recombinant gametes."], ["Ab and aB", ""], ["Aa and Bb", "A gamete has one allele of each gene, not two of one gene."]], "answer": 1, "why": "Ab and aB need a crossover between the genes, so they are recombinants.", "hints": ["Which gametes mix alleles from the two chromosomes?"]},
      {"label": "Quick check", "kind": "number", "prompt": "How many of the 100 offspring are recombinant?", "answer": 18, "why": "9 Aabb + 9 aaBb = 18 recombinants.", "hints": ["Add the two recombinant classes."], "numberFeedback": {"82": "That is the non-recombinant classes (42 + 40). Recombinants are Aabb and aaBb.", "9": "There are two recombinant classes. Add them: 9 + 9."}},
      {"label": "Quick check", "kind": "choice", "prompt": "What do the counts 42 : 40 : 9 : 9 suggest?", "options": [["The genes are linked", ""], ["The genes assort independently", "That would give about 25 of each class."], ["One gene masks the other", "That is epistasis, which changes phenotypes, not the recombinant/non-recombinant pattern."]], "answer": 0, "why": "Far more non-recombinant than recombinant offspring means the genes are linked, with some crossing over.", "hints": ["Compare the counts with 25 each."]},
      {"label": "Quick check", "kind": "number", "prompt": "A test cross gives 38 AaBb, 36 aabb, 4 Aabb and 2 aaBb offspring. What percentage of the offspring are recombinants? Give your answer to 1 decimal place.", "answer": 7.5, "unit": "%", "why": "Recombinants: 4 + 2 = 6. Total: 38 + 36 + 4 + 2 = 80. ⟦6|80⟧ × 100% = 7.5%.", "hints": ["Add the recombinant classes, divide by the total number of offspring, then multiply by 100."], "numberFeedback": {"6": "That is the number of recombinants. Divide by the total (80) and multiply by 100.", "92.5": "That is the percentage of non-recombinant offspring (AaBb and aabb).", "0.075": "That is the answer as a fraction. Multiply by 100 to give a percentage."}},
      {"label": "Try this question", "kind": "number", "prompt": "An AaBb × aabb test cross, with the genes linked, gives 88 AaBb, 84 aabb, 15 Aabb and 13 aaBb offspring. What percentage of the offspring are recombinants?", "answer": 14, "why": "⟦15 + 13|200⟧ × 100% = 14%.", "hints": ["Recombinants are Aabb and aaBb. Divide by the total and × 100."], "unit": "%", "numberFeedback": {"28": "That is the number of recombinants. Divide by the total (200) and × 100.", "86": "That is the percentage of non-recombinant offspring (AaBb and aabb).", "13": "Add both recombinant classes: 15 + 13."}, "worked": ["The non-recombinant classes are the two largest: AaBb (88) and aabb (84).", "Recombinant classes are Aabb (15) and aaBb (13).", "Recombinants: 15 + 13 = 28.", "Total: 88 + 84 + 15 + 13 = 200.", "So ⟦28|200⟧ × 100% = 14%."]},
      {"label": "Try another", "kind": "number", "prompt": "An AaBb × aabb test cross gives 41 AaBb, 43 aabb, 9 Aabb and 7 aaBb offspring. What percentage are recombinants?", "answer": 16, "why": "⟦9 + 7|100⟧ × 100% = 16%.", "hints": ["Add Aabb and aaBb, then divide by the total."], "unit": "%", "numberFeedback": {"84": "That is the percentage of non-recombinant offspring."}}
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"A parent is AaBb, with A and B on one chromosome and a and b on the other. Which gametes have recombinant allele combinations?", options:["Ab and aB", "AB and ab", "AB and Ab"], answer:0, hints:["Compare each pair of alleles with the two original chromosomes."], why:"Ab and aB combine alleles that were on different homologues in this parent."},
      {kind:"number", prompt:"An AaBb × aabb test cross gives 45 AaBb, 43 aabb, 7 Aabb and 5 aaBb offspring. The genes are linked. Calculate the percentage of recombinant offspring.", answer:12, unit:"%", hints:["Add the recombinant classes and divide by the total."], why:"There are 7 + 5 = 12 recombinants out of 100 offspring, so 12%."},
      {kind:"writing", hints:["Compare the non-recombinant and recombinant classes and consider crossing over."], prompt:"Explain why observing all four offspring classes in that test cross does not rule out linkage.", points:["Crossing over between linked loci can produce recombinant gametes.","The two non-recombinant classes are much more frequent than the two recombinant classes, consistent with linkage.","Counts are subject to chance; a statistical comparison can assess evidence against independent assortment."]}
    ], catchup:"a7-linkage", specification:"3.7.1", schemaVersion:1
  },
  a7speciation: {
    id:"a7speciation", title:"Speciation and genetic drift", topics:["a7"], papers:["p2","p3"],
    principle:
      "When gene flow between populations stops, they can change separately until they can no longer interbreed to produce fertile offspring: a new species.",
    keyFigure: 0,
    stepFigures: [null, 0, null, 1, null],
    stepPhotos: {2: "galapagos-mockingbirds", 4: "elephant-seals"},
    stepHeadings: [
      "",
      "Gene flow",
      "Allopatric speciation",
      "Sympatric speciation",
      "Genetic drift",
    ],
    model: [
      "",
      "Within a population, interbreeding mixes alleles: gene flow. If a barrier stops gene flow, the populations can become genetically different.",
      "When a geographical barrier separates populations, each is exposed to different conditions. Different mutations arise and different alleles are selected. Over time they may become unable to interbreed.",
      "Speciation can also happen in the same area, if something stops interbreeding: for example, mating at different times or with different courtship.",
      "In small populations, allele frequencies can change by chance: genetic drift. Some alleles may be lost or become common regardless of any advantage.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is a species?", "options": [["Organisms that can interbreed to produce fertile offspring", ""], ["All the organisms in one habitat", "That is a community."], ["Organisms that look similar", "Looking similar is not enough."], ["Organisms that can interbreed to produce offspring", "Producing offspring is not enough. The offspring must also be able to breed."]], "answer": 0, "why": "Members of a species can interbreed to produce fertile offspring.", "hints": ["Think about fertile offspring."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A river splits a population in two. What is directly reduced?", "options": [["Gene flow between the two groups", ""], ["Mutation", "Mutation still happens in each group."], ["The number of species", "Splitting does not instantly make a new species."]], "answer": 0, "why": "The groups can no longer interbreed, so alleles no longer mix between them.", "hints": ["What can the groups no longer do?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do separated populations become genetically different?", "options": [["Different mutations and different selection pressures in each place", ""], ["They both experience the same selection", "Different places usually mean different selection pressures."], ["They stop reproducing", "They keep reproducing, but separately."], ["They mutate in the same way in both places", "Mutations are random, so the two populations gain different alleles."]], "answer": 0, "why": "Separate mutations and different selection change allele frequencies differently.", "hints": ["Are the two environments the same?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which could cause sympatric speciation?", "options": [["Two groups start mating in different seasons", ""], ["A mountain range separates two groups", "A geographical barrier gives allopatric speciation."], ["The population grows larger", "Size alone does not stop interbreeding."]], "answer": 0, "why": "Breeding at different times stops gene flow without any physical barrier.", "hints": ["Same place, no barrier."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does genetic drift have a bigger effect in small populations?", "options": [["Chance events change a larger share of the alleles", ""], ["Small populations have more mutations", "Mutation rate does not depend on population size."], ["Selection is stronger in small populations", "Drift is chance, not selection."], ["Small populations have no selection", "Selection still acts in small populations. The difference is the effect of chance."]], "answer": 0, "why": "In a small population, chance survival or reproduction of a few individuals changes allele frequencies a lot.", "hints": ["Think of tossing a coin 4 times, not 400."]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"After a river separates a population, which process is directly reduced?", options:["Gene flow between the two populations", "Mutation within each population", "Reproduction within each population"], answer:0, hints:["Consider movement of alleles between the two sides."], why:"A barrier can prevent interbreeding between sides, reducing gene flow; mutation and reproduction can continue within each side."},
      {kind:"choice", prompt:"A few birds colonise an island. A neutral allele rare on the mainland is common among the founders. Which process best explains this initial difference?", options:["Founder effect: the small sample carried a different allele frequency by chance", "Directional selection must have favoured the allele", "The island caused the birds to mutate because they needed the allele"], answer:0, hints:["The allele is neutral and the founders are a small sample."], why:"By chance, the founders can carry a different allele frequency from the source population; this is a form of genetic drift."},
      {kind:"writing", hints:["Consider gene flow, divergence and the development of reproductive isolation."], prompt:"Two insect populations in the same woodland begin mating on different host plants. Explain how this could eventually lead to speciation.", points:["Mating on different hosts can reduce gene flow despite the shared geographical area.","Mutation, selection and/or drift can cause allele frequencies to diverge.","Reproductive isolation may develop so that they cannot interbreed to produce fertile offspring; this outcome is not inevitable."]}
    ], catchup:"a7-speciation", specification:"3.7.3", schemaVersion:1
  },
  a7succession: {
    id:"a7succession", title:"Succession", topics:["a7"], papers:["p2","p3"],
    principle:
      "During succession, organisms can change the conditions so other species can establish. Biodiversity often increases as new habitats develop. The resulting community depends on local conditions.",
    keyFigure: 0,
    stepFigures: [null, null, 0, 1, null],
    stepPhotos: {1: "lichen-granite", 4: "heather-heathland"},
    stepHeadings: [
      "",
      "Pioneer species",
      "Changing the conditions",
      "Towards a climax community",
      "Stopping succession",
    ],
    model: [
      "",
      "Succession on bare rock starts with pioneer species, such as lichens. They can survive harsh conditions with no soil.",
      "As pioneers die and decompose, organic material mixes with weathered rock. The developing soil retains water and mineral ions, allowing other plants to establish.",
      "As soil deepens, taller plants may establish and shade smaller plants. A relatively stable community can develop under the local conditions. Woodland is one possible outcome.",
      "Grazing, mowing or burning can limit the establishment of taller plants. Managers can use these methods to maintain a habitat, such as heathland or grassland.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which is an abiotic factor?", "options": [["Soil depth", ""], ["Competition", "Competition involves organisms, so it is biotic."], ["Grazing", "Grazing involves animals, so it is biotic."]], "answer": 0, "why": "Soil depth is a non-living condition.", "hints": ["Abiotic means non-living."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why can lichens grow on bare rock when trees cannot?", "options": [["They survive with no soil and little water", ""], ["They need deep soil", "Bare rock has no soil."], ["They have deep roots", "Lichens have no roots."]], "answer": 0, "why": "Pioneers are adapted to harsh conditions.", "hints": ["What is missing on bare rock?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "How can pioneer species help larger plants establish?", "options": [["Their remains add organic matter to the developing soil", ""], ["They provide shade for seeds", "On bare rock, the key change in this example is soil formation."], ["They eat competitors", "Here, the pioneers help change the growing conditions."]], "answer": 0, "why": "Organic matter mixes with weathered rock. The developing soil retains water and mineral ions.", "hints": ["What do pioneers add to the surface when they decompose?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What can allow biodiversity to increase as a bare-rock site develops?", "options": [["The site develops a wider range of habitats", ""], ["One species out-competes all the others", "If only one species remains, species richness falls."], ["The site loses all the resources used by earlier species", "Losing resources can prevent the species that depend on them from surviving."]], "answer": 0, "why": "Developing soil and varied vegetation can provide resources for more species. The outcome depends on the site.", "hints": ["Think about what different species need to survive."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A manager cuts shrubs from grassland each year. What is the aim?", "options": [["To limit woody growth and maintain grassland", ""], ["To speed up succession to woodland", "Cutting shrubs holds succession back."], ["To increase soil depth", "Cutting shrubs does not deepen soil."]], "answer": 0, "why": "Removing shrubs can maintain the open conditions that grassland species need.", "hints": ["How could taller shrubs affect plant growth near the ground?"]},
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
    principle:
      "Each parent passes on one allele of a gene in each gamete. Combine one gamete from each parent to predict the offspring.",
    keyFigure: "mono/0",
    stepFigures: [null, "mono/0", null, null, "mono/1", null, "mono/2", "mono/3", null, null, 1],
    stepHeadings: [
      "",
      "Genes and alleles",
      "Genotype and phenotype",
      "Dominant and recessive",
      "Gametes",
      "Build the Punnett square",
      "Read the genotypes",
      "Read the phenotypes",
      "From fractions to numbers",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "A gene sits at a fixed position on a chromosome, its locus. Alleles are different versions of the same gene. Diploid organisms have two alleles of each gene, one on each chromosome of a homologous pair.",
      "The genotype is the alleles an organism has, such as Tt. The phenotype is its characteristics, such as tall, which come from the genotype and the environment.",
      "A dominant allele (T) is expressed whenever it is present. A recessive allele (t) is expressed only with no dominant allele: tt. TT and tt are homozygous; Tt is heterozygous.",
      "Each gamete gets one allele of the gene. A Tt parent makes T and t gametes in equal numbers. A tt parent makes only t gametes.",
      "To predict the offspring, write one parent's gametes along the top of a square and the other parent's down the side. Each box joins one allele from its column with one allele from its row, so it shows an offspring genotype. Write the capital letter first. The colours match the legend: dominant T is teal and recessive t is orange.",
      "Count the boxes. Tt × Tt gives TT, Tt, Tt and tt, so the genotype ratio is 1 TT : 2 Tt : 1 tt. The four boxes are equally likely, so each is ¼ of the offspring. A genotype that fills two boxes has probability ½.",
      "T is dominant, so TT and Tt are both tall. Only tt is dwarf. Three of the four boxes are tall and one is dwarf: a phenotype ratio of 3 tall : 1 dwarf. The probability of tall is ¾ and the probability of dwarf is ¼.",
      "Multiply the fraction by the number of offspring: expected number = fraction × total. Real counts vary from the expected number because fertilisation is random, so expected numbers are predictions, not guarantees.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is a gene?", "options": [["A section of DNA that codes for a polypeptide", ""], ["A whole chromosome", "A chromosome carries many genes."], ["A characteristic, such as height", "That is a phenotype."], ["A section of RNA that codes for a protein", "A gene is a section of DNA, not RNA."]], "answer": 0, "why": "A gene is a base sequence of DNA that codes for a polypeptide (or functional RNA).", "hints": ["Think DNA and proteins."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What are alleles?", "options": [["Different versions of the same gene", ""], ["Two different genes", "Alleles are versions of one gene."], ["The two chromosomes of a pair", "Those are homologous chromosomes."]], "answer": 0, "why": "Alleles are different versions of one gene, at the same locus.", "hints": ["Look at T and t in the diagram."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is a phenotype?", "options": [["Tt", "That is a genotype."], ["Tall", ""], ["T", "That is an allele."]], "answer": 1, "why": "Tall is a characteristic, so it is a phenotype.", "hints": ["A phenotype is something you can observe."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A plant is Tt. Which describes it?", "options": [["Homozygous dominant", "That would be TT."], ["Heterozygous and tall", ""], ["Homozygous recessive and dwarf", "That would be tt."]], "answer": 1, "why": "Tt has two different alleles (heterozygous), and T is dominant, so it is tall.", "hints": ["Are the two alleles the same or different?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which gametes can a Tt parent make?", "options": [["T and t, in equal numbers", ""], ["Tt", "A gamete carries one allele, not two."], ["T only", "Tt also has a t allele to pass on."]], "answer": 0, "why": "The parent has one T and one t allele. Each gamete gets one of them, so half carry T and half carry t.", "hints": ["A gamete carries one allele of the gene."]},
      {"label": "Quick check", "kind": "square", "prompt": "Build the Punnett square for Tt × Tt. Press each box to choose its genotype.", "genes": ["Tt"], "top": ["T", "t"], "side": ["T", "t"], "given": [], "why": "Each box joins the allele from its column with the allele from its row: TT, Tt, Tt and tt.", "hints": ["Take one allele from the column and one from the row. Put the capital letter first."]},
      {"label": "Quick check", "kind": "number", "prompt": "In the square, what proportion of the offspring are heterozygous (Tt)? Give your answer as a decimal.", "answer": 0.5, "unit": "decimal", "why": "Tt appears in two of the four boxes: ⟦2|4⟧ = ½ = 0.5.", "hints": ["Count the boxes that show Tt."], "numberFeedback": {"0.25": "That is one box. How many boxes show one T and one t?", "0.75": "That is the fraction with at least one T (TT or Tt). Heterozygous means Tt only."}},
      {"label": "Quick check", "kind": "number", "prompt": "What proportion of the offspring are tall? Give your answer as a decimal.", "answer": 0.75, "unit": "decimal", "why": "TT and Tt are both tall: 3 of the 4 boxes, so ¾ = 0.75.", "hints": ["T is dominant, so tall is TT or Tt. Count those boxes."], "numberFeedback": {"0.25": "That is the dwarf fraction (tt). Which boxes have at least one dominant T?", "0.5": "That is the heterozygous fraction. Tall is TT as well as Tt."}},
      {"label": "Quick check", "kind": "number", "prompt": "Two Tt plants are crossed and produce 80 offspring. How many are expected to be dwarf?", "answer": 20, "why": "Dwarf is tt, 1 of the 4 boxes: ¼ × 80 = 20.", "hints": ["Find the fraction that are dwarf first, then multiply by 80."], "numberFeedback": {"60": "That is the number expected to be tall (¾ × 80). Dwarf is tt, ¼ of the offspring.", "0.25": "That is the fraction. The question asks for a number of offspring, so multiply by 80."}},
      {"label": "Try this question", "kind": "number", "prompt": "A heterozygous tall plant (Tt) is crossed with a dwarf plant (tt). What proportion of the offspring are expected to be dwarf? Give your answer as a decimal.", "answer": 0.5, "why": "Tt gives T or t; tt gives t. Offspring: Tt, Tt, tt, tt, so half are dwarf.", "hints": ["Write the gametes of each parent, then a Punnett square."], "unit": "decimal", "numberFeedback": {"0.25": "That is the answer for Tt × Tt. Here one parent is tt, so it only gives t.", "0.75": "That is the tall fraction for Tt × Tt."}, "worked": ["Gametes from Tt: T and t. Gametes from tt: t only.", "Combine them: T with t gives Tt; t with t gives tt.", "Half the offspring are Tt (tall) and half are tt (dwarf).", "Fraction dwarf = ½ = 0.5."]},
      {"label": "Try another", "kind": "number", "prompt": "Two Tt plants are crossed and produce 200 offspring. How many are expected to be tall?", "answer": 150, "why": "Tt × Tt gives 3 tall : 1 dwarf, so ¾ × 200 = 150.", "hints": ["Tall is TT or Tt: 3 of the 4 boxes."], "numberFeedback": {"50": "That is the dwarf (tt) number. Tall is ¾.", "100": "Tall includes TT and both Tt boxes: ¾."}},
    ],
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
      "In this animal, gene E codes for an enzyme that makes pigment. ee makes no enzyme, so no pigment: the animal is white. Gene B sets the pigment colour: B_ is black and bb is brown. B_ means BB or Bb: the dash stands for either allele.",
      "EeBb × EeBb gives the usual four classes out of 16: 9 E_B_, 3 E_bb, 3 eeB_ and 1 eebb. The _ means either allele.",
      "Both ee classes are white, whatever gene B is, so they join together: 3 + 1 = 4. The ratio becomes 9 black : 3 brown : 4 white.",
      "Sometimes a dominant allele masks the other gene. If any W makes a squash white, W_Y_ and W_yy are both white: 9 + 3 = 12. The ratio becomes 12 white : 3 yellow : 1 green.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "EeBb × EeBb, with unlinked genes and complete dominance. What is the phenotype ratio if the genes act separately?", "options": [["9 : 3 : 3 : 1", ""], ["1 : 1 : 1 : 1", "That is a test-cross ratio."], ["3 : 1", "That is a monohybrid ratio."], ["1 : 2 : 1", "1 : 2 : 1 is the genotype ratio for one gene, not the phenotype ratio for two genes."]], "answer": 0, "why": "Two double heterozygotes give 9 : 3 : 3 : 1.", "hints": ["This is a standard dihybrid cross."]},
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
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "Now use the critical value to reach a conclusion.",
      "The same method, with different numbers.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Tt × Tt with complete dominance. What phenotype ratio do you expect?", "options": [["1 : 1", "That is a test cross, Tt × tt."], ["3 : 1", ""], ["1 : 2 : 1", "That is the genotype ratio, not the phenotype ratio."]], "answer": 1, "why": "3 dominant : 1 recessive.", "hints": ["How many of the 4 boxes show the dominant phenotype?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does the chi-squared test compare?", "options": [["Two means", "That is a t-test."], ["Observed and expected counts", ""], ["Two variables that may be correlated", "That is a correlation test."]], "answer": 1, "why": "Chi-squared compares observed counts with the counts expected from a ratio.", "hints": ["Look at the two columns in the table."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is a correct null hypothesis for this cross?", "options": [["There is no significant difference between the observed and expected numbers", ""], ["The observed numbers are different from 3 : 1", "A null hypothesis says there is no significant difference."], ["The tall allele is dominant", "That is a fact about the alleles, not a null hypothesis."]], "answer": 0, "why": "The null hypothesis is always ‘no significant difference’.", "hints": ["A null hypothesis says there is ‘no …’."]},
      {"label": "Quick check", "kind": "number", "prompt": "A 1 : 1 ratio is expected in 60 offspring. What is the expected count for each class?", "answer": 30, "why": "60 × ½ = 30 in each class.", "hints": ["Multiply the total by the fraction for each class."], "numberFeedback": {"60": "That is the total. Each class is half of it.", "0.5": "That is the fraction. Multiply it by 60."}},
      {"label": "Quick check", "kind": "number", "prompt": "Second class: O = 12 and E = 10. What is ⟦(O − E)²|E⟧?", "answer": 0.4, "why": "⟦(12 − 10)²|10⟧ = ⟦4|10⟧ = 0.4.", "hints": ["Subtract, square, then divide by E."], "numberFeedback": {"0.2": "Square the difference first: (12 − 10)² = 4.", "4": "Now divide by E: ⟦4|10⟧.", "0.33": "Divide by E (10), not by O (12)."}},
      {"label": "Quick check", "kind": "number", "prompt": "A 9 : 3 : 3 : 1 cross has 4 classes. How many degrees of freedom?", "answer": 3, "why": "4 − 1 = 3.", "hints": ["Classes − 1."], "numberFeedback": {"4": "Take away 1: 4 − 1.", "16": "Count the classes (4), not the boxes."}},
      {"label": "Quick check", "kind": "choice", "prompt": "χ² = 0.53. The critical value (1 degree of freedom, p = 0.05) is 3.84. What do you conclude?", "options": [["The difference is significant", "0.53 is smaller than 3.84, so the difference is not significant."], ["The difference is not significant and is due to chance", ""], ["The 3 : 1 ratio has been proved", "A statistical test cannot prove a ratio. It only shows the difference is likely due to chance."]], "answer": 1, "why": "0.53 < 3.84, so accept the null hypothesis: the difference is due to chance.", "hints": ["Is 0.53 bigger or smaller than 3.84?"]},
      {"label": "Try this question", "kind": "number", "prompt": "A 3 : 1 ratio is expected. A cross gives 84 tall and 16 dwarf plants. Calculate χ². Give your answer to 2 decimal places.", "answer": 4.32, "why": "Expected 75 and 25. (84 − 75)² ÷ 75 = 1.08 and (16 − 25)² ÷ 25 = 3.24. χ² = 4.32.", "hints": ["First find the expected counts from the 100 plants."], "numberFeedback": {"1.08": "That is only the tall class. Add the dwarf class (3.24).", "3.24": "That is only the dwarf class. Add the tall class (1.08).", "0": "Use the expected counts 75 and 25, not the ratio."}, "worked": ["Total = 84 + 16 = 100.", "Expected: 100 × ¾ = 75 tall and 100 × ¼ = 25 dwarf.", "Tall: ⟦(84 − 75)²|75⟧ = ⟦81|75⟧ = 1.08.", "Dwarf: ⟦(16 − 25)²|25⟧ = ⟦81|25⟧ = 3.24.", "χ² = 1.08 + 3.24 = 4.32."]},
      {"label": "Try this question", "kind": "choice", "prompt": "χ² = 4.32 with 1 degree of freedom. The critical value at p = 0.05 is 3.84. What do you conclude?", "options": [["The difference is not significant and is due to chance", "4.32 is bigger than 3.84, so the difference is significant."], ["The difference is significant, so reject the null hypothesis", ""], ["The 3 : 1 ratio is proved wrong", "A significant result suggests the ratio does not fit, but statistics never prove it."]], "answer": 1, "why": "4.32 > 3.84, so the difference is significant: it is unlikely to be due to chance.", "hints": ["Is 4.32 bigger or smaller than 3.84?"]},
      {"label": "Try another", "kind": "number", "prompt": "A 1 : 1 ratio is expected in 60 offspring. The counts are 36 and 24. Calculate χ².", "answer": 2.4, "why": "Expected 30 and 30. ⟦36|30⟧ + ⟦36|30⟧ = 1.2 + 1.2 = 2.4.", "hints": ["Expected counts: 60 × ½."], "numberFeedback": {"1.2": "That is one class. Add the other: 1.2 + 1.2."}},
    ],
    tasks:[
      {kind:"number", guided:true, prompt:"A 3:1 model predicts counts in a sample of 120. How many are expected in the smaller class?", answer:30, unit:"offspring", hints:["The smaller class is one quarter of the total."], why:"¼ × 120 = 30."},
      {kind:"choice", prompt:"A test gives χ² = 5.1 with 1 degree of freedom. The 5% critical value is 3.84. What is the appropriate conclusion?", options:["Reject the stated null hypothesis at the 5% level", "Accept the null hypothesis as proved", "Do not reject the null because 5.1 is greater than 3.84"], answer:0, hints:["Compare the statistic with the upper-tail critical value."], why:"5.1 exceeds 3.84, so the result is in the rejection region at the 5% level."},
      {kind:"writing", hints:["Compare the statistic with the critical value, then consider what a non-significant result means."], prompt:"A test gives χ² = 1.2, below the 5% critical value. Explain what can and cannot be concluded about the proposed genetic ratio.", points:["Do not reject the null hypothesis at the 5% level.","The difference between observed and expected counts is not statistically significant at this threshold.","The result does not prove that the proposed ratio is correct."]}
    ], catchup:"a7-chisq", specification:"3.7.1", schemaVersion:1
  },
  a7ecosystem: {
    id:"a7ecosystem", title:"Populations and niches", topics:["a7"], papers:["p2","p3"],
    principle:
      "A population is one species in a habitat; a community is all the populations. Each species occupies a niche, and its population size depends on biotic and abiotic factors.",
    keyFigure: 0,
    stepFigures: [null, 0, null, null],
    stepHeadings: [
      "",
      "Populations and communities",
      "Niches",
      "What limits a population",
    ],
    model: [
      "",
      "A population is all the organisms of one species in a habitat. A community is all the populations of different species in that habitat. An ecosystem is the community plus the non-living conditions.",
      "A niche is the role of a species in its habitat: what it eats, where it lives and how it interacts. Two species cannot share exactly the same niche for long.",
      "Population size depends on abiotic factors, such as temperature, light and water, and biotic factors, such as competition, predation and disease. The carrying capacity is the largest population a habitat can support.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which is a living (biotic) factor?", "options": [["Competition for food", ""], ["Temperature", "Temperature is non-living (abiotic)."], ["Soil pH", "Soil pH is non-living (abiotic)."]], "answer": 0, "why": "Competition involves other organisms, so it is biotic.", "hints": ["Biotic means living."]},
      {"label": "Quick check", "kind": "choice", "prompt": "All the organisms of every species in a pond are a…", "options": [["Community", ""], ["Population", "A population is one species only."], ["Ecosystem", "An ecosystem also includes the non-living conditions."]], "answer": 0, "why": "All the populations together form the community.", "hints": ["More than one species."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two bird species feed in the same tree, one on insects high up and one on seeds near the ground. Why can they coexist?", "options": [["They occupy different niches", ""], ["They are the same species", "They are different species."], ["They do not need food", "Both need food; they use different food."]], "answer": 0, "why": "Different food and feeding places mean different niches, so they compete less.", "hints": ["Do they use the same resources?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A drought reduces the food available to a herbivore. What is most likely?", "options": [["Its population falls towards a lower carrying capacity", ""], ["Its population rises", "Less food supports fewer individuals."], ["Its niche disappears", "It still has a niche; less food lowers the population it can support."]], "answer": 0, "why": "Less food lowers the carrying capacity, so the population falls.", "hints": ["Food limits how many can survive."]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"Which describes the community in a pond?", options:["All populations of different species in the pond", "Only the water, light and temperature", "All individuals of one fish species"], answer:0, hints:["A community includes living populations of more than one species."], why:"The community comprises the populations of different species; adding the non-living environment describes the ecosystem."},
      {kind:"writing", hints:["Compare where the species feed and the resources they use."], prompt:"Two bird species use the same woodland. One feeds on insects high in the canopy and the other feeds mostly on seeds on the ground. Explain how they may coexist.", points:["The species use different food and feeding locations, so their niches differ.","Reduced overlap can reduce interspecific competition for limiting resources.","Coexistence also depends on other conditions and interactions."]},
      {kind:"choice", prompt:"A prolonged drought reduces the food available to a herbivore population. Which prediction is best supported?", options:["The carrying capacity may fall as resources become limiting", "The carrying capacity must remain constant", "Every individual immediately changes its genotype"], answer:0, hints:["Can the environment sustain as many herbivores with less food?"], why:"Reduced food can lower the population size that can be sustained; the outcome depends on the wider environment."}
    ], catchup:"a7-ecosys", specification:"3.7.4", schemaVersion:1
  },
  a7niche: {
    id:"a7niche", title:"Niche overlap and coexistence", topics:["a7"], papers:["p2","p3"],
    principle:
      "Species with similar niches compete for the same limiting resource. Where their niches differ, competition is weaker and the species can coexist in one habitat.",
    keyFigure: 0,
    stepFigures: [null, null, null, null, null],
    stepHeadings: [
      "",
      "Niche overlap and competition",
      "Competitive exclusion",
      "How species coexist",
      "Explain coexistence",
    ],
    model: [
      "",
      "Two species whose niches overlap use some of the same resources, such as food, light or nesting sites. If that resource is in short supply, each species reduces what is left for the other. This is interspecific competition. Fewer individuals of each species survive and reproduce, and the greater the overlap, the stronger the competition.",
      "In the 1930s Gause grew two species of Paramecium on a limited supply of bacteria. Each species grew well on its own. When they were grown together, one species was less successful at getting the bacteria. Fewer of its cells survived and reproduced, and its population fell until it died out in the culture. This outcome is called competitive exclusion. (The name is not in the AQA specification, but it explains why species with the same niche cannot coexist for long.) The culture was a simple laboratory system, so wild populations also depend on other factors.",
      "Species coexist when their niches differ enough to reduce competition. They may feed in different places. Robins feed mostly on or near the ground, but blue tits feed mostly in the branches. They may use different food. Kestrels mainly take small mammals such as voles, but buzzards also take larger prey such as rabbits. They may use the same resource at different times. Bluebells grow and flower in early spring, before the leaves of the trees above open fully and shade the woodland floor.",
      "To explain how two species coexist, name the resource they share, say how their use of it differs, and then say what this does to competition. Because they compete less, each species can still obtain enough of the resource to survive and reproduce, so both populations persist.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is an ecological niche?", "options": [["How a species uses resources and interacts with its environment", ""], ["The place where a species lives", "That is its habitat. A niche describes how it lives, not only where."], ["All the species that live in one area", "That is a community."], ["The largest population a habitat can support", "That is the carrying capacity."]], "answer": 0, "why": "A niche is the role of a species in its habitat, shaped by its adaptations to biotic and abiotic conditions.", "hints": ["Habitat is where; niche is how."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two finch species eat the same seeds, and the seeds are in short supply. What is the effect on each population?", "options": [["Each finds more seeds, so more survive and breed", "Sharing a limited resource leaves less for each."], ["Neither is affected, because they are different species", "Different species still compete if they use the same limited resource."], ["Each finds fewer seeds, so fewer survive and breed", ""], ["Both species evolve different beaks at once", "Evolution takes many generations and does not happen to individuals."]], "answer": 2, "why": "A shared, limited resource leaves less for each species, so survival and reproduction fall.", "hints": ["What happens to the amount of food available to each species?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two Paramecium species grown separately both thrived on bacteria. Grown together, one died out. Why?", "options": [["The two species fed on each other", "Neither species was eating the other; both ate the bacteria."], ["The bacteria were poisonous to one species", "Both species grew well on the bacteria when grown separately."], ["That species could not reproduce at all", "It reproduced when it was grown alone."], ["It was less successful at getting the limited food", ""]], "answer": 3, "why": "The less successful competitor obtained less of the limited bacteria, so fewer cells survived and reproduced.", "hints": ["Both species wanted the same limited resource."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Kestrels mainly take small mammals. Buzzards also take larger prey. How does this help the two species to coexist?", "options": [["Their niches overlap less, so there is less competition for the same food", ""], ["Kestrels and buzzards belong to the same species", "They are different species."], ["Both species use exactly the same food, so each takes half", "If the food were identical, competition would be strong."], ["Buzzards are larger, so they are never short of food", "Any species can be limited by food."]], "answer": 0, "why": "Using different prey reduces niche overlap, so each species competes less for the same food.", "hints": ["Think about what each species eats."]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"Two species depend on the same food in a stable habitat, and the food is in short supply. One species gets enough to reproduce and the other does not. Over many generations, what is the most likely outcome?", options:["Both populations settle at the same size", "The species with less food declines and may die out locally", "Both populations increase because competition adds more food", "The species with more food becomes a different species at once"], answer:1, hints:["Which species survives and reproduces more?"], why:"The species that obtains less of the limited food has fewer survivors and fewer offspring, so its population falls and may disappear from the habitat."},
      {kind:"writing", hints:["Name the resource, the difference in how it is used, and the effect on competition."], prompt:"Robins and blue tits live in the same woodland and both eat insects. Explain how they can coexist.", points:["They feed in different places: robins mostly on or near the ground and blue tits mostly in the branches, so their niches overlap less.","Less niche overlap means less interspecific competition for the same food.","With less competition, each species can still obtain enough food to survive and reproduce, so both populations persist."]},
      {kind:"choice", prompt:"Bluebells flower in early spring, before the leaves of the trees above them open fully. Which statement best explains how this helps both to coexist?", options:["Trees do not photosynthesise in spring", "Bluebells photosynthesise mostly before the canopy shades the ground, so they compete less for light", "Bluebells do not need light to grow", "Bluebells feed on the trees' leaves"], answer:1, hints:["The two plants use the same resource at different times."], why:"Bluebells use the light before the canopy closes, so their use of light overlaps less with the trees' use of it. This reduces competition for light."}
    ], catchup:"a7-niche", specification:"3.7.4", schemaVersion:1
  },
  a7capacity: {
    id:"a7capacity", title:"Carrying capacity and population size", topics:["a7"], papers:["p2","p3"],
    principle:
      "A population cannot keep growing for ever. It levels off around the carrying capacity, which is set by abiotic factors and by competition and predation.",
    keyFigure: 0,
    stepFigures: [null, null, null, null, null],
    stepHeadings: [
      "",
      "Carrying capacity",
      "What sets the carrying capacity",
      "Name the limiting factor",
      "Competition and distribution",
    ],
    model: [
      "",
      "A small population in a new environment grows slowly at first, because there are few individuals to reproduce. Growth then speeds up as numbers rise. As the population gets larger, resources become scarce, so more individuals die or fail to reproduce, and the population levels off. This gives an S-shaped curve. The population size that the environment can support is called the carrying capacity. Use this term: it is not the same as the largest number that has ever been recorded. Real populations usually fluctuate around the carrying capacity and do not sit exactly on it.",
      "The carrying capacity is set by abiotic factors, such as temperature, light, pH and water availability, and by biotic factors. The biotic factors are interspecific competition (between species), intraspecific competition (within a species) and predation. If a factor changes, the carrying capacity changes with it. A warmer, wetter year may increase the supply of grass, so a rabbit population can rise to a higher level.",
      "When you explain why a population stops growing, name the specific resource or factor, not just 'lack of food' or 'lack of resources'. A yeast culture in a closed flask stops growing when the glucose concentration falls or the oxygen concentration falls, or when the ethanol concentration rises to a level that harms the cells. Then say what happens to the individuals: fewer survive and reproduce, so deaths are equal to births and the population stops growing.",
      "Competition from another species can also decide where a species lives. On a rocky shore, one barnacle species lives lower down, where it is covered by water for longer, and a second species lives higher up. In the lower zone the first species outcompetes the second, which is the poorer competitor for space. In the upper zone the first species dries out when the tide is out, so it cannot survive there. This example is not named in the specification, but it shows that both an abiotic factor (drying out) and a biotic factor (competition) can limit where a species lives.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is meant by the carrying capacity of an environment?", "options": [["The population size that the environment can support", ""], ["The largest population ever recorded there", "A population can exceed its carrying capacity for a short time and then fall."], ["The number of different species in the environment", "That is species richness."], ["The total mass of food in the environment", "Food is one factor, but the carrying capacity is a population size."]], "answer": 0, "why": "The carrying capacity is the population size that the environment can support.", "hints": ["It is a population size, set by the environment."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A population grows slowly, then rapidly, then levels off. Why does it level off?", "options": [["More individuals are born as the population gets larger, without limit", "Births do not rise without limit when resources are scarce."], ["Resources become scarce, so more individuals die or fail to reproduce", ""], ["Individuals stop competing with each other", "Competition increases as the population gets larger."], ["The environment stops changing", "The environment is limiting the population, not standing still."]], "answer": 1, "why": "As numbers rise, competition for a limited resource increases. Fewer individuals survive and reproduce, so growth stops.", "hints": ["What happens to the share of each resource as numbers rise?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which is an abiotic factor that could limit a population?", "options": [["Predation by foxes", "Predation is a biotic factor."], ["Competition for food with another species", "Competition is a biotic factor."], ["Temperature", ""], ["Disease caused by a virus", "Disease is caused by another organism, so it is biotic."]], "answer": 2, "why": "Abiotic factors are non-living, such as temperature, light, pH and water availability.", "hints": ["Abiotic means non-living."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Yeast in a closed flask stops growing. Which explanation names a specific factor?", "options": [["There is a lack of food", "This does not name which food or substance."], ["The glucose concentration falls, so fewer cells can respire and reproduce", ""], ["There are not enough resources", "This is too vague. Name the resource."], ["The yeast cells have used up the environment", "This does not name a factor."]], "answer": 1, "why": "Name the factor that changes (such as glucose or oxygen concentration), then say what happens to survival or reproduction.", "hints": ["Name the substance that falls or rises."]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"A population of rabbits on an island rises, then stays near 500 for many years. Which statement describes this best?", options:["The island's carrying capacity is about 500 rabbits", "The island can support only 500 rabbits at any time and never more", "The rabbits have stopped reproducing", "There is no competition between the rabbits"], answer:0, hints:["The population levels off near the size the environment can support."], why:"The carrying capacity is the population size that the environment can support. Real populations fluctuate around it, so the island does not hold exactly 500 at every moment."},
      {kind:"writing", hints:["Name the resource, say what happens to the rabbits, then link births and deaths."], prompt:"The rabbit population on the island levels off at about 500. Explain why the population stops growing.", points:["As the population rises, intraspecific competition for a named resource such as grass increases.","Fewer rabbits obtain enough grass, so more die or fail to reproduce.","When deaths equal births, the population stops growing and stays around the carrying capacity."]},
      {kind:"choice", prompt:"In one year the rainfall is higher and more grass grows on the island. What is the most likely effect on the rabbit population?", options:["The carrying capacity rises, so the population can increase", "The carrying capacity falls, because there are more rabbits", "The carrying capacity stays the same, whatever the grass supply", "The rabbits compete less, so they stop reproducing"], answer:0, hints:["More grass means the environment can support more rabbits."], why:"An abiotic change (more rainfall) increases the food supply, so the environment can support more rabbits and the carrying capacity rises."}
    ], catchup:"a7-capacity", specification:"3.7.4", schemaVersion:1
  },
  a7interact: {
    id:"a7interact", title:"Competition and predation", topics:["a7"], papers:["p2","p3"],
    principle:
      "Competition and predation change survival and reproduction, so they change population sizes. Predator numbers rise and fall after prey numbers.",
    keyFigure: 1,
    stepFigures: [null, null, null, 0],
    stepHeadings: [
      "",
      "Competition",
      "The effect of competition",
      "Predator and prey cycles",
    ],
    model: [
      "",
      "Competition happens when organisms need the same limited resource. Intraspecific competition is within a species; interspecific is between species.",
      "When a competitor is removed, more resources are available, so the remaining species can survive and reproduce more, and its population may grow.",
      "When prey increase, predators have more food, so more survive and reproduce and predator numbers rise. More predators eat more prey, so prey numbers fall. Then predators fall too.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which is a biotic factor?", "options": [["Predation", ""], ["Rainfall", "Rainfall is non-living (abiotic)."], ["Light intensity", "Light is non-living (abiotic)."]], "answer": 0, "why": "Predation involves another organism, so it is biotic.", "hints": ["Biotic means living."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Two plant species compete for nitrate ions. What type of competition is this?", "options": [["Interspecific", ""], ["Intraspecific", "Intra- means within one species; these are two species."], ["Predation", "No organism is eating the other."]], "answer": 0, "why": "Two different species competing is interspecific competition.", "hints": ["Inter = between."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Plant species A is removed and species B spreads into the gap. Why?", "options": [["B gets more light, water and minerals, so more survive and reproduce", ""], ["B mutates to grow faster", "There is no need for a mutation; resources became available."], ["A was preying on B", "Plants compete; they do not prey on each other."]], "answer": 0, "why": "Less competition means more resources for B.", "hints": ["What did A use?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why does the predator peak come after the prey peak?", "options": [["Predator numbers rise only after extra food lets more survive and breed", ""], ["Predators reproduce faster than prey", "Usually the reverse; the delay comes from breeding time."], ["Prey numbers depend on predators only", "Prey numbers also depend on their own food."]], "answer": 0, "why": "Predators need time to reproduce after food increases.", "hints": ["What do predators need before they increase?"]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"In this simplified model, why can predator numbers peak after prey numbers?", options:["Predator survival and reproduction respond to increased food with a delay", "The prey population cannot reproduce until predators arrive", "The two populations must have the same size"], answer:0, hints:["Consider the time needed for predators to survive and reproduce."], why:"Predators respond to increased food availability over time, so their peak can lag behind the prey peak."},
      {kind:"writing", hints:["Consider the interaction suggested by the removal and what the experiment does not identify."], prompt:"In an experiment, removing plant species A allows plant species B to spread into the vacated area. Explain what the result suggests and give one limitation.", points:["Species A may have restricted B through interspecific competition for a limiting resource such as light or water.","The removal is consistent with competition but does not identify the limiting resource on its own.","Replicates and controls would help distinguish the effect of removal from other changes."]},
      {kind:"choice", prompt:"A crop and weeds both absorb nitrate ions from the same soil. Why can the weeds reduce crop growth?", options:["Less nitrate is available for amino acid and protein synthesis", "Nitrate is a source of light for photosynthesis", "Weeds necessarily stop all respiration in crop cells"], answer:0, hints:["Which biological molecules require nitrogen?"], why:"Less nitrate can restrict amino acid and protein synthesis, limiting growth."}
    ], catchup:"a7-interact", specification:"3.7.4", schemaVersion:1
  },
  a7conserve: {
    id:"a7conserve", title:"Conservation and management", topics:["a7"], papers:["p2","p3"],
    principle:
      "Conservation manages succession and habitats to keep biodiversity, weighing ecological benefits against costs to people.",
    keyFigure: 0,
    stepFigures: [null, 0, 1, null],
    stepPhotos: {1: "pasqueflowers", 3: "goats-on-grassland"},
    stepHeadings: [
      "",
      "Why manage succession",
      "Management methods",
      "Weighing the evidence",
    ],
    model: [
      "",
      "Some species need open habitats such as heathland or meadow. Where shrubs and trees can establish, their shade can make conditions less suitable for species that need plenty of light. Which way to manage depends on the stage the rare species need: hold succession back for open habitats, and let it continue if the species need scrub or woodland.",
      "Managers can choose grazing, mowing, coppicing or controlled burning to maintain suitable habitat. The method depends on the site and the species they want to support.",
      "Conservation has costs, such as money, jobs or land use, as well as benefits. Evidence should compare managed and unmanaged sites, with repeats, before drawing conclusions.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What is a climax community?", "options": [["A relatively stable community that can develop under local conditions", ""], ["The first species to colonise", "Those are pioneer species."], ["A community with no competition", "Competition can continue in a relatively stable community."]], "answer": 0, "why": "A climax community is relatively stable while prevailing conditions remain similar.", "hints": ["Compare a newly colonised site with a relatively stable community."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Shrubs establish in an unmanaged meadow. Why might some rare flowers decline?", "options": [["Shrubs compete with the flowers for light", ""], ["The flowers need to be eaten by more grazing animals", "Grazing can help light-demanding flowers by limiting taller growth."], ["Soil becomes too thin", "The information describes shrub establishment. Their height can reduce the light reaching flowers."]], "answer": 0, "why": "Shrubs can reduce the light reaching flowers near the ground, limiting their photosynthesis and growth.", "hints": ["What changes at ground level when taller plants establish?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which method holds back succession in grassland?", "options": [["Grazing by sheep or cattle", ""], ["Planting more trees", "That speeds up the change to woodland."], ["Stopping all management", "Then succession continues."]], "answer": 0, "why": "Grazing can limit the establishment of shrubs.", "hints": ["Which removes young shrubs?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A rare plant increases at one grazed site. What is justified?", "options": [["Grazing may help, but more sites and a comparison are needed", ""], ["Grazing definitely causes the increase", "One site cannot show cause."], ["Grazing harms the plant", "The data show an increase."]], "answer": 0, "why": "One site is weak evidence; compare with ungrazed sites and repeat.", "hints": ["How many sites were studied?"]},
    ],
    tasks:[
      {kind:"choice", guided:true, prompt:"Why might a reserve manager remove young shrubs from species-rich grassland?", options:["To maintain open conditions for grassland species", "To stop all ecological change", "To make every species use the same niche"], answer:0, hints:["Consider how shrubs affect light at ground level."], why:"Removing shrubs can maintain open, well-lit conditions required by some grassland species."},
      {kind:"writing", hints:["Consider both effects on habitat and how a comparison could test them."], prompt:"A reserve can graze a meadow or leave it unmanaged. Suggest one benefit and one possible cost of grazing, and explain what evidence would improve the decision.", points:["Grazing can limit shrubs and maintain open habitat for target species.","Excessive grazing can reduce plant cover, damage soil or disadvantage other species; grazing also has management costs.","Compare replicated monitored areas and record target species and other biodiversity over time, alongside costs."]},
      {kind:"choice", prompt:"After grazing begins, a rare plant increases at one site. Which conclusion is justified?", options:["The increase is consistent with a benefit, but comparison sites are needed to assess causation", "Grazing has been proved beneficial to all species", "The plant increased because its alleles necessarily changed"], answer:0, hints:["What other changes might have happened at the site?"], why:"A before-and-after observation at one site does not isolate grazing from other changes."}
    ], catchup:"a7-conserve", specification:"3.7.4", schemaVersion:1
  }
});

})();

// Topic 2 step-by-step Learn lessons (previously reading-only pages).
Object.assign(window.ALevelTeachingFamilies, {
  a2euk: {
    id: "a2euk",
    title: "Eukaryotic cell structure",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Each organelle in a eukaryotic cell has a job. Link the structure to its function, and follow proteins from ribosome to rough ER to Golgi to secretion.",
    keyFigure: "ALevelCatchupFigures:euk/0",
    stepFigures: [null, "ALevelCatchupFigures:euk/0", "ALevelCatchupFigures:euk/0", "ALevelCatchupFigures:euk/1", "ALevelCatchupFigures:euk/1", "ALevelPlantFungus:euk/2", "ALevelCellOrganisation:euk/2"],
    stepHeadings: [
      "",
      "The nucleus",
      "Mitochondria and chloroplasts",
      "Ribosomes and ER",
      "Golgi and lysosomes",
      "Cell-surface membrane, cell walls and vacuoles",
      "Cells, tissues and organs",
    ],
    model: [
      "",
      "The nucleus contains chromosomes: long, linear DNA wound around proteins (histones). A nucleolus makes ribosomes. The nuclear envelope has pores that let mRNA out.",
      "Mitochondria are the site of aerobic respiration, which makes ATP. Chloroplasts, in plants and algae, are the site of photosynthesis.",
      "Ribosomes make proteins. Rough ER is covered in ribosomes and processes the proteins they make. Smooth ER has no ribosomes and makes and processes lipids.",
      "The Golgi apparatus modifies proteins and lipids, for example by adding carbohydrate to make glycoproteins and glycolipids, and packages them into vesicles. It does not make ribosomes. Some vesicles carry proteins to the cell surface for secretion. Others become lysosomes, a type of Golgi vesicle that holds digestive enzymes, including lysozymes.",
      "Every eukaryotic cell is surrounded by a cell-surface membrane, which controls what enters and leaves the cell. Plant and algal cells also have a cellulose cell wall outside the membrane, and a vacuole filled with cell sap. Fungi have a cell wall made of chitin.",
      "In multicellular organisms, cells specialise. Similar cells form a tissue, tissues form an organ, and organs work together in an organ system.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which type of cell has a nucleus?", "options": [["Eukaryotic", ""], ["Prokaryotic", "Prokaryotic cells have no nucleus."], ["Both", "Only eukaryotic cells have a nucleus."]], "answer": 0, "why": "Animal, plant, fungal and protist cells are eukaryotic and have a nucleus.", "hints": ["Eu- means 'true' nucleus."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What leaves the nucleus through the nuclear pores?", "options": [["mRNA", ""], ["Chromosomes", "Chromosomes stay inside the nucleus."], ["Mitochondria", "Mitochondria are in the cytoplasm."]], "answer": 0, "why": "mRNA leaves through pores to reach ribosomes.", "hints": ["What carries the code to ribosomes?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "A muscle cell uses a lot of energy. Which organelle would it have many of?", "options": [["Mitochondria", ""], ["Chloroplasts", "Animal cells have no chloroplasts."], ["Lysosomes", "Lysosomes break down materials; they do not release energy."]], "answer": 0, "why": "Aerobic respiration in mitochondria releases ATP.", "hints": ["Where is ATP made?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which organelle makes and processes lipids?", "options": [["Smooth ER", ""], ["Rough ER", "Rough ER processes proteins."], ["Ribosome", "Ribosomes make proteins."]], "answer": 0, "why": "Smooth ER makes lipids.", "hints": ["What does the presence of ribosomes suggest about which molecules are made or processed there?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Put the route of a secreted protein in order.", "options": [["Ribosome → rough ER → Golgi → vesicle → cell membrane", ""], ["Golgi → ribosome → rough ER → cell membrane", "Proteins are made on ribosomes first."], ["Rough ER → nucleus → Golgi → cell membrane", "Proteins do not go back into the nucleus."]], "answer": 0, "why": "Made on ribosomes, processed in rough ER, modified and packaged by the Golgi, then secreted.", "hints": ["Where is the protein made?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is a fungal cell wall made of?", "options": [["Chitin", ""], ["Cellulose", "Cellulose is in plant and algal cell walls."], ["Murein", "Murein is in bacterial cell walls."]], "answer": 0, "why": "Fungal walls contain chitin.", "hints": ["Not the plant polysaccharide."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A group of similar cells working together is a…", "options": [["Tissue", ""], ["Organ", "An organ is made of several tissues."], ["Organ system", "An organ system is made of several organs."]], "answer": 0, "why": "Similar cells form a tissue.", "hints": ["Smallest level above a cell."]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which organelle is the site of aerobic respiration?", "options": ["Mitochondrion", "Ribosome", "Golgi apparatus"], "answer": 0, "hints": ["Where is ATP made?"], "why": "Mitochondria carry out aerobic respiration and make ATP."},
      {"kind": "choice", "prompt": "Which structure controls which substances enter and leave a eukaryotic cell?", "options": ["Cell-surface membrane", "Nuclear envelope", "Golgi apparatus"], "answer": 0, "hints": ["Which structure surrounds every eukaryotic cell?"], "why": "The cell-surface membrane surrounds the cell and controls what enters and leaves it."},
      {"kind": "choice", "prompt": "A pancreas cell secretes large amounts of enzyme. Which pair of organelles would it have many of?", "options": ["Rough ER and Golgi apparatus", "Chloroplasts and vacuoles", "Smooth ER and lysosomes"], "answer": 0, "hints": ["Enzymes are proteins."], "why": "Enzymes are proteins: made on rough ER, packaged by the Golgi."},
      {"kind": "choice", "photo": {src: "/assets/micrographs/pancreas-acinar-tem.webp", width: 960, height: 720, alt: "Grey electron micrograph of a pancreatic cell with four lettered markers. A, in the centre: a very large, mottled round structure of pale and dark patches. B, just right of that structure: many thin, closely packed parallel membranes. C, at the lower left: a small oval structure with fine stripes across it. D, at the right edge: a dark, round, solid body. The scale bar in the bottom left corner is 500 nm.", credit: "Pancreatic acinar cells, transmission electron micrograph. Louisa Howard, Dartmouth Electron Microscope Facility, public domain. Letters added."}, "prompt": "In this electron micrograph of a pancreatic cell, which structure is labelled A?", "options": ["Mitochondrion", "Nucleus", "Vesicle", "Golgi apparatus"], "answer": 1, "hints": ["Which structure is the largest in the cell and holds the cell's DNA?"], "why": "A is the nucleus. It is the largest structure in the cell and contains the DNA."},
      {"kind": "choice", "photo": {src: "/assets/micrographs/pancreas-acinar-tem.webp", width: 960, height: 720, alt: "Grey electron micrograph of a pancreatic cell with four lettered markers. A, in the centre: a very large, mottled round structure of pale and dark patches. B, just right of that structure: many thin, closely packed parallel membranes. C, at the lower left: a small oval structure with fine stripes across it. D, at the right edge: a dark, round, solid body. The scale bar in the bottom left corner is 500 nm.", credit: "Pancreatic acinar cells, transmission electron micrograph. Louisa Howard, Dartmouth Electron Microscope Facility, public domain. Letters added."}, "prompt": "In this electron micrograph of a pancreatic cell, which structure is labelled B?", "options": ["Lysosomes and vesicles", "Endoplasmic reticulum", "Cell-surface membrane", "Mitochondrion"], "answer": 1, "hints": ["Look for the many thin parallel membranes that fill much of this cell."], "why": "B is endoplasmic reticulum, a network of flattened membrane sacs. In a cell that secretes enzymes, rough ER makes the proteins."},
      {"kind": "choice", "photo": {src: "/assets/micrographs/pancreas-acinar-tem.webp", width: 960, height: 720, alt: "Grey electron micrograph of a pancreatic cell with four lettered markers. A, in the centre: a very large, mottled round structure of pale and dark patches. B, just right of that structure: many thin, closely packed parallel membranes. C, at the lower left: a small oval structure with fine stripes across it. D, at the right edge: a dark, round, solid body. The scale bar in the bottom left corner is 500 nm.", credit: "Pancreatic acinar cells, transmission electron micrograph. Louisa Howard, Dartmouth Electron Microscope Facility, public domain. Letters added."}, "prompt": "In this electron micrograph of a pancreatic cell, which structure is labelled C?", "options": ["Golgi apparatus", "Lysosome", "Mitochondrion", "Nucleus"], "answer": 2, "hints": ["Which organelle has an oval outline and a folded inner membrane?"], "why": "C is a mitochondrion. Its inner membrane is folded into cristae. It is the site of aerobic respiration, which makes ATP."},
      {"kind": "choice", "photo": {src: "/assets/micrographs/pancreas-acinar-tem.webp", width: 960, height: 720, alt: "Grey electron micrograph of a pancreatic cell with four lettered markers. A, in the centre: a very large, mottled round structure of pale and dark patches. B, just right of that structure: many thin, closely packed parallel membranes. C, at the lower left: a small oval structure with fine stripes across it. D, at the right edge: a dark, round, solid body. The scale bar in the bottom left corner is 500 nm.", credit: "Pancreatic acinar cells, transmission electron micrograph. Louisa Howard, Dartmouth Electron Microscope Facility, public domain. Letters added."}, "prompt": "In this electron micrograph of a pancreatic cell, which structure is labelled D?", "options": ["Vesicle", "Ribosome", "Nucleolus", "Mitochondrion"], "answer": 0, "hints": ["Which membrane-bound sac carries enzyme to the cell surface to be secreted?"], "why": "D is a vesicle, a membrane-bound sac. In this cell, vesicles like this hold digestive enzymes until they are secreted."},
      {"kind": "writing", "prompt": "Describe how a protein to be secreted is made and leaves the cell.", "hints": ["What carries the instructions out of the nucleus, and which structures make, modify and move the protein?"], "points": ["mRNA leaves the nucleus through a nuclear pore.", "The protein is made on ribosomes on the rough ER and processed in the rough ER.", "It is moved in a vesicle to the Golgi apparatus, where it is modified and packaged into vesicles.", "The vesicle fuses with the cell-surface membrane, releasing the protein (exocytosis)."]},
    ],
    relatedLesson: ["Microscopy evidence", "#catchup-a2-micro", "A real electron micrograph of a cell is in the microscopy lesson."],
    catchup: "a2-euk",
    misconception: "Saying ribosomes make lipids, or that the Golgi makes proteins rather than modifying them.",
    specification: "3.2.1.1",
    schemaVersion: 1,
  },
  a2prok: {
    id: "a2prok",
    title: "Prokaryotic cells and viruses",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Prokaryotic cells are smaller, have no nucleus or membrane-bound organelles, and have a murein cell wall and circular DNA. Viruses are not cells.",
    keyFigure: "ALevelCatchupFigures:prok/0",
    stepFigures: [null, "ALevelCatchupFigures:prok/0", "ALevelCatchupFigures:prok/0", "ALevelCatchupFigures:prok/0", null],
    stepHeadings: [
      "",
      "No nucleus, no membrane-bound organelles",
      "DNA in bacteria",
      "Outside the cell",
      "Viruses",
    ],
    model: [
      "",
      "Prokaryotic cells, such as bacteria, are much smaller than eukaryotic cells. They have no nucleus and no membrane-bound organelles, such as mitochondria. Their ribosomes are smaller.",
      "A bacterium has one circular DNA molecule, free in the cytoplasm. It is not wound around histones. Many bacteria also have small circles of DNA called plasmids.",
      "A bacterial cell wall contains murein (peptidoglycan). Some bacteria have a capsule outside the wall and one or more flagella for movement.",
      "Viruses are not cells and are non-living. A virus particle is genetic material (DNA or RNA) inside a protein coat, the capsid, with attachment proteins on the outside.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which structure do both animal and plant cells have?", "options": [["A nucleus", ""], ["A cell wall", "Animal cells have no cell wall."], ["Chloroplasts", "Animal cells have no chloroplasts."]], "answer": 0, "why": "Both are eukaryotic, so both have a nucleus.", "hints": ["Both are eukaryotic."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which structure is found in a bacterium?", "options": [["Ribosomes", ""], ["Mitochondria", "Mitochondria are membrane-bound, so bacteria have none."], ["A nucleus", "Bacteria have no nucleus."]], "answer": 0, "why": "Bacteria have ribosomes, though smaller ones.", "hints": ["What machinery does a bacterium need to make proteins, despite having no membrane-bound organelles?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "How is bacterial DNA different from DNA in a eukaryotic nucleus?", "options": [["It is circular and not wound around histones", ""], ["It is linear and wound around histones", "That describes eukaryotic DNA."], ["It is inside a nuclear envelope", "Bacteria have no nucleus."]], "answer": 0, "why": "Bacterial DNA is circular and not associated with histones.", "hints": ["Look at the shape of the DNA."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is a bacterial cell wall made of?", "options": [["Murein", ""], ["Cellulose", "That is in plant cell walls."], ["Chitin", "That is in fungal cell walls."]], "answer": 0, "why": "Bacterial walls are made of murein, also called peptidoglycan.", "hints": ["Think about the wall material made of sugar chains linked by short peptides."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What lets a virus bind to a host cell?", "options": [["Attachment proteins", ""], ["Its cell wall", "Viruses have no cell wall."], ["Ribosomes", "Viruses have no ribosomes."]], "answer": 0, "why": "Attachment proteins bind to receptors on the host cell.", "hints": ["What must match a receptor on the host cell surface for attachment?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which feature is found in prokaryotic cells but not in eukaryotic cells?", "options": ["A murein cell wall", "Ribosomes", "A cell-surface membrane"], "answer": 0, "hints": ["Which structures are shared by both cell types, and what may differ in their outer layers?"], "why": "Only bacteria have murein walls; all cells have ribosomes and a membrane."},
      {"kind": "choice", "prompt": "Why are viruses described as acellular?", "options": ["They are not made of cells", "They are made of one cell", "They have no genetic material"], "answer": 0, "hints": ["Which cellular structures and protein-making machinery are present in a virus particle?"], "why": "A virus particle is genetic material in a capsid: not a cell."},
      {"kind": "writing", "prompt": "Give three differences between a bacterial cell and an animal cell.", "hints": ["Think about DNA, organelles and the outside of the cell."], "points": ["Bacteria have no nucleus; their DNA is free in the cytoplasm.", "Bacterial DNA is circular and not associated with histones.", "Bacteria have no membrane-bound organelles, such as mitochondria.", "Bacteria have smaller ribosomes.", "Bacteria have a murein cell wall (animal cells have no wall)."]},
    ],
    catchup: "a2-prok",
    misconception: "Saying bacteria have no ribosomes, or that viruses are cells.",
    specification: "3.2.1.2",
    schemaVersion: 1,
  },
  a2mitindex: {
    id: "a2mitindex",
    title: "Root tip squash and mitotic index (RP2)",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Prepare a thin, stained layer of root-tip cells, count the cells in mitosis, and divide by the total counted to find the mitotic index.",
    keyFigure: "ALevelCatchupFigures:mitindex/2",
    stepFigures: [null, "ALevelCatchupFigures:mitindex/0", "ALevelCatchupFigures:mitindex/1", "ALevelCatchupFigures:mitindex/2", "ALevelCatchupFigures:mitindex/2", "ALevelCatchupFigures:mitindex/2", null],
    stepHeadings: [
      "",
      "Why root tips",
      "Preparing the squash",
      "Mitotic index",
      "Using the index",
      "Put it together",
      "Try another",
    ],
    model: [
      "",
      "The tip of a root (the meristem) has many cells dividing, so you can see cells in each stage of mitosis.",
      "Put the tip in hydrochloric acid to separate the cells. Rinse, stain (for example with toluidine blue) so chromosomes show, then press the coverslip straight down to make one layer of cells.",
      "Mitotic index = ⟦number of cells in mitosis|total number of cells counted⟧.",
      "For a representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions in the cycle, the fraction in mitosis can estimate the fraction of the cycle spent in mitosis.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers. Use the same assumptions.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "In which stage are chromosomes lined up at the equator?", "options": [["Metaphase", ""], ["Anaphase", "In anaphase chromatids move apart."], ["Interphase", "In interphase chromosomes are not visible."]], "answer": 0, "why": "Metaphase: M for middle.", "hints": ["Compare chromosome alignment with what happens when chromatids separate."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why use the tip of a root?", "options": [["Many of its cells are dividing", ""], ["Its cells are largest", "Size is not the reason."], ["It has chloroplasts", "Root cells have no chloroplasts."]], "answer": 0, "why": "The meristem has many dividing cells.", "hints": ["Where does growth happen?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the root tip squashed?", "options": [["To make a single layer of cells", ""], ["To stain the chromosomes", "The stain does that."], ["To kill the cells", "Squashing spreads the cells out."]], "answer": 0, "why": "One layer lets light through and stops cells overlapping.", "hints": ["What would overlapping cells do?"]},
      {"label": "Quick check", "kind": "number", "prompt": "In a field of view, 12 out of 80 cells are in mitosis. What is the mitotic index?", "answer": 0.15, "why": "⟦12|80⟧ = 0.15.", "hints": ["Divide cells in mitosis by the total."], "numberFeedback": {"6.67": "That is ⟦80|12⟧. Divide the other way.", "0.17": "Divide by the total (80), not by the cells not in mitosis."}},
      {"label": "Quick check", "kind": "choice", "prompt": "Why count cells in several fields of view?", "options": [["To get a representative sample", ""], ["To make the index larger", "Counting more does not aim to change the value."], ["Because cells move", "The cells are fixed and stained."]], "answer": 0, "why": "More fields give a more representative count.", "hints": ["One field might be unusual."]},
      {"label": "Try this question", "kind": "number", "prompt": "A cell cycle lasts 20 hours. A student counts 200 cells, of which 30 are in mitosis. Estimate the time spent in mitosis, in hours.", "answer": 3, "why": "Index = ⟦30|200⟧ = 0.15; 0.15 × 20 = 3 hours.", "hints": ["How can the fraction of cells in mitosis estimate the fraction of the cycle spent there?"], "unit": "hours", "numberFeedback": {"0.15": "That is the mitotic index. Multiply it by the cycle length.", "6.67": "Use ⟦30|200⟧, then × 20."}, "worked": ["Mitotic index = ⟦30|200⟧ = 0.15.", "The fraction of cells in mitosis estimates the fraction of the cycle in mitosis.", "Time in mitosis = 0.15 × 20 hours = 3 hours."]},
      {"label": "Try another", "kind": "number", "prompt": "A cell cycle lasts 24 hours. 18 out of 150 cells are in mitosis. Estimate the time spent in mitosis, in hours.", "answer": 2.88, "why": "⟦18|150⟧ = 0.12; 0.12 × 24 = 2.88 hours.", "hints": ["Mitotic index × cycle length."], "unit": "hours", "numberFeedback": {"0.12": "That is the index. Multiply by 24."}},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "What is the purpose of the hydrochloric acid in a root-tip squash?", "options": ["To separate the cells", "To stain the chromosomes", "To stop the cells dividing"], "answer": 0, "hints": ["Think about the material between neighbouring root-tip cells."], "why": "Acid breaks down the material holding cells together."},
      {"kind": "choice", "prompt": "40 out of 250 cells are in mitosis. What is the mitotic index?", "options": ["0.16", "0.625", "6.25"], "answer": 0, "hints": ["Cells in mitosis ÷ total."], "why": "⟦40|250⟧ = 0.16."},
      {"kind": "writing", "prompt": "Describe how to prepare a root-tip squash to observe mitosis.", "hints": ["How are the cells separated, made visible and spread for viewing?"], "points": ["Cut the tip of a root (the meristem).", "Put it in hydrochloric acid to separate the cells, then rinse.", "Stain it (for example with toluidine blue) to make chromosomes visible.", "Squash it under a coverslip, pressing straight down, to make a single layer of cells.", "Observe with an optical microscope at high power."]},
    ],
    catchup: "a2-mitindex",
    misconception: "Dividing by the number of cells not in mitosis, or forgetting to multiply by the cycle length.",
    specification: "3.2.2",
    schemaVersion: 1,
  },
  a2membrane: {
    id: "a2membrane",
    title: "The fluid-mosaic model and membrane permeability (RP4)",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "A membrane is a phospholipid bilayer with proteins scattered through it. Heat and solvents damage it and make it more permeable, which beetroot pigment leakage can measure.",
    keyFigure: "ALevelCatchupFigures:membrane/0",
    stepFigures: [null, "ALevelCatchupFigures:membrane/0", "ALevelMembraneFluidity:membrane/0", "ALevelExchangeDiseaseFigures:membrane/1", null, null, null],
    stepPhotos: {6: "colorimeter-red-green"},
    stepHeadings: [
      "",
      "The phospholipid bilayer",
      "Fluid and mosaic",
      "Other parts",
      "Measuring permeability (RP4)",
      "Controlling variables",
      "Choosing the colour of light",
    ],
    model: [
      "",
      "Phospholipids form two layers. The hydrophilic heads face the water on each side, and the hydrophobic tails face inwards. Water-soluble substances cannot easily cross the middle.",
      "It is fluid because the phospholipids move around. It is a mosaic because proteins are scattered through it, like tiles.",
      "Glycoproteins and glycolipids act as receptors and for cell recognition. Cholesterol restricts the movement of phospholipids, making the membrane more stable.",
      "Beetroot cells contain a red pigment. If the membranes are damaged, more pigment leaks into the water. A colorimeter measures how much: more absorbance means more leakage.",
      "Control the other variables by keeping them the same: disc size and number, volume of water, time and the source of the beetroot. Rinse the discs first to remove pigment from cut cells.",
      "Beetroot pigment is red: it lets most red light through and absorbs more green light. So use green light (a green filter). The reading then changes more as more pigment leaks out.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which part of a phospholipid is hydrophobic?", "options": [["The fatty acid tails", ""], ["The phosphate head", "The phosphate head is hydrophilic."], ["Both parts", "The head is hydrophilic."]], "answer": 0, "why": "Fatty acid tails repel water.", "hints": ["Which part faces inwards in a bilayer?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why can't ions pass easily through the bilayer?", "options": [["The hydrophobic core repels them", ""], ["The heads are too tightly packed", "The barrier is the hydrophobic core."], ["Ions are too large", "Ions are small; their charge is the problem."]], "answer": 0, "why": "Charged ions cannot cross the hydrophobic tails.", "hints": ["Ions are charged."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why is the model called 'mosaic'?", "options": [["Proteins are scattered through it like tiles", ""], ["The phospholipids move", "That is why it is fluid."], ["It has two layers", "That is the bilayer."]], "answer": 0, "why": "The scattered proteins make a mosaic pattern.", "hints": ["Think of a tiled picture."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does cholesterol do in a membrane?", "options": [["Restricts phospholipid movement, making it more stable", ""], ["Acts as a receptor", "Glycoproteins act as receptors."], ["Carries ions across", "Carrier and channel proteins do that."]], "answer": 0, "why": "Cholesterol reduces fluidity and stabilises the membrane.", "hints": ["How might a molecule between phospholipids affect their movement?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Beetroot discs are kept at 70 °C. Why does the water turn redder than at 30 °C?", "options": [["Heat damages membrane proteins and makes the bilayer more fluid, so pigment leaks out", ""], ["Heat makes beetroot produce more pigment", "The pigment is already there; it leaks out."], ["Heat makes the water evaporate", "The colour comes from leaked pigment."]], "answer": 0, "why": "High temperature denatures proteins and disrupts the bilayer.", "hints": ["What happens to proteins at high temperature?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why rinse the beetroot discs before the experiment?", "options": [["To remove pigment released from cells cut during preparation", ""], ["To make them warmer", "Rinsing does not set temperature."], ["To make the membranes more permeable", "Rinsing removes surface pigment only."]], "answer": 0, "why": "Otherwise pigment from cut cells adds to the reading.", "hints": ["Where else could pigment come from?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "The same sample of beetroot pigment let 97.5% of red light and 74.0% of green light through. Which colour of light is better for comparing how much pigment is in different samples?", "options": [["Green, because the sample absorbs more of it", ""], ["Red, because more of it passes through the sample", "Light that passes straight through tells you little about the pigment."], ["Either, because it is the same sample", "The two readings differ, so the colour of light matters."], ["Green, because more of it passes through the sample", "Less green light passed through: 74.0% compared with 97.5% of red."]], "answer": 0, "why": "26.0% of the green light did not pass through, compared with 2.5% of the red. A larger effect makes differences between samples easier to measure.", "hints": ["Work out how much of each colour did not pass through."]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which part of the membrane allows cells to recognise each other?", "options": ["Glycoproteins", "Cholesterol", "Phospholipid tails"], "answer": 0, "hints": ["How might an outward-facing part of the membrane carry a recognition signal?"], "why": "Glycoproteins act as recognition sites and receptors."},
      {"kind": "choice", "prompt": "In RP4, which reading shows the most damaged membranes?", "options": ["The highest absorbance", "The lowest absorbance", "An absorbance of zero"], "answer": 0, "hints": ["How does the amount of pigment in solution affect the light absorbed?"], "why": "More pigment leaks out, so the solution absorbs more light."},
      {"kind": "writing", "prompt": "Explain why increasing temperature increases the permeability of beetroot cell membranes.", "hints": ["How might temperature affect phospholipid movement and protein structure, and what could that mean for pigment escape?"], "points": ["Phospholipids gain kinetic energy and move more, so the bilayer becomes more fluid.", "Gaps form, so pigment can leak out.", "At high temperatures, membrane proteins denature.", "This leaves holes in the membrane, so more pigment leaks out."]},
    ],
    catchup: "a2-membrane",
    misconception: "Saying heat damages the cell wall, or that cholesterol makes membranes more fluid.",
    specification: "3.2.3",
    schemaVersion: 1,
  },
  a2diffusion: {
    id: "a2diffusion",
    title: "Simple and facilitated diffusion",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Diffusion is the net movement of molecules down a concentration gradient. Small non-polar molecules cross the bilayer directly; ions and polar molecules need channel or carrier proteins. Neither uses ATP.",
    keyFigure: "ALevelCatchupFigures:diffusion/0",
    stepFigures: [null, "ALevelCatchupFigures:diffusion/0", "ALevelCatchupFigures:diffusion/0", "ALevelCatchupFigures:diffusion/0", null, "ALevelCellReuseFigures:diffusion/1"],
    stepHeadings: [
      "",
      "Simple diffusion",
      "Channel proteins",
      "Carrier proteins",
      "Passive",
      "Rate of diffusion",
    ],
    model: [
      "",
      "Simple diffusion is the net movement of molecules from a higher to a lower concentration, straight through the bilayer. Only small, non-polar or lipid-soluble molecules, such as O₂ and CO₂, can do this.",
      "Channel proteins form water-filled pores. Charged ions pass through them. Each channel is specific to one type of ion.",
      "Larger polar molecules, such as glucose, bind to a specific carrier protein. The carrier changes shape and releases the molecule on the other side.",
      "Simple and facilitated diffusion are both passive: they use no ATP. Molecules only move down their concentration gradient.",
      "The rate increases with a larger surface area, a steeper concentration gradient and, for facilitated diffusion, more channel or carrier proteins.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "Which part of the membrane is hydrophobic?", "options": [["The core made of fatty acid tails", ""], ["The phosphate heads", "The heads are hydrophilic."], ["The glycoproteins", "Glycoproteins have hydrophilic sugar chains."]], "answer": 0, "why": "The middle of the bilayer is hydrophobic.", "hints": ["Think back to the bilayer."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Which can cross the bilayer by simple diffusion?", "options": [["Oxygen", ""], ["Sodium ions", "Ions are charged, so they need a channel protein."], ["Glucose", "Glucose is large and polar, so it needs a carrier protein."]], "answer": 0, "why": "O₂ is small and non-polar.", "hints": ["How do the size and charge or polarity of each particle affect passage through the hydrophobic core?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why do ions need channel proteins?", "options": [["They are charged, so the hydrophobic core repels them", ""], ["They are too large", "Ions are small; their charge is the problem."], ["They need ATP", "Facilitated diffusion uses no ATP."]], "answer": 0, "why": "A water-filled pore lets charged ions through.", "hints": ["Ions are charged."]},
      {"label": "Quick check", "kind": "choice", "prompt": "In facilitated diffusion, what makes the carrier protein change shape?", "options": [["The molecule binding to it", ""], ["Hydrolysis of ATP", "That happens in active transport."], ["Osmosis", "Osmosis is water movement."]], "answer": 0, "why": "Binding of the specific molecule changes the shape.", "hints": ["Facilitated diffusion is passive."]},
      {"label": "Quick check", "kind": "choice", "prompt": "A respiratory poison stops ATP production. What happens to facilitated diffusion?", "options": [["It continues", ""], ["It stops", "Facilitated diffusion does not use ATP."], ["It reverses", "Diffusion always goes down the gradient."]], "answer": 0, "why": "Diffusion is passive, so it does not need ATP.", "hints": ["Does it use ATP?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Glucose uptake stops increasing even when the outside concentration rises further. Why?", "options": [["All the carrier proteins are in use", ""], ["The membrane is full of glucose", "Glucose passes through carriers; it does not fill the membrane."], ["ATP has run out", "Facilitated diffusion does not use ATP."]], "answer": 0, "why": "The number of carriers limits the rate.", "hints": ["What happens to the availability of carrier binding sites as more glucose binds?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Which molecule moves into a cell by simple diffusion?", "options": ["Carbon dioxide", "Glucose", "Potassium ions"], "answer": 0, "hints": ["How do particle size and polarity or charge affect passage through the membrane’s hydrophobic core?"], "why": "CO₂ is small and non-polar."},
      {"kind": "choice", "prompt": "Which change would increase the rate of facilitated diffusion of glucose?", "options": ["More carrier proteins in the membrane", "Adding ATP", "A smaller surface area"], "answer": 0, "hints": ["What does glucose need to cross?"], "why": "More carriers let more glucose cross at once."},
      {"kind": "writing", "prompt": "Compare simple diffusion with facilitated diffusion.", "hints": ["Compare the direction of movement and energy needs, then consider how particles cross the membrane."], "points": ["Both are passive and use no ATP.", "Both move molecules down a concentration gradient.", "Simple diffusion is directly through the phospholipid bilayer; facilitated diffusion uses channel or carrier proteins.", "Simple diffusion is for small, non-polar molecules; facilitated diffusion is for ions and larger polar molecules."]},
    ],
    catchup: "a2-diffusion",
    misconception: "Saying facilitated diffusion uses ATP, or that it can move substances against a gradient.",
    specification: "3.2.3",
    schemaVersion: 1,
  },
  a2phago: {
    id: "a2phago",
    title: "Antigens and phagocytosis",
    topics: ["a2"],
    papers: ["p1", "p3"],
    principle:
      "Antigens let the immune system recognise pathogens, foreign cells, abnormal cells and toxins. A phagocyte engulfs a pathogen and lysosome enzymes break it down.",
    keyFigure: "ALevelImmunityFigures:phago/1",
    stepFigures: [null, "ALevelCellReuseFigures:phago/0", null, "ALevelContextReuse:phago/1", "ALevelImmunityFigures:phago/1", null],
    stepHeadings: [
      "",
      "Antigens",
      "What is recognised",
      "Antigen variability",
      "Phagocytosis",
      "After phagocytosis",
    ],
    model: [
      "",
      "An antigen is a molecule, often a protein on a cell surface, that the immune system recognises. Foreign antigens trigger an immune response.",
      "The immune system can recognise pathogens, cells from other people (such as transplants), abnormal body cells such as cancer cells, and toxins.",
      "If a pathogen's antigens change, for example by mutation, memory cells may not recognise it. So a person can catch a new strain of flu.",
      "A phagocyte recognises a pathogen and engulfs it in a vesicle called a phagosome. A lysosome fuses with the phagosome, and its hydrolytic enzymes break the pathogen down.",
      "The phagocyte puts the pathogen's antigens on its own surface. It becomes an antigen-presenting cell, which starts the specific immune response.",
    ],
    checks: [
      {"label": "Prior learning check", "kind": "choice", "prompt": "What do lysosomes contain?", "options": [["Digestive (hydrolytic) enzymes", ""], ["DNA", "DNA is in the nucleus."], ["Chlorophyll", "Chlorophyll is in chloroplasts."]], "answer": 0, "why": "Lysosomes hold hydrolytic enzymes that break down materials.", "hints": ["Think back to cell structure."]},
      {"label": "Quick check", "kind": "choice", "prompt": "What is an antigen?", "options": [["A molecule that the immune system recognises", ""], ["A protein made by plasma cells", "That is an antibody."], ["A white blood cell", "Antigens are molecules, not cells."]], "answer": 0, "why": "Antigens are recognised by the immune system.", "hints": ["Often found on cell surfaces."]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why can a transplanted organ be rejected?", "options": [["Its cells have antigens the recipient recognises as foreign", ""], ["It has no antigens", "All cells have surface antigens."], ["It is a pathogen", "It is not a pathogen, but its antigens are foreign."]], "answer": 0, "why": "Different people have different antigens.", "hints": ["Whose antigens are they?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "Why can people catch a new strain of flu?", "options": [["Its antigens have changed, so memory cells do not recognise it", ""], ["Flu has no antigens", "All viruses have antigens."], ["Memory cells die after one year", "The issue is the changed antigen."]], "answer": 0, "why": "Changed antigens mean memory cells are no longer complementary.", "hints": ["How does a memory cell recognise a matching antigen?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What fuses with the phagosome?", "options": [["A lysosome", ""], ["A ribosome", "Ribosomes make proteins."], ["An antibody", "Antibodies are not organelles."]], "answer": 0, "why": "The lysosome supplies hydrolytic enzymes.", "hints": ["What must reach the phagosome to digest the engulfed pathogen?"]},
      {"label": "Quick check", "kind": "choice", "prompt": "What does the phagocyte do with the pathogen's antigens?", "options": [["Displays them on its surface", ""], ["Makes antibodies against them", "Plasma cells make antibodies."], ["Destroys all of them", "Some are presented to T cells."]], "answer": 0, "why": "It presents the antigens to helper T cells.", "hints": ["How could other immune cells encounter evidence of the engulfed pathogen?"]},
    ],
    tasks: [
      {"kind": "choice", "guided": true, "prompt": "Put phagocytosis in order. What happens straight after the pathogen is engulfed?", "options": ["A lysosome fuses with the phagosome", "The phagocyte recognises the pathogen", "The phagocyte presents antigens"], "answer": 0, "hints": ["Think about how the engulfed pathogen is broken down inside the phagocyte."], "why": "Engulf → lysosome fuses → enzymes digest → antigens presented."},
      {"kind": "choice", "prompt": "Which can the immune system recognise as foreign?", "options": ["Cells from another person", "The person's own healthy cells", "Water molecules"], "answer": 0, "hints": ["Whose antigens are they?"], "why": "Another person's cells have different antigens."},
      {"kind": "writing", "prompt": "Describe phagocytosis.", "hints": ["What happens to the pathogen after it is engulfed, and what can the phagocyte display afterwards?"], "points": ["The phagocyte recognises the pathogen's antigens.", "It engulfs the pathogen, forming a phagosome.", "A lysosome fuses with the phagosome.", "Hydrolytic enzymes (lysozymes) break down the pathogen.", "The phagocyte presents the pathogen's antigens on its surface."]},
    ],
    catchup: "a2-phago",
    misconception: "Saying antibodies digest pathogens, or confusing antigens and antibodies.",
    specification: "3.2.4",
    schemaVersion: 1,
  },
});

Object.assign(window.ALevelTeachingFamilies, {
  a1water: {
    id:"a1water", title:"Water and inorganic ions", topics:["a1"], papers:["p1","p3"],
    principle:"How can water cool your skin and still help keep your body temperature steady?",
    stepHeadings:["Water in reactions and solutions", "Water in continuous columns", "Warming and evaporation", "Ions in solution", "Ions in proteins and nucleotides"],
    stepFigures:[null,"ALevelCatchupFigures:water/1",null,null,null],
    model:[
      "Water participates in reactions. Hydrolysis uses water to break a bond. Condensation forms a bond and releases water. Water also acts as a solvent. Its partially charged ends attract dissolved ions and interact with other polar molecules, allowing many reactants to mix.",
      "Water molecules attract one another through hydrogen bonds. This cohesion helps maintain a continuous water column in xylem when evaporation from a leaf pulls on it. At an air–water surface, cohesion helps create surface tension, which can support small organisms.",
      "Water has a high specific heat capacity: a given energy input increases its temperature relatively little. Vaporisation is different. Changing water from liquid to vapour requires energy. Evaporating sweat transfers energy from the skin, cooling it. Sweat that drips away does not provide the same evaporative cooling.",
      "Different inorganic ions occur at different concentrations in cytoplasm and body fluids. An increase in hydrogen ion concentration decreases pH. In cells lining the ileum, sodium ions move down their concentration gradient through co-transport proteins. This can drive the uptake of glucose or amino acids.",
      "Iron ions in the haem groups of haemoglobin bind oxygen reversibly, allowing haemoglobin to load and unload oxygen. Phosphate groups form part of the sugar–phosphate backbone of DNA. ATP also has phosphate groups. Hydrolysis to ADP and inorganic phosphate can be coupled to other reactions."
    ],
    checks:[
      {kind:"choice",prompt:"Which role does water have when a disaccharide is split into two monosaccharides?",options:[["It is a reactant in hydrolysis.",""],["It is formed when the bond breaks.","Condensation forms a bond and releases water."],["It is the enzyme that breaks the bond.","Water is a reactant. An enzyme can catalyse the reaction."],["It acts only as the solvent.","Water can act as a solvent, but during hydrolysis it also participates in breaking the bond."]],answer:0,why:"Hydrolysis uses water to split the disaccharide.",hints:["Recall which process uses water to split a molecule."]},
      {kind:"choice",prompt:"Which property helps a pull at the top of a xylem vessel move the water below it?",options:[["Cohesion between water molecules",""],["High specific heat capacity","That affects warming, rather than whether the column holds together."],["Water acting as a solvent","Solvent action allows substances to dissolve but does not explain why the column stays continuous."],["A high latent heat of vaporisation","That affects the energy needed for evaporation, rather than the attraction between molecules in the column."]],answer:0,why:"Hydrogen bonds contribute to cohesion, so the water molecules can pull on one another.",hints:["What keeps the molecules in the moving column together?"]},
      {kind:"choice",prompt:"The same heating coil transfers equal energy to equal masses of water and oil, with no evaporation. The water warms less. Which property explains this?",options:[["Water has a higher specific heat capacity.",""],["Water has a larger latent heat of vaporisation.","Neither liquid evaporates here. Latent heat concerns a change of state."],["The water must have received less energy.","The input is equal. Compare temperature changes per unit of energy."],["Water has a higher density.","The liquid masses are equal. Density does not tell you how much energy raises the temperature of a given mass."]],answer:0,why:"For the same energy and mass, a higher specific heat capacity means a smaller temperature rise.",hints:["Identify what changes: temperature or state."]},
      {kind:"choice",prompt:"The sodium gradient across the gut-facing membrane of an ileum cell becomes smaller. What is one likely effect if other conditions stay the same?",options:[["Less sodium-driven glucose uptake",""],["More sodium-driven glucose uptake","A smaller gradient supplies less drive to co-transport."],["A lower pH because sodium is an acid","pH depends on hydrogen ions. Sodium is involved here in co-transport."],["More glucose enters because its own gradient becomes steeper.","The comparison changes sodium’s gradient. It does not supply evidence for a change in glucose’s gradient."]],answer:0,why:"Sodium moving down its gradient supplies the drive for glucose uptake by co-transport.",hints:["Imagine the sodium gradient as the driving force. What happens when it is reduced?"]},
      {kind:"choice",prompt:"Which part directly binds oxygen in haemoglobin?",options:[["An iron ion in a haem group",""],["A phosphate group in ATP","ATP can supply energy for other processes. It is not the oxygen-binding component."],["A sodium ion in the cytoplasm","Sodium is important in transport across membranes but is not the oxygen-binding component."],["The terminal phosphate of a DNA strand","Phosphates are part of DNA's structure. Reversible oxygen binding here takes place at the haem iron."]],answer:0,why:"Oxygen binds reversibly to iron in a haem group.",hints:["Which of these ions belongs inside the oxygen-carrying protein?"]},
    ],
    tasks:[
      {kind:"writing",guided:true,prompt:"Compare the roles of hydrogen ions in a cell fluid and phosphate in DNA.",hints:["Distinguish a dissolved ion that affects conditions from a group that contributes to structure."],points:["Hydrogen ions affect pH. Higher hydrogen ion concentration gives a lower pH.","Phosphate groups are part of the sugar–phosphate backbone of DNA."]},
      {kind:"writing",prompt:"A runner’s sweat stays on their skin in humid air. Explain why evaporation normally cools the skin and why water inside the body helps limit rapid changes in temperature.",hints:["Distinguish changing state at the skin from raising the temperature of water in the body."],points:["To evaporate, water needs energy to escape attractions between its molecules.","Energy is transferred from the skin as sweat evaporates. Slower evaporation in humid air gives less cooling from that process.","Water has a high specific heat capacity, so a given net energy gain produces a relatively small temperature increase."]},
    ],
    catchup:"a1-water", specification:"3.1.7 · 3.1.8", schemaVersion:1,
  },
  a4investdiv: {
    id:"a4investdiv", title:"Investigating genetic diversity", topics:["a4"], papers:["p1","p3"],
    principle:"How can two populations look different yet have similar DNA?",
    stepHeadings:["Compare observable characteristics", "Choose what to compare", "Count aligned differences", "Judge the strength of the evidence"],
    stepFigures:[null,null,"ALevelCatchupFigures:investdiv/0",null],
    model:[
      "Scientists can record how often a characteristic occurs in a sample of a population. Similar environments may produce similar characteristics, and different environments may change the expression of a characteristic. A frequency difference alone does not establish a genetic cause.",
      "Comparing equivalent regions of DNA measures differences at those positions directly. Comparing mRNA can show expressed sequence differences, but the chosen gene must be expressed in the tissue sampled. Comparing amino acid sequences measures a protein product. More than one codon can encode the same amino acid, so some DNA differences are hidden in protein comparisons.",
      "Compare sequences over the same aligned region. For example, ACTG and AATG differ at the second base only, whereas ACTG and AACA differ at positions two and four. A smaller number of differences in a comparable sequence can support a closer relationship.",
      "One short sequence is limited evidence. Compare more equivalent regions and several individuals in each population before drawing a wider conclusion. Random sampling helps avoid systematically selecting unrepresentative individuals. A conclusion about relatedness should take account of all the evidence."
    ],
    checks:[
      {kind:"choice",prompt:"Plants from two populations differ in average leaf size. What could explain the difference without a change in the alleles present?",options:[["Different growing conditions affected the plants’ development.",""],["A new allele appeared by mutation.","That changes the genetic evidence."],["A sample carried alleles at a different frequency.","An allele-frequency difference would be genetic."],["Different allele frequencies affected leaf size.","Allele frequencies are part of the genetic explanation. The question asks for a difference without changing the alleles present."]],answer:0,why:"Environment can affect expressed characteristics, so leaf size differences do not alone identify genetic differences.",hints:["Consider what might change leaf growth in plants with similar genotypes."]},
      {kind:"choice",prompt:"A DNA substitution changes a codon but it still codes for the same amino acid. Which comparison can reveal this difference?",options:[["DNA base sequences",""],["Amino acid sequences only","The amino acid is unchanged."],["Frequencies of the same observable phenotype only","The substitution may have no detectable effect on this phenotype."],["The total concentration of the protein","A concentration measurement does not reveal the changed base. The amino acid sequence is unchanged in this case."]],answer:0,why:"The changed DNA base will be visible in a DNA comparison even though the encoded amino acid is unchanged.",hints:["At which level is the change directly observed?"]},
      {kind:"choice",prompt:"The equivalent regions read TCGC in P, TCGT in Q and ACGT in R. Which pair differs at the fewest positions? Compare each with P.",options:[["P and Q",""],["P and R","P and R differ at positions one and four."],["Both comparisons have the same number of differences.","Q and R differ from P at different numbers of positions."],["R differs from P at all four positions.","Only the first and fourth positions differ between P and R."]],answer:0,why:"Q differs from P at one position and R differs at two.",hints:["Write the three sequences one above another and compare each column."]},
      {kind:"choice",prompt:"What would best strengthen a relationship inferred from one short DNA sequence?",options:[["Compare other equivalent DNA regions in multiple individuals from each population.",""],["Repeat the same comparison using only the same four bases.","That does not extend the evidence beyond the original region."],["Compare a different gene in each population and count every difference.","The sequences need to correspond before their differences can be compared meaningfully."],["Replace the sequence comparison with a count of individuals of the same colour.","Colour may also reflect growing conditions. Compare more equivalent sequence regions to strengthen this genetic inference."]],answer:0,why:"Using several equivalent regions and individuals makes the conclusion less dependent on one sequence or specimen.",hints:["Could the one sequence be unusually conserved or the chosen individual unusual?"]},
    ],
    tasks:[
      {kind:"writing",guided:true,prompt:"Two species have identical sequences for one protein. Explain why the corresponding DNA sequences could still differ.",hints:["Use the relationship between codons and amino acids."],points:["The genetic code is degenerate: different codons can code for one amino acid.","A base substitution can change a codon without changing the amino acid sequence."]},
      {kind:"writing",prompt:"Beetles from a shaded site are darker than beetles from a bright site. A short equivalent DNA region is identical in the two samples. Explain how both findings could be true and describe one way to strengthen the genetic comparison.",hints:["Separate an observed phenotype from sequence evidence across the genome."],points:["Differences in conditions can affect colour even when a sampled DNA region is identical.","A short identical region does not show that all other regions are identical.","Compare several equivalent regions in a larger random sample from each site."]},
    ],
    relatedLesson:["Sampling and standard deviation", "#catchup-a4-sampling", "Use the separate lesson for quantitative variation within a population."],
    catchup:"a4-investdiv", specification:"3.4.7", schemaVersion:1,
  },
  a5glycolysis: {
    id:"a5glycolysis", title:"Glycolysis", topics:["a5"], papers:["p2","p3"],
    principle:"Why does a cell spend ATP at the start of a process that makes ATP?",
    stepHeadings:["Invest ATP", "Split and oxidise", "Distinguish gross and net ATP", "Keep glycolysis running"],
    stepFigures:["ALevelEnergyNeuralFigures:glycolysis/0","ALevelEnergyNeuralFigures:glycolysis/1",null,null],
    model:[
      "Glycolysis takes place in the cytoplasm. ATP transfers phosphate in the early reactions. This phosphorylation prepares the six-carbon sugar for the reactions that follow. Two ATP are used for each glucose.",
      "The six-carbon sugar is split into two three-carbon triose phosphate molecules. Each is oxidised to pyruvate. NAD accepts hydrogen and becomes reduced NAD. Phosphate is transferred from intermediate molecules to ADP, making ATP by substrate-level phosphorylation.",
      "Count ATP made by both three-carbon pathways. Each makes two ATP, so four ATP are made per glucose. Subtract the two used at the start: the net gain is two ATP. One glucose also gives two pyruvate and two reduced NAD.",
      "Glycolysis does not directly require oxygen, but oxidation of triose phosphate needs a supply of NAD. Without regeneration of NAD from reduced NAD, continued oxidation and ATP production by glycolysis slow. The next lesson explains how lactate or ethanol formation can regenerate NAD."
    ],
    checks:[
      {kind:"choice",prompt:"What is the early role of ATP in glycolysis?",options:[["To transfer phosphate to the sugar",""],["To accept hydrogen during oxidation","NAD accepts hydrogen during oxidation."],["To split pyruvate into two molecules","Pyruvate forms later, after the sugar has split."],["To transfer phosphate directly to NAD","NAD is reduced later during oxidation. ATP transfers phosphate to the sugar during the initial reactions."]],answer:0,why:"Early phosphorylation makes the six-carbon sugar ready for subsequent reactions.",hints:["Which group is added to the sugar before it splits?"]},
      {kind:"choice",prompt:"What happens to NAD when triose phosphate is oxidised?",options:[["It is reduced.",""],["It is converted into ATP.","ATP and reduced NAD are different products."],["It is oxidised as well.","NAD accepts hydrogen here rather than losing it."],["It becomes the phosphate group added to the sugar.","NAD acts here as a hydrogen acceptor. It is not the source of phosphate."]],answer:0,why:"The oxidation of triose phosphate is coupled to reduction of NAD.",hints:["Which molecule accepts hydrogen in this reaction?"]},
      {kind:"choice",prompt:"Four ATP are formed per glucose in glycolysis. Why is the net gain only two?",options:[["Two ATP were used in the initial reactions.",""],["Two ATP were converted directly into reduced NAD.","NAD is reduced during oxidation. It is not made from ATP."],["Only one of the two triose phosphate molecules makes ATP.","Both three-carbon pathways make ATP."],["Two of the four ATP were made by oxidative phosphorylation.","The four ATP in this calculation are made by substrate-level phosphorylation during glycolysis."]],answer:0,why:"Net gain is ATP made minus ATP used, 4 − 2 = 2 per glucose.",hints:["Track ATP that was taken from the starting supply as well as ATP made."]},
      {kind:"choice",prompt:"Which shortage would directly restrict oxidation of triose phosphate?",options:[["Oxidised NAD",""],["Oxygen in the cytoplasm","Oxygen is not a direct reactant of glycolysis."],["Pyruvate","Pyruvate is a product of the pathway."],["Acetyl coenzyme A in the mitochondrion","Acetyl coenzyme A participates in later mitochondrial reactions. This oxidation takes place in the cytoplasm."]],answer:0,why:"Oxidised NAD is needed to accept hydrogen when triose phosphate is oxidised.",hints:["Distinguish what is required for the oxidation from what is produced afterwards."]},
    ],
    tasks:[
      {kind:"writing",guided:true,prompt:"Calculate the net ATP gain from glycolysis of three glucose molecules. Show how you accounted for ATP used.",hints:["Count the gross output and initial cost separately for three glucose molecules."],points:["Three glucose molecules yield 3 × 4 = 12 ATP gross.","They use 3 × 2 = 6 ATP at the start.","Net gain = 12 − 6 = 6 ATP."]},
      {kind:"writing",prompt:"A cell suddenly stops regenerating NAD. Explain why this can reduce glycolytic ATP production even if glucose concentration stays high.",hints:["Trace the route from the oxidation step to ATP formation."],points:["The available NAD is reduced during oxidation of triose phosphate.","Without regeneration, less NAD remains available, so oxidation of triose phosphate slows.","The later reactions that transfer phosphate to ADP slow, reducing ATP production despite a supply of glucose."]},
    ],
    catchup:"a5-glycolysis", specification:"3.5.2", schemaVersion:1,
  },
  a6homeo: {
    id:"a6homeo", title:"Principles of homeostasis", topics:["a6"], papers:["p2","p3"],
    principle:"Why does your body need different responses when you are too hot and too cold?",
    stepHeadings:["Keep conditions within limits", "Trace a correcting response", "Respond in both directions", "Recognise amplification"],
    stepFigures:[null,null,null,"ALevelRegulationFigures:homeo/1"],
    model:[
      "Homeostasis keeps internal conditions within limits. Core temperature and blood pH affect enzyme activity. Blood glucose supplies a respiratory substrate. Its concentration also contributes to the water potential of blood: an increase in dissolved glucose tends to lower water potential if other conditions are unchanged.",
      "A receptor detects a departure from the usual range. A coordination centre processes the information, and effectors act. For example, a rise in core temperature triggers responses including increased sweating. As sweat evaporates, heat is transferred from the skin and the rise in temperature is counteracted.",
      "When core temperature falls, shivering generates heat through muscle activity. Cold therefore needs a different response from heat. In each case the effect opposes the original change. As the deviation reduces, the stimulus for the correcting response reduces too.",
      "In positive feedback the response reinforces the initial change. For example, during the rising phase of an action potential, sodium entry depolarises the membrane, opening more voltage-gated sodium channels. This reinforces depolarisation until the process is limited, including by channel inactivation."
    ],
    checks:[
      {kind:"choice",prompt:"Why does maintaining blood pH within limits help cells function?",options:[["Large pH changes can alter enzyme activity.",""],["All cell reactions are faster at the lowest pH.","Enzymes function best within particular pH ranges."],["Blood pH measures the energy released during respiration.","pH describes acidity. It is not a measurement of energy released."],["Blood pH has to equal the pH inside every organelle.","Different cellular compartments can have different pH values. Stable blood pH helps maintain conditions for normal cell function."]],answer:0,why:"Changes in pH can affect interactions in enzymes and alter how well they bind or act on their substrates.",hints:["Which molecules control how fast many cell reactions occur?"]},
      {kind:"choice",prompt:"In the response to a rise in core temperature, which change opposes the original rise?",options:[["Increased transfer of heat from the body",""],["Detection of the rise by receptors","Detection starts the response but does not itself increase heat transfer."],["Reduced heat transfer to the surroundings","Retaining heat would not counteract a rise."],["The brain signals sweat glands, but evaporation is prevented.","A signal alone does not increase evaporative heat loss. Heat transfer is what counteracts the rise."]],answer:0,why:"Heat loss can counteract the rise. This is a negative-feedback effect.",hints:["Trace beyond detection to what the effectors change."]},
      {kind:"choice",prompt:"A person’s core temperature falls. How does shivering help restore it?",options:[["Muscle activity generates heat, opposing the fall.",""],["Muscle activity transfers more heat from the skin, increasing the fall.","Shivering helps generate heat rather than driving the temperature further down."],["Shivering occurs only after core temperature rises back to its previous range.","It is part of the response to the fall."],["Shivering reduces the rate of respiration in muscles, conserving heat.","Active muscle contractions require ATP and generate heat. Reduced respiration would not explain that increase in heat production."]],answer:0,why:"Shivering is a correcting response when temperature falls. Increased sweating helps correct a rise.",hints:["Would this response widen or reduce the departure?"]},
      {kind:"choice",prompt:"A change opens membrane channels. The resulting ion movement causes more of those channels to open. Which feedback pattern is shown?",options:[["Positive feedback",""],["Negative feedback","The initial change is reinforced, rather than opposed."],["No feedback","The consequence feeds back to affect the channel opening that caused it."],["Both positive and negative feedback because ion movement follows the opening.","The sequence reinforces further opening. There is no opposing response in the described pathway."]],answer:0,why:"More channel opening causes more of the same effect, amplifying the original change.",hints:["Follow what the first response does to the process that started it."]},
    ],
    tasks:[
      {kind:"writing",guided:true,prompt:"A rise in body temperature increases sweating. Describe how this forms part of a negative-feedback loop.",hints:["Include the response, the effect on the deviation and how the stimulus changes."],points:["The rise is detected and sweating increases.","Evaporation transfers energy from the skin, opposing the rise.","As the rise is corrected, the stimulus for increased sweating lessens."]},
      {kind:"writing",prompt:"Blood glucose falls below its usual range. One response releases glucose from a store. A second response would remove glucose from the blood into a store. Explain which response should predominate and why separate responses help control blood glucose.",hints:["Pick the response whose effect opposes the initial change."],points:["Release from storage raises glucose concentration, opposing the fall.","Removal into storage could oppose a rise but would worsen a fall.","Distinct responses let the system correct deviations in either direction."]},
    ],
    catchup:"a6-homeo", specification:"3.6.4.1", schemaVersion:1,
  },

  a4biodiv: {
    "id": "a4biodiv",
    "title": "Index of diversity",
    "topics": [
      "a4"
    ],
    "papers": [
      "p2",
      "p3"
    ],
    "principle": "Species richness only counts species. The index of diversity, d = ⟦N(N − 1)|Σn(n − 1)⟧, also uses how many individuals each species has, so it shows how evenly they are spread.",
    "keyFigure": "ALevelCatchupFigures:biodiv/0",
    "links": [
      { "text": "Worked calculation and practice (opens in a new tab)", "href": "#practice-indiv", "newTab": true }
    ],
    "stepFigures": [
      null,
      "idiv/0",
      null,
      null,
      "idiv/1",
      null,
      null,
      null,
      null,
      null
    ],
    "stepPhotos": {"7": "barley-and-meadow"},
    "stepHeadings": [
      "",
      "Richness is not enough",
      "The formula",
      "Find N(N − 1)",
      "Find n(n − 1) for each species",
      "Add them up",
      "Divide",
      "What d tells you",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "Species richness is the number of different species in a community. It ignores how many individuals each species has. Two communities can have the same richness and very different biodiversity.",
      "The index of diversity is d = ⟦N(N − 1)|Σn(n − 1)⟧. N is the total number of organisms of all species. n is the number of organisms of one species. Σ means add up the values for every species.",
      "Start with the top of the fraction. Add up the individuals of every species to get N. Then work out N × (N − 1).",
      "Now the bottom of the fraction. For each species, work out n × (n − 1). A species with only one individual gives n(n − 1) = 1 × 0 = 0.",
      "Add the n(n − 1) values for all the species. That total is Σn(n − 1).",
      "Divide the top by the bottom: d = ⟦N(N − 1)|Σn(n − 1)⟧. Work out the top and the bottom first, then divide once.",
      "A higher index of diversity means a more diverse community, with individuals spread more evenly across species. A low index means one or two species dominate.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "A pond has 12 frogs, 8 newts and 5 snails. What is the species richness?",
        "options": [
          [
            "3",
            ""
          ],
          [
            "25",
            "That is the total number of individuals. Richness counts species."
          ],
          [
            "12",
            "That is the biggest count. Richness is the number of different species."
          ]
        ],
        "answer": 0,
        "why": "There are three different species, so the species richness is 3.",
        "hints": [
          "Count the kinds of animal, not the animals."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Communities P and Q both have 3 species and 30 individuals in total. Q has 28 of one species and 1 of each of the others. Which statement is correct?",
        "options": [
          [
            "Q has the same richness as P but is less diverse, because one species dominates",
            ""
          ],
          [
            "Q is more diverse than P because it has more individuals of one species",
            "More individuals of one species does not mean more diversity."
          ],
          [
            "Q and P are equally diverse because their richness is the same",
            "Richness ignores how evenly the individuals are spread."
          ]
        ],
        "answer": 0,
        "why": "Richness is the same (3), but nearly all the individuals in Q belong to one species, so Q is less diverse.",
        "hints": [
          "Look at how evenly the 30 individuals are shared between the species."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "In d = ⟦N(N − 1)|Σn(n − 1)⟧, what does n stand for?",
        "options": [
          [
            "The number of individuals of one species",
            ""
          ],
          [
            "The total number of individuals of all species",
            "That is N, with a capital letter."
          ],
          [
            "The number of species",
            "Species richness is not part of the formula. n is about individuals."
          ]
        ],
        "answer": 0,
        "why": "n is the number of individuals of a single species. Σ adds the n(n − 1) values for all the species.",
        "hints": [
          "Capital N is the whole sample. Lower-case n is one species."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sample has three species with 6, 3 and 1 individuals. N = 10. Calculate N(N − 1).",
        "answer": 90,
        "why": "N − 1 = 9, so N(N − 1) = 10 × 9 = 90.",
        "hints": [
          "Multiply N by one less than N."
        ],
        "numberFeedback": {
          "100": "That is N × N. The formula uses N × (N − 1).",
          "10": "That is N. Multiply it by (N − 1) = 9."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "One species has 6 individuals. Calculate n(n − 1) for that species.",
        "answer": 30,
        "why": "n − 1 = 5, so n(n − 1) = 6 × 5 = 30.",
        "hints": [
          "Multiply 6 by one less than 6."
        ],
        "numberFeedback": {
          "36": "That is n × n. The formula uses n × (n − 1).",
          "6": "That is n. Multiply it by (n − 1) = 5."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The three species have n(n − 1) values of 30, 6 and 0. Calculate Σn(n − 1).",
        "answer": 36,
        "why": "30 + 6 + 0 = 36.",
        "hints": [
          "Add the three values."
        ],
        "numberFeedback": {
          "90": "That is N(N − 1), the top of the fraction. Σn(n − 1) is the sum of the species values."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "For the same sample, N(N − 1) = 90 and Σn(n − 1) = 36. Calculate d.",
        "answer": 2.5,
        "why": "d = ⟦90|36⟧ = 2.5.",
        "hints": [
          "Divide the top (90) by the bottom (36)."
        ],
        "numberFeedback": {
          "0.4": "That divides the wrong way round. The top is N(N − 1) = 90.",
          "54": "That subtracts. Divide 90 by 36."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Community P has d = 3.22 and community Q has d = 1.15. What does this show?",
        "options": [
          [
            "P is more diverse than Q",
            ""
          ],
          [
            "Q is more diverse than P",
            "A higher index means more diversity."
          ],
          [
            "They are equally diverse",
            "The indices are different, so the diversity is different."
          ]
        ],
        "answer": 0,
        "why": "A higher index of diversity means a more diverse community.",
        "hints": [
          "Which community has the bigger d?"
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A sample of beetles contains four species with 7, 5, 3 and 1 individuals. Calculate the index of diversity, d = ⟦N(N − 1)|Σn(n − 1)⟧. Give your answer to 3 significant figures.",
        "answer": 3.53,
        "why": "N = 16, so N(N − 1) = 240. Σn(n − 1) = 42 + 20 + 6 + 0 = 68. d = ⟦240|68⟧ = 3.53.",
        "hints": [
          "Find N first, then N(N − 1), then each n(n − 1)."
        ],
        "numberFeedback": {
          "3.05": "That leaves out the minus 1 in the formula. Use N(N − 1) and n(n − 1).",
          "240": "That is only the top of the fraction. Divide by Σn(n − 1).",
          "68": "That is only the bottom of the fraction. Divide 240 by 68."
        },
        "worked": [
          "Add the individuals: N = 7 + 5 + 3 + 1 = 16.",
          "Top: N(N − 1) = 16 × 15 = 240.",
          "Bottom: 7 × 6 = 42, 5 × 4 = 20, 3 × 2 = 6, 1 × 0 = 0.",
          "Σn(n − 1) = 42 + 20 + 6 + 0 = 68.",
          "d = ⟦240|68⟧ = 3.53 (3 significant figures)."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sample has four species with 9, 6, 3 and 2 individuals. Calculate d. Give your answer to 3 significant figures.",
        "answer": 3.45,
        "why": "N = 20, so N(N − 1) = 380. Σn(n − 1) = 72 + 30 + 6 + 2 = 110. d = ⟦380|110⟧ = 3.45.",
        "hints": [
          "N(N − 1) ÷ Σn(n − 1), working out each part first."
        ],
        "numberFeedback": {
          "3.08": "That leaves out the minus 1. Use N(N − 1) and n(n − 1).",
          "380": "That is only the top of the fraction. Divide by Σn(n − 1)."
        }
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "A sample has two species with 4 and 2 individuals. Calculate Σn(n − 1).",
        "answer": 14,
        "hints": [
          "4 × 3 plus 2 × 1."
        ],
        "why": "4 × 3 = 12 and 2 × 1 = 2, so Σn(n − 1) = 14."
      },
      {
        "kind": "number",
        "prompt": "A sample has three species with 8, 4 and 3 individuals. Calculate the index of diversity, d = ⟦N(N − 1)|Σn(n − 1)⟧. Give your answer to 2 decimal places.",
        "answer": 2.84,
        "hints": [
          "N = 15. Work out N(N − 1) and each n(n − 1)."
        ],
        "why": "N = 15, so N(N − 1) = 210. Σn(n − 1) = 56 + 12 + 6 = 74. d = ⟦210|74⟧ = 2.84."
      }
    ],
    "catchup": "a4-biodiv",
    "specification": "3.4.6",
    "schemaVersion": 1
  },
  a5prodeff: {
    "id": "a5prodeff",
    "title": "Production and efficiency of energy transfer",
    "topics": [
      "a5"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "Producers store energy in biomass. Net production is what is left after respiration, and it is the energy available to the next trophic level. Percentage efficiency compares the net production of one level with the level before it.",
    "stepFigures": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepHeadings": [
      "",
      "Gross and net production",
      "Consumers",
      "Which energy passes on",
      "Percentage efficiency",
      "Calculate the efficiency",
      "Why efficiency is low",
      "Reading the units",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "Gross primary production (GPP) is the chemical energy store in the biomass that producers make by photosynthesis. Producers use some of it in respiration (R). What is left is net primary production: NPP = GPP − R. Production is a rate: energy stored per square metre of ground in one year, written kJ m⁻² year⁻¹.",
      "Consumers do not photosynthesise. For a consumer, N = I − (F + R). I is the chemical energy in the food it takes in. F is the energy lost in faeces and urine. R is the energy lost in respiration. N is the net production of the consumer.",
      "Only the net production of one trophic level is stored in biomass that the next level can eat. So the energy available to primary consumers is the producers' NPP, not their GPP.",
      "Percentage efficiency of energy transfer = ⟦net production of a trophic level|net production of the level before⟧ × 100%.",
      "Divide the lower trophic level's figure into the higher one's, then multiply by 100. Use the same units for both figures.",
      "Efficiency is low because not all of the biomass is eaten, not all of what is eaten is absorbed (some is lost in faeces and urine), and some of the energy absorbed is lost in respiration, mostly as heat.",
      "Productivity figures are rates. kJ m⁻² year⁻¹ means kilojoules of energy stored in biomass for each square metre of ground in one year.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "Why is only a small part of the energy at one trophic level passed on to the next?",
        "options": [
          [
            "Some is not eaten, some is lost in waste and some is lost in respiration",
            ""
          ],
          [
            "Energy is destroyed as it passes along a food chain",
            "Energy is not destroyed. It is transferred to the surroundings, mostly as heat."
          ],
          [
            "Consumers do not need energy for respiration",
            "Consumers respire, and this loses energy as heat."
          ]
        ],
        "answer": 0,
        "why": "Not all biomass is eaten or absorbed, and respiration transfers energy to the surroundings.",
        "hints": [
          "Think about what happens to the energy that is not stored in the consumer's biomass."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The gross primary production of a field is 18 000 kJ m⁻² year⁻¹. The producers lose 11 000 kJ m⁻² year⁻¹ in respiration. Calculate the net primary production.",
        "answer": 7000,
        "why": "NPP = GPP − R = 18 000 − 11 000 = 7 000 kJ m⁻² year⁻¹.",
        "hints": [
          "Subtract the respiratory loss from the gross production."
        ],
        "unit": "kJ m⁻² year⁻¹",
        "numberFeedback": {
          "29000": "That adds the two figures. NPP = GPP − R.",
          "11000": "That is the respiratory loss, R. Subtract it from GPP."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A herbivore takes in food with 5 000 kJ of energy. It loses 2 000 kJ in faeces and urine and 2 200 kJ in respiration. Calculate its net production, N = I − (F + R).",
        "answer": 800,
        "why": "F + R = 2 000 + 2 200 = 4 200. N = 5 000 − 4 200 = 800 kJ.",
        "hints": [
          "Add F and R first, then subtract the total from I."
        ],
        "unit": "kJ",
        "numberFeedback": {
          "3000": "That subtracts only F. Subtract F and R.",
          "2800": "That subtracts only R. Subtract F and R.",
          "9200": "That adds everything. N = I − (F + R)."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which value is the energy available to primary consumers?",
        "options": [
          [
            "The producers' net primary production",
            ""
          ],
          [
            "The producers' gross primary production",
            "Producers lose some of their GPP in respiration, so not all of it is stored in biomass."
          ],
          [
            "The primary consumers' respiratory loss",
            "That is energy lost from the consumer, not energy available to it."
          ]
        ],
        "answer": 0,
        "why": "Primary consumers can only eat what is stored in the producers' biomass, which is the NPP.",
        "hints": [
          "Which figure is what is left after the producers' respiration?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "The producers' net production is 8 000 and the primary consumers' net production is 800. Which calculation gives the percentage efficiency of transfer from producers to primary consumers?",
        "options": [
          [
            "⟦800|8 000⟧ × 100%",
            ""
          ],
          [
            "⟦8 000|800⟧ × 100%",
            "That divides the wrong way round. Divide the higher trophic level by the lower."
          ],
          [
            "8 000 − 800",
            "That subtracts. Efficiency is a percentage, so divide and multiply by 100."
          ]
        ],
        "answer": 0,
        "why": "Efficiency = ⟦net production of the primary consumers|net production of the producers⟧ × 100.",
        "hints": [
          "Which trophic level is the 'after' level?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The producers' net production is 20 000 kJ m⁻² year⁻¹. The primary consumers' net production is 1 600 kJ m⁻² year⁻¹. Calculate the percentage efficiency of transfer.",
        "answer": 8,
        "why": "⟦1 600|20 000⟧ × 100% = 8%.",
        "hints": [
          "Divide the primary consumers' figure by the producers' figure, then × 100."
        ],
        "unit": "%",
        "numberFeedback": {
          "12.5": "That divides the wrong way round. Divide 1 600 by 20 000.",
          "0.08": "That is the fraction. Multiply by 100 for a percentage."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which is a reason why the percentage efficiency of energy transfer is low?",
        "options": [
          [
            "Some of the energy absorbed is lost in respiration",
            ""
          ],
          [
            "Energy is destroyed when it is eaten",
            "Energy cannot be destroyed. It is transferred, mostly as heat."
          ],
          [
            "Consumers do not respire",
            "All living organisms respire, and this loses energy as heat."
          ]
        ],
        "answer": 0,
        "why": "Respiration transfers energy to the surroundings. Some biomass is also not eaten, and some is lost in faeces and urine.",
        "hints": [
          "Think about respiration, faeces and the parts that are not eaten."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "The net primary production of a field is 6 500 kJ m⁻² year⁻¹. What does this mean?",
        "options": [
          [
            "Each square metre of the producers stores 6 500 kJ of energy in new biomass each year",
            ""
          ],
          [
            "The whole field stores 6 500 kJ of energy in total",
            "The units include 'per square metre', so it is a rate for each square metre."
          ],
          [
            "The producers store 6 500 kJ of energy each square metre in a lifetime",
            "The units are per year, so it is a yearly rate."
          ]
        ],
        "answer": 0,
        "why": "m⁻² means per square metre and year⁻¹ means per year.",
        "hints": [
          "Read the units one part at a time."
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "In a grassland the gross primary production is 31 000 kJ m⁻² year⁻¹. The producers lose 19 000 kJ m⁻² year⁻¹ in respiration. The net production of the primary consumers is 600 kJ m⁻² year⁻¹. Calculate the percentage efficiency of energy transfer from the producers to the primary consumers.",
        "answer": 5,
        "why": "NPP = 31 000 − 19 000 = 12 000. Efficiency = ⟦600|12 000⟧ × 100% = 5%.",
        "hints": [
          "First find the producers' net production. Then divide."
        ],
        "unit": "%",
        "numberFeedback": {
          "1.9": "That uses GPP (31 000). The producers' net production is GPP − R = 12 000.",
          "0.05": "That is the fraction. Multiply by 100 for a percentage.",
          "20": "That divides the wrong way round. Divide 600 by 12 000."
        },
        "worked": [
          "Producers' NPP = GPP − R = 31 000 − 19 000 = 12 000.",
          "The energy available to primary consumers is the producers' NPP.",
          "Efficiency = ⟦600|12 000⟧ × 100.",
          "= 5%."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "In another grassland the gross primary production is 25 000 kJ m⁻² year⁻¹ and the producers lose 15 500 kJ m⁻² year⁻¹ in respiration. The primary consumers' net production is 760 kJ m⁻² year⁻¹. Calculate the percentage efficiency of energy transfer from producers to primary consumers.",
        "answer": 8,
        "why": "NPP = 25 000 − 15 500 = 9 500. Efficiency = ⟦760|9 500⟧ × 100% = 8%.",
        "hints": [
          "Find the producers' NPP first."
        ],
        "unit": "%",
        "numberFeedback": {
          "3": "That uses GPP (25 000). Use the producers' NPP, which is GPP − R."
        }
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "The gross primary production of a crop is 30 000 kJ m⁻² year⁻¹ and the producers lose 18 500 kJ m⁻² year⁻¹ in respiration. Calculate the net primary production.",
        "answer": 11500,
        "unit": "kJ m⁻² year⁻¹",
        "hints": [
          "NPP = GPP − R."
        ],
        "why": "30 000 − 18 500 = 11 500 kJ m⁻² year⁻¹."
      },
      {
        "kind": "number",
        "prompt": "The producers' net production is 9 000 kJ m⁻² year⁻¹ and the primary consumers' net production is 720 kJ m⁻² year⁻¹. Calculate the percentage efficiency of energy transfer from producers to primary consumers.",
        "answer": 8,
        "unit": "%",
        "hints": [
          "Divide the primary consumers' figure by the producers' figure, then multiply by 100."
        ],
        "why": "⟦720|9 000⟧ × 100% = 8%."
      }
    ],
    "catchup": "a5-productivity",
    "specification": "3.5.3",
    "schemaVersion": 1
  },
  a6dilution: {
    "id": "a6dilution",
    "title": "Dilutions and calibration",
    "topics": [
      "a6"
    ],
    "papers": [
      "p3"
    ],
    "principle": "A dilution series gives standard solutions of known concentration. The dilution factor tells you both how much weaker the new solution is and how much stock solution to use.",
    "stepFigures": [
      null,
      null,
      null,
      null,
      null,
      "dil/1",
      "dil/2",
      "ALevelColorimeterPreparation:glucal/1",
      "ALevelMetabolismPracticals:glucal/1",
      "dil/0",
      null,
      null,
      null
    ],
    "stepHeadings": [
      "",
      "Dilution factor",
      "New concentration",
      "Volume of stock",
      "A dilution series",
      "Make the six standards",
      "Carry out Benedict’s test",
      "Measure with the colorimeter",
      "Plot the calibration curve",
      "Read from the standards",
      "If the sample was diluted",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "Dilution factor = ⟦final volume|volume of stock solution⟧. For example, 2 cm³ of stock made up to 10 cm³ with water has a dilution factor of ⟦10|2⟧ = 5.",
      "Concentration after dilution = ⟦stock concentration|dilution factor⟧. A dilution factor of 5 makes the solution five times weaker.",
      "To make a standard, work out the volume of stock: stock volume = ⟦final volume|dilution factor⟧. Then add water to reach the final volume. Water volume = final volume − stock volume.",
      "In a dilution series each solution is made from the one before. In a twofold series each solution is half the concentration of the one before it: 8, 4, 2, 1 and so on.",
      "AQA’s method starts with a 10 mmol dm⁻³ glucose stock solution and makes six standards: 0, 2, 4, 6, 8 and 10 mmol dm⁻³. Each tube holds 2 cm³, so volume of stock = 2 cm³ × ⟦concentration needed|10⟧. Water makes up the rest.",
      "Add 2 cm³ of Benedict’s reagent to every tube, heat them all in a water bath at 90 °C for four minutes, then let them cool. With ordinary (qualitative) Benedict’s, more glucose gives more precipitate: blue changes through green, yellow and orange to a brick-red precipitate. Quantitative Benedict’s, used for the calibration here, gives a white precipitate and leaves less blue colour.",
      "Let the precipitate settle and move the clear liquid to a cuvette. Choose a red filter (680 nm for quantitative Benedict’s). Set the colorimeter to zero with the blank, here distilled water, then read every standard and the unknown sample in the same way.",
      "Plot glucose concentration on the x-axis, because you chose it, and absorbance on the y-axis, because you measured it. Plot the six points and draw a line or smooth curve of best fit. Only read values within the range of the standards.",
      "In the glucose practical you treat each standard with Benedict's reagent and measure absorbance in a colorimeter. More glucose leaves a paler solution, so the absorbance falls as the concentration rises. Read the unknown's concentration from the standards.",
      "If you diluted the unknown sample before testing it, the concentration you read off is for the diluted sample. Multiply it by the dilution factor to get the concentration of the original sample.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "A student mixes 1 cm³ of a coloured solution with 9 cm³ of water. Compared with the original, the new solution is…",
        "options": [
          [
            "less concentrated, because the same solute is spread through a larger volume",
            ""
          ],
          [
            "more concentrated, because there is more liquid",
            "Adding water lowers the concentration."
          ],
          [
            "the same concentration, because the colour is the same",
            "The colour would be paler. The concentration has fallen."
          ]
        ],
        "answer": 0,
        "why": "The amount of solute is the same but the volume is ten times larger, so the concentration is lower.",
        "hints": [
          "What does adding water do to the amount of solute in each cm³?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "3 cm³ of stock solution is made up to 12 cm³ with water. Calculate the dilution factor.",
        "answer": 4,
        "why": "Dilution factor = ⟦final volume|stock volume⟧ = ⟦12|3⟧ = 4.",
        "hints": [
          "Divide the final volume by the volume of stock."
        ],
        "numberFeedback": {
          "9": "That is the volume of water added. Divide the final volume (12) by the stock volume (3).",
          "36": "That multiplies. Divide 12 by 3."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A stock solution has a concentration of 20 mmol dm⁻³. It is diluted by a dilution factor of 4. What is the new concentration?",
        "answer": 5,
        "why": "⟦20|4⟧ = 5 mmol dm⁻³.",
        "hints": [
          "Divide the stock concentration by the dilution factor."
        ],
        "unit": "mmol dm⁻³",
        "numberFeedback": {
          "80": "That multiplies. A dilution lowers the concentration, so divide."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A student needs 10 cm³ of solution at a dilution factor of 5. What volume of stock solution is needed?",
        "answer": 2,
        "why": "Stock volume = ⟦final volume|dilution factor⟧ = ⟦10|5⟧ = 2 cm³.",
        "hints": [
          "Divide the final volume by the dilution factor."
        ],
        "unit": "cm³",
        "numberFeedback": {
          "50": "That multiplies. Divide 10 by 5.",
          "8": "That is the volume of water to add. The question asks for the stock volume."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A twofold dilution series starts with a 16 mmol dm⁻³ solution. Each solution is half the concentration of the one before. What is the concentration of the fourth solution?",
        "answer": 2,
        "why": "16, 8, 4, 2. The fourth solution is 2 mmol dm⁻³.",
        "hints": [
          "Halve three times."
        ],
        "unit": "mmol dm⁻³",
        "numberFeedback": {
          "4": "That is the third solution. Halve once more.",
          "1": "That is the fifth solution. The first solution is the 16."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "What volume of stock solution is needed for 2 cm³ of the 6 mmol dm⁻³ standard? Give your answer in cm³.",
        "answer": 1.2,
        "why": "2 × ⟦6|10⟧ = 1.2 cm³ of stock, made up with 0.8 cm³ of water.",
        "hints": [
          "6 is what fraction of 10?"
        ],
        "unit": "cm³",
        "numberFeedback": {
          "0.8": "That is the volume of water. The question asks for the stock solution.",
          "6": "That is the concentration. Find 6 tenths of 2 cm³."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why are all the tubes given the same volume of Benedict’s and the same heating?",
        "options": [
          [
            "So that colour differences are caused by glucose concentration",
            ""
          ],
          [
            "So that every tube ends up with the same amount of precipitate",
            "More glucose should still give more precipitate."
          ],
          [
            "So that the glucose stays unreacted until it is measured",
            "Heating is what makes glucose react."
          ],
          [
            "So that the precipitate settles equally fast in every tube",
            "Settling speed is not what is being compared."
          ]
        ],
        "answer": 0,
        "why": "Only the glucose concentration should differ between tubes.",
        "hints": [
          "Which one variable is meant to change?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Why is the colorimeter set to zero with a blank before the readings?",
        "options": [
          [
            "So that the readings start from the same reference",
            ""
          ],
          [
            "So that the glucose in each sample reacts completely",
            "Zeroing changes the instrument, not the reaction."
          ],
          [
            "So that every standard gives an identical absorbance",
            "The standards should give different readings."
          ],
          [
            "So that the precipitate dissolves before each reading",
            "Zeroing does not change the contents of a cuvette."
          ]
        ],
        "answer": 0,
        "why": "The blank sets the reference that all readings are compared with.",
        "hints": [
          "What would happen to your readings without a shared starting point?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which variable goes on the x-axis of the calibration curve?",
        "options": [
          [
            "Glucose concentration of the standards",
            ""
          ],
          [
            "Absorbance measured by the colorimeter",
            "Absorbance is what you measure, so it goes on the y-axis."
          ],
          [
            "Volume of Benedict’s reagent in each tube",
            "That volume is kept the same, so it is not plotted."
          ],
          [
            "Temperature of the water bath used to heat",
            "The temperature is kept the same, so it is not plotted."
          ]
        ],
        "answer": 0,
        "why": "The independent variable goes on the x-axis.",
        "hints": [
          "Which value did you decide before the experiment?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A treated unknown sample has an absorbance of 0.45. Use the standards in the table. What is its glucose concentration?",
        "answer": 5,
        "why": "The absorbance falls by 0.18 for every 2 mmol dm⁻³. 0.45 is halfway between 0.54 (4) and 0.36 (6), so the concentration is 5 mmol dm⁻³.",
        "hints": [
          "0.45 lies between the readings for 4 and 6."
        ],
        "unit": "mmol dm⁻³",
        "numberFeedback": {
          "4": "0.54 is the absorbance for 4. The unknown has a lower absorbance, so it has more glucose.",
          "6": "0.36 is the absorbance for 6. The unknown has a higher absorbance, so it has less glucose.",
          "0.45": "That is the absorbance. The question asks for the concentration."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The unknown sample was diluted 1 in 5 before it was tested. The concentration read from the standards was 2.4 mmol dm⁻³. What was the concentration of the original sample?",
        "answer": 12,
        "why": "The sample was diluted by a factor of 5, so multiply: 2.4 × 5 = 12 mmol dm⁻³.",
        "hints": [
          "Multiply the reading by the dilution factor."
        ],
        "unit": "mmol dm⁻³",
        "numberFeedback": {
          "0.48": "That divides. The reading is for the diluted sample, so multiply by the dilution factor.",
          "2.4": "That is the reading for the diluted sample. Multiply by the dilution factor."
        }
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A student needs 25 cm³ of a 0.4 mmol dm⁻³ glucose standard. The stock solution is 10 mmol dm⁻³. What volume of stock solution is needed? Give your answer in cm³.",
        "answer": 1,
        "why": "Dilution factor = ⟦10|0.4⟧ = 25. Stock volume = ⟦25|25⟧ = 1 cm³.",
        "hints": [
          "Find the dilution factor from the two concentrations first."
        ],
        "unit": "cm³",
        "numberFeedback": {
          "25": "That is the final volume, and also the dilution factor here. The stock volume is the final volume ÷ the dilution factor.",
          "24": "That is the volume of water to add. The question asks for the stock volume.",
          "0.04": "That divides the concentrations the wrong way round. The dilution factor is stock ÷ new concentration."
        },
        "worked": [
          "Dilution factor = ⟦stock concentration|new concentration⟧ = ⟦10|0.4⟧ = 25.",
          "Stock volume = ⟦final volume|dilution factor⟧ = ⟦25|25⟧ = 1 cm³.",
          "Water to add = 25 − 1 = 24 cm³."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A student needs 50 cm³ of a 0.5 mmol dm⁻³ glucose standard from a 20 mmol dm⁻³ stock. What volume of stock solution is needed? Give your answer in cm³.",
        "answer": 1.25,
        "why": "Dilution factor = ⟦20|0.5⟧ = 40. Stock volume = ⟦50|40⟧ = 1.25 cm³.",
        "hints": [
          "Dilution factor first, then final volume ÷ dilution factor."
        ],
        "unit": "cm³",
        "numberFeedback": {
          "40": "That is the dilution factor. Divide the final volume by it.",
          "48.75": "That is the volume of water to add. The question asks for the stock volume."
        }
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "5 cm³ of stock solution is mixed with 20 cm³ of water. Calculate the dilution factor.",
        "answer": 5,
        "hints": [
          "Final volume = 5 + 20 = 25 cm³. Divide by the stock volume."
        ],
        "why": "⟦25|5⟧ = 5."
      },
      {
        "kind": "number",
        "prompt": "A student needs 20 cm³ of a 2 mmol dm⁻³ glucose standard from a 10 mmol dm⁻³ stock. What volume of stock solution is needed? Give your answer in cm³.",
        "answer": 4,
        "unit": "cm³",
        "hints": [
          "Dilution factor = ⟦10|2⟧. Then final volume ÷ dilution factor."
        ],
        "why": "Dilution factor 5. Stock volume = ⟦20|5⟧ = 4 cm³."
      }
    ],
    "catchup": "a6-glucal",
    "specification": "3.6.4.2",
    "schemaVersion": 1
  },
  a6sarcomere: {
    "id": "a6sarcomere",
    "title": "Sarcomeres: structure and calculations",
    "topics": [
      "a6"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "A sarcomere runs from one Z line to the next. When it contracts, actin slides over myosin, so the sarcomere, the I band and the H zone get shorter. The A band stays the same length.",
    "stepFigures": [
      null,
      "sarc/0",
      "sarc/0",
      null,
      null,
      null,
      "sarc/1",
      null,
      null,
      null
    ],
    "stepPhotos": {"7": "sarcomeres-tem"},
    "stepHeadings": [
      "",
      "Parts of a sarcomere",
      "What changes in contraction",
      "Sarcomere length",
      "Find a band length",
      "How much it shortens",
      "Percentage change",
      "Lengths from a micrograph",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "A muscle is made of muscle fibres. Each fibre contains myofibrils, and each myofibril is a row of repeating units called sarcomeres. A sarcomere runs from one Z line to the next. Thin actin filaments are attached to the Z lines. Thick myosin filaments are in the middle. The A band is the length of the myosin. The I band has actin only. The H zone has myosin only.",
      "When the muscle contracts, myosin heads pull the actin filaments inwards, so the filaments slide past each other. The filaments do not get shorter. The Z lines move closer together, so the sarcomere, the I band and the H zone get shorter. The A band stays the same length because the myosin filaments do not change length.",
      "Sarcomere length is the distance from one Z line to the next. Each sarcomere has one whole A band. Each end has half an I band, and the two halves make one whole I band. So sarcomere length = A band + I band.",
      "The A band does not change during contraction, so you can use one A band length for the relaxed and the contracted sarcomere. To find the I band, subtract: I band = sarcomere length − A band.",
      "To find how much a sarcomere shortens, subtract: shortening = relaxed length − contracted length. Use the same units for both lengths.",
      "Percentage change = ⟦change|original value⟧ × 100. The original value is the relaxed length, so percentage shortening = ⟦shortening|relaxed length⟧ × 100. The table shows the lengths used in this lesson.",
      "An electron micrograph shows a sarcomere larger than it really is. Actual length = ⟦image length|magnification⟧. Convert the image length to the unit you want first: 1 mm = 1000 µm.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "Muscles are arranged in antagonistic pairs. What does this mean?",
        "options": [
          [
            "When one muscle contracts, the other relaxes",
            ""
          ],
          [
            "Both muscles contract together to push the bone",
            "Muscles can only pull. They cannot push."
          ],
          [
            "Each muscle can contract and relax without the other",
            "In an antagonistic pair the two muscles work against each other. One contracts while the other relaxes."
          ]
        ],
        "answer": 0,
        "why": "Muscles can only pull. In an antagonistic pair, one contracts and pulls the bone while the other relaxes, and then the roles swap to move the bone back.",
        "hints": [
          "Muscles can only pull, not push. How could a bone be moved back?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which region of a sarcomere contains only actin filaments?",
        "options": [
          [
            "The I band",
            ""
          ],
          [
            "The H zone",
            "The H zone has myosin only."
          ],
          [
            "The A band",
            "The A band is the whole length of the myosin. Part of it also contains actin."
          ]
        ],
        "answer": 0,
        "why": "The I band is the region where there is only actin. The H zone has only myosin. The A band is the length of the myosin.",
        "hints": [
          "Which band is on either side of a Z line?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "During contraction, which of these stays the same length?",
        "options": [
          [
            "The A band",
            ""
          ],
          [
            "The I band",
            "The I band gets shorter because the actin slides over the myosin."
          ],
          [
            "The H zone",
            "The H zone gets shorter and may disappear."
          ],
          [
            "The sarcomere",
            "The Z lines move closer together, so the sarcomere gets shorter."
          ]
        ],
        "answer": 0,
        "why": "The A band is the length of the myosin filaments. They do not get shorter, so the A band stays the same.",
        "hints": [
          "Which part is made by the filaments that do not change length?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A relaxed sarcomere has an A band of 1.6 µm and an I band of 0.8 µm. Calculate the length of the sarcomere in µm.",
        "answer": 2.4,
        "why": "Sarcomere length = A band + I band = 1.6 + 0.8 = 2.4 µm.",
        "hints": [
          "Add the A band and the I band."
        ],
        "unit": "µm",
        "numberFeedback": {
          "0.8": "That is the I band. Add the A band as well.",
          "1.6": "That is the A band. Add the I band as well."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A contracted sarcomere is 1.8 µm long. Its A band is 1.6 µm. Calculate the length of its I band in µm.",
        "answer": 0.2,
        "why": "I band = sarcomere length − A band = 1.8 − 1.6 = 0.2 µm.",
        "hints": [
          "Subtract the A band from the sarcomere length."
        ],
        "unit": "µm",
        "numberFeedback": {
          "3.4": "That adds the two lengths. Subtract the A band from the sarcomere length.",
          "1.6": "That is the A band, which does not change. Subtract it from 1.8."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sarcomere is 2.4 µm long when relaxed and 1.8 µm long when contracted. By how many µm does it shorten?",
        "answer": 0.6,
        "why": "Shortening = 2.4 − 1.8 = 0.6 µm.",
        "hints": [
          "Subtract the contracted length from the relaxed length."
        ],
        "unit": "µm",
        "numberFeedback": {
          "4.2": "That adds the two lengths. Subtract them.",
          "1.8": "That is the contracted length. Subtract it from 2.4."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "The sarcomere shortens by 0.6 µm from a relaxed length of 2.4 µm. Calculate the percentage decrease in its length.",
        "answer": 25,
        "why": "⟦0.6|2.4⟧ × 100% = 25%.",
        "hints": [
          "Divide the change by the relaxed length, then multiply by 100."
        ],
        "unit": "%",
        "numberFeedback": {
          "33.3": "That divides by the contracted length (1.8 µm). Use the relaxed length, the original value.",
          "0.25": "That is the answer as a fraction. Multiply by 100 to give a percentage.",
          "0.6": "That is the shortening in µm. Divide it by 2.4 and multiply by 100."
        }
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A sarcomere measures 36 mm on a micrograph with a magnification of ×15 000. Calculate its actual length in µm.",
        "answer": 2.4,
        "why": "36 mm = 36 000 µm. Actual length = ⟦36 000|15 000⟧ = 2.4 µm.",
        "hints": [
          "Change mm to µm first, then divide by the magnification."
        ],
        "unit": "µm",
        "numberFeedback": {
          "0.0024": "That is the length in mm. Multiply by 1000 to give µm.",
          "540000": "That multiplies by the magnification. Actual length = ⟦image length|magnification⟧."
        }
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A relaxed sarcomere measures 44 mm on a micrograph with a magnification of ×20 000. When the muscle contracts, the sarcomere is 1.7 µm long. Calculate the percentage decrease in the length of the sarcomere. Give your answer to 3 significant figures.",
        "answer": 22.7,
        "why": "Relaxed length = ⟦44 000 µm|20 000⟧ = 2.2 µm. Shortening = 2.2 − 1.7 = 0.5 µm. Percentage decrease = ⟦0.5|2.2⟧ × 100% = 22.7%.",
        "hints": [
          "Find the actual relaxed length first. Then find the shortening, then the percentage."
        ],
        "unit": "%",
        "numberFeedback": {
          "29.4": "That divides by the contracted length (1.7 µm). Use the relaxed length, the original value.",
          "0.227": "That is the answer as a fraction. Multiply by 100 to give a percentage.",
          "0.5": "That is the shortening in µm. Divide it by the relaxed length and multiply by 100."
        },
        "worked": [
          "Convert 44 mm to µm: 44 × 1000 = 44 000 µm.",
          "Actual relaxed length = ⟦44 000|20 000⟧ = 2.2 µm.",
          "Shortening = 2.2 − 1.7 = 0.5 µm.",
          "Percentage decrease = ⟦0.5|2.2⟧ × 100% = 22.7% (3 significant figures)."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "A relaxed sarcomere is 2.5 µm long and its A band is 1.6 µm long. When the muscle contracts, the sarcomere shortens by 28%. Calculate the length of the I band in the contracted sarcomere in µm.",
        "answer": 0.2,
        "why": "Shortening = 28% of 2.5 = 0.7 µm. Contracted length = 2.5 − 0.7 = 1.8 µm. I band = 1.8 − 1.6 = 0.2 µm.",
        "hints": [
          "Find 28% of 2.5 µm. Subtract it to get the contracted length, then subtract the A band."
        ],
        "unit": "µm",
        "numberFeedback": {
          "0.7": "That is the shortening. Subtract it from 2.5, then subtract the A band.",
          "1.8": "That is the contracted sarcomere length. Subtract the A band to find the I band.",
          "0.9": "That is the I band of the relaxed sarcomere. Use the contracted length."
        }
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "A sarcomere is 2.2 µm long when relaxed and 1.6 µm long when contracted. By how many µm does it shorten?",
        "answer": 0.6,
        "unit": "µm",
        "hints": [
          "Subtract the contracted length from the relaxed length."
        ],
        "why": "2.2 − 1.6 = 0.6 µm."
      },
      {
        "kind": "number",
        "prompt": "A sarcomere is 2.0 µm long when relaxed and 1.5 µm long when contracted. Calculate the percentage decrease in its length.",
        "answer": 25,
        "unit": "%",
        "hints": [
          "Shortening = 0.5 µm. Divide by the relaxed length, then multiply by 100."
        ],
        "why": "Shortening = 2.0 − 1.5 = 0.5 µm. ⟦0.5|2.0⟧ × 100% = 25%."
      }
    ],
    "catchup": "a6-muscle",
    "specification": "3.6.3",
    "schemaVersion": 1
  },
  a6taxes: {
    "id": "a6taxes",
    "title": "Taxes, kineses and choice-chamber data",
    "topics": [
      "a6"
    ],
    "papers": [
      "p1",
      "p3"
    ],
    "principle": "A taxis is a directional movement towards or away from a stimulus. A kinesis is a change in the speed or turning of movement that does not depend on direction. A choice chamber records where animals end up, so the counts alone cannot tell you which response happened.",
    "stepFigures": [
      null,
      null,
      null,
      null,
      "wood/0",
      null,
      "wood/1",
      null,
      null,
      null
    ],
    "stepPhotos": {"2": "woodlouse"},
    "stepHeadings": [
      "",
      "Taxis and kinesis",
      "Woodlice and kinesis",
      "The choice chamber (RP10)",
      "Counts to percentages",
      "What no preference looks like",
      "Repeats and the mean",
      "What the counts cannot show",
      "Put it together",
      "Try another"
    ],
    "model": [
      "",
      "A taxis is a movement of the whole organism towards a stimulus (positive taxis) or away from it (negative taxis). The movement is directional. A kinesis is not directional. The animal changes how fast it moves or how often it turns, depending on how strong the stimulus is.",
      "Woodlice lose water easily. In dry air they move faster and turn less, so they leave dry places quickly. In damp air they move more slowly and turn more, so they stay. This is a kinesis. Over time more woodlice end up in the damp places, even though no animal heads towards the damp on purpose.",
      "In required practical 10 you put animals in a choice chamber with two sides that differ in one factor, such as damp and dry. You count how many are on each side at set times. Keep everything else the same, such as temperature, light and the number of animals. Handle the animals gently and return them to their habitat afterwards.",
      "Counts depend on how many animals you used, so change them to percentages. Percentage on one side = ⟦number on that side|total number of animals⟧ × 100. The table shows one student's results for 10 woodlice.",
      "If the animals had no preference for either side, you would expect about half on each side by chance: 50%. Results that are very different from 50%, and that are repeated, suggest the animals do respond to the difference between the two sides.",
      "One trial can be affected by chance, so repeat it and calculate a mean. Mean = ⟦total of the repeats|number of repeats⟧. Use the same total number of animals in each repeat so you can compare them. The table shows three repeats.",
      "The counts show where the animals ended up. They do not show how they got there. To decide between a taxis and a kinesis you need extra observations, such as the speed of movement or the number of turns on each side.",
      "Now put the steps together on an exam-style question. Try it first. If you get stuck, open Show the working.",
      "The same method, with different numbers."
    ],
    "checks": [
      {
        "label": "Prior learning check",
        "kind": "choice",
        "prompt": "What is a stimulus?",
        "options": [
          [
            "A change in the environment that an organism detects",
            ""
          ],
          [
            "A movement made by a muscle",
            "That is a response. A stimulus is the change that triggers it."
          ],
          [
            "A chemical made by a gland",
            "That describes a hormone."
          ]
        ],
        "answer": 0,
        "why": "A stimulus is a change in the environment that an organism detects. The organism then responds to it.",
        "hints": [
          "Is it the change, or what the organism does about it?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "An animal turns more often and moves more slowly when the stimulus is strong. It does not head in any one direction. This is a…",
        "options": [
          [
            "kinesis",
            ""
          ],
          [
            "positive taxis",
            "A taxis is a directional movement towards a stimulus."
          ],
          [
            "negative taxis",
            "A taxis is a directional movement away from a stimulus."
          ]
        ],
        "answer": 0,
        "why": "The animal changes its speed and turning rate with the strength of the stimulus. It does not move in a particular direction, so this is a kinesis.",
        "hints": [
          "Is the movement directional, or does only the speed or turning change?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "Which statement about woodlice is best?",
        "options": [
          [
            "They move faster in dry air and slower in damp air, so more end up in damp places",
            ""
          ],
          [
            "They sense the damp side and move straight towards it",
            "That describes a taxis. Woodlice show a kinesis."
          ],
          [
            "They stop moving as soon as they reach any damp place",
            "They slow down and turn more in damp air. They do not stop completely."
          ]
        ],
        "answer": 0,
        "why": "Faster movement in dry air and slower movement in damp air lets woodlice gather in damp places without moving towards them in a particular direction.",
        "hints": [
          "Remember what happens to their speed in dry and in damp air."
        ]
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "In a choice chamber experiment on humidity, which of these should be kept the same on both sides?",
        "options": [
          [
            "The temperature and the light intensity",
            ""
          ],
          [
            "The humidity",
            "Humidity is the variable being investigated, so it differs between the two sides."
          ],
          [
            "Nothing, because the animals move around",
            "Control variables should still be the same on both sides."
          ]
        ],
        "answer": 0,
        "why": "Only the humidity should differ. Temperature, light and the number of animals are control variables.",
        "hints": [
          "Which factor is being tested, and which factors are not?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "After 10 minutes, 8 of the 10 woodlice are on the damp side. Calculate the percentage on the damp side.",
        "answer": 80,
        "why": "⟦8|10⟧ × 100% = 80%.",
        "hints": [
          "Divide the number on the damp side by the total number of woodlice and multiply by 100."
        ],
        "unit": "%",
        "numberFeedback": {
          "0.8": "That is the answer as a fraction. Multiply by 100 to give a percentage.",
          "8": "That is the number of woodlice. Divide by the total (10) and multiply by 100.",
          "20": "That is the percentage on the dry side. Use the damp side."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "With no preference, how many of 10 woodlice would you expect on the damp side?",
        "options": [
          [
            "About 5",
            ""
          ],
          [
            "All 10",
            "If the animals have no preference, the numbers on each side should be similar."
          ],
          [
            "None",
            "If the animals have no preference, the numbers on each side should be similar."
          ]
        ],
        "answer": 0,
        "why": "With no preference you expect about half on each side: about 5 of 10, which is 50%.",
        "hints": [
          "How would a coin toss split 10 animals?"
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "In three repeats, 6, 8 and 7 of 10 woodlice are on the damp side. Calculate the mean number on the damp side.",
        "answer": 7,
        "why": "Total = 6 + 8 + 7 = 21. Mean = ⟦21|3⟧ = 7.",
        "hints": [
          "Add the three numbers and divide by 3."
        ],
        "numberFeedback": {
          "21": "That is the total. Divide it by the number of repeats (3).",
          "8": "That is the largest value. Add all three and divide by 3."
        }
      },
      {
        "label": "Quick check",
        "kind": "choice",
        "prompt": "More woodlice end up on the damp side. Which extra observation would help to show that this is a kinesis and not a taxis?",
        "options": [
          [
            "Measure how fast they move and how often they turn on each side",
            ""
          ],
          [
            "Count them again after 15 minutes",
            "Another count gives only positions. It does not show how they move."
          ],
          [
            "Use more woodlice",
            "More woodlice make the sample more representative. They do not show the type of response."
          ]
        ],
        "answer": 0,
        "why": "A kinesis is a change in speed or turning. Measuring speed and turning on each side shows whether the movement changes with the humidity.",
        "hints": [
          "A kinesis is about how the animal moves, not just where it ends up."
        ]
      },
      {
        "label": "Try this question",
        "kind": "number",
        "prompt": "A student puts 20 woodlice in a choice chamber with a damp side and a dry side. After 10 minutes, 14 woodlice are on the damp side. The student repeats the test twice. In the repeats there are 15 and 16 woodlice on the damp side. Calculate the mean percentage of the woodlice on the damp side.",
        "answer": 75,
        "why": "Mean number on the damp side = ⟦14 + 15 + 16|3⟧ = 15. Percentage = ⟦15|20⟧ × 100% = 75%.",
        "hints": [
          "Find the mean number on the damp side first. Then change it to a percentage of 20."
        ],
        "unit": "%",
        "numberFeedback": {
          "15": "That is the mean number of woodlice. Divide by 20 and multiply by 100 to give a percentage.",
          "0.75": "That is the answer as a fraction. Multiply by 100 to give a percentage.",
          "45": "That is the total number on the damp side. Find the mean, then change it to a percentage of 20."
        },
        "worked": [
          "Total on the damp side = 14 + 15 + 16 = 45.",
          "Mean = ⟦45|3⟧ = 15 woodlice.",
          "Percentage = ⟦15|20⟧ × 100% = 75%."
        ]
      },
      {
        "label": "Quick check",
        "kind": "number",
        "prompt": "In a choice chamber with 12 maggots, the numbers on the dark side in three repeats are 10, 11 and 9. Calculate the mean percentage of maggots on the dark side. Give your answer to 3 significant figures.",
        "answer": 83.3,
        "why": "Mean = ⟦10 + 11 + 9|3⟧ = 10. So ⟦10|12⟧ × 100% = 83.3%.",
        "hints": [
          "Mean first, then the percentage of 12."
        ],
        "unit": "%",
        "numberFeedback": {
          "10": "That is the mean number. Divide by 12 and multiply by 100.",
          "30": "That is the total. Find the mean, then change it to a percentage of 12.",
          "0.833": "That is the answer as a fraction. Multiply by 100 to give a percentage."
        }
      }
    ],
    "tasks": [
      {
        "kind": "number",
        "guided": true,
        "prompt": "In a choice chamber, 7 of 8 woodlice are on the damp side. Calculate the percentage on the damp side.",
        "answer": 87.5,
        "unit": "%",
        "hints": [
          "Divide 7 by 8, then multiply by 100."
        ],
        "why": "⟦7|8⟧ × 100% = 87.5%."
      },
      {
        "kind": "number",
        "prompt": "Three repeats of a choice chamber test with 10 woodlice give 7, 9 and 8 on the damp side. Calculate the mean percentage on the damp side.",
        "answer": 80,
        "unit": "%",
        "hints": [
          "Find the mean number first. Then divide by 10 and multiply by 100."
        ],
        "why": "Mean = ⟦7 + 9 + 8|3⟧ = 8. ⟦8|10⟧ × 100% = 80%."
      }
    ],
    "catchup": "a6-taxes",
    "specification": "3.6.1.1",
    "schemaVersion": 1
  },
});
