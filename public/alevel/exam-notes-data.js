/* Learner-facing exam guidance. Evidence retained in docs/review-evidence/alevel-exam-notes-source.txt.
   Examiner's report notes for A-level Learn pages. Each key is topic-lesson (for example a1-nucleic).
   Each entry is [note text, phrase]: the note is shown straight after the Learn paragraph that contains the phrase
   (a regular expression, case-insensitive). An optional third item replaces the heading “Examiner’s report”, for a
   warning that does not come from an examiners’ report. Placed by take-home.js. */
(function () {
  "use strict";
  window.ALevelExamNotes = {
    "a2-vaccines": [
      ["To choose between active and passive immunity, compare them: say which acts faster or lasts longer. Saying only that active immunity ‘takes time’ compares nothing.", "In passive immunity, antibodies are given"]
    ],
    "a2-fract": [
      ["The cells have been broken open on purpose, so write that the organelles, not the cells, do not burst or shrivel.", "It is isotonic \\(the same water potential"]
    ],
    "a2-hiv": [
      ["To explain why an antigen is fixed in place for an antibody test, say it is complementary to the antibody being tested for.", "An indirect ELISA tests for an antibody"],
      ["A wrong structure can cancel a correct one. HIV has RNA, not DNA, and a capsid, not a capsule.", "It has RNA as its genetic material"]
    ],
    "a2-diffusion": [
      ["Write ‘down the concentration gradient’, not ‘along’ it. Name ‘channel or carrier proteins’, not just ‘transport proteins’.", "both passive: they use no ATP"]
    ],
    "a2-membrane": [
      ["In a question about movement through channels, write both points: cholesterol restricts the movement of phospholipids, making the membrane less fluid, and say what that does to the channels.", "Cholesterol restricts the movement of other molecules"]
    ],
    "a2-euk": [
      ["Two functions must be two different points. Adding carbohydrate to lipids is one way of modifying them, so giving both counts only once.", "The Golgi apparatus modifies proteins and lipids"]
    ],
    "a1-nucleic": [
      ["Name the right bond: glycosidic (carbohydrates), ester (lipids), peptide (proteins), phosphodiester (nucleotides in a strand) and hydrogen (between DNA strands, and in protein shape).", "phosphodiester bonds during"]
    ],
    "a1-enzymes": [
      ["Enzymes lower the activation energy by forming enzyme–substrate complexes. They are denatured, not killed, and they are not used up.", "lowering the activation energy"]
    ],
    "a1-atp": [
      ["Energy is released or transferred, never ‘made’ or ‘produced’.", "Hydrolysis of ATP"]
    ],
    "p3s-practical": [
      ["A control provides a comparison to help assess the effect of the factor being tested. A control variable is kept the same across conditions.", "is a separate test in which the factor"],
      ["Explain what the control shows, such as whether the factor being tested caused the change. When asked for variables other than those stated, do not repeat the ones in the question.", "A good control changes"],
      ["AQA defines valid, repeatable and reproducible. It does not define \u2018reliable\u2019, so say repeatable or reproducible, whichever you mean.", "a different person, or different equipment"]
    ],
    "p3s-graphstats": [
      ["Use a linear scale and plot each standard deviation bar against the correct data point.", "Choose a linear scale"],
      ["State whether the difference is significant at the given threshold and explain what that means for the null hypothesis.", "At the stated threshold"],
      ["Use the test result given in the question. Read the P value carefully and name the difference between the groups.", "The P value is the probability"],
      ["Use every relevant number when working back from a colony count and show each step.", "multiply the colonies counted"]
    ],
    "p3s-stats": [
      ["State whether the difference is significant at the given threshold and explain what that means for the null hypothesis.", "At the stated threshold"],
      ["Name the difference or correlation and state whether it is significant at the specified level.", "The P value is the probability"]
    ],
    "p3s-logscale": [
      ["To recover a value from its base-10 logarithm, use the 10ˣ function. Convert a value read from a logarithmic axis when needed.", "log₁₀ scale"]
    ],
    "p3e-evidence": [
      ["Quote relevant figures when using data to justify a decision, and explain how they support it.", "Quote values from the table"],
      ["Check that a limitation applies to the investigation described. Follow any restrictions in the question and do not assume an error without evidence.", "apply to the data in the question"],
      ["Check that sample size is a limitation and explain why it matters, for example because the sample may not be representative.", "representative sample"],
      ["Use the information given to suggest a specific alternative explanation for a correlation, and check the time scale before drawing a conclusion.", "Do not extend a conclusion beyond the data"]
    ],
    "p3e-graphread": [
      ["Standard deviation bars describe spread. A claim about statistical significance needs an appropriate test.", "When a question explicitly asks you to interpret"]
    ],
    "p3e-wordp3": [
      ["Follow every part of the command: for example, give both a suggestion and an explanation when asked for both. Check phrases such as “other than those stated”.", "Evaluation marks depend on precise words"]
    ],
    "p3w-drills": [
      ["Explain the biological importance of each example at A-level depth.", "How the mark is decided"],
      ["Use the available time to develop relevant biological points; an introduction or conclusion does not earn marks on its own.", "No introduction or conclusion"],
      ["Choose accurate verbs: water moves by osmosis, while active transport moves substances against their concentration gradient.", "One vague word"],
      ["Reduced NADP and ATP have different roles. Describe how electron transfer establishes the proton gradient and how ATP is made.", "Every fix names"],
      ["Develop an idea only while it helps answer the essay title.", "does this help answer the title"],
      ["Explain a specific biological consequence at A-level depth rather than making a broad statement.", "Longer is not deeper"],
      ["Hydrogen bonds can be broken; water is used in hydrolysis. Myosin heads bind to actin, not by condensation.", "AQA examiners report seeing"]
    ],
    "p3w-paragraph": [
      ["Develop the biology and link the mechanism to the essay title throughout the paragraph.", "must develop the biology"],
      ["Make the link back to the title, then stop before unrelated detail.", "Stop when the consequence"],
      ["Match the scale of the explanation to the title, such as the function of a cell rather than the whole organism.", "only answer half the title"],
      ["Select the detail that supports a precise claim linked to the title.", "help because a precise claim"],
      ["Read the whole title and choose a suitable range of relevant examples.", "Read the title word by word"]
    ],
    "p3w-planning": [
      ["Choose distinct areas of the course rather than counting closely related examples as separate areas.", "one section count as one area"],
      ["Choose examples that you can explain at A-level depth.", "Choose ideas you know securely"],
      ["Select the part of a process that directly answers the title.", "Choose between two titles"],
      ["Brief notes can help select relevant detail and keep the essay focused.", "Three or four brief notes"]
    ],
    "p3w-writing": [
      ["State the specific step of muscle contraction for which ATP is needed.", "whole paragraph"],
      ["Link each area to the essay title; do not force links between unrelated examples.", "both answering the same title"],
      ["Include a paragraph only when it adds accurate, relevant biology.", "deserves a place"],
      ["Develop a suitable range of relevant areas at A-level depth.", "four developed areas beat six"]
    ],
    "a2-prok": [
      ["For a feature of all prokaryotic cells that no eukaryotic cell has, give a cell wall containing murein. Only some bacteria have a capsule, flagella or plasmids.", "cell wall contains murein \\(peptidoglycan\\)"],
      ["Viruses are acellular and non-living. All have genetic material, a capsid and attachment proteins. They are not cells and do not divide. Do not list DNA or a lipid envelope as features of all viruses: some contain RNA, and only some have an envelope.", "Prokaryotic cells are smaller|Viruses are not cells and are non-living"]
    ],
    "a2-mitosis": [
      ["DNA replicates in interphase, which is part of the cell cycle but not part of mitosis. Mitosis separates sister chromatids, not homologous chromosomes.", "sister chromatids joined"]
    ],
    "a2-micro": [
      ["To explain why a very small object cannot be seen, say the resolution is too low because light has a long wavelength. More magnification will not help.", "Resolution is the smallest distance apart"],
      ["Magnification is how much bigger the image is. Resolution is how much detail can be seen.", "Magnification = image size"]
    ],
    "a2-active": [
      ["Facilitated diffusion is passive. The sodium–potassium pump uses ATP directly; sodium–glucose co-transport depends indirectly on ATP through the sodium gradient. Channel proteins and carrier proteins are different: active transport always uses carrier proteins.", "Active transport moves"]
    ],
    "a2-humoral": [
      ["Antibodies bind to antigens. They do not kill, engulf, or digest.", "agglutination"]
    ],
    "a2-osmosis": [
      ["Water moves by osmosis, down a water potential gradient. Do not write ‘water concentration’, and do not say that tissue fluid or ions move by osmosis.", "Osmosis is the net movement of water"]
    ],
    "a3-absorption": [
      ["Bile salts emulsify; lipase hydrolyses. Villi are folds of the wall; microvilli are folds of one cell’s membrane.", "micelles"]
    ],
    "a3-vessels": [
      ["Arteries do not pump. Elastic tissue stretches and recoils. Muscles contract; they do not ‘expand’.", "Arteries: thick walls"]
    ],
    "a3-phloem": [
      ["Xylem: water is pulled up by tension. Phloem: sugars move by mass flow down a pressure gradient, not by diffusion.", "Mass flow hypothesis: at the source"]
    ],
    "a3-bohr": [
      ["For a dissociation curve, use the curve you are given.", "At the same oxygen partial pressure"]
    ],
    "a4-transcription": [
      ["A base is not the same as a nucleotide. A DNA triplet is transcribed into an mRNA codon.", "Free RNA nucleotides line up"]
    ],
    "a4-mutation": [
      ["Not every mutation changes the protein: the genetic code is degenerate.", "A substitution replaces"]
    ],
    "a4-meiosis": [
      ["Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.", "In meiosis I, homologous"]
    ],
    "a4-natsel": [
      ["Write allele, not gene: selection changes allele frequencies.", "Natural selection: random mutation"],
      ["Mutations are random. An antibiotic, pesticide or change in the environment does not cause them, and organisms do not mutate because they need to.", "Mutations are random: they are not"]
    ],
    "a4-taxonomy": [
      ["Living species share common ancestors; one living species did not evolve from another.", "On a phylogenetic tree"]
    ],
    "a4-biodiv": [
      ["Species richness is the number of species. The index of diversity also uses the number of individuals of each.", "Species richness only counts"]
    ],
    "a5-glycolysis": [
      ["NADP is used in photosynthesis; NAD is used in respiration.", "Triose phosphate is oxidised"]
    ],
    "a5-calvin": [
      ["In the light-independent reaction, GP is reduced to triose phosphate: reduced NADP gives the hydrogen, and ATP gives the energy. ATP also regenerates RuBP.", "ATP and reduced NADP from the light-dependent"]
    ],
    "a5-anaerobic": [
      ["Anaerobic respiration regenerates NAD so glycolysis can continue. That step makes no ATP.", "These reactions regenerate NAD"]
    ],
    "a5-oxphos": [
      ["Glycolysis is in the cytoplasm. The link reaction and Krebs cycle are in the matrix. Oxidative phosphorylation is on the inner mitochondrial membrane.", "Oxidative phosphorylation makes most"],
      ["Energy is transferred or released, never produced. ATP is produced.", "producing ATP \\(chemiosmosis"]
    ],
    "a5-productivity": [
      ["Net primary production = gross primary production − respiratory losses. Faeces are egested, not excreted.", "Producers store energy"]
    ],
    "a6-actionpot": [
      ["‘Sodium ion channels open’ is not enough: say that sodium ions diffuse in and the membrane is depolarised. Marks are lost by leaving out a link in a chain of events.", "If the threshold"],
      ["Action potentials are all-or-nothing. A stronger stimulus gives a higher frequency, not bigger impulses.", "Action potentials are all-or-nothing"]
    ],
    "a6-secondmsg": [
      ["Hormones are not enzymes. Glucagon binds to receptors and activates enzymes.", "cAMP activates protein kinase"]
    ],
    "a6-sliding2": [
      ["Myosin heads bind to binding sites on actin, not active sites. Filaments slide; they do not shorten.", "causing the sarcoplasmic reticulum"]
    ],
    "a6-adh": [
      ["ADH is made in the hypothalamus but released from the posterior pituitary. Water leaves the collecting duct by osmosis.", "More water is reabsorbed by osmosis"]
    ],
    "a6-heartrate": [
      ["The SAN starts the beat; the AVN delays it.", "A layer of non-conducting"]
    ],
    "a6-glucal": [
      ["The two Benedict’s reagents look different. Ordinary (qualitative) Benedict’s gives a brick-red precipitate: this is the result to expect in most questions. Quantitative Benedict’s gives a white precipitate. Check which reagent the question uses.", "gives a white precipitate|Let the (white )?precipitate settle", "Be careful: brick-red or white?"]
    ],
    "a6-eye": [
      ["Cones are sensitive to different wavelengths of light.", "There are three types of cone"]
    ],
    "a7-linkage": [
      ["Linked genes tend to be inherited together; crossing over can produce recombinant combinations. Their gamete frequencies need not match independent assortment, and phenotype ratios also depend on dominance and gene interaction.", "Linked genes are on the same"]
    ],
    "a7-sexlink": [
      ["For X-linked inheritance, write the allele with the X chromosome and state the sex of each offspring.", "Genes on the X chromosome"]
    ],
    "a7-hardy": [
      ["Hardy–Weinberg: q² is the frequency of the homozygous recessive genotype and 2pq is the frequency of heterozygotes. At equilibrium, use the recessive phenotype frequency for q² if all and only homozygous recessive individuals show it. Dominance alone does not make an allele more common.", "Exam questions usually give"]
    ],
    "a7-speciation": [
      ["Mutations are random. Selection changes allele frequencies. Speciation needs gene pools to change until the populations cannot interbreed to produce fertile offspring.", "When gene flow between"],
      ["Genetic drift is chance, and matters most in small populations.", "When gene flow between"]
    ],
    "a7-succession": [
      ["Succession is a change in a community over time, not selection or speciation.", "During succession"]
    ],
    "a7-fieldwork": [
      ["Random sampling needs a method: coordinates from a random number generator.", "Sample with quadrats"]
    ],
    "a8-mut8": [
      ["A mutation changes bases, not amino acids ‘in the gene’. A substitution does not cause a frameshift.", "frame shift"]
    ],
    "a8-epigen": [
      ["Methylation up means transcription down. Acetylation down means transcription down. Say what is prevented, not ‘switched off’.", "Increased methylation of DNA"]
    ],
    "a8-rnai": [
      ["Keep four ideas apart: mutation (the base sequence changes); epigenetic change (expression changes, bases do not); control of transcription (transcription factors, methylation, acetylation); control of translation (RNA interference).", "Transcription factors and epigenetics act"]
    ],
    "a8-invivo": [
      ["Restriction endonucleases cut; ligase joins. A probe is single-stranded and labelled. Primers start PCR; marker genes identify transformed cells.", "Marker genes can show"]
    ],
    "a8-fingerprint": [
      ["In electrophoresis, shorter fragments move further, towards the positive electrode.", "DNA is negatively charged"]
    ]
  };
})();
