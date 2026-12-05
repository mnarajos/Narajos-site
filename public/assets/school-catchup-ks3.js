import { mountKS3LearningRoutes } from "./ks3-learning-routes.js";
import { question } from "./school-catchup-journey.js";
import { addPracticeAnswer } from "./school-catchup-writing.js";
import { withKS3Scaffolds, ks3FollowUps } from "./school-catchup-ks3-scaffolds.js";
import { curriculum, extraChecks } from "./ks3-lessons.js";
import { inlineHints, newReviseQuestions as N } from "./ks3-practice-data.js";
import { ks3StepVisuals } from "./ks3-step-visuals.js";

const withClue = (clue, item) => ({...item, clue});

const extendedJourneys = {
  "fair-tests": {
    practiceHint: "Look at the ruler. Where is the zero, and what are you measuring from there?",
    teaching: [
      ["Change one thing", "The independent variable is the factor you change on purpose. In the model, you can change the angle and compare the two runs."],
      ["Measure the result", "The dependent variable is what you measure. Here the ruler starts at the foot of the ramp. Measure from there to where the toy stops."],
      ["Keep the test fair", "A control variable is a factor you keep the same. In the angle test, use the same toy, surface, and release point. Then you can link any difference to the angle."],
    ],
    transfer: withClue("Which setting is being tested now? Keep the other settings the same.", question("You now want to test rough and smooth ramps. Which pair of settings should you keep the same?",
      "Ramp angle and release point", "Changing the angle or release point could also change the distance. Keep both the same while changing the surface.",
      ["Ramp surface and distance rolled", "Change the surface on purpose. Measure the distance rolled each time."],
      ["Ramp surface and ramp angle", "Keep the angle the same, then change the surface to compare rough and smooth ramps."]))
  },
  "states-of-matter": {
    practiceHint: "Watch the particles change neighbours. Do the circles change size?",
    teaching: [
      ["Warm the solid", "Press Heat once. The particles vibrate faster around the same positions. The substance gets warmer and stays solid. At its melting point, the temperature stops rising while it melts."],
      ["Watch the particles slide", "While pure ice melts, energy supplied helps overcome attractions between water particles instead of increasing their average kinetic energy. The temperature stays steady until melting finishes. The same particles can then move past each other."],
      ["Compare a liquid and a gas", "Gas particles have much more space between them. When you squeeze a gas, they can move closer. A liquid changes very little in volume when squeezed."],
    ],
    transfer: withClue("Think about what happened to the temperature while the ice melted.", question("In the model, you keep heating the liquid as it starts to boil. What happens to the temperature while liquid and gas are both present?",
      "It stays steady while the liquid boils.", "At the boiling point, energy is still transferred to the substance. It changes state while the temperature stays steady.",
      ["It keeps rising while the liquid boils.", "The liquid warms before it reaches the boiling point. While it boils, the temperature stays steady in this model."],
      ["It drops as the gas forms.", "Heating supplies energy. At the boiling point, it changes the state while the temperature stays steady."]))
  }
};

