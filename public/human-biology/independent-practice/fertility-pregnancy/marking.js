/* Fertility and pregnancy (F175): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice; scripts/check-human-practice.mjs
   recalculates every set. Skills only: no assignment wording or plan writing. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "cyc": "35",
    "day": "28",
    "prog": "8",
    "hb0": "125",
    "hb1": "100",
    "fall": "25",
    "dec": "20"
  },
  "B": {
    "cyc": "33",
    "day": "26",
    "prog": "12",
    "hb0": "128",
    "hb1": "96",
    "fall": "32",
    "dec": "25"
  },
  "C": {
    "cyc": "37",
    "day": "30",
    "prog": "6",
    "hb0": "130",
    "hb1": "91",
    "fall": "39",
    "dec": "30"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/fertility-pregnancy',
    title: 'Fertility and pregnancy',
    course: 'OCR Level 3 Human Biology · F175',
    time: 'about 25 to 35 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f175/a1", "label": "Learn: conception and pregnancy"},
    back: { href: '/human-biology/#challenge/f175', label: 'Return to Human reproduction' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** {cyc} − 7 = **day {day}**",
   "**1b:** After ovulation the follicle becomes the **corpus luteum**, which **releases progesterone**.",
   "**1c:** {prog} nmol/L is **below 30**, so she has **probably not ovulated** in this cycle.",
   "**1d:** PCOS can stop **ovulation**, so there is **no oocyte to fertilise**.",
   "**1e:** A drug that **stimulates ovulation**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "Day {day}"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "After ovulation the follicle becomes the corpus luteum",
     "The corpus luteum releases progesterone"
    ]
   },
   {
    "id": "1c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "She has probably not ovulated (in this cycle)",
     "{prog} is below 30 (nmol/L)"
    ]
   },
   {
    "id": "1d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "Ovulation often does not happen (or is irregular)",
     "So there is no oocyte (egg cell) for a sperm to fertilise"
    ]
   },
   {
    "id": "1e",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "A drug that makes ovulation happen (stimulates ovulation)"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** Her past **pelvic infection**.",
   "**2b:** **Hysterosalpingography**: an X-ray with dye to check the oviducts.",
   "**2c:** The infection may have **blocked the oviducts**, so **sperm and oocyte cannot meet**.",
   "**2d:** **IVF**. The oocyte is **fertilised outside the body** and the embryo is put in the uterus, **bypassing the oviducts**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "The (past) pelvic or chlamydia infection"
    ]
   },
   {
    "id": "2b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     {
      "short": "An X-ray with dye to check the oviducts (hysterosalpingography, HSG)",
      "small": "Accept: laparoscopy with dye."
     }
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "The infection can damage or block the oviducts",
     "So the sperm and oocyte cannot meet"
    ]
   },
   {
    "id": "2d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a3",
     "label": "Learn: infertility"
    },
    "points": [
     "IVF (in vitro fertilisation)",
     "Fertilisation happens outside the body and the embryo is put into the uterus, so the oviducts are not needed"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** ⟦{hb0} − {hb1}|{hb0}⟧ × 100% = **{dec}%**",
   "**3b:** **Anaemia**.",
   "**3c:** Her blood **carries less oxygen**, so her cells **release less energy** by aerobic respiration.",
   "**3d:** **Iron tablets**.",
   "**3e:** **Check she is taking them** and do **more tests** for another cause."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     {
      "short": "{hb0} − {hb1} = {fall}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{dec} (%)"
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "Anaemia"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "Less haemoglobin means her blood carries less oxygen",
     "So her cells release less energy by aerobic respiration"
    ]
   },
   {
    "id": "3d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     {
      "short": "Give her iron tablets (or iron treatment)",
      "small": "Ignore: “eat more” with no mention of iron."
     }
    ]
   },
   {
    "id": "3e",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "More tests to look for another cause (or check she is taking the tablets)"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** **Rhesus positive**.",
   "**4b:** Nina could make **antibodies** that **harm a later rhesus positive baby**.",
   "**4c:** An **anti-D injection**, which stops her making these antibodies."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "Rhesus positive"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "Nina could make antibodies against rhesus positive blood",
     "These could harm the red blood cells of a later rhesus positive baby"
    ]
   },
   {
    "id": "4c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f175/a2",
     "label": "Learn: antenatal care"
    },
    "points": [
     "Treatment that stops her making these antibodies (an anti-D injection)"
    ]
   }
  ]
 }
]
  };
})();
