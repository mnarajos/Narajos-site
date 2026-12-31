/* Microbes (F170): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "n0": "50",
    "g": "20",
    "h": "2",
    "min": "120",
    "div": "6",
    "n": "3200",
    "path": "50 \u2192 100 \u2192 200 \u2192 400 \u2192 800 \u2192 1600 \u2192 3200",
    "wrong": "600",
    "b0": "150",
    "b1": "168",
    "c0": "152",
    "c1": "155",
    "rise": "18",
    "pc": "12"
  },
  "B": {
    "n0": "40",
    "g": "30",
    "h": "2",
    "min": "120",
    "div": "4",
    "n": "640",
    "path": "40 \u2192 80 \u2192 160 \u2192 320 \u2192 640",
    "wrong": "320",
    "b0": "160",
    "b1": "184",
    "c0": "158",
    "c1": "161",
    "rise": "24",
    "pc": "15"
  },
  "C": {
    "n0": "30",
    "g": "30",
    "h": "3",
    "min": "180",
    "div": "6",
    "n": "1920",
    "path": "30 \u2192 60 \u2192 120 \u2192 240 \u2192 480 \u2192 960 \u2192 1920",
    "wrong": "360",
    "b0": "200",
    "b1": "218",
    "c0": "196",
    "c1": "199",
    "rise": "18",
    "pc": "9"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/microbes',
    title: 'Microbes',
    course: 'OCR Level 3 Human Biology · F170',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f170/4.1.1", "label": "Learn: bacteria and Gram staining"},
    back: { href: '/human-biology/#challenge/f170', label: 'Return to Fundamentals of human biology' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** X is a **virus**. Y is a **bacterium**. Z is a **fungus**.",
   "**1b:** Viruses have **no ribosomes**. They use the **host cell’s ribosomes to make viral proteins**.",
   "**1c:** The hyphae **release enzymes** onto the skin, which **digest it outside the fungus**. The fungus then **absorbs the products**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.5",
     "label": "Learn: viruses"
    },
    "points": [
     "X: virus",
     {
      "short": "Y: bacterium",
      "small": "Accept: bacteria."
     },
     {
      "short": "Z: fungus",
      "small": "Accept: fungi."
     }
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.5",
     "label": "Learn: viruses"
    },
    "points": [
     "Viruses have no ribosomes",
     "So they use the host cell’s ribosomes to make viral proteins"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.2",
     "label": "Learn: fungi"
    },
    "points": [
     "Releases enzymes that digest food outside the fungus",
     "Then __absorbs__ the products"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** Sample 1 is **Gram-positive** and sample 2 is **Gram-negative**.",
   "**2b:** The bacteria in sample 1 have a **thick layer of peptidoglycan**. Those in sample 2 have a **thin layer, between two membranes**.",
   "**2c:** The stain does **not show which species** it is, or **which antibiotic will work** against it."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.1",
     "label": "Learn: bacteria and Gram staining"
    },
    "points": [
     "Sample 1: Gram-positive **AND** sample 2: Gram-negative"
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.1",
     "label": "Learn: bacteria and Gram staining"
    },
    "points": [
     "Sample 1: thick (layer of) peptidoglycan",
     "Sample 2: thin (layer of) peptidoglycan, or has an outer membrane"
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.1",
     "label": "Learn: bacteria and Gram staining"
    },
    "points": [
     "Does not show which species it is",
     "Does not show which antibiotic will work"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** The liquid is **cloudy**.",
   "**3b:** For example, it does not show **how many kinds** of bacteria are there.",
   "**3c:** 37 °C is **human body temperature**. At 25 °C, bacteria that **cause disease in humans are less likely to grow**.",
   "**3d:** A hot loop would **kill the bacteria**, so **nothing would grow**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4.cultures",
     "label": "Learn: cultures and aseptic technique"
    },
    "points": [
     {
      "short": "Liquid is cloudy",
      "small": "Accept: not clear."
     }
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4.cultures",
     "label": "Learn: cultures and aseptic technique"
    },
    "points": [
     "How many kinds of bacteria there are, or how many are alive"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4.cultures",
     "label": "Learn: cultures and aseptic technique"
    },
    "points": [
     "37 °C is human body temperature",
     {
      "short": "Bacteria that cause disease in humans are less likely to grow at 25 °C",
      "small": "Reject: “kills the bacteria”."
     }
    ]
   },
   {
    "id": "3d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4.cultures",
     "label": "Learn: cultures and aseptic technique"
    },
    "points": [
     "Heat kills the bacteria",
     "So they do not grow on the plate"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** {h} hours = {min} minutes. ⟦{min}|{g}⟧ = **{div} divisions**",
   "**4b:** The number doubles {div} times: {path}. That is **{n} bacteria**",
   "**4c:** Some bacteria may **still be dividing** while the **same number die**, so the total does not change."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4",
     "label": "Learn: how bacteria grow"
    },
    "points": [
     "{div}"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4",
     "label": "Learn: how bacteria grow"
    },
    "points": [
     {
      "short": "{n0} doubled {div} times",
      "small": "Accept: your own answer to 4a. Also tick this for a correct answer with no working."
     },
     {
      "short": "{n} (bacteria)",
      "small": "Reject: {wrong}. The number doubles each time."
     }
    ]
   },
   {
    "id": "4c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.1.4",
     "label": "Learn: how bacteria grow"
    },
    "points": [
     "Some bacteria may still be dividing",
     "Bacteria are dying at the same rate"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** They **make vitamins**, such as vitamin K, and **compete with pathogens** for space and nutrients.",
   "**5b:** {b1} − {b0} = {rise}. ⟦{rise}|{b0}⟧ × 100% = **{pc}%**",
   "**5c:** The study counted **kinds of bacteria**. It **did not measure health**, so it cannot show that people are healthier."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.2",
     "label": "Learn: beneficial microbes"
    },
    "points": [
     "Make vitamins (such as vitamin K)",
     "Compete with pathogens for space or nutrients",
     "Help the immune system to develop",
     "Ferment fibre, which gives colon cells a source of energy"
    ],
    "any": "any two"
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.2",
     "label": "Learn: beneficial microbes"
    },
    "points": [
     {
      "short": "{b1} − {b0} = {rise}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pc} (%)"
    ]
   },
   {
    "id": "5c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/4.2",
     "label": "Learn: beneficial microbes"
    },
    "points": [
     "The study measured kinds of bacteria",
     "It did not measure anyone’s health"
    ]
   }
  ]
 }
]
  };
})();
