window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "carbon-dioxide-transport": {
    "id": "carbon-dioxide-transport",
    "title": "Carbon dioxide transport",
    "spec": "OCR H420 3.1.2(i)",
    "needs": [],
    "key": [
      "Carbon dioxide from respiring tissues is carried in blood in several forms: dissolved in plasma, combined with haemoglobin, and as hydrogencarbonate ions.",
      "Carbon dioxide diffuses into red blood cells. <b>Carbonic anhydrase</b> catalyses its reaction with water, forming carbonic acid. Carbonic acid dissociates into hydrogen ions and hydrogencarbonate ions.",
      "Hydrogen ions combine with haemoglobin, forming <b>haemoglobinic acid</b>. This helps limit changes in blood pH.",
      "Hydrogencarbonate ions leave the red blood cell and enter the plasma. Chloride ions enter the cell through a transport protein in exchange. This is the <b>chloride shift</b>.",
      "At the lungs, hydrogencarbonate ions re-enter red blood cells in exchange for chloride ions. The reactions reverse, producing carbon dioxide and water. Carbon dioxide diffuses into the alveoli.",
      "Some carbon dioxide binds directly to the globin part of haemoglobin, forming <b>carbaminohaemoglobin</b>. This is distinct from hydrogen ions binding to haemoglobin."
    ],
    "gate": "Track the substances across the red-cell membrane and reverse their directions at the lungs.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "carbon-dioxide-transport": [
    {
      "t": "mcq",
      "tier": "F",
      "q": "Which ion carries much of the carbon dioxide in blood?",
      "opts": [
        "Hydrogencarbonate",
        "Sodium",
        "Nitrate",
        "Calcium"
      ],
      "a": 0,
      "fb": [
        null,
        "Sodium ions have roles in nerve impulses and transport.",
        "Nitrate is a mineral ion used by plants.",
        "Calcium ions have roles including muscle contraction."
      ],
      "why": "Much carbon dioxide is carried as hydrogencarbonate ions in plasma."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What is the role of carbonic anhydrase?",
      "opts": [
        "It catalyses the reaction of carbon dioxide with water.",
        "It transports oxygen into the lungs.",
        "It converts haemoglobin into a membrane protein.",
        "It produces carbon dioxide by respiration."
      ],
      "a": 0,
      "fb": [
        null,
        "Oxygen moves by diffusion across the exchange surface.",
        "Haemoglobin is a soluble protein in red blood cells.",
        "Respiration releases carbon dioxide in cells."
      ],
      "why": "Carbonic anhydrase speeds up this reversible reaction."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What forms when hydrogen ions combine with haemoglobin?",
      "opts": [
        "Haemoglobinic acid",
        "Oxyhaemoglobin",
        "Carbonic anhydrase",
        "Hydrogencarbonate"
      ],
      "a": 0,
      "fb": [
        null,
        "Oxyhaemoglobin forms when oxygen binds to haemoglobin.",
        "Carbonic anhydrase is an enzyme in red blood cells.",
        "Hydrogencarbonate is an ion formed when carbonic acid dissociates."
      ],
      "why": "Haemoglobin can bind hydrogen ions."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What moves into a red blood cell as hydrogencarbonate ions leave it?",
      "opts": [
        "Chloride ions",
        "Oxygen molecules",
        "Glucose molecules",
        "Sodium ions"
      ],
      "a": 0,
      "fb": [
        null,
        "Oxygen is not the ion exchanged in the chloride shift.",
        "Glucose is a respiratory substrate rather than the exchanged ion.",
        "Sodium has a positive charge."
      ],
      "why": "Chloride ions enter as hydrogencarbonate ions leave."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What happens to carbon dioxide formed in red blood cells at the lungs?",
      "opts": [
        "It diffuses into the alveoli.",
        "It is converted into oxygen.",
        "It is stored permanently in red blood cells.",
        "It is used to make haem groups."
      ],
      "a": 0,
      "fb": [
        null,
        "Carbon dioxide and oxygen are different molecules.",
        "Blood transports carbon dioxide away from respiring tissues.",
        "Haem groups are parts of haemoglobin."
      ],
      "why": "Carbon dioxide diffuses from the blood into the alveoli."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Where does carbon dioxide bind when carbaminohaemoglobin forms?",
      "opts": [
        "The globin part of haemoglobin",
        "The iron in a haem group",
        "A phospholipid in the cell membrane",
        "The carbonic anhydrase active site permanently"
      ],
      "a": 0,
      "fb": [
        null,
        "The iron in a haem group binds oxygen.",
        "Phospholipids form part of the cell membrane.",
        "An enzyme active site binds its substrate temporarily during a reaction."
      ],
      "why": "Carbon dioxide binds to the globin part."
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "At lung capillaries, how does the chloride shift reverse?",
      "opts": [
        "Hydrogencarbonate enters the red blood cell as chloride leaves",
        "Hydrogencarbonate leaves the red blood cell as chloride enters",
        "Both ions enter the red blood cell together",
        "Oxygen and chloride exchange places on haemoglobin"
      ],
      "a": 0,
      "fb": [
        null,
        "That exchange occurs in the opposite direction in respiring tissues.",
        "The exchange moves the two ions in opposite directions.",
        "Oxygen binds to haemoglobin; chloride moves across the cell membrane."
      ],
      "why": "At the lungs, hydrogencarbonate re-enters the red blood cell and chloride leaves."
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "A drug reduces the activity of carbonic anhydrase in red blood cells. Which reaction would be slower?",
      "opts": [
        "The formation of carbonic acid from carbon dioxide and water",
        "The binding of oxygen to haemoglobin",
        "The breakdown of glucose to release energy",
        "The movement of the diaphragm"
      ],
      "a": 0,
      "fb": [
        null,
        "Oxygen binds reversibly to haemoglobin.",
        "Respiration involves a series of enzyme-controlled reactions.",
        "The diaphragm contracts and relaxes during ventilation."
      ],
      "why": "Carbonic anhydrase catalyses the reversible reaction between carbon dioxide and water."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Explain how the chloride shift occurs in a red blood cell in respiring tissues.",
      "marks": [
        "Hydrogencarbonate ions leave the red blood cell for the plasma",
        "Chloride ions enter the red blood cell through a membrane transport protein"
      ],
      "why": "Name both ions and their directions across the membrane."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Explain how carbon dioxide formed in respiring tissues can be transported in blood as hydrogencarbonate.",
      "marks": [
        "Carbon dioxide enters red blood cells and reacts with water",
        "Carbonic anhydrase catalyses formation of carbonic acid",
        "Carbonic acid dissociates to produce hydrogen and hydrogencarbonate ions",
        "Hydrogencarbonate ions enter the plasma"
      ],
      "why": "Link the reaction inside red blood cells to transport in plasma."
    }
  ]
});