// Inline pilot checks remain mounted when a learner changes route, so their
// choices and support stay in place when they return to the teaching.
function addInlineSupport(model, hints, lessonId) {
  if (!hints) return;
  // Hints follow the lesson's question order (catchup-q1, q2, ...), which
  // can differ from the order the checks appear on the page.
  const hintFor = (card, index) => {
    const headingId = card.querySelector("h3")?.id || "";
    const number = /^catchup-q(\d+)$/.exec(headingId)?.[1];
    return Array.isArray(hints) ? hints[number ? Number(number) - 1 : index] : hints[headingId];
  };
  const cards = [...model.querySelectorAll("[data-catchup-check]")]
    .map((card, index) => [card, hintFor(card, index)])
    .filter(([card, hintText]) => hintText && card.querySelector("button[data-correct]"));
  // Number the questions in the main sequence. A check inside an optional
  // section is labelled as an extra question.
  const main = cards.filter(([card]) => !card.closest("details"));
  const total = main.length;
  cards.forEach(([card, hintText], index) => {
    const answer = card.querySelector("button[data-correct]");
    const choices = [...card.querySelectorAll("button[data-feedback]")];
    const feedback = card.querySelector(".ks3-feedback");
    const group = card.querySelector(".ks3-choices");
    group.setAttribute("role", "radiogroup");
    group.setAttribute("aria-labelledby", card.querySelector("h3").id);
    choices.forEach((choice, i) => {
      choice.parentElement.setAttribute("role", "none");
      choice.setAttribute("role", "radio"); choice.setAttribute("aria-checked", "false");
      choice.removeAttribute("aria-pressed"); choice.tabIndex = i === 0 ? 0 : -1;
    });
    const heading = card.querySelector("h3");
    const key = `narajos.ks3.inline.${lessonId}.${heading?.id || index}`;
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || "null");
      const selected = saved?.prompt === heading.textContent ? choices.findIndex(choice => choice.textContent === saved.answer) : -1;
      if (selected >= 0) {
        choices.forEach((choice, i) => {
          choice.setAttribute("aria-checked", String(i === selected));
          choice.tabIndex = i === selected ? 0 : -1;
        });
        feedback.textContent = typeof saved.feedback === "string" ? saved.feedback : "";
      }
    } catch (_) { /* The check still works in memory when storage is unavailable. */ }
    card.addEventListener("ks3-check-change", () => {
      const choice = choices.find(button => button.getAttribute("aria-checked") === "true");
      try { sessionStorage.setItem(key, JSON.stringify({prompt: heading.textContent, answer: choice?.textContent || "", feedback: feedback.textContent})); }
      catch (_) {
        if (!model.querySelector("[data-inline-storage-warning]")) {
          const warning = document.createElement("p");
          warning.dataset.inlineStorageWarning = ""; warning.setAttribute("role", "status");
          warning.textContent = "Your answers cannot be saved in this tab. Keep this page open to retain them.";
          model.prepend(warning);
        }
      }
    });
    // Mark every check as a question so it is clearly different from
    // instructions ("Start here", "Predict", "Think back") and teaching text.
    if (!card.querySelector(".ks3-question-label")) {
      const label = document.createElement("p");
      label.className = "ks3-question-label";
      const position = main.findIndex(([item]) => item === card);
      label.textContent = position >= 0 ? `Question ${position + 1} of ${total}` : "Extra question";
      card.prepend(label);
    }
    const hint = document.createElement("details"), summary = document.createElement("summary");
    summary.textContent = "Hint";
    const clue = document.createElement("p"); clue.textContent = hintText;
    const help = document.createElement("details"), helpSummary = document.createElement("summary");
    helpSummary.textContent = "Show answer";
    const explanation = document.createElement("p");
    explanation.textContent = answer.textContent + " " + answer.dataset.feedback;
    help.append(helpSummary, explanation); help.hidden = true;
    const status = document.createElement("span");
    status.className = "school-visually-hidden"; status.setAttribute("role", "status");
    hint.append(summary, clue, help, status);
    let opened = false;
    hint.addEventListener("toggle", () => {
      if (!hint.open || opened) return;
      opened = true;
      setTimeout(() => { help.hidden = false; status.textContent = "Show answer is available."; }, 10000);
    });
    card.append(hint);
    // The explanation stays on the page. Link back to its nearest heading
    // without replacing the check or its selected response.
    let previous = card.previousElementSibling, teachHeading = null;
    while (previous && !teachHeading) {
      if (!previous.matches("[data-catchup-check]")) {
        teachHeading = previous.matches("h2, h3") ? previous : previous.querySelector("h2, h3");
      }
      previous = previous.previousElementSibling;
    }
    if (teachHeading) {
      teachHeading.id ||= `ks3-teaching-${lessonId}-${index}`;
      const reteach = document.createElement("a");
      reteach.href = `#${teachHeading.id}`; reteach.textContent = "Reteach";
      reteach.setAttribute("aria-label", `Reteach: ${teachHeading.textContent}`);
      card.append(reteach);
    }
  });
}

