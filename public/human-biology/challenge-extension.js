/* Original supplementary questions mapped to OCR Human Biology specification v8 (October 2026).
   Exam-unit subject knowledge only: no official question text or coursework support.
   Keep this file loaded after challenge-bank.js and before challenge.js. */
(function(){
"use strict";
var bank=window.KeystoneHumanChallenges;
if(!bank||!Array.isArray(bank.questions))return;
var additions=[
  {
    "id": "f170-tissue-hierarchy",
    "unit": "f170",
    "area": 1,
    "section": "1.2.1",
    "type": "order",
    "level": "core",
    "stem": "Arrange these levels of organisation from smallest to largest.",
    "items": [
      "Cell",
      "Tissue",
      "Organ",
      "Organ system"
    ],
    "model": "Cell → tissue → organ → organ system.",
    "explain": "Cells form tissues; different tissues work together within an organ, and organs cooperate in systems.",
    "misconception": "An organ contains several tissue types, so a tissue and an organ are not interchangeable.",
    "hintCue": "Start with an individual living cell; which level contains several different tissues?"
  },
  {
    "id": "f170-physiology-function",
    "unit": "f170",
    "area": 2,
    "section": "2.1.1",
    "type": "single",
    "level": "core",
    "stem": "Which of these is a study of physiology, not anatomy?",
    "options": ["Measuring breathing rate during exercise","Naming the chambers of a dissected heart","Finding the pancreas in a dissected body","Describing the shape of a vertebra"],
    "correct": 0,
    "model": "Measuring breathing rate during exercise",
    "explain": "Physiology concerns how living systems function and respond; anatomy describes their structures and locations.",
    "misconception": "Naming or locating a structure does not in itself show how that structure functions.",
    "hintCue": "Choose an investigation of a changing bodily function, rather than a description of structure."
  },
  {
    "id": "f171-skin-barrier",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "type": "single",
    "level": "core",
    "stem": "How does intact skin contribute to innate immunity?",
    "options": [
      "It forms a physical barrier to pathogen entry",
      "It produces a unique antibody to each new infection",
      "It makes memory B cells that remember each pathogen",
      "It engulfs pathogens by phagocytosis"
    ],
    "correct": 0,
    "model": "It forms a physical barrier to pathogen entry.",
    "explain": "Intact skin is a first-line physical defence, part of the innate immune system.",
    "misconception": "The skin does not make antibodies.",
    "hintCue": "Consider whether intact skin must recognise a particular antigen before protecting the body."
  },
  {
    "id": "f171-phagocytosis-sequence",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "type": "order",
    "level": "apply",
    "stem": "Put these simplified stages of phagocytosis in order.",
    "items": [
      "Phagocyte encounters and recognises a bacterium",
      "Phagocyte engulfs the bacterium in a vesicle",
      "The vesicle fuses with a lysosome",
      "Lysosomal enzymes break down the engulfed material"
    ],
    "model": "Recognition → engulfment → fusion with lysosome → digestion.",
    "explain": "Neutrophils and macrophages can engulf pathogens and digest material within intracellular compartments.",
    "misconception": "Antibodies do not engulf bacteria. Phagocytes do.",
    "hintCue": "Identify the step that brings the pathogen inside the cell before enzymes can digest it."
  },
  {
    "id": "f171-mast-cell-histamine",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "type": "single",
    "level": "core",
    "stem": "Which immune cell can release histamine during an allergic response?",
    "options": [
      "Mast cell",
      "Plasma cell",
      "Cytotoxic T cell",
      "Memory B cell"
    ],
    "correct": 0,
    "model": "Mast cell",
    "explain": "Activated mast cells release histamine and other mediators that contribute to local inflammation and allergy symptoms.",
    "misconception": "Plasma cells make antibodies. They do not release histamine.",
    "hintCue": "Think of the granule-containing cells found in tissues that contribute to immediate allergic reactions."
  },
  {
    "id": "f171-immune-cell-roles",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "type": "match",
    "level": "apply",
    "stem": "Match each immune cell to its principal role.",
    "pairs": [
      [
        "Plasma cell",
        "Secretes antibodies"
      ],
      [
        "Helper T cell",
        "Coordinates aspects of the adaptive response"
      ],
      [
        "Neutrophil",
        "Can engulf and destroy microbes"
      ],
      [
        "Cytotoxic T cell",
        "Can kill infected body cells"
      ]
    ],
    "model": "Plasma cell → antibodies; helper T cell → coordination; neutrophil → phagocytosis; cytotoxic T cell → killing infected cells.",
    "explain": "Different immune cells make complementary contributions to specific and non-specific defences.",
    "misconception": "Antibodies are secreted by plasma cells, not by cytotoxic T cells.",
    "hintCue": "Separate the cell that secretes immunoglobulins from the one that directly kills infected cells."
  },
  {
    "id": "f171-antigen-antibody-complex",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "type": "multi",
    "level": "apply",
    "stem": "Which TWO statements about antigen–antibody complexes are correct?",
    "options": [
      "They form through binding to specific antigen features",
      "They can help identify targets for immune clearance",
      "They are made when an antigen changes into an antibody",
      "They require red blood cells to manufacture antibodies"
    ],
    "correct": [
      0,
      1
    ],
    "model": "Specific binding; complexes can aid immune clearance.",
    "explain": "Antibodies bind specific antigenic sites; the resulting complexes can neutralise targets or help other immune mechanisms remove them.",
    "misconception": "An antigen does not turn into an antibody.",
    "hintCue": "What recognises a particular part of an antigen, and how might that help other immune cells?"
  },
  {
    "id": "f171-autoimmunity",
    "unit": "f171",
    "area": 3,
    "section": "3.2.1",
    "type": "single",
    "level": "core",
    "stem": "What happens in an autoimmune disease?",
    "options": [
      "An immune response targets the body's own tissues",
      "Harmless substances in the environment trigger an immune response",
      "The body fails to make antibodies after an infection or vaccine",
      "The body gains antibodies from its mother or from an injection"
    ],
    "correct": 0,
    "model": "The immune response mistakenly targets self tissues.",
    "explain": "Autoimmunity involves inappropriate immune responses against components of the person's own body.",
    "misconception": "An immunodeficiency is a weak immune system. It is not an attack on the body’s own cells.",
    "hintCue": "Whose tissues are affected by the immune response in this condition?"
  },
  {
    "id": "f171-immune-dysfunction-match",
    "unit": "f171",
    "area": 3,
    "section": "3.2.1",
    "type": "match",
    "level": "apply",
    "stem": "Match each description to the immune-system concept.",
    "pairs": [
      [
        "Inherited defect causing poor immune defence",
        "Primary immunodeficiency"
      ],
      [
        "HIV-associated weakening of immune defence",
        "Acquired immunodeficiency"
      ],
      [
        "Immune attack on healthy self tissue",
        "Autoimmune disease"
      ],
      [
        "Immune attack on transplanted donor tissue",
        "Transplant rejection"
      ]
    ],
    "model": "Primary → inherited defect; acquired → develops later; autoimmune → self tissue; rejection → donor tissue.",
    "explain": "Problems with immune function can involve insufficient defence or an inappropriate immune response against particular targets.",
    "misconception": "In an autoimmune disease, the immune system is active, but it attacks the wrong target.",
    "hintCue": "Ask whether the issue is too little defence, a response against self, or recognition of donor tissue."
  },
  {
    "id": "f171-allergy-sequence",
    "unit": "f171",
    "area": 3,
    "section": "3.2.1",
    "type": "order",
    "level": "apply",
    "stem": "Put this simplified immediate allergic reaction in the correct order.",
    "items": [
      "An allergen binds and cross-links IgE on sensitised mast cells",
      "Mast cells release histamine and other mediators",
      "Nearby blood vessels become more permeable",
      "Swelling and other inflammatory symptoms can develop"
    ],
    "model": "Allergen cross-links surface IgE → mediator release → vascular effects → symptoms.",
    "explain": "An immediate IgE-mediated allergic reaction can trigger mast-cell degranulation and local inflammatory effects.",
    "misconception": "Histamine is released after mast-cell activation, not before antigen recognition.",
    "hintCue": "Begin with an encounter with the allergen, and follow the effects of released mediators."
  },
  {
    "id": "f171-transplant-immunosuppression",
    "unit": "f171",
    "area": 3,
    "section": "3.2.1",
    "type": "written",
    "level": "apply",
    "stem": "Explain why immunosuppressant medicines can help after an organ transplant but also create a new health risk.",
    "markPoints": [
      "Reduced immune activation can lower the risk of immune rejection of donor tissue.",
      "Suppressing immune defence can increase susceptibility to infection (and may have other adverse effects)."
    ],
    "model": "They reduce the response against the donor organ but can also weaken protection against infections.",
    "explain": "The same reduction in immune activity can protect a graft while impairing the body's responses to pathogens.",
    "misconception": "Preventing rejection does not make a transplanted organ genetically identical to the recipient.",
    "hintCue": "Think about the wanted effect on the donor organ and the unwanted effect on responses to microbes."
  },
  {
    "id": "f171-vaccine-types",
    "unit": "f171",
    "area": 3,
    "section": "3.2.2",
    "type": "match",
    "level": "core",
    "stem": "Match each vaccine type to what it introduces or delivers.",
    "pairs": [
      [
        "Inactivated vaccine",
        "A killed pathogen that cannot replicate"
      ],
      [
        "mRNA vaccine",
        "Instructions for cells to make a selected antigen"
      ],
      [
        "Toxoid vaccine",
        "An inactivated toxin used as an antigen"
      ],
      [
        "Viral-vector vaccine",
        "A modified viral carrier of genetic instructions"
      ]
    ],
    "model": "Inactivated → non-replicating killed pathogen; mRNA → instructions; toxoid → inactivated toxin; viral vector → genetic carrier.",
    "explain": "Vaccines differ in how they present antigen or instructions for antigen production; they are not all live pathogens.",
    "misconception": "A toxoid vaccine uses an inactivated toxin, not a live toxin producing disease.",
    "hintCue": "Separate delivering an antigen from providing genetic instructions for the recipient's cells to make one."
  },
  {
    "id": "f171-vaccine-mrna",
    "unit": "f171",
    "area": 3,
    "section": "3.2.2",
    "type": "single",
    "level": "apply",
    "stem": "What does the mRNA in an mRNA vaccine do?",
    "options": [
      "It tells cells how to make an antigen.",
      "It gives the body ready-made antibodies.",
      "It puts weakened pathogens into the body.",
      "It changes the DNA in the person’s cells."
    ],
    "correct": 0,
    "model": "It tells cells how to make an antigen.",
    "explain": "Ribosomes in the cell use the mRNA to make the antigen. The immune system then responds to it.",
    "misconception": "The mRNA does not change a person’s DNA.",
    "hintCue": "What do ribosomes do with mRNA?"
  },
  {
    "id": "f171-vaccine-live",
    "unit": "f171",
    "area": 3,
    "section": "3.2.2",
    "type": "written",
    "level": "apply",
    "stem": "Outline one potential benefit and one limitation of using a live attenuated vaccine.",
    "markPoints": [
      "A weakened replicating organism can provoke a broad, often strong immune response.",
      "It may be unsuitable in some severely immunocompromised individuals because even a weakened organism can cause disease."
    ],
    "model": "Live attenuated vaccines can generate robust immune responses, but may present a risk for some people with impaired immune defence.",
    "explain": "Vaccine choice depends on the biological characteristics of the formulation and the recipient's circumstances.",
    "misconception": "Attenuated does not mean incapable of replication, and an effective vaccine is not necessarily appropriate for everyone.",
    "hintCue": "Consider how limited replication affects both immune stimulation and potential risk."
  },
  {
    "id": "f171-palliative-care-goal",
    "unit": "f171",
    "area": 2,
    "section": "2.2",
    "type": "single",
    "level": "core",
    "stem": "Which statement best describes the purpose of palliative care?",
    "options": [
      "Improve quality of life by relieving distressing symptoms",
      "Slow the disease until it is cured",
      "Treat the physical symptoms but not emotional needs",
      "Provide care once all other treatments have failed"
    ],
    "correct": 0,
    "model": "Improve quality of life and relieve suffering.",
    "explain": "Palliative care can manage symptoms and support quality of life alongside other appropriate care, not solely at the very end of life.",
    "misconception": "Palliative care does not mean that all other treatment stops.",
    "hintCue": "Distinguish control of symptoms and distress from removal of the disease's underlying cause."
  },
  {
    "id": "f171-diagnostic-methods",
    "unit": "f171",
    "area": 4,
    "section": "4.1",
    "type": "match",
    "level": "core",
    "stem": "Match each examination technique to what the clinician does.",
    "pairs": [
      [
        "Auscultation",
        "Listens to internal sounds using a stethoscope"
      ],
      [
        "Palpation",
        "Feels structures using the hands"
      ],
      [
        "Percussion",
        "Taps the body and assesses the resulting sound"
      ],
      [
        "Inspection",
        "Observes visible features or movements"
      ]
    ],
    "model": "Auscultation → listen; palpation → feel; percussion → tap and listen; inspection → observe.",
    "explain": "Physical examination combines different techniques to collect evidence before further investigations.",
    "misconception": "Auscultation uses sound; palpation relies on touch.",
    "hintCue": "Start with the terms you can connect to listening and touching."
  },
  {
    "id": "f171-monitoring-repeats",
    "unit": "f171",
    "area": 4,
    "section": "4.2.2",
    "type": "single",
    "level": "apply",
    "stem": "A patient has a chronic condition. Why are measurements repeated under similar conditions?",
    "options": [
      "To see how the condition changes over time",
      "To check that the condition has been cured",
      "To find one reading that is the true value",
      "To replace questions about symptoms"
    ],
    "correct": 0,
    "model": "To see how the condition changes over time",
    "explain": "If the conditions are the same, a change in the results probably comes from the patient.",
    "misconception": "Results do not need to be the same each time. Look for a pattern.",
    "hintCue": "A chronic condition lasts for a long time. What can happen to it?"
  },
  {
    "id": "f171-pkd-physiology",
    "unit": "f171",
    "area": 1,
    "section": "1.2.1",
    "type": "single",
    "level": "apply",
    "stem": "Polycystic kidney disease damages the kidneys over time. Which function becomes weaker?",
    "options": ["Removing urea from the blood","Digesting food in the small intestine","Moving air into and out of the lungs","Making antibodies against pathogens"],
    "correct": 0,
    "model": "Removing urea from the blood",
    "explain": "Healthy kidneys filter the blood. They remove urea and control the balance of water and salt.",
    "misconception": "The kidneys do not digest food, and they do not move air.",
    "hintCue": "What normally passes through the kidneys, and how do they help maintain the internal environment?",
    "samAligned": false
  },
  {
    "id": "f171-malaria-anaemia",
    "unit": "f171",
    "area": 1,
    "section": "1.3.2",
    "type": "written",
    "level": "apply",
    "stem": "Explain why malaria can lead to anaemia and reduced oxygen transport.",
    "markPoints": [
      "Malaria parasites infect red blood cells, which are damaged or destroyed during infection.",
      "Loss of red blood cells or haemoglobin reduces the blood's capacity to transport oxygen."
    ],
    "model": "Malaria can destroy infected erythrocytes; reduced red-cell mass decreases oxygen-carrying capacity.",
    "explain": "Connect the pathogen's effect on a particular blood cell to the physiological consequence, rather than listing symptoms.",
    "misconception": "In anaemia, there is enough oxygen in the air. The blood carries too little of it.",
    "hintCue": "Identify which blood cells Plasmodium infects and what those cells normally transport.",
    "samAligned": false
  },
  {
    "id": "f171-vaccination-prevention",
    "unit": "f171",
    "area": 2,
    "section": "2.3",
    "type": "single",
    "level": "core",
    "stem": "Why is vaccination a preventative treatment?",
    "options": [
      "It gives immunity before an infection.",
      "It treats the symptoms of an infection.",
      "It kills pathogens that are already in the body.",
      "It repairs organs that a disease has damaged."
    ],
    "correct": 0,
    "model": "It gives immunity before an infection.",
    "explain": "The immune system makes memory cells after a vaccine. They are ready before the pathogen enters.",
    "misconception": "A vaccine does not cure an infection that a person already has.",
    "hintCue": "Is a vaccine given before or after an infection?",
    "samAligned": false
  },
  {
    "id": "f171-wearable-records",
    "unit": "f171",
    "area": 5,
    "section": "5.1.1",
    "type": "multi",
    "level": "apply",
    "stem": "Which TWO statements about health data from wearable devices are defensible?",
    "options": [
      "Repeated readings may reveal patterns over time",
      "Privacy and the accuracy of measurements need consideration",
      "Every device provides a clinically definitive diagnosis",
      "A correlation in device data proves what caused a symptom"
    ],
    "correct": [
      0,
      1
    ],
    "model": "Trends can be informative; data quality and confidentiality matter.",
    "explain": "Wearables may provide useful longitudinal observations, but readings need interpretation and responsible data handling.",
    "misconception": "Consumer measurements are not automatically diagnostic, and correlations alone do not establish causation.",
    "hintCue": "Distinguish useful repeated observations from certainty about diagnosis or cause.",
    "samAligned": false
  },
  {
    "id": "f171-analytics-process",
    "unit": "f171",
    "area": 5,
    "section": "5.1.2",
    "type": "order",
    "level": "apply",
    "assessmentRevision": 1,
    "stem": "A hospital wants to know why patients miss appointments. Put the stages of the process of analytics in order.",
    "items": [
      "Data collection: record who missed an appointment",
      "Interpretation: work out what each code in the records means",
      "Reporting: set out the records in a clear table",
      "Extraction: take out the records for the last year",
      "Transformation: put all of the dates into the same format",
      "Analysis: look for a pattern in the missed appointments"
    ],
    "model": "Data collection → interpretation → reporting → extraction → transformation → analysis.",
    "explain": "Give the six stages in this order in the exam. The data are interpreted and reported before they are extracted.",
    "misconception": "Extraction does not come straight after data collection. Interpretation and reporting come first.",
    "hintCue": "Start with the stage that gathers raw data. Finish with the stage that finds patterns.",
    "samAligned": false
  },
  {
    "id": "f171-research-designs",
    "unit": "f171",
    "area": 5,
    "section": "5.2",
    "type": "match",
    "level": "core",
    "stem": "Match each research design to its defining feature.",
    "pairs": [
      [
        "Randomised controlled trial",
        "Participants are assigned to comparison groups by chance"
      ],
      [
        "Cohort study",
        "Groups are followed over time to compare outcomes"
      ],
      [
        "Case–control study",
        "People with and without an outcome are compared for past exposures"
      ],
      [
        "Epidemiological research",
        "Patterns and determinants of health in populations are investigated"
      ]
    ],
    "model": "RCT → random allocation; cohort → follow-up; case–control → compare prior exposures; epidemiology → population patterns.",
    "explain": "Research methodology determines the kinds of comparisons and conclusions that are possible.",
    "misconception": "Observational cohort and case–control studies do not randomly allocate exposure in the way an RCT allocates treatments.",
    "hintCue": "Ask which design allocates groups by chance and which begins with people who already have the outcome.",
    "samAligned": false
  },
  {
    "id": "f171-chronic-asthma-monitor",
    "unit": "f171",
    "area": 4,
    "section": "4.2.1",
    "type": "single",
    "level": "apply",
    "stem": "Why does an asthma clinic measure a patient’s breathing at every visit?",
    "options": [
      "To see if the treatment controls the asthma",
      "To check that every reading is the same",
      "To show that the asthma has been cured",
      "To find out which other person gave them asthma"
    ],
    "correct": 0,
    "model": "To see if the treatment controls the asthma",
    "explain": "Asthma changes over time. Results from several visits show if it is getting better or worse.",
    "misconception": "One reading does not show if asthma is under control.",
    "hintCue": "What can several results show that one result cannot?",
    "samAligned": false
  },
  {
    "id": "f171-tb-transmission",
    "unit": "f171",
    "area": 1,
    "section": "1.3.1",
    "type": "single",
    "level": "core",
    "stem": "How does TB of the lungs usually spread?",
    "options": [
      "By breathing in droplets from a cough",
      "By a bite from an infected tick",
      "By eating food that contains tapeworm eggs",
      "By shaking hands with an infected person"
    ],
    "correct": 0,
    "model": "By breathing in droplets from a cough",
    "explain": "The bacteria leave the lungs in tiny droplets when a person coughs. Another person can breathe them in.",
    "misconception": "Each pathogen spreads in its own way. Ticks do not spread TB.",
    "hintCue": "Which organ is infected? How could the bacteria leave it?",
    "samAligned": false
  },
  {
    "id": "case-follow-up-response",
    "section": "5.2",
    "area": 5,
    "type": "written",
    "level": "stretch",
    "marks": 6,
    "caseTitle": "Did reminders make a difference?",
    "stem": "Two clinics tried different ways of booking follow-ups. Analyse whether the figures support the claim that reminders improved attendance.",
    "evidenceTable": {
      "caption": "Fictional booking data",
      "columns": [
        "Clinic",
        "Patients invited",
        "Attended"
      ],
      "rows": [
        [
          "A · reminder text",
          "80",
          "64"
        ],
        [
          "B · no reminder",
          "50",
          "35"
        ]
      ]
    },
    "markPoints": [
      "Attendance was 64/80 = 80% at clinic A (reminder text) and 35/50 = 70% at clinic B (no reminder).",
      "The reminder clinic's attendance was 10 percentage points higher, which is consistent with a benefit.",
      "The clinics may differ in other ways, such as appointment times or transport access, which could explain part of the difference.",
      "With groups of 80 and 50, part of a 10-point difference could be due to chance.",
      "A fairer comparison allocates reminder or no reminder within the same clinic, ideally at random.",
      "Follow-up should be recorded over the same period using the same definition of attendance."
    ],
    "model": "Attendance was 80% at clinic A and 70% at clinic B, so the reminder clinic was 10 percentage points higher. This is consistent with a benefit, but the comparison also changes the clinic. Easier transport or more convenient appointments at clinic A could explain part of the difference.\n\nComparing people randomly allocated to reminder and no-reminder groups within the same clinic would give better evidence about the effect of reminders.",
    "explain": "Compare proportions because the groups differ in size. Then explain exactly what else differs and why it matters.",
    "misconception": "A higher percentage in a different clinic is evidence of an association. Other differences between clinics can contribute.",
    "hints": [
      "Divide the number who attended by the number invited for each clinic.",
      "What changed at the same time as the reminders?"
    ],
    "levelsNote": "Compare both groups, qualify the inference and suggest a design that addresses a named limitation.",
    "unit": "f171",
    "samAligned": false
  },
  {
    "id": "case-analytics-missing-records",
    "section": "5.1.2",
    "area": 5,
    "type": "written",
    "level": "stretch",
    "marks": 6,
    "caseTitle": "When a blank changes the conclusion",
    "stem": "A service compares equipment returns at two sites. The draft report says Site B performs worse because its spreadsheet shows only 28 returns. Analyse the report's conclusion.",
    "evidenceTable": {
      "caption": "Fictional equipment-loan records",
      "columns": [
        "Site",
        "Confirmed returned",
        "Confirmed outstanding",
        "Unknown status"
      ],
      "rows": [
        [
          "A",
          "36",
          "12",
          "2"
        ],
        [
          "B",
          "28",
          "7",
          "15"
        ]
      ]
    },
    "markPoints": [
      "Both sites have 50 loans; confirmed returns are 36/50 (72%) at A and 28/50 (56%) at B.",
      "Site B has 15 records with unknown status, compared with 2 at site A.",
      "Counting every unknown record as outstanding could understate the true return rate, especially at B.",
      "B could have anywhere from 28 to 43 returns, so the ranking of the sites could change.",
      "The unknown records should be checked against original records using the same rules at both sites.",
      "Until they are checked, unknowns should stay visible or be reported as a range, not as a single figure."
    ],
    "model": "Site A has 36 confirmed returns and Site B has 28, out of 50 loans each. However, B also has 15 unknown records and A only two. If ten of B's unknown records were confirmed as returned, B's total would rise to 38 and the comparison could change.\n\nI would verify the missing records in both sites using the same rules and report unresolved cases separately.",
    "explain": "A missing value should stay visible. Check how it could alter the comparison before ranking the sites.",
    "misconception": "An empty field cannot be interpreted as a confirmed non-return.",
    "hints": [
      "Compare the number of unknowns as well as the confirmed returns.",
      "Could the conclusion change if some of B's unknown loans were returned?"
    ],
    "levelsNote": "Use the figures to explain the direction of the possible error and what to do about it.",
    "unit": "f171",
    "samAligned": false
  },
  {
    "id": "case-sharing-service-data",
    "section": "5.3",
    "area": 5,
    "type": "written",
    "level": "stretch",
    "marks": 9,
    "caseTitle": "Sharing a service summary",
    "stem": "A fictional community service wants to publish a report about missed appointments. One option gives counts for each age band and location. Another shares a record for each visit with a code, exact age, and date. Discuss what the service should publish to help explain patterns while protecting privacy.",
    "markPoints": [
      "Grouped counts by age band and location show broad patterns with fewer identifying details.",
      "Very small groups, such as one or two visits, can still make individuals easier to recognise.",
      "Coded visit records allow more detailed analysis of the causes of missed appointments.",
      "Exact age, date and location can combine with other information to identify a person even when names are removed.",
      "Combining small groups reduces the risk of identification.",
      "Detailed records should be restricted to authorised staff with a defined need, sharing only the fields required.",
      "The purpose is to explain overall patterns, so aggregated data may be enough to meet it.",
      "A justified recommendation weighs the benefit of detail against the privacy risk and states the safeguards."
    ],
    "model": "I would publish grouped counts because the purpose is to explain overall patterns in attendance. Local counts can still disclose information where a group contains only one or two visits, so I would combine small groups and explain how the figures were prepared.\n\nCoded visit records could help an authorised team check causes in more detail, but exact dates and ages could be combined with other information to work out who attended. Restrict those records to staff with a defined need and share only the fields required for that analysis.",
    "explain": "Tie the recommendation to the intended audience, the required detail and the possibility of identifying someone from several fields together.",
    "misconception": "Replacing a name with a code does not always prevent identification.",
    "hints": [
      "Which figures does the public need to see to understand the trend?",
      "What happens when several precise details can be matched?"
    ],
    "levelsNote": "Weigh the usefulness of both options and justify the level of detail the public needs.",
    "unit": "f171",
    "samAligned": false
  },
  {
    "id": "health-missing-status",
    "hintCue": "An unknown reading is not a measured value. How many measurements actually contribute to the mean?",
    "section": "5.1.2",
    "area": 5,
    "type": "single",
    "level": "apply",
    "stem": "In the table one reading is marked unknown. A pupil replaces it with zero before finding a mean. What should they do instead?",
    "evidenceTable": {
      "caption": "Fictional sensor readings",
      "columns": [
        "Record",
        "Reading"
      ],
      "rows": [
        [
          "A",
          "17"
        ],
        [
          "B",
          "Unknown"
        ],
        [
          "C",
          "19"
        ]
      ]
    },
    "options": [
      "Flag the missing reading and state how many values any mean uses",
      "Estimate it from the same person’s previous visit and count it as observed",
      "Divide the total of observed readings by the number of scheduled readings",
      "Omit it from the calculation but report the mean as if all readings were taken"
    ],
    "correct": 0,
    "model": "Check the source and keep unknowns visible. The mean of the two known readings is 18.",
    "explain": "An unknown is not a measured zero. Give the number of observations used in any mean.",
    "misconception": "Replacing a blank by zero gives it a value without evidence.",
    "unit": "f171",
    "samAligned": false,
    "assessmentRevision": 1,
    "optionFeedback": [
      null,
      "A previous reading is a different observation. It cannot be counted as a new measurement.",
      "Divide by the number of readings actually included. A scheduled but unobserved measurement contributes neither a value nor a count.",
      "Report the number actually measured so the reader can judge the completeness of the comparison."
    ]
  }
];
additions.push(...[
  {
    "id": "visual-f170-airway-goblet",
    "hintCue": "Which of these cell types has cilia on its surface?",
    "unit": "f170",
    "area": 1,
    "section": "1.2.2",
    "stem": "The mucus in this airway traps dust and pathogens. The cells below it move the mucus in the direction of the arrow, towards the throat.\n\nWhich type of cell lines this airway?",
    "model": "Ciliated epithelial cell",
    "explain": "Ciliated epithelial cells line the airway. Their cilia beat to move the mucus, with the trapped dust and pathogens, towards the throat.",
    "misconception": "A lining cell that moves mucus has cilia. Flat and cube-shaped cells do not.",
    "level": "apply",
    "samAligned": false,
    "type": "diagram",
    "options": [
      "Ciliated epithelial cell",
      "Squamous epithelial cell",
      "Cuboidal epithelial cell",
      "Smooth muscle cell"
    ],
    "correct": 0,
    "figure": "practice-airway-labelled"
  },
  {
    "id": "visual-f170-airway-alveolus",
    "hintCue": "Think about how the thickness of a barrier affects the distance oxygen must diffuse.",
    "unit": "f170",
    "area": 1,
    "section": "1.2.2",
    "stem": "The airway lining is replaced in a teaching model by one layer of flat cells without cilia. Which adaptation for gas exchange does this add?",
    "model": "A short diffusion distance",
    "explain": "Very thin squamous epithelium shortens the route across the barrier.",
    "misconception": "Gas exchange depends on diffusion. Cilia have a different role in conducting airways.",
    "level": "apply",
    "samAligned": false,
    "type": "single",
    "options": [
      "An increased airway diameter",
      "A short diffusion distance",
      "A greater rate of mucus secretion",
      "More active transport of oxygen"
    ],
    "correct": 1
  },
  {
    "id": "visual-f170-airway-block",
    "hintCue": "Consider how the airway surface normally clears inhaled material and which part is affected by reduced beating.",
    "unit": "f170",
    "area": 1,
    "section": "1.2.2",
    "stem": "An air pollutant reduces ciliary beating. Explain why inhaled particles may build up near the airway lining.",
    "model": "Particles are trapped in mucus. Reduced ciliary movement slows transport of mucus towards the throat.",
    "explain": "Link the changed cell activity to movement of the material above the cell.",
    "misconception": "Mucus can still be produced when ciliary beating slows.",
    "level": "apply",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "Particles are trapped in mucus.",
      "Reduced ciliary movement slows transport of mucus towards the throat."
    ],
    "figure": "practice-airway"
  },
  {
    "id": "visual-f170-airway-cause",
    "hintCue": "Think about how a particle enters the airway and what must happen before it can be removed.",
    "unit": "f170",
    "area": 1,
    "section": "1.2.2",
    "stem": "Order the steps that remove a particle from a conducting airway.",
    "model": "Inhale a particle → Trap the particle in mucus → Move the mucus towards the throat by ciliary beating",
    "explain": "Trapping and moving are separate processes.",
    "misconception": "Cilia do not directly bind and carry each particle.",
    "level": "apply",
    "samAligned": false,
    "type": "order",
    "items": [
      "Inhale a particle",
      "Trap the particle in mucus",
      "Move the mucus towards the throat by ciliary beating"
    ]
  },
  {
    "id": "visual-f170-volume-pressure",
    "hintCue": "Consider how an increase in chest volume affects lung pressure relative to atmospheric pressure.",
    "unit": "f170",
    "area": 2,
    "section": "2.2.2",
    "stem": "The model shows the diaphragm in a flatter position. What starts air moving into the lungs?",
    "model": "Pressure in the lungs temporarily falls below pressure outside",
    "explain": "A larger chest volume lowers pressure in the lungs. The pressure difference draws air in.",
    "misconception": "A muscle changes chest volume. The resulting pressure difference moves the air.",
    "level": "apply",
    "samAligned": false,
    "type": "diagram",
    "options": [
      "Pressure in the lungs temporarily falls below pressure outside",
      "Atmospheric pressure falls below pressure in the lungs",
      "The diaphragm pushes air straight down the airway",
      "Lung pressure rises as chest volume increases"
    ],
    "correct": 0,
    "figure": "practice-breath-in"
  },
  {
    "id": "visual-f170-quiet-expiration","figure":"practice-breath-out",
    "hintCue": "Consider the state of the breathing muscles and how a change in chest volume affects pressure.",
    "unit": "f170",
    "area": 2,
    "section": "2.2.2",
    "stem": "Put the changes during quiet expiration in order.",
    "model": "The diaphragm relaxes → The chest volume decreases → Lung pressure rises above atmospheric pressure → Air flows out",
    "explain": "Quiet expiration follows relaxation and elastic recoil.",
    "misconception": "An increase in lung pressure follows the decrease in volume.",
    "level": "apply",
    "samAligned": false,
    "type": "order",
    "items": [
      "The diaphragm relaxes",
      "The chest volume decreases",
      "Lung pressure rises above atmospheric pressure",
      "Air flows out"
    ]
  },
  {
    "id": "visual-f170-minute-ventilation",
    "hintCue": "Combine the volume per breath with the number of breaths per minute; check that breaths cancel from the units.",
    "unit": "f170",
    "area": 2,
    "section": "2.2.2",
    "stem": "After a short activity, a person breathes 16 times per minute and takes in an average of 0.45 dm³ per breath. Calculate the volume of air breathed in per minute.",
    "model": "7.2 dm³/min",
    "explain": "Multiply 16 breaths per minute by 0.45 dm³ per breath.",
    "misconception": "The rate is based on a minute. A tidal volume is the volume for one breath.",
    "level": "apply",
    "samAligned": false,
    "type": "number",
    "correct": 7.2,
    "answerUnit": "dm³/min",
    "tolerance": 0.01
  },
  {
    "id": "visual-f170-volume-effort",
    "hintCue": "Trace the consequences of a smaller movement through chest volume, pressure difference and airflow.",
    "unit": "f170",
    "area": 2,
    "section": "2.2.2",
    "stem": "A person has reduced movement of the diaphragm. Explain why their depth of inspiration may be reduced.",
    "model": "A smaller change in diaphragm position gives a smaller increase in thoracic volume. The pressure difference driving airflow into the lungs is smaller.",
    "explain": "Follow each link from muscle movement to volume, pressure, and flow.",
    "misconception": "Inhalation is explained by a pressure difference, not a separate suction action of the diaphragm.",
    "level": "apply",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "A smaller change in diaphragm position gives a smaller increase in thoracic volume.",
      "The pressure difference driving airflow into the lungs is smaller."
    ]
  },
  {
    "id": "visual-f171-cuff-systolic",
    "hintCue": "Systolic pressure is associated with ventricular contraction; compare it with pressure during relaxation.",
    "unit": "f171",
    "area": 4,
    "section": "4.1",
    "stem": "The monitor shows 124/78. Which statement identifies the upper value?",
    "model": "124 mmHg is systolic pressure",
    "explain": "The systolic reading is the higher arterial pressure between the displayed values.",
    "misconception": "Pulse rate and arterial pressure measure different things.",
    "level": "apply",
    "samAligned": false,
    "type": "diagram",
    "options": [
      "124 mmHg is systolic pressure",
      "124 mmHg is diastolic pressure",
      "124 is pulse rate in beats per minute",
      "124 is the difference between the two pressures"
    ],
    "correct": 0,
    "figure": "practice-cuff"
  },
  {
    "id": "visual-f171-cuff-supported",
    "hintCue": "Which measurement conditions could change the pressure reading without a change in the person’s resting blood pressure?",
    "unit": "f171",
    "area": 4,
    "section": "4.1",
    "stem": "Two blood pressure readings are to be compared. Which change makes the comparison fairer?",
    "model": "Hold the arm at heart level for both readings",
    "explain": "Standardise the measurement conditions, including arm position.",
    "misconception": "A difference can come from procedure rather than a physiological change.",
    "level": "apply",
    "samAligned": false,
    "type": "single",
    "options": [
      "Record one after exercise and one after rest",
      "Hold the arm at heart level for both readings",
      "Use the left arm once and the right arm once",
      "Take the second reading while the person is speaking"
    ],
    "correct": 1
  },
  {
    "id": "visual-f171-pressure-range",
    "hintCue": "The range describes the spread between the highest and lowest readings, not their average.",
    "unit": "f171",
    "area": 4,
    "section": "4.2.2",
    "stem": "Three systolic readings taken under the same conditions are 125, 121 and 128 mmHg. Calculate the range.",
    "model": "7 mmHg",
    "explain": "128 − 121 = 7 mmHg.",
    "misconception": "Range uses the highest and lowest values. It is not a mean.",
    "level": "apply",
    "samAligned": false,
    "type": "number",
    "correct": 7,
    "answerUnit": "mmHg",
    "tolerance": 0.01
  },
  {
    "id": "visual-f171-cuff-odd",
    "hintCue": "Consider how movement could affect measurement and how a repeat under comparable conditions might clarify the result.",
    "unit": "f171",
    "area": 4,
    "section": "4.2.2",
    "stem": "Two resting systolic readings are 123 and 125 mmHg. A third of 147 mmHg was recorded while the person moved their arm. Describe what should happen next.",
    "model": "Record the original reading and annotate the different measurement conditions. Repeat under the same standardised conditions before judging whether the higher value represents a sustained change.",
    "explain": "Repeat the measurement under comparable conditions and keep its context.",
    "misconception": "A reading made under different conditions cannot by itself establish a trend.",
    "level": "apply",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "Record the original reading and annotate the different measurement conditions.",
      "Repeat under the same standardised conditions before judging whether the higher value represents a sustained change."
    ]
  },
  {
    "id": "visual-f171-cast-mechanism",
    "hintCue": "Distinguish the mechanical role of the cast from the work living cells do during bone repair.",
    "unit": "f171",
    "area": 2,
    "section": "2.1",
    "stem": "What is the direct purpose of the rigid layer around the forearm?",
    "model": "Keep the break stable while living tissue repairs",
    "explain": "The cast provides mechanical stability so the bone ends can stay aligned.",
    "misconception": "The cast helps create conditions for repair. Bone cells and other living tissues carry out repair.",
    "level": "apply",
    "samAligned": false,
    "type": "diagram",
    "options": [
      "Replace the damaged bone",
      "Keep the break stable while living tissue repairs",
      "Provide blood to the fracture",
      "Increase movement at the break"
    ],
    "correct": 1,
    "figure": "practice-cast"
  },
  {
    "id": "visual-f171-cast-followup",
    "hintCue": "What must the bones do while they heal?",
    "unit": "f171",
    "area": 2,
    "section": "2.1",
    "stem": "Two fractures look similar on X-rays. Which difference could mean that one patient needs plates or screws?",
    "model": "How stable the bone ends are",
    "explain": "If the bones can move out of line, a cast may not be enough. Plates or screws hold them in place.",
    "misconception": "Not every broken bone needs plates or screws.",
    "level": "apply",
    "samAligned": false,
    "type": "single",
    "options": [
      "How stable the bone ends are",
      "Which arm the patient uses for writing",
      "How painful the arm was on the day of the accident",
      "How many days ago the X-rays were taken"
    ],
    "correct": 0
  },
  {
    "id": "visual-f171-antibody-region",
    "hintCue": "Consider the fit between the antigen-binding surface and the specific region of the antigen.",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "stem": "What determines whether this antibody can bind a specific part of an antigen?",
    "model": "Complementarity at its antigen-binding site",
    "explain": "The binding surface must be sufficiently complementary in shape and chemical properties.",
    "misconception": "Antibody and antigen are not the same molecule.",
    "level": "apply",
    "samAligned": false,
    "type": "diagram",
    "options": [
      "Complementarity at its antigen-binding site",
      "The length of its stem",
      "The colour of the molecule in the diagram",
      "The antigen having the same mass as the antibody"
    ],
    "correct": 0,
    "figure": "practice-antibody"
  },
  {
    "id": "visual-f171-antibody-change",
    "hintCue": "Compare the changed antigen surface with the antibody binding site and consider the effect on their interaction.",
    "unit": "f171",
    "area": 3,
    "section": "3.1",
    "stem": "An altered antigen has a different shape at the part that normally binds an antibody. Explain how that can affect recognition.",
    "model": "The antibody binding site may be less complementary to that part of the antigen. Binding may become weaker, or may not occur for that antibody.",
    "explain": "Specify which surfaces interact and predict how their fit changes.",
    "misconception": "A change in the antigen does not cause antibodies already present to reshape to fit it.",
    "level": "apply",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "The antibody binding site may be less complementary to that part of the antigen.",
      "Binding may become weaker, or may not occur for that antibody."
    ],
    "figure": "practice-antibody"
  },
  {
    "id": "case-visual-rested-pressure",
    "hintCue": "Compare the variation within each set with the difference between the resting and post-walk conditions.",
    "unit": "f171",
    "area": 4,
    "section": "4.2.2",
    "stem": "A trainee says the higher readings after a walk show that a monitor is unreliable. Analyse the evidence and outline a better check of repeatability.",
    "model": "Readings within each condition are close together: 122 to 124 mmHg at rest and 146 to 150 mmHg after walking, so the monitor gives repeatable results. The mean rises from about 123 to 148 mmHg, which is the direction expected after exercise, so the data do not support the claim that the monitor is unreliable; the change in condition is the more likely cause.\n\nTo check repeatability properly, take several readings from the same person with the same device, arm, posture and rest time, and compare how far they vary. Accuracy would need a separate comparison with a validated reference device.",
    "explain": "Compare both sets and separate measurement variation from changes in the person.",
    "misconception": "Higher readings under a different condition do not by themselves show an instrument fault.",
    "level": "stretch",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "Readings within each condition are close together (122 to 124 mmHg at rest, 146 to 150 mmHg after walking), which suggests repeatable measurements.",
      "The mean after walking (148 mmHg) is about 25 mmHg higher than the mean at rest (123 mmHg).",
      "Exercise is expected to raise blood pressure, so the difference is more likely to reflect the change in condition than an unreliable monitor.",
      "These data cannot show whether the monitor is accurate, because there is no reference measurement.",
      "Repeatability is checked by taking several readings from the same person with the same device under the same conditions.",
      "Posture, arm position and rest time between readings should be controlled so that only repeatability is being tested."
    ],
    "marks": 6,
    "caseTitle": "Resting and post-activity blood pressure",
    "levelsNote": "Use details from both sets and connect the proposed repeat check to the claimed fault.",
    "figure": "practice-cuff",
    "evidenceTable": {
      "caption": "Fictional systolic readings",
      "columns": [
        "Condition",
        "Readings (mmHg)"
      ],
      "rows": [
        [
          "After seated rest",
          "122, 124, 123"
        ],
        [
          "Immediately after brisk walking",
          "146, 150, 148"
        ]
      ]
    }
  },
  {
    "id": "case-visual-cast-comparison",
    "hintCue": "Compare proportions rather than raw totals, then consider whether the groups were equally stable before treatment.",
    "unit": "f171",
    "area": 5,
    "section": "5.2",
    "stem": "A fictional service compares outcomes for two approaches to supporting fractures. Discuss whether the results justify choosing either approach for a new patient.",
    "model": "Alignment was maintained in 90% of external cast cases (36/40) and 86% of internal fixation cases (43/50), a small difference.\n\nHowever, only 15% of cast cases were unstable at the start, compared with 68% of fixation cases, so the groups are not comparable and the starting condition may explain much of the difference. Fixation kept alignment in most cases despite the far higher proportion of unstable fractures, but the table does not give outcomes separately for stable and unstable fractures. Alignment is also only one outcome: recovery, pain and complications matter, and alignment should be measured in the same way and at the same time in both groups.\n\nFor a new patient, fracture stability and results in comparable cases should guide the choice; these data alone do not show which approach is better.",
    "explain": "Weigh what the comparison shows, the systematic group differences and the information needed for a decision.",
    "misconception": "A higher percentage in one group does not remove confounding by the initial severity.",
    "level": "stretch",
    "samAligned": false,
    "type": "written",
    "markPoints": [
      "Alignment was maintained in 36/40 = 90% of external cast cases and 43/50 = 86% of internal fixation cases.",
      "A difference of 4 percentage points is small and could be due to chance with these numbers of cases.",
      "Only 6/40 = 15% of cast cases were unstable at the start, compared with 34/50 = 68% of fixation cases.",
      "The groups therefore differ in starting condition, so the method alone may not explain the result.",
      "Outcomes should be compared separately for stable and for unstable fractures, but the table does not give that breakdown.",
      "Alignment is only one outcome; recovery, pain and complications also matter.",
      "Alignment should be measured in the same way and at the same time in both groups.",
      "For a new patient, fracture stability and results in comparable cases should guide the choice, because these data alone do not show which approach is better."
    ],
    "marks": 9,
    "caseTitle": "Comparing fracture support outcomes",
    "levelsNote": "A sustained discussion should weigh evidence, limitations, and implications for the patient.",
    "figure": "practice-cast",
    "evidenceTable": {
      "caption": "Fictional follow-up records",
      "columns": [
        "Approach",
        "Cases",
        "Aligned at follow-up",
        "Unstable initially"
      ],
      "rows": [
        [
          "External cast",
          "40",
          "36",
          "6"
        ],
        [
          "Internal fixation",
          "50",
          "43",
          "34"
        ]
      ]
    }
  }
]);

