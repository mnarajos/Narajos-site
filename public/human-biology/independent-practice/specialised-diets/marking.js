/* Diets for particular needs (F174): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice. scripts/check-human-practice.mjs
   checks every set. Skills only: no assignment wording or coursework writing. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "mass": "70",
    "need": "98",
    "eat": "70",
    "pc": "71.4",
    "vc": "8",
    "vpc": "20"
  },
  "B": {
    "mass": "65",
    "need": "91",
    "eat": "63",
    "pc": "69.2",
    "vc": "10",
    "vpc": "25"
  },
  "C": {
    "mass": "75",
    "need": "105",
    "eat": "80",
    "pc": "76.2",
    "vc": "6",
    "vpc": "15"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/specialised-diets',
    title: 'Diets for particular needs',
    course: 'OCR Level 3 Human Biology · F174',
    time: 'about 25 to 30 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f174/a1", "label": "Learn: nutrients and health"},
    back: { href: '/human-biology/#challenge/f174', label: 'Return to Nutrition and metabolism' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** {mass} × 1.4 = **{need} g**",
   "**1b:** ⟦{eat}|{need}⟧ × 100% = **{pc}%**",
   "**1c:** Protein is needed to **repair and build muscle**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     "{need} (g)"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     {
      "short": "{eat} ÷ {need} × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pc}%"
    ]
   },
   {
    "id": "1c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     "To repair and build muscle"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** Damaged **villi** give **less surface area**, so she **absorbs less iron** and becomes tired.",
   "**2b:** A **gluten-free** diet.",
   "**2c:** **Rice** or **potatoes**.",
   "**2d:** Her **symptoms improve** and the **antibody level falls**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "Her villi are damaged, so there is less surface area for absorption",
     "So she absorbs less iron (or glucose, or other named nutrient)"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     {
      "short": "Stop eating gluten",
      "small": "Accept: no wheat, barley or rye."
     }
    ]
   },
   {
    "id": "2c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "Rice, potatoes, maize or gluten-free bread or pasta"
    ]
   },
   {
    "id": "2d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "Her symptoms improve or her coeliac antibody level falls"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** Phenylalanine would **build up** and could **damage his brain**.",
   "**3b:** He still needs **amino acids to make proteins** for **growth**.",
   "**3c:** His **blood phenylalanine level**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "Phenylalanine would build up in his blood",
     "This can damage his developing brain"
    ]
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "Amino acids are needed to make new proteins",
     "For his growth"
    ]
   },
   {
    "id": "3c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a2",
     "label": "Learn: diets and disorders"
    },
    "points": [
     "The phenylalanine level in his blood"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** ⟦{vc}|40⟧ × 100% = **{vpc}%**",
   "**4b:** Vitamin C is needed to make **collagen**, which strengthens gums and healing tissue.",
   "**4c:** Eat **fruit and vegetables** high in vitamin C, or take a supplement."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     {
      "short": "{vc} ÷ 40 × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{vpc}%"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     "Vitamin C is needed to make collagen",
     "Without enough collagen, gums and new tissue are weak"
    ]
   },
   {
    "id": "4c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f174/a1",
     "label": "Learn: nutrients and health"
    },
    "points": [
     "Get more vitamin C, from fruit, vegetables or a supplement"
    ]
   }
  ]
 }
]
  };
})();
