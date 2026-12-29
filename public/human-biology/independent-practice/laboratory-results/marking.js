/* Reading laboratory results (F173): problem sets and mark scheme for the shared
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
    "spot": "4.2",
    "front": "10.0",
    "rf": "0.42",
    "aa": "Valine",
    "vol": "10",
    "pct": "5",
    "pip": "0.5",
    "inf": "15",
    "tot": "500",
    "par": "3",
    "par2": "0.4"
  },
  "B": {
    "epu": "50",
    "um": "200",
    "one": "4",
    "cell": "15",
    "size": "60",
    "spot": "5.7",
    "front": "9.5",
    "rf": "0.6",
    "aa": "Leucine",
    "vol": "20",
    "pct": "2.5",
    "pip": "0.25",
    "inf": "24",
    "tot": "600",
    "par": "4",
    "par2": "0.5"
  },
  "C": {
    "epu": "60",
    "um": "300",
    "one": "5",
    "cell": "11",
    "size": "55",
    "spot": "2.2",
    "front": "8.8",
    "rf": "0.25",
    "aa": "Glycine",
    "vol": "25",
    "pct": "2",
    "pip": "0.2",
    "inf": "30",
    "tot": "500",
    "par": "6",
    "par2": "0.8"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/laboratory-results',
    title: 'Reading laboratory results',
    course: 'OCR Level 3 Human Biology · F173',
    time: 'about 20 to 30 minutes, in one sitting.',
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
   "**1a:** ⟦{um}|{epu}⟧ = **{one} µm**",
   "**1b:** {cell} × {one} = **{size} µm**",
   "**1c:** The image changes size but the graticule does not, so **each division stands for a different length**."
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
     "So each eyepiece division stands for a different length"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** ⟦{spot}|{front}⟧ = **{rf}**",
   "**2b:** **{aa}**",
   "**2c:** Ink would **dissolve and move** up the paper; pencil does not."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     {
      "short": "{spot} ÷ {front}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{rf}"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     "{aa}"
    ]
   },
   {
    "id": "2c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a4",
     "label": "Learn: instruments and separation"
    },
    "points": [
     "Ink would dissolve in the solvent and move (and mix with the results)"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** ⟦0.5|{vol}⟧ × 100% = **{pct}%**",
   "**3b:** The **graduated pipette**, because its percentage uncertainty is only **{pip}%**."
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
     {
      "short": "0.5 ÷ {vol} × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pct}%"
    ]
   },
   {
    "id": "3b",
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
  "n": 4,
  "model": [
   "**4a:** ⟦{inf}|{tot}⟧ × 100% = **{par}%**",
   "**4b:** **Tell the doctor at once**, so malaria treatment can start.",
   "**4c:** The **treatment is working**.",
   "**4d:** There may be **too few parasites to see** in that sample."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     {
      "short": "{inf} ÷ {tot} × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{par}%"
    ]
   },
   {
    "id": "4b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     "Tell the doctor at once so treatment for malaria can start"
    ]
   },
   {
    "id": "4c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     "The treatment is working"
    ]
   },
   {
    "id": "4d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f173/a2",
     "label": "Learn: cells and microscopy"
    },
    "points": [
     "The number of parasites in the blood can be very low or change over time"
    ]
   }
  ]
 }
]
  };
})();