// A small set of independent transfers from the assessment audit.
additions.push({
 id:"cell-testis-photo-evidence",unit:"f170",area:3,section:"3.3.1",catchup:"3.3.1",type:"diagram",level:"apply",
 stem:"This photograph shows round tubes cut across. Each tube is packed with layers of small cells. Which organ is this tissue from?",
 figure:{src:"/assets/micrographs/hb-tubule-teaching.webp",width:1000,height:875,
  alt:"Several round and curved tubes cut across. Each has a wall made of many layers of small cells.",
  credit:"CoRus13",licenceName:"CC BY-SA 4.0",adaptation:"Left-middle field cropped, resized and converted to WebP.",
  source:"https://commons.wikimedia.org/wiki/File:Normal_spermatogenesis,_intermed._mag.jpg",
  licence:"https://creativecommons.org/licenses/by-sa/4.0/"},
 options:["Testis, where sperm are made","Ovary, where eggs mature","Uterus, where an embryo implants","Vagina, which receives the penis"],
 correct:0,model:"This is testis tissue.",
 explain:"A testis is full of narrow tubes called seminiferous tubules. Sperm develop in the layers of cells in the tube walls.",
 optionFeedback:[null,"An ovary has follicles. Each follicle has one large egg cell, not a tube.","The uterus has a lining with glands and a thick muscle wall.","The wall of the vagina has a flat lining and muscle. It is not full of tubes."],
 hintCue:"Which organ makes millions of new cells every day?",
 misconception:"The colour depends on the stain. Look at the shapes and how the cells are arranged."
},{
 id:"f171-rested-pressure-interpret",independentFollowups:["p-health-bp-repeat-diagnostic"],unit:"f171",area:4,section:"4.2.2",type:"single",level:"apply",
 stem:"A student says that these records show a rise in blood pressure at rest. What do the records show?",
 evidenceTable:{caption:"Systolic readings (mmHg)",columns:["Visit","First","Second","Conditions"],
  rows:[["1","132","134","Rested"],["2","131","133","Rested"],["3","151","Missing","Just after cycling"]],focus:[[0,3],[1,3],[2,3]]},
 options:["The rested readings are similar. Visit 3 does not show the pressure at rest.","The pressure at rest rose, because the reading at visit 3 was 151.","The mean at visit 3 is 75.5 mmHg, because the missing value counts as zero.","The monitor is faulty, because the reading at visit 3 is too high."],
 correct:0,model:"The rested readings are similar. Visit 3 does not show the pressure at rest.",
 explain:"Visits 1 and 2 were at rest, and the readings are almost the same. Visit 3 was just after cycling, so it is not a fair comparison.",
 optionFeedback:[null,"This reading was taken just after cycling, not at rest.","A missing value is not zero. The mean cannot include it.","Exercise raises blood pressure, so the reading may be correct."],
 hintCue:"Look at the conditions of each visit first.",
 misconception:"Compare readings only if they were taken under the same conditions."
},{
 id:"f171-trial-conclusion-interval",independentFollowups:["p-f171-research-designs-diagnostic"],unit:"f171",area:5,section:"5.2",type:"single",level:"stretch",
 stem:"In a trial, patients with a walking aid improved by 4 m more than the control group. The 95% confidence interval is −3 m to +11 m. Which conclusion is correct?",
 options:["The mean difference was 4 m, but the true difference could be zero.","The aid works, because most of the interval is above zero.","The aid works, because the patients were put into groups at random.","The aid is safe for a year, because it was safe for four weeks."],
 correct:0,model:"The mean difference was 4 m, but the true difference could be zero.",
 explain:"The interval goes from −3 m to +11 m, so it includes zero. A larger trial could give a clearer answer.",
 optionFeedback:[null,"The interval includes zero, so there may be no real difference.","Random groups make the test fair. They do not make the result certain.","A trial of four weeks cannot show the effects after a year."],
 hintCue:"Is zero inside the interval?",
 misconception:"Random groups make a trial fair. They do not make the result certain."
});
// Context-first method selection uses the same question session and outcome model.
additions.push({
 id:"f171-method-choose-baseline",unit:"f171",area:4,section:"4.2.2",methodOrder:1,type:"single",level:"apply",
 stem:"A fictional service records fewer missed appointments after a reminder. It wants to know how large the fall was relative to the original count. Which quantities should it compare?",
 options:["The fall in count and the original count","The fall in count and the new count","The new count and the total across both dates","The original count and the total across both dates"],
 correct:0,model:"Compare the change with the starting value.",
 explain:"The fall is the original count minus the later count. Relate it to the original count because that is the stated baseline.",
 optionFeedback:[null,"The new count describes where the service ended. The requested comparison is relative to the original count.","Pooling the dates changes the question. The amount of change must be compared with the baseline.","The total combines the two dates. It does not measure the fall."],
 misconception:"The comparison is relative to the original count.",
 hintCue:"Identify which number measures change and which represents the starting point."
},{
 id:"f171-method-baseline-change",unit:"f171",area:5,section:"5.1.2",methodOrder:2,type:"number",level:"apply",
 stem:"A fictional monitoring service recorded 80 late reports at baseline and 68 after a reminder. What percentage of the baseline count was the fall? Give your answer to the nearest whole percent.",
 correct:15,answerUnit:"%",tolerance:1e-6,model:"15%",
 explain:"The fall is 80 − 68 = 12. Percentage decrease = ⟦decrease|starting value⟧ × 100% = ⟦12|80⟧ × 100% = 15%.",
 numberFeedback:[[12,"12 is the number of reports, not the percentage."],[18,"This uses 68 as the denominator. The baseline count is 80."],[85,"This is the proportion that remained. Use the amount of change."]],
 safeNumberFeedback:[1],
 misconception:"The baseline is the denominator.",
 hintCue:"Find the change first. Which time point is the baseline?"
},{
 id:"f171-method-time-rate",unit:"f171",area:4,section:"4.1",methodOrder:3,type:"number",level:"apply",
 stem:"Use the whole fictional activity record in the graph. What value should go in the box labelled beats per minute?",
 graph:{times:[0,30,60,90],values:[0,43,90,135],xLabel:"Time (s)",yLabel:"Cumulative beats",caption:"Fictional cumulative heartbeat count"},
 correct:90,answerUnit:"beats/min",tolerance:1e-6,model:"90 beats/min",
 explain:"90 seconds is 1.5 minutes. ⟦135|1.5⟧ gives 90 beats per minute.",
 numberFeedback:[[135,"This is the total over 90 seconds. Convert to a one-minute rate."],[1.5,"Dividing by 90 gives beats per second. Convert the time to minutes before dividing."],[202.5,"You multiplied by the duration. Divide the count by the time in minutes."]],
 misconception:"The duration must be in minutes to report beats per minute.",
 hintCue:"Check that the time has the unit requested by the rate."
},{
 id:"f171-method-rearrange",unit:"f171",area:4,section:"4.2.2",methodOrder:4,type:"number",level:"stretch",
 stem:"Three fictional resting pulse readings have a mean of 72 beats/min. Two readings were 67 and 74 beats/min. The remaining recorded value is obscured. What reading makes this stated mean possible?",
 correct:75,answerUnit:"beats/min",tolerance:1e-6,model:"75 beats/min",
 explain:"A mean of 72 across three readings gives a total of 216. Subtract 67 and 74 to find the obscured reading.",
 numberFeedback:[[70.5,"70.5 is the mean of the two visible readings. Work from the stated mean of all three."],[216,"216 is the sum of all three readings. Subtract the two shown values."]],
 misconception:"Use the count of all values to recover the total from a mean.",
 hintCue:"Use the mean and number of readings to recover the sum."
},{
 id:"f171-method-missing-reading",unit:"f171",area:4,section:"4.2.2",methodOrder:5,type:"number",level:"apply",
 stem:"A fictional record has four slots for resting systolic pressure but only three observed readings. Report the mean of the observed readings to the nearest whole mmHg.",
 evidenceTable:{caption:"Rested readings",columns:["Slot","Systolic pressure (mmHg)"],rows:[["1","134"],["2","131"],["3","Missing"],["4","132"]],focus:[[0,1],[1,1],[3,1]]},
 correct:132,answerUnit:"mmHg",tolerance:1e-6,model:"132 mmHg from three observations",
 explain:"⟦134 + 131 + 132|3⟧ = 132.33, which rounds to 132. The missing observation contributes no value and no count.",
 numberFeedback:[[99,"Dividing by four treats the unobserved value as zero. Only three readings were observed."],[132.33,"The calculation is right. Report the mean rounded to the nearest whole mmHg."],[397,"397 is the total. Divide it by the number of observed values."]],
 misconception:"A missing observation contributes neither a value nor a count.",
 hintCue:"Count observed values before choosing the denominator."
},{
 id:"f171-method-interpret-reading",unit:"f171",area:4,section:"4.2.2",methodOrder:6,type:"single",level:"stretch",
 stem:"A monitor gives three similar readings with a mean of 132 mmHg. A checked monitor gives 124 mmHg under similar conditions. What does this show?",
 options:["The readings are repeatable, but they may not be accurate.","The readings are accurate, because they are similar.","The readings are not repeatable, because the checked monitor shows 124.","The patient’s blood pressure rose by 8 mmHg."],
 correct:0,model:"The readings are repeatable, but they may not be accurate.",
 explain:"Repeatable means that the readings agree with each other. Accurate means that they are close to the true value.",
 optionFeedback:[null,"Similar readings are repeatable. They can all be wrong by the same amount.","The three readings agree with each other, so they are repeatable.","The two monitors were used under similar conditions. The monitors may differ, not the patient."],
 misconception:"Repeatable does not mean accurate.",
 hintCue:"First compare the three readings with each other. Then compare them with 124 mmHg."
});
additions.push({
 id:"f170-microscopy-preparation-transfer",unit:"f170",area:1,section:"1.1.2",type:"single",level:"apply",
 stem:"A team wants to record cilia beating on living cells. Which preparation should they use?",
 options:["A living sample, viewed with a light microscope","A thin fixed section, viewed with a TEM","A coated sample, viewed with a SEM","A stained fixed slide, viewed with a light microscope"],
 correct:0,model:"A living sample, viewed with a light microscope",
 explain:"The required evidence is change in position. A fixed electron micrograph can reveal detail of a structure, and an enlarged still image cannot record its movement.",
 optionFeedback:[null,"Fixing kills the cells, so the cilia cannot beat.","SEM preparation kills the cells, so no movement can be recorded.","A fixed slide shows one moment. The cells are dead."],
 misconception:"Higher resolution is useful only when the method records the feature being investigated.",
 hintCue:"Decide whether the evidence needs to show fine structure or movement over time."
},{
 id:"f171-expiratory-evidence-transfer",unit:"f171",area:4,section:"4.1",type:"single",level:"apply",
 stem:"The table shows readings from two people. Which statement do the readings support?",
 evidenceTable:{caption:"Fictional respiratory measurements",columns:["Record","Peak expiratory flow (L/min)","Volume expired in the first second (L)","Estimated oxygen saturation (%)"],
  rows:[["A","400","2.0","97"],["B","400","2.6","97"]],focus:[[0,2],[1,2]]},
 options:["A and B breathed out the same volume in the first second.","B had a higher peak flow, because it breathed out more air.","B breathed out more air than A in the first second.","B had more oxygen in the blood, because it breathed out more air."],
 correct:2,model:"B breathed out more air than A in the first second.",
 explain:"Peak flow is the fastest flow of air. The volume in one second is a different measurement.",
 optionFeedback:["The volume in the first second was 2.0 L for A and 2.6 L for B.","The peak flow was the same for A and B.",null,"The oxygen saturation was the same for A and B."],
 misconception:"Peak flow and the volume in one second are different measurements.",
 hintCue:"Find the column with the volume of air in the first second."
});
additions.push({
 id:"f170-cell-counting-transfer",unit:"f170",area:1,section:"1.1.2",catchup:"1.1.2.counting",type:"single",level:"apply",
 stem:"A sample has intact cells and broken pieces of about the same volume. How should the intact cells be counted?",
 options:["Use a Coulter counter and count every pulse as one intact cell","Use a haemocytometer and count only the round, intact cells","Use a Coulter counter and only count pulses of the usual cell size","Count the cells in one field of an ordinary slide"],
 correct:1,model:"Use a haemocytometer and count only the round, intact cells",
 explain:"The distinction depends on appearance rather than volume alone. The chamber allows visual selection and supplies the volume needed for concentration.",
 optionFeedback:["Fragments of similar size also make pulses.","", "The fragments have a similar volume, so size cannot separate them.","An ordinary slide has no known volume, so no concentration can be found."],
 safeOptionFeedback:[2],
 misconception:"An electrical pulse indicates a particle. It does not identify that particle as an intact cell.",
 hintCue:"Decide what distinguishes the intact cells in this particular mixture."
},{
 id:"f171-hiatus-mechanism-transfer",figure:"practice-hiatus",unit:"f171",area:1,section:"1.2.1",catchup:"1.2.1.hiatus",type:"single",level:"apply",
 stem:"A scan shows that the top of a patient’s stomach is above the diaphragm. After a meal, stomach contents enter the oesophagus and the patient has a sour taste. Which explanation fits?",
 options:["The stomach makes more acid when it is in the chest.","The oesophagus is sensitive, but nothing has entered it.","Food leaves the stomach too slowly after every meal.","The barrier that keeps acid down is weaker."],
 correct:3,model:"The barrier that keeps acid down is weaker.",
 explain:"The diaphragm normally helps to keep the top of the stomach closed. When the stomach moves up, acid can enter the oesophagus.",
 optionFeedback:["A hernia changes the position of the stomach. It does not increase the acid.","The question says that stomach contents were found in the oesophagus.","The image shows the position of the stomach, not how fast it empties.",""],
 safeOptionFeedback:[0],
 misconception:"In reflux, acid moves up. The stomach does not make more of it.",
 hintCue:"What normally stops acid from moving up?"
},{
 id:"f171-hodgkin-mechanism-transfer",unit:"f171",area:1,section:"1.2.1",catchup:"1.2.1.hodgkin",type:"single",level:"apply",
 stem:"A biopsy shows that a patient has Hodgkin lymphoma. A scan shows large lymph nodes next to her oesophagus. Why does she find it hard to swallow?",
 options:["The large lymph nodes press on her oesophagus.","The cancer started in her oesophagus.","The cancer has made her whole immune system weaker.","Stomach acid has damaged her oesophagus."],
 correct:0,model:"The large lymph nodes press on her oesophagus.",
 explain:"Lymph nodes get larger in Hodgkin lymphoma. Large nodes can press on organs next to them.",
 optionFeedback:["","The biopsy shows Hodgkin lymphoma, which starts in lymphatic tissue.","This can cause infections. It does not explain why food cannot pass.","The scan shows large nodes. There is no evidence of acid."],
 safeOptionFeedback:[2],
 misconception:"A lymph node can cause a symptom because it presses on another organ.",
 hintCue:"Where are the large lymph nodes?"
});
additions.push({
 id:"f170-organelle-coordination-transfer",unit:"f170",area:1,section:"1.1.3",type:"single",level:"apply",
 stem:"One gene in the nucleus stops making a protein that mitochondria need for aerobic respiration. What is the most likely result?",
 options:["ATP production stays the same, because mitochondria have their own DNA","ATP production may fall, because mitochondria need that protein","ATP production rises, because mitochondria make the missing protein themselves","ATP production stops in the nucleus, because that is where the gene is"],
 correct:1,model:"ATP production may fall, because mitochondria need that protein",
 explain:"The nucleus supplies instructions for most mitochondrial proteins. A protein made in the cytoplasm may be imported and act inside mitochondria. Unchanged mitochondrial DNA does not guarantee unchanged mitochondrial function.",
 optionFeedback:["Mitochondrial DNA codes for only some of the proteins that mitochondria need.","","Mitochondria cannot read a gene that is in the nucleus.","ATP is mainly made in mitochondria, not in the nucleus."],
 misconception:"Having its own DNA does not make a mitochondrion independent of nuclear gene expression.",
 hintCue:"Separate where the protein is encoded from where it acts."
},{
 id:"f170-microvilli-transfer",unit:"f170",area:1,section:"1.1.1",type:"single",level:"apply",
 stem:"Sample P has cells with many microvilli. Sample Q has flat cells. Both have the same number of cells. Which takes in solute faster?",
 options:["P is faster, because it has more membrane for transport","P is faster, because its projections beat and move the liquid along","Both are equal, because they have the same number of cells","Q is faster, because a flat surface lets the solute spread more easily"],
 correct:0,model:"P is faster, because it has more membrane for transport",
 explain:"The projections are extensions of the membrane. They increase the area available for transport even when the cell count and footprint are unchanged.",
 optionFeedback:["","Beating hairs are cilia. Microvilli add surface area.","The same number of cells can have very different amounts of membrane.","A flat surface has less membrane, so there are fewer transport proteins."],
 misconception:"Microvilli increase membrane area. Motile cilia have a different function.",
 hintCue:"Compare the exposed membrane area rather than the overall footprint."
},{
 id:"f170-microscopy-slide-transfer",unit:"f170",area:1,section:"1.1.2",type:"single",level:"apply",
 stem:"A liquid sample drifts and wrinkles on a slide. A thick tissue sample shows overlapping layers. What would help?",
 options:["Use more stain on both samples, to hold them still and make them thinner","Put a coverslip on the liquid sample, and cut the fixed tissue more thickly","Add a coverslip to the liquid sample, and cut a thinner tissue section","Use a higher magnification for both samples"],
 correct:2,model:"Add a coverslip to the liquid sample, and cut a thinner tissue section",
 explain:"The slide supports the sample and the coverslip steadies and flattens it. A stain can improve contrast. In the fixed sample, cutting a thin slice reduces overlapping layers and lets transmitted light pass through.",
 optionFeedback:["Stain adds contrast. It does not hold or thin a sample.","A thicker section has even more overlapping layers.","","Magnification does not stop drifting or separate layers."],
 misconception:"Physical support, optical contrast and tissue thickness are distinct preparation choices.",
 hintCue:"Identify which problem is due to movement, weak contrast or superimposed layers."
},{
 id:"f171-bmi-interpretation-transfer",unit:"f171",area:4,section:"4.1",type:"single",level:"apply",
 stem:"A fictional adult has a mass of 75.0 kg and a height of 1.65 m. The adult asks whether BMI shows how much of their mass is body fat. Which result and interpretation are appropriate?",
 options:["45.5 kg/m²; the result describes mass relative to height but cannot distinguish fat from muscle.","27.5 kg/m²; the number gives the percentage of body mass that is fat rather than muscle.","1.4 kg/m²; the result describes mass relative to height but cannot distinguish fat from muscle.","27.5 kg/m²; the result describes mass relative to height but cannot distinguish fat from muscle."],
 correct:3,model:"⟦75.0|1.65 × 1.65⟧ ≈ 27.5 kg/m². BMI does not give the percentage of body fat.",
 explain:"Use height squared in metres. The result represents mass relative to height. It can be used alongside other evidence but it does not measure body composition directly.",
 optionFeedback:["The limitation is right, but this value uses the height only once.","The number is right, but BMI and percentage body fat are different quantities.","Square the height alone, then divide the mass by it.",""],
 misconception:"Correct calculation and appropriate interpretation are separate steps.",
 hintCue:"Check which term is squared and what the resulting units describe."
},{
 id:"f171-next-investigation-transfer",unit:"f171",area:4,section:"4.1",type:"single",level:"apply",
 stem:"A mammogram shows a white patch. Doctors need to know if it is benign or malignant. Which test should they use next?",
 options:["Another mammogram, to see if the patch is still there","A biopsy, to look at cells from the patch","A blood test, to count the blood cells","A urine test, to measure the protein"],
 correct:1,model:"A biopsy, to look at cells from the patch",
 explain:"Benign and malignant cells look different under a microscope. Only a sample of the patch shows its cells.",
 optionFeedback:["This shows the patch again. It does not show the cells.","","This does not show the cells in the patch.","This gives information about the kidneys, not the breast."],
 misconception:"Choose the test that gives the information that you need.",
 hintCue:"What must doctors look at to know if cells are cancer cells?"
});
additions.push({
 id:"f171-polypharmacy-meaning",unit:"f171",area:1,section:"1.2.2",type:"single",level:"core",
 stem:"What does polypharmacy mean?",
 options:["A person takes several medicines at the same time", "One medicine treats several different diseases", "A medicine is made from several chemicals", "A person takes one medicine several times a day"],
 correct:0,model:"A person takes several medicines at the same time.",
 explain:"Polypharmacy means one person taking several medicines at once, often for different conditions.",
 optionFeedback:["", "One medicine treating several diseases is not polypharmacy. The word is about the number of medicines a person takes.", "How a medicine is made is not what the word describes. It describes the number of medicines taken.", "Taking one medicine several times a day is a dosing pattern, not polypharmacy."],
 misconception:"Polypharmacy is about how many different medicines a person takes, not how often.",
 hintCue:"Think poly (many) and pharmacy (medicines)."
});
additions.push({
 id:"f171-polypharmacy-benefit",unit:"f171",area:1,section:"1.2.2",type:"single",level:"apply",
 stem:"A patient has diabetes, high blood pressure and arthritis. Why may taking several medicines be justified?",
 options:["Each medicine treats a different condition.", "Several medicines will cure all three diseases.", "Several medicines never affect one another.", "Several medicines mean fewer check-ups."],
 correct:0,model:"Each medicine treats a different condition.",
 explain:"Several conditions may need several treatments, so taking more than one medicine can be the right choice.",
 optionFeedback:["", "These diseases can be controlled, but they are not usually cured.", "Medicines can interact, so this is a risk of polypharmacy.", "A person who takes several medicines needs more checks, not fewer."],
 misconception:"Several medicines can be justified when each treats a different condition.",
 hintCue:"Ask what each medicine is for."
});
additions.push({
 id:"f171-polypharmacy-limit",unit:"f171",area:1,section:"1.2.2",type:"single",level:"apply",
 stem:"An older patient takes eight medicines. Which is a limitation of this polypharmacy?",
 options:["The medicines may interact and cause side effects.", "Each medicine works faster when it is taken with the others.", "The body becomes immune to the medicines.", "Each medicine treats a different condition."],
 correct:0,model:"The medicines may interact and cause side effects.",
 explain:"Taking many medicines increases the chance of interactions and side effects, so the medicines need regular review.",
 optionFeedback:["", "Medicines do not simply speed each other up. They can interact in harmful ways.", "Immunity is a response to pathogens, not to medicines.", "This is a reason to take several medicines. It is not a limitation."],
 misconception:"More medicines mean a higher chance of interactions and side effects.",
 hintCue:"Think about what can happen when different medicines act in the same body."
});
additions.push({
 id:"f171-mammogram-pair",unit:"f171",area:4,section:"4.1",type:"single",level:"apply",
 stem:"Image 1 is a mammogram with no abnormality. Image 2 is a mammogram from a person with a breast lump, showing a round, dense white patch.\n\nWhat can Image 2 alone tell the doctors?",
 figure:[
  {src:"/assets/micrographs/radiopaedia-normal-mammogram-low-density.webp",width:512,height:630,alt:"Image 1. A black and white mammogram of a breast seen from the side at an angle, with the chest wall at the right. The tissue is mostly dark grey with fine, thin white lines running through it and no bright patch.",credit:"Image 1: Case courtesy of Ian Bickle",licenceName:"CC BY-NC-SA 3.0",adaptation:"Converted to WebP",source:"https://radiopaedia.org/cases/77169",licence:"https://radiopaedia.org/licence",site:"https://radiopaedia.org/",siteName:"Radiopaedia.org"},
  {src:"/assets/micrographs/radiopaedia-mammogram-round-dense-mass.webp",width:630,height:630,alt:"Image 2. A black and white mammogram of the right breast, with the chest wall at the right and the letters RMLO at the top left. Near the front of the breast is a round, bright white patch with a smooth edge, much brighter than the tissue around it.",credit:"Image 2: Case courtesy of Ayush Goel",licenceName:"CC BY-NC-SA 3.0",adaptation:"Converted to WebP",source:"https://radiopaedia.org/cases/31429",licence:"https://radiopaedia.org/licence",site:"https://radiopaedia.org/",siteName:"Radiopaedia.org"}
 ],
 options:["That the patch is cancer, because it looks unlike Image 1","That the patch is harmless, because mammograms miss cancers","The kind of cells in the patch, because X-rays show cell types","That the tissue has an abnormal area that needs a biopsy to examine"],
 correct:3,model:"Image 2 shows an abnormal area of tissue. A biopsy is needed to examine its cells and find the cause.",
 explain:"A mammogram is an X-ray image of tissue. It can show an abnormal area, but the image alone does not show which cells are present. A biopsy gives evidence from the tissue itself.",
 optionFeedback:["A different appearance shows that something is abnormal. It does not on its own show whether the cells are cancerous.","Mammograms can show abnormal areas, so a patch like this needs further investigation, not reassurance.","X-ray images show density and shape, not the types of cells. Cells are examined in a biopsy sample.",""],
 misconception:"An abnormal image shows that something differs, not what the cells are.",
 hintCue:"Does an X-ray image show the cells themselves, or only the shape and density of the tissue?"
});
additions.push({
 id:"f171-infection-group-transfer",catchup:"1.3.1.fungi",unit:"f171",area:1,section:"1.3.1",type:"match",level:"apply",
 stem:"A public-health report groups infections by cause. Match each named cause to its broad group.",
 pairs:[["SARS-CoV-2 (COVID-19)","Virus"],["Borrelia (Lyme disease)","Bacterium"],["Candida (vaginal thrush)","Fungus"],["Toxoplasma (toxoplasmosis)","Protozoan"],["Liver fluke (fasciolosis)","Multicellular parasite"]],
 model:"SARS-CoV-2 is a virus, Borrelia a bacterium, Candida a fungal yeast, Toxoplasma a single-celled protozoan, and a liver fluke a multicellular worm.",
 explain:"Classify the organism responsible. A tick can carry Borrelia but does not determine its biological group.",
 misconception:"A vector and the organism that causes the disease may belong to different groups.",
 correctionHint:"Keep the single-celled protozoan separate from the multicellular worm. A yeast belongs with fungi.",
 hintCue:"Which names refer to worms or yeasts? Then distinguish the remaining pathogen groups."
},{
 id:"f171-route-prevention-transfer",unit:"f171",area:1,section:"1.3.1",type:"single",level:"apply",
 stem:"A youth centre opens its windows to stop COVID-19 from spreading. A leader says that this also prevents HIV. Which reply is correct?",
 options:["Fresh air lowers the risk of both, because both are viruses.","Fresh air lowers the risk of COVID-19. Condoms lower the risk of HIV.","Fresh air lowers the risk of HIV, but not of COVID-19.","Fresh air helps with neither, because some people will still be infected."],
 correct:1,model:"Fresh air lowers the risk of COVID-19. Condoms lower the risk of HIV.",
 explain:"SARS-CoV-2 spreads through the air. HIV spreads through some body fluids, for example during sex.",
 optionFeedback:["HIV does not spread through the air.","","It is the other way round. SARS-CoV-2 spreads through the air.","A measure can lower a risk without stopping every infection."],
 safeOptionFeedback:[0],
 misconception:"To prevent an infection, block the way that it spreads.",
 hintCue:"How does each virus spread?",catchup:"1.3.1.viruses"
});
additions.push({
 id:"f170-gamete-contributions",unit:"f170",area:1,section:"1.1.1",catchup:"3.3.1",type:"written",level:"apply",
 stem:"A student argues that either gamete could supply all the materials for the first stages of development because both contribute a set of chromosomes. Use one feature of each gamete to explain whether that argument is correct.",
 markPoints:["A feature of the sperm is linked to delivery of its haploid nucleus, such as the flagellum providing propulsion or the acrosome helping penetration.", "The oocyte contributes substantial cytoplasm containing organelles and stored molecules used in early development.", "Equal numbers of chromosomes do not imply equal contributions of cytoplasmic material."],
 model:"A sperm transports its chromosomes in a small, mobile cell. The large oocyte supplies chromosomes and most of the cytoplasm, including organelles and stored molecules for early development. A chromosome count misses that functional difference.",
 explain:"Connect the structure of each gamete to a contribution. Accept egg cell or ovum for the female gamete here, and tail or flagellum for the sperm's propulsive structure.",
 misconception:"A chromosome count measures only one part of a gamete's contribution.", hintCue:"Think about what surrounds the chromosomes in each cell."
});
additions.push({
 id:"f170-nucleolus-export",unit:"f170",area:1,section:"1.1.3",catchup:"1.1.3.evidence",type:"single",level:"apply",
 stem:"New ribosome subunits are labelled. They build up in the nucleus and few reach the cytoplasm. What does this suggest?",
 options:["The nucleolus has stopped making subunits","The subunits are made in the Golgi body","Subunits are made, but few leave the nucleus","The cytoplasm is making more subunits than usual"],correct:2,
 model:"Subunits are made, but few leave the nucleus",
 explain:"The build-up distinguishes production inside the nucleus from export through its envelope. A failure somewhere in the export process fits these data. They do not identify a particular defective pore.",
 optionFeedback:["The label is in new subunits, so they were made.","The nucleolus assembles the subunits.","","Few labelled subunits reach the cytoplasm."],
 misconception:"A low amount at the destination can reflect delivery even when assembly continues.",hintCue:"Where was the newly assembled material actually found?"
},{
 id:"f170-ribosome-fractions",unit:"f170",area:1,section:"1.1.3",catchup:"1.1.3.evidence",type:"single",level:"apply",
 stem:"A reagent acts only on bacterial (70S) ribosomes. It is added to these and to human (80S) ribosomes. What happens to protein synthesis?",
 options:["The 70S ribosomes stop, and the 80S ones carry on","The 80S ribosomes stop, and the 70S ones carry on","Both stop, because all ribosomes are the same","Both carry on, because the reagent cannot enter a ribosome"],correct:0,
 model:"The 70S ribosomes stop, and the 80S ones carry on",
 explain:"Both preparations make polypeptides. Their different sedimentation properties distinguish the two populations specified here. Attachment of a human cytoplasmic ribosome to ER does not make it 70S.",
 optionFeedback:["","The reagent acts on bacterial ribosomes, which are 70S.","70S and 80S ribosomes differ.","The information says that the reagent acts on 70S ribosomes."],
 misconception:"A shared job does not imply identical ribosome structure.",hintCue:"Use the two stated sources of the purified particles."
},{
 id:"f170-lysosome-evidence",unit:"f170",area:1,section:"1.1.3",catchup:"1.1.3.evidence",type:"written",level:"apply",
 stem:"A cell takes material into a lysosome. Tagged digestive enzymes reach it in normal amounts. Its interior becomes less acidic and material persists. Explain which stage is most likely impaired, using the delivery evidence.",
 markPoints:["Usual amounts of tagged enzymes reach the lysosome, supporting delivery from the Golgi via vesicles.","The change in pH can reduce activity of the lysosomal enzymes.","Slower digestion can explain why material persists despite enzyme delivery."],
 model:"The evidence supports delivery of the tagged enzymes. Lysosomal hydrolases usually work best in acidic conditions. A less acidic lumen can slow breakdown, leaving material behind.",
 explain:"Distinguish location from function. Accumulation alone cannot show whether the problem is sorting, delivery or activity after arrival.",
 misconception:"Finding an enzyme in the right place does not establish that conditions support its activity.",hintCue:"Which observation tests delivery, and which changes the conditions for digestion?"
},{
 id:"f170-graft-recognition",unit:"f170",area:1,section:"1.1.4",catchup:"1.1.4.surface",type:"single",level:"apply",
 stem:"Immune cells react strongly to donor cells. Covering some donor surface proteins (HLA) weakens the reaction, and the cells stay healthy. What does this show?",
 options:["The masked proteins are the ones that carry glucose into the cells","Masking the proteins has killed most of the donor cells","Masking shows that this transplant can never be rejected","Immune cells recognise these proteins on donor cells"],correct:3,
 model:"Immune cells recognise these proteins on donor cells",
 explain:"The response falls when the donor markers are masked while uptake of glucose continues. The experiment supports a role for surface recognition, without measuring the eventual outcome of a transplant.",
 optionFeedback:["The cells still take up glucose when the proteins are masked.","The donor cells remain alive.","One test on cells cannot show this.",""],
 misconception:"Recognition and transport can be tested separately.",hintCue:"Which measured function changed when the external marker was masked?"
},{
 id:"f170-vesicle-directions",unit:"f170",area:1,section:"1.1.4",catchup:"1.1.4.surface",type:"written",level:"apply",
 stem:"In film A, a protein particle outside a cell becomes enclosed as the surface pinches inward. In film B, a sac of protein inside joins the surface and its contents appear outside. Explain how each protein changes location without passing through lipid tails.",
 markPoints:["In A, endocytosis encloses the outside material in a vesicle.", "In B, exocytosis involves fusion of the vesicle membrane with the cell surface and release of its contents.", "In neither case does the protein cross the hydrophobic (water-repelling) interior of the bilayer; the membrane bends or fuses instead."],
 model:"A pocket of surface membrane encloses the particle during endocytosis. In B, fusion during exocytosis opens the vesicle lumen to the outside. Neither protein has to diffuse through the hydrophobic (water-repelling) interior.",
 explain:"Describe the direction, the membrane event and where the cargo ends up. A receptor may help select cargo, but binding alone cannot explain the movement.",
 misconception:"A macromolecule in a vesicle need not cross the phospholipid core.",hintCue:"Track the membrane around the cargo in each film."
});
additions.push({
 id:"f170-division-variation",unit:"f170",area:1,section:"1.1.5",catchup:"1.1.5.meiosis",type:"single",level:"apply",
 stem:"One chromosome carries A and B. Its partner carries a and b. A gamete gets a chromosome with A and b. What caused this?",
 options:["Independent assortment of the two chromosomes at metaphase I","Crossing over between the chromosomes in prophase I","Sister chromatids separating during anaphase II","DNA being copied again between meiosis I and meiosis II"],correct:1,
 model:"Crossing over between the chromosomes in prophase I",
 explain:"Independent orientation changes which whole chromosomes from different homologous pairs travel together. It cannot alone rearrange two alleles on the same chromosome. Exchanging corresponding segments between the chromosomes of a homologous pair can.",
 optionFeedback:["Assortment moves whole chromosomes. It does not mix A and b on one chromosome.","","This separates copies. It does not exchange sections.","DNA is not copied between the two divisions."],
 safeOptionFeedback:[0],
 misconception:"Recombination within a chromosome and assortment of entire homologous pairs can give different evidence.",hintCue:"Are the two markers on one chromosome or on separate pairs?"
});
additions.push({
 id:"f170-blood-cell-evidence",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1",type:"match",level:"apply",
 stem:"Each observation points to a different cellular job. Match the observation to the function it best supports.",
 pairs:[["A haemoglobin-rich disc bends through a narrow passage","Carrying oxygen through a capillary"],["A cell with a multi-lobed nucleus encloses a small particle and delivers enzymes into the pocket","Neutrophil digestion of an engulfed particle"],["A B cell binds one antigen and its descendants secrete matching antibodies","Antigen-specific lymphocyte response"],["A cell with a two-lobed nucleus releases large granules against an external target","Eosinophil action without engulfing the target"],["A labelled blood cell enters tissue and matures into a large phagocyte","Monocyte contribution to tissue macrophages"]],
 model:"The disc carries haemoglobin through a narrow capillary. The neutrophil digests material inside a compartment. Specific binding initiates a B-cell response. Eosinophil granules can act outside the cell. A monocyte can mature into a tissue macrophage.",
 explain:"Use the process as well as the outline. A lobed nucleus alone would not tell you where granule contents acted. Detecting a macrophage in a tissue does not by itself establish its origin.",
 misconception:"All white cells do not handle a target in the same way.",correctionHint:"Locate the target, identify whether it is taken inside and look for evidence of a change of cell type.",hintCue:"Which observation follows a cell over time? Which follows material across its surface?"
},{
 id:"f170-tubule-microvilli-id",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1.surfaces",type:"single",level:"core",
 figure:{src:"/assets/micrographs/hb-ptec-microvilli-tem.webp",width:632,height:586,
  alt:"An electron micrograph of the top surface of a kidney tubule cell. Many narrow, finger-like projections point upwards into a pale space, some branching or cut across. Below them the grey cytoplasm contains a few rounded profiles and thin membranes. A 1 micrometre scale bar is at the bottom right.",
  credit:"Homan and colleagues, Scientific Reports 2016",licenceName:"CC BY 4.0",adaptation:"Human kidney tubule cells grown in the lab; one panel, cropped",
  source:"https://www.nature.com/articles/srep34845",licence:"https://creativecommons.org/licenses/by/4.0/"},
 stem:"The micrograph shows a cell from a renal tubule. Its top surface faces the filtrate. Which feature gives extra surface area for reabsorption?",
 options:["Microvilli","Cilia","Vesicles","Mitochondria"],correct:0,
 model:"Microvilli are tiny finger-like folds of the cell surface membrane. They increase the surface area for reabsorption.",
 explain:"Microvilli are short folds of the cell surface membrane. More membrane area means more substances can be reabsorbed from the filtrate.",
 optionFeedback:["","Cilia are longer and beat to move material along a surface. The short finger-like folds here add membrane area.","Vesicles are small sacs inside the cytoplasm, so they cannot add surface area to the outside of the cell.","Mitochondria are inside the cell and release energy. They do not add surface area."],
 misconception:"Cilia move material along a surface; they do not increase surface area for absorption.",hintCue:"Look at the edge of the cell that faces the filtrate."
},{
 id:"f170-tubule-liver-evidence",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1.surfaces",type:"written",level:"core",
 stem:"Reabsorbing glucose uses active transport. Outline why renal tubule cells contain many mitochondria.",
 markPoints:["Mitochondria release energy.", "Active transport needs energy, so these cells need many mitochondria."],
 model:"Mitochondria release energy. Active transport of glucose needs energy, so renal tubule cells have many mitochondria.",
 explain:"The number of an organelle in a cell matches the job of the cell. Reabsorbing glucose by active transport needs a lot of energy, and mitochondria release it.",
 misconception:"Mitochondria release energy; they do not make it, and they do not move substances themselves.",hintCue:"Which organelle releases energy, and which process in the stem needs it?"
},{
 id:"f170-hepatocyte-rer-id",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1.surfaces",type:"single",level:"core",
 figure:{src:"/assets/micrographs/hb-hepatocyte-rer-close.webp",width:640,height:540,
  alt:"A close view inside a liver cell. Pale channels are surrounded by membranes lined with small dark dots. X points to one of these membranes. Parts of green organelles are at the edges.",
  credit:"Bochimoto and colleagues, PLoS ONE 2017",licenceName:"CC BY 4.0",adaptation:"Normal pig liver cell; part cropped, enlarged and labelled X; green colour is the authors' own",
  source:"https://commons.wikimedia.org/wiki/File:Hepatocito_TEM.png",licence:"https://creativecommons.org/licenses/by/4.0/"},
 stem:"X points to a membrane lined with small dark dots. The dots are ribosomes. Which organelle is this membrane part of?",
 options:["Rough endoplasmic reticulum","Smooth endoplasmic reticulum","Golgi body","Mitochondrion"],correct:0,
 model:"Membranes with ribosomes attached are rough endoplasmic reticulum.",
 explain:"Rough endoplasmic reticulum has ribosomes on its surface, which look like small dark dots on the membranes. Smooth endoplasmic reticulum has none.",
 optionFeedback:["","Smooth endoplasmic reticulum has no ribosomes attached to its membranes.","A Golgi body is a stack of flattened sacs. Ribosomes are not attached to it.","A mitochondrion has a double membrane and releases energy. Ribosomes are not attached to its outer surface."],
 misconception:"Ribosomes on the membranes make it rough; smooth endoplasmic reticulum has no ribosomes attached.",hintCue:"What is attached to the membranes, and what does that make them?"
},{
 id:"f170-hepatocyte-rer-function",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1.surfaces",type:"single",level:"core",
 stem:"Liver cells make many proteins that are released into the blood. Why do they contain a lot of rough endoplasmic reticulum?",
 options:["Ribosomes on it make proteins that the cell releases.","It releases the energy needed for active transport.","It makes the lipids used in the cell surface membrane.","It breaks down proteins the cell no longer needs."],correct:0,
 model:"Ribosomes on rough endoplasmic reticulum make proteins. A cell that releases many proteins has a lot of it.",
 explain:"The amount of an organelle matches the job of the cell. Ribosomes on rough endoplasmic reticulum make proteins, so a liver cell releasing many proteins has a lot of it.",
 optionFeedback:["","Mitochondria release energy. Energy release is not the job of the rough endoplasmic reticulum.","Lipids are made on smooth endoplasmic reticulum, which has no ribosomes attached.","Lysosomes break down unwanted material."],
 misconception:"Rough endoplasmic reticulum is linked to making proteins; smooth endoplasmic reticulum is linked to lipids.",hintCue:"What do the ribosomes on this organelle make?"
});
additions.push({
 id:"f170-fractionation-guided",unit:"f170",area:1,section:"1.1.2",catchup:"1.1.2",type:"single",level:"core",
 stem:"Broken cells are spun slowly. Nuclei form pellet P. Some material is moved to a new tube and spun faster, giving pellet Q. What was spun again?",
 options:["Pellet P, which held most of the nuclei after the first spin","The liquid left above pellet P","The whole mixture, after pellet P was stirred back into it","Pellet Q, which already held many of the mitochondria"],
 correct:1,model:"The liquid left above pellet P",
 explain:"Follow the actual material moved between tubes. Pellet P stays behind, so it is not spun in the second tube. The second pellet forms from particles in the transferred liquid.",
 optionFeedback:["The pellet stays in the first tube. The liquid above it is moved.","","This would put the nuclei back into the mixture.","Pellet Q only forms during the second spin."],
 safeOptionFeedback:[0,2,3],
 misconception:"Each new pellet forms from the supernatant transferred from the preceding spin, not from the pellet left behind.",hintCue:"Which part of the first tube moves to the clean tube?"
},{
 id:"f170-fractionation-transfer",unit:"f170",area:1,section:"1.1.2",catchup:"1.1.2",type:"written",level:"stretch",
 stem:"A laboratory spins a filtered homogenate (mixture of broken cells). Pellet A is removed. The remaining liquid is spun more strongly, producing pellet B and liquid C. A microscopic count identifies many intact target organelles in B and some in both A and C. Explain how the organelles reached B and explain whether B is a pure preparation of those organelles.",
 markPoints:["Some of the organelles remained suspended in the supernatant after the first spin; that liquid was carried forward.", "During the stronger second spin, some sedimented and collected in pellet B.", "Target organelles identified in A and C show that they are not all in B.", "Finding many in B does not show that other components are absent, so further evidence is needed to establish purity."],
 model:"Some of the organelles remained in the first supernatant and were transferred to the second tube. They sedimented into B in the stronger spin. Intact target organelles were also identified in A and C. Finding many in B does not show that B contains no other material, so its purity needs further evidence.",
 explain:"Separate recovery from purity. The count identifies where the target organelles are found; identifying possible contaminants requires evidence about other components.",
 misconception:"A fraction can contain many target organelles alongside other components, and some target organelles can occur in other fractions.",hintCue:"Trace what was transferred between the two spins. What does a count of target organelles tell you about other components?"
});
additions.push({
 id:"f170-cirrhosis-missing-links",unit:"f170",area:2,section:"2.1.3",catchup:"2.1.3.cirrhosis",type:"best",level:"apply",stagedReasons:true,
 stem:"A healthy liver breaks down bilirubin, a natural yellow pigment in the body. A healthy liver also makes albumin, a protein in the blood. Albumin helps stop water leaving blood vessels by osmosis.\n\nA student says that in a person with cirrhosis, jaundice (yellowing of the skin) and ascites (fluid moving from the blood into the abdomen) can both be explained by a build-up of bilirubin.\n\nChoose the best correction and the reason for it.",
 stepLegends:["Choose the best correction","Which scientific reason supports your correction?"],
 options:["Bilirubin explains the jaundice but not the ascites.","Bilirubin explains the ascites but not the jaundice.","Bilirubin explains both symptoms, so the student is correct.","Albumin explains the jaundice but not the ascites."],
 correct:0,
 reasons:["Bilirubin is a pigment, so it does not affect osmosis. Less albumin lets more water leave the blood vessels.","Bilirubin is a protein in the blood, so it would stop water leaving the blood vessels by osmosis.","Albumin is a yellow pigment, so a build-up of it would explain the colour of the skin in jaundice.","Both substances are made by the liver, so damage to the liver must change them in the same way."],
 reasonCorrect:0,
 model:"Bilirubin is a yellow pigment, so a build-up explains the yellow skin of jaundice. It does not affect osmosis, so it cannot explain the ascites. Less albumin lets more water leave the blood vessels by osmosis, which can help explain fluid collecting in the abdomen.",
 explain:"Match each symptom to the substance that can explain it. The yellow colour comes from a pigment, bilirubin. Fluid leaving the blood depends on albumin, which helps keep water in the vessels by osmosis.",
 misconception:"Using one substance to explain both symptoms misses that bilirubin is a pigment, while albumin is the protein that affects how water moves by osmosis.",
 correctionHint:"Which substance is a yellow pigment? Which substance affects how much water leaves the blood vessels?",
 hintCue:"Match each symptom to the one substance that can explain it."
},{
 id:"f170-lung-diffusion-compare",unit:"f170",area:2,section:"2.1.3",catchup:"2.1.3",type:"written",level:"apply",
 stem:"One lung sample, from a patient with emphysema, has many broken walls between alveoli. Another, from a patient with pulmonary fibrosis, has scarring that thickens the barrier between air and blood. Which condition reduces the surface area for gas exchange? Which increases diffusion distance? Explain how either change can reduce oxygen uptake.",
 markPoints:["Destruction of alveolar walls in emphysema reduces the surface area available for gas exchange.", "Thickening and scarring in pulmonary fibrosis increase the diffusion distance between alveolar air and blood.", "Either a smaller area or a longer diffusion path reduces the oxygen crossing per unit time when other factors are similar."],
 model:"Loss of alveolar walls in emphysema reduces the surface area. Scarring in pulmonary fibrosis makes the barrier thicker and increases diffusion distance. In pulmonary fibrosis, for example, oxygen has further to diffuse, so less can enter the blood per unit time if other factors are similar.",
 explain:"Separate the size of the exchange surface from the thickness of the barrier. Both changes can reduce diffusion rate.",
 misconception:"Breaking down the walls removes some exchange surface. Thickening the walls lengthens the route through the barrier.",
 hintCue:"Which change affects how much wall is available? Which affects how far oxygen must travel to reach blood?"
},{
 id:"f170-septal-openings",unit:"f170",area:2,section:"2.1.3",catchup:"2.1.3",type:"diagram",level:"apply",figure:"practice-septal-openings",
 stem:"Each heart diagram shows one gap in the wall separating the two sides. Which gap connects the atria, and which connects the ventricles?",
 options:["P connects the ventricles (VSD). Q connects the atria (ASD).","P connects the atria (ASD). Q connects the ventricles (VSD).","Both gaps connect the atria (ASD).","Both gaps connect the ventricles (VSD)."],
 correct:1,
 model:"P connects the atria (atrial septal defect). Q connects the ventricles (ventricular septal defect).",
 explain:"Trace the gap from one chamber to the other. P is between the two upper chambers, the atria. Q is between the two lower chambers, the ventricles.",
 optionFeedback:["The labels are swapped. Find the two chambers that share each gap before naming it.","","Check Q. Its gap is below the dividing line between the upper and lower chambers.","Check P. Its gap is above the dividing line between the upper and lower chambers."],
 misconception:"Atrial and ventricular septal defects are named for the chambers the hole connects.",
 correctionHint:"Start with the gap in P. Is it level with the upper or lower chambers?",
 hintCue:"Look at which pair of chambers shares each gap."
});
additions.push({
 id:"f171-route-evidence-transfer",unit:"f171",area:1,section:"1.3.1",catchup:"1.3.1.bacteria",type:"single",level:"apply",
 stem:"A fictional report describes three exposures: A, bacteria pass between people when an infected wound touches broken skin; B, bacteria are inhaled in shared air; C, an infected tick bites a person. Which classification matches the evidence?",
 options:["A direct contact; B air; C vector", "A air; B direct contact; C contaminated food", "A vector; B air; C direct contact", "A direct contact; B vector; C air"],correct:0,
 model:"A is direct contact, B is airborne exposure and C involves a tick vector.",
 explain:"Follow how the organism moves between sources and hosts. Broken skin is an entry portal in A and C; it does not make the routes identical.",
 optionFeedback:["","The report describes touching in A and inhalation in B; no food exposure is described.","A involves touching, whereas C involves an organism carrying the pathogen.","B describes inhalation and C identifies a tick carrying infection."],
 misconception:"A route of transmission and a portal of entry describe different parts of an exposure.",hintCue:"Find how the pathogen travels before identifying where it enters."
},{
 id:"f171-risk-evidence-transfer",unit:"f171",area:1,section:"1.2.2",catchup:"1.2.1.airways",type:"single",level:"apply",
 stem:"In a study, COPD was more common in people who worked with dust. The study did not record age or smoking. Which conclusion is correct?",
 options:["Dust is linked with COPD, but age or smoking may explain it.","Dust is the main cause of COPD in this group of workers.","Smoking does not affect COPD, because it was not recorded.","Less dust at work would prevent most cases of COPD."],correct:0,
 model:"Dust is linked with COPD, but age or smoking may explain it.",
 explain:"The people who worked with dust may also be older or smoke more. The study cannot separate these factors.",
 optionFeedback:["","The study did not check smoking or age, so the cause is not clear.","A factor can matter even if nobody recorded it.","The study shows a link. It does not show what would happen if the dust changed."],
 misconception:"A risk factor makes a disease more likely. It does not make it certain.",hintCue:"Consider what else might differ between the groups."
},{
 id:"f170-receptor-response-transfer",unit:"f170",area:1,section:"1.1.4",catchup:"1.1.4.surface",type:"single",level:"apply",
 stem:"A signal molecule makes cells take up more glucose. Blocking its surface receptor stops the increase, but some glucose still enters. What does this suggest?",
 options:["The receptor starts a response that increases uptake","The receptor is the channel that glucose passes through","Blocking the receptor stops all glucose from entering","The signal molecule carries glucose into the cell"],correct:0,
 model:"The receptor starts a response that increases uptake",
 explain:"A receptor can relay a signal to processes inside the cell. A change in uptake after blocking binding does not establish that the receptor carries glucose across the membrane.",
 optionFeedback:["","Cells still take up glucose without the signal.","The cells still take up some glucose.","The signal binds a receptor. It does not carry glucose."],
 misconception:"A membrane receptor can change transport without being the transporter.",hintCue:"Separate detection of the signal from movement of glucose."
},{
 id:"f170-cytokinesis-evidence-transfer",unit:"f170",area:1,section:"1.1.5",catchup:"1.1.5",type:"single",level:"apply",
 stem:"An animal cell has two nuclei. Then a furrow closes and two cells form. What is the furrow doing?",
 options:["Cytokinesis is dividing the cytoplasm","The DNA is being copied before the nucleus divides","The sister chromatids are being pulled apart","The second nucleus is being formed"],correct:0,
 model:"Cytokinesis is dividing the cytoplasm",
 explain:"Chromosome separation and re-formation of nuclei are events of nuclear division. Cytokinesis separates the cell contents; two nuclei alone do not establish two separate cells.",
 optionFeedback:["","DNA is copied earlier, in interphase.","The chromosome groups had already separated.","Both nuclei were already there."],
 misconception:"Nuclear division and division of the whole cell are distinguishable events.",hintCue:"Track the cell boundary as well as the nuclei."
},{
 id:"f171-tb-symptom-evidence-transfer",unit:"f171",area:1,section:"1.3.2",catchup:"1.3.1.bacteria",type:"single",level:"apply",
 stem:"A patient has a cough, fatigue and a measured fever. A student says that this proves TB. Which reply is correct?",
 options:["These findings fit TB, but other diseases also cause them.","These findings prove TB, because the fever was measured.","These findings rule out TB, because fatigue is only a symptom.","These findings show that he can infect other people."],correct:0,
 model:"These findings fit TB, but other diseases also cause them.",
 explain:"Signs and symptoms tell a doctor what to test for. A test of the sputum can confirm TB.",
 optionFeedback:["","A measured fever is a sign. It does not show the cause.","Fatigue is common in TB.","The cause is not known yet, so this cannot be decided."],
 misconception:"A symptom can fit more than one disease.",hintCue:"Could another disease cause the same findings?"
});
additions.push({
 id:"f170-phage-micrograph-evidence",unit:"f170",area:4,section:"4.1.5",catchup:"4.1.5",type:"diagram",level:"apply",
 stem:"The image was taken with an electron microscope. Many of the particles have a head and a thin tail. What are they?",
 figure:{src:"/assets/micrographs/hb-phage-tem.png",width:893,height:1214,
  alt:"A grey electron micrograph shows several small particles. Many have a roughly polygonal head with a narrow tail-like extension. Two particles have numbered pointers; a scale bar is shown.",
  credit:"Šimoliūnas and colleagues",licenceName:"CC BY 4.0",adaptation:"Unchanged Commons extract",
  source:"https://commons.wikimedia.org/wiki/File:Viruses-07-02932-g002B-T4.png",licence:"https://creativecommons.org/licenses/by/4.0/"},
 options:["Bacteriophages, which are viruses that infect bacteria","Bacteria, which have a cell wall and cytoplasm","Mitochondria, which have a folded inner membrane","Sperm cells, which have a head, a tail and a nucleus"],
 correct:0,model:"They are bacteriophages.",
 explain:"A bacteriophage has a head with straight sides and a thin tail. The head contains its genetic material.",
 optionFeedback:[null,"Bacteria are much larger. Most are rods, spheres or spirals.","A mitochondrion is a larger oval shape with folded membranes inside.","A sperm cell is far larger. Look at the scale bar. The heads here also have straight sides."],
 misconception:"A head and a tail do not always mean a sperm cell. Use the scale bar to check the size.",
 hintCue:"Use the scale bar. Are these particles larger or smaller than a cell?"
},{
 id:"f170-microbe-scale-comparison",unit:"f170",area:4,section:"4.1.5",type:"number",level:"apply",
 stem:"In one image, a scale bar representing 200 nm spans 24 image units and a bacterium spans 144 of the same units. A virus is 80 nm across. How many times greater is the bacterium's stated linear dimension?",
 correct:15,answerUnit:"times",tolerance:0.001,
 model:"15 times",
 explain:"The bacterium spans ⟦144|24⟧ = 6 scale-bar lengths. Its stated length is 6 × 200 = 1200 nm. Compare like units: ⟦1200|80⟧ = 15. This is a comparison of linear dimensions, not volumes.",
 misconception:"Use the ratio between the bacterium and the scale bar in the same image; do not compare image units directly with nanometres.",
 hintCue:"First find how many scale-bar lengths span the bacterium, then compare the actual dimensions in the same unit."
},{
 id:"f170-phage-entry-evidence",unit:"f170",area:4,section:"4.1.5",catchup:"4.1.5",type:"written",level:"stretch",
 stem:"Equal numbers of two phage types are mixed with comparable bacterial cultures. Later, less phage genetic material is detected inside cells in the culture given type B. Explain whether this shows that type B attached less well. Describe one observation that would test this.",
 model:"No. The result could reflect less attachment, less delivery after attachment, or a change in the amount of detectable viral material after entry. Compare how many particles of each type bind to bacterial surfaces under comparable conditions. Less binding would support an attachment explanation; similar binding would leave delivery and post-entry changes as possible explanations. Neither observation alone proves a unique cause.",
 explain:"The evidence concerns material detected inside cells at a later time. Attachment, delivery and changes after entry are distinct possibilities, and the result does not measure attachment directly. Other valid observations that distinguish the steps can also be credited.",
 markPoints:["Less genetic material detected inside cells does not by itself establish less attachment to the surface.","Reduced delivery after attachment, or a change in detectable material after entry, could also explain the result.","A count of particles bound to bacterial surfaces under comparable conditions would test attachment more directly. Less binding would support that explanation; similar binding would leave delivery or post-entry changes possible. Neither result establishes a unique cause."],
 misconception:"A result after several steps does not on its own identify which earlier step differed.",
 hintCue:"Which step has actually been measured? What could be observed before genetic material enters?"
});
additions.push({
  "id": "f170-organelle-export-evidence",
  "unit": "f170",
  "area": 1,
  "section": "1.1.3",
  "catchup": "1.1.3",
  "type": "written",
  "level": "stretch",
  "stem": "Before and after a treatment, cells make a secretory protein at the same rate. After treatment, more of that protein is found in the Golgi of these cells and less is released per hour. A student says the ribosomes have stopped working. Outline a better explanation, and explain why the observations do not identify the exact cause.",
  "markPoints": [
    "The unchanged production rate does not support the claim that ribosomes stopped making this protein.",
    "A later step in processing or export could be affected; for example, fewer vesicles may leave the Golgi, so protein could accumulate there and less reach the cell surface.",
    "The observations do not directly measure the individual transport steps. Another problem affecting Golgi processing or export could also contribute; further evidence would be needed."
  ],
  "model": "The protein is still made at the same rate, so the evidence does not support stopped ribosomes. A later step could be affected: for example, fewer transport vesicles could leave the Golgi, allowing protein to accumulate there while less reaches the surface for release. The measurements do not show each step or identify the cause, so a different problem in Golgi processing or export is also possible. Other biologically sound explanations consistent with the observations may be valid.",
  "explain": "Use all the observations: synthesis is unchanged, more protein is found in the Golgi, and less is released. A plausible mechanism is not a proven cause.",
  "misconception": "A failure to release a protein does not necessarily mean that its synthesis stopped.",
  "hintCue": "Which observation concerns production, and which concerns what happens afterwards?",
  "samAligned": false,
  "markNotes": [
    {
      "accept": [
        "Unchanged synthesis of this protein contradicts stopped synthesis as the explanation."
      ],
      "notEnough": [
        "Ribosomes stopped making the protein."
      ]
    },
    {
      "accept": [
        "A plausible processing or export defect after synthesis explains the changed distribution and lower release.",
        "Another biologically sound mechanism consistent with all the observations."
      ],
      "notEnough": [
        "The Golgi is faulty, without explaining the observed change."
      ]
    },
    {
      "accept": [
        "The measurements do not directly observe each step; several mechanisms remain possible."
      ],
      "notEnough": [
        "The observations prove vesicles cannot leave the Golgi."
      ]
    }
  ]
});
additions.push({
  "id": "case-f171-peak-flow-pattern",
  "unit": "f171",
  "area": 4,
  "section": "4.2.2",
  "type": "written",
  "level": "stretch",
  "marks": 6,
  "caseTitle": "What do the readings show?",
  "stem": "A person with asthma uses an inhaler each morning and records peak flow before breakfast. The timing of the inhaler relative to each reading is unknown. By day 3 they report easier breathing. Analyse the readings and whether the inhaler caused the change. Outline how to improve the evidence.",
  "evidenceTable": {
    "caption": "Fictional peak-flow record",
    "columns": [
      "Day",
      "Peak flow (L/min)",
      "Note"
    ],
    "rows": [
      [
        "1",
        "260",
        "One attempt"
      ],
      [
        "2",
        "320",
        "One attempt; did not breathe in fully first"
      ],
      [
        "3",
        "300",
        "One attempt"
      ]
    ]
  },
  "markPoints": [
    "The recorded peak flow is higher on day 3 than day 1, but it falls from day 2 to day 3; the three values do not show a steady rise.",
    "The incomplete inhalation on day 2 and single attempts limit comparability; a technique effect cannot be quantified from these data.",
    "The report of easier breathing is relevant but subjective; morning peak flow does not describe every point in the day.",
    "An inhaler may improve airflow by reducing airway narrowing, but no comparison without the inhaler and no control of other influences is provided, so these observations alone do not establish cause.",
    "At each measurement, use agreed, consistent technique: take three attempts and record the highest valid peak-flow reading.",
    "Record inhaler timing alongside further readings and symptoms, so the clinician can compare measurements made under similar conditions."
  ],
  "markNotes": [
    {
      "accept": [
        "Day 3 is 40 L/min higher than day 1, but lower than day 2"
      ],
      "notEnough": [
        "Peak flow rises every day"
      ]
    },
    {
      "accept": [
        "Only one attempt was made and day 2 used different technique, so readings may not be comparable"
      ],
      "notEnough": [
        "Day 2 must be wrong"
      ]
    },
    {
      "accept": [
        "Easier breathing is reported, but one morning reading cannot establish airflow throughout the day"
      ],
      "notEnough": [
        "They felt better, so all readings are normal"
      ]
    },
    {
      "accept": [
        "The inhaler might reduce airway narrowing, but other influences and unknown timing prevent a causal conclusion"
      ],
      "notEnough": [
        "A later higher reading proves the inhaler worked"
      ]
    },
    {
      "accept": [
        "Use consistent technique and record the highest of three valid attempts"
      ],
      "notEnough": [
        "Take an average without considering technique"
      ]
    },
    {
      "accept": [
        "Record inhaler timing with further readings and symptoms for comparison by the clinician"
      ],
      "notEnough": [
        "Collect more numbers without making the conditions comparable"
      ]
    }
  ],
  "model": "The recorded day 3 value is 40 L/min above day 1, although day 2 was higher, so the record does not show a steady rise. Easier breathing is useful information alongside the readings, but neither establishes what happened throughout each day. The day 2 attempt without a full prior breath and one attempt per day make comparisons less reliable.\n\nThe inhaler might reduce airway narrowing and improve airflow, but other influences and measurement variation are not controlled, the timing relative to each reading is unknown, and there is no comparison without it.\n\nUsing the agreed method, taking three attempts at each measurement and recording the highest valid reading, noting inhaler timing and tracking symptoms would give the clinician a more useful pattern. The record alone does not prove the inhaler caused the change.",
  "explain": "Separate observations and reported symptoms from a causal explanation. Consider the timing, technique and what the measurements do not cover before suggesting comparable follow-up.",
  "misconception": "A higher reading after a treatment does not by itself show that the treatment caused the difference or that function stayed improved all day.",
  "hintCue": "What changed in the readings and how comparable are the attempts?",
  "levelsNote": "These points illustrate possible lines of reasoning, rather than one required sentence per mark. Connect observations to their implications, qualify the causal claim and justify improved evidence. Other sound, well-linked analyses may be valid.",
  "samAligned": false
});
additions.push({
 id:"f170-cheek-organelle-evidence", unit:"f170", area:1, section:"1.1.1", catchup:"1.1.3.evidence", type:"written", level:"apply",
 figure:{
  src:"/assets/micrographs/buccal-feulgen.webp", width:620, height:634,
  alt:"A stained cheek cell has a broad, pale interior containing one much darker, rounded patch. A black scale bar lies outside the cell.",
  credit:"Samah Abd-Elrahim Batran and colleagues, figure 5a", licenceName:"CC BY 4.0", adaptation:"Control panel extracted and converted to WebP.",
  source:"https://doi.org/10.21203/rs.3.rs-7919116/v1", licence:"https://creativecommons.org/licenses/by/4.0/"
 },
 stem:"This light micrograph shows a human cheek cell treated with a stain that binds to DNA. Identify the most prominent stained organelle and explain your answer using the image.",
 markPoints:["The organelle is the nucleus.","One relatively large region within the cell stains strongly, showing that DNA is concentrated there. Accept equivalent descriptions."],
 model:"The nucleus is visible as one large dark patch within the paler cell. Strong staining there indicates a concentration of DNA.",
 explain:"Saying that a nucleus contains genetic material gives its biology. Connect that knowledge to the location and staining you can see in this particular cell.",
 misconception:"A dark patch alone does not identify an organelle in every preparation. Use the stain and the appearance of the region together.",
 hintCue:"Compare the staining inside the cell with the surrounding cell material."
},{
 id:"f171-hearing-study-design", unit:"f171", area:5, section:"5.2", catchup:"5.2.method", type:"written", level:"apply",
 stem:"All staff working in a car factory initially had normal hearing. Five years of noise measurements and hearing checks are available.\n\nChoose a cohort or case-control design to compare hearing-loss risk in quieter and noisier jobs. Explain how to compare risks and state one limitation.",
 markPoints:["Use a cohort design. Group staff by their earlier noise exposure.","Within each group, divide the number who developed hearing loss by the number at risk at the start (with suitable follow-up). Compare the proportions.","Different use of hearing protection could affect hearing loss as well as the recorded workplace noise. Accept another reasoned limitation."],
 model:"Use the records as a cohort. Group staff by their noise exposure, then use the later checks to calculate the proportion in each group who developed hearing loss. If staff in noisier jobs used hearing protection more often, their measured workplace noise could overstate the difference in noise reaching their ears.",
 explain:"Historical records can support either design. Here the clinic has the whole starting group, so it can estimate risk within each exposure group. Selecting cases and controls by hearing outcome would lose those denominators.",
 misconception:"Using old records does not make a study case-control. Look at how people enter the comparison.",
 hintCue:"What starting group would you need for each proportion?"
});
/* 20 December 2026: questions for specification statements with no earlier coverage (F170 2.1.3, 2.2.2, 2.2.3, 3.1.1, 3.2.2, 3.3.1, 4.1.4; F171 2.1, 2.2, 3.2.1). */
additions.push({
 id:"f170-colon-narrowing",
 unit:"f170",
 area:2,
 section:"2.1.3",
 catchup:"2.1.3.bowel",
 type:"single",
 level:"apply",
 stem:"A growth in the colon wall narrows the passage through the colon. Which finding would this most directly explain?",
 options:["Blood glucose stays high because less insulin is released.", "Faeces pass through more slowly, so the person may be constipated.", "Fat is digested less well because enzymes cannot reach the small intestine.", "The stomach makes less acid after meals."],
 correct:1,
 model:"A narrowed colon makes it harder for faeces to pass, so they move more slowly and the person may be constipated.",
 explain:"Match the organ to its job. The colon forms and moves faeces, so a narrowing in its wall most directly affects how faeces pass.",
 optionFeedback:["Insulin comes from the islets of the pancreas. A growth in the colon wall does not change it directly.", "", "That fits a blocked pancreatic duct. The colon comes after the small intestine.", "Acid is made by the stomach lining. A narrowed colon does not change it."],
 misconception:"A symptom follows from where the tissue change is. A change in the colon does not directly affect enzymes made in the pancreas or acid made in the stomach.",
 correctionHint:"Which organ is the growth in, and what does that organ move?",
 hintCue:"Name the organ with the growth, then say what normally passes through it."
},{
 id:"f170-pancreas-duct-block",
 unit:"f170",
 area:2,
 section:"2.1.3",
 catchup:"2.1.3.bowel",
 type:"single",
 level:"apply",
 stem:"A fictional tumour blocks the duct from the pancreas to the small intestine. The islets still work normally. Which change is most likely?",
 options:["Blood glucose rises because the islets cannot release insulin.", "Red blood cells fall because less erythropoietin is made.", "Fat is digested less well because enzymes cannot reach the small intestine.", "The colon takes back less water from the faeces."],
 correct:2,
 model:"Digestive enzymes reach the small intestine along the duct. If it is blocked, fewer enzymes arrive, so fat is digested less well.",
 explain:"The pancreas has two outputs. Enzymes go along a duct to the small intestine. Hormones from the islets go into the blood. A blocked duct affects the enzymes.",
 optionFeedback:["The islets still work normally, and insulin goes into the blood, not along the duct.", "Erythropoietin is made by the kidneys, not the pancreas.", "", "Water is taken back in the colon. A blocked pancreatic duct changes digestion earlier in the gut."],
 misconception:"Pancreatic disease can affect enzymes, hormones or both. Decide which output the tumour blocks or damages.",
 correctionHint:"Which output of the pancreas travels along the duct?",
 hintCue:"The islets still work, so ask what travels along the duct."
},{
 id:"f170-somatostatin-source",
 unit:"f170",
 area:3,
 section:"3.1.1",
 catchup:"3.1.1.sources",
 type:"single",
 level:"apply",
 stem:"Which row correctly gives where somatostatin is made and one thing it does?",
 options:["Thyroid gland; it lowers the concentration of calcium in the blood.", "Kidneys; it makes the bone marrow produce more red blood cells.", "Adrenal glands; it raises heart rate to prepare the body for action.", "Pancreatic islets; it reduces the release of other hormones."],
 correct:3,
 model:"Somatostatin is made by delta cells in the islets of Langerhans in the pancreas. It reduces the release of other hormones, including insulin and glucagon.",
 explain:"Match each hormone to its gland and job. The other three rows describe calcitonin, erythropoietin and adrenaline.",
 optionFeedback:["That describes calcitonin, which the thyroid gland makes.", "That describes erythropoietin, which the kidneys make.", "That describes adrenaline, which the adrenal glands make.", ""],
 misconception:"Each named hormone has its own gland and job. Do not match a hormone to a job from another hormone.",
 correctionHint:"Which of the seven named hormones is made in the pancreatic islets besides insulin?",
 hintCue:"Somatostatin is made in the same clusters of cells as insulin."
},{
 id:"f170-variation-hormones",
 unit:"f170",
 area:3,
 section:"3.3.1",
 catchup:"3.3.1.variation",
 type:"single",
 level:"apply",
 stem:"A person has a variation in sex traits (intersex). What could cause this?",
 options:["A person makes too many gametes after puberty", "Hormones, or the body’s response to them, differ", "An infection after birth always causes it", "The person can never develop adult sexual features"],
 correct:1,
 model:"Hormones, or the body’s response to them, differ",
 explain:"Hormones help to direct development before birth and affect secondary sexual characteristics and gamete production later. Differences in them can lead to differences in structures.",
 optionFeedback:["Sex traits mostly form before birth and at puberty.", "", "It is not caused by an infection.", "Many people do develop them."],
 misconception:"A variation in sex traits is not an illness, and it arises from differences in development, not from a later infection.",
 correctionHint:"Think about what hormones do during development.",
 hintCue:"Ask what hormones do before birth and which structures they help to direct."
},{
 id:"f170-cns-plane",
 unit:"f170",
 area:3,
 section:"3.2.2",
 catchup:"3.2.2.planes",
 type:"single",
 level:"apply",
 figure:{src:"/assets/micrographs/wellcome-normal-brain-sagittal-mri.webp",width:760,height:762,
  alt:"A black and white MRI scan of a head from the side, front to the left, cut down the middle. The large folded cerebrum fills the top of the skull, with the cerebellum, which has a branching pattern, at the back below it. The brainstem runs down from beneath the cerebrum and continues as the narrow spinal cord into the neck. The face and the throat are also in the image. A 5 centimetre scale bar is on the right.",
  credit:"Normal brain. 6. Sagittal MRI scan, Wellcome Collection",licenceName:"CC BY 4.0",adaptation:"Resized and converted to WebP",
  source:"https://wellcomecollection.org/works/cxzcadnc",licence:"https://creativecommons.org/licenses/by/4.0/"},
 stem:"The scan shows a cut through the brain and spinal cord. Which kind of section is shown, and why?",
 options:["Transverse, because it cuts across and shows one level only.", "Transverse, because it cuts from top to bottom through the brain.", "Vertical, because it cuts across the organ at a single level.", "Vertical, because it cuts from top to bottom through the organ."],
 correct:3,
 model:"Structures stacked one above another appear together only in a cut from top to bottom. That is a vertical section.",
 explain:"Decide how the cut runs. A cut from top to bottom shows structures stacked in one image. A cut across shows only one level.",
 optionFeedback:["Several regions stacked one above another cannot all appear in a cut across at one level.", "A cut from top to bottom is a vertical section, not a transverse one.", "A cut across at a single level is a transverse section.", ""],
 misconception:"Transverse means cut across, and vertical means cut from top to bottom. Use the cut to decide what the image can show.",
 correctionHint:"Which cut can show structures stacked one above another?",
 hintCue:"Ask whether the image shows one level or several levels stacked together."
},{
 id:"f170-sex-pili",
 unit:"f170",
 area:4,
 section:"4.1.4",
 catchup:"4.1.4",
 type:"single",
 level:"apply",
 stem:"Two bacterial cells are joined by a sex pilus and DNA passes from one cell to the other. Why is this not binary fission?",
 options:["Binary fission is a process that only happens in human cells.", "Binary fission makes two cells from one, but no new cell forms here.", "DNA cannot pass from one bacterial cell to another by any route.", "Binary fission makes daughter cells that differ a lot from the parent."],
 correct:1,
 model:"Binary fission makes two cells from one. Passing DNA through a sex pilus makes no new cell, so it is not reproduction.",
 explain:"Reproduction makes new individuals. Binary fission does that. A sex pilus joins two existing cells so DNA can pass between them, so the number of cells does not change.",
 optionFeedback:["Binary fission is how bacteria divide. It does not happen in human cells.", "", "A sex pilus is a route by which DNA can pass between bacterial cells.", "Binary fission is asexual, so daughter cells are identical to the parent unless a mutation occurs."],
 misconception:"Passing DNA between bacteria through a sex pilus is not reproduction, because no new cell is made.",
 correctionHint:"Count the cells before and after each process.",
 hintCue:"Compare the number of cells before and after the process."
},{
 id:"f170-radial-pulse-rate",
 unit:"f170",
 area:2,
 section:"2.2.3",
 catchup:"2.2.3.tools",
 type:"single",
 level:"core",
 stem:"A nurse counts 21 beats at the wrist in 15 seconds. What is the pulse rate in beats per minute?",
 options:["21 beats per minute", "42 beats per minute", "84 beats per minute", "105 beats per minute"],
 correct:2,
 model:"There are four 15-second periods in a minute, so 21 × 4 = 84 beats per minute.",
 explain:"Scale the count to one minute. Four 15-second periods make a minute, so multiply by 4.",
 optionFeedback:["This is the count for 15 seconds. Scale it up to one minute.", "This scales the count to 30 seconds. A minute is twice as long again.", "", "This multiplies by 5. There are four 15-second periods in a minute."],
 misconception:"A pulse count for part of a minute must be scaled to a full minute.",
 correctionHint:"How many 15-second periods are there in one minute?",
 hintCue:"How many 15-second periods make one minute?"
},{
 id:"f170-colonoscopy-reason",
 unit:"f170",
 area:2,
 section:"2.2.3",
 catchup:"2.2.3.tools",
 type:"single",
 level:"apply",
 stem:"A doctor thinks the lining of the colon is bleeding. Why use a colonoscopy?",
 options:["It measures the pulse rate of the blood vessels in the colon", "It takes an X-ray picture through the wall of the abdomen", "It measures how much blood has been lost in the past week", "It shows the lining directly and can take a sample"],
 correct:3,
 model:"It shows the lining directly and can take a sample",
 explain:"Choose the tool that can show the colon. A radial pulse cannot show where bleeding is. A colonoscopy can.",
 optionFeedback:["A colonoscopy is a camera. It does not measure a pulse.", "A colonoscopy uses a camera inside the colon.", "It shows where bleeding comes from, not how much was lost.", ""],
 misconception:"A tool must be able to show the part of the body in question. A pulse reading cannot locate bleeding in the colon.",
 correctionHint:"Which tool can show the inside of the colon?",
 hintCue:"Ask which tool can show the inside of the colon."
},{
 id:"f170-skin-vessels-heat",
 unit:"f170",
 area:2,
 section:"2.2.2",
 catchup:"3.1.2.temperature",
 type:"single",
 level:"apply",
 stem:"On a hot day, the blood vessels supplying the skin widen. How does this help thermoregulation?",
 options:["Less blood flows near the skin, so less heat is lost", "More blood flows near the skin, so more heat is made", "More blood flows near the skin, so more heat is lost", "The vessels move nearer the surface, so sweat can leak out"],
 correct:2,
 model:"More blood flows near the skin, so more heat is lost",
 explain:"The blood carries heat from the body to the skin. More blood near the surface means more heat can be transferred to cooler surroundings.",
 optionFeedback:["Wider vessels let more blood flow near the skin.", "The blood carries heat there. It does not make more.", "", "Vessels do not move. Sweat comes from sweat glands."],
 misconception:"The circulatory system helps thermoregulation by changing how much blood flows near the skin surface.",
 correctionHint:"What does the blood carry to the skin when the vessels widen?",
 hintCue:"Ask what the blood carries and where more of it flows."
},{
 id:"f171-diet-iron-role",
 unit:"f171",
 area:2,
 section:"2.1",
 catchup:"2.1.diet",
 type:"single",
 level:"apply",
 stem:"A person with iron-deficiency anaemia gets a diet plan. How does the plan help?",
 options:["It cures every type of anaemia.", "It replaces the need for a blood test.", "It makes red blood cells live longer.", "It gives the body more iron."],
 correct:3,
 model:"It gives the body more iron.",
 explain:"Red blood cells need iron to make haemoglobin. The doctor also looks for the reason why the iron is low.",
 optionFeedback:["Some types of anaemia, such as sickle cell anaemia, are inherited. Iron does not cure them.", "Doctors still need to find out why her iron is low.", "Red blood cells live for about four months. The plan does not change this.", ""],
 misconception:"A diet plan supports treatment. It does not show why the iron is low.",
 correctionHint:"What is the programme replacing, and does it remove the cause?",
 hintCue:"Ask what the diet adds and what it leaves unchanged."
},{
 id:"f171-cognitive-therapy-benefit",
 unit:"f171",
 area:2,
 section:"2.2",
 catchup:"2.2.therapies",
 type:"single",
 level:"apply",
 stem:"A person with a long-term illness has cognitive therapy because she worries a lot. What benefit is most likely?",
 options:["The illness is cured by the therapy.", "Damaged nerves are repaired by the therapy.", "She copes better with worry in daily life.", "Her immune system becomes more active."],
 correct:2,
 model:"She copes better with worry in daily life.",
 explain:"Cognitive therapy changes how a person thinks about problems. It does not remove the illness.",
 optionFeedback:["The therapy helps her to live with the illness. It does not remove it.", "Talking therapy does not repair nerves.", "", "The therapy works on thoughts and actions, not on the immune system."],
 misconception:"Management therapies change how a person copes with a disease. They do not remove its cause.",
 correctionHint:"Is the therapy aimed at the cause of the disease or at coping with it?",
 hintCue:"Ask what the therapy works on: the cause of the illness or how the person copes."
},{
 id:"f171-cancer-immune-escape",
 unit:"f171",
 area:3,
 section:"3.2.1",
 catchup:"3.2.1.cancer",
 type:"single",
 level:"apply",
 stem:"The immune system can destroy abnormal cells. Why can cancer still develop?",
 options:["The immune system acts only against bacteria.", "Cancer cells enter the body from another person.", "Too many antibodies make cells divide.", "Some abnormal cells escape and keep dividing."],
 correct:3,
 model:"Some abnormal cells escape and keep dividing.",
 explain:"Cancer develops when abnormal cells divide without control and the immune system does not destroy them.",
 optionFeedback:["It also destroys cells that contain viruses, and some abnormal cells.", "Cancer cells come from the person’s own cells.", "Antibodies bind to antigens. They do not make cells divide.", ""],
 misconception:"The immune system removes many abnormal cells but not all of them, so cancer can still develop.",
 correctionHint:"Does the immune system remove every abnormal cell?",
 hintCue:"Ask whether the immune system removes every abnormal cell."
},{
 id:"f170-mtdna-mother",
 unit:"f170",
 area:1,
 section:"1.1.5",
 catchup:"1.1.5.inheritance",
 type:"single",
 level:"core",
 stem:"A mother has a disease caused by faulty mitochondrial DNA. The father's mitochondria are healthy. Which of their children could inherit the faulty mitochondria?",
 options:["Sons only", "Daughters only", "All of their children", "None of their children"],
 correct:2,
 model:"All of their children could inherit them, because the mitochondria of an embryo come from the egg.",
 explain:"Mitochondrial DNA is inherited from the mother, in the egg, by sons and daughters alike.",
 optionFeedback:["Sons and daughters both receive their mitochondria from the egg.", "Sons and daughters both receive their mitochondria from the egg.", "", "The egg supplies the mitochondria, so the mother's mitochondria are passed on."],
 misconception:"Mitochondrial DNA is inherited from the mother only, by all her children.",
 correctionHint:"Which gamete supplies the embryo's mitochondria?",
 hintCue:"Ask which gamete supplies the mitochondria."
},{
 id:"f170-muscle-deterioration-effect",
 unit:"f170",
 area:2,
 section:"2.1.3",
 catchup:"2.1.2.bonemuscle",
 type:"single",
 level:"core",
 stem:"The muscles used for breathing deteriorate in an older person. What is the most likely effect?",
 options:["Deeper breaths at rest", "Less air moved in each breath", "A larger surface area in the alveoli", "Faster diffusion across the alveoli"],
 correct:1,
 model:"Weaker muscles make less force, so less air is moved in each breath.",
 explain:"Deteriorating muscle fibres are smaller or fewer and make less force, so the chest volume changes less with each breath.",
 optionFeedback:["Weaker muscles cannot make deeper breaths.", "", "Muscle deterioration does not change the alveoli.", "Diffusion depends on the exchange surface, not on muscle strength."],
 misconception:"Muscle deterioration reduces the force a muscle makes, which reduces the function that depends on it.",
 correctionHint:"What do breathing muscles do to the volume of the chest?",
 hintCue:"Link muscle force to the volume of each breath."
},{
 id:"f170-broth-cloudy-limit",
 unit:"f170",
 area:4,
 section:"4.1.4",
 catchup:"4.1.4.cultures",
 type:"single",
 level:"core",
 stem:"A nutrient broth is cloudy after incubation. Which statement is a limitation of this observation?",
 options:["It shows that no bacteria grew at all", "It cannot show how many kinds of bacteria grew", "It proves that aseptic technique failed", "It gives an exact count of living cells"],
 correct:1,
 model:"It cannot show how many kinds of bacteria grew",
 explain:"A cloudy broth shows that microbes have grown. It does not separate different kinds, and dead cells still add to the cloudiness.",
 optionFeedback:["A cloudy broth suggests growth.", "", "The broth may hold the sample that was added on purpose.", "Cloudiness is not a count."],
 misconception:"A cloudy broth shows growth but not which bacteria, how many kinds or how many are alive.",
 correctionHint:"What can you not see in a cloudy liquid?",
 hintCue:"Ask what cloudiness cannot tell you."
},{
 id:"f171-occupation-impact",
 unit:"f171",
 area:1,
 section:"1.2.2",
 catchup:"1.2.2.causes",
 type:"single",
 level:"core",
 stem:"Injuries and diseases caused by work cost a country money. Why?",
 options:["Workers who are ill need care and lose work.", "Workers who are ill are paid more money.", "Workers who are injured pay more tax.", "Workers with injuries never go back to work."],
 correct:0,
 model:"Workers who are ill need care and lose work.",
 explain:"There is a cost for lost work, for health care and for support at home.",
 optionFeedback:["", "Many people earn less when they are ill.", "People who cannot work usually earn less, so they pay less tax.", "Many people return after treatment."],
 misconception:"Occupational injury and disease cause lost work and care costs as well as harm to health.",
 correctionHint:"What happens to a person's work when they are injured?",
 hintCue:"Think about lost work and the cost of care."
},{
 id:"f171-vaccine-class-choice",
 unit:"f171",
 area:3,
 section:"3.2.2",
 catchup:"3.2.2.classes",
 type:"single",
 level:"core",
 stem:"A patient has a weak immune system. Which type of vaccine is least suitable for them?",
 options:["A toxoid vaccine", "A subunit protein vaccine", "A live attenuated vaccine", "An inactivated vaccine"],
 correct:2,
 model:"A live attenuated vaccine, because the weakened pathogen could cause disease in a person with a weak immune system.",
 explain:"Live attenuated vaccines contain a weakened pathogen that still reproduces. A weak immune system may not control it.",
 optionFeedback:["A toxoid contains a harmless toxin and cannot cause infection.", "A subunit vaccine contains only chosen antigens.", "", "An inactivated vaccine contains killed organisms that cannot reproduce."],
 misconception:"Live attenuated vaccines are unsuitable for people with weak immune systems.",
 correctionHint:"Which vaccine contains a pathogen that can still reproduce?",
 hintCue:"Ask which vaccine contains a living pathogen."
},{
 id:"f170-gtt-curve-read",
 unit:"f170",
 area:2,
 section:"2.2.3",
 catchup:"3.1.2.monitoring",
 type:"single",
 level:"apply",
 stem:"In a glucose tolerance test, two people drink the same glucose solution. After two hours, person A's blood glucose is back near the starting value. Person B's is still very high. What does this suggest?",
 options:["Person A may have diabetes", "Person B may have diabetes", "Both people have diabetes", "The results differ, so the test must be repeated"],
 correct:1,
 model:"Person B may have diabetes, because their blood glucose stays high for longer.",
 explain:"In a healthy response, insulin brings blood glucose back towards the starting value within about two hours. A concentration that stays high suggests that this control is not working well.",
 optionFeedback:["Person A's glucose returned to the starting value, which is the expected response.", "", "Only person B's glucose stayed high.", "Two people can have different results. Compare each result with its starting value."],
 misconception:"A glucose tolerance test shows how well the body brings blood glucose back down after a glucose drink.",
 correctionHint:"Whose blood glucose stayed high?",
 hintCue:"Compare the two readings at two hours."
},{
 id:"f170-gtt-fasting-reason",
 unit:"f170",
 area:3,
 section:"3.1.2",
 catchup:"3.1.2.monitoring",
 type:"single",
 level:"core",
 stem:"Why must a person fast before a glucose tolerance test?",
 options:["So that food does not raise the starting level", "So that the kidneys can remove all glucose first", "So that no insulin is made during the test", "So that the drink is digested more slowly"],
 correct:0,
 model:"So that food does not raise the starting level",
 explain:"Recent food would raise blood glucose before the test begins. Fasting gives a baseline, so the change after the drink can be interpreted.",
 optionFeedback:["", "Healthy kidneys keep glucose in the blood. Fasting does not remove it all.", "The test needs the body to release insulin.", "The aim is a steady starting level."],
 misconception:"A fasting baseline means that the rise and fall in blood glucose are caused by the test drink alone.",
 correctionHint:"What would a recent meal do to blood glucose?",
 hintCue:"Ask what a meal would do to the first reading."
},{
 id:"f170-uterus-tissue-evidence",
 unit:"f170",
 area:3,
 section:"3.3.1",
 catchup:"3.3.1",
 type:"single",
 level:"apply",
 stem:"A tissue section shows a thick wall of smooth muscle around a lining that contains many glands. There are no follicles and no tubules. Which organ is it most likely from?",
 options:["An ovary", "A testis", "The uterus", "The prostate gland"],
 correct:2,
 model:"The uterus, which has a thick wall of smooth muscle and a lining with glands.",
 explain:"The uterus has a thick muscle wall and a glandular lining (the endometrium). An ovary would show follicles and a testis would show tubules.",
 optionFeedback:["An ovary would show follicles.", "A testis would show tubules where sperm are made.", "", "The question describes a lining with glands inside a thick muscle wall, as in the uterus."],
 misconception:"Each reproductive organ has features that identify it in a tissue section.",
 correctionHint:"Which organ has a thick muscle wall and a lining that thickens each month?",
 hintCue:"Use what is present and what is absent."
},{
 id:"f170-magnification-resolution",
 unit:"f170",
 area:1,
 section:"1.1.2",
 catchup:"1.1.2",
 type:"single",
 level:"core",
 stem:"A student enlarges a blurred light microscope image. Two structures that are close together still look like one. Which statement explains this?",
 options:["Magnification increased but resolution did not", "Resolution increased but magnification did not", "Both magnification and resolution increased", "The stain removed one of the structures"],
 correct:0,
 model:"Enlarging the image increases magnification only. Resolution, the ability to see two close points as separate, has not improved.",
 explain:"Magnification is how many times larger the image is. Resolution is the smallest distance at which two points can be seen as separate.",
 optionFeedback:["", "Better resolution would separate the two structures.", "If resolution had increased, the structures would look separate.", "A stain adds contrast; it does not remove structures."],
 misconception:"Magnifying an image does not add detail; detail depends on resolution.",
 correctionHint:"Which property lets you see two close points as separate?",
 hintCue:"Ask which property separates two close points."
},{
 id:"f171-history-purpose",
 unit:"f171",
 area:4,
 section:"4.1",
 catchup:"4.1",
 type:"single",
 level:"core",
 stem:"A patient has had a cough for eight weeks. Which question in the medical history is most useful for finding the cause?",
 options:["Has anyone in your family had diabetes?", "Do you smoke, or have you ever smoked?", "Do you have any problems with your sight?", "Have you ever broken a bone?"],
 correct:1,
 model:"Do you smoke, or have you ever smoked?",
 explain:"Smoking is a common cause of a long cough. The best questions are linked to the patient’s symptoms.",
 optionFeedback:["Diabetes does not usually cause a long cough.", "", "Problems with sight do not explain a cough.", "A broken bone does not explain a cough."],
 misconception:"A medical history is chosen to find information linked to the symptoms.",
 correctionHint:"Which answer could be linked to the lungs?",
 hintCue:"Pick the question linked to the symptom."
},{
 id:"f171-consultation-room",
 unit:"f171",
 area:4,
 section:"4.1",
 catchup:"4.1.practitioners",
 type:"single",
 level:"core",
 stem:"Which consultation room is most likely to help a patient to give a full and honest history?",
 options:["A busy corridor, with other patients nearby", "A private, quiet room, with chairs facing", "A room where the door is left wide open", "A room where the doctor types and looks away"],
 correct:1,
 model:"A private, quiet room where the patient and practitioner face each other.",
 explain:"Privacy and attention help a patient to talk about sensitive matters, so the history is fuller and the diagnosis more accurate.",
 optionFeedback:["A patient may hold back if others can hear.", "", "An open door reduces privacy.", "Looking away suggests that the practitioner is not listening."],
 misconception:"The design of the room and the practitioner's interpersonal skills both affect what a patient is willing to say.",
 correctionHint:"Where would you feel able to talk about something private?",
 hintCue:"Think about privacy and attention."
},{
 id:"f171-ms-ra-management-aim",
 unit:"f171",
 area:2,
 section:"2.2",
 catchup:"2.2.autoimmune",
 type:"single",
 level:"core",
 stem:"What is the main aim of treatment for multiple sclerosis and rheumatoid arthritis at present?",
 options:["To cure the disease completely", "To relieve symptoms and slow damage", "To replace the damaged cells", "To prevent infection by a pathogen"],
 correct:1,
 model:"To relieve symptoms, improve quality of life and slow further damage, because neither disease can be cured at present.",
 explain:"Both are autoimmune diseases that cannot yet be cured. Medication and supportive therapies manage them.",
 optionFeedback:["Neither disease can be cured at present.", "", "Present treatments cannot replace the damaged cells.", "These are autoimmune diseases, not infections."],
 misconception:"Management relieves symptoms and slows damage; it does not remove the cause.",
 correctionHint:"Can these diseases be cured at present?",
 hintCue:"Ask whether the cause can be removed."
},{
 id:"f171-retinal-management",
 unit:"f171",
 area:2,
 section:"2.2",
 catchup:"2.2",
 type:"single",
 level:"core",
 stem:"Why are diabetic retinopathy and macular degeneration managed and monitored, and not cured?",
 options:["Damaged cells of the retina cannot be replaced.", "The retina is infected by a virus.", "Glasses correct both diseases.", "Both diseases usually get better without any treatment."],
 correct:0,
 model:"Damaged cells of the retina cannot be replaced.",
 explain:"Treatment, such as laser therapy or injections, can slow the damage. It cannot bring back lost cells.",
 optionFeedback:["", "These diseases are not infections.", "Glasses focus light. They cannot replace damaged cells.", "Without treatment, sight can get worse."],
 misconception:"Management slows further damage to the retina; it does not restore lost cells.",
 correctionHint:"Can the retina repair itself?",
 hintCue:"Ask whether the damage can be reversed."
});
additions.push({
  id: "f171-diary-comparison", unit: "f171", area: 5, section: "5.1.1",
  source: "f171/a5#health-data-sources", register: "5.1.1-r03", level: "apply", type: "written",
  tariff: 2, listTitle: "Comparing two drinks diaries", listGroup: "sentences",
  tariffNote: "One mark for explaining the limitation and one for a fair comparison.",
  stem: "A patient’s drinks diary records 1.6 L on Monday and 0.9 L on Tuesday. Monday covers the whole day. Tuesday ends at noon. Explain why the totals cannot establish a fall in daily intake and how to compare the days fairly.",
  markPoints: [
    "Tuesday’s afternoon and evening intake is unknown, so the smaller recorded total could reflect the shorter recording period.",
    "Compare complete records over the same period, or compare morning intake on both days and limit the conclusion to mornings."
  ],
  markNotes: [
    {accept: ["Drinks after noon may be missing from Tuesday’s total."], notEnough: ["Tuesday is 0.7 L lower. That compares the records without checking their coverage."]},
    {accept: ["Obtain Tuesday’s afternoon and evening entries before comparing full days."], notEnough: ["Double Tuesday’s total. There is no evidence that the person drank the same amount after noon."]}
  ],
  model: "The Tuesday diary stops at noon, so 0.9 L could omit drinks later that day. Record a complete Tuesday before comparing daily totals.",
  explain: "If Monday’s morning entries can be separated, the two mornings can be compared straight away. That comparison answers a narrower question.",
  misconception: "An unrecorded afternoon does not establish zero intake.",
  hintCue: "What period does each total cover?"
});
additions.push({
  id: "f171-heat-data-sources", unit: "f171", area: 5, section: "5.1.1",
  source: "f171/a5#health-data-sources", register: "5.1.1-r01", level: "apply", type: "written",
  tariff: 3, listTitle: "Choosing sources for a heat study", listGroup: "sentences",
  tariffNote: "One mark for a suitable source for each quantity.",
  stem: "A health team is studying hot weather. Identify a source for each of three quantities: the pulse a nurse measured at a visit, what the patient drank before the visit, and the outdoor temperature in the district that day.",
  markPoints: [
    "The clinical record can give the pulse recorded by the nurse.",
    "A patient’s drinks diary or account can describe their intake before the visit.",
    "A dated local weather-station record can give outdoor temperature for the district."
  ],
  markNotes: [
    {accept: ["The nurse’s observation chart."], notEnough: ["A watch reading is a different observation from the nurse’s measurement."]},
    {accept: ["Ask the patient what they drank, or use their time-stamped food and drink log."], notEnough: ["The clinic’s recommended fluid intake records advice, not what was consumed."]},
    {accept: ["A local meteorological service’s measured temperature for that date."], notEnough: ["The patient’s thermometer reading describes body temperature unless the record specifies outdoor air."]}
  ],
  model: "Use the nurse’s observation chart for the measured pulse, the patient’s earlier drinks log for intake, and a local weather station’s daily record for outdoor temperature.",
  explain: "Match each source to the quantity, place and time. A patient’s diary can be incomplete, but it records a different kind of evidence from the nurse’s observation.",
  misconception: "One clinical record need not contain every quantity needed for a population study.",
  hintCue: "Who observed each quantity?"
}, {
  id: "f171-heat-report-finding", unit: "f171", area: 5, section: "5.1.2",
  source: "f171/a5#workflow", register: "5.1.2-r04", level: "apply", type: "written",
  tariff: 3, listTitle: "Reporting a clinic finding", listGroup: "sentences",
  tariffNote: "One mark for each proportion and one for a conclusion limited to the evidence.",
  evidenceTable: {caption: "Fictional clinic visits during two weeks", columns: ["Week", "Visits", "Visits reporting dizziness"], rows: [["Cooler week", "60", "9"], ["Hotter week", "100", "12"]]},
  stem: "A clinic manager says dizziness was more common among visits in the hotter week. Compare the proportions and state what the clinic should report.",
  markPoints: [
    "In the cooler week, dizziness was reported at 9 of 60 visits (15%).",
    "In the hotter week, dizziness was reported at 12 of 100 visits (12%).",
    "The proportion was lower in the hotter week despite the larger count. The comparison describes these clinic visits."
  ],
  markNotes: [
    {accept: ["15 per 100 visits in the cooler week."], notEnough: ["Nine visits. Compare the count with the total for its own week."]},
    {accept: ["12 per 100 visits in the hotter week."], notEnough: ["Dividing 12 by all 160 visits uses the wrong denominator."]},
    {accept: ["Among the recorded visits, the proportion fell by three percentage points."], notEnough: ["Heat prevents dizziness. The records cannot establish that cause."]}
  ],
  model: "Dizziness was reported at 15% of visits in the cooler week and 12% in the hotter week. The hotter week had more reports, but a smaller proportion of visits involved dizziness.",
  explain: "The clinic saw more visits in the hotter week. These figures describe the attendees and cannot establish how common dizziness was among all residents.",
  misconception: "A larger count can represent a smaller share when the number of visits increases.",
  hintCue: "Which total belongs with each count?"
});
additions.push({
  id: "f170-vessel-section-area", unit: "f170", area: 1, section: "1.1.2", catchup: "1.1.2.units",
  type: "number", level: "apply", tariff: 3, listTitle: "The area of a vessel lumen", listGroup: "calculate",
  stem: "A section through a blood vessel shows a circular lumen with a diameter of 0.60 mm. Calculate the area of the lumen to 2 significant figures. Use area = πr² and π = 3.14.",
  correct: 0.28, tolerance: 0, answerUnit: "mm²", model: "0.28 mm²",
  working: ["Radius = 0.60 ÷ 2 = 0.30 mm", "Area = 3.14 × 0.30² = 0.2826 mm²", "To 2 significant figures, the area is 0.28 mm²."],
  explain: "The radius runs from the centre to the edge of the lumen. Halve the diameter before squaring. The answer is an area, so its unit is mm².",
  numberFeedback: [[1.1, "This uses the full diameter in place of the radius."], [0.2826, "Your area is correct. Round the result to the precision requested."]],
  safeNumberFeedback: [0, 1], misconception: "Using the diameter as r gives four times the area.", hintCue: "Which distance does r represent?"
}, {
  id: "f171-monitoring-faulty-reading", unit: "f171", area: 4, section: "4.1", catchup: "4.1.goodpractice",
  type: "written", level: "apply", tariff: 3, listTitle: "Reporting a resting pulse", listGroup: "case",
  tariffNote: "One mark each for documenting the conditions, selecting comparable readings and checking the estimate.",
  stem: "A nurse records pulse rates of 72 and 75 beats per minute while a patient is resting, and 90 just after the patient stands up. Explain how the nurse should use these readings to report the patient’s mean resting pulse.",
  markPoints: ["Keep all three readings and label the conditions for each.", "Use only the resting readings in the resting mean because the conditions changed for the third reading.", "Repeat at rest under the original conditions to check the estimate."],
  markNotes: [
    {accept: ["Record 90 separately as a reading taken just after standing."], notEnough: ["Erase the highest reading."]},
    {accept: ["Report 73.5 beats per minute as the mean of the two resting measurements."], notEnough: ["Average all three because more readings always improve a mean."]},
    {accept: ["Allow the patient to rest again before checking the pulse in the same position."], notEnough: ["Take another reading without specifying the conditions."]}
  ],
  model: "Keep the 90 reading and label it as taken after standing. For the resting mean, use 72 and 75 because both were measured at rest. Their mean is 73.5 beats per minute. Check it by repeating the measurement after the patient rests in the original position.",
  explain: "The patient’s position changed. The higher reading can be a valid measurement under that condition.",
  misconception: "An unusual value alone does not show that the instrument is faulty.", hintCue: "Which readings answer the nurse’s question?"
});
additions.push({
  id: "f170-breathing-rate-from-volume", unit: "f170", area: 2, section: "2.2.3", catchup: "2.2.3",
  type: "number", level: "apply", tariff: 3, listTitle: "Breathing rate from air volume", listGroup: "calculate",
  stem: "A person breathes out 4.8 L of air in 40 seconds. Their mean tidal volume is 400 mL. Calculate their breathing rate in breaths per minute.",
  correct: 18, tolerance: 0, answerUnit: "breaths per minute", model: "18 breaths per minute",
  working: ["400 mL = 0.4 L per breath", "4.8 ÷ 0.4 = 12 breaths in 40 seconds", "12 × 60 ÷ 40 = 18 breaths per minute"],
  explain: "Alternatively, convert the total to 7.2 L per minute first. Dividing by 0.4 L per breath then gives the breathing rate.",
  numberFeedback: [[12, "This is the number of breaths during the recording. How long was the recording?"], [7.2, "This is a volume of air per minute. Use the volume of one breath as well."]],
  safeNumberFeedback: [0, 1], misconception: "Tidal volume is the air moved by one breath.", hintCue: "Use the same volume unit for both measurements."
});
var ids=new Set(bank.questions.map(function(q){return q.id;}));
additions.forEach(function(q){if(!ids.has(q.id)){bank.questions.push(q);ids.add(q.id);}});
})();

