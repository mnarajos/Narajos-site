/* OCR-only carbon-dioxide transport lesson, under review. */
window.OcrCarbonCopy = {
  "concept": {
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
  },
  "challenge": {
    "teaching": "<p>In respiring tissues, carbon dioxide enters red blood cells. Carbonic anhydrase catalyses its reaction with water. Carbonic acid dissociates into hydrogen and hydrogencarbonate ions. Hydrogen ions bind to haemoglobin; hydrogencarbonate leaves the cell as chloride enters. At the lungs the process reverses.</p>",
    "tasks": {
      "cd-enzyme": {
        "route": "challenge",
        "title": "Compare enzyme activity",
        "intro": "<p>In a model investigation, equal samples form 24 units and 6 units of product per minute. The first contains active carbonic anhydrase; the second has no active enzyme. Other conditions are the same.</p>",
        "prompt": "How many times greater is the rate with active enzyme?",
        "kind": "choice",
        "choices": [
          [
            "four",
            "Four times"
          ],
          [
            "three",
            "Three times"
          ],
          [
            "six",
            "Six times"
          ],
          [
            "eighteen",
            "Eighteen times"
          ]
        ],
        "answer": "four",
        "hints": [
          "Divide the larger rate by the smaller rate."
        ],
        "correct": "24 ÷ 6 = 4, so the rate is four times greater.",
        "retry": "Compare the rates by division.",
        "model": "Four times.",
        "next": "cd-ion",
        "teaching": "<ul><li>A rate compares how much product forms in the same time.</li><li>To find how many times greater one value is, divide it by the other.</li></ul>"
      },
      "cd-ion": {
        "route": "challenge",
        "title": "Across the membrane",
        "intro": "<p>A red blood cell passes through a respiring tissue. Hydrogencarbonate leaves the cell for the plasma.</p>",
        "prompt": "Which change is part of the chloride shift?",
        "kind": "choice",
        "choices": [
          [
            "chloride",
            "Chloride enters the red blood cell"
          ],
          [
            "chloride-out",
            "Chloride leaves the red blood cell"
          ],
          [
            "sodium",
            "Sodium enters the red blood cell"
          ],
          [
            "oxygen",
            "Oxygen binds to a membrane transport protein"
          ]
        ],
        "answer": "chloride",
        "hints": [
          "Which negative ion is exchanged for hydrogencarbonate?"
        ],
        "correct": "Chloride enters as hydrogencarbonate leaves.",
        "retry": "Follow the movement of chloride in the tissue capillary.",
        "model": "Chloride enters the red blood cell.",
        "next": "cd-balance",
        "teaching": "<ul><li>Ions cross the red blood cell membrane through transport proteins.</li><li>When one negative ion leaves, think about what could replace its charge.</li></ul>"
      },
      "cd-balance": {
        "route": "challenge",
        "title": "Exchange and charge",
        "intro": "<p>Hydrogencarbonate and chloride each carry one negative charge.</p>",
        "prompt": "Explain why exchanging these ions can help maintain electrical balance.",
        "kind": "written",
        "hints": [
          "Compare the charges and directions."
        ],
        "criteria": "<p>Check your answer includes:</p><ul><li>One negatively charged ion leaves while another enters.</li><li>The exchange does not produce a net movement of negative charge.</li></ul>",
        "model": "A negatively charged hydrogencarbonate ion leaves as a negatively charged chloride ion enters, so the exchange does not produce a net movement of negative charge.",
        "next": "cd-buffer",
        "teaching": "<ul><li>Every ion carries a charge, and movement of ions moves that charge.</li><li>Compare the charge leaving with the charge entering.</li></ul>"
      },
      "cd-buffer": {
        "route": "challenge",
        "title": "Hydrogen ions",
        "intro": "<p>Carbonic acid dissociates inside a red blood cell.</p>",
        "prompt": "Explain what happens to the hydrogen ions and why this is useful.",
        "kind": "written",
        "hints": [
          "Think about haemoglobin and pH."
        ],
        "criteria": "<p>Check your answer includes:</p><ul><li>Hydrogen ions bind to haemoglobin, forming haemoglobinic acid.</li><li>This helps limit changes in blood pH.</li></ul>",
        "model": "Hydrogen ions bind to haemoglobin, forming haemoglobinic acid. This helps limit changes in blood pH.",
        "next": "cd-lungs",
        "teaching": "<ul><li>A build-up of hydrogen ions lowers pH.</li><li>Consider which protein inside a red blood cell can take them up.</li></ul>"
      },
      "cd-lungs": {
        "route": "challenge",
        "title": "At the lungs",
        "intro": "<p>Blood reaches capillaries around the alveoli.</p>",
        "prompt": "Which ion movement occurs as the chloride shift reverses?",
        "kind": "choice",
        "choices": [
          [
            "reverse",
            "Hydrogencarbonate enters red cells and chloride leaves"
          ],
          [
            "tissue",
            "Hydrogencarbonate leaves red cells and chloride enters"
          ],
          [
            "both",
            "Both ions enter red cells"
          ],
          [
            "neither",
            "Neither ion crosses the red-cell membrane"
          ]
        ],
        "answer": "reverse",
        "hints": [
          "Reverse both directions from those in respiring tissues."
        ],
        "correct": "Hydrogencarbonate re-enters red cells while chloride leaves.",
        "retry": "Compare both ion directions with those in tissues.",
        "model": "Hydrogencarbonate enters and chloride leaves.",
        "next": "cd-globin",
        "teaching": "<ul><li>In the lungs, carbon dioxide leaves the blood.</li><li>The movements that happen in respiring tissues run the other way.</li></ul>"
      },
      "cd-globin": {
        "route": "challenge",
        "title": "Binding to haemoglobin",
        "intro": "<p>Some carbon dioxide combines directly with haemoglobin.</p>",
        "prompt": "Which part does it bind to?",
        "kind": "choice",
        "choices": [
          [
            "globin",
            "The globin part"
          ],
          [
            "iron",
            "The iron in a haem group"
          ],
          [
            "chloride",
            "A chloride ion"
          ],
          [
            "membrane",
            "A membrane phospholipid"
          ]
        ],
        "answer": "globin",
        "hints": [
          "Think about the protein part of haemoglobin."
        ],
        "correct": "Carbon dioxide binds to the globin part to form carbaminohaemoglobin.",
        "retry": "Distinguish the protein from its haem groups.",
        "model": "The globin part.",
        "next": "cd-evaluate",
        "teaching": "<ul><li>Haemoglobin has a protein part and haem groups.</li><li>Oxygen and carbon dioxide do not use the same binding sites.</li></ul>"
      },
      "cd-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “All carbon dioxide is carried directly attached to haemoglobin.”</p>",
        "prompt": "Evaluate this statement.",
        "kind": "written",
        "hints": [
          "Name more than one form of transport."
        ],
        "criteria": "<p>Check your answer includes:</p><ul><li>Some carbon dioxide binds directly to haemoglobin.</li><li>Much is carried as hydrogencarbonate ions in plasma.</li><li>Some is dissolved in plasma.</li></ul>",
        "model": "Some carbon dioxide binds directly to haemoglobin, but much is carried as hydrogencarbonate ions in plasma and some is dissolved in plasma. Therefore the claim is incorrect.",
        "next": null,
        "teaching": "<ul><li>A claim using “all” is wrong if there is any other route.</li><li>List the ways a substance can be carried before judging the claim.</li></ul>"
      }
    },
    "ids": [
      "cd-enzyme",
      "cd-ion",
      "cd-balance",
      "cd-buffer",
      "cd-lungs",
      "cd-globin",
      "cd-evaluate"
    ],
    "previousTask": {
      "cd-ion": "cd-enzyme",
      "cd-balance": "cd-ion",
      "cd-buffer": "cd-balance",
      "cd-lungs": "cd-buffer",
      "cd-globin": "cd-lungs",
      "cd-evaluate": "cd-globin"
    }
  }
};
