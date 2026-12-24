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
    "stem": "Which investigation primarily studies physiology rather than anatomy?",
    "options": ["Measuring breathing-rate changes during exercise","Naming the four chambers of a dissected heart","Locating the pancreas in a dissected abdomen","Describing the shape of a vertebra in a skeleton"],
    "correct": 0,
    "model": "Measuring breathing-rate changes during exercise",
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
    "misconception": "A barrier is non-specific; producing antigen-specific antibodies belongs to adaptive immunity.",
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
    "misconception": "Antibodies may help recognition, but they do not themselves engulf bacteria.",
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
    "misconception": "Plasma cells mainly secrete antibodies; they are not the main histamine-releasing cells in tissues.",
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
    "misconception": "Antigens do not transform into antibodies, and erythrocytes do not produce immunoglobulins.",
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
    "misconception": "An immunodeficiency is impaired defence; it is not the same as an autoimmune attack on self.",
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
    "misconception": "An autoimmune disease should not be described as a general lack of immunity.",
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
    "stem": "Why can immunosuppressant medicines help after an organ transplant, yet create a new health risk? Give TWO linked points.",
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
    "stem": "What is the main role of mRNA delivered by an mRNA vaccine?",
    "options": [
      "It instructs some recipient cells to make a selected antigen",
      "It directly supplies ready-made antibodies to the recipient",
      "It acts as a living attenuated bacterium in the body",
      "It inserts itself into the recipient's chromosomal DNA"
    ],
    "correct": 0,
    "model": "Instructions for making a selected antigen",
    "explain": "Delivered mRNA can be translated by cells into a protein antigen, which can provoke an adaptive immune response.",
    "misconception": "mRNA vaccination does not require integration into the cell's chromosomal DNA.",
    "hintCue": "Think about what ribosomes do with a messenger RNA molecule."
  },
  {
    "id": "f171-vaccine-live",
    "unit": "f171",
    "area": 3,
    "section": "3.2.2",
    "type": "written",
    "level": "apply",
    "stem": "Give ONE potential benefit and ONE limitation of using a live attenuated vaccine.",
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
    "misconception": "Palliative care is not synonymous with giving up all disease-directed treatment.",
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
    "stem": "Why are measurements repeated under similar conditions when monitoring a chronic condition?",
    "options": [
      "To compare change over time more meaningfully",
      "To check whether the condition has been cured",
      "To find the single reading closest to the true value",
      "To avoid asking the patient about symptoms"
    ],
    "correct": 0,
    "model": "To make changes over time more comparable.",
    "explain": "Standardised repeat measurements help distinguish trends from variation caused by technique or changing conditions.",
    "misconception": "A series of results needs interpretation; identical values are not expected or necessary.",
    "hintCue": "Think about whether a difference between visits reflects the patient or a changed measurement method."
  },
  {
    "id": "f171-pkd-physiology",
    "unit": "f171",
    "area": 1,
    "section": "1.2.1",
    "type": "single",
    "level": "apply",
    "stem": "Polycystic kidney disease damages kidney tissue over time. Which body function may be reduced?",
    "options": ["Removing metabolic wastes and regulating body-fluid composition","Secreting digestive enzymes into the small intestine","Moving air into and out of the lungs during breathing","Producing antibodies in the lymph nodes and spleen"],
    "correct": 0,
    "model": "Kidney filtration and regulation of body-fluid composition.",
    "explain": "Loss of functioning kidney tissue can impair removal of wastes and regulation of water and dissolved ions.",
    "misconception": "The kidney's main role is not the digestion of food or ventilation of the lungs.",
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
    "misconception": "Anaemia is not caused simply by an absence of oxygen in inhaled air.",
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
    "stem": "Why is routine vaccination primarily a preventative intervention?",
    "options": [
      "It prepares specific immune responses before a later infection",
      "It treats the symptoms once an infection has started",
      "It kills the pathogens already inside the body",
      "It restores organs already damaged by a disease"
    ],
    "correct": 0,
    "model": "Vaccination primes adaptive immunity in advance of future exposure.",
    "explain": "Vaccination aims to reduce the risk or severity of subsequent illness by stimulating an antigen-specific immune response.",
    "misconception": "Vaccination is generally preventative, not a treatment that immediately cures an existing infection.",
    "hintCue": "Consider the timing: how does the immune system change before the pathogen is encountered?",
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
    "stem": "Why might an asthma clinic monitor a patient's breathing measurements over several visits?",
    "options": [
      "To recognise changes in control and inform care decisions",
      "To check that the readings are the same at each appointment",
      "To show that the asthma has been cured",
      "To avoid asking about symptoms and triggers"
    ],
    "correct": 0,
    "model": "Monitor changes and help guide care.",
    "explain": "Repeated measurements, interpreted alongside symptoms and context, may reveal deterioration or improvement in asthma control.",
    "misconception": "A single reading does not capture the whole clinical picture, and physiological measurements naturally vary.",
    "hintCue": "Think about how a trend across visits can be more useful than one isolated result.",
    "samAligned": false
  },
  {
    "id": "f171-tb-transmission",
    "unit": "f171",
    "area": 1,
    "section": "1.3.1",
    "type": "single",
    "level": "core",
    "stem": "Which route is most relevant to the spread of infectious pulmonary tuberculosis?",
    "options": [
      "Inhaling airborne particles containing the bacterium",
      "Receiving a bite from an infected tick",
      "Swallowing food containing a tapeworm egg",
      "Touching intact skin briefly without exposure to respiratory particles"
    ],
    "correct": 0,
    "model": "Inhaling airborne particles containing Mycobacterium tuberculosis.",
    "explain": "Pulmonary TB can spread through inhalation of infectious airborne particles released by someone with infectious disease.",
    "misconception": "The mode of transmission depends on the pathogen; tick-borne and helminth infections spread differently.",
    "hintCue": "Consider the organ system primarily affected and how particles from the respiratory tract travel.",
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
      "Use a different cuff size each time regardless of fit",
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
    "stem": "Two resting systolic readings are 123 and 125 mmHg. A third of 147 mmHg was recorded while the person moved their arm. Explain what should happen next.",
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
    "hintCue": "Consider whether the fracture can maintain its alignment during healing without extra support.",
    "unit": "f171",
    "area": 2,
    "section": "2.1",
    "stem": "Two fractures have similar positions. What difference would be most relevant to considering additional fixation?",
    "model": "How stable the bone ends are after alignment",
    "explain": "Stability and maintenance of alignment are relevant to the method of support.",
    "misconception": "The choice depends on characteristics of the fracture and the person, not the cast colour.",
    "level": "apply",
    "samAligned": false,
    "type": "single",
    "options": [
      "How stable the bone ends are after alignment",
      "Whether both scans are printed at the same scale",
      "Which cast colour the person prefers",
      "Whether both forearms were measured on the same day"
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
    "stem": "A trainee says the higher readings after a walk show that a monitor is unreliable. Analyse the evidence and suggest a better check of repeatability.",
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
 stem:"Which interpretation is best supported by the cell arrangement around the pale space in this field?",
 figure:{src:"/assets/micrographs/hb-testis.webp",width:479,height:590,
  alt:"A pale central space has several layers of cells along its edge. Some profiles project into the space.",
  credit:"Nephron",licenceName:"CC BY-SA 3.0",adaptation:"Resized and converted to WebP",
  source:"https://commons.wikimedia.org/wiki/File:Seminiferous_tubule_and_sperm.jpg",
  licence:"https://creativecommons.org/licenses/by-sa/3.0/"},
 options:["A seminiferous tubule because developing cells form layers towards its lumen","An ovarian follicle because a large oocyte occupies the centre","Endometrium because separate glands lie below a free epithelial surface","A blood vessel because a single thin lining surrounds red blood cells"],
 correct:0,model:"Layers of developing germ cells around a lumen support identification of a seminiferous tubule.",
 explain:"Identify the boundary of the space first. The lining contains multiple cell layers rather than a single cell at the centre.",
 optionFeedback:[null,"A follicle identification needs evidence of an oocyte surrounded by follicle cells. The central feature here is a space.","Endometrial glands would appear as separate profiles within supporting tissue beneath a surface.","A vessel lumen has an endothelial lining. The multiple layers shown support a different structure."],
 hintCue:"Compare the cell arrangement around the pale space with the arrangement each explanation requires.",
 misconception:"Colour can vary with stains. Use spatial features to distinguish tissue."
},{
 id:"f171-rested-pressure-interpret",independentFollowups:["p-health-bp-repeat-diagnostic"],unit:"f171",area:4,section:"4.2.2",type:"single",level:"apply",
 stem:"A teammate says the first and last visits prove that resting pressure rose. Which conclusion follows from these fictional records?",
 evidenceTable:{caption:"Systolic readings (mmHg)",columns:["Visit","First","Second","Conditions"],
  rows:[["1","132","134","Rested"],["2","131","133","Rested"],["3","151","Missing","Just after cycling"]],focus:[[0,3],[1,3],[2,3]]},
 options:["The rested readings overlap. Visit 3 gives insufficient evidence about resting change.","Visit 3 shows a higher resting pressure because the first reading was 151.","The missing value can be treated as zero to estimate the visit 3 mean.","The higher value proves a systematic error in the monitor, which should be recalibrated."],
 correct:0,model:"The comparable rested readings overlap. A measurement under different conditions does not establish a resting trend.",
 explain:"Visits 1 and 2 used comparable conditions. A single post-activity value cannot establish resting pressure. The second value is unknown.",
 optionFeedback:[null,"The conditions differ. The value of 151 was taken after activity, not under the rested conditions used earlier.","Zero is a value. A missing measurement cannot be included as measured evidence.","There is no instrument comparison. A physiological response to exercise could account for the difference."],
 hintCue:"Compare the test conditions before deciding which visits can be compared.",
 misconception:"An association in the record does not identify what caused the difference."
},{
 id:"f171-trial-conclusion-interval",independentFollowups:["p-f171-research-designs-diagnostic"],unit:"f171",area:5,section:"5.2",type:"single",level:"stretch",
 stem:"In a fictional randomised trial, a walking aid group improved by 4 m more on average after four weeks. The 95% confidence interval for that difference runs from −3 to +11 m. Which conclusion fits the evidence?",
 options:["The estimated benefit is 4 m, but the interval includes no difference and the trial gives limited long-term evidence.","The result establishes a benefit because most of the interval lies above zero, so the walking aid group did better.","Random allocation guarantees that sampling uncertainty has been removed, so the 4 m difference can be treated as exact.","Four weeks of improvement establish that rare harms are unlikely after a year, so the aid can be judged safe long term."],
 correct:0,model:"The 4 m estimate is uncertain. Compatible values include zero difference. Longer follow-up and adequate sample sizes are needed for longer-term outcomes and rare harms.",
 explain:"Random allocation reduces systematic imbalance on average. It does not remove sampling uncertainty. Trial duration limits the outcomes it can inform.",
 optionFeedback:[null,"The interval includes zero, so the stated result is compatible with no difference.","Random allocation helps make groups comparable. Estimates can still vary between samples.","A short study cannot establish safety at later times or reliably rule out rare events."],
 hintCue:"Consider whether there are plausible values on both sides of no difference and which outcomes were actually observed.",
 misconception:"Separate sampling uncertainty from differences in how groups were formed."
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
 stem:"A monitor gives three similar readings with a mean of 132 mmHg. A checked reference taken under comparable conditions gives 124 mmHg. Which interpretation is warranted?",
 options:["The monitor shows repeatability within the set. The difference warrants checking its accuracy.","The similar readings establish accuracy. The reference must be wrong.","The monitor readings lack repeatability because they differ from the reference.","The 8 mmHg difference establishes that the person's resting pressure rose."],
 correct:0,model:"Agreement inside the set is evidence of repeatability. Comparison against a checked reference helps assess accuracy.",
 explain:"A close group of readings can share an offset. The measurements compare devices under comparable conditions and do not establish biological change.",
 optionFeedback:[null,"Agreement among readings shows repeatability. A consistent error can remain.","Repeatability compares repeated readings from the monitor. The reference comparison raises a different issue.","The evidence compares measurement methods. It does not establish a change over time."],
 misconception:"Agreement between readings and agreement with a reference answer different questions.",
 hintCue:"Distinguish comparisons within the group of readings from comparisons with the reference."
});
additions.push({
 id:"f170-microscopy-preparation-transfer",unit:"f170",area:1,section:"1.1.2",type:"single",level:"apply",
 stem:"A team needs to compare the beating of cilia on living epithelial cells over a short period. Which preparation would let them record the required observation?",
 options:["A living specimen observed with a light microscope.","A fixed, very thin section examined with a TEM.","A prepared, coated surface examined with SEM.","An enlarged print of a stained, fixed section."],
 correct:0,model:"Light microscopy of a living specimen can show movement over time.",
 explain:"The required evidence is change in position. A fixed electron micrograph can reveal detail of a structure, and an enlarged still image cannot record its movement.",
 optionFeedback:[null,"TEM can show internal structure in a thin fixed section. That does not record live movement.","SEM can show surface detail. The preparation does not show living cilia beating.","A larger still image cannot supply a record over time."],
 misconception:"Higher resolution is useful only when the method records the feature being investigated.",
 hintCue:"Decide whether the evidence needs to show fine structure or movement over time."
},{
 id:"f171-expiratory-evidence-transfer",unit:"f171",area:4,section:"4.1",type:"single",level:"apply",
 stem:"Two fictional records show technically acceptable readings under comparable conditions. Which comparison is supported?",
 evidenceTable:{caption:"Fictional respiratory measurements",columns:["Record","Peak expiratory flow (L/min)","Volume expired in the first second (L)","Estimated oxygen saturation (%)"],
  rows:[["A","400","2.0","97"],["B","400","2.6","97"]],focus:[[0,2],[1,2]]},
 options:["A and B must have expelled the same volume in the first second.","B had the higher peak expiratory flow, because it expelled more air overall.","B expelled more air in the first second, despite reaching the same recorded peak flow.","B achieved higher oxygen saturation because the expired volume was larger."],
 correct:2,model:"Record B shows 2.6 L in the first second, compared with 2.0 L in A. The highest measured flow was the same.",
 explain:"Peak expiratory flow is the highest recorded rate. The volume over the first second depends on flow throughout that second. The recorded saturations are also equal.",
 optionFeedback:["The first-second volumes are shown in their own column. A matching peak rate does not imply matching volumes.","The peak-flow column is 400 L/min for both records.",null,"The recorded estimates are both 97%. Volume expired is a different measurement."],
 misconception:"A peak rate and the amount moved over an interval are different measurements.",
 hintCue:"Find the column measuring the amount of air moved in the first second."
});
additions.push({
 id:"f170-cell-counting-transfer",unit:"f170",area:1,section:"1.1.2",catchup:"1.1.2.counting",type:"single",level:"apply",
 stem:"Two small samples contain round intact cells and irregular fragments of similar volume. The aim is to estimate the concentration of the intact cells only. What approach provides the most useful evidence?",
 options:["Take a Coulter count and treat each pulse as an intact cell.","Use a haemocytometer and count cells that meet the visible criteria in the known grid volume.","Use a Coulter counter and assume particles of the target volume are intact cells.","Count intact cells in one area of an ordinary slide and report the total as cells per mL."],
 correct:1,model:"Inspect and count intact cells in the haemocytometer’s known volume, then account for any dilution.",
 explain:"The distinction depends on appearance rather than volume alone. The chamber allows visual selection and supplies the volume needed for concentration.",
 optionFeedback:["Both fragments and cells can produce pulses.","", "Fragments overlap the cells in volume. This size filter cannot reliably distinguish them.","Visible identification is useful, but concentration also needs a known sampled volume."],
 safeOptionFeedback:[2],
 misconception:"An electrical pulse indicates a particle. It does not identify that particle as an intact cell.",
 hintCue:"Decide what distinguishes the intact cells in this particular mixture."
},{
 id:"f171-hiatus-mechanism-transfer",figure:"practice-hiatus",unit:"f171",area:1,section:"1.2.1",catchup:"1.2.1.hiatus",type:"single",level:"apply",
 stem:"A fictional image shows the stomach junction above the diaphragm. After a meal, stomach contents are detected in the lower oesophagus and the person reports a sour taste. Which mechanism best connects the findings?",
 options:["The shifted junction increases acid secretion, which explains the findings even with an effective reflux barrier.","The findings are better explained by a sensitive oesophagus, with no change in the movement of stomach contents.","The raised junction establishes that slowed gastric emptying is driving reflux after meals.","Displacement can weaken the barrier to backflow, allowing stomach contents to reach the oesophagus."],
 correct:3,model:"Weaker resistance to backflow can explain why stomach contents reached the oesophagus.",
 explain:"The junction normally works with the diaphragm to reduce reflux. If the two no longer align, the barrier can be less effective. Finding a hernia on its own would not establish that reflux occurred.",
 optionFeedback:["The evidence records the presence of stomach contents in the oesophagus. Increased secretion was not measured.","Sensitivity might affect how the person feels. It does not explain the detected movement of contents.","The observations show reflux but do not measure how quickly the stomach empties.",""],
 safeOptionFeedback:[0],
 misconception:"Reflux describes movement of existing contents rather than production of more acid.",
 hintCue:"Trace which way the stomach contents have travelled and what would normally resist that movement."
},{
 id:"f171-hodgkin-mechanism-transfer",unit:"f171",area:1,section:"1.2.1",catchup:"1.2.1.hodgkin",type:"single",level:"apply",
 stem:"In a fictional case, a biopsy confirms Hodgkin lymphoma. Imaging shows enlarged lymph nodes alongside the oesophagus. The person reports difficulty swallowing. Which conclusion is best supported?",
 options:["Expansion of affected lymphatic tissue can press on the oesophagus and contribute to the swallowing difficulty.","Difficulty swallowing shows that the cancer began in the oesophagus rather than in the lymph nodes.","Lymphoma mainly affects immunity, so the location of the nodes does not explain the symptom.","Enlarged nodes establish that stomach acid has damaged the oesophageal lining and caused the symptom."],
 correct:0,model:"The enlarged lymph nodes could compress the adjacent oesophagus.",
 explain:"Tumour tissue and accompanying inflammation can enlarge lymph nodes. A nearby structure may then be compressed, providing a plausible mechanism for the symptom. The symptom alone would not identify the cause.",
 optionFeedback:["","The biopsy identifies the disease in lymphatic tissue. A symptom can come from pressure outside the oesophagus.","An enlarged node can have a local effect on another structure as well as lymphatic or immune effects.","Neither the location of the nodes nor the report of difficulty swallowing measures reflux or injury to the lining."],
 safeOptionFeedback:[2],
 misconception:"Symptoms can arise from the position of an enlarged lymph node rather than from where a person feels the effect.",
 hintCue:"Use the location of the enlarged nodes in relation to the structure involved in swallowing."
});
additions.push({
 id:"f170-organelle-coordination-transfer",unit:"f170",area:1,section:"1.1.3",type:"single",level:"apply",
 stem:"In a fictional cell model, one nuclear gene stops producing a protein normally imported into mitochondria for aerobic respiration. The mitochondrial DNA has not changed. What is the most direct prediction?",
 options:["ATP production stays normal because imported proteins cannot affect mitochondria.","ATP production may fall because mitochondria rely on some proteins encoded by nuclear genes.","ATP production rises because mitochondria can translate the missing nuclear gene directly.","ATP production moves to the nucleolus because it assembles ribosome subunits."],
 correct:1,model:"Loss of a nuclear-encoded mitochondrial protein may reduce ATP production.",
 explain:"The nucleus supplies instructions for most mitochondrial proteins. A protein made in the cytoplasm may be imported and act inside mitochondria. Unchanged mitochondrial DNA does not guarantee unchanged mitochondrial function.",
 optionFeedback:["The stated protein is needed inside the mitochondrion. Its source does not make it dispensable.","","Mitochondria cannot replace every missing nuclear-encoded protein using their own DNA.","The nucleolus makes ribosomal components. It does not take over aerobic ATP production."],
 misconception:"Having its own DNA does not make a mitochondrion independent of nuclear gene expression.",
 hintCue:"Separate where the protein is encoded from where it acts."
},{
 id:"f170-microvilli-transfer",unit:"f170",area:1,section:"1.1.1",type:"single",level:"apply",
 stem:"Two fictional epithelial samples have the same number of cells and the same footprint. In sample P the exposed membranes have many short projections; in sample Q they are relatively flat. With similar transporter density per unit of membrane, which prediction is most reasonable?",
 options:["P could transfer solute faster because more exposed membrane is available for transport.","P could transfer solute faster because the projections pump liquid along the surface.","Both must transfer solute at the same rate because cell number and footprint match.","Q could transfer solute faster because a flat surface provides more membrane per cell."],
 correct:0,model:"Microvilli increase the exposed cell membrane area and can increase transport capacity.",
 explain:"The projections are extensions of the membrane. They increase the area available for transport even when the cell count and footprint are unchanged.",
 optionFeedback:["","This confuses microvilli with motile cilia, whose movement can move material along a surface.","The footprint omits the extra membrane covering the projections.","A flat surface has less area than the same footprint with membrane projections."],
 misconception:"Microvilli increase membrane area. Motile cilia have a different function.",
 hintCue:"Compare the exposed membrane area rather than the overall footprint."
},{
 id:"f170-microscopy-slide-transfer",unit:"f170",area:1,section:"1.1.2",type:"single",level:"apply",
 stem:"A wet mount drifts and wrinkles on its slide, and its cell boundaries are difficult to see. A separate thick fixed tissue sample shows many overlapping layers. Which plan best addresses the problems?",
 options:["Stain both samples more strongly, because stronger staining makes the fixed tissue thinner and keeps the wet mount still.","Use a coverslip to improve contrast, and cut thicker fixed sections so that more cells stay in view in each layer.","Use a coverslip to hold the wet mount flat and a suitable stain if compatible with the aim; cut a thin fixed section with a microtome.","Use higher magnification for the wet mount and increase lamp brightness for the fixed sample so the layers separate."],
 correct:2,model:"Use physical support for the wet mount, suitable contrast and a thin section for overlapping layers.",
 explain:"The slide supports the sample and the coverslip steadies and flattens it. A stain can improve contrast. In the fixed sample, cutting a thin slice reduces overlapping layers and lets transmitted light pass through.",
 optionFeedback:["Stain changes contrast. It does not remove overlapping layers.","A coverslip holds the mount flat. Cutting a thicker section increases overlap.","","Magnification and brightness do not stabilise a wet mount or remove overlying cells."],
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
 stem:"In a fictional investigation, two breast images show a similar patch of altered density. The team needs to distinguish benign (harmless) changes from malignant (cancerous) cells within that specific patch. Which test gives evidence directly relevant to that decision?",
 options:["Compare repeat mammograms to see whether the patch remains visible.","Examine a targeted tissue sample to inspect cell and tissue features in the patch.","Measure a blood-cell count to see whether it is outside the reference range.","Collect a urine sample to check for a change in protein concentration."],
 correct:1,model:"Examine a biopsy sample taken from the patch to assess its tissue and cell features.",
 explain:"Repeat imaging can compare appearance or change over time. A biopsy can provide evidence directly from the tissue in question. The result still depends on adequate sampling and appropriate examination.",
 optionFeedback:["Further images can show persistence or change, but they do not directly inspect the cell types in the patch.","","A blood count is useful for different questions. It does not directly show the cells in the patch.","Urine protein measures a different biological feature and cannot characterise the patch."],
 misconception:"A test must provide the evidence needed for the inference, even when another test can measure a related change.",
 hintCue:"Decide whether the requested evidence concerns location, blood composition or the nature of the tissue."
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
 options:["Each medicine treats a different condition", "Taking more medicines always cures the diseases", "The medicines never affect one another", "It means fewer check-ups are ever needed"],
 correct:0,model:"Each medicine treats a different condition.",
 explain:"Several conditions may need several treatments, so taking more than one medicine can be the right choice.",
 optionFeedback:["", "Medicines can manage conditions, but more medicines do not always cure them.", "Medicines can interact, so this is not a reason to take several.", "Regular reviews are still needed to check that the medicines are working and safe."],
 misconception:"Several medicines can be justified when each treats a different condition.",
 hintCue:"Ask what each medicine is for."
});
additions.push({
 id:"f171-polypharmacy-limit",unit:"f171",area:1,section:"1.2.2",type:"single",level:"apply",
 stem:"An older patient takes eight medicines. Which is a limitation of this polypharmacy?",
 options:["The medicines may interact and cause side effects", "Each medicine works faster when taken with others", "The patient is certain to be cured", "Fewer doctors then need to see the patient"],
 correct:0,model:"The medicines may interact and cause side effects.",
 explain:"Taking many medicines increases the chance of interactions and side effects, so the medicines need regular review.",
 optionFeedback:["", "Taking medicines together does not make each one work faster, and it can change how they act.", "Several medicines do not make a cure certain.", "Taking more medicines usually means more reviews, not fewer."],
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
 stem:"A youth centre improves ventilation to reduce respiratory infection risk. Its report calls this an HIV prevention measure too, since HIV and SARS-CoV-2 are both viruses. Which revision is justified?",
 options:["Keep the claim because ventilation reduces exposure to airborne viruses, including HIV and SARS-CoV-2.","Explain the respiratory benefit. For HIV, describe a measure such as condom use that addresses sexual transmission.","Replace ventilation with blood-product screening to prevent both infections in shared air.","Remove both claims because ventilation does not guarantee that nobody will become infected."],
 correct:1,model:"Ventilation addresses shared air. Condoms address one route by which HIV can be transmitted.",
 explain:"The biological group does not specify the exposure. HIV is not acquired by sharing air. Blood-product screening addresses a blood route.",
 optionFeedback:["Viral classification does not imply a shared route.","","Screening donated blood does not reduce exposure to respiratory particles in a room.","A measure can reduce risk without preventing every case."],
 safeOptionFeedback:[0],
 misconception:"Preventive measures must act on the relevant route of exposure.",
 hintCue:"Identify the route affected by each proposed measure.",catchup:"1.3.1.viruses"
});
additions.push({
 id:"f170-gamete-contributions",unit:"f170",area:1,section:"1.1.1",catchup:"3.3.1",type:"written",level:"apply",
 stem:"A student argues that either gamete could supply all the materials for the first stages of development because both contribute a set of chromosomes. Use one feature of each gamete to evaluate that argument.",
 markPoints:["A feature of the sperm is linked to delivery of its haploid nucleus, such as the flagellum providing propulsion or the acrosome helping penetration.", "The oocyte contributes substantial cytoplasm containing organelles and stored molecules used in early development.", "Equal numbers of chromosomes do not imply equal contributions of cytoplasmic material."],
 model:"A sperm transports its chromosomes in a small, mobile cell. The large oocyte supplies chromosomes and most of the cytoplasm, including organelles and stored molecules for early development. A chromosome count misses that functional difference.",
 explain:"Connect the structure of each gamete to a contribution. Accept egg cell or ovum for the female gamete here, and tail or flagellum for the sperm's propulsive structure.",
 misconception:"A chromosome count measures only one part of a gamete's contribution.", hintCue:"Think about what surrounds the chromosomes in each cell."
});
additions.push({
 id:"f170-nucleolus-export",unit:"f170",area:1,section:"1.1.3",catchup:"1.1.3.evidence",type:"single",level:"apply",
 stem:"A label enters newly assembled ribosomal subunits in a human cell. The labelled subunits build up inside the nucleus and few reach the cytoplasm. Which interpretation uses both observations?",
 options:["Nucleolar assembly has stopped, since few labelled subunits reach the cytoplasm.","The subunits are made in the Golgi and then transferred into the nucleus.","Assembly still occurs. Investigate transport out through the nuclear pores.","Translation has moved into the nucleolus, where the subunits accumulate."],correct:2,
 model:"Subunits are being assembled in the nucleolus, but their appearance in the cytoplasm is reduced.",
 explain:"The build-up distinguishes production inside the nucleus from export through its envelope. A failure somewhere in the export process fits these data. They do not identify a particular defective pore.",
 optionFeedback:["The presence of newly assembled labelled subunits is evidence that assembly still occurs.","The Golgi sorts cellular products. Ribosomal subunit assembly occurs mainly in the nucleolus.","","Finding subunits in a location does not show that they make polypeptides there."],
 misconception:"A low amount at the destination can reflect delivery even when assembly continues.",hintCue:"Where was the newly assembled material actually found?"
},{
 id:"f170-ribosome-fractions",unit:"f170",area:1,section:"1.1.3",catchup:"1.1.3.evidence",type:"single",level:"apply",
 stem:"A lab mixes two purified preparations, typical bacterial ribosomes and human cytoplasmic ribosomes. It then separates particles by sedimentation. Peak X is 70S and peak Y is 80S. Which result would fit a reagent that acts only on these bacterial ribosomes?",
 options:["Protein synthesis falls in X, while Y remains active.","Protein synthesis falls in Y, because attachment to human rough ER produces 70S particles.","Both peaks stop working because all ribosomes have the same sedimentation behaviour.","X loses the ability to make lipids, while Y can still assemble proteins."],correct:0,
 model:"The bacterial 70S preparation is affected. The human cytoplasmic 80S preparation remains active.",
 explain:"Both preparations make polypeptides. Their different sedimentation properties distinguish the two populations specified here. Attachment of a human cytoplasmic ribosome to ER does not make it 70S.",
 optionFeedback:["","This reverses the two preparations and confuses location with type.","A shared function does not make the two particles structurally identical.","Ribosomes join amino acids to make polypeptides."],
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
 stem:"Recipient immune cells respond strongly to donor cells but weakly to the recipient's own cells. Masking particular external donor HLA proteins reduces the response. Donor cells remain alive and still take up glucose. Which conclusion fits?",
 options:["Masking the donor cells blocked most membrane transport.","The donor proteins normally carry glucose through the bilayer.","Masking the proteins proves that rejection is impossible in the recipient.","Recognition of accessible donor antigens contributes to the immune response."],correct:3,
 model:"Recognition of the donor's surface antigens contributes to immune activation and can lead to tissue rejection.",
 explain:"The response falls when the donor markers are masked while uptake of glucose continues. The experiment supports a role for surface recognition, without measuring the eventual outcome of a transplant.",
 optionFeedback:["Glucose uptake continues, so general transport failure does not fit.","The evidence links the protein to recognition and provides no evidence that it carries glucose.","A reduced response in this experiment cannot predict every immune pathway in a recipient.",""],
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
 stem:"In a cell that will form gametes, one chromosome of a homologous pair carries A and B together and its partner carries a and b. A gamete has a chromosome carrying A and b. No mutations occurred. Which event explains this new combination?",
 options:["Independent orientation of intact homologous pairs at metaphase I, without exchange of DNA.","A crossover between the two positions on non-sister chromatids during prophase I.","Copying an intact AB chromosome during the interval between meiosis I and II.","Separating unchanged sister chromatids during mitosis."],correct:1,
 model:"Crossing over between the loci can put A and b on the same chromatid.",
 explain:"Independent orientation changes which whole chromosomes from different homologous pairs travel together. It cannot alone rearrange two alleles on the same chromosome. Exchanging corresponding segments between the chromosomes of a homologous pair can.",
 optionFeedback:["Orientation can change the combination across chromosomes. These markers are on the same chromosome.","","There is no additional S phase between the divisions. Copying an intact AB sequence also keeps the two alleles together.","Separating unchanged copies does not exchange their segments."],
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
 stem:"Reabsorbing glucose uses active transport. Explain why renal tubule cells contain many mitochondria.",
 markPoints:["Mitochondria release energy.", "Active transport needs energy, so these cells need many mitochondria."],
 model:"Mitochondria release energy. Active transport of glucose needs energy, so renal tubule cells have many mitochondria.",
 explain:"The number of an organelle in a cell matches the job of the cell. Reabsorbing glucose by active transport needs a lot of energy, and mitochondria release it.",
 misconception:"Mitochondria release energy; they do not make it, and they do not move substances themselves.",hintCue:"Which organelle releases energy, and which process in the stem needs it?"
},{
 id:"f170-hepatocyte-rer-id",unit:"f170",area:1,section:"1.1.1",catchup:"1.1.1.surfaces",type:"single",level:"core",
 figure:{src:"/assets/micrographs/hb-hepatocyte-tem.webp",width:720,height:798,
  alt:"An electron micrograph of part of a liver cell. Rounded and elongated profiles coloured green lie in the cytoplasm, and a blue-tinted nucleus edge is at the left. Between them are pale, branching membrane-bound spaces with small dark dots along their edges. A 1 micrometre scale bar is at the bottom right.",
  credit:"Bochimoto and colleagues, PLoS ONE 2017",licenceName:"CC BY 4.0",adaptation:"Normal pig liver cell, cropped and resized; green and blue colours are the authors' own",
  source:"https://commons.wikimedia.org/wiki/File:Hepatocito_TEM.png",licence:"https://creativecommons.org/licenses/by/4.0/"},
 stem:"The micrograph shows part of a liver cell. The pale branching membranes have small dark dots, which are ribosomes. Which organelle is this?",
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
 stem:"A filtered cell homogenate (mixture of broken cell parts) is spun at a low speed. Most nuclei form pellet P. The supernatant is transferred into a clean tube and spun faster; many mitochondria form pellet Q. Which material was spun a second time?",
 options:["Pellet P, containing most of the nuclei, which stayed in the first tube.","The liquid above pellet P, containing particles that had not sedimented in the first spin.","The original filtered homogenate, which was returned to the centrifuge with pellet P.","Only mitochondria that had already formed pellet Q before the second spin began."],
 correct:1,model:"The first supernatant is transferred and spun again. It contains the particles that remained suspended after the first spin.",
 explain:"Follow the actual material moved between tubes. Pellet P stays behind, so it is not spun in the second tube. The second pellet forms from particles in the transferred liquid.",
 optionFeedback:["The first pellet is left in its tube. Follow the liquid transferred into the clean tube.","","The first pellet is not transferred with the supernatant in this procedure.","Pellet Q forms during the second spin; it cannot already be the starting material for that spin."],
 safeOptionFeedback:[0,2,3],
 misconception:"Each new pellet forms from the supernatant transferred from the preceding spin, not from the pellet left behind.",hintCue:"Which part of the first tube moves to the clean tube?"
},{
 id:"f170-fractionation-transfer",unit:"f170",area:1,section:"1.1.2",catchup:"1.1.2",type:"written",level:"apply",
 stem:"A laboratory spins a filtered homogenate (mixture of broken cells). Pellet A is removed. The remaining liquid is spun more strongly, producing pellet B and liquid C. A microscopic count identifies many intact target organelles in B and some in both A and C. Explain how the organelles reached B and evaluate the claim that B is a pure preparation of those organelles.",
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
 stem:"In a fictional observational study, COPD was more common in a group exposed to workplace dust than in a group without that exposure. Smoking histories and ages were not recorded. Which conclusion is justified?",
 options:["Dust exposure is associated with COPD in these groups, but age or smoking could contribute to the difference.","Dust exposure is the main cause of COPD in the first group, since the groups differ in exposure.","Smoking is unlikely to affect COPD because dust exposure was measured and smoking was not recorded.","The association proves that changing dust exposure will prevent most cases of COPD in future."],correct:0,
 model:"The groups show an association. The unmeasured differences prevent this comparison alone from establishing the size of a causal effect.",
 explain:"A risk factor changes the probability of an outcome, not the certainty for an individual. COPD can involve multiple factors; an observational difference can also reflect differences between groups.",
 optionFeedback:["","A group association does not establish a sole cause for each individual.","The study did not measure smoking, so it cannot rule out its contribution.","An association alone does not establish causation or guarantee prevention."],
 misconception:"A risk factor is neither a certain diagnosis nor necessarily the only cause.",hintCue:"Consider what else might differ between the groups."
},{
 id:"f170-receptor-response-transfer",unit:"f170",area:1,section:"1.1.4",catchup:"1.1.4.surface",type:"single",level:"apply",
 stem:"In a fictional experiment, cells exposed to a signalling molecule normally increase glucose uptake. A treatment blocks the molecule's binding to a surface receptor; uptake no longer rises. The cells still take up glucose without the signal. Which interpretation best fits?",
 options:["The receptor helps trigger a response that increases uptake; the evidence does not show it transports glucose itself.","The receptor is probably the glucose channel because uptake changed when its binding was blocked.","The treatment stopped all glucose transport into the cells, so the receptor is essential for uptake.","The signal probably passed through the lipid bilayer to bind DNA and change gene expression."],correct:0,
 model:"Surface binding contributes to the response that increases uptake. Baseline uptake continues, and the experiment does not identify the glucose transporter.",
 explain:"A receptor can relay a signal to processes inside the cell. A change in uptake after blocking binding does not establish that the receptor carries glucose across the membrane.",
 optionFeedback:["","The response depends on binding, but the experiment does not identify the protein that transports glucose.","Baseline glucose uptake continues.","The stated observation concerns binding at the cell surface, not entry to the nucleus."],
 misconception:"A membrane receptor can change transport without being the transporter.",hintCue:"Separate detection of the signal from movement of glucose."
},{
 id:"f170-cytokinesis-evidence-transfer",unit:"f170",area:1,section:"1.1.5",catchup:"1.1.5",type:"single",level:"apply",
 stem:"A time-lapse of an animal cell shows separated chromosome groups, then two nuclei inside one boundary. Later a furrow closes and two cells are visible. What does the later change show?",
 options:["Cytokinesis has divided the cytoplasm into two cells after nuclear division.","DNA replication has produced two nuclei without nuclear division.","The furrow is the separation of sister chromatids at anaphase.","Two nuclei prove that two cells existed before the furrow closed."],correct:0,
 model:"The closing furrow divides the cytoplasm, completing cytokinesis and producing two cells.",
 explain:"Chromosome separation and re-formation of nuclei are events of nuclear division. Cytokinesis separates the cell contents; two nuclei alone do not establish two separate cells.",
 optionFeedback:["","DNA replication precedes nuclear division and does not itself form two nuclei.","Chromatids separated earlier. The furrow divides the cell's cytoplasm.","The observation describes one cell boundary around both nuclei before the furrow closes."],
 misconception:"Nuclear division and division of the whole cell are distinguishable events.",hintCue:"Track the cell boundary as well as the nuclei."
},{
 id:"f171-tb-symptom-evidence-transfer",unit:"f171",area:1,section:"1.3.2",catchup:"1.3.1.bacteria",type:"single",level:"apply",
 stem:"A fictional patient reports a persistent cough and fatigue, and has a measured fever. A student concludes that these findings alone prove pulmonary tuberculosis. Which evaluation is best?",
 options:["The findings can occur in TB but also have other causes; further investigation is needed.","Fever proves TB because it is measured rather than reported by the patient.","Fatigue rules out TB because it is a symptom rather than a sign.","A cough proves TB is present and that the patient is infectious to others."],correct:0,
 model:"The findings are compatible with TB but are not specific enough to establish the diagnosis.",
 explain:"A measured fever is an observable sign; fatigue and cough are experienced or reported symptoms. These findings can prompt investigation, but other illnesses can produce them too.",
 optionFeedback:["","An objective sign is not necessarily specific to one disease.","A symptom can be relevant evidence, even though it is not sufficient on its own.","Cough has several possible causes and cannot establish infectiousness by itself."],
 misconception:"A genuine sign or symptom can be useful evidence without identifying one disease.",hintCue:"Consider whether the same findings could have another cause."
});
additions.push({
 id:"f170-phage-micrograph-evidence",unit:"f170",area:4,section:"4.1.5",catchup:"4.1.5",type:"diagram",level:"apply",
 stem:"Which identification is best supported by the shapes visible in this electron micrograph?",
 figure:{src:"/assets/micrographs/hb-phage-tem.png",width:893,height:1214,
  alt:"A grey electron micrograph shows several small particles. Many have a roughly polygonal head with a narrow tail-like extension. Two particles have numbered pointers; a scale bar is shown.",
  credit:"Šimoliūnas and colleagues",licenceName:"CC BY 4.0",adaptation:"Unchanged Commons extract",
  source:"https://commons.wikimedia.org/wiki/File:Viruses-07-02932-g002B-T4.png",licence:"https://creativecommons.org/licenses/by/4.0/"},
 options:["Tailed bacteriophages, because several particles have a head and a narrow tail","Bacterial cells, because each particle shows a cell wall surrounding cytoplasm","Mitochondria, because each particle shows folded inner membranes","Red blood cells, because each particle has a biconcave disc shape"],
 correct:0,model:"The repeated head-and-tail shapes support identification as tailed bacteriophages.",
 explain:"Several particles show a roughly polygonal head joined to a thin tail. This visible arrangement is consistent with a tailed bacteriophage. The image alone does not show the genetic material or prove how any particle interacts with a host.",
 optionFeedback:[null,"A cell wall and cytoplasm cannot be distinguished in these particles; the repeated head-and-tail arrangement supports a different identification.","The image does not show the internal folded membranes used to recognise a mitochondrion.","The particles have narrow tail-like extensions, rather than the biconcave disc form of a red blood cell."],
 misconception:"Identify structures from visible evidence; do not infer a feature that the image does not resolve.",
 hintCue:"Compare the outline of several particles, including the extension attached to each head."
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
 stem:"Equal numbers of two phage types are mixed with comparable bacterial cultures. Later, less phage genetic material is detected inside cells in the culture given type B. Does this establish that type B attached less well? Suggest an observation that would help distinguish possible explanations.",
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
  "stem": "Before and after a treatment, cells make a secretory protein at the same rate. After treatment, more of that protein is found in the Golgi of these cells and less is released per hour. A student says the ribosomes have stopped working. Suggest a better explanation and explain why the observations do not identify the exact cause.",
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
  "stem": "A person with asthma uses an inhaler each morning and records peak flow before breakfast. The timing of the inhaler relative to each reading is unknown. By day 3 they report easier breathing. Analyse the readings and whether the inhaler caused the change. Suggest how to improve the evidence.",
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
 stem:"This light micrograph shows a human cheek cell treated with a stain that binds to DNA. Identify the most prominent stained organelle and justify your identification using the image.",
 markPoints:["The organelle is the nucleus.","One relatively large region within the cell stains strongly, showing that DNA is concentrated there. Accept equivalent descriptions."],
 model:"The nucleus is visible as one large dark patch within the paler cell. Strong staining there indicates a concentration of DNA.",
 explain:"Saying that a nucleus contains genetic material gives its biology. Connect that knowledge to the location and staining you can see in this particular cell.",
 misconception:"A dark patch alone does not identify an organelle in every preparation. Use the stain and the appearance of the region together.",
 hintCue:"Compare the staining inside the cell with the surrounding cell material."
},{
 id:"f171-hearing-study-design", unit:"f171", area:5, section:"5.2", catchup:"5.2.method", type:"written", level:"apply",
 stem:"All staff working in a car factory initially had normal hearing. Five years of noise measurements and hearing checks are available.\n\nChoose a cohort or case-control design to compare hearing-loss risk in quieter and noisier jobs. Explain how to compare risks and give one limitation.",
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
 stem:"A person has a variation in sex traits (intersex). Which statement about how this could arise is best supported?",
 options:["It happens only when a person produces too many gametes after puberty.", "Hormone levels, or cell responses to them, differ from the usual pattern in development.", "It is always caused by an infection that begins after birth.", "It means the person can never develop any secondary sexual characteristics."],
 correct:1,
 model:"During development, hormone levels or the way cells respond to hormones can differ from the usual pattern. This can change which reproductive structures form.",
 explain:"Hormones help to direct development before birth and affect secondary sexual characteristics and gamete production later. Differences in them can lead to differences in structures.",
 optionFeedback:["Variations in sex traits are linked to development, not to how many gametes are made after puberty.", "", "Variations in sex traits are present from development. A later infection is not the usual cause.", "Hormone levels can affect secondary sexual characteristics, but that does not mean they cannot develop."],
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
 stem:"A doctor suspects bleeding from the lining of the colon. Why might a colonoscopy be chosen rather than a radial pulse reading?",
 options:["It measures how fast the heart beats and whether the rhythm is regular.", "It needs no preparation of the bowel and carries no risk at all.", "It shows the oxygen concentration in the blood leaving the lungs.", "It shows the colon lining directly and allows a tissue sample."],
 correct:3,
 model:"A colonoscopy lets the doctor see the lining of the colon directly and take a biopsy. A radial pulse gives only heart rate and rhythm.",
 explain:"Choose the tool that can show the colon. A radial pulse cannot show where bleeding is. A colonoscopy can.",
 optionFeedback:["That describes a radial pulse reading, which does not show the colon.", "A colonoscopy needs the bowel emptied first and has a small risk of damaging the bowel wall.", "Oxygen concentration is not what a colonoscopy shows.", ""],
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
 options:["Less blood flows near the skin, so less heat is lost to the air.", "More heat is made in the skin cells by increased respiration.", "More blood flows near the skin, so more heat can be lost to the surroundings.", "Sweat glands stop working, so less water is lost from the body."],
 correct:2,
 model:"Widening of the skin blood vessels (vasodilation) increases blood flow near the surface, so more heat can be lost to the surroundings.",
 explain:"The blood carries heat from the body to the skin. More blood near the surface means more heat can be transferred to cooler surroundings.",
 optionFeedback:["Widening vessels increase the blood flow near the surface.", "Widening vessels carry more heat to the skin. They do not make heat.", "", "Sweating is a separate response. Widening vessels do not switch sweat glands off."],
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
 stem:"A clinic gives a dietary programme to a person with iron-deficiency anaemia. Which statement best describes its role?",
 options:["It removes the need to look for the cause of the anaemia.", "It works just as well whether or not the person follows it.", "It cures the underlying cause of every type of anaemia.", "It helps replace a nutrient the body lacks, alongside other treatment."],
 correct:3,
 model:"A dietary programme can help replace a missing nutrient, such as iron, and supports other treatment. The cause of the anaemia still needs to be found.",
 explain:"Reasons for a dietary programme include replacing a missing nutrient and supporting treatment. It does not by itself cure a cause, and it works only if the person can follow it.",
 optionFeedback:["The cause still needs to be found. Diet alone may not address it.", "A programme only helps if the person can follow it.", "A dietary programme supports other treatment. It cannot cure the cause of every anaemia.", ""],
 misconception:"A dietary programme supports treatment. It does not by itself cure a disease or replace the search for a cause.",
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
 stem:"A person with a long-term illness has cognitive therapy to help with worry. What is the most reasonable benefit to expect?",
 options:["The illness is cured and no further treatment is needed.", "Damaged nerve tissue is repaired and works again.", "Better coping strategies for daily life, though the illness remains.", "The immune system stops attacking the person's own tissues."],
 correct:2,
 model:"Cognitive therapy can help a person cope with worry and manage daily life. It does not cure the illness.",
 explain:"Management therapies aim to improve how a person lives with a disease. Cognitive therapy works on thinking and coping, not on the cause of the disease.",
 optionFeedback:["Cognitive therapy helps with coping. It does not cure the illness.", "It helps with thinking and coping. It does not repair nerve tissue.", "", "It helps with coping and thinking. It does not change the immune response."],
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
 stem:"Which statement about cancer and the immune system is best supported?",
 options:["The immune system always destroys every abnormal cell.", "Cancer is caused by too many antibodies in the blood.", "An immunodeficiency never changes the risk of cancer.", "Some abnormal cells can escape the immune system and keep dividing."],
 correct:3,
 model:"The immune system can remove some abnormal cells, but some escape and keep dividing, which is how cancer can develop.",
 explain:"Cancer develops when abnormal cells divide without control and are not removed. An immunodeficiency can raise the risk of some cancers.",
 optionFeedback:["Some abnormal cells escape the immune system, which is why cancer can develop.", "Cancer is a growth of abnormal cells. It is not caused by a high antibody count.", "An immunodeficiency can raise the risk of some cancers as well as infections.", ""],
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
 options:["It shows that no growth took place", "It cannot show how many kinds of bacteria grew", "It proves that aseptic technique failed", "It gives an exact count of living cells"],
 correct:1,
 model:"Cloudiness shows growth but not how many kinds of bacteria are present.",
 explain:"A cloudy broth shows that microbes have grown. It does not separate different kinds, and dead cells still add to the cloudiness.",
 optionFeedback:["Cloudiness is evidence that growth took place.", "", "Growth is expected if the broth was inoculated on purpose.", "Cloudiness gives only a rough idea, and dead cells are included."],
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
 stem:"Why is occupation described as a major cause of economic loss as well as of injury and disease?",
 options:["Ill or injured workers cannot work and need care", "Every job causes an inherited disorder", "Workers are paid more when they are ill", "Injuries at work never need treatment"],
 correct:0,
 model:"Injured or ill workers cannot work and need care, which costs money.",
 explain:"Occupational injury and disease take people out of work and use health and care services, so there is a cost to the person, the employer and the country.",
 optionFeedback:["", "Occupation does not cause inherited disorders.", "Illness usually reduces earnings.", "Many injuries at work need treatment and time off."],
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
 options:["Person A may have diabetes", "Person B may have diabetes", "Both people have diabetes", "Neither result means anything"],
 correct:1,
 model:"Person B may have diabetes, because their blood glucose stays high for longer.",
 explain:"In a healthy response, insulin brings blood glucose back towards the starting value within about two hours. A concentration that stays high suggests that this control is not working well.",
 optionFeedback:["Person A's glucose returned to the starting value, which is the expected response.", "", "Only person B's glucose stayed high.", "The test compares how quickly glucose returns to the starting value."],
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
 options:["So that recent food does not raise the starting blood glucose", "So that the stomach is empty for an ultrasound scan", "So that the person makes no insulin during the test", "So that the glucose drink tastes sweeter"],
 correct:0,
 model:"Fasting gives a true starting value, so any rise is caused by the glucose drink.",
 explain:"Recent food would raise blood glucose before the test begins. Fasting gives a baseline, so the change after the drink can be interpreted.",
 optionFeedback:["", "A glucose tolerance test uses blood samples, not a scan.", "The test relies on the person's own insulin response.", "Taste has nothing to do with the result."],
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
 options:["What is your favourite food?", "Do you smoke, or have you smoked?", "How tall were your grandparents?", "Which school did you go to?"],
 correct:1,
 model:"Asking about smoking, because smoking is a common cause of a long-lasting cough.",
 explain:"A medical history collects information that could explain the symptoms, such as when they began, what affects them, lifestyle, occupation, medicines and family history.",
 optionFeedback:["Favourite food is unlikely to explain a cough.", "", "Grandparents' height does not explain a cough.", "The school attended does not explain a cough."],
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
 options:["To cure the disease completely", "To relieve symptoms and slow damage", "To remove the immune system", "To prevent infection by a pathogen"],
 correct:1,
 model:"To relieve symptoms, improve quality of life and slow further damage, because neither disease can be cured at present.",
 explain:"Both are autoimmune diseases that cannot yet be cured. Medication and supportive therapies manage them.",
 optionFeedback:["Neither disease can be cured at present.", "", "The immune system is needed for defence; medicines only lower its activity.", "These are autoimmune diseases, not infections."],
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
 options:["Damaged cells of the retina cannot be replaced", "The retina is infected by a virus", "Glasses fully correct both conditions", "Both conditions always clear up alone"],
 correct:0,
 model:"Damage to the retina cannot be reversed at present, so treatment aims to slow further loss of sight.",
 explain:"Treatment such as laser therapy or injections can slow damage, and regular eye checks find changes early. Lost retinal cells are not replaced.",
 optionFeedback:["", "Neither condition is an infection.", "Glasses correct focusing; they do not repair the retina.", "Without treatment both tend to get worse."],
 misconception:"Management slows further damage to the retina; it does not restore lost cells.",
 correctionHint:"Can the retina repair itself?",
 hintCue:"Ask whether the damage can be reversed."
});
var ids=new Set(bank.questions.map(function(q){return q.id;}));
additions.forEach(function(q){if(!ids.has(q.id)){bank.questions.push(q);ids.add(q.id);}});
})();

