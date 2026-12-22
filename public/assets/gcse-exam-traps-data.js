/* Exam traps for GCSE Learn lessons, keyed by the lesson's topic. The errors come from AQA's reports on
   Combined Science: Trilogy (8464); the questions are written for this site. Sources: docs/GCSE_AQA_ASSESSMENT_EVIDENCE.md */
window.GcseExamTraps = {
  "mitosis": [
    {
      "exam": "A cell copies its DNA. Its chromosomes then separate into two nuclei. Describe what happens in the final stage of the cell cycle.", "marks": 1,
      "pupil": "Two daughter cells are formed.",
      "ask": "What must be added to gain the mark?",
      "opts": ["The two cells are specialised", "The two cells are identical", "The two cells are larger", "The two cells have half the DNA"], "a": 1,
      "fb": ["Cells become specialised later, by differentiation.", null, "The new cells are smaller. They grow later.", "Each new cell has a full set of DNA."],
      "hint": "The DNA was copied and shared equally. So how do the two new cells compare with each other?",
      "why": "The answer must say that the cells are identical. ‘Two cells’ alone is not enough.",
      "write": "The cytoplasm and cell membrane divide to form two identical cells.",
      "from": "AQA report, June 2022, Biology Paper 1: many students wrote about two daughter cells, but not that they were identical."
    },
    {
      "exam": "Give one way that cell division by mitosis is important in fully grown animals.", "marks": 1,
      "ask": "Which answer gains the mark?",
      "opts": ["To help the animal grow", "To repair damaged cells", "To repair damaged tissues", "To make sperm and egg cells"], "a": 2,
      "fb": ["Read the question again. The animals are already fully grown.", "This is very close. Mitosis makes new cells. It does not repair old ones.", null, "Sperm and egg cells are not made by mitosis."],
      "hint": "Mitosis makes new cells. What can new cells do for a fully grown animal?",
      "why": "A damaged cell is not repaired. It is replaced by a new cell, and this repairs the tissue.",
      "write": "To replace cells, or to repair tissues.",
      "from": "AQA report, June 2022, Biology Paper 1: ‘growth and repair’ was not enough, and ‘repair damaged cells’ was incorrect."
    },
    {
      "exam": "Describe what happens to the chromosomes during mitosis.", "marks": 1,
      "pupil": "The chromosomes split.",
      "ask": "Which rewrite gains the mark?",
      "opts": ["One set of chromosomes is pulled to each end of the cell", "The chromosomes move to the ends of the cell and disappear", "The chromosomes break in half to make smaller chromosomes", "Mitosis happens to all of the chromosomes in the cell"], "a": 0,
      "fb": [null, "The chromosomes do not disappear. They end up in the two new nuclei.", "Chromosomes do not break in half. The copies separate.", "This repeats the question. Say what happens to the chromosomes."],
      "hint": "Each new nucleus needs a full set of chromosomes. How do the two sets get to different places?",
      "why": "‘Split’ is not clear. It could mean that the chromosomes break. Say how many sets there are, and where they go.",
      "write": "One set of chromosomes is pulled to each end of the cell. The nucleus then divides.",
      "from": "AQA report, June 2024, Biology Paper 1: ‘chromosomes splitting’ was not clear enough, and few students wrote about one set."
    }
  ],
  "ionic-conduction": [
    {
      "exam": "Why does solid sodium chloride not conduct electricity?", "marks": 1,
      "ask": "Which answer gains the mark?",
      "opts": ["It has no delocalised electrons", "It does not contain any ions", "Its ions have no charge", "Its ions are not free to move"], "a": 3,
      "fb": ["This would explain why a non-metal such as sulfur does not conduct. Sodium chloride is made of ions.", "Sodium chloride is an ionic compound, so it is made of ions.", "Ions always have a charge.", null],
      "hint": "Which charged particles are in sodium chloride? What are they unable to do in a solid?",
      "why": "Delocalised electrons carry charge in metals. In an ionic compound, the ions carry the charge, and in a solid they are held in place.",
      "write": "The ions are held in fixed positions, so they are not free to move.",
      "from": "AQA report, June 2023, Chemistry Paper 1: just over 10% of students were correct. Most wrote about delocalised electrons."
    },
    {
      "exam": "Explain why molten sodium chloride conducts electricity.", "marks": 2,
      "pupil": "When it melts, the electrons are free to move and carry charge.",
      "ask": "Which word must be changed?",
      "opts": ["Change ‘electrons’ to ‘ions’", "Change ‘electrons’ to ‘molecules’", "Change ‘melts’ to ‘freezes’", "Change ‘charge’ to ‘heat’"], "a": 0,
      "fb": [null, "Sodium chloride is not made of molecules, and molecules have no charge.", "‘Molten’ means melted, so the student is correct.", "A current is a flow of charge, so the student is correct."],
      "hint": "What are the particles in an ionic compound called?",
      "why": "Electrons carry the charge in a metal. Ions carry the charge in a molten ionic compound.",
      "write": "The ions are free to move, so they can carry charge.",
      "from": "AQA report, June 2022, Chemistry Paper 1: many students described electrons as the moving particles. 10% gained full marks."
    },
    {
      "exam": "State when sodium chloride conducts electricity.", "marks": 1,
      "ask": "Which answer gains the mark?",
      "opts": ["When it is heated", "When it is solid or molten", "When it is molten or dissolved in water", "When it is connected to a battery"], "a": 2,
      "fb": ["Warm solid sodium chloride does not conduct. What must happen to the solid?", "One of these is wrong. The ions cannot move in a solid.", null, "A battery is needed for a current, but solid sodium chloride still does not conduct."],
      "hint": "In which states are the ions free to move?",
      "why": "The ions can move only when the lattice has broken down. This happens when the solid melts or dissolves.",
      "write": "When it is molten (liquid) or dissolved in water.",
      "from": "AQA report, June 2022, Chemistry Paper 1: many students did not make it clear that it conducts only when molten or dissolved."
    }
  ],
  "national-grid": [
    {
      "exam": "Explain how step-up transformers make the National Grid more efficient.", "marks": 3,
      "pupil": "Step-up transformers increase the potential difference. This speeds up the current, so less energy is lost.",
      "ask": "Which change is needed?",
      "opts": ["Change ‘increase’ to ‘decrease’", "Change ‘speeds up’ to ‘reduces’", "Change ‘current’ to ‘resistance’", "Change ‘less’ to ‘no’"], "a": 1,
      "fb": ["A step-up transformer increases the potential difference, so the student is correct.", null, "The transformer does not change the resistance of the cables.", "Some energy is always lost from the cables."],
      "hint": "The power stays the same. If the potential difference goes up, what happens to the current?",
      "why": "A transformer does not make a current faster. For the same power, a higher potential difference means a smaller current.",
      "write": "Step-up transformers increase the potential difference. This reduces the current, so less energy is lost by heating the cables.",
      "from": "AQA report, June 2022, Physics Paper 1: some students thought that transformers speed up the current. About 10% gained all 3 marks."
    },
    {
      "exam": "The current in the transmission cables is small. Describe the effect of this.", "marks": 1,
      "ask": "Which answer gains the mark?",
      "opts": ["No energy is lost from the cables", "The electricity reaches homes more quickly", "The cables make more energy", "Less energy is lost by heating the cables"], "a": 3,
      "fb": ["This is not allowed. Some energy is always lost, even with a small current.", "A smaller current does not make the electricity arrive sooner.", "Energy cannot be made.", null],
      "hint": "What happens to a wire when there is a current in it? How does a smaller current change this?",
      "why": "A current heats the cables. A smaller current heats them less, but it still heats them a little.",
      "write": "There is less heating of the cables, so less energy is lost to the surroundings.",
      "from": "AQA mark scheme, June 2022, Physics Paper 1: ‘no energy loss’ was not allowed."
    },
    {
      "exam": "The National Grid is an efficient way to transfer energy. What does ‘efficient’ mean?", "marks": 1,
      "ask": "Which answer is correct?",
      "opts": ["Energy is transferred quickly", "Energy is transferred cheaply", "Only a small proportion of the energy is wasted", "A large amount of energy is transferred"], "a": 2,
      "fb": ["This describes power, not efficiency.", "Cost is not part of the meaning in physics.", null, "A large transfer could still waste a lot of energy."],
      "hint": "Efficiency compares the useful energy output with the total energy input.",
      "why": "In everyday life, ‘efficient’ can mean fast. In physics, it means that little energy is wasted.",
      "write": "Most of the energy is transferred usefully, and only a small proportion is wasted.",
      "from": "AQA report, June 2022, Physics Paper 1: some students thought that efficiency means how fast something is delivered."
    }
  ]
};