const topics = {
  "fair-tests": [
    "Use the ramp to compare two angles with the same toy.",
    ["Does wing length affect how slowly a paper spinner falls? Which plan would let you test that?",
      "Use different wing lengths and drop both spinners from the same height.",
      "Drop height can also change fall time, so keep it the same.",
      ["Make both wings the same length.", "Wing length is the factor this investigation needs to change."],
      ["Make one spinner heavier and drop it higher.", "Two extra changes make it difficult to isolate the effect of wing length."]]
  ],
  cells: [
    "Trace one cell boundary and look for structures inside it.",
    ["A new microscope image shows a dark nucleus. Some cell edges look straight. You cannot see a cell wall or chloroplasts. What can you conclude?",
      "There is not enough evidence to decide whether it is a plant cell or an animal cell.",
      "Both kinds of cell can contain nuclei. A straight outline alone does not identify a cell wall.",
      ["It is plant tissue because some edges look straight.", "A straight edge alone does not show a cell wall. Some animal cells have straight edges too."],
      ["It is animal tissue because you see a nucleus.", "Plant cells can have visible nuclei too."]]
  ],
  "states-of-matter": [
    "Press Heat once. Does the motion change? Does the state change?",
    ["Two syringes with blocked tips contain air and water. Why is the water harder to squeeze into a smaller volume?",
      "Water particles are already close together.",
      "There is very little room to push liquid particles closer. Gas particles are much farther apart.",
      ["Water particles cannot move.", "Liquid particles can slide past each other while staying close together."],
      ["Water particles get bigger when pushed.", "The particles stay the same size. Look at the gaps between them."]]
  ],
  "atoms-and-compounds": [
    "Read the letters. Check whether each bonded group is the same.",
    ["Every particle in a sample is one X atom bonded to two Y atoms. What kind of sample is it?",
      "A compound, because different kinds of atom are bonded in every identical group.",
      "Only one substance is present, and its particles contain chemically bonded atoms of two elements.",
      ["An element, because all groups are alike.", "Look at the kinds of atom inside each group, as well as whether the groups match."],
      ["A mixture, because there are two types of atom.", "Each group has the same bonded combination, so there is one substance."]]
  ],
  forces: [
    "Compare the two force arrows before predicting what happens to the motion.",
    ["A crate moves right. A 70 N pull acts right and friction acts left at 30 N. What happens?",
      "It speeds up. The resultant force is 40 N to the right.",
      "The opposite forces subtract. The resultant acts in the direction of motion.",
      ["It moves at the same speed because it is already moving.", "The motion can change when the forces are unequal."],
      ["It slows because friction is present.", "Friction acts left, but the larger pull means the resultant acts right."]]
  ],
  "the-body": [
    "On the visual, follow the arrows from an air sac into a blood vessel, then to a muscle cell.",
    ["Blood flows past a working muscle. How does oxygen get from the blood into the muscle cells?",
      "It diffuses from the blood, where its concentration is higher, into the cells.",
      "Circulation brings oxygen near the muscle. Diffusion moves oxygen across the short distance to the cells.",
      ["It travels from the lungs through a tube directly to the foot.", "Airways reach the lungs. Blood carries oxygen around the body."],
      ["The muscle makes oxygen during respiration.", "Aerobic respiration uses oxygen supplied by the blood."]]
  ],
  "energy-transfers": [
    "Find the energy by light and by heating in the example. Add the pieces.",
    ["A fan gets warmer and makes a sound while it moves air. Where has some of the input energy gone?",
      "Some has spread to the surroundings by heating and sound.",
      "The total energy is conserved. Its usefulness can change when it spreads to the surroundings.",
      ["It has disappeared because the fan wasted it.", "Energy still exists when it spreads into the surroundings."],
      ["It all went into moving air because that is the fan’s purpose.", "Energy can transfer in several ways during the same process."]]
  ],
  reproduction: [
    "Trace where the pollen lands, then follow the route towards the ovule.",
    ["Pollen lands on a stigma, but no male nucleus reaches an ovule. Which process has occurred?",
      "Pollination has occurred. Fertilisation has not occurred.",
      "Pollen reached the stigma, but the nuclei of the male and female gametes (sex cells) did not join.",
      ["Both processes happen as soon as pollen lands.", "Landing on the stigma is pollination. Fertilisation needs the nuclei of two gametes to join."],
      ["Neither has occurred because there is no seed.", "Pollination can happen even if no seed later develops."]]
  ],
  "acids-and-alkalis": [
    "Find pH 7 on the scale before comparing the two readings.",
    ["An alkali is added and the pH moves from 4 to 6. What is the final solution?",
      "It is less acidic than before and still acidic.",
      "The pH has moved closer to 7, but 6 remains below 7.",
      ["It is alkaline because an alkali was added.", "Use the final reading rather than the name of what was added."],
      ["It is neutral because the pH increased.", "A rise towards 7 is different from reaching 7."]]
  ],
  "chemical-reactions": [
    "Compare the open flask with the sealed flask. Where can the gas go in each one?",
    ["A tablet reacts in a sealed bottle. Bubbles appear. What happens to the total mass of the sealed bottle and its contents?",
      "It stays the same because the gas remains in the bottle.",
      "The atoms are rearranged into products. All the products, including gas, remain on the balance.",
      ["It falls because gas has no mass.", "Gas is made of particles and has mass."],
      ["It rises because a new substance appears.", "The gas is made from atoms already present before the reaction."]]
  ],
  "light-and-sound": [
    "Compare what the diagrams show about what each wave needs to travel.",
    ["An alarm rings inside a sealed chamber and a light flashes next to it. Most of the air is pumped out. What happens outside?",
      "The light is still visible. The sound from the alarm becomes much harder to hear.",
      "Light can travel through empty space. Sound needs vibrating particles of a medium.",
      ["Both signals stop because both need air.", "Light can also reach you through a vacuum."],
      ["Sound stays equally loud because it travels faster than light.", "Sound is much slower than light, not faster. It also needs a medium, such as air, to carry its vibrations. With less air, less sound gets out."]]
  ],
  space: [
    "The Sun stays still in the model. Turn Earth and follow which way the dot faces.",
    ["Earth turns so a town faces away from the Sun. Why is it night there?",
      "Earth’s rotation has moved the town onto the side facing away from the Sun.",
      "The sunlight reaches the side facing the Sun. Rotation brings locations in and out of that light.",
      ["The Sun has moved behind the Moon.", "Regular day and night are caused by Earth rotating."],
      ["Earth has gone all the way around the Sun.", "Earth takes about a year to orbit. Day and night repeat as it rotates."]]
  ],
  "health-and-lifestyle": [
    "Use the examples to distinguish an energy supply from all the nutrients a body needs.",
    ["Two lunches provide the same amount of energy. What else matters when comparing them?",
      "Whether they provide a range of nutrients needed for different jobs.",
      "Cells and tissues need materials for growth and repair as well as an energy supply.",
      ["Both are identical for the body because their energy values match.", "The energy value alone does not show what nutrients each meal supplies."],
      ["Only the weight of each lunch matters.", "Two foods of the same mass can supply different nutrients."]]
  ],
  "periodic-table": [
    "Trace one group down its column and compare the examples.",
    ["An unfamiliar element is listed directly below sodium in Group 1. Which prediction is supported?",
      "It is likely to be a reactive metal because it is in the same group.",
      "Elements in the same group often have similar chemical properties.",
      ["It is the next element along sodium’s period.", "A position directly below is in the same group, not the same row."],
      ["It is likely to be an unreactive gas.", "Compare the Group 1 metals with the separate group that contains unreactive gases."]]
  ],
  particles: [
    "Keep temperature and particle count the same. Compare collisions at the wall when the container gets smaller.",
    ["An airtight syringe is gently compressed at the same temperature. Why does its pressure rise?",
      "The same particles hit the walls more often in the smaller space.",
      "At the same temperature their typical speed stays the same, but the walls are closer.",
      ["Each particle becomes bigger.", "The particles stay the same size. The gaps between them get smaller."],
      ["More particles enter the syringe.", "The syringe is sealed, so its particle count stays the same."]]
  ],
  adaptation: [
    "Compare what a bird can spot on both backgrounds.",
    ["Some plants inherit thicker waxy coatings, which reduce water loss. During a long dry period, how could the coating become more common?",
      "More plants with the thicker coating could survive and reproduce, passing it on.",
      "Differences already exist. Over generations, inherited features of organisms that reproduce more can become more common.",
      ["Each plant chooses to grow a coating because the soil dries.", "A plant cannot choose its inherited features. Some plants already had thicker coatings. They were more likely to survive and pass the feature on."],
      ["The plants without a coating all change immediately.", "The proportions can change over generations as some individuals leave more offspring."]]
  ],
  "separating-techniques": [
    "Trace where the solid and the dissolved substance go separately.",
    ["You have sand mixed with sugar. Which order helps you recover both?",
      "Dissolve the sugar, filter out the sand, then let water evaporate from the filtrate.",
      "The filter catches the insoluble sand. The sugar in solution can be recovered as water leaves.",
      ["Filter the dry mixture through damp paper, then boil the sand.", "Dissolve the soluble solid first so it can pass through the filter as a solution."],
      ["Evaporate all the water before filtering the mixture.", "You would get the two solids together again instead of separating them."]]
  ],
  "work-done": [
    "Compare the distances while keeping the force the same.",
    ["A 12 N force moves a trolley 5 m in the direction of the force. How much work is done?",
      "60 J, because work done is force multiplied by distance in this case.",
      "12 N × 5 m = 60 J of energy transferred.",
      ["17 J, because you add the force and distance.", "Work done combines these quantities by multiplying."],
      ["12 J, because the force stays the same.", "The distance travelled also affects the work done."]]
  ],
  respiration: [
    "Find where respiration happens. Then find the two substances a cell uses for aerobic respiration.",
    ["A seed germinates in darkness and has a supply of oxygen. Can its cells respire aerobically?",
      "Yes. The cells can use oxygen and glucose from the seed’s food stores.",
      "Aerobic respiration transfers energy from glucose. It does not require light.",
      ["No, because respiration requires light.", "Light provides energy for photosynthesis. Aerobic respiration can occur in the dark."],
      ["Only if the seed has lungs.", "Respiration happens in cells. Oxygen can reach cells without lungs."]]
  ],
  "earth-structure": [
    "Compare loose grains, layers, and what later holds layers together.",
    ["A sandstone contains many rounded grains cemented together. What sequence best explains its formation?",
      "Sediment was deposited, then buried, compacted, and cemented.",
      "Grains are deposited in layers. Pressure packs them together and minerals can cement them.",
      ["Lava cooled and all the grains formed as crystals at once.", "Cemented grains are evidence of deposition and later change."],
      ["The rock formed because the sand stayed loose.", "Some process must bind the loose grains into solid rock."]]
  ],
  photosynthesis: [
    "Trace matter into the leaf and find the separate supply of energy.",
    ["A healthy green plant is put in darkness. Which prediction makes sense?",
      "Photosynthesis stops while respiration can continue using stored sugars.",
      "Photosynthesis needs light. Plant cells can respire in darkness while they have suitable fuel.",
      ["Both processes stop because both need light.", "Aerobic respiration uses glucose and oxygen, not light directly."],
      ["Photosynthesis continues as normal while there is water.", "Water is a reactant. Light still supplies the energy."]]
  ],
  electricity: [
    "Trace the full loop, including both terminals, before opening the switch.",
    ["An electromagnet releases an iron object when its switch opens. Why?",
      "Opening the loop stops current flowing through the coil.",
      "The coil’s magnetic field is produced by its current. Opening the circuit stops that current.",
      ["The iron object is still held because the switch is before the coil.", "A gap anywhere in the single loop stops current throughout the loop."],
      ["The coil produces new current when the switch opens.", "An open loop provides no complete conducting path for the current."]]
  ],
  metals: [
    "Use the example to decide which metal can displace which.",
    ["Zinc displaces copper from a copper compound. What does this show?",
      "Zinc is more reactive than copper under these conditions.",
      "A more reactive metal can take the place of a less reactive metal in its compound.",
      ["Copper is more reactive because we can see it form.", "The replacement metal is zinc. Copper is displaced."],
      ["They have equal reactivity because both are metals.", "Metals differ in how readily they react."]]
  ],
  "journey-speed": [
    "Compare the distances travelled in equal time intervals.",
    ["Two pupils each run at a steady speed. P runs 20 m in 4 s. Q runs 20 m in 5 s. Who is faster?",
      "P, because P covers the same distance in less time.",
      "P travels 20 ÷ 4 = 5 m/s. Q travels 20 ÷ 5 = 4 m/s.",
      ["Q, because the clock shows a bigger number.", "For the same distance, more time means a lower speed."],
      ["They are equally fast because both cover 20 m.", "Speed also depends on how long the distance takes."]]
  ],
  "balanced-moments": [
    "Compare how far each force acts from the pivot.",
    ["A 40 N force acts 1 m to the left of a pivot. A 20 N force acts 2 m to the right. Will they balance?",
      "Yes. Both moments are 40 N m in opposite directions.",
      "Multiply each force by its perpendicular distance from the pivot.",
      ["No. The side with 40 N always wins.", "A smaller force can give the same turning effect when it acts farther from the pivot."],
      ["No. The forces must act at the same distance.", "Balance depends on equal opposing moments. Force and distance can differ."]]
  ]
};

