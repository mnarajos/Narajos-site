window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "leafgas": {
    "id": "leafgas",
    "title": "Gas exchange in leaves and xerophytes",
    "spec": "OCR H420 3.1.3(c,e)",
    "needs": [],
    "key": [
      "In a dicotyledonous leaf, gases diffuse through the <b>stomata</b> and through the <b>air spaces</b> in the spongy mesophyll. Many cells have a surface in contact with the air, giving a large surface area and a short diffusion distance.",
      "Guard cells open and close the stomata, controlling gas exchange and water loss.",
      "<b>Xerophytes</b> are plants adapted to dry conditions. Features that can reduce water loss include a <b>thick waxy cuticle</b>, <b>sunken stomata</b> in pits, <b>hairs</b> on the leaves, <b>rolled leaves</b> and fewer stomata.",
      "Sunken stomata, hairs and rolled leaves trap moist air next to the stomata. This reduces the water-vapour concentration gradient, so water vapour diffuses out more slowly."
    ],
    "gate": "Opening stomata lets carbon dioxide enter, but can also increase water loss.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "leafgas": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "q": "From GCSE: through which pores do gases enter and leave a leaf?",
      "opts": [
        "Stomata",
        "Xylem",
        "Root hairs",
        "Chloroplasts"
      ],
      "a": 0,
      "fb": [
        null,
        "Xylem transports water through the plant; it is not a pore in a leaf.",
        "Root hair cells absorb water and mineral ions; they are not pores in a leaf.",
        "Chloroplasts contain chlorophyll for photosynthesis; they are organelles, not leaf pores."
      ],
      "why": "Stomata are pores opened and closed by guard cells. They are often more common on the lower surface of land leaves; floating water-lily leaves have stomata on the upper surface."
    },
    {
      "t": "tap",
      "tier": "F",
      "mode": "label",
      "fig": "leafFig",
      "q": "Label the tissues in this leaf.",
      "pts": [
        [
          80,
          23
        ],
        [
          210,
          60
        ],
        [
          200,
          130
        ],
        [
          50,
          245
        ]
      ],
      "labels": [
        "upper epidermis",
        "palisade mesophyll",
        "spongy mesophyll",
        "guard cell"
      ],
      "why": "The upper epidermis is the thin top layer. Palisade cells are tall and full of chloroplasts. Spongy mesophyll has air spaces. Guard cells open and close each stoma.",
      "extra": [
        "xylem"
      ]
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Put these in order to show how carbon dioxide reaches a chloroplast in a leaf.",
      "items": [
        "Stoma",
        "Air space in the spongy mesophyll",
        "Cell wall and membrane of a mesophyll cell",
        "Chloroplast"
      ],
      "why": "CO₂ diffuses in through the stomata, through the air spaces, into the mesophyll cells and to the chloroplasts."
    },
    {
      "t": "sort",
      "tier": "F",
      "q": "Sort each feature: does it reduce water loss, or help gas exchange?",
      "cats": [
        "Reduces water loss",
        "Helps gas exchange"
      ],
      "items": [
        [
          "Thick waxy cuticle",
          0
        ],
        [
          "Stomata sunk in pits",
          0
        ],
        [
          "Hairs on the leaf surface",
          0
        ],
        [
          "Leaves rolled inwards",
          0
        ],
        [
          "Large air spaces in the spongy mesophyll",
          1
        ],
        [
          "Thin leaf",
          1
        ]
      ],
      "why": "Xerophyte adaptations reduce water loss. Air spaces and thin leaves give a large surface area and a short diffusion distance."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Marram grass has sunken stomata. What effect does this have on the rate of water loss?",
      "opts": [
        "It increases",
        "It decreases",
        "It stays the same"
      ],
      "setOk": true,
      "a": 1,
      "q2": "Which is the best reason?",
      "opts2": [
        "Trapped moist air reduces the gradient",
        "The stomata are further from the xylem, so less water reaches them to evaporate from the leaf",
        "The stomata are smaller, so no gases can pass through",
        "The leaf becomes waxier"
      ],
      "a2": 0,
      "why": "Trapped moist air reduces the water potential gradient between the inside of the leaf and the air outside.",
      "fixed": true
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "How does carbon dioxide reach the mesophyll cells of a leaf?",
      "opts": [
        "By diffusion through the stomata",
        "By mass flow in the xylem",
        "By active transport across the upper epidermis and cuticle",
        "By osmosis through the cuticle"
      ],
      "a": 0,
      "fb": [
        null,
        "The xylem carries water and mineral ions, not CO₂ from the air.",
        "No ATP is used to move CO₂ into the leaf.",
        "Osmosis is the movement of water, not gases."
      ],
      "why": "Plants have no ventilation system: gases diffuse in and out through stomata and air spaces."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "On a hot, dry day a plant closes its stomata. What is the disadvantage of this?",
      "opts": [
        "Less CO₂ can enter",
        "More water evaporates from the leaves",
        "Oxygen builds up inside the leaf and poisons the cells",
        "The guard cells lose their chloroplasts"
      ],
      "a": 0,
      "fb": [
        null,
        "Closing the stomata reduces water loss.",
        "Oxygen can diffuse out slowly; this is not the main problem.",
        "Guard cells keep their chloroplasts."
      ],
      "why": "Closing stomata reduces water loss but also reduces CO₂ uptake, which can limit photosynthesis."
    },
    {
      "t": "cloze",
      "tier": "F",
      "q": "Complete the sentences about xerophytes.",
      "text": "Xerophytes are plants adapted to {dry} conditions. They have a thick {waxy} cuticle and stomata sunk in {pits}. Hairs on the leaf trap {moist} air, which reduces the water potential gradient.",
      "extra": [
        "wet",
        "thin"
      ],
      "why": "Thick waxy cuticle, sunken stomata, hairs trapping moist air."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about leaves.",
      "text": "Carbon dioxide enters the leaf through the stomata and moves through the air spaces by osmosis to the mesophyll cells.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "osmosis"
        ]
      ],
      "why": "Carbon dioxide moves by diffusion. Osmosis is only for water."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Which is the odd one out?",
      "opts": [
        "Large air spaces",
        "Sunken stomata",
        "Hairy leaves",
        "Thick waxy cuticle"
      ],
      "a": 0,
      "q2": "Why is it the odd one out?",
      "opts2": [
        "It is the only one that increases gas exchange",
        "It is the only one found in a leaf",
        "It is the only one that affects stomata",
        "It is the only one that can be seen with a light microscope"
      ],
      "a2": 0,
      "why": "Sunken stomata, hairs and a thick cuticle are xerophyte adaptations. Air spaces are for gas exchange."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "A question asks: “Explain how rolled leaves reduce water loss in marram grass.” (2 marks) Which answer would score more marks?",
      "cards": [
        "Rolling the leaf traps moist air inside the roll. This reduces the water-vapour concentration gradient, so water vapour diffuses out more slowly through the stomata.",
        "Rolling the leaf traps moist air inside the leaf, which increases the water potential gradient, so less water diffuses out of the leaf and the plant survives."
      ],
      "opts": [
        "Answer A",
        "Answer B",
        "They would score the same"
      ],
      "setOk": true,
      "fixed": true,
      "a": 0,
      "q2": "What is the best reason?",
      "opts2": [
        "B says the gradient increases, but trapped moist air reduces it",
        "B does not link the rolled leaf to water loss",
        "A mentions stomata, which is the only mark that matters",
        "B gives more detail about survival, so it scores more"
      ],
      "a2": 0,
      "why": "Moist air inside the roll reduces the water potential gradient, so less water diffuses out of the stomata.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "multi",
      "tier": "H",
      "q": "Which three features can reduce water loss in a xerophytic leaf?",
      "n": 3,
      "opts": [
        "A thick waxy cuticle",
        "Stomata sunk in pits",
        "Hairs on the lower surface",
        "Many stomata on the upper surface",
        "A thin cuticle"
      ],
      "setOk": true,
      "a": [
        0,
        1,
        2
      ],
      "why": "A thick cuticle, sunken stomata and hairs can reduce water loss. Xerophytes differ in their adaptations."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A well-watered plant is moved from still air into a breeze. Other conditions, including temperature and stomatal opening, stay the same. What happens to the rate of water loss?",
      "opts": [
        "It increases",
        "It decreases",
        "It stays the same"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Moving air removes water vapour",
        "The breeze closes the stomata",
        "The breeze cools the leaf surface, so less water evaporates from the mesophyll cells",
        "Moving air adds water vapour to the leaf"
      ],
      "a2": 0,
      "why": "A breeze carries away the moist air near the stomata. This steepens the gradient, so more water diffuses out.",
      "fixed": true
    },
    {
      "t": "pairs",
      "tier": "H",
      "q": "Match each term to its description.",
      "pairs": [
        [
          "Stoma",
          "Pore that lets gases in and out of a leaf"
        ],
        [
          "Guard cells",
          "Change shape to open and close a stoma"
        ],
        [
          "Spongy mesophyll",
          "Loosely packed cells with air spaces for diffusion"
        ],
        [
          "Xerophyte",
          "Plant adapted to live in dry conditions"
        ]
      ],
      "decoys": [
        "Open the stoma so that water can be lost"
      ],
      "why": "Stomata open for gas exchange (carbon dioxide in for photosynthesis). Water loss is an unavoidable side effect, not the purpose."
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "Why do most plants open their stomata during the day?",
      "opts": [
        "To let carbon dioxide in for photosynthesis",
        "To let water vapour out by transpiration",
        "To let oxygen in, as plants only respire in the day",
        "To let heat out, as leaves are warmed by the Sun"
      ],
      "a": 0,
      "fb": [
        null,
        "Water loss is an unavoidable result of open stomata, not their purpose.",
        "Plants respire all the time, and need little oxygen compared with the carbon dioxide used in the light.",
        "Evaporation does cool a leaf, but that is not why stomata open."
      ],
      "why": "Stomata open for gas exchange. Transpiration is the price the plant pays – which is why xerophytes have adaptations to reduce transpiration."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Explain how sunken stomata and hairs on the leaf reduce water loss in a xerophyte.",
      "marks": [
        "They trap moist air next to the stomata",
        "This reduces the water-vapour concentration gradient between the inside of the leaf and the air, so water vapour diffuses out more slowly."
      ],
      "why": "Trapping moist air earns the first mark. The gradient earns the second."
    },
    {
      "t": "mcq",
      "tier": "F",
      "fig": "photo:stomata-guard-cells",
      "q": "The photograph shows the surface of a leaf seen through a light microscope. Each small oval is a stoma between two guard cells.\nWhy does a leaf lose water vapour when its stomata are open?",
      "opts": [
        "Water vapour diffuses out down a water potential gradient",
        "Water vapour is actively transported out by the guard cells",
        "Water vapour moves out in exchange for oxygen from the air",
        "Water vapour is pushed out by the pressure in the phloem"
      ],
      "a": 0,
      "fb": [
        null,
        "Water vapour leaves by diffusion. This does not use ATP.",
        "In light, a leaf usually releases oxygen and takes in carbon dioxide. Water vapour is not swapped for oxygen.",
        "Phloem carries sugars in solution. It does not push water vapour out of the leaf."
      ],
      "hint": "Where is the concentration of water vapour higher: in the air spaces or outside the leaf?",
      "why": "Water evaporates from the surfaces of the mesophyll cells into the air spaces. The air spaces have a higher water potential than the air outside, so water vapour diffuses out through the open stomata."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What is a xerophyte?",
      "opts": [
        "A plant adapted to live in dry conditions",
        "A plant that must live underwater",
        "A plant that has no chlorophyll",
        "A plant that never loses water"
      ],
      "a": 0,
      "fb": [
        null,
        "Aquatic habitats have abundant water.",
        "Xerophytes can photosynthesise.",
        "Plants can lose water through transpiration."
      ],
      "why": "A xerophyte is adapted to dry conditions."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "How do the reduced leaves of a cactus help to reduce water loss?",
      "opts": [
        "They form spines with a small surface area",
        "They form broad thin leaves",
        "They form more open stomata",
        "They remove the waxy cuticle"
      ],
      "a": 0,
      "fb": [
        null,
        "Broad thin leaves have a larger exposed surface area.",
        "Open stomata provide a route for water vapour to leave.",
        "A waxy cuticle helps reduce water loss."
      ],
      "why": "In a cactus, leaves reduced to spines have a small surface area."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Why are stomata on the upper surface useful to a floating water-lily leaf?",
      "opts": [
        "The upper surface is in contact with air",
        "The upper surface is always underwater",
        "Stomata absorb water from the pond",
        "The leaf does not need carbon dioxide"
      ],
      "a": 0,
      "fb": [
        null,
        "The leaf floats at the water surface.",
        "Stomata are pores for gas exchange.",
        "Carbon dioxide is a reactant in photosynthesis."
      ],
      "why": "Stomata on the upper surface of a floating leaf are exposed to air for gas exchange."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "How can large air spaces help a floating aquatic leaf?",
      "opts": [
        "They help the leaf float",
        "They make the leaf sink",
        "They replace all the chloroplasts",
        "They stop gases moving through the leaf"
      ],
      "a": 0,
      "fb": [
        null,
        "Air spaces increase buoyancy.",
        "Chloroplasts carry out photosynthesis.",
        "Air spaces provide routes for gas diffusion."
      ],
      "why": "Air spaces in aquatic leaves can help them float."
    }
  ]
});
