/* F170 4.1.2 fungi and fungal disease and 4.1.3 where bacteria are found, each as one page that
   alternates teaching and questions. These lessons were short recaps before. The teaching text keeps
   the specification content of the earlier key ideas and adds worked reasoning. Only the opening
   check is GCSE level. New questions are drafts for teacher review. Saved answers are keyed by the
   explicit ids below. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const T = window.KeystoneHumanTeaching;
  if (!kit || !T || !window.KeystoneHumanLessons) return;
  const FIGS = {
    "f170/4.1.2/0": [
      {"src": "/human-biology/f170-fungal-hyphae.svg", "width": 280, "height": 390, "compact": true, "alt": "A branching network of hyphae extends through a substrate. An enlarged section of a hypha shows two cross-walls (septa). Each has a central pore.", "caption": "Follow one hypha into the branching mycelium. The enlarged section shows one type of hypha. Each septum shown has a pore connecting the compartments on either side."},
    ],
    "f170/4.1.2/1": [
      {"src": "/human-biology/f170-fungal-digestion.svg", "width": 280, "height": 425, "compact": true, "alt": "A hypha releases enzymes outside the cell; large food molecules are broken into smaller soluble products, which are absorbed. Saprotrophs use non-living material, while parasites obtain resources from living hosts.", "caption": "Follow enzyme release, extracellular breakdown and absorption. The two nutritional sources are examples; the model is not to scale."},
    ],
    "f170/4.1.2/2": [
      {"src": "/human-biology/f170-fungal-disease-examples.svg", "width": 280, "height": 465, "compact": true, "alt": "Selected examples show aspergillosis affecting lungs, Candida-associated thrush affecting the mouth, and tinea pedis affecting foot skin, often caused by dermatophytes such as Trichophyton.", "caption": "Use these as examples of sites, not diagnostic signs or the only sites affected. Tinea names an infection, not a fungal genus."},
    ],
    "f170/4.1.3/0": [
      {"src": "/human-biology/f170-microbiota-sites.svg", "width": 280, "height": 420, "compact": true, "alt": "A schematic body marks mouth, skin, gut and genital tract as examples of microbiota sites. Communities vary by site and include bacteria and fungi.", "caption": "Locate the example sites. Microbial communities vary by body site and person; the markers do not represent exact species or quantities."},
      {"src": "/human-biology/f170-microbial-environments.svg", "width": 280, "height": 395, "compact": true, "alt": "Examples of bacterial locations include the conjunctiva, teeth, water, soil and surfaces; presence and abundance vary.", "caption": "Locate the body and environmental examples. These are possible locations, not positive test results."},
    ],
    "f170/4.1.3/1": [
      {"src": "/human-biology/f170-sampling-contamination.svg", "width": 280, "height": 380, "compact": true, "alt": "Material from an unintended surface can reach a sample alongside material from the intended site, obscuring the source of a result; unknown samples can present unknown risks.", "caption": "Compare the intended site with the unintended source. This conceptual diagram is not a sampling or culture protocol."},
    ],
    "f170/4.1.3/2": [
      {"src": "/human-biology/f170-asepsis-limit.svg", "width": 280, "height": 335, "compact": true, "alt": "Aseptic technique aims to reduce accidental entry into a sample and escape to the environment, but an unknown sample may still contain harmful organisms.", "caption": "The bars indicate reduced transfer, not a guarantee or proof that the original sample is safe."},
    ],
  };
  const written = T.written;
  const lessons = window.KeystoneHumanLessons;

  // ------------------------------------------------------------ 4.1.2 fungi
  (function () {
    lessons["f170/4.1.2"] = {
      revision: 1,
      goal: "Describe fungal structure and feeding, and link them to how fungi spread and cause disease.",
      explain: [
        "Fungi are eukaryotes. Their cell walls contain chitin, whereas bacterial walls contain peptidoglycan. Many fungi grow as hyphae, which are long branching filaments that extend through a substrate. A network of branching hyphae is a mycelium. The cytoplasm fills the cell interior and is a site of many reactions. Water in the cell contents exerts pressure against the supporting wall, helping maintain cell shape; the cytoplasm does not determine shape on its own. In some fungi, cross-walls called septa divide a hypha into compartments. Perforations (pores) allow molecules and ions to move between compartments. Closing a pore can help isolate a damaged or non-functioning compartment, while also limiting movement through that connection. Spores help reproduction and dispersal; detailed spore formation is not required here.",
        "Fungi digest material outside their cells. A hypha releases extracellular enzymes, which hydrolyse large molecules in the surroundings into smaller soluble molecules, and the hypha absorbs the products. A saprotroph uses non-living material, such as dead leaves. A parasite obtains resources from a living host. An ectoparasite lives on the outside of a host, whereas an endoparasite lives inside. These terms describe location, not a different digestion process.",
        "Fungal diseases include aspergillosis, which can affect the lungs, vaginal candidiasis caused by Candida, which can cause irritation and discharge, and athlete's foot (tinea pedis), which affects the skin of the foot. Athlete's foot is typically caused by dermatophytes such as Trichophyton. The specification lists 'Tinea sp.', but tinea names the infection and is not a fungal genus. Candida can also cause oral thrush, shown in the figure; this is a different site from the required vaginal example. Symptoms alone do not establish a diagnosis."
      ],
      compare: { caption: "Compare a fungus with a bacterium", head: ["Feature", "Fungus", "Bacterium"], rows: [
        ["Type of cell", "Eukaryotic, with a nucleus", "Prokaryotic, with no nucleus"],
        ["Cell wall", "Contains chitin", "Contains peptidoglycan"],
        ["Body form", "Many grow as hyphae that form a mycelium", "Single cells"]
      ] },
      apply: written("A parasitic fungus infects the skin of a foot. Using the structure and feeding of fungi, explain how it can spread through and obtain nutrients from the skin.",
        ["Hyphae extend and branch through the tissue, which spreads the fungus.",
         "The hyphae release extracellular enzymes that digest material in the host.",
         "The hyphae absorb the smaller soluble products and use them."],
        "Branching hyphae grow through the skin, increasing the area in contact with the host. They release extracellular enzymes that break down host material outside the fungal cells, and the hyphae absorb the soluble products. A parasite obtains resources from a living host in this way.",
        ["Describe how the fungus grows, then how it feeds."])
    };
    const k = kit.begin("f170/4.1.2");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Describe how hyphae grow through a tissue. Then describe how extracellular digestion gives the fungus nutrients.";

    const pre = mc("pre", "", "Which feature is found in eukaryotic cells but not in prokaryotic cells?", 3,
      "A nucleus enclosed by a membrane.",
      [["A cell membrane around the cell.", "Both prokaryotic and eukaryotic cells have a cell membrane."],
       ["Ribosomes.", "Both types of cell have ribosomes."],
       ["Genetic material.", "Both types of cell contain genetic material."]],
      "Eukaryotic cells have a nucleus enclosed by a membrane. In prokaryotic cells the genetic material is not enclosed in a nucleus.",
      ["Which feature encloses the DNA in a eukaryote?"], "A eukaryote has a nucleus that is surrounded by a membrane.");

    const hypha = mc("hypha", "Link", "Which statement correctly distinguishes a hypha from a mycelium?", 0,
      "A hypha is a single filament and a mycelium is a network of hyphae.",
      [["A hypha is a network and a mycelium is a single filament.", "That reverses the two terms."],
       ["A hypha is a spore and a mycelium is a cell wall.", "Neither term describes a spore or a cell wall."],
       ["A hypha is a bacterial cell and a mycelium is a colony of them.", "Hyphae are fungal filaments and not bacterial cells."]],
      "One long branching filament is a hypha. The branching hyphae together form a mycelium.",
      ["Which term describes one filament, and which describes the network?"], "Read the first paragraph and follow one hypha in the figure.");

    const set1 = [
      mc("wall", "Link", "Which statement about the cell walls of fungi and bacteria is correct?", 2,
        "Fungal walls contain chitin and bacterial walls contain peptidoglycan.",
        [["Both fungal walls and bacterial walls contain chitin.", "Bacterial walls contain peptidoglycan."],
         ["Fungal walls contain peptidoglycan and bacterial walls contain chitin.", "That reverses the two."],
         ["Neither fungi nor bacteria have a cell wall.", "Both have cell walls."]],
        "Chitin is associated with fungal walls and peptidoglycan with bacterial walls.",
        ["Which polymer belongs to which group?"], "Read the first paragraph and look at the comparison table."),
      mc("septa", "Interpret", "A micrograph shows a long filament with cross-walls that divide it into compartments. What is this most likely to be?", 1,
        "A fungal hypha with septa.",
        [["A mycelium made of one cell.", "A mycelium is a network of hyphae. The filament shown is a single hypha."],
         ["A bacterial cell with several nuclei.", "Bacteria have no nucleus, and cross-walls dividing a filament suggest a hypha with septa."],
         ["A muscle fibre with striations.", "A fungal filament with cross-walls does not match a muscle fibre."]],
        "A long filament divided by cross-walls is a hypha with septa. Septa occur in some fungi.",
        ["What are cross-walls in a fungal filament called?"], "Look at the enlarged hypha in the figure."),
      mc("all-septa", "Evaluate", "A student says all fungal hyphae are divided by septa. Which response is best?", 3,
        "Disagree: septa subdivide the hyphae of some fungi.",
        [["Agree: septa are present in every fungal hypha.", "Septa can subdivide hyphae in some fungi, and the statement is too general."],
         ["Agree: septa are what make fungal walls contain chitin.", "Septa do not determine what the wall is made of."],
         ["Disagree: fungi never have septa.", "Septa occur in some fungi."]],
        "The specification states that septa can subdivide hyphae. This does not mean every fungus has them.",
        ["Does the text say septa are always present?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("why-enzymes", "Link", "Why do saprotrophic fungi release enzymes outside their hyphae?", 0,
        "To break large molecules into smaller soluble ones that can be absorbed.",
        [["To make the hyphae grow and move quickly towards a new source of food.", "The enzymes digest food. They do not move the hyphae."],
         ["To store the products inside the enzymes.", "Enzymes are catalysts and do not store the products."],
         ["To make the cell wall thicker.", "Enzymes released outside digest food, and the wall does not need them."]],
        "Large food molecules cannot be absorbed. Extracellular enzymes break them into smaller soluble molecules that the hypha can absorb.",
        ["Can a large molecule cross the cell surface?"], "Read the second paragraph and follow the figure."),
      mc("starch", "Interpret", "Fungal hyphae are grown on agar containing starch. After iodine solution is added, a clear zone surrounds the hyphae and the rest of the plate is blue-black. What does this show?", 2,
        "Enzymes released by the hyphae digested starch outside the fungal cells.",
        [["The hyphae are made of starch.", "The clear zone is where starch is absent, so starch was removed."],
         ["Starch was absorbed through the hyphae wall before it was digested.", "Starch is a large molecule. The clear zone suggests digestion outside the hyphae."],
         ["The iodine solution killed the fungus.", "The clear zone is explained by loss of starch and not by the iodine."]],
        "Iodine turns starch blue-black. A clear zone means starch has gone near the hyphae, which suggests enzymes diffused out and digested it.",
        ["What colour does iodine give with starch, and where is that colour missing?"], "Read the second paragraph."),
      mc("parasite", "Link", "Which description fits a parasitic fungus?", 3,
        "It obtains resources from a living host.",
        [["It feeds only on dead leaves.", "That describes a saprotroph."],
         ["It makes its own food using light.", "Fungi do not make food by photosynthesis."],
         ["It lives in the soil and takes no nutrients.", "A fungus has to obtain nutrients from somewhere."]],
        "A parasite takes resources from a living host. A saprotroph uses non-living material.",
        ["From what does a parasite obtain its nutrients?"], "Read the second paragraph.")
    ];

    const set3 = [
      mc("tinea", "Evaluate", "Athlete's foot is called tinea pedis. Which statement about the word tinea is correct?", 1,
        "Tinea names the infection, which dermatophytes such as Trichophyton typically cause.",
        [["Tinea is the genus of fungus that causes every kind of skin infection.", "Tinea names the infection and is not a fungal genus."],
         ["Tinea is a bacterium that infects the skin of the foot.", "The infection is fungal."],
         ["Tinea is the name for a fungal spore.", "Tinea names the infection and not a spore."]],
        "Tinea names the infection. The fungi that typically cause it are dermatophytes such as Trichophyton.",
        ["Is tinea the name of the infection or of the fungus?"], "Read the final paragraph."),
      mc("sites", "Link", "Which pairing of disease and usual site of infection is correct?", 0,
        "Aspergillosis: the lungs.",
        [["Candidiasis: the foot skin.", "The required Candida example is vaginal candidiasis; oral thrush is another site. Athlete's foot affects the foot skin."],
         ["Athlete's foot: the lungs.", "Athlete's foot affects the skin of the foot."],
         ["Aspergillosis: the mouth only.", "Aspergillosis can affect the lungs."]],
        "The examples are aspergillosis in the lungs, vaginal candidiasis and athlete's foot on the skin of the foot. These are examples, not the only sites.",
        ["Compare the disease examples in the text; the figure shows oral thrush as an additional Candida example."], "Read the disease paragraph and distinguish vaginal candidiasis from the oral example in the figure."),
      mc("one-fungus", "Evaluate", "A student says candidiasis and athlete's foot are caused by the same fungus because both are fungal infections. Which response is best?", 2,
        "Disagree: different fungi are involved, such as Candida and Trichophyton.",
        [["Agree: all fungal infections are caused by one single species of fungus.", "Different fungi cause different infections."],
         ["Agree: both are caused by bacteria.", "Both are fungal infections."],
         ["Disagree: neither is caused by a fungus.", "Both are fungal infections."]],
        "Candidiasis is associated with Candida, and athlete's foot is typically caused by dermatophytes such as Trichophyton.",
        ["Which fungi are named for each disease?"], "Read the final paragraph.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "structure", review: [1], heading: "Fungal structure", paragraphs: [lesson.explain[0]], figures: FIGS["f170/4.1.2/0"], table: true },
      { type: "ask", id: "hypha", q: hypha },
      { type: "set", id: "structure", heading: "Walls, hyphae and septa", reteachInput: "structure", qs: set1 },
      { type: "input", key: "feeding", review: [2], heading: "How fungi feed", paragraphs: [lesson.explain[1]], figures: FIGS["f170/4.1.2/1"] },
      { type: "set", id: "feeding", heading: "Extracellular digestion", reteachInput: "feeding", qs: set2 },
      { type: "input", key: "disease", review: [3], heading: "Fungal disease", paragraphs: [lesson.explain[2]], figures: FIGS["f170/4.1.2/2"] },
      { type: "set", id: "disease", heading: "Name and match infections", reteachInput: "disease", qs: set3 },
      { type: "ask", id: "septal-closure", heading: "Use the structure to predict a consequence", q: mc("septal-closure", "Apply",
        "The middle of three connected hyphal compartments is damaged. Pores on both sides close. Which prediction uses both isolation and exchange?", 2,
        "Closure can isolate the damage, but also restricts movement of molecules and ions through those pores.",
        [["Closure isolates the damage while leaving all exchange through those pores unchanged.", "The same pores used for exchange have closed, so movement through them is restricted."],
         ["Closure stops reproduction but cannot affect movement between compartments.", "A septal pore connects compartments; spore reproduction is a different process."],
         ["The neighbouring compartments must also be damaged because all hyphae share one open cytoplasm.", "The closed pores can restrict movement from the damaged compartment; not all connections remain open."]],
        "Closing the connections can help isolate damage while restricting exchange through those pores. It does not guarantee survival of the entire fungus.",
        ["What can normally pass through an open pore?"], "Return to the septum paragraph and compare an open connection with a closed one.")},
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 4.1.3 where bacteria are found
  (function () {
    lessons["f170/4.1.3"] = {
      revision: 1,
      goal: "Describe where microbes are found, what limits sampling them and what aseptic technique can and cannot do.",
      explain: [
        "Bacteria colonise the skin, the conjunctiva, the teeth, the gastrointestinal tract and the reproductive tracts. They also live in the environment, including water, soil and surfaces. The colon has a dense microbial community. Communities differ between sites and between people, because conditions such as oxygen, pH and nutrients differ. A mucous membrane is a layer of epithelial cells with secreted mucus.",
        "A sample is an estimate of what is at a site. Sampling must account for contamination, location and the risk of culturing unknown organisms. Differences in the area swabbed, the pressure, the technique and the transfer of material can change a colony count. Material from an unintended surface can reach the sample, so the source of a result becomes less certain.",
        "Aseptic technique limits the accidental introduction of microbes into a sample and the escape of microbes to the environment. It reduces transfer, but it cannot make an unverified clinical sample automatically safe, because the sample may contain harmful organisms."
      ],
      apply: written("Two swabs taken from the same area of skin give colony counts of 40 and 95. Explain two possible reasons for the difference, and suggest how a researcher could make the counts more comparable.",
        ["The area swabbed, the pressure or the technique may have differed, which changes how much material is transferred.",
         "Material from another surface or the air may have contaminated one sample.",
         "Standardise the area, the pressure and the technique, use aseptic technique and repeat the swabs."],
        "Counts depend on the method. Differences in area, pressure, technique or the transfer of cells can change the count, and contamination from elsewhere can add bacteria. Using the same area, pressure and technique, with aseptic handling and repeats, makes the counts more comparable.",
        ["List what could differ between the two swabbing events, then say how to keep each factor the same."])
    };
    const k = kit.begin("f170/4.1.3");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "List the factors in the method that could differ between swabs. Then say how each can be kept the same.";

    const pre = mc("pre", "", "What is a colony of bacteria growing on an agar plate?", 2,
      "A visible mass of bacteria grown from one cell or a few.",
      [["A single bacterium that can be seen with the naked eye.", "A single bacterium is too small to see without a microscope."],
       ["A group of different organisms that feed on the agar.", "A colony is a mass of bacteria grown from one cell or a few."],
       ["A layer of agar that has changed colour.", "The agar can change, but a colony is the mass of bacteria."]],
      "A colony is a visible mass of bacteria that has grown on the agar from one cell or from a few cells.",
      ["What can you see on a plate after incubation?"], "A colony is a visible mass of bacteria grown on the agar.");

    const sites = mc("site-differ", "Link", "Why do the bacterial communities of the mouth and the colon differ?", 1,
      "Conditions such as oxygen, pH and nutrients differ between the sites.",
      [["Bacteria cannot live in the mouth.", "Bacteria can colonise the mouth and the teeth."],
       ["The same species live at every site, in equal numbers.", "Communities vary by site and person."],
       ["Only the colon has a mucous membrane for bacteria to live on.", "Mucous membranes occur at other sites, and the community also differs for other reasons."]],
      "Different body sites have different conditions, so different communities are found. The colon has a dense microbial community.",
      ["What differs between the sites that bacteria depend on?"], "Read the first paragraph and look at the site markers.");

    const set1 = [
      mc("both", "Interpret", "A skin swab and a stool sample both grow many bacterial colonies. Which conclusion is justified?", 0,
        "Bacteria can be found at both sites.",
        [["The skin and the colon have identical bacterial communities.", "Growth at both sites does not show that the communities are the same."],
         ["Every bacterium found at either site causes disease.", "Many bacteria at these sites are part of normal communities."],
         ["The colony counts show the exact number of bacteria at each site.", "A colony count is an estimate that depends on the method."]],
        "Growth from both samples shows that bacteria are present at both sites. It does not show that the communities are identical or harmful.",
        ["What does growth on both plates show?"], "Read the first paragraph."),
      mc("environment", "Link", "A researcher wants to know whether a pond contains bacteria. Which statement is correct?", 2,
        "Bacteria occur in water, soil and on surfaces, so a pond can be sampled.",
        [["Bacteria live only inside the human body and inside other animals.", "They also live in water, soil and on surfaces."],
         ["Bacteria cannot grow in water.", "Environmental water can contain bacteria."],
         ["Only soil contains bacteria.", "Bacteria can also be found in water and on surfaces."]],
        "Bacteria occupy many environments. Water, soil and surfaces are all places where they can be sampled.",
        ["Where besides the body are bacteria found?"], "Look at the environments figure."),
      mc("mucous", "Recall", "Which description fits a mucous membrane?", 3,
        "A layer of epithelial cells with secreted mucus.",
        [["A thick layer of bone with a mineral matrix.", "Bone is a connective tissue."],
         ["A layer of striated muscle cells.", "Muscle cells contract, and they are not a mucous membrane."],
         ["A layer of plasma with red blood cells.", "That describes blood."]],
        "A mucous membrane is made of epithelial cells and the mucus they secrete.",
        ["Which tissue lines the surface and what do its cells secrete?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("contaminated", "Evaluate", "A pond sample is collected in a container that was not sterile. What is the main limitation?", 1,
        "Contamination could add bacteria not from the pond, so the count may be too high.",
        [["The pond cannot contain any bacteria.", "The limitation is about the container, not about the pond."],
         ["The count will be too low, because the container kills bacteria in the sample.", "A non-sterile container is more likely to add bacteria."],
         ["The sample is automatically safe to handle.", "An unverified sample may contain harmful organisms."]],
        "Material from an unintended source can reach the sample and make it harder to know where the bacteria came from.",
        ["What could the container add to the sample?"], "Read the second paragraph and look at the contamination figure."),
      mc("no-growth", "Evaluate", "A student swabs a doorknob and sees no growth on the plate. Which conclusion is justified?", 3,
        "No growth was seen from this swab under these conditions.",
        [["The doorknob is sterile.", "A swab may miss microbes, and not all microbes grow on every plate."],
         ["There are no microorganisms in the room.", "One swab from one surface does not describe the room."],
         ["The swab technique cannot affect the results of an investigation.", "Area, pressure and technique can change a result."]],
        "A count is an estimate that depends on the method. No growth shows that none grew from this sample, and not that the surface is sterile.",
        ["What did the observation actually test?"], "Read the second paragraph."),
      mc("record", "Apply", "Why should the site of a swab be recorded with the result?", 0,
        "Communities differ by site, so a result needs its site to make sense.",
        [["Every site gives the same colony count.", "Communities vary by site."],
         ["The record makes the swab sterile.", "Recording a site does not change the sample."],
         ["Sites are recorded only so that the bacteria found can be named correctly.", "The record helps interpret the result, but it does not name the bacteria."]],
        "Because communities vary by location, a result is only meaningful when the site it came from is known.",
        ["Do all sites have the same community?"], "Read the first and second paragraphs.")
    ];

    const set3 = [
      mc("aim", "Recall", "What does aseptic technique aim to do?", 2,
        "Limit accidental entry of microbes into a sample and escape from it.",
        [["Kill every microorganism in the sample.", "Aseptic technique reduces transfer. It does not sterilise the sample."],
         ["Make an unknown clinical sample safe whatever organisms it contains.", "Aseptic technique cannot make an unverified clinical sample safe."],
         ["Stop any bacteria from growing on the plate.", "Bacteria in the sample can still grow."]],
        "Aseptic technique limits accidental introduction of microbes into the sample and escape of microbes to the environment.",
        ["Which way does the technique reduce movement of microbes?"], "Read the final paragraph."),
      mc("safe", "Evaluate", "A student says that because aseptic technique was used, the unknown clinical sample is safe. Which response is best?", 1,
        "Disagree: it reduces transfer, but the sample may still contain harmful organisms.",
        [["Agree: aseptic technique removes all harmful organisms.", "It limits transfer and does not remove organisms from the sample."],
         ["Agree: an unknown clinical sample can never contain any harmful organisms.", "An unknown sample may contain harmful organisms."],
         ["Disagree: aseptic technique has no effect on contamination.", "It reduces accidental entry and escape of microbes."]],
        "Aseptic technique reduces the chance of contamination and of escape. It does not make an unverified clinical sample automatically safe.",
        ["What can the sample itself still contain?"], "Read the final paragraph and look at the asepsis figure."),
      mc("open", "Apply", "A technician opens a plate containing an unknown clinical sample on an open bench, away from a flame. Which risk is most direct?", 0,
        "Microbes could enter the sample from the air or escape from it.",
        [["The sample will become sterile because it is exposed to air.", "Opening a plate does not sterilise it."],
         ["Bacteria in the sample will turn into fungi on the open bench.", "Bacteria do not turn into fungi."],
         ["The agar will become a mucous membrane of epithelial cells.", "Agar is not a membrane."]],
        "Aseptic technique aims to limit both contamination of the sample and escape of its contents. Poor technique raises both risks.",
        ["Which two movements of microbes does aseptic technique limit?"], "Read the final paragraph.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "sites", review: [1], heading: "Where microbes live", paragraphs: [lesson.explain[0]], figures: FIGS["f170/4.1.3/0"] },
      { type: "ask", id: "site-differ", q: sites },
      { type: "set", id: "sites", heading: "Sites and communities", reteachInput: "sites", qs: set1 },
      { type: "input", key: "sampling", review: [2], heading: "Sampling and its limits", paragraphs: [lesson.explain[1]], figures: FIGS["f170/4.1.3/1"] },
      { type: "set", id: "sampling", heading: "Interpret a sample", reteachInput: "sampling", qs: set2 },
      { type: "input", key: "aseptic", review: [3], heading: "Aseptic technique", paragraphs: [lesson.explain[2]], figures: FIGS["f170/4.1.3/2"] },
      { type: "set", id: "aseptic", heading: "What aseptic technique can and cannot do", reteachInput: "aseptic", qs: set3 },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/4.1.2"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-fungal-pore-consequences", "Apply: septal connections"]];
})();