// Question-specific first clues for the guided checks. Without these, the
// shared journey falls back to generic clues ("Look for the option that fits
// the change in the question") or reuses a step instruction that does not
// match the question. Each clue points to the evidence without giving the answer.
const journeyClues = {
  "health-and-lifestyle": [, , "Energy is one need. What else do cells and tissues need from food?"],
  "periodic-table": [, , "Which group is sodium in? What are the other elements in that group like?"],
  "atoms-and-compounds": ["Read the letter in every circle. How many types of atom are there?"],
  "the-body": ["Follow the arrows from the air you breathe in. Where does oxygen first meet the blood?",
    "Find the long middle part of the route. What flows through vessels around the body?"],
  reproduction: ["Pollen has moved. Have any nuclei joined yet?",
    "In both humans and plants, what happens to the nuclei of the male and female sex cells?",
    "Answer two questions separately. Did pollen reach the stigma? Did a male nucleus reach the ovule?"],
  "acids-and-alkalis": ["Alkaline means a pH above 7. Which reading is above 7?",
    "Compare the final pH with 7. Is 6 below 7, at 7 or above 7?",
    "Use only the final reading. Is pH 6 below 7, at 7 or above 7?"],
  "chemical-reactions": ["Look at the stopper. Can the gas leave the sealed flask?",
    "Count the X and Y atoms before and after. Have any atoms been lost or added?",
    "The bottle is sealed. Can the gas leave the balance?"],
  space: ["Each day, does the Sun travel around Earth, or does Earth spin?",
    "Compare Earth’s spin with its path around the Sun. Which one takes longer?",
    "Sunlight reaches one side of Earth. Which side is the town on now?"],
  adaptation: ["If birds spot an insect more easily, is it more or less likely to be eaten?",
    "On dark bark, which colour do birds spot more easily? Which insects then leave more offspring?",
    "The coating is inherited. Which plants are more likely to survive the dry period and reproduce?"],
  "separating-techniques": ["Which substance does not dissolve in water?",
    "Chalk does not dissolve. Salt does. Which one can pass through the paper with the water?"],
  respiration: ["Aerobic respiration happens in cells and uses oxygen. Which statement says that?",
    "Products are the substances made. Oxygen and glucose go in. What comes out?",
    "What does aerobic respiration use: light, or oxygen and glucose?"],
  "earth-structure": ["Grains in layers come from sediment. What holds loose grains together?",
    "Think about a liquid turning into a solid. What grows as molten rock cools?",
    "Start with loose grains. What has to happen before they become solid rock?"],
  photosynthesis: ["Find the arrows going into the leaf. Light is energy, not a substance.",
    "Carbon dioxide and water are substances. What else reaches the leaf?",
    "Which process needs light? Does respiration need light?"],
  metals: ["Which metal took the other metal’s place in the compound?",
    "The metal that displaces another is more reactive. Place P using both results."]
};

