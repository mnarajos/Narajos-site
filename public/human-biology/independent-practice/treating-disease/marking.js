/* Treating disease (F171): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "d": "20",
    "dp": "14",
    "rad": "10",
    "area": "314",
    "wrong": "1256",
    "m": "4",
    "c": "9",
    "add": "12",
    "y": "21"
  },
  "B": {
    "d": "18",
    "dp": "13",
    "rad": "9",
    "area": "254",
    "wrong": "1017",
    "m": "6",
    "c": "7",
    "add": "18",
    "y": "25"
  },
  "C": {
    "d": "24",
    "dp": "16",
    "rad": "12",
    "area": "452",
    "wrong": "1809",
    "m": "3",
    "c": "11",
    "add": "9",
    "y": "20"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/treating-disease',
    title: 'Treating disease',
    course: 'OCR Level 3 Human Biology · F171',
    time: 'about 45 to 60 minutes. You can do Section 6 on another day.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f171/2.1", "label": "Learn: curative therapies"},
    back: { href: '/human-biology/#challenge/f171', label: 'Return to Health and disease' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** Half of {d} mm is {rad} mm, so r = {rad} mm. Area = 3.14 × {rad} × {rad} = **{area} mm²**",
   "**1b:** The bacteria **grew right up to the disc**, so they are **resistant** to antibiotic R.",
   "**1c:** A few bacteria **carry a gene that makes them resistant**. The antibiotic **kills the others**. The resistant bacteria **survive and reproduce**, so they become more common."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.1.plates",
     "label": "Learn: testing antibiotics"
    },
    "points": [
     {
      "short": "3.14 × {rad} × {rad}",
      "small": "Also tick this for a correct answer with no working."
     },
     {
      "short": "{area} (mm²)",
      "small": "Reject: {wrong}. That uses the diameter. Halve it first to find the radius."
     }
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.1.plates",
     "label": "Learn: testing antibiotics"
    },
    "points": [
     "Bacteria grew right up to the disc",
     {
      "short": "So the bacteria are __resistant__ to antibiotic R",
      "small": "Reject: “immune”. People can be immune, bacteria are resistant."
     }
    ]
   },
   {
    "id": "1c",
    "marks": 3,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.1",
     "label": "Learn: curative therapies"
    },
    "points": [
     "Some bacteria have a gene for resistance",
     "The antibiotic kills the bacteria that are not resistant",
     {
      "short": "Resistant bacteria survive and reproduce",
      "small": "Reject: “the antibiotic makes the bacteria resistant”."
     }
    ],
    "ask": "Think about the whole group of bacteria. Say how they differ, which ones die, then which ones are left to reproduce."
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** The cast **stops the ends of the bone from moving**, so the bone heals **in the correct position**.",
   "**2b:** For example, a **fibreglass** cast is **lighter**, so it is **easier for Tom to lift his walking frame**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.1.casts",
     "label": "Learn: plaster or fibreglass casts"
    },
    "points": [
     "Stops the ends of the broken bone from moving",
     "So the bone heals in the correct position"
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.1.casts",
     "label": "Learn: plaster or fibreglass casts"
    },
    "points": [
     "Names a cast and gives a feature of it from Table 2",
     {
      "short": "Links that feature to a fact about Tom",
      "small": "Accept: either cast, if the reason fits Tom. Ignore: “it is better”."
     }
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** **{c} mmol/L**. This is the value when x = 0.",
   "**3b:** y = ({m} × 3) + {c} = {add} + {c} = **{y} mmol/L**",
   "**3c:** Dialysis **removes urea** and other waste from the blood, but the **kidneys still do not work**.",
   "**3d:** For example, she may **eat more protein**, so her body makes more urea."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.lines",
     "label": "Learn: y = mx + c"
    },
    "points": [
     "{c} (mmol/L)"
    ]
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.lines",
     "label": "Learn: y = mx + c"
    },
    "points": [
     {
      "short": "({m} × 3) + {c}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{y} (mmol/L)"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2",
     "label": "Learn: management therapies"
    },
    "points": [
     "Dialysis removes urea or other waste (or extra fluid) from the blood",
     {
      "short": "The kidneys still do not work",
      "small": "Accept: the disease is still there."
     }
    ]
   },
   {
    "id": "3d",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.lines",
     "label": "Learn: y = mx + c"
    },
    "points": [
     "The pattern may change, for example if she eats more protein"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** The immune system **damages the myelin** around her neurones, so **impulses travel more slowly**.",
   "**4b:** It **reduces the activity of her immune system**, so there is **less inflammation and damage**.",
   "**4c:** She has a **higher risk of infection**.",
   "**4d:** Exercise keeps her **muscles strong**, so she can **keep moving and stay independent**."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.autoimmune",
     "label": "Learn: multiple sclerosis and rheumatoid arthritis"
    },
    "points": [
     {
      "short": "Immune system damages the __myelin__",
      "small": "Reject: “damages the nerves” on its own. Name the part."
     },
     "So impulses travel more slowly"
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.autoimmune",
     "label": "Learn: multiple sclerosis and rheumatoid arthritis"
    },
    "points": [
     {
      "short": "Reduces the activity of the immune system",
      "small": "Reject: “stops the immune system”."
     },
     "So there is less inflammation (or less damage to myelin)"
    ]
   },
   {
    "id": "4c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.autoimmune",
     "label": "Learn: multiple sclerosis and rheumatoid arthritis"
    },
    "points": [
     "Higher risk of infection"
    ]
   },
   {
    "id": "4d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.2.autoimmune",
     "label": "Learn: multiple sclerosis and rheumatoid arthritis"
    },
    "points": [
     "Keeps muscles strong or joints moving",
     {
      "short": "So she can move more easily or do daily tasks",
      "small": "Reject: “cures the disease”."
     }
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** Vaccination **prevents infectious disease**. Screening **finds a disease early** in people who seem healthy.",
   "**5b:** A small tumour has **not spread**, so it is **easier to remove**."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.3.promotion",
     "label": "Learn: preventive strategies"
    },
    "points": [
     "Vaccination: prevents infectious disease (or protects other people)",
     "Screening: finds a disease early in people who seem healthy"
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/2.3.promotion",
     "label": "Learn: preventive strategies"
    },
    "points": [
     "The tumour is small or has not spread",
     "So it is easier to remove or treat"
    ]
   }
  ]
 },
{
 "n": 6,
 "model": [
  "One reason to prescribe today is that Kai takes an immunosuppressant. His immune system is **less active**, so a bacterial infection **could become serious** before the result arrives.",
  "However, most sore throats are caused by **viruses**, and **antibiotics do not work on viruses**. An antibiotic may not help him at all.",
  "Using antibiotics when they are not needed also makes **resistant bacteria more common**. The resistant bacteria **survive and reproduce**, so antibiotics may not work for Kai in the future.",
  "The swab will show **whether bacteria are the cause**, so the doctor can choose the right medicine.",
  "I would recommend **waiting for the result, but starting treatment at once if he gets worse**. This is because the cause is probably a virus, but his weak immune system means that he must be checked carefully."
 ],
 "parts": [
  {
   "id": "6",
   "marks": 9,
   "levels": true,
   "ask": "“Discuss” needs both sides. Use the facts about Kai, then finish with a decision and your main reason.",
   "learn": {
    "href": "/human-biology/#catchup/f171/2.1",
    "label": "Learn: curative therapies"
   },
   "points": [
    "For: his immune system is less active, so an infection could become serious quickly",
    "For: if bacteria are the cause, an antibiotic kills them or stops them growing",
    "For: he does not have to wait three days in pain",
    "Against: antibiotics do not work on viruses, and most sore throats are caused by viruses",
    "Against: using antibiotics when they are not needed makes resistant bacteria more common",
    "Against: resistant bacteria survive and reproduce, so antibiotics may not work for him or others later",
    "Against: the swab result will show whether bacteria are the cause, so the right medicine can be chosen",
    "Recommendation: gives a clear decision, such as waiting but starting treatment if he gets worse",
    "Recommendation: gives a reason that fits Kai"
   ]
  }
 ]
}
]
  };
})();
