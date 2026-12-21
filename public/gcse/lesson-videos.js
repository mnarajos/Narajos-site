/* Owner-requested catch-up links, selected from Cognito’s AQA course metadata.
   See docs/year-10-11-catchup-plan.md for selection scope and verification limits. */
(function(){
 "use strict";
 var VIDEOS={
  "cell-structures": [
    {
      "id": "qHkUOlC8Nbo",
      "name": "Cell structure"
    }
  ],
  "osmosis": [
    {
      "id": "vCJVXYmXkzM",
      "name": "Osmosis"
    },
    {
      "id": "oieXYuQm_xE",
      "name": "Osmosis in plant tissue"
    }
  ],
  "active-transport": [
    {
      "id": "tM0bGaaQ2jY",
      "name": "Active transport"
    }
  ],
  "mitosis": [
    {
      "id": "UsovRxQAUZ4",
      "name": "Mitosis"
    }
  ],
  "gas-exchange": [
    {
      "id": "Nn4ke02sW8Q",
      "name": "Lungs & gas exchange"
    },
    {
      "id": "GXGNR1NCPjE",
      "name": "Exchange surfaces"
    }
  ],
  "enzymes": [
    {
      "id": "gUncqL1ul8Q",
      "name": "Enzymes"
    },
    {
      "id": "8Yqbu56ImXk",
      "name": "Effect of pH, temperature & concentration on enzyme activity"
    }
  ],
  "amylase-endpoint": [
    {
      "id": "8Yqbu56ImXk",
      "name": "Effect of pH, temperature & concentration on enzyme activity"
    }
  ],
  "plant-transport": [
    {
      "id": "s06FvGH3QJo",
      "name": "Transport in plants"
    }
  ],
  "vaccine-memory": [
    {
      "id": "k1oCiR9Y2zQ",
      "name": "The immune system"
    },
    {
      "id": "Rz5RxEFo2CM",
      "name": "Vaccination"
    }
  ],
  "prevention-and-medicines": [
    {
      "id": "coYwh7fdTh8",
      "name": "Preventing the spread of disease"
    },
    {
      "id": "r_5GM3_u0Wo",
      "name": "Antibiotics & painkillers"
    },
    {
      "id": "w3ykU52K-Hw",
      "name": "Developing new medicines"
    }
  ],
  "photosynthesis-limits": [
    {
      "id": "cucQtak-jco",
      "name": "Photosynthesis"
    },
    {
      "id": "6sLrh-SDv_Y",
      "name": "Rate of photosynthesis"
    },
    {
      "id": "id0aO_OdFwA",
      "name": "Rate of photosynthesis"
    }
  ],
  "respiration-exercise": [
    {
      "id": "xzDAZUZido0",
      "name": "Aerobic & anaerobic respiration"
    },
    {
      "id": "3QIvixsepLI",
      "name": "Response to exercise"
    }
  ],
  "glucose-control": [
    {
      "id": "r8zVXKbtbFs",
      "name": "Regulating blood glucose"
    },
    {
      "id": "L8_n6_1e-M8",
      "name": "Diabetes"
    }
  ],
  "reflex-response": [
    {
      "id": "BnsZo4j1YvU",
      "name": "The nervous system & reflexes"
    }
  ],
  "reproductive-hormones": [
    {
      "id": "oGZMIQ8Oa9M",
      "name": "Puberty & the menstrual cycle"
    }
  ],
  "ruler-drop": [
    {
      "id": "Ws5qVXYHRnQ",
      "name": "Reaction time"
    }
  ],
  "inheritance-cross": [
    {
      "id": "zOIV9IrMPH4",
      "name": "Alleles & phenotype"
    },
    {
      "id": "BtPo9F-nkho",
      "name": "Genetic diagrams"
    }
  ],
  "selection-and-variation": [
    {
      "id": "4PtOgToaKP8",
      "name": "Variation"
    }
  ],
  "food-web-change": [
    {
      "id": "e8vzQWjzjm0",
      "name": "Food chains & food webs"
    },
    {
      "id": "g2QtHxpK0i4",
      "name": "Maintaining biodiversity"
    },
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats"
    }
  ],
  "carbon-cycling": [
    {
      "id": "wSNSGcOqb38",
      "name": "The carbon cycle"
    },
    {
      "id": "g2QtHxpK0i4",
      "name": "Maintaining biodiversity"
    }
  ],
  "quadrat-evidence": [
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats"
    }
  ],
  "atomic-number": [
    {
      "id": "zuQ469vjwgo",
      "name": "Atoms & subatomic particles"
    },
    {
      "id": "-FBk8cNvJds",
      "name": "Isotopes & relative atomic mass"
    }
  ],
  "periodic-table": [
    {
      "id": "NVnnIjUbXNQ",
      "name": "The modern periodic table"
    },
    {
      "id": "TGZs93DzMDY",
      "name": "Group 1 - the alkali metals"
    },
    {
      "id": "uYubwlPRdCs",
      "name": "Group 7 - the halogens"
    }
  ],
  "ionic-conduction": [
    {
      "id": "ybi6kQHKVws",
      "name": "Ionic compounds"
    }
  ],
  "molecular-melting": [
    {
      "id": "SxuldWdqFB0",
      "name": "Simple & giant covalent structures"
    }
  ],
  "mass-conservation": [
    {
      "id": "YZi5DnMX0XM",
      "name": "Conservation of mass"
    },
    {
      "id": "-I2mwJH6MhA",
      "name": "Relative formula mass"
    }
  ],
  "solution-concentration": [
    {
      "id": "rluAIfmi7x8",
      "name": "Concentration of solutions"
    }
  ],
  "reacting-masses": [
    {
      "id": "kBlmEfS_P00",
      "name": "The mole",
      "higher": true
    },
    {
      "id": "LTnhZvyOvFU",
      "name": "Limiting reactants",
      "higher": true
    }
  ],
  "salt-electrolysis": [
    {
      "id": "RAEm-kJ_QkU",
      "name": "Electrolysis - molten compounds"
    },
    {
      "id": "me19WmGg8Dw",
      "name": "Electrolysis - aqueous solutions"
    }
  ],
  "salts-and-reactivity": [
    {
      "id": "NBw5s7cuwMc",
      "name": "The reactivity series"
    },
    {
      "id": "vcxlISVJ6Os",
      "name": "Reactions of acids"
    }
  ],
  "electrode-evidence": [
    {
      "id": "me19WmGg8Dw",
      "name": "Electrolysis - aqueous solutions"
    },
    {
      "id": "tCHE_7QeRUc",
      "name": "Electrolysis of aqueous solutions"
    }
  ],
  "reaction-profiles": [
    {
      "id": "hNNvIsQLSV8",
      "name": "Exothermic & endothermic reactions"
    },
    {
      "id": "CegXaqWMyr4",
      "name": "Bond energy calculations"
    }
  ],
  "temperature-evidence": [
    {
      "id": "tKxcQYZ2YH8",
      "name": "Temperature changes in reacting solutions"
    },
    {
      "id": "hNNvIsQLSV8",
      "name": "Exothermic & endothermic reactions"
    }
  ],
  "reaction-rate": [
    {
      "id": "HaQm4pNMZug",
      "name": "Rate of reaction & measuring it"
    },
    {
      "id": "JK7yPzO9POU",
      "name": "Rate factors & collision theory"
    },
    {
      "id": "5rC6f_P_A48",
      "name": "Reversible reactions & equilibrium"
    }
  ],
  "dynamic-equilibrium": [
    {
      "id": "5rC6f_P_A48",
      "name": "Reversible reactions & equilibrium"
    },
    {
      "id": "KZPO23kia_o",
      "name": "Changing the position of equilibrium",
      "higher": true
    }
  ],
  "crude-oil": [
    {
      "id": "-qxeVFJh4e4",
      "name": "Fractional distillation of crude oil"
    },
    {
      "id": "MvC2nieIv3A",
      "name": "Alkane properties & combustion"
    },
    {
      "id": "LfweGr7Y8L4",
      "name": "Cracking"
    }
  ],
  "chromatography": [
    {
      "id": "TdJ57SQ6GAQ",
      "name": "Chromatography & rf values"
    },
    {
      "id": "pnTGNAfu6GE",
      "name": "Paper chromatography & rf values"
    }
  ],
  "greenhouse": [
    {
      "id": "5ZzDxYY48HQ",
      "name": "Greenhouse gases & climate change"
    }
  ],
  "potable-water": [
    {
      "id": "td8WR_FOQc0",
      "name": "Potable water"
    },
    {
      "id": "pKOf6WvYgMQ",
      "name": "Finite resources & sustainability"
    }
  ],
  "energy-stores": [
    {
      "id": "JGwcDCeYRYo",
      "name": "Energy stores & systems"
    },
    {
      "id": "ROBkMqJQLr4",
      "name": "Conservation of energy"
    }
  ],
  "energy-transfer": [
    {
      "id": "Pf5EHVxc4XI",
      "name": "Power"
    },
    {
      "id": "KbrqbW0um0Y",
      "name": "Efficiency"
    }
  ],
  "parallel-circuits": [
    {
      "id": "Hk4JEB5DITw",
      "name": "Series circuits"
    },
    {
      "id": "GIvE5Zlpea8",
      "name": "Parallel circuits"
    }
  ],
  "circuit-resistance": [
    {
      "id": "BbizKa6eywo",
      "name": "V = IR equation & I-V graphs"
    }
  ],
  "domestic-electricity": [
    {
      "id": "B1XiX3sNV-c",
      "name": "AC & DC current"
    },
    {
      "id": "tb8mW-FiexA",
      "name": "Mains wiring & safety"
    }
  ],
  "national-grid": [
    {
      "id": "u3isbsyDtL0",
      "name": "National grid"
    }
  ],
  "current-potential-difference": [
    {
      "id": "BbizKa6eywo",
      "name": "V = IR equation & I-V graphs"
    }
  ],
  "resistance-wire-length": [
    {
      "id": "m_3JrA-sDEg",
      "name": "Resistance of a wire"
    }
  ],
  "latent-heat": [
    {
      "id": "VFwf1JldiJA",
      "name": "Specific latent heat"
    },
    {
      "id": "hkBrw2fG75U",
      "name": "States of matter & changing state"
    }
  ],
  "density-and-gas-pressure": [
    {
      "id": "m2P2DdfebiU",
      "name": "Density"
    },
    {
      "id": "eHizt31t1rs",
      "name": "Factors affecting gas pressure"
    }
  ],
  "decay-half-life": [
    {
      "id": "wvgT52mwM3Y",
      "name": "Radioactive decay & Half-Life"
    }
  ],
  "radiation-types": [
    {
      "id": "1ui5YnYkYpc",
      "name": "Alpha, beta & gamma radiation"
    }
  ],
  "forces-motion": [
    {
      "id": "SYU1TKQru1c",
      "name": "Resultant forces"
    },
    {
      "id": "D8XOm4swxOU",
      "name": "Newton's 1st & 2nd laws"
    }
  ],
  "motion-graphs": [
    {
      "id": "RM02SnuJ0MY",
      "name": "Distance-Time graphs"
    },
    {
      "id": "VJefeYJL3uE",
      "name": "Velocity-Time graphs"
    }
  ],
  "spring-evidence": [
    {
      "id": "abWi5y6bJ9k",
      "name": "Hooke's law & spring constant"
    }
  ],
  "trolley-evidence": [
    {
      "id": "D8XOm4swxOU",
      "name": "Newton's 1st & 2nd laws"
    }
  ],
  "wave-motion": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "electromagnetic-spectrum": [
    {
      "id": "zx0UIMA2-bA",
      "name": "Electromagnetic waves"
    }
  ],
  "wave-measurement": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "infrared-evidence": [
    {
      "id": "je-qc7sxYzU",
      "name": "Absorbing & emitting radiation"
    }
  ],
  "electromagnet-switch": [
    {
      "id": "LTfP8yPAVFw",
      "name": "Electromagnetism"
    }
  ],
  "motor-effect": [
    {
      "id": "XWL8963-AuQ",
      "name": "Motor effect",
      "higher": true
    },
    {
      "id": "evWpDrRAyCc",
      "name": "How the electric motor works",
      "higher": true
    }
  ]
};
 var CONCEPTS={
  "b7-chains": [
    {
      "id": "e8vzQWjzjm0",
      "name": "Food chains & food webs"
    },
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats"
    }
  ],
  "b7-chains2": [
    {
      "id": "e8vzQWjzjm0",
      "name": "Food chains & food webs"
    },
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats"
    }
  ],
  "b7-cycles": [
    {
      "id": "wSNSGcOqb38",
      "name": "The carbon cycle"
    }
  ],
  "b7-biodiv": [
    {
      "id": "g2QtHxpK0i4",
      "name": "Maintaining biodiversity"
    }
  ],
  "b7-maintain": [
    {
      "id": "g2QtHxpK0i4",
      "name": "Maintaining biodiversity"
    }
  ],
  "c3-conc": [
    {
      "id": "rluAIfmi7x8",
      "name": "Concentration of solutions"
    }
  ],
  "c3-moles": [
    {
      "id": "kBlmEfS_P00",
      "name": "The mole",
      "higher": true
    }
  ],
  "c3-eqmoles": [
    {
      "id": "kBlmEfS_P00",
      "name": "The mole",
      "higher": true
    },
    {
      "id": "LTnhZvyOvFU",
      "name": "Limiting reactants",
      "higher": true
    }
  ],
  "c3-limiting": [
    {
      "id": "LTnhZvyOvFU",
      "name": "Limiting reactants",
      "higher": true
    }
  ],
  "c6-rate": [
    {
      "id": "HaQm4pNMZug",
      "name": "Rate of reaction & measuring it"
    }
  ],
  "c6-factors": [
    {
      "id": "JK7yPzO9POU",
      "name": "Rate factors & collision theory"
    }
  ],
  "c6-collision": [
    {
      "id": "JK7yPzO9POU",
      "name": "Rate factors & collision theory"
    }
  ],
  "c6-catalysts": [
    {
      "id": "JK7yPzO9POU",
      "name": "Rate factors & collision theory"
    }
  ],
  "c6-reversible": [
    {
      "id": "5rC6f_P_A48",
      "name": "Reversible reactions & equilibrium"
    }
  ],
  "c6-lechat": [
    {
      "id": "KZPO23kia_o",
      "name": "Changing the position of equilibrium",
      "higher": true
    }
  ],
  "c7-crude": [
    {
      "id": "-qxeVFJh4e4",
      "name": "Fractional distillation of crude oil"
    },
    {
      "id": "MvC2nieIv3A",
      "name": "Alkane properties & combustion"
    }
  ],
  "c7-fractional": [
    {
      "id": "-qxeVFJh4e4",
      "name": "Fractional distillation of crude oil"
    }
  ],
  "c7-props": [
    {
      "id": "MvC2nieIv3A",
      "name": "Alkane properties & combustion"
    }
  ],
  "c7-cracking": [
    {
      "id": "LfweGr7Y8L4",
      "name": "Cracking"
    }
  ],
  "c8-chroma": [
    {
      "id": "TdJ57SQ6GAQ",
      "name": "Chromatography & rf values"
    },
    {
      "id": "pnTGNAfu6GE",
      "name": "Paper chromatography & rf values"
    }
  ],
  "c9-greenhouse": [
    {
      "id": "5ZzDxYY48HQ",
      "name": "Greenhouse gases & climate change"
    }
  ],
  "c10-potable": [
    {
      "id": "td8WR_FOQc0",
      "name": "Potable water"
    }
  ],
  "c10-resources": [
    {
      "id": "pKOf6WvYgMQ",
      "name": "Finite resources & sustainability"
    }
  ],
  "c10-recycle": [
    {
      "id": "pKOf6WvYgMQ",
      "name": "Finite resources & sustainability"
    }
  ],
  "p5-resultant": [
    {
      "id": "SYU1TKQru1c",
      "name": "Resultant forces"
    }
  ],
  "p5-springs": [
    {
      "id": "abWi5y6bJ9k",
      "name": "Hooke's law & spring constant"
    }
  ],
  "p5-accelrp": [
    {
      "id": "D8XOm4swxOU",
      "name": "Newton's 1st & 2nd laws"
    }
  ],
  "p5-newton": [
    {
      "id": "D8XOm4swxOU",
      "name": "Newton's 1st & 2nd laws"
    }
  ],
  "p5-newton1": [
    {
      "id": "D8XOm4swxOU",
      "name": "Newton's 1st & 2nd laws"
    }
  ],
  "p6-types": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "p6-props": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "p6-wavespeed": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "p6-waverp": [
    {
      "id": "1DFAy8MXkMA",
      "name": "Longitudinal & transverse waves"
    }
  ],
  "p6-em": [
    {
      "id": "zx0UIMA2-bA",
      "name": "Electromagnetic waves"
    }
  ],
  "p6-infrared": [
    {
      "id": "je-qc7sxYzU",
      "name": "Absorbing & emitting radiation"
    }
  ]
};
 function forLesson(id,foundation){
  var videos=Object.hasOwn(VIDEOS,id)?VIDEOS[id]:Object.hasOwn(CONCEPTS,id)?CONCEPTS[id]:[];
  return videos.filter(function(video){return !(foundation&&video.higher);});
 }
 window.GcseLessonVideos={forLesson:forLesson};
})();
