/* Inheritance and genetic testing (F172): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice. scripts/check-human-practice.mjs
   checks every set. Skills only: no assignment wording or coursework writing. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "cond": "cystic fibrosis",
    "girl": "Ruby",
    "sana": "Sana",
    "leo": "Leo"
  },
  "B": {
    "cond": "sickle cell anaemia",
    "girl": "Amara",
    "sana": "Jade",
    "leo": "Sam"
  },
  "C": {
    "cond": "albinism",
    "girl": "Freya",
    "sana": "Hana",
    "leo": "Ravi"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/genetic-testing',
    title: 'Inheritance and genetic testing',
    course: 'OCR Level 3 Human Biology · F172',
    time: 'about 25 to 30 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f172/a2", "label": "Learn: inheritance"},
    back: { href: '/human-biology/#challenge/f172', label: 'Return to Genetics' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** **Recessive**: neither parent has the condition, but their child does, so each parent carries a hidden allele.",
   "**1b:** Both parents are **Aa**.",
   "**1c:** Aa × Aa gives **AA, Aa, Aa, aa**, so the probability is **1 in 4**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     "Recessive",
     "The parents do not have the condition but their child does"
    ]
   },
   {
    "id": "1b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     "Both are Aa"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     "Offspring genotypes AA, Aa, Aa and aa",
     "1 in 4 (or 0.25 or 25%)"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** A **carrier test**.",
   "**2b:** Her brother has the condition, so **both parents carry the allele**. She could be a **carrier** without having the condition.",
   "**2c:** **Test her partner**.",
   "**2d:** The child gets a **usual allele from him**, so cannot have two copies of the recessive allele."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a3",
     "label": "Learn: genetic testing"
    },
    "points": [
     "A genetic test to see if she is a carrier"
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a3",
     "label": "Learn: genetic testing"
    },
    "points": [
     "Her parents must both carry the allele (because her brother has the condition)",
     "So she may have inherited the allele even though she does not have the condition"
    ]
   },
   {
    "id": "2c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a3",
     "label": "Learn: genetic testing"
    },
    "points": [
     "Test her partner to see if he is a carrier"
    ]
   },
   {
    "id": "2d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a3",
     "label": "Learn: genetic testing"
    },
    "points": [
     "The child cannot inherit two copies of the allele (the child gets a usual allele from him)"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** Mm × mm gives **Mm and mm**, so the probability is **1 in 2**.",
   "**3b:** A **heart and aorta scan**, because the aorta wall can be weak.",
   "**3c:** She has **no M allele** to pass on, so her children **will not inherit** it from her."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     "Mm × mm gives Mm and mm",
     "1 in 2 (or 0.5 or 50%)"
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     "A scan of his heart and aorta"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a2",
     "label": "Learn: inheritance"
    },
    "points": [
     {
      "short": "She has no M allele to pass on",
      "small": "Ignore: a new mutation."
     },
     "So her children will not inherit Marfan syndrome from her"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** Airway cells make **working CFTR**, so **chloride ions and water** move properly and **mucus is thinner**.",
   "**4b:** Airway lining cells are **replaced**, and new cells do not have the added gene.",
   "**4c:** Only body cells are changed. The **gametes** still carry the allele."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f172/a4",
     "label": "Learn: gene therapy"
    },
    "points": [
     "The cells use the working gene to make working CFTR protein",
     "So chloride ions and water move properly and the mucus is less thick"
    ]
   },
   {
    "id": "4b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a4",
     "label": "Learn: gene therapy"
    },
    "points": [
     "The lining cells die and are replaced by cells without the added gene"
    ]
   },
   {
    "id": "4c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f172/a4",
     "label": "Learn: gene therapy"
    },
    "points": [
     "The genes in their gametes (sex cells) are not changed"
    ]
   }
  ]
 }
]
  };
})();