function withJourneyClues(id, steps, notice) {
  const clues = journeyClues[id] || [];
  return steps.map((step, index) => {
    if (!clues[index]) return step;
    const result = {...step, clue: clues[index]};
    // A step instruction reused as a hint does not match the question.
    if (result.hint === notice) delete result.hint;
    return result;
  });
}

function fromLesson(source) {
  return question(source.prompt, source.answer, source.correctFeedback, ...source.distractors);
}

// Clues for the first Revise question where it comes from the lesson's extra
// check. Each points to the evidence without giving the answer.
const extraClues = {
  "fair-tests": "Which setting is being tested? Everything else should stay the same.",
  "states-of-matter": "Compare where the particles are in each box and how far apart they are.",
  "health-and-lifestyle": "Which nutrients can supply energy?",
  "periodic-table": "Are columns groups or periods?",
  "the-body": "Start with the air in the lungs. Where does oxygen go next?",
  reproduction: "Have the nuclei joined yet?",
  respiration: "Which process needs light? Which one does not?",
  "earth-structure": "Grains or crystals? Which type of rock has crystals that grow from molten rock?",
  photosynthesis: "Which reactant of photosynthesis contains carbon?",
  "separating-techniques": "Which step removes a solid that does not dissolve?",
  metals: "Magnesium is more reactive than copper. What would form on the strip?",
  space: "Does the Sun move, or does Earth turn?",
  forces: "Steady speed in a straight line means zero resultant force. What does that tell you about the forces?",
  "energy-transfers": "The lamp feels hot. Where has that energy gone?",
  "light-and-sound": "Both start at the burst. Which travels faster through air?",
  "work-done": "Work done = force × distance. The force is the same, but the distance doubles.",
  electricity: "Is the loop complete if one wire is disconnected?",
  "journey-speed": "Divide the distance by the time: 120 ÷ 20.",
  "balanced-moments": "The left moment is 20 × 1 = 20 N m. Which distance gives 20 N m for 10 N?"
};

