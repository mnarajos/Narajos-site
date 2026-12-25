/* Triple-only parts of the written GCSE Learn lessons (AQA GCSE Biology 8461, Chemistry 8462, Physics 8463).
 * They follow the lesson's own questions and are shown only when the student's course is Triple.
 * Each part: teach [heading, paragraph], hint, and question in the format of gcse-learn-questions.js. */
import { toStep } from "./gcse-learn-questions.js";

export const gcseLearnTriple = {
 // 4.1.1.6 Culturing microorganisms (biology only). Still to write: colony areas (πr²) and numbers in standard form (HT).
 "b1-pro": [
  {teach: ["Growing bacteria in the lab", "Bacteria multiply by simple cell division, called **binary fission**: one cell divides into two. This can happen as often as once every 20 minutes if the bacteria have enough nutrients and a suitable temperature. In the lab, bacteria can be grown in a nutrient broth solution, or as colonies on an agar gel plate."],
   hint: "First work out how many times the bacteria divide in 60 minutes. Then double the number at each division.",
   question: ["Each bacterium in a culture divides once every 20 minutes. The culture starts with 1 bacterium. How many bacteria are there after 1 hour?", "8", "There are three divisions in 60 minutes. The number doubles each time: 1, 2, 4, 8.",
    ["3", "Three is the number of divisions. The number of bacteria doubles at each division."],
    ["4", "That is the number after two divisions, which take 40 minutes. There is time for a third."],
    ["6", "That counts two bacteria for each division. The number doubles each time instead."]]},
  {teach: ["Keeping a culture uncontaminated", "An uncontaminated culture contains only the microorganism you want to grow. Preparing one uses **aseptic technique**. Petri dishes and culture media are sterilised before use, to kill unwanted microorganisms. The inoculating loop is passed through a flame to sterilise it before it transfers bacteria. The lid is secured with adhesive tape, so that microorganisms from the air do not get in. The dish is stored upside down, so that condensation does not drip onto the agar."],
   hint: "Think about what could already be on the loop before it touches the culture.",
   question: ["Why is an inoculating loop passed through a flame before it is used to transfer bacteria?", "To kill unwanted microorganisms on the loop", "The flame sterilises the loop, so only the bacteria you want are transferred.",
    ["To warm the loop so that the bacteria grow faster", "A hot loop would kill the bacteria being transferred, so the loop is left to cool first."],
    ["To kill the bacteria that are going to be grown", "Those are the bacteria you want to keep alive. The loop is sterilised before it picks them up."],
    ["To dry the loop so that more bacteria stick to it", "Drying is not the reason. The flame is used to sterilise the loop."]]},
  {teach: ["Choosing a safe temperature", "In school and college laboratories, cultures are incubated at no more than 25 °C. Bacteria that are harmful to humans grow well at 37 °C, which is human body temperature. Incubating at 25 °C makes it less likely that harmful bacteria will grow."],
   hint: "Compare 37 °C with the temperature of the human body.",
   question: ["Why are cultures in schools incubated at no more than 25 °C, and not at 37 °C?", "To reduce the growth of bacteria that harm humans", "37 °C is human body temperature, so bacteria that harm humans grow well at it.",
    ["To kill all of the microorganisms in the Petri dish", "Bacteria still grow at 25 °C. Unwanted microorganisms are killed by sterilising before use."],
    ["To stop condensation dripping onto the agar gel", "Storing the dish upside down stops condensation dripping onto the agar."],
    ["To make the bacteria divide as often as possible", "Many bacteria divide more often at 37 °C. The lower temperature is used for safety."]]}
 ]
};

export function tripleSteps(id) {
  const parts = Object.hasOwn(gcseLearnTriple, id) ? gcseLearnTriple[id] : [];
  return parts.map(part => toStep(part.question, {teach: part.teach, hint: part.hint, triple: true}));
}
