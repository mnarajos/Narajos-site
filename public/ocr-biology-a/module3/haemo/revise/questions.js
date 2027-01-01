window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "haemo": {
    "id": "haemo",
    "title": "Haemoglobin and the dissociation curve",
    "spec": "OCR H420 3.1.2(i,j)",
    "needs": [],
    "key": [
      "Haemoglobins are a group of chemically similar proteins with a <b>quaternary structure</b>: four polypeptide chains, each with a <b>haem group</b> containing iron (Fe²⁺) that binds oxygen.",
      "Haemoglobin <b>loads</b> (associates with) oxygen where the partial pressure of oxygen is high, such as the lungs, and <b>unloads</b> (dissociates) it where the partial pressure is low, such as respiring tissues.",
      "<b>Affinity</b> is how readily haemoglobin binds oxygen.",
      "The oxyhaemoglobin dissociation curve is S-shaped. Binding of the first oxygen changes the shape of the haemoglobin, making it easier for further oxygen molecules to bind: <b>cooperative binding</b>.",
      "<b>Carbon monoxide</b> binds to haem groups and forms <b>carboxyhaemoglobin</b>. Fewer haem groups are left for oxygen, so the maximum saturation falls. The remaining haem groups hold oxygen more tightly, so less oxygen is unloaded where the partial pressure of oxygen is low."
    ],
    "gate": "Reading the dissociation curve is a core data skill: every shift left or right is explained by affinity.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "haemo": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "prerequisiteOnly": true,
      "q": "From GCSE: which cells carry oxygen in the blood?",
      "opts": [
        "Red blood cells",
        "White blood cells",
        "Platelets",
        "Nerve cells"
      ],
      "a": 0,
      "fb": [
        null,
        "White blood cells help defend against pathogens; carrying oxygen is not their main role.",
        "Platelets help blood to clot; carrying oxygen is not their main role.",
        "Nerve cells transmit electrical impulses; they are not blood cells that carry oxygen."
      ],
      "why": "Red blood cells contain haemoglobin, which binds oxygen."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "In simple words, where does haemoglobin pick up oxygen?",
      "opts": [
        "In the lungs",
        "In the muscles, where there is a lot of oxygen",
        "In the heart, where blood is pumped",
        "In the kidneys, where blood is filtered"
      ],
      "a": 0,
      "fb": [
        null,
        "Respiring muscles use oxygen, so the partial pressure of oxygen there is low.",
        "The heart pumps blood but does not load it with oxygen.",
        "The kidneys filter blood; they do not load oxygen."
      ],
      "why": "High partial pressure of oxygen in the lungs → haemoglobin loads oxygen."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Now in exam wording. What is meant by the affinity of haemoglobin for oxygen?",
      "opts": [
        "How readily haemoglobin associates with oxygen",
        "The total mass of oxygen carried by the blood",
        "The speed at which blood flows to the tissues",
        "The partial pressure of oxygen in the lungs"
      ],
      "a": 0,
      "fb": [
        null,
        "This depends on the amount of haemoglobin, not its affinity.",
        "Flow rate is not a property of haemoglobin.",
        "This is a property of the air, not the haemoglobin."
      ],
      "why": "High affinity: binds oxygen readily, releases it less readily. Low affinity: releases oxygen readily."
    },
    {
      "t": "sort",
      "tier": "F",
      "q": "Sort each condition: does haemoglobin load or unload oxygen?",
      "cats": [
        "Loads oxygen",
        "Unloads oxygen"
      ],
      "items": [
        [
          "In the lungs",
          0
        ],
        [
          "High partial pressure of oxygen",
          0
        ],
        [
          "Low carbon dioxide concentration",
          0
        ],
        [
          "In a respiring muscle",
          1
        ],
        [
          "Low partial pressure of oxygen",
          1
        ],
        [
          "High carbon dioxide concentration",
          1
        ]
      ],
      "why": "Loading: high pO₂, low CO₂. Unloading: low pO₂, high CO₂."
    },
    {
      "t": "cloze",
      "tier": "F",
      "q": "Complete the sentences about haemoglobin.",
      "text": "Haemoglobin is a protein with a/an {quaternary} structure. It has four {polypeptide} chains, each with a/an {haem} group. Each of these contains a/an {iron} ion that binds one oxygen molecule.",
      "extra": [
        "tertiary",
        "glycogen"
      ],
      "why": "Four polypeptides, four haem groups, four oxygen molecules."
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Look at the graph. What is the percentage saturation of haemoglobin at 4 kPa on the low CO₂ curve?",
      "wordHelp": {
        "incidental": [
          "haemoglobin"
        ]
      },
      "a": 55,
      "unit": "%",
      "why": "Read up from 4 kPa to the low CO₂ line, then across: 55%.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx8"
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Look at the graph. What is the percentage saturation of haemoglobin at 6 kPa on the low CO₂ curve?",
      "wordHelp": {
        "incidental": [
          "haemoglobin"
        ]
      },
      "a": 80,
      "unit": "%",
      "why": "Read up from 6 kPa to the low CO₂ line, then across: 80%.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx8"
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Use the low CO₂ curve. Blood leaves the lungs at 12 kPa and reaches a muscle where the partial pressure is 4 kPa. By how many percentage points does the saturation fall?",
      "a": 42,
      "unit": "percentage points",
      "why": "12 kPa → 97%. 4 kPa → 55%. 97 − 55 = 42.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx9"
    },
    {
      "t": "num",
      "tier": "F",
      "q": "Use the high CO₂ curve. Blood leaves the lungs at 12 kPa and reaches a muscle where the partial pressure is 4 kPa. By how many percentage points does the saturation fall?",
      "a": 59,
      "unit": "percentage points",
      "why": "12 kPa → 94%. 4 kPa → 35%. 94 − 35 = 59.",
      "fig": "dissocCurve",
      "tol": 2,
      "alt": "fx9"
    },
    {
      "t": "two",
      "tier": "F",
      "q": "At a very low partial pressure of oxygen, how easily does the first oxygen molecule bind to haemoglobin?",
      "opts": [
        "With difficulty",
        "Very easily",
        "It cannot bind at all",
        "As easily as the last oxygen molecule"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Before the first oxygen binds, haemoglobin has a lower affinity for oxygen",
        "Haemoglobin has its highest affinity when there is little oxygen in the blood around it",
        "No haem groups are present at low partial pressure",
        "Iron only binds oxygen above 10 kPa"
      ],
      "a2": 0,
      "why": "This is why the curve is shallow at first. After the first oxygen binds, the shape changes and the next ones bind more easily: cooperative binding.",
      "fixed": true
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Put these in order as blood travels from the lungs to a muscle.",
      "items": [
        "Haemoglobin associates with oxygen in the lungs",
        "Oxyhaemoglobin is carried in the blood",
        "The partial pressure of oxygen is low in the respiring muscle",
        "Oxyhaemoglobin dissociates",
        "Oxygen diffuses into the muscle cells"
      ],
      "why": "Load in the lungs, carry, unload where pO₂ is low."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about haemoglobin.",
      "text": "In respiring tissues the partial pressure of oxygen is low, so haemoglobin loads oxygen.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "loads"
        ]
      ],
      "why": "At low partial pressure haemoglobin unloads (dissociates from) oxygen."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A question asks: “Explain the advantage of the steep part of the oxyhaemoglobin dissociation curve.” (2 marks) Which answer would score more marks?",
      "cards": [
        "Haemoglobin is very saturated with oxygen at high partial pressures of oxygen, so it can load and carry a lot of oxygen to the respiring muscles.",
        "In the steep part, a small fall in partial pressure of oxygen causes a large fall in saturation, so a lot of oxygen is unloaded to respiring tissues."
      ],
      "opts": [
        "Answer A",
        "Answer B",
        "They would score the same"
      ],
      "setOk": true,
      "fixed": true,
      "a": 1,
      "q2": "What is the best reason?",
      "opts2": [
        "A describes the flat top of the curve, not the steep part",
        "A does not mention oxygen",
        "B mentions respiring tissues, which is the only mark",
        "A is shorter, so it has fewer points"
      ],
      "a2": 0,
      "why": "A describes the flat top of the curve, not the steep part.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Explain how the structure of haemoglobin is related to its function.",
      "marks": [
        "Quaternary structure of four polypeptide chains",
        "Each chain has a haem group containing iron",
        "So each molecule carries four oxygen molecules",
        "Binding of the first oxygen changes the shape (cooperative binding)",
        "Making it easier for more oxygen to bind or loads at high pO₂",
        "Shape changes allow it to unload oxygen at low pO₂"
      ]
    },
    {
      "t": "pairs",
      "tier": "H",
      "q": "Match each term to its meaning.",
      "pairs": [
        [
          "Affinity",
          "How readily haemoglobin binds oxygen"
        ],
        [
          "Loading",
          "Oxygen associating with haemoglobin"
        ],
        [
          "Unloading",
          "Oxygen dissociating from haemoglobin"
        ],
        [
          "Cooperative binding",
          "Binding of the first oxygen makes it easier for the next to bind"
        ],
        [
          "Bohr effect",
          "Higher carbon dioxide concentration lowers haemoglobin’s affinity"
        ]
      ],
      "decoys": [
        "Higher carbon dioxide concentration raises haemoglobin’s affinity"
      ],
      "why": "In respiring tissues, more carbon dioxide lowers affinity, so the curve shifts right and more oxygen is unloaded."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "Carbon monoxide binds to haemoglobin at the same site as oxygen, and binds much more strongly. A person breathes in a little carbon monoxide. What happens to the oxygen delivered to their tissues?",
      "opts": [
        "It decreases",
        "It increases",
        "It stays the same"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Fewer haem groups are free to bind oxygen in the lungs",
        "The affinity of haemoglobin for oxygen is lower in the tissues",
        "Carbon monoxide shifts the curve right, so more oxygen unloads",
        "The partial pressure of oxygen in the lungs is much lower"
      ],
      "a2": 0,
      "why": "Use the information given, not a memorised line about affinity: carbon monoxide occupies the binding sites, so less oxygen is loaded and carried."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Which graph shows the oxyhaemoglobin dissociation curve?",
      "ax": [
        "Partial pressure of oxygen",
        "Saturation with oxygen"
      ],
      "opts": [
        "S-shaped (sigmoid) curve",
        "Rises steeply from the start, then levels off",
        "Rises steadily in a straight line",
        "Rises more and more steeply"
      ],
      "graphs": [
        "sig",
        "plat",
        "lin",
        "expo"
      ],
      "a": 0,
      "fb": [
        null,
        "The first oxygen binds with difficulty, so the curve starts shallow before it becomes steep.",
        "Saturation cannot keep rising in a straight line; it levels off as haemoglobin nears 100%.",
        "Saturation levels off near 100%, so the curve cannot keep getting steeper."
      ],
      "why": "Binding the first oxygen is difficult; it changes the shape of haemoglobin so the next ones bind more easily (steep middle). As saturation approaches 100%, fewer binding sites remain available, so the curve levels off: an S shape."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Carbon monoxide is made when fuels burn incompletely. In a person who has breathed it in, half of the haem groups in their haemoglobin are bound to carbon monoxide. The dissociation curve for this blood levels off at 50% saturation and lies to the left of the normal curve. Use this to explain the effect on how much oxygen the blood loads in the lungs and unloads in respiring tissues.",
      "marks": [
        "Less oxygen is loaded at high partial pressure of oxygen, because the maximum saturation is only 50%",
        "At low partial pressure of oxygen, the haemoglobin has a higher affinity for oxygen",
        "So less oxygen is unloaded in respiring tissues"
      ],
      "hintPrompt": "Read the two features of the curve: where it levels off, and which side of the normal curve it lies on. Link each to loading, then to unloading.",
      "noAnswerHints": true,
      "nomnem": true
    }
  ]
});
