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
    "The first antenatal appointment establishes the pregnancy, the health history, any support needs and starting measurements such as blood pressure.",
    "Later appointments track the baby's development, for example by measuring growth, or offer screening and diagnostic tests.",
    "A booking history and a later growth measurement give different evidence: the first shows the starting point, the second shows change."
  ],
  "f175/a1": [
    "Sperm travel from the epididymis along the vas deferens; semen leaves through the urethra.",
    "Accessory glands add secretions to make semen.",
    "Fimbriae help collect the released oocyte, then cilia and muscle contractions move it along the oviduct."
  ],
  "f175/a2": [
    "The umbilical cord carries foetal blood between the foetus and the placenta.",
    "Chorionic villi contain foetal blood vessels and are bathed in maternal blood; the two circulations stay largely separate.",
    "A large surface area and short diffusion distances help exchange."
  ],
  "f175/a3": [
    "Fertility can be affected at gamete production, ovulation, gamete transport, fertilisation or implantation.",
    "Link each cause to the step it affects, for example blocked oviducts affect gamete transport and a low sperm count affects gamete production.",
    "A finding at one step can have several explanations, so one result does not identify the cause."
  ],
  "f175/a4": [
    "IVF: oocytes are fertilised by sperm outside the body, and an embryo is transferred to the uterus later.",
    "ICSI: a single sperm is injected into an oocyte as part of an IVF cycle, so it helps when sperm cannot fertilise an oocyte unaided.",
    "Choose the method by the step that is not working: IVF helps when fertilisation inside the body is not happening, and ICSI helps when sperm cannot fertilise the oocyte."
  ],
  "f176/a1": [
    "The CNS is the brain and spinal cord; peripheral nerves connect it to receptors and effectors.",
    "Cerebrum: conscious processing; cerebellum: coordinates movement and balance; medulla: helps control involuntary functions such as heart rate and breathing.",
    "Trace a response from the receptor, along a sensory neurone to the CNS, then along a motor neurone to the effector."
  ],
  "f176/a2": [
    "During depolarisation, voltage-gated sodium channels open and sodium enters the neurone.",
    "Potassium leaving the neurone helps repolarisation.",
    "At a chemical synapse, neurotransmitters carry the signal to receptors on the next cell."
  ],
  "f176/a3": [
    "Nociceptors are sensory receptors that detect potentially damaging stimuli.",
    "Nociception is the nervous system's encoding and processing of those stimuli.",
    "Pain is an experience shaped by processing in the brain, context and other influences, so the same stimulus can be felt differently."
  ],
  "f176/a4": [
    "Symptoms depend on which structures and pathways of the nervous system are affected, for example damage to motor pathways causes weakness.",
    "Similar symptoms can have several causes, so a symptom alone does not identify the condition.",
    "Anatomical evidence (what the structure looks like) and functional evidence (what it does) answer different questions."
  ],
  "f176/a5": [
    "EEG records changes in electrical activity at the scalp.",
    "MRI gives anatomical images and can tell soft tissues apart.",
    "CT uses X-rays to build cross-sectional images."
  ],
  "f177/a1": [
    "An agonist binds to a receptor and activates it.",
    "An antagonist binds to a receptor without activating it, so it blocks the agonist from binding and reduces activation.",
    "Use this to predict a drug's effect: an agonist increases signalling through that receptor, and an antagonist reduces it."
  ],
  "f177/a2": [
    "Preclinical research, for example on cells or animals, informs the decision to test a drug in people.",
    "Randomisation allocates people to groups by chance, and a comparison group (control) shows what might have happened without the treatment.",
    "Blinding reduces bias from knowing who received which treatment."
  ],
  "f177/a3": [
    "Preclinical evidence can justify further research, but cannot show benefit in patients.",
    "Clinical studies test safety and effectiveness in people under set conditions.",
    "Post-market surveillance can flag rare or delayed harms after a drug is in use; investigating them needs more evidence before cause is established."
  ]
};
  Object.keys(TH).forEach(key => { if (L[key]) L[key].takeHome = TH[key]; });
})();
