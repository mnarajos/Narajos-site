/* Take home messages for F170 and F171 Learn lessons: the essentials, shown at the top.
   Each restates the lesson's own teaching. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons || {};
  const TH = {
  "f170/1.1.5.dna": [
    "DNA nucleotides contain deoxyribose, phosphate and a base; complementary pairs are A–T and C–G.",
    "Each copied DNA molecule contains one original strand and one new complementary strand.",
    "A gene is part of a genome. A reference genome supports comparisons, but a sequence difference alone does not prove that a treatment will work."
  ],
  "f170/1.2.1": [
    "Cells make tissues, tissues make organs, and organs work together in organ systems.",
    "To explain damage, start with the job of the affected tissue, for example epithelium lining a surface or muscle contracting.",
    "Then say how the damaged organ stops doing its job, and which other organs in the system are affected as a result."
  ],
  "f170/4.1.5": [
    "A virus is not a cell: it is genetic material (DNA or RNA) inside a protein coat called a capsid.",
    "Viruses have no ribosomes, so they need a living host cell to make new virus particles.",
    "A bacteriophage is a virus that infects bacteria and delivers its genome into them."
  ],
  "f170/1.1.2.counting": [
    "A haemocytometer is a counting chamber of known depth: area counted × depth gives the volume sampled.",
    "A Coulter counter counts particles as electrical pulses when they pass through a narrow gap.",
    "Clumps and debris can distort a count, and neither count shows whether cells are alive."
  ],
  "f170/1.1.3": [
    "Secreted proteins are made on rough ER, then modified and sorted by the Golgi.",
    "Mitochondria make ATP by aerobic respiration on the folded inner membrane (cristae).",
    "Lysosomes contain enzymes that break down material, such as worn-out organelles."
  ],
  "f170/4.1.1": [
    "Gram-positive bacteria have a thick peptidoglycan wall and stay purple after Gram staining.",
    "Gram-negative bacteria have a thin peptidoglycan layer between two membranes and appear pink or red.",
    "Gram class alone cannot identify the species or show which antibiotic will work."
  ],
  "f170/4.2": [
    "Gut microbes can make vitamins (such as vitamin K), compete with pathogens and help the immune system develop.",
    "Probiotics contain live microorganisms, but their effects vary and are not guaranteed.",
    "Faecal microbiota transplantation is used for some recurrent C. difficile infections, not as an established cure for obesity."
  ],
  "f170/4.1.4": [
    "Bacteria divide by binary fission into two daughter cells.",
    "A population grows when more cells are added than lost.",
    "A flat count can hide cells dividing and dying at the same rate."
  ],
  "f170/1.1.2": [
    "Magnification = ⟦image size|actual size⟧.",
    "Resolution is the ability to tell two nearby points apart; enlarging a blurred image does not improve it.",
    "Thin sections and stains help you see structures, but a preparation that kills cells cannot show movement."
  ],
  "f170/1.1.4": [
    "Diffusion is net movement of particles down a concentration gradient.",
    "Osmosis is net movement of water across a partially permeable membrane, from higher to lower water potential.",
    "Active transport uses energy and membrane proteins to move a substance against its gradient."
  ],
  "f170/2.1.2": [
    "The right side of the heart pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body.",
    "Blood flows from higher pressure to lower pressure, so a hole in the septum lets blood flow from the left side to the right side, because the left ventricle pumps at higher pressure.",
    "Oxygen delivery needs ventilation of the alveoli, diffusion into the blood and circulation by the heart to work together."
  ],
  "f170/2.1.3": [
    "Ventilation renews the air in the alveoli.",
    "Oxygen diffuses across the alveolar and capillary walls into the blood.",
    "Circulation carries oxygen to tissues, where cells use it in respiration."
  ],
  "f170/2.1.3.cirrhosis": [
    "Cirrhosis is long-term scarring that changes the liver's structure and function.",
    "Hepatocytes normally process bilirubin so it can leave the body in bile; if they cannot, it builds up.",
    "Hepatocytes also make albumin, which helps hold water in the blood vessels."
  ],
  "f170/2.2.2": [
    "Oxygen reaches muscles in three transfers: ventilation moves air into the alveoli, oxygen diffuses from the alveoli into the blood, and the heart pumps oxygenated blood to the muscles.",
    "During exercise, muscle cells respire faster, so breathing rate and heart rate both increase to supply more oxygen and remove more carbon dioxide.",
    "If one of the three transfers is reduced, for example by damaged alveoli or a weak heart, less oxygen reaches the muscles."
  ],
  "f170/2.2.3": [
    "Pulmonary ventilation = tidal volume × breathing rate.",
    "Peak expiratory flow is the fastest rate of a forceful blow out after a full breath in.",
    "Record the highest of repeated good blows, using the same procedure each time."
  ],
  "f170/3.1.1": [
    "In negative feedback, the body responds to return the conditions to the set-point.",
    "When blood glucose rises, the pancreas releases insulin, which lowers blood glucose.",
    "Problems in releasing insulin, or in the body's response to insulin, mean blood glucose stays higher for longer."
  ],
  "f170/3.1.2": [
    "A glucose-tolerance test measures blood glucose at intervals after a measured glucose drink.",
    "Type 1 diabetes: the beta cells of the pancreas are damaged, so little or no insulin is released. Type 2 diabetes: body cells respond less well to insulin.",
    "A curve that returns to the starting level more slowly shows insulin release or response is impaired, but it cannot by itself show which type of diabetes it is."
  ],
  "f170/3.2.1": [
    "Reflex pathway: receptor → sensory neurone → relay neurone → motor neurone → effector.",
    "Myelin speeds up impulses, because action potentials jump between the nodes of Ranvier (saltatory conduction).",
    "If one neurone in the pathway is damaged, the steps before it still happen but the impulse cannot reach the effector, so there is no response."
  ],
  "f170/3.3.1": [
    "The endometrium is the uterine lining and contains glands.",
    "Ovarian follicles surround developing oocytes.",
    "Seminiferous tubules have layers of developing sperm cells around a central lumen; use structure, not stain colour, to identify tissue."
  ],
  "f170/3.3.2": [
    "FSH supports follicle development and an LH surge triggers ovulation.",
    "After ovulation, the corpus luteum makes progesterone to maintain the uterine lining.",
    "In the testes, FSH supports sperm production and LH stimulates testosterone production."
  ],
  "f170/1.1.1": [
    "A red blood cell is a flexible biconcave disc with a short diffusion distance for oxygen.",
    "It has no nucleus, leaving more room for haemoglobin, which binds oxygen.",
    "White blood cells have nuclei and the equipment to recognise, engulf or release material."
  ],
  "f170/1.1.1.surfaces": [
    "Microvilli give more membrane for absorbing substances.",
    "Cilia beat to move material along a surface.",
    "A single thin layer of cells gives a short diffusion distance."
  ],
  "f170/1.1.1.signals": [
    "Rods work in dim light; three types of cone allow colour vision in brighter light.",
    "Sensory neurones carry impulses to the CNS, relay neurones connect neurones in the CNS, and motor neurones carry impulses to effectors.",
    "Myelin on long axons speeds up conduction."
  ],
  "f170/1.1.1.muscle": [
    "Muscle cells contract to generate force.",
    "Skeletal and cardiac muscle look banded (striated) because their contractile filaments are arranged regularly.",
    "How muscle cells are arranged affects where the force is applied."
  ],
  "f170/1.1.3.evidence": [
    "The nucleolus makes ribosomal RNA and assembles ribosome subunits, which leave through nuclear pores.",
    "Human cytoplasmic ribosomes are 80S; typical bacterial ribosomes are 70S.",
    "Rough ER receives many new proteins, smooth ER makes lipids, and the Golgi sends proteins to different destinations."
  ],
  "f170/1.1.4.surface": [
    "In the fluid mosaic model, phospholipid heads face water and tails point inwards.",
    "Membrane proteins act as channels, carriers and receptors; receptors need a binding site of the right shape.",
    "Cell-surface antigens such as HLA proteins allow immune recognition, which can lead to graft rejection."
  ],
  "f170/1.1.5": [
    "After DNA copying (S phase), a chromosome has two sister chromatids joined at the centromere.",
    "Mitosis: prophase, metaphase, anaphase (chromatids separate), telophase.",
    "Mitosis divides the nucleus; cytokinesis divides the cytoplasm."
  ],
  "f170/1.1.5.meiosis": [
    "Meiosis I separates homologous pairs; meiosis II separates sister chromatids.",
    "Crossing over and independent assortment create genetic variation.",
    "Each final nucleus has a single set of chromosomes."
  ],
  "f170/1.2.2": [
    "Epithelium covers surfaces and lines cavities; its shape and layers suit its job.",
    "Skeletal muscle is voluntary and striated, cardiac muscle is striated and branched, and smooth muscle is not striated.",
    "Bone, cartilage and blood are tissues with cells in a matrix or in plasma."
  ],
  "f170/1.2.3": [
    "Cell cultures grow cells outside the body in a controlled medium, using aseptic technique.",
    "Organoids are 3D tissue models that copy selected features of an organ, not a whole organ.",
    "Results from models need validation before they are applied to people."
  ],
  "f170/2.1.1": [
    "Anatomy is the body's structure; physiology is how it functions and is regulated.",
    "Physiological variables such as pulse rate change with activity, posture and time of day.",
    "Measure under the same conditions each time (for example resting, sitting) and repeat readings to make fair comparisons."
  ],
  "f170/2.1.4": [
    "A transplant replaces a failing organ, but the immune system can reject it; matching and immunosuppressants reduce the risk.",
    "Mechanical support, such as a ventricular assist device, takes over part of an organ's work but has its own risks.",
    "Corrective surgery repairs the patient's own organ, so there is no donor tissue to reject."
  ],
  "f170/2.2.1": [
    "Organ systems work together, and the circulatory system links them by transporting substances in the blood.",
    "Each system has a job: the respiratory system exchanges gases, the digestive system absorbs nutrients, the excretory system removes waste and the muscular system moves the body.",
    "To trace a change, name the substance transferred between systems, for example oxygen from the lungs to the muscles."
  ],
  "f170/3.2.2": [
    "The CNS is the brain and spinal cord.",
    "Cerebrum: higher processing; cerebellum: coordination and balance; medulla: heart and breathing control; hypothalamus: homeostasis.",
    "The meninges protect the CNS, and cerebrospinal fluid cushions it."
  ],
  "f170/3.3.3": [
    "Menopause follows a decline in ovarian follicle function, so menstrual cycles stop.",
    "Hormone therapy may relieve symptoms; whether it suits someone depends on their benefits and risks.",
    "An enlarged prostate can press on the urethra, and pregnancy risks change with age."
  ],
  "f170/4.1.2": [
    "Fungi are eukaryotes with chitin in their cell walls.",
    "Many fungi grow as branching hyphae; they release enzymes to digest food outside the cell, then absorb the products.",
    "Fungal diseases include aspergillosis, candidiasis (thrush) and athlete's foot."
  ],
  "f170/4.1.3": [
    "Microbes live on the skin, teeth, gut and reproductive tracts, and in the environment.",
    "A sample is only an estimate of the microbes present, and contamination or poor technique can change the result.",
    "Aseptic technique reduces the transfer of microbes (for example by flaming, sterile equipment and working near a flame), but it cannot make a clinical sample safe."
  ],
  "f171/a1": [
    "The WHO describes health as complete physical, mental and social well-being.",
    "A sign is observed or measured; a symptom is experienced and reported.",
    "A syndrome is a group of signs and symptoms that occur together."
  ],
  "f171/1.2.1": [
    "COPD makes it hard to move air out of the lungs.",
    "In emphysema, alveolar walls are destroyed, so the surface for gas exchange is smaller.",
    "Symptoms include breathlessness and a persistent cough, which can limit daily life."
  ],
  "f171/1.2.1.hiatus": [
    "In a sliding hiatus hernia, part of the stomach moves up through the diaphragm into the chest.",
    "This can weaken the barrier to backflow, so stomach contents reflux into the oesophagus.",
    "Heartburn is a possible symptom, but some people have no symptoms."
  ],
  "f171/1.2.1.hodgkin": [
    "Hodgkin lymphoma is a cancer of the lymphatic system.",
    "Affected lymph nodes enlarge, often painlessly, and can press on nearby structures.",
    "A biopsy is needed for diagnosis, because swollen nodes have other causes."
  ],
  "f171/1.2.1.pkd": [
    "Polycystic kidney disease is inherited: fluid-filled cysts grow in the kidneys.",
    "Cysts reduce the kidneys' ability to remove wastes and regulate water and ions.",
    "A rising level of urea in the blood shows the kidneys are filtering less well."
  ],
  "f171/4.1": [
    "Diagnosis starts with a medical history, then examination: inspection (looking), palpation (feeling), percussion (tapping) and auscultation (listening, for example with a stethoscope).",
    "Each measurement answers a different question; for example, BMI = mass (kg) ÷ height (m)² compares body mass with height.",
    "Choose further tests (for example blood tests or imaging) that give the information the history and examination have not."
  ],
  "f171/2.1": [
    "Identify the problem and the goal of treatment before comparing treatments.",
    "Antibiotics kill bacteria or stop them growing; bacteria with resistance survive treatment and reproduce, so resistant bacteria become more common.",
    "Using antibiotics only when needed and finishing the prescribed course slows the spread of resistance."
  ],
  "f171/2.2": [
    "Management therapy reduces symptoms or improves function, even when the disease continues.",
    "Dialysis replaces part of kidney function but does not cure the kidney disease.",
    "Physiotherapy, occupational therapy and speech and language therapy each target a different part of daily life."
  ],
  "f171/2.3": [
    "Prevention reduces the risk of disease (for example vaccination); screening finds people who need further assessment.",
    "Diagnosis checks whether a condition is present; monitoring tracks how it changes over time.",
    "Repeated check-ups show patterns, such as whether a child's growth follows the expected curve."
  ],
  "f171/4.2.1": [
    "Read the screen result first, then compare it with the diagnostic result.",
    "A screen result is true when it agrees with the diagnosis, and false when it disagrees.",
    "This gives four groups: true positive, false positive, true negative and false negative."
  ],
  "f171/4.2.2": [
    "Check the units, the conditions and the equipment before deciding that a measurement has changed.",
    "Small differences can be normal variation, and a missing value is unknown, not zero.",
    "For peak flow, take three attempts and record the highest valid reading."
  ],
  "f171/a3": [
    "Innate defences, such as skin, mucus, cilia and stomach acid, act quickly against any microbe.",
    "Phagocytes engulf microbes; plasma cells make antibodies; cytotoxic T cells kill infected cells.",
    "Vaccination prepares adaptive immunity for later exposure; it is not an instant cure."
  ],
  "f171/3.2.1": [
    "Immunodeficiency means weakened defence.",
    "Autoimmunity means the immune system damages the body's own tissue.",
    "Allergy is a response to a usually harmless antigen; transplant rejection is a response to donor tissue."
  ],
  "f171/3.2.2": [
    "A vaccine can deliver an antigen, instructions to make an antigen, or a weakened or inactivated organism.",
    "Each type makes the immune system produce memory cells, so the response to a later infection is faster.",
    "Whether a vaccine is suitable depends on the person, for example a live weakened vaccine may not be suitable for someone with a weakened immune system."
  ],
  "f171/a5": [
    "Compare the groups on the outcome, then ask how the groups were formed and what else differed between them.",
    "Random allocation reduces systematic differences between groups, but small samples still limit conclusions.",
    "A blank value is unknown, not zero, and a correlation between two variables does not prove that one causes the other."
  ],
  "f171/a2": [
    "Identify the problem and the goal of treatment before comparing treatments.",
    "Antibiotics kill bacteria or stop them growing; bacteria with resistance survive treatment and reproduce, so resistant bacteria become more common.",
    "Using antibiotics only when needed and finishing the prescribed course slows the spread of resistance."
  ],
  "f171/a4": [
    "Check the units, the conditions and the equipment before deciding that a measurement has changed.",
    "Small differences can be normal variation, and a missing value is unknown, not zero.",
    "For peak flow, take three attempts and record the highest valid reading."
  ],
  "f171/1.2.1.movement": [
    "In motor neurone disease, motor neurones stop working, causing weakness and muscle wasting.",
    "In Parkinson's disease, loss of dopamine-producing cells causes slowness, stiffness and tremor.",
    "Both can make daily tasks harder and increase the need for care and therapy."
  ],
  "f171/1.2.1.aorta": [
    "An abdominal aortic aneurysm is a widening of a weak part of the aorta wall; rupture is an emergency.",
    "Hypertension is persistently raised blood pressure and usually has no symptoms.",
    "Both often need long-term monitoring even when the person feels well."
  ],
  "f171/1.2.1.airways": [
    "In asthma, inflamed airways narrow in episodes, causing wheeze, cough or chest tightness.",
    "In COPD, airflow obstruction is persistent; in emphysema, the alveolar walls are lost, so less surface is available for gas exchange.",
    "A risk factor, such as smoking, raises the probability of a condition but does not make it certain."
  ],
  "f171/1.2.1.digestive": [
    "Crohn's disease inflames parts of the gut and can reduce nutrient absorption.",
    "In a hiatus hernia, part of the stomach moves up through the diaphragm, which can cause reflux of stomach contents into the oesophagus.",
    "Symptoms such as pain, diarrhoea or reflux can disrupt meals, travel, work and school."
  ],
  "f171/1.2.1.renal": [
    "Glomeruli filter blood, keeping blood cells and most proteins in the blood.",
    "In nephritis, inflamed filters can leak blood or protein into urine.",
    "In polycystic kidney disease, growing cysts damage kidney tissue and blood pressure may rise."
  ],
  "f171/1.2.1.oxygen": [
    "Cystic fibrosis causes thick mucus that blocks airways and pancreatic ducts.",
    "In sickle cell disease, rigid sickle-shaped red cells break down early and can block small vessels.",
    "In iron-deficiency anaemia, less haemoglobin is made, so blood carries less oxygen."
  ],
  "f171/1.2.1.tissues": [
    "Multiple sclerosis damages myelin in the CNS, disrupting nerve signals.",
    "Rheumatoid arthritis is the immune system attacking joints; melanoma is uncontrolled growth of pigment cells.",
    "Rickets is poor bone mineralisation, often linked to vitamin D deficiency."
  ],
  "f171/1.3.1.viruses": [
    "Viruses are pathogens that reach the body by different routes, such as droplets in the air or body fluids.",
    "COVID-19 is caused by SARS-CoV-2; HIV is a virus that can lead to AIDS, an advanced stage of infection.",
    "Signs and symptoms guide assessment but cannot identify the infecting pathogen on their own."
  ],
  "f171/1.3.1.bacteria": [
    "The pathogen causes the disease; a vector carries it between hosts.",
    "In Lyme disease, the tick is the vector and the bacterium is the cause.",
    "The portal of entry is where the organism gets in; hand hygiene interrupts contact spread."
  ],
  "f171/1.3.1.fungi": [
    "Fungi include yeasts.",
    "Some fungal infections come from overgrowth of fungi already in the body, such as candidiasis (thrush).",
    "Others come from fungi met in the environment, such as athlete's foot and aspergillosis."
  ],
  "f171/1.3.1.protozoa": [
    "Protozoans are single-celled parasites.",
    "A mosquito transmits the malaria parasite, but the parasite is the cause.",
    "Mosquito control cannot prevent protozoan infections, such as toxoplasmosis, that spread in other ways."
  ],
  "f171/1.3.1.worms": [
    "Helminths (flukes, tapeworms and roundworms) are parasitic worms.",
    "Ectoparasites, such as ticks and mites, live on the outside of a host.",
    "Prevention breaks the route, for example handwashing, treating dogs and avoiding raw stream plants."
  ]
};
  Object.keys(TH).forEach(key => { if (L[key]) L[key].takeHome = TH[key]; });
  // These F170 lessons follow the lesson standard: Take home messages come after the final practice, not above the opening check.
  for (const id of ["f170/1.1.1", "f170/1.1.3"]) {
    if (L[id]) L[id].takeHomeAtEnd = true;
  }
})();
