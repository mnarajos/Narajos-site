window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "bohr": {
    "id": "bohr",
    "pick": 19,
    "title": "The Bohr effect and different haemoglobins",
    "spec": "OCR H420 3.1.2(j)",
    "needs": [],
    "key": [
      "The <b>Bohr effect</b>: a higher concentration of carbon dioxide lowers the affinity of haemoglobin for oxygen. The curve shifts to the <b>right</b>, so more oxygen is unloaded in respiring tissues.",
      "Carbon dioxide forms an acid in the blood, lowering the pH. This changes the shape of the haemoglobin.",
      "Different organisms have different types of haemoglobin with different oxygen transport properties.",
      "A curve to the <b>left</b> (higher affinity) suits a <b>foetus</b> or an animal in a <b>low-oxygen environment</b>. A curve to the <b>right</b> (lower affinity) suits a small, active animal with a high metabolic rate."
    ],
    "gate": "At the same oxygen partial pressure, a left shift means higher affinity. Compare lung and tissue saturations to judge unloading.",
    "st": 3,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "bohr": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "prerequisiteOnly": true,
      "q": "From GCSE: which gas is produced by respiring cells?",
      "opts": [
        "Carbon dioxide",
        "Oxygen",
        "Nitrogen",
        "Hydrogen"
      ],
      "a": 0,
      "fb": [
        null,
        "Oxygen is used in aerobic respiration; it is not the usual waste gas produced by animal cells.",
        "Nitrogen is abundant in air; it is not the usual waste gas produced by animal cells.",
        "Hydrogen is a gas; it is not the usual waste gas produced by animal-cell respiration."
      ],
      "why": "Respiring cells produce carbon dioxide. This lesson is about how carbon dioxide affects haemoglobin."
    },
    {
      "t": "mcq",
      "tier": "F",
      "fixed": true,
      "q": "Look at the graph. Which curve shows the blood in an actively respiring muscle?",
      "opts": [
        "High CO₂",
        "Low CO₂",
        "Both curves",
        "Neither curve"
      ],
      "a": 0,
      "fb": [
        null,
        "Respiring muscle produces CO₂, so the CO₂ concentration is high.",
        "The two curves show different CO₂ concentrations; only one matches muscle.",
        "One of the curves matches the conditions in a respiring muscle."
      ],
      "why": "Respiring cells release CO₂. The high CO₂ curve is shifted to the right: the Bohr effect.",
      "fig": "dissocCurve"
    },
    {
      "t": "two",
      "tier": "F",
      "q": "What does a higher carbon dioxide concentration do to the affinity of haemoglobin for oxygen?",
      "opts": [
        "It increases",
        "It decreases",
        "It stays the same"
      ],
      "setOk": true,
      "a": 1,
      "q2": "Which is the best reason?",
      "opts2": [
        "Lower pH changes its shape",
        "CO₂ blocks the haem groups permanently",
        "CO₂ increases the partial pressure of oxygen in the blood plasma",
        "CO₂ adds more iron to the haem groups"
      ],
      "a2": 0,
      "why": "Lower affinity → more oxygen unloaded where it is needed.",
      "fig": "dissocCurve",
      "fixed": true
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Look at the graph. At 4 kPa, how much lower is the saturation at high CO₂ than at low CO₂?",
      "a": 20,
      "unit": "percentage points",
      "why": "Low CO₂: 55%. High CO₂: 35%. 55 − 35 = 20.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx10"
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Look at the graph. At 6 kPa, how much lower is the saturation at high CO₂ than at low CO₂?",
      "a": 18,
      "unit": "percentage points",
      "why": "Low CO₂: 80%. High CO₂: 62%. 80 − 62 = 18.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx10"
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Look at the graph. How does the affinity of foetal haemoglobin compare with adult haemoglobin?",
      "opts": [
        "It is higher",
        "It is lower",
        "It is the same"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "So it loads oxygen in the placenta, where maternal haemoglobin unloads",
        "So it can unload more oxygen to the mother’s tissues during pregnancy",
        "Because the foetus has a larger surface area to volume ratio",
        "Because the foetus does not respire"
      ],
      "a2": 0,
      "why": "The foetal curve is to the left. At the same partial pressure, foetal haemoglobin is more saturated, so oxygen moves from mother to foetus.",
      "fig": "fetalCurve",
      "fixed": true
    },
    {
      "t": "sort",
      "tier": "F",
      "q": "Sort each organism or situation: would its dissociation curve be shifted left or right?",
      "cats": [
        "Shifted left (higher affinity)",
        "Shifted right (lower affinity)"
      ],
      "items": [
        [
          "A foetus",
          0
        ],
        [
          "A llama living at high altitude",
          0
        ],
        [
          "A lugworm in a low-oxygen burrow",
          0
        ],
        [
          "A mouse with a high metabolic rate",
          1
        ],
        [
          "Blood in an exercising muscle",
          1
        ]
      ],
      "why": "Low-oxygen environments need high affinity. High respiration rates need easy unloading."
    },
    {
      "t": "cloze",
      "tier": "F",
      "q": "Complete the sentences about the Bohr effect.",
      "text": "In respiring tissues the concentration of carbon {dioxide} is high. This {lowers} the affinity of haemoglobin for oxygen. The dissociation curve shifts to the {right}, so more oxygen is {unloaded}.",
      "extra": [
        "left",
        "raises"
      ],
      "why": "High CO₂ → lower affinity → curve right → more unloading."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about the Bohr effect.",
      "text": "Carbon dioxide increases the affinity of haemoglobin for oxygen, so more oxygen is released to respiring tissues.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "increases"
        ]
      ],
      "why": "Carbon dioxide decreases the affinity, which is why more oxygen is released."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Which animal is the odd one out, based on the position of its oxygen dissociation curve?",
      "opts": [
        "Shrew",
        "Llama at high altitude",
        "Lugworm in a burrow",
        "Mammal foetus"
      ],
      "a": 0,
      "q2": "Why is it the odd one out?",
      "opts2": [
        "It is the only one with a curve shifted right",
        "It is the only one that is a mammal",
        "It is the only one that lives on land and breathes air",
        "It is the only one with haemoglobin"
      ],
      "a2": 0,
      "why": "The llama, lugworm and foetus need high affinity (curve left). The small, active shrew needs to unload oxygen easily (curve right)."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A mouse has a dissociation curve to the right of a human’s curve. How does mouse haemoglobin compare?",
      "opts": [
        "It unloads oxygen more readily to its cells",
        "It loads oxygen more readily",
        "It carries no oxygen",
        "It unloads less oxygen at the same oxygen partial pressure"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "A mouse has a large surface area to volume ratio and a high metabolic rate, so it needs oxygen fast",
        "A mouse lives in a low-oxygen environment",
        "A mouse has a smaller surface area to volume ratio, so it loses less heat and needs to respire more slowly",
        "Mouse haemoglobin has more haem groups"
      ],
      "a2": 0,
      "why": "Lower affinity means oxygen is released more readily to rapidly respiring cells.",
      "fixed": true,
      "fig": "mouseCurve"
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A question asks: “Explain how the Bohr effect benefits an exercising muscle.” (2 marks) Which answer would score more marks?",
      "cards": [
        "More CO₂ from respiration lowers the affinity of haemoglobin for oxygen, so more oxygen is unloaded to the muscle cells.",
        "More CO₂ from respiration increases the affinity of haemoglobin for oxygen, so it unloads more oxygen to the muscle cells during exercise."
      ],
      "opts": [
        "Answer A",
        "Answer B",
        "They would score the same"
      ],
      "setOk": true,
      "fixed": true,
      "a": 0,
      "q2": "What is the best reason?",
      "opts2": [
        "B has affinity going the wrong way",
        "B does not mention CO₂",
        "A mentions respiration, which is the extra mark",
        "B is longer, so it explains more"
      ],
      "a2": 0,
      "why": "Higher CO₂ lowers affinity, so more oxygen is unloaded where it is needed.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "cloze",
      "six": true,
      "tier": "H",
      "q": "Explain how the dissociation curves of foetal and adult haemoglobin allow the foetus to obtain oxygen.",
      "text": "Foetal haemoglobin has a/an {higher|lower|equal} affinity for oxygen than adult haemoglobin.¶Its dissociation curve is to the {left|right|same position}.¶In the placenta the partial pressure of oxygen is {low|high|zero}. Here the mother’s haemoglobin {unloads|loads|keeps} oxygen.¶Foetal haemoglobin is {more|less|equally} saturated at this partial pressure, so oxygen moves from the mother’s blood to the {foetus’s|mother’s|placenta’s} blood.",
      "why": "Higher affinity → curve left → foetal haemoglobin loads oxygen where maternal haemoglobin unloads."
    },
    {
      "t": "mcq",
      "alt": "a3-bohr-b2",
      "tier": "H",
      "q": "In respiring muscle, the oxyhaemoglobin dissociation curve shifts to the right. What does this mean for haemoglobin at the same partial pressure of oxygen?",
      "opts": [
        "It is less saturated, so more oxygen has been unloaded",
        "It can never become fully saturated, even in the lungs",
        "It is more saturated, so more oxygen has been loaded",
        "It carries carbon dioxide in place of the oxygen"
      ],
      "a": 0,
      "fb": [
        null,
        "A lower affinity does not lower the maximum: at a high partial pressure in the lungs, haemoglobin still becomes almost fully saturated.",
        "A shift to the right means a lower saturation at each partial pressure.",
        "Carbon dioxide lowers the affinity; carbon dioxide does not take oxygen’s place."
      ],
      "why": "A right shift lowers the saturation at a given partial pressure in the tissues. The top of the curve still reaches nearly 100% in the lungs."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "In respiring muscle, the concentration of carbon dioxide rises. What happens to the oxyhaemoglobin dissociation curve?",
      "opts": [
        "It shifts to the right",
        "It shifts to the left",
        "It stays where it is",
        "It becomes a straight line"
      ],
      "a": 0,
      "fb": [
        null,
        "A shift to the left means a higher affinity, which happens where carbon dioxide is low.",
        "Carbon dioxide concentration does change the curve: this is the Bohr effect.",
        "The curve keeps its S shape; it moves sideways."
      ],
      "why": "More carbon dioxide shifts the curve to the right (the Bohr effect).",
      "seq": "bohr"
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Why does this shift help the muscle?",
      "opts": [
        "Haemoglobin’s affinity for oxygen falls, so more oxygen is unloaded",
        "Haemoglobin’s affinity for oxygen rises, so more oxygen is loaded",
        "Carbon dioxide replaces oxygen inside the muscle cells",
        "More haemoglobin is made in the muscle tissue"
      ],
      "a": 0,
      "fb": [
        null,
        "A rise in affinity would make haemoglobin hold on to oxygen, not release it.",
        "Carbon dioxide does not replace oxygen in cells.",
        "Haemoglobin is in red blood cells; muscle does not make more of it."
      ],
      "why": "Lower affinity means that, at the same partial pressure of oxygen, haemoglobin unloads more oxygen to the respiring cells.",
      "seq": "bohr"
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "During hard exercise, the pH of blood in the muscles falls. What is the effect on oxygen unloading?",
      "opts": [
        "More oxygen is unloaded, as lower pH reduces haemoglobin’s affinity",
        "Less oxygen is unloaded, as lower pH increases haemoglobin’s affinity",
        "There is no effect, as pH does not affect haemoglobin",
        "Oxygen is unloaded in the lungs instead of in the muscles"
      ],
      "a": 0,
      "fb": [
        null,
        "Lower pH reduces affinity; it does not increase it.",
        "Carbon dioxide works by lowering pH, so pH does affect haemoglobin.",
        "Affinity is high in the lungs, so oxygen is loaded there, not unloaded."
      ],
      "why": "Lower pH reduces haemoglobin’s affinity for oxygen, so the curve shifts right and more oxygen is unloaded.",
      "seq": "bohr"
    },
    {
      "t": "mcq",
      "alt": "a3-bohr-b1",
      "tier": "H",
      "q": "A drug lowers haemoglobin’s affinity for oxygen without changing how many oxygen molecules it can carry. How does the dissociation curve change?",
      "opts": [
        "It shifts right, but still reaches about the same maximum saturation",
        "It shifts right, and its maximum saturation becomes much lower",
        "It shifts left, but still reaches about the same maximum saturation",
        "It keeps its position, but the whole curve sits lower down on the graph"
      ],
      "a": 0,
      "fb": [
        null,
        "Lower affinity does not stop haemoglobin filling up at high partial pressures.",
        "A left shift means higher affinity.",
        "That would be a lower maximum saturation, not a lower affinity."
      ],
      "why": "Affinity is how readily haemoglobin binds oxygen, so it changes where the curve sits. At high partial pressures, haemoglobin can still become almost fully saturated."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "In a model, normal haemoglobin is 98% saturated at the oxygen partial pressure in the lungs. A lower-affinity haemoglobin is 96% saturated at the same partial pressure. How do the saturations compare?",
      "opts": [
        "Two percentage points lower",
        "Two percentage points higher",
        "Four percentage points lower",
        "Exactly the same"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Both are near full saturation at this oxygen partial pressure",
        "A lower affinity means a much lower maximum saturation, so less oxygen loads",
        "A lower affinity means oxygen binds more readily to the haemoglobin",
        "Lungs have a low partial pressure, so neither loads much oxygen"
      ],
      "a2": 0,
      "why": "In this model the saturations differ by two percentage points at the oxygen partial pressure in the lungs."
    },
    {
      "t": "sort",
      "tier": "F",
      "alt": "a3-bohr-b1",
      "q": "Sort each example: is its oxyhaemoglobin dissociation curve to the right or to the left of the curve for adult human blood at rest?",
      "cats": [
        "To the right",
        "To the left"
      ],
      "items": [
        [
          "Blood in a muscle with a high carbon dioxide concentration",
          0
        ],
        [
          "Blood with a lower pH",
          0
        ],
        [
          "Blood at a higher temperature",
          0
        ],
        [
          "Fetal haemoglobin",
          1
        ],
        [
          "Haemoglobin of a llama living at high altitude",
          1
        ],
        [
          "Haemoglobin of a lugworm living in burrows low in oxygen",
          1
        ]
      ],
      "why": "A curve to the right shows lower affinity, so more oxygen is unloaded. Animals living where oxygen is scarce, and a fetus, have haemoglobin with higher affinity, so their curves are to the left."
    },
    {
      "t": "short",
      "tier": "H",
      "alt": "a3-bohr-b2",
      "q": "Explain how the Bohr effect helps a muscle that is respiring quickly.",
      "marks": [
        "The muscle releases more carbon dioxide from respiration",
        "Carbon dioxide lowers the pH of the blood",
        "This changes the shape (tertiary structure) of haemoglobin",
        "Haemoglobin’s affinity for oxygen falls",
        "So more oxygen is unloaded to the muscle at the same partial pressure of oxygen"
      ],
      "why": "The curve shifts to the right exactly where more oxygen is needed."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "Marking trap. A student writes: “In respiring muscle, more carbon dioxide lowers haemoglobin’s affinity for oxygen, so more oxygen is unloaded.” Would this answer gain the mark?",
      "opts": [
        "Gains the mark",
        "Does not gain it"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "It links carbon dioxide, affinity and unloading correctly",
        "It is wrong, because carbon dioxide raises the affinity",
        "It is wrong, because it should mention the lungs",
        "It is wrong, because muscle does not need oxygen"
      ],
      "a2": 0,
      "why": "This is a precise answer: it names the cause (carbon dioxide), the change (lower affinity) and the effect (more oxygen unloaded to respiring tissue).",
      "nomnem": true
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A model gives 97% saturation for a lower-affinity haemoglobin at the oxygen partial pressure in the lungs. What is its saturation in this model?",
      "opts": [
        "Still close to 100%",
        "About 50%",
        "Close to 0%",
        "About 75%"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "The model gives 97% saturation at that oxygen partial pressure",
        "A lower affinity means that the haemoglobin can never be fully loaded",
        "A lower affinity means the haemoglobin releases its oxygen in the lungs",
        "The curve is shifted to the left, so less oxygen is loaded"
      ],
      "a2": 0,
      "why": "In this model, 97% is close to full saturation. A change in affinity alone does not tell you the exact saturation at a given oxygen partial pressure.",
      "fixed": true
    },
    {
      "t": "two",
      "tier": "H",
      "q": "Llamas live at high altitude. Their haemoglobin has a higher affinity for oxygen than human haemoglobin. Which explanation fits?",
      "opts": [
        "It loads more oxygen at the low partial pressure of oxygen in their lungs",
        "Each haemoglobin molecule can carry more oxygen than a human haemoglobin molecule",
        "Both explanations fit",
        "Neither explanation fits"
      ],
      "a": 0,
      "q2": "What makes it the right explanation?",
      "opts2": [
        "Affinity changes where the curve sits, not how much oxygen each molecule holds",
        "Higher affinity means each haemoglobin molecule has more haem groups to carry oxygen",
        "Higher affinity means the curve reaches a higher maximum saturation",
        "Oxygen-carrying capacity depends only on body size"
      ],
      "a2": 0,
      "why": "A curve to the left loads oxygen at lower partial pressures. Each haemoglobin molecule still carries up to four oxygen molecules.",
      "fit": true,
      "nomnem": true
    }
  ]
});
