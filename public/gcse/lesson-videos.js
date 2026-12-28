/* Owner-requested catch-up links, selected from Cognito’s AQA catalogue and public creator metadata.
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
      "name": "Osmosis in plant tissue",
      "creator": "Malmesbury Education"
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
      "name": "Amylase and pH",
      "creator": "Malmesbury Education"
    }
  ],
  "amylase-endpoint": [
    {
      "id": "8Yqbu56ImXk",
      "name": "Amylase and pH",
      "creator": "Malmesbury Education"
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
      "name": "Rate of photosynthesis",
      "creator": "Malmesbury Education"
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
      "name": "Reaction time",
      "creator": "Malmesbury Education"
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
      "name": "Field sampling with quadrats",
      "creator": "Malmesbury Education"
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
      "name": "Field sampling with quadrats",
      "creator": "Malmesbury Education"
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
      "name": "Electrolysis of aqueous solutions",
      "creator": "Malmesbury Education"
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
      "name": "Temperature changes in reacting solutions",
      "creator": "Malmesbury Education"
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
      "name": "Paper chromatography & rf values",
      "creator": "Malmesbury Education"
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
      "name": "Resistance of a wire",
      "creator": "Malmesbury Education"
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
  "b5-contra": [
    {
      "id": "dqy7B9pxnNU",
      "name": "Contraception"
    }
  ],
  "b5-fertility": [
    {
      "id": "ow6GIfvhTbs",
      "name": "Fertility treatment and IVF",
      "higher": true
    }
  ],
  "b3-viral": [
    {
      "id": "RO1zgLcWCGI",
      "name": "Viral diseases"
    }
  ],
  "b3-bacterial": [
    {
      "id": "-30_21Juyek",
      "name": "Bacterial diseases"
    }
  ],
  "b3-fungprot": [
    {
      "id": "_DfTkFzQCG8",
      "name": "Protist & fungal diseases"
    }
  ],
  "p4-equations": [
    {
      "id": "v7_9DoCLRKk",
      "name": "Nuclear decay equations"
    }
  ],
  "p2-current": [
    {
      "id": "XMhOKC34tvs",
      "name": "Charge, current & time"
    },
    {
      "id": "Hk4JEB5DITw",
      "name": "Series circuits"
    }
  ],
  "b6-disorders": [
    {
      "id": "3XhzsN8TpTI",
      "name": "Inherited disorders & embryo screening"
    },
    {
      "id": "BtPo9F-nkho",
      "name": "Genetic diagrams"
    }
  ],
  "b6-resist": [
    {
      "id": "8NFk2WhG2eY",
      "name": "Antibiotic resistance"
    }
  ],
  "c3-conserve": [
    {
      "id": "YZi5DnMX0XM",
      "name": "Conservation of mass"
    },
    {
      "id": "oQalH_mfOfg",
      "name": "Balancing equations"
    }
  ],
  "c2-polymers": [
    {
      "id": "Y0eDQ0dOpTM",
      "name": "Bonding in polymers",
      "creator": "Freesciencelessons"
    }
  ],
  "b4-metab": [
    {
      "id": "8DUP4bXqwb0",
      "name": "Metabolism in plants & animals",
      "creator": "The Science Break"
    }
  ],
  "p6-uses": [
    {
      "id": "L0iivb-acqU",
      "name": "Uses of electromagnetic waves",
      "creator": "Freesciencelessons"
    }
  ],
  "p5-work": [
    {
      "id": "PY80j_iNT9Y",
      "name": "Work done and energy transfer",
      "creator": "Freesciencelessons"
    }
  ],
  "b5-feedback": [
    {
      "id": "_Mts354VC7A",
      "name": "Adrenaline, thyroxine & negative feedback",
      "creator": "Freesciencelessons",
      "higher": true
    }
  ],
  "c10-metals": [
    {
      "id": "b5RVPauf4oM",
      "name": "Phytomining & bioleaching",
      "creator": "Freesciencelessons",
      "higher": true
    }
  ],
  "p1-kegpe": [
    {
      "id": "lbp01HgTBNc",
      "name": "Energy transfers in a pendulum",
      "creator": "Freesciencelessons"
    }
  ],
  "c3-measure": [
    {
      "id": "uvtGJ4sSbdU",
      "name": "Uncertainty & types of error",
      "creator": "Flash Revision Lab"
    }
  ],
  "c2-ionic2": [
    {
      "id": "fHvg1pMosKM",
      "name": "How ions form & what the ionic bond is",
      "creator": "The Science Break"
    },
    {
      "id": "ybi6kQHKVws",
      "name": "Ionic compounds"
    }
  ],
  "p2-power": [
    {
      "id": "WKvQLrXOqik",
      "name": "Electrical power and energy: E = QV and P = VI",
      "creator": "Foster’s Physics"
    }
  ],
  "b5-homeo": [
    {
      "id": "zvDwNd_aKsk",
      "name": "Homeostasis"
    }
  ],
  "b5-endocrine": [
    {
      "id": "2fctpbrN0s8",
      "name": "The endocrine system"
    }
  ],
  "b6-breeding": [
    {
      "id": "In6Rl3Q2THQ",
      "name": "Selective breeding"
    }
  ],
  "p4-contam": [
    {
      "id": "_5xzIfB_cbM",
      "name": "Irradiation & contamination"
    }
  ],
  "p3-internal": [
    {
      "id": "LUHGFLR2p8k",
      "name": "Internal energy & specific heat capacity"
    }
  ],
  "b7-chains": [
    {
      "id": "e8vzQWjzjm0",
      "name": "Food chains & food webs"
    },
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats",
      "creator": "Malmesbury Education"
    }
  ],
  "b7-chains2": [
    {
      "id": "e8vzQWjzjm0",
      "name": "Food chains & food webs"
    },
    {
      "id": "RhMOCxXcDrQ",
      "name": "Field sampling with quadrats",
      "creator": "Malmesbury Education"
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
      "name": "Paper chromatography & rf values",
      "creator": "Malmesbury Education"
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
  ],
  "b1-pro": [
    {
      "id": "qHkUOlC8Nbo",
      "name": "Cell structure"
    },
    {
      "id": "rJJrR8h-DtA",
      "name": "Magnification & units"
    },
    {
      "id": "r7_nj3AZX6w",
      "name": "Growing bacteria",
      "creator": "Freesciencelessons",
      "triple": true
    }
  ],
  "c1-transition": [
    {
      "id": "A5RpVT1WA8E",
      "name": "Transition metals",
      "creator": "Freesciencelessons",
      "triple": true
    }
  ],
  "p8-solar": [
    {
      "id": "mndRVjMovQk",
      "name": "The solar system",
      "creator": "Freesciencelessons",
      "triple": true
    }
  ],
  "p8-stars": [
    {
      "id": "V69KZun35K8",
      "name": "Life cycle of a star",
      "triple": true
    }
  ],
  "p8-orbits": [
    {
      "id": "okMA18ppu98",
      "name": "Orbits and satellites",
      "creator": "Freesciencelessons",
      "triple": true
    }
  ],
  "p8-redshift": [
    {
      "id": "C90DOE87TYc",
      "name": "Red-shift and the Big Bang",
      "creator": "Freesciencelessons",
      "triple": true
    }
  ],
  "b5-eye": [
    {
      "id": "9SGAicn9rXY",
      "name": "The eye and the iris reflex"
    },
    {
      "id": "-BqvOucCTYg",
      "name": "Focusing the eye and glasses"
    }
  ],
  "b1-micro": [
    {
      "id": "PB97svr7Ye8",
      "name": "Microscopy"
    },
    {
      "id": "SX6mow1AExI",
      "name": "Using a light microscope",
      "creator": "Malmesbury Education"
    }
  ],
  "b1-micro2": [
    {
      "id": "rJJrR8h-DtA",
      "name": "Magnification & units"
    }
  ],
  "b1-spec": [
    {
      "id": "LNLz7mswPkQ",
      "name": "Specialised cells & differentiation"
    }
  ],
  "b1-diff": [
    {
      "id": "LNLz7mswPkQ",
      "name": "Specialised cells & differentiation"
    }
  ],
  "b1-chrom": [
    {
      "id": "fy2F8yFxqOI",
      "name": "DNA, chromosomes & the genome"
    }
  ],
  "b1-stem": [
    {
      "id": "fp5H3SslskQ",
      "name": "Stem cells"
    },
    {
      "id": "5IN2NrGBOYY",
      "name": "Stem cells in medicine"
    }
  ],
  "b1-diffusion": [
    {
      "id": "lxHMJaXOzP4",
      "name": "Diffusion"
    }
  ],
  "b1-sav": [
    {
      "id": "GC7phTfotpE",
      "name": "Surface area to volume ratio"
    }
  ],
  "b1-osmosis2": [
    {
      "id": "vCJVXYmXkzM",
      "name": "Osmosis"
    }
  ],
  "c1-atoms": [
    {
      "id": "E15yF8dNGr8",
      "name": "Elements, compounds & mixtures"
    }
  ],
  "c1-mixtures": [
    {
      "id": "29Rd-Lly-fw",
      "name": "Filtration & crystallisation"
    },
    {
      "id": "wFZrm7CAg0M",
      "name": "Distillation"
    }
  ],
  "c1-model": [
    {
      "id": "9WNFwOqb_24",
      "name": "Development of the atomic model"
    }
  ],
  "c1-shells": [
    {
      "id": "kvTzdD1eGUQ",
      "name": "Electronic structure"
    }
  ],
  "c1-metals": [
    {
      "id": "DOB_fJO6-uA",
      "name": "Metals & Non-Metals"
    }
  ],
  "c1-g0": [
    {
      "id": "uYubwlPRdCs",
      "name": "Group 0 - the noble gases"
    }
  ],
  "c1-g1": [
    {
      "id": "TGZs93DzMDY",
      "name": "Group 1 - the alkali metals"
    }
  ],
  "c1-g7": [
    {
      "id": "uYubwlPRdCs",
      "name": "Group 7 - the halogens"
    }
  ],
  "p1-ke": [
    {
      "id": "244-42IQGYU",
      "name": "Kinetic energy"
    }
  ],
  "p1-gpe": [
    {
      "id": "hSzEdvFEVq8",
      "name": "Gravitational potential energy"
    }
  ],
  "p1-epe": [
    {
      "id": "nbFjz4eiJHQ",
      "name": "Elastic potential energy"
    }
  ],
  "p1-shc": [
    {
      "id": "LUHGFLR2p8k",
      "name": "Specific heat capacity"
    },
    {
      "id": "CpEdfQUAxZ4",
      "name": "Specific heat capacity"
    }
  ],
  "p1-resources": [
    {
      "id": "N5mHKqcit9I",
      "name": "Energy resources introduction"
    }
  ],
  "c2-bonds": [
    {
      "id": "MdU44WeiLps",
      "name": "Ionic bonding"
    },
    {
      "id": "7IkYm7ZgiAw",
      "name": "Covalent bonding"
    },
    {
      "id": "tRKkGRBndto",
      "name": "Metallic bonding & alloys"
    }
  ],
  "c2-states": [
    {
      "id": "hkBrw2fG75U",
      "name": "States of matter & changing state"
    }
  ],
  "c2-ionic": [
    {
      "id": "MdU44WeiLps",
      "name": "Ionic bonding"
    }
  ],
  "c2-covalent2": [
    {
      "id": "7IkYm7ZgiAw",
      "name": "Covalent bonding"
    }
  ],
  "c2-metallic": [
    {
      "id": "tRKkGRBndto",
      "name": "Metallic bonding & alloys"
    }
  ],
  "c2-giantcov": [
    {
      "id": "RVV8pncaA7A",
      "name": "Diamond & graphite"
    },
    {
      "id": "ZeJubj0KWdM",
      "name": "Graphene & fullerenes"
    }
  ],
  "c4-oxides": [
    {
      "id": "QlG9Kt-9yTI",
      "name": "Oxidation and reduction: oxygen (0:07–0:46)",
      "start": 7
    }
  ],
  "c4-extraction": [
    {
      "id": "lvEJiiUkrWg",
      "name": "Extracting metals from their ores"
    }
  ],
  "c4-redoxe": [
    {
      "id": "QlG9Kt-9yTI",
      "name": "Redox: electron transfer",
      "higher": true,
      "start": 46
    }
  ],
  "c4-acidmetal": [
    {
      "id": "NBw5s7cuwMc",
      "name": "The reactivity series"
    }
  ],
  "c4-ph": [
    {
      "id": "Yrf3Z_TQu_k",
      "name": "Acids, bases & the pH scale"
    }
  ],
  "c4-strong": [
    {
      "id": "FOgZgMBbnXM",
      "name": "Strong & weak acids",
      "higher": true
    }
  ],
  "c4-alu": [
    {
      "id": "t11ViUTDNzE",
      "name": "Extracting aluminium by electrolysis"
    }
  ],
  "c4-halfeq": [
    {
      "id": "QlG9Kt-9yTI",
      "name": "Half equations",
      "higher": true,
      "start": 198
    }
  ],
  "b2-levels": [
    {
      "id": "MB6mE6weCS4",
      "name": "Levels of organisation"
    }
  ],
  "b2-digestion": [
    {
      "id": "G2y6_VShnwc",
      "name": "Digestive enzymes"
    }
  ],
  "b2-foodtests": [
    {
      "id": "2fPwfvbBRT0",
      "name": "Food tests"
    }
  ],
  "b2-lungs2": [
    {
      "id": "Nn4ke02sW8Q",
      "name": "Lungs & gas exchange"
    }
  ],
  "b2-heart": [
    {
      "id": "31nyaBdC-q8",
      "name": "The heart & circulatory system"
    }
  ],
  "b2-vessels": [
    {
      "id": "AlSQEs694qY",
      "name": "Blood vessels"
    }
  ],
  "b2-blood": [
    {
      "id": "c-6ZhcHkB4s",
      "name": "Blood"
    }
  ],
  "b2-chd": [
    {
      "id": "XprmCVflDTY",
      "name": "Cardiovascular disease"
    }
  ],
  "b2-health": [
    {
      "id": "jRzIhanvvVU",
      "name": "Health & disease"
    },
    {
      "id": "sz1ZckN2kJM",
      "name": "Non-Communicable disease"
    }
  ],
  "b2-cancer": [
    {
      "id": "hS00-J7T_TA",
      "name": "Cancer"
    }
  ],
  "b2-ptissues": [
    {
      "id": "c9aUWHleZ_k",
      "name": "Leaf structure"
    }
  ],
  "b2-transpiration2": [
    {
      "id": "s06FvGH3QJo",
      "name": "Transpiration"
    }
  ],
  "b3-defence": [
    {
      "id": "k1oCiR9Y2zQ",
      "name": "The immune system"
    }
  ],
  "b4-glucose": [
    {
      "id": "cucQtak-jco",
      "name": "Uses of glucose",
      "start": 90
    }
  ],
  "b6-repro": [
    {
      "id": "kSVKUNCDcPk",
      "name": "Sexual & asexual reproduction"
    }
  ],
  "b6-meiosis": [
    {
      "id": "nRAwve3OVp4",
      "name": "Meiosis"
    }
  ],
  "b6-dna": [
    {
      "id": "fy2F8yFxqOI",
      "name": "DNA, chromosomes & the genome"
    }
  ],
  "b6-variation": [
    {
      "id": "4PtOgToaKP8",
      "name": "Variation"
    },
    {
      "id": "3jwDl7nYBPM",
      "name": "Mutations"
    }
  ],
  "b6-geneng": [
    {
      "id": "4Wu86ACPTKY",
      "name": "Genetic engineering"
    }
  ],
  "b6-fossils": [
    {
      "id": "_AkfWlXK20A",
      "name": "Fossils & extinction"
    }
  ],
  "b6-classify": [
    {
      "id": "qRqa454ZIro",
      "name": "Classification & naming"
    }
  ],
  "b7-communities": [
    {
      "id": "IwVdrk_M1hU",
      "name": "Ecosystems & competition"
    }
  ],
  "b7-factors": [
    {
      "id": "KtsWPiG_0HM",
      "name": "Abiotic & biotic factors"
    }
  ],
  "b7-adapt": [
    {
      "id": "DycQKyb5IP4",
      "name": "Adaptations"
    }
  ],
  "b7-land": [
    {
      "id": "40o6Py7W1rs",
      "name": "Land use & deforestation"
    }
  ],
  "b7-warming": [
    {
      "id": "rqWzK_DehcY",
      "name": "Global warming"
    }
  ],
  "c5-exoendo2": [
    {
      "id": "hNNvIsQLSV8",
      "name": "Exothermic & endothermic reactions"
    }
  ],
  "c5-bonds": [
    {
      "id": "CegXaqWMyr4",
      "name": "Bond energy calculations",
      "higher": true
    }
  ],
  "c8-pure": [
    {
      "id": "X1zptKXIEfY",
      "name": "Purity & formulations"
    }
  ],
  "c8-gases": [
    {
      "id": "QH-7X5STCO4",
      "name": "Tests for gases"
    }
  ],
  "c9-today": [
    {
      "id": "DnFcyhsSVGg",
      "name": "Today’s atmosphere (0:07–1:03)",
      "start": 7
    }
  ],
  "c9-early": [
    {
      "id": "DnFcyhsSVGg",
      "name": "Evolution of the atmosphere",
      "start": 63
    }
  ],
  "c9-footprint": [
    {
      "id": "A74Sf8U3v_E",
      "name": "Carbon footprints"
    }
  ],
  "c9-pollute": [
    {
      "id": "H0Z_R6GLo9A",
      "name": "Air pollution"
    }
  ],
  "c10-waste": [
    {
      "id": "mR3GI7SXNqA",
      "name": "Waste water treatment"
    }
  ],
  "c10-lca": [
    {
      "id": "-i_Eug83uzo",
      "name": "Life cycle assessments"
    }
  ],
  "p4-atom": [
    {
      "id": "GTpo1nAZqFE",
      "name": "Atomic structure & isotopes"
    }
  ],
  "p4-model": [
    {
      "id": "Q8y4x5EElm8",
      "name": "Developing the model of the atom"
    }
  ],
  "p5-vectors": [
    {
      "id": "D0Hkd5TaaTQ",
      "name": "Scalar & vector quantities"
    },
    {
      "id": "xdrE0kP8GTM",
      "name": "Contact & Non-Contact forces"
    }
  ],
  "p5-weight": [
    {
      "id": "hSzEdvFEVq8",
      "name": "Gravity and weight (0:07–4:30)",
      "start": 7
    }
  ],
  "p5-freebody": [
    {
      "id": "Ry5-WEiTUs4",
      "name": "Resolving vectors",
      "higher": true
    }
  ],
  "p5-speed": [
    {
      "id": "NZvMXcIztuU",
      "name": "Speed, velocity & displacement"
    }
  ],
  "p5-accel": [
    {
      "id": "ysda01Y8PgE",
      "name": "Acceleration"
    }
  ],
  "p5-terminal": [
    {
      "id": "k3AYX5INJ_4",
      "name": "Terminal velocity"
    }
  ],
  "p5-newton3": [
    {
      "id": "A_Dh7EstGwU",
      "name": "Newton's 3rd law"
    }
  ],
  "p5-stopping": [
    {
      "id": "q0yjYZdTS3I",
      "name": "Stopping distances"
    }
  ],
  "p5-braking": [
    {
      "id": "q0yjYZdTS3I",
      "name": "Stopping distances"
    }
  ],
  "p5-momentum": [
    {
      "id": "mjeOuh0G-gw",
      "name": "Momentum - conservation",
      "higher": true
    },
    {
      "id": "KjFA2Zvdn6I",
      "name": "Momentum & force",
      "higher": true
    }
  ],
  "p6-emprops": [
    {
      "id": "zx0UIMA2-bA",
      "name": "Electromagnetic waves"
    }
  ],
  "p6-hazards": [
    {
      "id": "JUWfr251540",
      "name": "Microwave and infrared hazards",
      "start": 242
    },
    {
      "id": "kp8sBmEqY28",
      "name": "X-ray and gamma-ray risks",
      "start": 212
    }
  ],
  "p7-poles": [
    {
      "id": "3elpPfyHV0E",
      "name": "Magnets & magnetic fields"
    }
  ],
  "p7-fields": [
    {
      "id": "3elpPfyHV0E",
      "name": "Magnets & magnetic fields"
    },
    {
      "id": "bHLsHjRMAsU",
      "name": "Permanent & induced magnets"
    }
  ],
  "p7-electro": [
    {
      "id": "LTfP8yPAVFw",
      "name": "Electromagnetism"
    }
  ]
};
 var PRACTICAL_VIDEOS={
  "practical-1": [
    {
      "id": "SX6mow1AExI",
      "name": "Using a microscope",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-2": [
    {
      "id": "oieXYuQm_xE",
      "name": "Osmosis in plant tissue",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-3": [
    {
      "id": "akMLGbNA0gE",
      "name": "Food tests",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-4": [
    {
      "id": "8Yqbu56ImXk",
      "name": "Amylase and pH",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-5": [
    {
      "id": "id0aO_OdFwA",
      "name": "Measuring photosynthesis",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-6": [
    {
      "id": "Ws5qVXYHRnQ",
      "name": "Ruler-drop reaction time",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-7": [
    {
      "id": "RhMOCxXcDrQ",
      "name": "Sampling with quadrats",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-8": [
    {
      "id": "qIOMlwBoe_4",
      "name": "Making salts",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-9": [
    {
      "id": "tCHE_7QeRUc",
      "name": "Electrolysis practical",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-10": [
    {
      "id": "tKxcQYZ2YH8",
      "name": "Temperature changes",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-11": [
    {
      "id": "Gl6LVl7oAlU",
      "name": "Disappearing-cross method",
      "creator": "Malmesbury Education"
    },
    {
      "id": "ssa3wh3RNt0",
      "name": "Collecting-gas method",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-12": [
    {
      "id": "pnTGNAfu6GE",
      "name": "Paper chromatography",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-13": [
    {
      "id": "_UGHsbTEBvA",
      "name": "Water purification and testing",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-14": [
    {
      "id": "CpEdfQUAxZ4",
      "name": "Specific heat capacity practical",
      "creator": "Science Shorts"
    }
  ],
  "practical-15": [
    {
      "id": "m_3JrA-sDEg",
      "name": "Resistance of a wire",
      "creator": "Malmesbury Education"
    },
    {
      "id": "51mSWRfAsAw",
      "name": "Resistors in series and parallel",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-16": [
    {
      "id": "bp4T1Vqma3M",
      "name": "Testing components",
      "creator": "Science Shorts"
    }
  ],
  "practical-17": [
    {
      "id": "q4qhPs2U5S4",
      "name": "Measuring density",
      "creator": "Science Shorts"
    }
  ],
  "practical-18": [
    {
      "id": "QQCJeAqBumE",
      "name": "Force and extension practical",
      "creator": "Malmesbury Education"
    }
  ],
  "practical-19": [
    {
      "id": "i33CDBpZG9U",
      "name": "Force, mass and acceleration",
      "creator": "Science Shorts"
    }
  ],
  "practical-20": [
    {
      "id": "yFMOySAa7EM",
      "name": "Measuring waves",
      "creator": "Science Shorts"
    }
  ],
  "practical-21": [
    {
      "id": "pLXkvhTZIR4",
      "name": "Infrared radiation practical",
      "creator": "Science Shorts"
    }
  ]
};
 // A GCSE lesson with its own written Learn page shows the videos that fit it from the Year 9 to 11 lesson it used to open.
 // Each entry is [lesson id in VIDEOS, positions of the videos to show].
 var SAME={
  "b1-cells": [["cell-structures",[0]]],
  "b1-mitosis": [["mitosis",[0]]],
  "b1-osmosis": [["osmosis",[0,1]]],
  "b1-active": [["active-transport",[0]]],
  "c1-particles": [["atomic-number",[0]]],
  "c1-isotopes": [["atomic-number",[1]]],
  "c1-ptable": [["periodic-table",[0]]],
  "p1-stores": [["energy-stores",[0]]],
  "p1-conserve": [["energy-stores",[1]]],
  "p1-power": [["energy-transfer",[0]]],
  "p1-efficiency": [["energy-transfer",[1]]],
  "c2-ioniccmp": [["ionic-conduction",[0]]],
  "c2-covalent": [["molecular-melting",[0]]],
  "c3-mr": [["mass-conservation",[1]]],
  "c3-gasmass": [["mass-conservation",[0]]],
  "c4-series": [["salts-and-reactivity",[0]]],
  "c4-neutral": [["salts-and-reactivity",[1]]],
  "c4-solsalt": [["salts-and-reactivity",[1]]],
  "c4-electro": [["salt-electrolysis",[0]]],
  "c4-aqueous": [["salt-electrolysis",[1]]],
  "b2-enzymes": [["enzymes",[0]]],
  "b2-enzymes2": [["amylase-endpoint",[0]]],
  "b2-lungs": [["gas-exchange",[0,1]]],
  "b2-transpiration": [["plant-transport",[0]]],
  "b3-pathogens": [["prevention-and-medicines",[0]]],
  "b3-drugs": [["prevention-and-medicines",[1]]],
  "b3-devel": [["prevention-and-medicines",[2]]],
  "b3-vaccination": [["vaccine-memory",[0,1]]],
  "b4-photo": [["photosynthesis-limits",[0]]],
  "b4-rate": [["photosynthesis-limits",[1,2]]],
  "b4-limitht": [["photosynthesis-limits",[1]]],
  "b4-resp": [["respiration-exercise",[0]]],
  "b4-exercise": [["respiration-exercise",[1]]],
  "b5-nervous": [["reflex-response",[0]],["ruler-drop",[0]]],
  "b5-repro": [["reproductive-hormones",[0]]],
  "b5-glucose": [["glucose-control",[0,1]]],
  "b6-alleles": [["inheritance-cross",[0,1]]],
  "b6-evolution": [["selection-and-variation",[0]]],
  "c5-exoendo": [["reaction-profiles",[0]]],
  "c5-profiles": [["reaction-profiles",[0]]],
  "p2-series": [["parallel-circuits",[0,1]]],
  "p2-resistance": [["current-potential-difference",[0]]],
  "p2-components": [["current-potential-difference",[0]]],
  "p2-mains": [["domestic-electricity",[0,1]]],
  "p2-grid": [["national-grid",[0]]],
  "p3-density": [["density-and-gas-pressure",[0]]],
  "p3-gas": [["density-and-gas-pressure",[1]]],
  "p3-states": [["latent-heat",[1]]],
  "p3-latent": [["latent-heat",[0]]],
  "p4-decay": [["radiation-types",[0]]],
  "p4-halflife": [["decay-half-life",[0]]],
  "p5-dtgraph": [["motion-graphs",[0]]],
  "p5-vtgraph": [["motion-graphs",[1]]],
  "p7-motor": [["motor-effect",[0]]],
  "p7-motors": [["motor-effect",[1]]]
 };
 function forLesson(id,foundation){
  var videos=Object.hasOwn(PRACTICAL_VIDEOS,id)?PRACTICAL_VIDEOS[id]:Object.hasOwn(VIDEOS,id)?VIDEOS[id]:Object.hasOwn(CONCEPTS,id)?CONCEPTS[id]:[];
  if(!videos.length&&Object.hasOwn(SAME,id)){
   videos=[];
   SAME[id].forEach(function(pick){var source=VIDEOS[pick[0]]||[];pick[1].forEach(function(n){if(source[n])videos.push(source[n]);});});
  }
  // A video marked triple covers a part of the lesson that only Triple students are taught.
  var separate=!!(window.NarajosGcseCourse&&window.NarajosGcseCourse.isTriple());
  return videos.filter(function(video){return !(foundation&&video.higher)&&!(video.triple&&!separate);});
 }
 window.GcseLessonVideos={forLesson:forLesson};
})();
