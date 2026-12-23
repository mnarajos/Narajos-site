/* GCSE Combined Science flashcard answer rules.
   This file is data only. How to fill it in: docs/flashcard-wording-instructions.md.
   The matching code is in /assets/flashcard-match.js and must not be changed from here.
   Keep one entry per line so that changes are easy to review.

   A card's own extra accepted answers stay with the card. These lists apply wherever an answer appears.
   ALTS.ok:     [answer, [accepted alternatives]]  counted as right.
   ALTS.avoid:  [answer, [wordings]]  counted as right this time, with a note to use the full term.
   ALTS.reject: [answer, [wordings]]  definite rejects: never right, and "my answer was right too" is not offered.
   STRICT:      words that must be spelt exactly. A near spelling is a definite reject.
   TWINS:       groups of near-twin terms, for example ["mitosis","meiosis"]. Typing a twin is a definite reject.
   FHINT_AUTO:  answers whose card always shows its starting letters.
   FLIP:        answers that always use Flip it, because a student could be right in other words ("Name one…", "Why…",
                "What happens…"). Take an answer out once its accepted alternatives make typing fair. */
window.KeystoneGcseFlashRules={
 ALTS:{
  ok:[
   ["Mitochondria", ["mitochondrion"]],
  ],
  avoid:[
  ],
  reject:[
   ["Nucleus", ["nucleolus", "cell membrane", "cytoplasm"]],
   ["Amylase", ["protease", "lipase"]],
   ["Liver", ["gallbladder", "gall bladder"]],
   ["Arteries", ["veins", "vein"]],
   ["Capillaries", ["arteries", "artery", "veins", "vein"]],
   ["Left ventricle", ["right ventricle", "left atrium", "right atrium"]],
   ["Synapse", ["axon", "dendrite", "myelin sheath"]],
   ["Sensory neurone", ["motor neurone", "motor neuron", "relay neurone", "relay neuron"]],
   ["Motor neurone", ["sensory neurone", "sensory neuron", "relay neurone", "relay neuron"]],
   ["Pancreas", ["thyroid", "pituitary"]],
   ["Insulin", ["glucagon", "adrenaline"]],
   ["Light", ["oxygen", "carbon dioxide", "chlorophyll"]],
   ["Mitochondria", ["nucleus", "chloroplast", "chloroplasts", "ribosome", "ribosomes"]],
   ["+1",["0","zero","-1","negative one"]],
   ["0",["+1","-1","positive one","negative one"]],
   ["−1",["+1","positive one","0","zero"]],
   ["Group 0",["group 1","group 7","group 17"]],
   ["Mole",["gram","kilogram","litre"]],
   ["7",["0","14","pH 0","pH 14"]],
   ["Hydrogen ions (H⁺)",["hydroxide ions","OH-","sodium ions"]],
   ["Cathode",["anode","positive electrode"]],
   ["Anode",["cathode","negative electrode"]],
   ["Absorbed",["released","given out"]],
   ["Released",["absorbed","taken in"]],
   ["No",["yes"]],
   ["Fractional distillation",["filtration","chromatography","crystallisation"]],
   ["Boiling point",["melting point","freezing point"]],
   ["CₙH₂ₙ₊₂",["CnH2n","CnH2n+1"]],
   ["Carbon monoxide",["carbon dioxide","CO2"]],
   ["The paper",["solvent","mobile phase"]],
   ["Hydrogen",["oxygen","carbon dioxide","nitrogen"]],
   ["Oxygen",["hydrogen","carbon dioxide","nitrogen"]],
   ["Carbon dioxide",["carbon monoxide","CO","oxygen"]],
   ["Nitrogen",["oxygen","carbon dioxide","argon"]],
   ["78%",["21%","20%"]],
   ["21%",["78%","80%"]],
   ["Sulfur dioxide",["carbon dioxide","carbon monoxide","nitrogen"]],
  ]
 },
 STRICT:[
 ],
 TWINS:[
  ["mitosis", "meiosis"],
 ],
 FHINT_AUTO:[
 ],
 FLIP:[
  "Site of aerobic respiration",
  "Protein synthesis",
  "Image size ÷ real size",
  "Smoking",
  "A microorganism that causes disease",
  "They replicate inside living cells",
  "Natural selection of resistant bacteria",
  "Engulf and digest pathogens",
  "A protist transmitted by mosquitoes",
  "Absorbs light energy",
  "Muscles contract or glands secrete",
  "Genetic and environmental factors",
  "Carbon dioxide and oxygen",
  "The metal atom loses electrons",
  "They have mobile delocalised electrons",
  "A gas may escape",
  "A salt and hydrogen",
  "Loss of electrons",
  "Gain of electrons",
  "Combustion",
  "Thermal decomposition",
  "Chemical reactants",
  "An exothermic reaction",
  "Increases it",
  "A mixture of hydrocarbons",
  "They have lower boiling points",
  "Red then bleached white",
  "Carbon dioxide and methane",
  "Combustion of fossil fuels",
  "Water safe to drink",
  "Sedimentation and biological treatment",
  "Less mining and extraction needed",
  "Heating",
  "Kinetic energy store",
  "Elastic potential energy store",
  "Pressure increases",
  "Two protons and two neutrons",
  "Decreases by 2",
  "It stays the same",
  "Thinking distance + braking distance",
  "They repel",
  "They attract",
  "An electric current",
  "It decreases",
 ]
};