// Clues for application questions that had none.
const lastClues = {
  "light-and-sound": "Light can cross a vacuum. What does sound need to travel?",
  "work-done": "Multiply the force by the distance moved in its direction.",
  electricity: "What happens to the current in the coil when the switch opens?"
};

function extra(id) {
  const [prompt, answer, correctFeedback, distractors] = extraChecks[id];
  return {...question(prompt, answer, correctFeedback, ...distractors), clue: extraClues[id]};
}

const followUpClues = {
  forces: "Subtract the smaller force from the larger one. Which way does the larger force act?",
  "balanced-moments": "Multiply each force by its distance from the pivot. Compare the two moments."
};

// Revise asks questions that differ from the checks in Learn: retrieval
// first, then application in a new context.
function reviseSteps(id, steps, item) {
  const last = lastClues[id] ? {...steps.at(-1), clue: lastClues[id]} : steps.at(-1);
  const followUp = () => ({...ks3FollowUps[id], clue: followUpClues[id]});
  const sets = {
    forces: () => [extra(id), last, followUp()],
    "energy-transfers": () => [{...steps[1], clue: "Both lamps have the same input. Compare only the energy transferred by light."}, extra(id), last],
    "light-and-sound": () => [extra(id), N["light-distance"], last],
    "work-done": () => [extra(id), N["work-wall"], last],
    electricity: () => [extra(id), N["two-lamps"], last],
    "journey-speed": () => [extra(id), N["average-speed"], last],
    "balanced-moments": () => [{...steps[1], clue: "The left moment is 12 × 1 = 12 N m. Use 6 N × distance = 12 N m."}, extra(id), last, followUp()],
    "fair-tests": () => [N["fair-tests"], extra(id), last],
    "states-of-matter": () => [extra(id), {...question(...item[1]), clue: "Look at the gaps between the particles in each syringe."}, last],
    "health-and-lifestyle": () => [extra(id), N["health-and-lifestyle"], last],
    "periodic-table": () => [extra(id), N["periodic-table"], last],
    cells: () => [N.cells, steps[1], last],
    particles: () => [N["particles-more"], N["particles-warm"], last],
    "atoms-and-compounds": () => [steps[1], {...question(...item[1]), clue: "Look inside one particle. How many types of atom? Are all the particles the same?"}, last],
    "the-body": () => [extra(id), N["the-body"], last],
    reproduction: () => [extra(id), N.reproduction, last],
    "acids-and-alkalis": () => [N["acids-alkaline"], N["acids-neutral"], last],
    "chemical-reactions": () => [N["chemical-count"], N["chemical-open"], last],
    space: () => [extra(id), N.space, last],
    adaptation: () => [N["adaptation-survive"], N["adaptation-change"], last],
    "separating-techniques": () => [extra(id), steps[1], last],
    respiration: () => [extra(id), N.respiration, last],
    "earth-structure": () => [extra(id), N["earth-marble"], last],
    photosynthesis: () => [extra(id), N.photosynthesis, last],
    metals: () => [extra(id), steps[1], steps[2]]
  };
  return sets[id] ? sets[id]() : steps;
}

