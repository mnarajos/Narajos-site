/* Bounded retrieval sequence: inert electrodes unless stated. */
export const electrolysisQuestions = [
  {
    prompt: "Why does solid sodium chloride not conduct electricity?",
    answer: "Its ions cannot move through the solid.",
    reasoning: "The charged ions are held in fixed positions in the solid lattice.",
    options: [{label: "It has no ions.", feedback: "Solid sodium chloride contains ions, but they are held in a lattice."}, {label: "Its ions have lost their charge.", feedback: "The ions remain charged; consider whether they can move."}],
    hint: "Think about whether charged particles can move through a solid lattice.",
    supportTeaching: "Electrolysis needs mobile charged particles. In a solid ionic lattice the ions are held in fixed positions; when molten or dissolved they can move."
  },
  {
    prompt: "In molten sodium chloride, where do sodium ions move?",
    answer: "To the negative electrode.",
    reasoning: "Sodium ions are positive, so they move towards the negative electrode (cathode).",
    options: [{label: "To the positive electrode.", feedback: "Sodium ions are positive; opposite charges attract."}, {label: "They cannot move.", feedback: "Melting frees the ions to move."}],
    hint: "Sodium ions have a positive charge. Which electrode attracts them?",
    hintTerm: {id: "gcse-ion", label: "ions"},
    supportTeaching: "In a molten ionic compound, ions are free to move. Positive ions move to the negative cathode; negative ions move to the positive anode."
  },
  {
    prompt: "Molten sodium chloride is electrolysed using inert electrodes. What forms at the positive electrode?",
    answer: "Chlorine.",
    reasoning: "Chloride ions move to the positive anode and lose electrons to form chlorine.",
    options: [{label: "Sodium.", feedback: "Positive sodium ions move to the negative electrode."}, {label: "Oxygen.", feedback: "Molten sodium chloride contains sodium and chloride ions, with no water present."}],
    hint: "Which negative ion is present in molten sodium chloride?",
    supportTeaching: "Molten sodium chloride contains mobile sodium and chloride ions. Chloride ions move to the positive anode and lose electrons, forming chlorine."
  },
  {
    prompt: "Why can sodium chloride solution produce hydrogen at the negative electrode?",
    answer: "Water is present and can supply hydrogen.",
    reasoning: "In aqueous sodium chloride, hydrogen is discharged at the cathode because sodium is more reactive than hydrogen.",
    options: [{label: "Chloride ions become hydrogen.", feedback: "Chloride ions contain chlorine, not hydrogen."}, {label: "Molten salt contains water.", feedback: "Aqueous means dissolved in water; molten means melted."}],
    hint: "Aqueous means dissolved in water. What does water add to the system?",
    supportTeaching: "Aqueous solutions contain water as well as dissolved ions. At the negative electrode, hydrogen forms if the metal is more reactive than hydrogen; otherwise the metal forms."
  },
  {
    prompt: "Concentrated sodium chloride solution is electrolysed with inert electrodes. Which products form?",
    answer: "Hydrogen at the negative electrode and chlorine at the positive electrode.",
    reasoning: "Sodium is more reactive than hydrogen, so hydrogen forms at the cathode. Concentrated chloride solution gives chlorine at the anode.",
    options: [{label: "Sodium at the negative electrode and chlorine at the positive electrode.", feedback: "In this aqueous solution hydrogen forms instead of the more reactive sodium."}, {label: "Chlorine at the negative electrode and hydrogen at the positive electrode.", feedback: "Hydrogen forms at the negative electrode; chloride ions move to the positive electrode."}],
    hint: "First decide what forms at the negative electrode, then consider the concentrated chloride solution.",
    supportTeaching: "With inert electrodes, hydrogen forms at the cathode in aqueous sodium chloride. Concentrated chloride ions are discharged at the anode to form chlorine; concentration affects the anode product."
  },
  {
    prompt: "Copper sulfate solution is electrolysed with inert electrodes. What forms at the negative electrode?",
    answer: "Copper.",
    reasoning: "Copper is less reactive than hydrogen, so copper ions gain electrons at the cathode to form copper.",
    options: [{label: "Hydrogen.", feedback: "Compare copper with hydrogen in the reactivity series."}, {label: "Oxygen.", feedback: "Oxygen can form at the positive electrode, not the negative electrode."}],
    hint: "Use the reactivity series to compare copper with hydrogen.",
    hintTerm: {id: "gcse-reactivity-series", label: "reactivity series"},
    supportTeaching: "For an aqueous solution with inert electrodes, a metal less reactive than hydrogen is deposited at the negative electrode. Copper ions gain electrons to form copper."
  },
  {
    prompt: "Copper sulfate solution is electrolysed with inert electrodes. What forms at the positive electrode?",
    answer: "Oxygen.",
    reasoning: "With sulfate solution and inert electrodes, hydroxide ions are discharged at the anode, forming oxygen.",
    options: [{label: "Sulfur.", feedback: "Sulfate ions are not discharged to produce sulfur here."}, {label: "Copper.", feedback: "Copper forms at the negative electrode."}],
    hint: "The solution contains water as well as copper and sulfate ions.",
    supportTeaching: "In aqueous sulfate solution, hydroxide ions from water can be discharged at an inert positive electrode, producing oxygen. The anode product depends on the ions and their concentrations."
  }
];
