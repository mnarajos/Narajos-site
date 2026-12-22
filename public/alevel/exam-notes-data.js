/* Examiner's report notes for A-level Learn pages. Each key is topic-lesson (for example a1-nucleic).
   Each entry is [note text, phrase]: the note is shown straight after the Learn paragraph that contains the phrase
   (a regular expression, case-insensitive). An optional third item replaces the heading “Examiner’s report”, for a
   warning that does not come from an examiners’ report. Placed by take-home.js. */
(function () {
  "use strict";
  window.ALevelExamNotes = {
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
      ["‘As a control’ or ‘to compare’ on its own did not earn the mark in June 2023 (Q06.2) or June 2024 (Q02.3). Say what the control shows, for example that the factor, and not something else, caused the change. For variables to keep constant, ‘other than those stated’ means do not repeat the ones in the question.", "A good control changes"],
      ["AQA defines valid, repeatable and reproducible. It does not define \u2018reliable\u2019, so say repeatable or reproducible, whichever you mean.", "a different person, or different equipment"]
    ],
    "p3s-graphstats": [
      ["In June 2023 only 30% of students gained all three marks for drawing a graph (Q06.3). Common faults were awkward or non-linear scales and standard deviation bars that did not match the data they belonged to.", "Choose a linear scale"],
      ["AQA accepts both ‘reject the null hypothesis’ and ‘accept the null hypothesis’ (June 2024 Paper 2 used both in one question). Whichever you write, say what it means: the difference is significant, or it is not significant. AQA also accepts ‘not due to chance’ for ‘significant’.", "At the stated threshold"],
      ["AQA examiners report that students often write ‘no stats test’ even when the question gives a test result or says not to mention tests. In 2022 many mixed up P > 0.05 with P > 0.5, and the marks went to answers about the difference between groups, not ‘the results’.", "The P value is the probability"],
      ["In June 2023 only 15% gained both marks for working back from a colony count to the original culture (Q03.2). The common wrong answers were the mean on its own, or the mean multiplied by 100 000 and nothing else. Use every number the question gives, and show each step.", "multiply the colonies counted"]
    ],
    "p3s-stats": [
      ["AQA accepts both ‘reject the null hypothesis’ and ‘accept the null hypothesis’ (June 2024 Paper 2 used both in one question). Whichever you write, say what it means: the difference is significant, or it is not significant. AQA also accepts ‘not due to chance’ for ‘significant’.", "At the stated threshold"],
      ["In June 2025 many students wrote ‘the results are significant’ for P < 0.01 and did not say what was significant (Q02.3). Name the difference or the correlation, and say it is significant at the stated level.", "The P value is the probability"]
    ],
    "p3s-logscale": [
      ["In June 2025 (Q01.2) many students used the calculator’s log button when the question needed the 10ˣ button. Others gave the number they read off a log axis without converting it back to the real value.", "log₁₀ scale"]
    ],
    "p3e-evidence": [
      ["AQA examiners ask for figures from the data when you use or justify it. In June 2023 (Q06.4) this was generally not done, or not done correctly, and in 2025 (Q04.4) many described the data when asked to explain a decision.", "Quote values from the table"],
      ["Reports from 2022 to 2025 criticise rote criticisms: ‘no stats test’, ‘small sample size’ and ‘no control’ written when the question already gave one. In 2025 students were told not to mention sample size and did. Examiners also say to assume the scientists did the work correctly unless the question says otherwise.", "apply to the data in the question"],
      ["‘Small sample size’ on its own does not earn the mark. AQA reports (2022, 2025) want you to check it applies, and to say why it matters, for example that the sample may not be representative.", "representative sample"],
      ["In June 2025 (Q06.7) many students wrote ‘correlation does not equal causation’ without using the information given. In June 2024 (Q06.5, Q06.6) many ignored the time scale on the axis and suggested a species had evolved in 30 years. Name a real alternative factor, and check the time scale.", "Do not extend a conclusion beyond the data"]
    ],
    "p3e-graphread": [
      ["In June 2024 (Q06.7) some students said the standard deviations showed ‘no significant difference’ while also saying no test had been done, which contradicts itself. Standard deviation bars show spread; a significance claim needs a test.", "When a question explicitly asks you to interpret"]
    ],
    "p3e-wordp3": [
      ["AQA reports repeat the same command-word faults. Students gave only a suggestion or only an explanation for ‘suggest and explain’ (2023 and 2025: about half scored nothing in 2025 Q05.3), and ignored ‘other than those stated’ or ‘apart from’ (2022, 2023, 2024).", "Evaluation marks depend on precise words"]
    ],
    "p3w-drills": [
      ["Most essays stall at 15. In June 2022, 68% of students scored no higher, and reports from 2022 to 2025 give the same reason: the importance was missing or only at GCSE depth.", "How the mark is decided"],
      ["Every report from 2022 to 2025 says introductions and conclusions earn no marks and use up time. In 2024 and 2025 most essays ran to six to nine pages, more than 45 minutes allows.", "No introduction or conclusion"],
      ["Wrong verbs cost marks. In June 2024 examiners saw water moving by active transport and ions moving by osmosis.", "One vague word"],
      ["In June 2024 examiners saw reduced NADP described as providing energy like ATP, and ATP described as pumping hydrogen ions in the electron transfer chain.", "Every fix names"],
      ["In June 2023, students wrote at length about a loosely linked topic, such as glycolysis after sodium–glucose co-transport. This was marked as irrelevant.", "does this help answer the title"],
      ["In June 2022 examiners quoted ‘without respiration we would die’ as a theme point that was too shallow to credit at A-level.", "Longer is not deeper"],
      ["June 2025 significant errors included hydrogen bonds or water being hydrolysed, and myosin heads binding to actin by condensation.", "AQA examiners report seeing"]
    ],
    "p3w-paragraph": [
      ["In June 2022 many described protein synthesis at length and mentioned ATP only at the end. In June 2025 a page on synaptic transmission mentioned hydrolysis only in its last lines.", "must develop the biology"],
      ["In June 2022 some tried to show importance by moving to another topic and describing it in detail, without ever linking back to the title. Make the link, then stop.", "Stop when the consequence"],
      ["In June 2023, for the importance of membranes in cells, some wrote about the whole organism, such as running from predators, and not about the cell.", "only answer half the title"],
      ["In June 2025 examiners reported that students wrote everything they knew about a topic instead of selecting. A precise first sentence tells you what to leave out.", "help because a precise claim"],
      ["In June 2024, essays on phosphorus-containing substances that wrote only about ATP limited what they could show. Read every word of the title before choosing.", "Read the title word by word"]
    ],
    "p3w-planning": [
      ["In June 2024 students counted parts of one topic as separate topics: haemoglobin, blood circulation, the cardiac cycle and tissue fluid. The same happened with xylem and phloem, and with gas exchange in different organisms.", "one section count as one area"],
      ["In June 2023 examiners saw ideas that stayed at GCSE level, such as food chains, the carbon cycle, and camel and polar bear adaptations. Choose areas you can explain at A-level depth.", "Choose ideas you know securely"],
      ["In June 2022, for ‘The importance of cycles in biology’, some outlined all of photosynthesis or respiration. The title asked about cycles, so this was irrelevant.", "Choose between two titles"],
      ["In June 2024 some wrote three to four pages on protein synthesis that could have been summarised in half a page. A few ordered notes keep the detail that matters.", "Three or four brief notes"]
    ],
    "p3w-writing": [
      ["Muscle contraction often goes wrong. In June 2024 examiners saw ATP hydrolysis used to explain every part of it. Say which step ATP is needed for.", "whole paragraph"],
      ["In June 2025 some tried to link their areas to each other, which led to weak, forced links. Each area only needs to link to the title.", "both answering the same title"],
      ["In June 2024 some essays that had reached 24 or 25 marks then added weaker, irrelevant paragraphs, which dropped their level.", "deserves a place"],
      ["In June 2025 some wrote about six or more topics in little detail, instead of four at the right depth.", "four developed areas beat six"]
    ],
    "a2-prok": [
      ["Viruses are acellular and non-living. All have genetic material, a capsid and attachment proteins. They are not cells and do not divide.", "Prokaryotic cells are smaller"]
    ],
    "a2-mitosis": [
      ["DNA replicates in interphase, which is part of the cell cycle but not part of mitosis. Mitosis separates sister chromatids, not homologous chromosomes.", "sister chromatids joined"]
    ],
    "a2-micro": [
      ["Magnification is how much bigger the image is. Resolution is how much detail can be seen.", "Magnification = image size"]
    ],
    "a2-active": [
      ["Facilitated diffusion is passive. The sodium–potassium pump uses ATP directly; sodium–glucose co-transport depends indirectly on ATP through the sodium gradient. Channel proteins and carrier proteins are different.", "Active transport moves"]
    ],
    "a2-humoral": [
      ["Antibodies bind to antigens. They do not kill, engulf, or digest.", "A B cell with complementary"]
    ],
    "a2-osmosis": [
      ["Water moves by osmosis, down a water potential gradient. Do not write ‘water concentration’, and do not say that tissue fluid or ions move by osmosis.", "Water moves by osmosis from a higher"]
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
