/* OCR Biology A: unmerged working copy; review remains in progress. */
window.OcrActiveChallenge = {
  "type": "linked-passage",
  "concept": {
    "id": "pass2",
    "title": "Read the passage: cholera and oral rehydration",
    "spec": "OCR H420 2.1.5(d–e)",
    "needs": [
      "osmosis",
      "active"
    ],
    "key": [
      "<b>Read the whole passage once</b>, then go back to the lines each question names.",
      "‘<b>Use information from the passage</b>’ means use what the lines say; ‘<b>…and your own knowledge</b>’ means add A-level biology the passage does not give.",
      "This passage tests osmosis, active transport, and co-transport, in a context you may not have studied."
    ],
    "gate": "The passage stays at the top of each question: tap its title to open or close it.",
    "passage": {
      "title": "Cholera and oral rehydration",
      "lines": [
        "Cholera is caused by a bacterium that releases a toxin in the small intestine.",
        "The toxin causes the epithelial cells to transport chloride ions into the lumen.",
        "This makes the water potential of the contents of the lumen more negative,",
        "so water moves out of the cells into the lumen by osmosis, causing severe diarrhoea.",
        "A person with cholera can lose several litres of water in a day.",
        "Oral rehydration solution is a drink of water, glucose, and sodium chloride.",
        "In the cells lining the ileum, sodium ions are actively transported out of the cells towards the blood,",
        "keeping the sodium ion concentration inside the cells low.",
        "Sodium ions and glucose then enter the cells together through a co-transporter protein.",
        "The water potential inside the cells becomes more negative, so water follows by osmosis.",
        "The solution must not contain too much glucose: a very concentrated drink can make diarrhoea worse.",
        "Oral rehydration solution has saved millions of lives. It is cheap and needs no hospital equipment."
      ]
    },
    "st": 5,
    "qs": []
  },
  "questions": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "prerequisiteOnly": true,
      "q": "Recall: which process moves water across a partially permeable membrane?",
      "opts": [
        "Osmosis",
        "Active transport",
        "Respiration",
        "Evaporation"
      ],
      "a": 0,
      "why": "Osmosis is the net movement of water from higher to lower water potential through a partially permeable membrane.",
      "hintPrompt": "Distinguish water crossing a membrane from solutes moving through a transport protein.",
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Lines 2–4: in which direction does water move in a person with cholera?",
      "opts": [
        "Out of the epithelial cells into the lumen",
        "From the lumen into the epithelial cells",
        "From the blood straight into the bacteria",
        "Out of the lumen into the blood capillaries"
      ],
      "a": 0,
      "fb": [
        null,
        "Line 4 says water moves out of the cells into the lumen.",
        "The bacteria are not mentioned as taking up water.",
        "That is the normal direction; the toxin reverses it."
      ],
      "why": "Chloride ions in the lumen make its water potential more negative, so water moves out of the cells by osmosis.",
      "hintPrompt": "Use lines 2–4 to identify the compartments on each side of the membrane. Which side gains the dissolved ions?",
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Line 7: what does ‘actively transported’ tell you about how sodium ions leave the epithelial cells?",
      "opts": [
        "They move against a concentration gradient, using ATP",
        "They move down a concentration gradient, by diffusion",
        "They move through channel proteins and need no energy",
        "They move with water, by osmosis, into the capillaries"
      ],
      "a": 0,
      "fb": [
        null,
        "Diffusion is passive and goes down the gradient.",
        "Channel proteins are used in facilitated diffusion, which is passive.",
        "Osmosis is the movement of water, not ions."
      ],
      "why": "Here, ATP-powered pumps move sodium ions out of the cells against their concentration gradient.",
      "hintPrompt": "Separate the direction of movement relative to a concentration gradient from the protein involved and the source of energy.",
      "nomnem": true
    },
    {
      "t": "two",
      "tier": "H",
      "q": "Lines 7–9: if the sodium–potassium pumps stop working and the sodium gradient gradually weakens, what happens to glucose uptake by co-transport?",
      "opts": [
        "It decreases",
        "It increases",
        "It stays the same",
        "It must reverse immediately"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "The sodium ion gradient weakens, so less co-transport happens",
        "More sodium ions in the cell push more glucose into it",
        "Glucose enters by simple diffusion, so it is not affected",
        "Glucose is pumped directly by the sodium–potassium pump"
      ],
      "a2": 0,
      "why": "Co-transport depends on sodium ions diffusing into the cell down their gradient. The pump keeps that gradient.",
      "hintPrompt": "Track the sodium gradient before considering glucose. Which later movement depends on that gradient being maintained?",
      "nomnem": true
    },
    {
      "t": "num",
      "tier": "F",
      "q": "One dm³ of a rehydration solution contains 13.5 g of glucose. Calculate the mass of glucose in a 250 cm³ cup. Give your answer to 2 decimal places.",
      "a": 3.38,
      "unit": "g",
      "why": "1 dm³ = 1000 cm³. 13.5 × ⟦250|1000⟧ = 3.375 g = 3.38 g to 2 decimal places.",
      "tol": 0.006,
      "alt": "p2mass",
      "hintPrompt": "Put both volumes in the same unit, then find the cup’s fraction of 1 dm³. Take that fraction of the stated mass and round only at the end.",
      "nomnem": true
    },
    {
      "t": "num",
      "tier": "F",
      "q": "One dm³ of a rehydration solution contains 2.6 g of sodium chloride. Calculate the mass of sodium chloride in a 300 cm³ cup.",
      "a": 0.78,
      "unit": "g",
      "why": "1 dm³ = 1000 cm³. 2.6 × ⟦300|1000⟧ = 0.78 g.",
      "alt": "p2mass",
      "hintPrompt": "Put both volumes in the same unit, then find the cup’s fraction of 1 dm³. Take that fraction of the stated mass.",
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "Line 11: suggest why a very concentrated glucose drink can make diarrhoea worse.",
      "opts": [
        "The lumen’s water potential becomes more negative, so more water leaves the cells",
        "Glucose is toxic to the epithelial cells, so they die and leak water into the gut",
        "Glucose feeds the cholera bacteria, so they reproduce and release more toxin",
        "Too much glucose denatures the co-transporter proteins in the cell membranes"
      ],
      "a": 0,
      "fb": [
        null,
        "The passage links the effect to water potential, not cell death.",
        "The passage gives a reason linked to water, not to the bacteria.",
        "The passage links the effect to water potential, not denaturation."
      ],
      "why": "If glucose remains unabsorbed in the lumen, it makes the water potential there more negative, so water movement towards the lumen can increase.",
      "hintPrompt": "Compare the water potentials of the drink and the cells. How could extra dissolved glucose change that comparison?",
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "According to lines 6–10, how can the stated rehydration solution help water absorption?",
      "opts": [
        "It supplies glucose and sodium for co-transport, helping water follow by osmosis",
        "Water alone cannot pass through the cell-surface membranes of the epithelial cells lining the ileum",
        "Water alone washes the cholera toxin out of the small intestine more slowly than the solution does",
        "Water alone has a more negative water potential, so it stays in the lumen"
      ],
      "a": 0,
      "fb": [
        null,
        "Water can cross membranes, by osmosis.",
        "The passage does not say the solution removes the toxin.",
        "At atmospheric pressure, pure water has a water potential of zero."
      ],
      "why": "The passage describes sodium and glucose entering cells together and water following by osmosis.",
      "hintPrompt": "Distinguish supplying water from helping its uptake. Which coupled process in lines 7–10 would not get all its inputs from water alone?",
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "A sports drink contains glucose and sodium, but five times as much glucose as the rehydration solution. A website says it would work just as well for cholera. Which is the best evaluation?",
      "opts": [
        "If excess glucose remains in the lumen it could make diarrhoea worse, as suggested by line 11",
        "It contains glucose and sodium, so it must work in exactly the same way as the solution",
        "More glucose means more co-transport, so more water is absorbed and it would work even better",
        "No evaluation is possible, because sports drinks have never been tested"
      ],
      "a": 0,
      "fb": [
        null,
        "The amount matters as well as the ingredients (line 11).",
        "In this context, unabsorbed glucose could remain in the lumen and affect water movement.",
        "The passage gives evidence that can be used: line 11."
      ],
      "why": "The passage warns that excess glucose can make the lumen water potential more negative and increase water loss.",
      "hintPrompt": "Identify which difference between the drinks could affect water movement. Is sharing two ingredients enough to establish equal effects?",
      "nomnem": true
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Use information from the passage and your own knowledge to explain how oral rehydration solution helps a person with cholera.",
      "marks": [
        "ATP drives sodium ions out of epithelial cells, maintaining a lower sodium concentration inside the cells than in the lumen",
        "Sodium ions move down their concentration gradient into the cells through a co-transporter, carrying glucose",
        "The water potential inside the cells becomes more negative",
        "Water is absorbed by osmosis, replacing water lost in diarrhoea"
      ],
      "hintPrompt": "Build a chain from sodium transport to glucose entry and water uptake. Which links are given in the passage, and which must you explain?",
      "nomnem": true,
      "noAnswerHints": true
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Lines 1–4: put these events in order to explain how cholera causes diarrhoea.",
      "items": [
        "The bacterium releases a toxin",
        "Epithelial cells transport chloride ions into the lumen",
        "The water potential of the lumen contents becomes more negative",
        "Water moves out of the cells into the lumen by osmosis"
      ],
      "why": "The toxin causes ion movement first. The ions change the water potential, and water then follows by osmosis.",
      "hintPrompt": "Decide which event causes ions to move, and which event happens only because the ions have moved.",
      "nomnem": true
    }
  ],
  "takeHome": [
    "Read the whole passage once, then return to the lines each question names.",
    "'Use information from the passage' means use what the lines say; 'and your own knowledge' means add A-level biology the passage does not give.",
    "This passage tests osmosis, active transport and co-transport in a context you may not have studied."
  ]
};
