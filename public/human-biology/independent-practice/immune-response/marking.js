/* The immune response (F171): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "a0": "2",
    "a1": "40",
    "a2": "18",
    "b1": "480",
    "b2": "310",
    "times": "12",
    "c0": "240",
    "c1": "60",
    "fall": "180",
    "pc": "75",
    "v0": "94",
    "v1": "81"
  },
  "B": {
    "a0": "3",
    "a1": "30",
    "a2": "14",
    "b1": "450",
    "b2": "280",
    "times": "15",
    "c0": "320",
    "c1": "48",
    "fall": "272",
    "pc": "85",
    "v0": "95",
    "v1": "83"
  },
  "C": {
    "a0": "2",
    "a1": "50",
    "a2": "22",
    "b1": "400",
    "b2": "260",
    "times": "8",
    "c0": "250",
    "c1": "45",
    "fall": "205",
    "pc": "82",
    "v0": "93",
    "v1": "80"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/immune-response',
    title: 'The immune response',
    course: 'OCR Level 3 Human Biology · F171',
    time: 'about 45 to 60 minutes. You can do Section 6 on another day.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f171/3.1.antibodies", "label": "Learn: antibodies"},
    back: { href: '/human-biology/#challenge/f171', label: 'Return to Health and disease' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** **Plasma cells**",
   "**1b:** Antibodies **bind to the virus**, so it **cannot bind to a body cell** and cannot enter.",
   "**1c:** Antibodies **coat the bacterium**. The macrophage **holds on to the antibodies**, so it **engulfs** the bacterium more easily."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.1.antibodies",
     "label": "Learn: antibodies"
    },
    "points": [
     {
      "short": "Plasma cells",
      "small": "Accept: B cells that have become plasma cells."
     }
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.1.antibodies",
     "label": "Learn: antibodies"
    },
    "points": [
     "Antibodies bind to the virus",
     "So the virus cannot bind to (or enter) body cells"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.1.antibodies",
     "label": "Learn: antibodies"
    },
    "points": [
     "Antibodies coat the bacterium",
     {
      "short": "So a macrophage can bind to it and __engulf__ it more easily",
      "small": "Reject: “the antibody kills it”."
     }
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** ⟦{b1}|{a1}⟧ = **{times} times** greater",
   "**2b:** The first dose made **memory cells**. At the booster, these cells **recognise the antigen**, so **more antibodies are made, more quickly**.",
   "**2c:** A **toxin that has been made harmless**"
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     {
      "short": "{b1} ÷ {a1}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{times} (times)"
    ]
   },
   {
    "id": "2b",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "The first dose made __memory cells__",
     "Memory cells recognise the antigen (or are activated) at the booster",
     "More antibodies are made, more quickly"
    ],
    "ask": "Start with what the first dose left behind. Then say what happens to those cells when the booster is given."
   },
   {
    "id": "2c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "A toxin that has been made harmless"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** A live vaccine contains a **weakened pathogen that can still multiply**. Sam’s immune system is weak, so the pathogen **could make him ill**.",
   "**3b:** Advantage: it **cannot cause the disease**. Disadvantage: the **response is weaker**, so booster doses are needed.",
   "**3c:** If most people are immune, **the disease spreads less**, so Sam is **less likely to meet someone who has it**. This is herd immunity."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "The vaccine contains a weakened pathogen that can still multiply",
     "Sam’s immune system is less active, so the pathogen could make him ill"
    ]
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "Advantage: cannot cause the disease",
     "Disadvantage: weaker response, or booster doses are needed"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "Fewer people catch the disease and pass it on",
     "So Sam is less likely to come into contact with it"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** {c0} − {c1} = {fall}. ⟦{fall}|{c0}⟧ × 100% = **{pc}%**",
   "**4b:** Fewer people are immune, so **herd immunity is lost**. The disease can **pass from person to person more easily**."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     {
      "short": "{c0} − {c1} = {fall}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pc} (%)"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.2.classes",
     "label": "Learn: vaccine types and boosters"
    },
    "points": [
     "Fewer people are immune (or herd immunity is lost)",
     "So the disease spreads more easily from person to person"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** Patient 1 has an **allergy**. Patient 2 has an **immunodeficiency**. Patient 3 has an **autoimmune disease**.",
   "**5b:** The antigens on the donor kidney are **recognised as foreign**, so the immune system **attacks the kidney**.",
   "**5c:** The immune system normally **destroys some abnormal cells**. In patient 2 more of these cells **survive and keep dividing**."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.1",
     "label": "Learn: immune system problems"
    },
    "points": [
     "Patient 1: allergy",
     "Patient 2: immunodeficiency",
     "Patient 3: autoimmune disease"
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.1",
     "label": "Learn: immune system problems"
    },
    "points": [
     "Antigens on the donor kidney are recognised as foreign",
     "So the immune system attacks the kidney"
    ]
   },
   {
    "id": "5c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/3.2.1.cancer",
     "label": "Learn: cancer and the immune system"
    },
    "points": [
     "A healthy immune system destroys some abnormal cells",
     "In patient 2, more abnormal cells survive and keep dividing"
    ]
   }
  ]
 },
{
 "n": 6,
 "model": [
  "Jo has **fewer white blood cells** than Max. Her result, 2.5, is **below the normal range** of 4 to 11.",
  "This is because the immunosuppressant **reduces the activity of her immune system**. She has fewer B cells, so **fewer plasma cells** are made and **fewer antibodies** are released. After the booster she has 60 units, but Max has 480.",
  "Her antibodies did rise from 10 to 60 after the booster. This suggests that she made **some memory cells**.",
  "This means that Jo has **some protection, but less than Max**. She could still become ill, so it would help if **the people around her were vaccinated** too."
 ],
 "parts": [
  {
   "id": "6",
   "marks": 6,
   "levels": true,
   "ask": "“Analyse” means use the results and your biology together. Compare the two people, then explain why.",
   "learn": {
    "href": "/human-biology/#catchup/f171/3.2.2.classes",
    "label": "Learn: vaccine types and boosters"
   },
   "points": [
    "Jo’s white blood cells (2.5) are below the normal range, and Max’s (7.0) are within it",
    "Immunosuppressants reduce the activity of the immune system",
    "She has fewer B cells, so fewer plasma cells are made",
    "Plasma cells make antibodies, so she makes fewer antibodies: 60 compared with 480 after the booster",
    "Her antibodies still rise after the booster, from 10 to 60, so she has made some memory cells",
    "She has some protection, but probably less than Max",
    "So she may become ill if she meets the pathogen, and she still needs other protection",
    "Vaccinating the people around her would lower her risk (herd immunity)"
   ]
  }
 ]
}
]
  };
})();
