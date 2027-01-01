/* F170 sections 3.1.1 and 3.1.2: regulation and monitoring of water balance. */
(function () {
  "use strict";
  const key = "f170/3.1.2.water";
  const lesson = {
    title: "What can blood measurements tell us about water balance?",
    goal: "Explain how the body responds to water loss and distinguish blood concentration from blood pressure when interpreting measurements.",
    revision: 1,
    practice: "3.1.2",
    explain: ["Water enters the body in drinks and food. It leaves in urine, sweat, faeces and exhaled air. Osmoregulation keeps the concentration of the body's fluids within a narrow range as intake and losses change."],
    takeHome: [
      "If the body loses more water than solute in proportion, the plasma becomes more concentrated and its osmotic potential becomes more negative.",
      "ADH increases water reabsorption in the kidneys. Drinking replaces water already lost.",
      "Blood pressure and plasma concentration measure different things. A normal pressure reading can occur despite a change in concentration."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "loss", heading: "Why does water loss change plasma concentration?", paragraphs: [
      ...lesson.explain,
      "Sweat usually contains less dissolved solute per unit volume than plasma. Losing sweat without replacing the water leaves the plasma more concentrated. Its osmotic potential, the part of water potential due to dissolved solutes, becomes more negative. Water tends to move by osmosis towards the more concentrated fluid across a membrane permeable to water."
    ]},
    {type: "input", key: "response", heading: "How do the kidneys and thirst help?", paragraphs: [
      "Osmoreceptors in the hypothalamus detect the concentration change. Neurones in the hypothalamus make antidiuretic hormone (ADH). When plasma becomes more concentrated, the posterior pituitary releases more ADH into the blood. In the kidneys, the collecting ducts become more permeable to water. More water returns to the blood by osmosis, leaving a smaller volume of more concentrated urine.",
      "Thirst encourages drinking, replacing water already lost. As the plasma returns towards its usual concentration, the stimulus for extra ADH release falls. Adequate water intake can offset water losses. If a kidney responds poorly to ADH, drinking may help replace the extra water lost in urine, but does not restore the kidney's response."
    ]},
    {type: "input", key: "readings", heading: "Which measurement answers which question?", paragraphs: [
      "A plasma sample can show how concentrated the dissolved particles are. At the same temperature, more dissolved particles per unit volume give a more negative osmotic potential and a higher osmotic pressure. Osmotic pressure is the pressure needed to prevent net movement of pure water into the sample across a membrane permeable only to water.",
      "A plasma result helps assess water balance, but a single result cannot identify the cause of a change. A cuff measures arterial blood pressure quickly without a blood sample. Pressure depends on blood volume, heart function and blood vessel diameter. It cannot directly measure plasma concentration.",
      "For example, after sweating, a person's plasma is more concentrated than at the start. Their blood pressure remains close to its starting value. Changes in heart rate and blood vessel diameter can help maintain pressure. The pressure reading is compatible with water loss, while the plasma result gives direct evidence of a concentration change."
    ]},
    {type: "ask", id: "measure", q: kit.choice("measure", "Interpret", "After water loss, which finding directly shows that water has decreased relative to dissolved particles in plasma?", 1, [
      ["The cuff records a lower arterial pressure.", "Pressure can also change with heart function or blood vessel diameter."],
      ["The plasma has a more negative osmotic potential.", ""],
      ["The pulse rate is higher on the repeat measurement.", "Pulse rate does not measure the balance of water and dissolved particles."]
    ], "A higher concentration of dissolved particles makes osmotic potential more negative.", ["Which quantity depends directly on dissolved particles?"], "Revisit the distinction between concentration and pressure.")},
    {type: "ask", id: "transfer", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "In a fictional investigation, the kidneys respond weakly to ADH. The person produces a large volume of dilute urine. Explain how this can affect plasma concentration if intake stays the same, and why drinking water could help even though the kidney response is still weak.",
      ["Less water is reabsorbed, so more water is lost in urine relative to solute.", "If intake does not replace that loss, plasma concentration can rise.", "Drinking supplies replacement water. It can help restore concentration without changing the kidney's sensitivity to ADH."],
      "The collecting ducts reabsorb less water than expected, so more leaves in dilute urine. If losses exceed replacement, plasma becomes more concentrated. Water absorbed after drinking can bring plasma concentration back towards its usual range. That improvement alone would not show that the kidneys now respond normally to ADH.",
      ["Trace where the water goes in urine and after a drink."]
    )}
  ]);
})();
