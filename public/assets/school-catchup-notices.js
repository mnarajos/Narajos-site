// "Start here" instructions for the Year 9, 10 and 11 lessons. Each one tells
// the pupil what to look at before the first question. The lesson's opening
// hook already asks the question, so these are instructions, not questions.
export const notices = {
  osmosis: "Trace the arrows through the membrane. Notice which way more water molecules cross.",
  "ionic-conduction": "Compare the salt in each state. Look for the state where the ions can move.",
  "vaccine-memory": "Compare the first and later responses. Look for which one builds up in less time.",
  "latent-heat": "Trace the horizontal section of the heating curve. Notice that energy is still being supplied while the temperature stays the same.",
  "mass-conservation": "Read each pair of balances. Find the one that includes the gas after the reaction.",
  "glucose-control": "Follow the sequence from the change to the response. Find the organ that detects the rise.",
  "food-web-change": "Trace the arrows from grass to the two herbivores. Find the animals that share an owl as a predator.",
  "potable-water": "Compare the treatment routes. Find the step that deals with dissolved seawater salts.",
  "inheritance-cross": "Follow one allele from each parent into a box. Find the box where both copies are the recessive allele.",
  "salts-and-reactivity": "Trace the steps. Find where the product salt separates from the water.",
  "electromagnetic-spectrum": "Read from long wavelengths to short wavelengths. Notice which waves have the higher frequency.",
  "prevention-and-medicines": "Compare the ways the pathogens spread. Find a step that would interrupt each route.",
  "radiation-types": "Read across the shielding comparisons. Find the emission that is the most penetrating.",
  "carbon-cycling": "Follow carbon into the leaf and out again. Find where it returns to the atmosphere.",
  "respiration-exercise": "Compare the products in muscle and yeast. Find the product that only the muscle example makes.",
  "salt-electrolysis": "Look at the negative electrode in both cases. Find the extra substance in the solution.",
  "domestic-electricity": "Match each wire colour to its job. Then read the worked example before you answer.",
  "national-grid": "Find what stays the same in both lines. Then read the worked example before you answer.",
  "solution-concentration": "Read the mass and volume for both samples. Then read the worked example to see how cm³ become dm³.",
  "current-potential-difference": "Find where the ammeter and the voltmeter connect in the circuit. Then read the worked example.",
  "dynamic-equilibrium": "Read the forward and reverse rates in the table at each time. Then read the worked example.",
  "motion-graphs": "Read the label on each vertical axis before you look at the line. Then read the worked example.",
  "motor-effect": "Find the field direction and the force on each side of the coil. Then read the worked example.",
  "amylase-endpoint": "Find the time each pH took in the table. Then read the worked example.",
  "ruler-drop": "Compare the distances fallen for A and B in the table. Then read the worked example.",
  "quadrat-evidence": "Compare random quadrats with the transect in the diagram. Then read the counts in the table and the worked example.",
  "electrode-evidence": "Compare where the mobile ions come from in the molten and the aqueous cases. Then read the worked example.",
  "reacting-masses": "Count the magnesium atoms and the oxygen molecules available. Then read the worked example.",
  "temperature-evidence": "Compare the maximum temperatures for the two methods. Then read the worked example.",
  "spring-evidence": "Find the length at each force in the table. Then read the worked example.",
  "trolley-evidence": "Find the column of the table that stays the same in every row. Then read the worked example.",
  "wave-measurement": "Read the two measurements in the table. Then read the worked example.",
  "infrared-evidence": "Compare the detector readings for the matt black and polished faces. Then read the worked example.",
  "plant-transport": "Follow each material’s route in the table. Then read the worked example."
};

export function applyNotices(lessons) {
  for (const [id, text] of Object.entries(notices)) if (lessons[id]) lessons[id].notice = text;
  return lessons;
}