// Show the authored worked examples in Learn, directly before the check they
// prepare for, so teaching, example and question sit together.
function addWorkedExamples(model, steps) {
  steps.forEach((step, index) => {
    if (!step.worked) return;
    const card = model.querySelector("#catchup-q" + (index + 1))?.closest("[data-catchup-check]");
    if (!card) return;
    const section = document.createElement("section");
    section.className = "school-worked-example";
    const heading = document.createElement("h3");
    heading.textContent = "Worked example: " + step.worked.title;
    section.append(heading);
    if (step.worked.visual && !step.worked.lineVisuals) section.append(step.worked.visual());
    const list = document.createElement("ol");
    step.worked.lines.forEach((line, lineIndex) => {
      const item = document.createElement("li");
      if (step.worked.lineVisuals?.[lineIndex]) item.append(step.worked.lineVisuals[lineIndex]());
      const text = document.createElement("p");
      text.textContent = line;
      item.append(text);
      list.append(item);
    });
    section.append(list);
    card.before(section);
  });
}

// Some lessons drew the same diagram more than once (in the opening model,
// beside the key idea and in a worked example). Keep the first copy and
// replace later identical copies with a short pointer back to it. Diagrams
// that differ in any label, value or state are kept.
const figureSelector = "figure, .catchup-picture, .ks3-diagram, .ks3-illustration";
function figureSignature(figure) {
  const copy = figure.cloneNode(true);
  copy.querySelectorAll("button, [role=status], .ks3-model-report, .ks3-model-controls").forEach(node => node.remove());
  return copy.innerHTML.replace(/\s(id|class|style|aria-[a-z]+|role|tabindex|data-[a-z-]+)="[^"]*"/g, "").replace(/\s+/g, " ").replace(/> </g, "><");
}
// A repeated diagram inside a step-through model goes with its buttons.
function unitFor(figure, first) {
  const widget = figure.closest(".catchup-model");
  return widget && !widget.contains(first) ? widget : figure;
}
function removeRepeatedFigures(model) {
  const seen = new Map();
  const figures = [...model.querySelectorAll(figureSelector)]
    .filter(figure => !figure.parentElement.closest(figureSelector) && !figure.closest("[data-catchup-check]"));
  for (const figure of figures) {
    // Already removed along with a repeated model that contained it.
    if (!figure.isConnected) continue;
    const signature = figureSignature(figure);
    const first = seen.get(signature);
    if (!first) { seen.set(signature, figure); continue; }
    // A repeated photo in an optional disclosure needs no pointer.
    const disclosure = figure.closest("details");
    if (disclosure && disclosure !== first.closest("details") && disclosure.querySelectorAll(figureSelector).length === 1) {
      disclosure.remove();
      continue;
    }
    // Point back when the example depends on the picture, or when the first
    // copy is in a model that can be switched to show something else.
    const state = first.closest(".ks3-explore")?.querySelector(".ks3-model-button")?.textContent;
    if (!state && !figure.closest(".school-worked-example")) { unitFor(figure, first).remove(); continue; }
    // Name every diagram the pointer stands in for (a model can hold several).
    const unit = unitFor(figure, first);
    const titleOf = item => {
      const caption = item.querySelector("figcaption");
      return (caption?.querySelector("strong")?.textContent || caption?.firstChild?.textContent || "").trim();
    };
    const title = (unit === figure ? [first] : [...unit.querySelectorAll(figureSelector)].filter(item => !item.closest("details")))
      .map(titleOf).filter(Boolean).join(" and ");
    // Two neighbouring copies (such as before and after) share one pointer.
    const previous = figure.previousElementSibling;
    if (previous?.matches(".ks3-figure-ref") && previous.dataset.state === (state || "")) {
      previous.dataset.titles += "|" + title;
      const titles = previous.dataset.titles.split("|").filter(Boolean);
      previous.textContent = "See the diagrams above (" + titles.join(" and ") + ")" + (state ? ", with “" + state + "” selected." : ".");
      unitFor(figure, first).remove();
      continue;
    }
    const note = document.createElement("p");
    note.className = "ks3-figure-ref";
    note.dataset.state = state || "";
    note.dataset.titles = title;
    note.textContent = (title.includes(" and ") ? "See the diagrams above" : "See the diagram above") + (title ? " (" + title + ")" : "") + (state ? ", with “" + state + "” selected." : ".");
    unit.replaceWith(note);
  }
}

