/* Hormones, nerves and reproduction (F170): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "p0": "5.0",
    "q0": "7.5",
    "p1": "8.4",
    "q1": "11.2",
    "p2": "6.1",
    "q2": "13.5",
    "p3": "5.1",
    "q3": "11.9",
    "rise": "6.0",
    "pc": "80",
    "m0": "\u221270",
    "m1": "\u221252",
    "m2": "+30",
    "m3": "\u221241",
    "m4": "\u221280",
    "m5": "\u221271",
    "change": "100",
    "day": "14",
    "l0": "6",
    "l1": "9",
    "l2": "47",
    "l3": "8",
    "l4": "5",
    "d0": "5",
    "d1": "10",
    "d2": "14",
    "d3": "18",
    "d4": "24"
  },
  "B": {
    "p0": "4.8",
    "q0": "7.2",
    "p1": "8.1",
    "q1": "11.0",
    "p2": "6.3",
    "q2": "12.6",
    "p3": "4.9",
    "q3": "11.3",
    "rise": "5.4",
    "pc": "75",
    "m0": "\u221270",
    "m1": "\u221254",
    "m2": "+35",
    "m3": "\u221238",
    "m4": "\u221278",
    "m5": "\u221270",
    "change": "105",
    "day": "13",
    "l0": "7",
    "l1": "8",
    "l2": "52",
    "l3": "9",
    "l4": "6",
    "d0": "4",
    "d1": "9",
    "d2": "13",
    "d3": "17",
    "d4": "23"
  },
  "C": {
    "p0": "5.2",
    "q0": "8.0",
    "p1": "8.7",
    "q1": "11.9",
    "p2": "6.5",
    "q2": "13.2",
    "p3": "5.3",
    "q3": "12.1",
    "rise": "5.2",
    "pc": "65",
    "m0": "\u221265",
    "m1": "\u221249",
    "m2": "+40",
    "m3": "\u221236",
    "m4": "\u221276",
    "m5": "\u221266",
    "change": "105",
    "day": "15",
    "l0": "5",
    "l1": "10",
    "l2": "44",
    "l3": "7",
    "l4": "6",
    "d0": "6",
    "d1": "11",
    "d2": "15",
    "d3": "19",
    "d4": "25"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/hormones-nerves-reproduction',
    title: 'Hormones, nerves and reproduction',
    course: 'OCR Level 3 Human Biology · F170',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f170/3.1.1", "label": "Learn: the endocrine system and homeostasis"},
    back: { href: '/human-biology/#challenge/f170', label: 'Return to Fundamentals of human biology' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** **30 minutes**",
   "**1b:** {q2} − {q0} = {rise}. ⟦{rise}|{q0}⟧ × 100% = **{pc}%**",
   "**1c:** The **pancreas releases more insulin**. Muscle and fat **cells take up more glucose**, and the liver and muscles **store it as glycogen**.",
   "**1d:** The results show that glucose stays high, but **not why**. She may **not release enough insulin**, or her cells may **not respond to it**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.1.2",
     "label": "Learn: monitoring homeostasis"
    },
    "points": [
     "30 (minutes)"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.1.2",
     "label": "Learn: monitoring homeostasis"
    },
    "points": [
     {
      "short": "{q2} − {q0} = {rise}",
      "small": "Also tick this for a correct answer with no working."
     },
     {
      "short": "{pc} (%)",
      "small": "Reject: dividing by {q2}. Divide by the starting value."
     }
    ]
   },
   {
    "id": "1c",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.1.1",
     "label": "Learn: the endocrine system and homeostasis"
    },
    "points": [
     "Pancreas releases (more) insulin",
     "Cells take up more glucose from the blood",
     {
      "short": "Glucose is stored as __glycogen__ in the liver or muscles",
      "small": "Reject: “glucagon” or “glycerol”."
     }
    ],
    "ask": "Name the organ and its hormone first. Then say what the hormone makes cells do, and where the glucose goes."
   },
   {
    "id": "1d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.1.2",
     "label": "Learn: monitoring homeostasis"
    },
    "points": [
     "Results show glucose stays high, but not the cause",
     "She may release too little insulin (type 1), or her cells may not respond to it (type 2)"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** **Sensory** neurone, then **relay** neurone, then **motor** neurone.",
   "**2b:** A **neurotransmitter is released**. It **crosses the gap** to the next neurone.",
   "**2c:** The sensory neurone still works, so **impulses still reach the central nervous system** and she feels pain. But **impulses cannot reach the muscle**, so it does not contract."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1",
     "label": "Learn: the nervous system"
    },
    "points": [
     "First: sensory (neurone)",
     "Second: relay (neurone)",
     "Third: motor (neurone)"
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1",
     "label": "Learn: the nervous system"
    },
    "points": [
     {
      "short": "__Neurotransmitter__ is released",
      "small": "Reject: “the impulse jumps across”."
     },
     "It crosses (or diffuses across) the gap to the next neurone"
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1",
     "label": "Learn: the nervous system"
    },
    "points": [
     "Impulses still reach the central nervous system (or brain) along the sensory neurone",
     "Impulses cannot reach the muscle, so it does not contract"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** **{m0} mV**",
   "**3b:** From {m0} to {m2} is a change of **{change} mV**.",
   "**3c:** **Repolarisation**",
   "**3d:** At 4 ms the reading is **{m4} mV**. This is **more negative than the resting value** of {m0} mV."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1.trace",
     "label": "Learn: reading a nerve impulse trace"
    },
    "points": [
     "{m0} (mV)"
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1.trace",
     "label": "Learn: reading a nerve impulse trace"
    },
    "points": [
     {
      "short": "{change} (mV)",
      "small": "Ignore a plus sign. Count from {m0} up to 0, then on to {m2}."
     }
    ]
   },
   {
    "id": "3c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1.trace",
     "label": "Learn: reading a nerve impulse trace"
    },
    "points": [
     {
      "short": "Repolarisation",
      "small": "Reject: depolarisation. That is the rise."
     }
    ]
   },
   {
    "id": "3d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.2.1.trace",
     "label": "Learn: reading a nerve impulse trace"
    },
    "points": [
     "{m4} (mV) at 4 ms",
     "More negative than the resting value ({m0} mV)"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** **Day {day}**, because **LH is highest** then and a surge of LH causes ovulation.",
   "**4b:** It **keeps the lining of the uterus in place**, ready for pregnancy.",
   "**4c:** In females, LH **surges about once in each cycle**, so ovulation happens about once a cycle. In males, hormone levels **stay fairly steady**, so sperm are made all the time."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.3.2",
     "label": "Learn: hormones and gametes"
    },
    "points": [
     {
      "short": "Day {day}",
      "small": "Accept: one or two days after day {day}."
     },
     "LH is highest (or there is a surge of LH), and this causes ovulation"
    ]
   },
   {
    "id": "4b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.3.2",
     "label": "Learn: hormones and gametes"
    },
    "points": [
     {
      "short": "Maintains the lining of the uterus",
      "small": "Accept: endometrium."
     }
    ]
   },
   {
    "id": "4c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.3.2.timing",
     "label": "Learn: why ovulation is periodic"
    },
    "points": [
     "Females: LH surges about once in each cycle",
     "Males: FSH, LH or testosterone levels stay fairly steady"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** The **ovaries** make **less oestrogen** and fewer follicles develop, so the lining of the uterus is no longer **built up and shed** each month.",
   "**5b:** The patch gives her **oestrogen**, which can **relieve symptoms** such as hot flushes."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.3.3",
     "label": "Learn: reproductive changes during ageing"
    },
    "points": [
     "Ovaries make less oestrogen (or fewer follicles develop)",
     "So the lining of the uterus is not built up and shed each month"
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f170/3.3.3",
     "label": "Learn: reproductive changes during ageing"
    },
    "points": [
     "Hormone goes from the patch into her blood",
     {
      "short": "So symptoms such as hot flushes are relieved",
      "small": "Reject: “it stops the menopause”."
     }
    ]
   }
  ]
 }
]
  };
})();
