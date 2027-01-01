window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "xylem": {
    "id": "xylem",
    "title": "Xylem and the cohesion-tension theory",
    "spec": "OCR H420 3.1.3(b–d)",
    "needs": [],
    "key": [
      "<b>Xylem</b> is the tissue that transports water and mineral ions in solution. Xylem vessels are long, hollow tubes of dead cells with no end walls, strengthened by lignin.",
      "<b>Cohesion-tension</b>: water evaporates from mesophyll cell walls into the air spaces. Water vapour diffuses out through the stomata (<b>transpiration</b>). This makes the water potential of the mesophyll cells more negative, so water moves into them from the xylem.",
      "This pulls water up the xylem, creating <b>tension</b>. Water molecules are held together by <b>hydrogen bonds</b> (<b>cohesion</b>), so a continuous column of water is pulled up. Water also sticks to the xylem walls (<b>adhesion</b>).",
      "In a well-watered plant, transpiration usually increases with brighter light, higher temperature, lower humidity and more air movement. Other conditions and changes in stomatal opening can affect the response. A <b>potometer</b> measures water uptake, which estimates transpiration."
    ],
    "gate": "Cohesion comes from the hydrogen bonds in topic 1. The xylem is water chemistry on a large scale.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a3",{
  "xylem": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "q": "From GCSE: which tissue transports water up a plant?",
      "opts": [
        "Xylem",
        "Phloem",
        "Epidermis",
        "Mesophyll"
      ],
      "a": 0,
      "fb": [
        null,
        "Phloem transports organic substances such as sugars; it is not the water-transport tissue asked for.",
        "The epidermis forms an outer covering; it is not the tissue transporting water up the plant.",
        "Mesophyll contains photosynthesising cells in leaves; it is not the tissue transporting water up the plant."
      ],
      "why": "Xylem carries water and mineral ions from the roots to the leaves."
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Put these in order to describe the cohesion-tension theory.",
      "items": [
        "Water evaporates from mesophyll cell walls; water vapour diffuses out through the stomata",
        "The water potential of the mesophyll cells becomes more negative",
        "Water moves from the xylem into the mesophyll cells",
        "This creates tension in the xylem",
        "Cohesion pulls a continuous column of water up the xylem"
      ],
      "why": "Evaporation at the top pulls the whole column up from below."
    },
    {
      "t": "mcq",
      "alt": "ft-xylem-1",
      "tier": "F",
      "q": "What holds water molecules together in a continuous column in the xylem?",
      "opts": [
        "Hydrogen bonds between water molecules (cohesion)",
        "Covalent bonds between water molecules",
        "Lignin in the cell walls",
        "Active transport by the living cells that line the xylem vessels"
      ],
      "a": 0,
      "fb": [
        null,
        "Water molecules are held to each other by hydrogen bonds, not covalent bonds.",
        "Lignin strengthens the walls; lignin does not join water molecules together.",
        "Mature xylem vessel elements are dead and do not actively pump water. Xylem tissue also contains living cells."
      ],
      "why": "Cohesion: hydrogen bonds between water molecules. Adhesion: water sticking to the walls."
    },
    {
      "t": "sort",
      "tier": "F",
      "q": "In a well-watered plant, sort each change by its usual effect on transpiration when other relevant conditions stay the same.",
      "cats": [
        "Increases the rate",
        "Decreases the rate"
      ],
      "items": [
        [
          "Higher temperature",
          0
        ],
        [
          "More air movement",
          0
        ],
        [
          "Brighter light",
          0
        ],
        [
          "Higher humidity",
          1
        ],
        [
          "Darkness",
          1
        ]
      ],
      "why": "A steeper water-vapour gradient or more open stomata generally increases water loss. Responses can change if water supply or other conditions change."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "The humidity around a plant increases while temperature and stomatal opening stay the same. What happens to the rate of transpiration?",
      "opts": [
        "It increases",
        "It decreases",
        "It stays the same"
      ],
      "setOk": true,
      "a": 1,
      "q2": "Which is the best reason?",
      "opts2": [
        "The water potential gradient between the leaf and the air is smaller",
        "The stomata open wider to let more water vapour out of the leaf",
        "The water molecules move faster, because humid air is usually warmer air",
        "The xylem becomes wider"
      ],
      "a2": 0,
      "why": "More water vapour outside → smaller gradient → slower diffusion out of the stomata.",
      "fixed": true
    },
    {
      "t": "num",
      "tier": "F",
      "q": "In a potometer, an air bubble moves 40 mm in 10 minutes. The capillary tube has a radius of 0.5 mm. Calculate the rate of water uptake in mm³ min⁻¹. Use πr²l and π = 3.14.",
      "a": 3.14,
      "unit": "mm³ min⁻¹",
      "why": "Volume = πr²l = 3.14 × 0.5² × 40 = 31.4 mm³. Rate = ⟦volume|time⟧ = ⟦31.4|10⟧ = 3.14 mm³ min⁻¹.",
      "tol": 0.02,
      "alt": "a3-xylem-5"
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Why does a potometer measure the rate of water uptake rather than the rate of transpiration?",
      "opts": [
        "Some water is used in photosynthesis",
        "The potometer only measures water lost at night",
        "Water uptake is always slower than transpiration, so the potometer underestimates the rate",
        "Water is lost from the potometer through the bubble"
      ],
      "a": 0,
      "fb": [
        null,
        "A potometer measures uptake at any time.",
        "Uptake and transpiration are usually similar, but not identical.",
        "The apparatus should be airtight."
      ],
      "why": "A potometer measures water uptake. Some water taken up is used or retained by the plant, so uptake is an estimate of transpiration."
    },
    {
      "t": "multi",
      "tier": "F",
      "q": "Which three precautions should be taken when setting up a potometer?",
      "n": 3,
      "opts": [
        "Cut the shoot under water",
        "Make all the joints airtight",
        "Dry the leaves before starting",
        "Leave an air gap at the cut end of the stem",
        "Use a shoot with no leaves"
      ],
      "setOk": true,
      "a": [
        0,
        1,
        2
      ],
      "why": "Cutting under water stops air entering the xylem. Air in the xylem would break the water column."
    },
    {
      "t": "cloze",
      "tier": "F",
      "q": "Complete the sentences about the cohesion-tension theory.",
      "text": "Water molecules are attracted to each other by {hydrogen} bonds. This is called {cohesion}. Water also sticks to the xylem walls, which is called {adhesion}. Evaporation from the leaves puts the water column under {tension}.",
      "extra": [
        "covalent",
        "pressure"
      ],
      "why": "Cohesion, adhesion, and tension."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about the xylem.",
      "text": "Water molecules stick to each other by covalent bonds, forming a continuous column in the xylem.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "covalent"
        ]
      ],
      "why": "Cohesion is due to hydrogen bonds between water molecules."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "For a well-watered plant, which change usually has the opposite effect on transpiration when other conditions are comparable?",
      "opts": [
        "Higher humidity",
        "Higher temperature",
        "More wind",
        "Brighter light"
      ],
      "a": 0,
      "q2": "Why is it the odd one out?",
      "opts2": [
        "It usually slows transpiration while the others increase it",
        "It is the only one that affects the stomata",
        "It is the only one that affects plants",
        "It is the only one that changes during the day"
      ],
      "a2": 0,
      "why": "Under these conditions, higher temperature, more wind and brighter light usually increase transpiration. Higher humidity reduces the water-vapour difference and usually slows it."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A well-watered tree transpires much faster by day than at night. If other factors stay comparable, when is its trunk likely to be narrower?",
      "opts": [
        "During the day",
        "During the night",
        "It is the same all the time"
      ],
      "setOk": true,
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "Tension pulls the xylem walls in",
        "Photosynthesis uses up the water stored in the trunk overnight, so the trunk shrinks",
        "The xylem expands when the stomata close",
        "Root pressure is highest during the day"
      ],
      "a2": 0,
      "why": "Greater transpiration can increase tension and cause a small decrease in trunk diameter. This is consistent with cohesion–tension, although other factors can also affect diameter.",
      "fixed": true
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A question asks: “Explain how water moves up the xylem.” (3 marks) Which answer would score more marks?",
      "cards": [
        "Water evaporates from the leaves, creating tension. Hydrogen bonds hold water molecules together by cohesion, so a continuous column is pulled up the xylem.",
        "Water is pulled up the stem by transpiration from the leaves. Water molecules stick to the walls of the xylem by adhesion, so a continuous column of water moves up."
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
        "B has adhesion, not cohesion or tension",
        "B does not mention transpiration",
        "B mentions a continuous column, which is all that is needed",
        "B is longer, so it explains more"
      ],
      "a2": 0,
      "why": "Cohesion-tension: evaporation creates tension; hydrogen bonds between water molecules (cohesion) pull the column up.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "cloze",
      "six": true,
      "tier": "H",
      "q": "Explain how water moves from the roots to the leaves.",
      "text": "Water {evaporates|condenses|is pumped} from mesophyll cell walls. Water vapour then diffuses out through the stomata.¶This makes the water potential of the mesophyll cells {more negative|less negative|no different}, so water moves in from the {xylem|phloem|epidermis} by osmosis.¶This pulls water up the xylem, creating {tension|pressure|turgor}. Water molecules are held together by {hydrogen|covalent|ionic} bonds, so {cohesion|adhesion|translocation} pulls a continuous column of water up.",
      "why": "Evaporation → more negative water potential → water leaves xylem → tension → cohesion pulls the column."
    },
    {
      "t": "pairs",
      "tier": "H",
      "q": "Match each term to its meaning.",
      "pairs": [
        [
          "Transpiration",
          "Loss of water vapour from a plant, mainly through leaf stomata"
        ],
        [
          "Cohesion",
          "Water molecules stick together by hydrogen bonds"
        ],
        [
          "Tension",
          "Pull on the water column as water is lost from the leaves"
        ],
        [
          "Adhesion",
          "Water molecules stick to the walls of the xylem"
        ]
      ],
      "decoys": [
        "Pressure that pushes water up from the roots"
      ],
      "why": "In cohesion-tension, water is pulled up, not pushed. Evaporation from the leaves makes the water potential there more negative, creating tension in the continuous column."
    },
    {
      "t": "cloze",
      "tier": "H",
      "q": "Complete this explanation of how water is pulled up the xylem. Every step is needed.",
      "text": "Water {evaporates} from the leaf. This makes the water potential of the leaf cells {more negative}, so water moves into them from the xylem. This creates {tension} in the xylem. Because of {cohesion}, the whole column of water is pulled upwards.",
      "extra": [
        "condenses",
        "raises",
        "osmosis"
      ],
      "why": "Evaporation → more negative water potential in the leaf → water leaves the xylem → tension → cohesion pulls the column up. Mentioning cohesion alone does not explain where the pull comes from."
    },
    {
      "t": "num",
      "tier": "F",
      "q": "In a potometer, an air bubble moves 50 mm in 10 minutes. The capillary tube has a radius of 1 mm. Calculate the rate of water uptake in mm³ min⁻¹. Use πr²l and π = 3.14.",
      "a": 15.7,
      "unit": "mm³ min⁻¹",
      "why": "Volume = πr²l = 3.14 × 1² × 50 = 157 mm³. Rate = ⟦volume|time⟧ = ⟦157|10⟧ = 15.7 mm³ min⁻¹.",
      "tol": 0.05,
      "alt": "a3-xylem-5"
    },
    {
      "t": "flow",
      "alt": "ft-xylem-1",
      "tier": "H",
      "q": "Complete the flow diagram of the cohesion-tension theory.",
      "steps": [
        "Water evaporates from mesophyll cell walls, then water vapour diffuses out through the {stomata} (transpiration)",
        "This lowers the water potential of leaf cells, so water moves in from the xylem by {osmosis}",
        "Water molecules are held together by {hydrogen bonds} (cohesion)",
        "So a continuous column of water is pulled up the xylem under {tension}",
        "Water enters the roots from the soil to replace it"
      ],
      "extra": [
        "phloem",
        "active transport",
        "ionic bonds",
        "pressure"
      ],
      "why": "Cohesion keeps the column of water continuous as it is pulled up. If the column breaks, it cannot be pulled up."
    },
    {
      "t": "order",
      "tier": "H",
      "q": "Put these in order to explain how water moves up a tree.",
      "items": [
        "Water evaporates from the leaves",
        "The water potential of the leaf cells becomes more negative",
        "Water moves from the xylem into the leaf cells",
        "Tension is created in the xylem",
        "The column of water is pulled up, held together by cohesion"
      ],
      "why": "Evaporation lowers the water potential in the leaf. Water moves from the xylem into leaf cells, creating tension that pulls the water column upward."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Lignin keeps each xylem vessel open as a continuous tube. Explain why it is important that the vessel stays open and unbroken.",
      "marks": [
        "So there is an unbroken column of water with no barrier to its movement",
        "Water molecules stick together by cohesion, because of hydrogen bonds",
        "Evaporation (transpiration) creates tension, so the column of water is pulled up"
      ],
      "hintPrompt": "Think about what must stay joined up inside the vessel for water to be pulled up it, and what holds the water molecules together.",
      "noAnswerHints": true,
      "nomnem": true
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What is the apoplast pathway?",
      "opts": [
        "Water movement through cell walls and spaces outside cell-surface membranes",
        "Water movement only through cytoplasm",
        "Movement of sugar inside phloem sieve tubes",
        "Water movement from the leaf into the atmosphere only"
      ],
      "a": 0,
      "fb": [
        null,
        "Cytoplasm is inside cell-surface membranes.",
        "Phloem transports dissolved organic substances.",
        "The pathway also describes movement across root tissues."
      ],
      "why": "The apoplast is the network of cell walls and spaces outside cell-surface membranes."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What connects the cytoplasm of adjacent cells in the symplast?",
      "opts": [
        "Plasmodesmata",
        "Sieve plates",
        "Stomata",
        "Lignin"
      ],
      "a": 0,
      "fb": [
        null,
        "Sieve plates connect sieve-tube elements.",
        "Stomata are pores in the epidermis.",
        "Lignin strengthens xylem vessel walls."
      ],
      "why": "Plasmodesmata are channels connecting the cytoplasm of adjacent plant cells."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What happens to the apoplast pathway at the Casparian strip?",
      "opts": [
        "The wall pathway is blocked, so water must cross a cell-surface membrane",
        "Water passes freely through the strip in cell walls",
        "Water is converted into sucrose",
        "The xylem vessel disappears"
      ],
      "a": 0,
      "fb": [
        null,
        "The strip forms a barrier in the endodermal wall.",
        "Water and sucrose are different substances.",
        "The strip is in the endodermis surrounding the vascular tissue."
      ],
      "why": "The Casparian strip blocks the route through cell walls at the endodermis."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "When water enters a root cell down a water-potential gradient, which process is involved?",
      "opts": [
        "Osmosis",
        "Active transport of water",
        "Translocation",
        "Photosynthesis"
      ],
      "a": 0,
      "fb": [
        null,
        "Osmosis is passive movement down a water-potential gradient.",
        "Translocation transports assimilates in phloem.",
        "Photosynthesis uses light energy to make organic substances."
      ],
      "why": "Osmosis is the net movement of water across a partially permeable membrane from higher to lower water potential."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Which cut produces a transverse section of a stem?",
      "opts": [
        "A cut across the stem",
        "A cut along the stem",
        "A cut around a leaf edge only",
        "No cut at all"
      ],
      "a": 0,
      "fb": [
        null,
        "A cut along its length produces a longitudinal section.",
        "This does not section the stem.",
        "A section is a slice through the specimen."
      ],
      "why": "A transverse cut goes across the stem."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Where is the xylem in a typical herbaceous dicot stem vascular bundle?",
      "opts": [
        "Towards the centre of the stem",
        "Towards the outside of the bundle",
        "Only in the epidermis",
        "Only in the pith"
      ],
      "a": 0,
      "fb": [
        null,
        "Phloem lies towards the outside of a typical bundle.",
        "The epidermis is the outer covering, not the vascular bundle.",
        "The vascular bundles are arranged around the pith."
      ],
      "why": "Xylem lies towards the inside of the bundle."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Where is the phloem in the cross section of a typical herbaceous dicot root?",
      "opts": [
        "Between the arms of the central xylem",
        "Only in the root hairs",
        "Outside the root epidermis",
        "Only in the cuticle"
      ],
      "a": 0,
      "fb": [
        null,
        "Root hairs are extensions of epidermal cells.",
        "The vascular tissue is inside the root.",
        "A cuticle is an outer protective layer, not vascular tissue."
      ],
      "why": "Phloem lies between the arms of the central xylem."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What should a biological drawing show?",
      "opts": [
        "The visible structures in the specimen",
        "Details added from memory that are not visible",
        "Only a coloured background",
        "Shading instead of tissue outlines"
      ],
      "a": 0,
      "fb": [
        null,
        "A drawing records the specimen observed.",
        "A background alone does not record tissue boundaries.",
        "Clear outlines show the visible boundaries."
      ],
      "why": "Draw what you actually observe, with clear lines and labels."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Where is xylem in a typical dicot leaf vein?",
      "opts": [
        "Nearer the upper leaf surface",
        "Nearer the lower leaf surface",
        "Only outside the leaf",
        "Only in the guard cells"
      ],
      "a": 0,
      "fb": [
        null,
        "Phloem lies nearer the lower surface in a typical leaf vein.",
        "Xylem occurs within the leaf vein.",
        "Guard cells control stomatal openings; they are not xylem."
      ],
      "why": "Xylem is nearer the upper surface of a typical leaf."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "Why do large multicellular plants need transport tissues?",
      "opts": [
        "Some cells are far from surfaces, so diffusion alone is too slow.",
        "Every cell touches the soil or air directly.",
        "Diffusion cannot happen in living cells.",
        "Phloem supplies sunlight to roots."
      ],
      "a": 0,
      "fb": [
        null,
        "Many cells are deep inside the plant.",
        "Diffusion can happen in living cells, but may be too slow over long distances.",
        "Phloem transports dissolved organic substances, not sunlight."
      ],
      "why": "A smaller surface area to volume ratio and longer distances make diffusion alone insufficient for many tissues."
    }
  ]
});
