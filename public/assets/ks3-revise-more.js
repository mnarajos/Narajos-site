import { question } from "./school-catchup-journey.js";

// More Revise questions for KS3 (31 December 2026), so that each topic has at least ten.
// They follow the first questions of each topic, which are in ks3-practice-data.js and ks3-lessons.js.
// - Each can be answered from its own Learn page. Two to four in each ten have a photograph.
// - The words say what the photograph shows. No question relies on recognising something from the photograph alone.
// - A line break in the question separates the scene from the question itself.
// - Three options, on purpose, for younger pupils.
// q(question, answer, reason, [wrong option, feedback], [wrong option, feedback], clue, photo id from catchup-photos.js)
const q = (prompt, answer, reasoning, wrong1, wrong2, clue, photo) =>
  ({...question(prompt, answer, reasoning, wrong1, wrong2), clue, ...(photo ? {photo} : {})});

export const moreReviseQuestions = {
  "separating-techniques": [
    q("What does insoluble mean?",
      "It does not dissolve in the liquid.", "An insoluble solid stays as solid pieces in the liquid. Sand is insoluble in water.",
      ["It dissolves in the liquid.", "A substance that dissolves is soluble. Salt is soluble in water."],
      ["It melts in the liquid.", "Melting is a change from solid to liquid. It is not the same as dissolving."],
      "Think about what sand does in water."),
    q("Some sand stays on the filter paper after filtering.\nWhat is the name for the solid that stays there?",
      "Residue", "The residue is the solid that is left on the filter paper.",
      ["Filtrate", "The filtrate is the liquid that passes through the paper."],
      ["Solution", "A solution is a liquid with something dissolved in it."],
      "It is what remains behind."),
    q("The photos show a pupil’s experiment. In photo A, a mixture is poured through filter paper. In photo B, a blue solution is heated in a dish. Photo C shows the dish at the end.\nWhich photo shows an insoluble solid being removed?",
      "Photo A", "Filter paper traps solid pieces that have not dissolved. The solution passes through.",
      ["Photo B", "Heating removes water from the solution. It does not trap solid pieces."],
      ["Photo C", "This shows the crystals that are left after water has evaporated."],
      "Which piece of equipment traps solid pieces?", "separating-mixtures-filter-evaporate-crystals"),
    q("Why do you stir a mixture of sand and salt in water before you filter it?",
      "So that the salt dissolves and can pass through the paper.", "Stirring helps the salt to dissolve. Then the salt solution passes through and the sand is trapped.",
      ["So that the sand dissolves and can pass through the paper.", "Sand is insoluble. It does not dissolve, even if you stir it."],
      ["So that the sand and the salt stick to each other.", "The aim is to separate them, so they must not stay together."],
      "Which of the two solids can dissolve in water?"),
    q("The photo shows salt crystals. A pupil leaves some salt solution in a dish in a warm room. After a few days, there are salt crystals like these in the dish, but no water.\nWhere did the water go?",
      "It evaporated into the air.", "Water left the dish as water vapour. The dissolved salt stayed behind and formed crystals.",
      ["It turned into salt.", "Water cannot change into salt. The salt was already dissolved in the water."],
      ["It passed through the dish.", "A dish does not let water through. The water left from the surface."],
      "What happens to a puddle on a warm day?", "salt-crystals-cubes"),
    q("A pupil mixes sand, salt and water. She does not filter the mixture. She evaporates all of the water.\nWhat is left in the dish?",
      "Sand and salt mixed together", "Only the water leaves. The sand and the salt are both solids, so both stay in the dish.",
      ["Only salt crystals", "The sand was not filtered out, so it is still there."],
      ["Only sand", "The salt does not evaporate with the water. It stays in the dish."],
      "Which of the three substances leaves the dish?"),
    q("The photo shows a blue-green liquid being filtered. The liquid that comes through the paper is still blue.\nWhat does this show about the blue substance?",
      "It has dissolved in the water.", "A dissolved substance passes through filter paper with the water, so the filtrate is still blue.",
      ["It is trapped by the filter paper.", "If the paper trapped it, the liquid in the flask would not be blue."],
      ["It has evaporated from the water.", "If it had left the water, the liquid would not be blue."],
      "Does a dissolved substance pass through filter paper?", "filtering-a-blue-liquid")
  ]
};
