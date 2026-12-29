/* Cells and microscopy (F170): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All measurements and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "ob": "40",
    "tot": "400",
    "img": "18",
    "um": "18 000",
    "mag": "1500",
    "act": "12",
    "r11": "81",
    "r12": "14",
    "r13": "5",
    "r21": "24",
    "r22": "59",
    "r23": "17",
    "r31": "7",
    "r32": "20",
    "r33": "73"
  },
  "B": {
    "ob": "20",
    "tot": "200",
    "img": "22",
    "um": "22 000",
    "mag": "2000",
    "act": "11",
    "r11": "78",
    "r12": "17",
    "r13": "5",
    "r21": "21",
    "r22": "63",
    "r23": "16",
    "r31": "9",
    "r32": "16",
    "r33": "75"
  },
  "C": {
    "ob": "60",
    "tot": "600",
    "img": "26",
    "um": "26 000",
    "mag": "2000",
    "act": "13",
    "r11": "84",
    "r12": "12",
    "r13": "4",
    "r21": "27",
    "r22": "56",
    "r23": "17",
    "r31": "6",
    "r32": "23",
    "r33": "71"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/cells-microscopy',
    title: 'Cells and microscopy',
    course: 'OCR Level 3 Human Biology · F170',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f170/1.1.1", "label": "Learn: human cells and specialisation"},
    back: { href: '/human-biology/#challenge/f170', label: 'Return to Fundamentals of human biology' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** With no nucleus there is **more room for haemoglobin**, so the cell can **carry more oxygen**.",
   "**1b:** The thin centre gives a **short diffusion distance**, so oxygen moves in and out **quickly**.",
   "**1c:** Red blood cells have **no nucleus, so they cannot divide**. Stem cells **divide**, and some of the new cells **become red blood cells**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.1",
     "label": "Learn: human cells and specialisation"
    },
    "points": [
     "More room for haemoglobin",
     "So the cell can carry (or bind) more oxygen"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.1",
     "label": "Learn: human cells and specialisation"
    },
    "points": [
     {
      "short": "Short(er) __diffusion__ distance",
      "small": "Ignore: “large surface area”. The question is about the thin centre."
     },
     "So oxygen moves in or out faster"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.1",
     "label": "Learn: human cells and specialisation"
    },
    "points": [
     "Red blood cells cannot divide (or have no nucleus), so they cannot replace themselves",
     "Stem cells divide and some become (or differentiate into) new red blood cells"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** {ob} × 10 = **×{tot}**",
   "**2b:** {img} × 1000 = **{um} µm**",
   "**2c:** Actual size = ⟦image size|magnification⟧ = ⟦{um}|{mag}⟧ = **{act} µm**",
   "**2d:** The **magnification** is greater, but the **resolution** has not changed. So **no more detail** can be seen."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     "(×){tot}"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     {
      "short": "{um} (µm)",
      "small": "Reject: multiplying by 100. There are 1000 µm in 1 mm."
     }
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     {
      "short": "{um} ÷ {mag}",
      "small": "Accept: your own answer to 2b divided by {mag}. Also tick this for a correct answer with no working."
     },
     "{act} (µm)"
    ]
   },
   {
    "id": "2d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     "Magnification is greater but __resolution__ is the same",
     "So no more detail can be seen (or two close points still look like one)"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** Task 1: **light microscope**. Task 2: **transmission electron microscope (TEM)**. Task 3: **scanning electron microscope (SEM)**.",
   "**3b:** The cells must be **prepared, so they are dead**. Dead cells **cannot move**.",
   "**3c:** The slice is thin so that **light can pass through**. The stain makes the structures **easier to see**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     "Task 1: light microscope",
     {
      "short": "Task 2: transmission electron microscope",
      "small": "Accept: TEM."
     },
     {
      "short": "Task 3: scanning electron microscope",
      "small": "Accept: SEM."
     }
    ],
    "ask": "Look at what each task needs: a living cell, detail inside a cell, or the shape of a surface."
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     {
      "short": "Cells are dead (or have been specially prepared)",
      "small": "Accept: the cells are in a vacuum."
     },
     "So they cannot move"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.2",
     "label": "Learn: microscopy and cell measurements"
    },
    "points": [
     "Thin: so light can pass through",
     "Stain: so structures are easier to see (or for more contrast)"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** **Mitochondrion**",
   "**4b:** It has an **inner membrane with many folds** (cristae).",
   "**4c:** The folds give a **large surface area** for **aerobic respiration**, so **more ATP** is made.",
   "**4d:** Muscle cells need **a lot of ATP** (energy) to **contract**."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     {
      "short": "Mitochondrion",
      "small": "Accept: mitochondria."
     }
    ]
   },
   {
    "id": "4b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     {
      "short": "Folded inner membrane",
      "small": "Accept: cristae."
     }
    ]
   },
   {
    "id": "4c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     "Large(r) __surface area__",
     {
      "short": "For aerobic respiration or making more ATP",
      "small": "Reject: “makes energy”. Energy is released or transferred, not made."
     }
    ]
   },
   {
    "id": "4d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     "Need a lot of ATP (or energy from respiration)",
     "For contraction"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** **Golgi apparatus**",
   "**5b:** At 5 minutes most of the enzyme is in the **rough ER** ({r11}%). By 20 minutes most is in the **Golgi apparatus** ({r22}%). By 60 minutes most is in the **vesicles** ({r33}%).",
   "**5c:** It **modifies** proteins and **sorts** them.",
   "**5d:** The vesicle moves to the **cell surface membrane** and **fuses** with it. The enzyme is then **outside the cell**. This is exocytosis."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     {
      "short": "Golgi (apparatus)",
      "small": "Accept: Golgi body."
     }
    ]
   },
   {
    "id": "5b",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     "First in the rough ER",
     "Then in the Golgi (apparatus)",
     "Then in vesicles, with at least one correct time or percentage from Table 2"
    ],
    "ask": "“Describe” means say what the table shows. Find the biggest number in each row, then put the places in order."
   },
   {
    "id": "5c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     {
      "short": "Modifies, sorts or packages proteins",
      "small": "Reject: “makes proteins”. Ribosomes do that."
     }
    ]
   },
   {
    "id": "5d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/1.1.3",
     "label": "Learn: organelles working together"
    },
    "points": [
     {
      "short": "Vesicle __fuses__ with the cell surface membrane",
      "small": "Accept: cell membrane."
     },
     "Enzyme is released outside the cell (or by exocytosis)"
    ]
   }
  ]
 }
]
  };
})();
