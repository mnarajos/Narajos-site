/* Take home messages for F172–F177 Learn lessons. Each restates the lesson's own teaching. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons || {};
  const TH = {
  "f172/a1": [
    "A gene is a region of DNA with a functional product; alleles are different versions of a gene.",
    "Homologous chromosomes carry the same genes in the same positions, but can carry different alleles.",
    "Mitosis makes genetically identical cells; meiosis makes cells with half the chromosomes and new combinations of alleles."
  ],
  "f172/a2": [
    "Genotype names the alleles; phenotype is the observable characteristic.",
    "One dominant allele is enough to show the dominant phenotype; a carrier (Rr) can pass on the recessive allele.",
    "If information rules out an outcome, remove it from the Punnett square before working out the probability."
  ],
  "f172/a3": [
    "Some genetic tests look for selected variants of a gene; finding a variant does not always show what effect it will have on health.",
    "Genetic counselling explains what a test can and cannot show and supports the person's own decision about testing.",
    "Informed consent and confidentiality matter, because genetic information may also affect relatives who share the same alleles."
  ],
  "f172/a4": [
    "Gene therapy aims to change gene activity in target cells.",
    "It can supply a working copy of a gene, change how a gene is expressed, or edit the DNA itself.",
    "How well it works depends on how the gene is delivered into cells and how many target cells receive it."
  ],
  "f173/a1": [
    "Biomedical scientists analyse samples to help diagnose disease, monitor treatment and support research; each laboratory discipline answers a different question.",
    "A result is only as good as the sample: correct labelling, collection, transport and storage all affect it.",
    "Compare a result with a suitable reference range; a value outside the range is not automatically a diagnosis."
  ],
  "f173/a2": [
    "Light microscopy can show many whole cells, including living cells.",
    "Transmission electron microscopy (TEM) shows detail inside thin sections.",
    "Scanning electron microscopy (SEM) shows the surface in 3D detail."
  ],
  "f173/a3": [
    "A positive control shows the method can detect the substance; a negative control shows the result when the substance is absent.",
    "In chromatography, compare the spots with standards run on the same paper under the same conditions.",
    "Substances travel different distances because they have different solubilities in the solvent and different attraction to the paper."
  ],
  "f174/a1": [
    "Carbohydrates and fats supply energy; protein supplies amino acids and can also supply energy.",
    "Vitamins, minerals, fibre and water each have particular roles, so energy intake alone does not show a balanced diet.",
    "Iron is needed to make haemoglobin; vitamin C in the same meal helps absorb iron from plant foods."
  ],
  "f174/a2": [
    "A deficiency is too little of a nutrient, for example iron (anaemia), vitamin D (rickets) or vitamin C (scurvy).",
    "Some conditions come from how the body handles a food, such as lactose intolerance, coeliac disease and food allergy.",
    "Too much can also harm: a long-term excess of energy raises the risk of obesity, type 2 diabetes and heart disease."
  ],
  "f174/a3": [
    "Digestion breaks food molecules down, absorption moves them into the body, and metabolism uses them in cells.",
    "An enzyme's active site fits one type of substrate; the enzyme is not used up.",
    "Amylase hydrolyses starch to maltose, and maltase hydrolyses maltose to glucose."
  ],
  "f174/a4": [
    "BMI = mass (kg) ÷ height (m)²; it does not measure body composition (the proportion of fat and muscle) or what a person eats.",
    "Dietary records estimate what a person eats and drinks over a period of time.",
    "A biomarker, such as a blood iron level, gives evidence about the body's status, but absorption, use and the conditions of measurement can affect it."
  ],
  "f174/3.1.2": [
    "Metabolic rate is the rate the body uses energy; activity raises it because contracting muscles use ATP from respiration.",
    "Dietary reference values (DRVs) are estimates for a group, not a measurement for one person.",
    "Lifestyle plans for obesity or NAFLD combine diet and activity; judge them by the outcome they aim to change, not body mass alone."
  ],
  "f174/4.3.3": [
    "Evidence for meditation, counselling and other complementary support varies in quality.",
    "Check the outcome measured, the comparison group, the number of people and the length of follow-up.",
    "Better wellbeing is a real benefit, but it does not show that the underlying condition has been treated."
  ],
  "f175/2.1": [
    "At the first appointment, the midwife asks about health, family history and support needs, and takes starting measurements such as blood pressure.",
    "Booking tests can find problems early. For example, a full blood count can show low haemoglobin, and blood tests screen for HIV, hepatitis B and syphilis.",
    "Later appointments compare new measurements with earlier ones to follow the baby's growth. One measurement alone cannot show a change."
  ],
  "f175/a1": [
    "Sperm travel from the epididymis along the vas deferens and leave through the urethra in semen. The oocyte moves from the ovary into an oviduct, where fertilisation usually takes place.",
    "FSH helps a follicle to grow. A surge of LH triggers ovulation. Progesterone then maintains the lining of the uterus.",
    "The zygote divides as it moves along the oviduct. It becomes a blastocyst, which can implant in the lining of the uterus (the endometrium)."
  ],
  "f175/a2": [
    "In the placenta, foetal blood flows through vessels in the chorionic villi, and maternal blood surrounds the villi. The two circulations stay largely separate.",
    "Oxygen diffuses from maternal blood to foetal blood, and carbon dioxide diffuses the other way. A large surface area and short diffusion distances help this exchange.",
    "Screening gives the chance that the foetus has a condition. Diagnostic tests, such as amniocentesis, can confirm it, but they carry a small risk of miscarriage."
  ],
  "f175/a3": [
    "Fertility can be affected at different steps: making gametes, ovulation, gamete transport, fertilisation or implantation.",
    "Link each cause to its step. For example, in anovulation no oocyte is released, and blocked oviducts can stop the sperm and oocyte from meeting.",
    "One test rarely explains everything. The team combines the patient's history with tests such as semen analysis, hormone tests and imaging."
  ],
  "f175/a4": [
    "IUI places prepared sperm in the uterus. Fertilisation still takes place in an oviduct, so at least one oviduct must be open.",
    "In IVF, sperm fertilise oocytes outside the body. An embryo may then be placed in the uterus, but it might not implant.",
    "ICSI is a form of IVF in which one sperm is injected into an oocyte. It helps when there are few sperm or they move poorly."
  ],
  "f176/a1": [
    "The central nervous system (CNS) is the brain and spinal cord. Peripheral nerves connect it to receptors and effectors.",
    "The cerebrum supports conscious thought, the cerebellum coordinates movement, and the medulla helps control involuntary functions such as heart rate and breathing.",
    "A signal travels from a receptor along a sensory neurone to the CNS, then along a motor neurone to an effector such as a muscle."
  ],
  "f176/a2": [
    "In an action potential, sodium ions enter the neurone (depolarisation), then potassium ions leave (repolarisation).",
    "At a chemical synapse, calcium ions enter the presynaptic terminal and neurotransmitter is released. It diffuses across the synaptic cleft and binds to receptors on the next cell.",
    "More excitation or less inhibition can bring a neurone closer to threshold. It fires only if it reaches threshold."
  ],
  "f176/a3": [
    "Nociceptors are sensory receptors that detect stimuli that could damage the body, such as a very hot object.",
    "Nociception is how the nervous system detects and processes these stimuli. Pain is the experience, and it involves the brain.",
    "The same stimulus can feel different to different people, because context and other influences affect the experience of pain."
  ],
  "f176/a4": [
    "Symptoms depend on which part of the nervous system is affected. For example, an injury near the cerebellum can affect coordination.",
    "Different conditions can cause similar symptoms, so one symptom alone does not identify the cause.",
    "A structural scan shows what the tissue looks like. It does not show how well the tissue is working, so other evidence is needed too."
  ],
  "f176/a5": [
    "Use EEG to follow brain activity over time. Sensors on the scalp record electrical changes that happen within milliseconds.",
    "Use structural MRI for detailed images of soft tissue, such as the cerebellum.",
    "CT uses X-rays to build cross-sectional images. It can show bone clearly, such as the edge of a skull fracture."
  ],
  "f177/a1": [
    "An agonist binds to a receptor and activates it.",
    "An antagonist binds to a receptor without activating it, and reduces activation by the agonist.",
    "To predict a drug's effect, first ask what the receptor normally does. If the receptor normally reduces secretion, an antagonist can increase secretion."
  ],
  "f177/a2": [
    "A comparison group helps to show what might have happened without the treatment, because some people improve anyway.",
    "Randomisation puts people into groups by chance. This makes the groups more likely to be similar at the start.",
    "Blinding means that participants or assessors do not know who received which treatment. This reduces bias."
  ],
  "f177/a3": [
    "Preclinical tests, for example on cells or animals, can justify testing a drug in people. They cannot show that it helps patients.",
    "Clinical trials test safety and effectiveness in people, but a small or short trial can miss rare or delayed harms.",
    "Once a drug is in wide use, reports can suggest a rare side effect. More evidence is needed to show that the drug caused it."
  ]
};
  Object.keys(TH).forEach(key => { if (L[key]) L[key].takeHome = TH[key]; });
})();
