/* Organs and systems (F170): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "sec": "5",
    "hr": "72",
    "tv": "0.5",
    "br": "14",
    "tv2": "1.5",
    "br2": "28",
    "pv": "7.0",
    "pv2": "42.0",
    "times": "6"
  },
  "B": {
    "sec": "4.5",
    "hr": "80",
    "tv": "0.4",
    "br": "15",
    "tv2": "1.6",
    "br2": "30",
    "pv": "6.0",
    "pv2": "48.0",
    "times": "8"
  },
  "C": {
    "sec": "4",
    "hr": "90",
    "tv": "0.6",
    "br": "12",
    "tv2": "1.8",
    "br2": "24",
    "pv": "7.2",
    "pv2": "43.2",
    "times": "6"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/organs-systems',
    title: 'Organs and systems',
    course: 'OCR Level 3 Human Biology · F170',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f170/2.1.2", "label": "Learn: the heart"},
    back: { href: '/human-biology/#challenge/f170', label: 'Return to Fundamentals of human biology' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** A is an **artery**. B is a **capillary**. C is a **vein**.",
   "**1b:** Substances only have a **short distance to diffuse**, so exchange is **fast**.",
   "**1c:** Blood in veins is at **low pressure**. The valves **stop it flowing backwards**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.vessels",
     "label": "Learn: blood vessels"
    },
    "points": [
     "A: artery",
     "B: capillary",
     "C: vein"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.vessels",
     "label": "Learn: blood vessels"
    },
    "points": [
     "Short __diffusion__ distance",
     "So oxygen, glucose or carbon dioxide move between the blood and the tissues faster"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.vessels",
     "label": "Learn: blood vessels"
    },
    "points": [
     "Blood in veins is at low pressure",
     "Valves stop blood flowing backwards"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** Heart rate = ⟦number of beats|time in seconds⟧ × 60 = ⟦6|{sec}⟧ × 60 = **{hr} beats per minute**",
   "**2b:** The **sinoatrial (SA) node**",
   "**2c:** The delay lets the **atria contract first**, so the **ventricles fill with blood** before they contract.",
   "**2d:** For example, it does not show **blood flow**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.2.3.heartchecks",
     "label": "Learn: blood pressure and ECG"
    },
    "points": [
     {
      "short": "6 ÷ {sec} × 60",
      "small": "Also tick this for a correct answer with no working."
     },
     "{hr} (beats per minute)"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2",
     "label": "Learn: the heart"
    },
    "points": [
     {
      "short": "Sinoatrial node (or SA node or SAN)",
      "small": "Reject: atrioventricular (AV) node."
     }
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2",
     "label": "Learn: the heart"
    },
    "points": [
     "Atria contract before the ventricles",
     "So the ventricles fill with blood before they contract"
    ]
   },
   {
    "id": "2d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.2.3.heartchecks",
     "label": "Learn: blood pressure and ECG"
    },
    "points": [
     "Blood flow, blood pressure or the structure of the valves"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** {tv} × {br} = **{pv} dm³/min**",
   "**3b:** {tv2} × {br2} = {pv2} dm³/min. ⟦{pv2}|{pv}⟧ = **{times} times** greater.",
   "**3c:** The muscles **respire faster**, so they need **more oxygen** and make **more carbon dioxide**. The brain detects this and sends **more impulses to the diaphragm and intercostal muscles**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.2.3",
     "label": "Learn: measuring ventilation"
    },
    "points": [
     {
      "short": "{tv} × {br}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pv} (dm³/min)"
    ]
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.2.3",
     "label": "Learn: measuring ventilation"
    },
    "points": [
     "{tv2} × {br2} = {pv2}",
     {
      "short": "{times} (times)",
      "small": "Accept: {pv2} divided by your own answer to 3a."
     }
    ]
   },
   {
    "id": "3c",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.airways",
     "label": "Learn: airways and breathing"
    },
    "points": [
     "Muscle cells respire faster",
     {
      "short": "So they need more oxygen or make more carbon dioxide",
      "small": "Reject: “the body needs more air”. Name the gas."
     },
     "More impulses go to the diaphragm (or intercostal muscles), so breathing is faster or deeper"
    ],
    "ask": "Start in the muscles. Say what changes there, then what the body needs, then what makes breathing change."
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** **Protein**. Its molecules are **too large** to pass through.",
   "**4b:** Glucose is **filtered out of the blood**, but then **all of it is reabsorbed** into the blood.",
   "**4c:** **More ADH** is released. The collecting ducts become **more permeable to water**, so **more water is reabsorbed** into the blood."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.kidney",
     "label": "Learn: the kidney"
    },
    "points": [
     "Protein",
     "Molecules are too large to leave the blood"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.kidney",
     "label": "Learn: the kidney"
    },
    "points": [
     "Glucose is filtered out of the blood into the nephron",
     "All of it is __reabsorbed__ into the blood"
    ]
   },
   {
    "id": "4c",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.2.kidney",
     "label": "Learn: the kidney"
    },
    "points": [
     "More ADH is released",
     "Collecting ducts become more permeable to water",
     {
      "short": "So more water is __reabsorbed__ into the blood",
      "small": "Ignore: “less urine” on its own."
     }
    ],
    "ask": "“Explain how” needs steps in order: the hormone, what it changes in the kidney, then what happens to the water."
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** The valve is the patient’s **own tissue**, so it has **no foreign antigens** for the immune system to attack.",
   "**5b:** Benefit: **less chance of rejection**. Risk: a weaker immune system means **more infections**."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.4",
     "label": "Learn: transplants and artificial organs"
    },
    "points": [
     "The valve is the patient’s own tissue (or has no foreign antigens)",
     "So the immune system does not attack it"
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/2.1.4",
     "label": "Learn: transplants and artificial organs"
    },
    "points": [
     {
      "short": "Benefit: rejection is less likely",
      "small": "Reject: “stops rejection”. The risk is lower, not zero."
     },
     "Risk: infections are more likely"
    ]
   }
  ]
 }
]
  };
})();