export function addKS3Journey(model, lesson, year, renderVisual) {
  const item = topics[lesson.id];
  if (!item) return;
  const [hint, transfer] = item;
  addPracticeAnswer(model.parentElement.querySelector("[data-ks3-transfer]"), year + "." + lesson.id);
  const steps = [
    {...fromLesson(lesson.questions[0]), notice: hint},
    {...fromLesson(lesson.questions[1]), hint},
    question(...transfer)
  ];
  const extension = extendedJourneys[lesson.id];
  if (extension) {
    extension.teaching.forEach((teach, index) => {
      steps[index].teach = teach;
      steps[index].visual = ks3StepVisuals[lesson.id]?.[index];
    });
    steps[1].hint = extension.practiceHint;
    steps.push(extension.transfer);
  }
  const scaffolded = withJourneyClues(lesson.id, withKS3Scaffolds(lesson.id, steps, renderVisual), hint);
  // The first light question refers to the observed arrival order, already
  // given in the prompt. Keep that context without showing the teaching
  // model's answer-explaining stages during retrieval.
  if (lesson.id === "light-and-sound") {
    scaffolded[0].reference = {label: "The two signals", render: () => renderVisual({...lesson.visual, reference: true})};
  }
  // Every KS3 lesson keeps its teaching and checks together on one page.
  addWorkedExamples(model, scaffolded);
  removeRepeatedFigures(model);
  addInlineSupport(model, inlineHints[lesson.id], lesson.id);
  mountKS3LearningRoutes(model, lesson, reviseSteps(lesson.id, scaffolded, item), undefined, () => {});
}

function fromCard(card) {
  const prompt = card.querySelector("h3").textContent;
  const options = [...card.querySelectorAll("button[data-feedback]")];
  const answer = options.find(option => option.hasAttribute("data-correct"));
  if (!answer) return null;
  return {
    prompt, answer: answer.textContent, reasoning: answer.dataset.feedback,
    options: options.filter(option => option !== answer).map(option => ({
      label: option.textContent, feedback: option.dataset.feedback
    }))
  };
}

for (const host of document.querySelectorAll("[data-school-catchup-topic]")) {
  const id = host.dataset.schoolCatchupTopic;
  const item = topics[id];
  const model = host.querySelector(".ks3-lesson");
  if (!item || !model) continue;
  const [hint, transfer] = item;
  // Keep the established specialist revision tasks in their original order;
  // the new inline teaching checks do not replace those direct tasks.
  const guided = [...host.querySelectorAll("#catchup-q1, #catchup-q2")]
    .map(heading => fromCard(heading.closest("[data-catchup-check]"))).filter(Boolean);
  if (guided.length < 2) continue;
  const year = id === "cells" ? 7 : 8;
  const lesson = curriculum[year].find(topic => topic.href === "/ks3/" + id + "/");
  if (!lesson) continue;
  addPracticeAnswer(host.querySelector("[data-ks3-transfer]"), year + "." + id);
  const steps = withJourneyClues(id, withKS3Scaffolds(id, [{...guided[0], notice: hint}, {...guided[1], hint}, question(...transfer)]), hint);
  if (id === "cells") {
    const microscope = model.querySelector("[data-catchup-first-evidence]");
    (model.querySelector(".ks3-connection, [data-ks3-recall]") || model.querySelector("h2")).after(microscope);
    const lists = model.querySelectorAll(".ks3-cell-functions");
    lists[2].after(host.querySelector("#catchup-q1").closest("article"), host.querySelector("#catchup-q2").closest("article"), host.querySelector("#catchup-q3").closest("article"));
  } else if (id === "adaptation") {
    // Put each check straight after the teaching it depends on.
    const sections = model.querySelectorAll("h3");
    const populations = model.querySelector('[aria-labelledby="population-change-heading"]');
    const first = host.querySelector("#catchup-q1").closest("article");
    const second = host.querySelector("#catchup-q2").closest("article");
    sections[1].before(first);
    populations.after(second);
  } else if (id === "particles") {
    const check = host.querySelector("#catchup-q2").closest("article");
    model.querySelector("[data-gas-core]").after(check);
    const exploration = document.createElement("details"), summary = document.createElement("summary");
    exploration.className = "gas-exploration";
    summary.textContent = "Explore the model further";
    const gas = model.querySelector("[data-gas-pressure]");
    exploration.append(summary, gas.querySelector(".gas-conditions"), gas.querySelector(".gas-options"),
      gas.querySelector(".gas-sound-note"), gas.querySelector(".gas-compare"), gas.querySelector(".gas-count"));
    check.after(exploration);
    model.querySelector("[data-gas-other]").append(host.querySelector("#catchup-q1").closest("article"));
  }
  addInlineSupport(model, inlineHints[id], id);
  mountKS3LearningRoutes(model, {...lesson, id}, reviseSteps(id, steps, item), undefined, () => {});
}
