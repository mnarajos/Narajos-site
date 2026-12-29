/* Ideas for practical work (F173): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice. scripts/check-human-practice.mjs
   checks every set. Skills only: no assignment wording or coursework writing. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "epu": "100",
    "um": "250",
    "one": "2.5",
    "cell": "24",
    "size": "60",
    "vol": "10",
    "pct": "5",
    "pip": "0.5",
    "r1": "0.62",
    "r2": "0.64",
    "r3": "0.91",
    "r4": "0.63",
    "mean": "0.63",
    "odd": "Reading 3"
  },
  "B": {
    "epu": "50",
    "um": "200",
    "one": "4",
    "cell": "15",
    "size": "60",
    "vol": "20",
    "pct": "2.5",
    "pip": "0.25",
    "r1": "0.48",
    "r2": "0.21",
    "r3": "0.47",
    "r4": "0.49",
    "mean": "0.48",
    "odd": "Reading 2"
  },
  "C": {
    "epu": "60",
    "um": "300",
    "one": "5",
    "cell": "11",
    "size": "55",
    "vol": "25",
    "pct": "2",
    "pip": "0.2",
    "r1": "0.75",
    "r2": "0.73",
    "r3": "0.74",
    "r4": "0.39",
    "mean": "0.74",
    "odd": "Reading 4"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/laboratory-results',
    title: 'Ideas for practical work',
    course: 'OCR Level 3 Human Biology · F173',
    time: 'about 25 to 30 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f173/a2", "label": "Learn: cells and microscopy"},
    back: { href: '/human-biology/#challenge/f173', label: 'Return to Biomedical techniques' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** Eyepiece units : µm = {epu} : {um} = 1 : {one}, so one eyepiece unit = **{one} µm**",
   "**1b:** {cell} × {one} = **{size} µm**",
   "**1c:** The image changes size but the graticule does not, so **each eyepiece unit stands for a different length**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     "{one} (µm)"
    ]
   },
   {
    "id": "1b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     {
      "short": "{size} (µm)",
      "small": "Allow: a correct use of a wrong answer to the first part."
     }
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     "The image of the specimen is a different size",
     "So each eyepiece unit stands for a different length"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** The **volume of food extract** and the **volume of iodine solution**.",
   "**2b:** It shows the result when there is **no starch**, to compare with.",
   "**2c:** **Zero** it with a **blank**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     {
      "short": "One variable, such as the volume of food extract",
      "small": "Accept: time before reading, filter or cuvette size. Ignore: “amount”."
     },
     "A second variable, such as the volume or concentration of iodine solution"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     "To show the result when there is no starch"
    ]
   },
   {
    "id": "2c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     "Set it to zero with a blank"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** Liquid is **carried into the next sample**, so a result could be **wrong**.",
   "**3b:** Use a **clean pipette** for each sample.",
   "**3c:** So samples are **not mixed up**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     "Some of one sample is carried into the next (contamination)",
     "So a test could give a wrong result"
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     "Use a clean pipette for each sample"
    ]
   },
   {
    "id": "3c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     "So the samples and results cannot be mixed up"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** ⟦0.5|{vol}⟧ × 100% = **{pct}%**",
   "**4b:** The **graduated pipette**, because its percentage uncertainty is only **{pip}%**."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     {
      "short": "0.5 ÷ {vol} × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pct}%"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a3",
     "label": "Learn: biomolecule tests"
    },
    "points": [
     {
      "short": "The graduated pipette",
      "small": "Accept: “smaller uncertainty” for the reason."
     },
     "Its percentage uncertainty is smaller ({pip}%)"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** **{odd}**",
   "**5b:** The mean of the other three readings is **{mean}**.",
   "**5c:** For example, a **dirty cuvette**.",
   "**5d:** Repeats let you **spot anomalies** and reduce the effect of **random error**."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     "{odd}"
    ]
   },
   {
    "id": "5b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     "{mean}"
    ]
   },
   {
    "id": "5c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     "A wrong volume, a dirty cuvette, a different waiting time or air bubbles"
    ]
   },
   {
    "id": "5d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     {
      "short": "Anomalous readings can be spotted, and the mean is less affected by random error",
      "small": "Ignore: “more accurate” on its own."
     }
    ]
   }
  ]
 }
]
  };
})();
