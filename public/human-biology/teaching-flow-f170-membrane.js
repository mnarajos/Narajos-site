/* F170 1.1.4 (gradients and transport) and 1.1.4.surface (membrane components) as one page that
   alternates teaching and questions. Only the opening check is GCSE level. New questions are
   drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;

  // ---------------------------------------------------------------- 1.1.4 transport
  (function () {
    const k = kit.begin("f170/1.1.4");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = lesson.apply.supportTeaching;

    const pre = choice("pre", "", "What is a concentration gradient?", 1,
      [["The speed at which a substance moves.", "Speed is not the same as a difference in concentration."],
       ["A difference in concentration between two places.", ""],
       ["A membrane that lets some substances through.", "That describes a partially permeable membrane."],
       ["The total amount of a substance in a cell.", "A gradient compares two places, not a total."]],
      "A concentration gradient is a difference in concentration between two places. Name the substance before comparing its concentrations.",
      ["Think about what is being compared, and where."], lesson.activate[1]);

    const net = choice("net", "Recall", "Particles move randomly in both directions. Why is there net movement down a gradient?", 2,
      [["Particles are attracted towards the lower concentration.", "Random movement has no attraction. The net effect arises from numbers."],
       ["Particles only move from the higher side to the lower side.", "Particles move in both directions. Individual crossings are not one-way."],
       ["More particles cross from the higher side than from the lower side.", ""],
       ["Particles on the lower side are used up as they arrive.", "Net movement does not depend on particles being used up."]],
      "Random movement happens both ways. Because there are more particles on the higher-concentration side, more cross in that direction, which gives net movement down the gradient.",
      ["Compare how many particles cross each way."], "Read the paragraph on random movement and the diagram of the channel.");

    const set1 = [
      choice("ion-uptake", "Apply", "An animal cell takes up a mineral ion even though its concentration is already higher inside. Which explanation fits?", 2,
        [["Ions diffuse into the cell down their concentration gradient.", "The ion is already more concentrated inside, so diffusion would not carry it in."],
         ["Water enters by osmosis and brings the ion through the bilayer.", "Osmosis describes water movement. Ions usually require membrane proteins."],
         ["A membrane transporter uses energy to move the ion against its gradient.", ""],
         ["The ion passes through the lipid bilayer because the ion is small.", "Charged particles need a suitable transport protein, whatever their size."]],
        "The ion is already more concentrated inside the cell, so moving it in needs a transporter that uses energy (active transport).",
        ["Compare the ion concentrations. Is the ion moving down or against its concentration gradient?", "Which process can move that particle uphill?"], lesson.guided.supportTeaching),
      choice("equal", "Predict", "A membrane channel opens when the concentration of an uncharged solute is equal on both sides. What happens?", 1,
        [["All crossings stop.", "Individual particles still move randomly."],
         ["Crossings occur in both directions with no net movement.", ""],
         ["The channel automatically pumps solute inward.", "Opening a channel does not supply energy to pump solute."],
         ["Solute crosses only from the side with the open channel.", "A channel allows crossing in both directions."]],
        "At equal concentrations, the rates of crossing balance, so there is no net movement.",
        ["Consider whether particles stop moving when the concentrations match."], lesson.followup.supportTeaching),
      choice("no-channel", "Predict", "A polar solute normally diffuses through channel proteins. A cell lacks those channels. The solute is more concentrated outside. Which outcome is most likely?", 0,
        [["Net inward movement is much slower, but its direction is unchanged.", ""],
         ["Net movement reverses and the solute leaves the cell.", "The gradient still favours inward movement. The channels set the rate."],
         ["Net movement continues at the same rate through the bilayer.", "A polar solute crosses the hydrophobic (water-repelling) core poorly without a protein."],
         ["The cell begins pumping the solute in using energy.", "Losing a channel does not create an energy-coupled mechanism."]],
        "A channel changes how quickly the solute can cross, not which way the gradient points. Without channels, net inward movement is much slower.",
        ["Does a channel set the direction or the rate?"], "Go back to the paragraph on diffusion through membrane proteins.")
    ];
    set1[0].wordHelp = { incidental: ["aaq-concentration"], targets: [] };

    const set2 = [
      choice("water-direction", "Apply", "An animal cell's cytoplasm has water potential −500 kPa. It is placed in a solution at −300 kPa. Which statement describes the net movement of water?", 3,
        [["Out of the cell, because the solution has the lower water potential.", "−300 kPa is the higher water potential, because it is less negative."],
         ["No net movement, because water crosses in both directions.", "Both directions occur, but the numbers of crossings differ."],
         ["Out of the cell, because the cell has more solute in it.", "Water moves down its water potential gradient, so it moves towards −500 kPa."],
         ["Into the cell, from the higher to the lower water potential.", ""]],
        "Water moves from higher to lower water potential. −300 kPa is higher than −500 kPa, so net movement is into the cell.",
        ["Which is higher: −300 or −500?"], "Read the paragraph on osmosis."),
      choice("poison", "Predict", "A poison stops a cell from making ATP. Which movement is most directly reduced?", 1,
        [["Oxygen diffusing in through the bilayer.", "Diffusion down a gradient does not require energy from ATP."],
         ["Uptake of an ion against its concentration gradient.", ""],
         ["Water movement through a partially permeable membrane.", "Osmosis follows a water potential gradient without ATP."],
         ["A solute diffusing down its gradient through a channel.", "Movement through a channel is down a gradient and does not use ATP."]],
        "Active transport uses energy from respiration, so it is reduced when ATP supply stops. Diffusion and osmosis continue down their gradients.",
        ["Which process needs an energy source?"], "Read the sentence on active transport."),
      choice("equal-water", "Evaluate", "A student says osmosis stops once two solutions have equal water potential because water molecules stop moving. Which response is best?", 2,
        [["Agree: water cannot cross when its potentials are equal.", "Water molecules still move randomly and cross the membrane."],
         ["Agree: net movement stops because the membrane closes.", "A partially permeable membrane does not close at equal potential."],
         ["Disagree: water still crosses both ways, but there is no net movement.", ""],
         ["Disagree: net movement carries on until the cell bursts.", "Net movement stops once the water potentials balance."]],
        "Water molecules keep crossing in both directions. Equal water potential means the rates balance, so there is no net movement.",
        ["Do particles stop moving when there is no net movement?"], "Read the paragraph on osmosis.")
    ];

    const recap = [
      choice("faster-respiration", "Predict", "A cell begins respiring faster and uses oxygen more quickly. What happens to net oxygen movement into it?", 0,
        [["It increases, because the gradient becomes steeper.", ""],
         ["It decreases, because the cell has less oxygen to give.", "Using oxygen lowers the concentration inside, so more enters."],
         ["It stops, because oxygen cannot cross a membrane.", "Oxygen passes directly through the lipid bilayer."],
         ["It is unchanged, because oxygen moves by active transport.", "Oxygen diffuses. It does not need active transport."]],
        "Faster respiration removes oxygen from inside, so the gradient from outside to inside becomes steeper and net inward movement increases.",
        ["What does using oxygen do to the concentration inside?"], "Go back to the worked example of oxygen and a respiring cell."),
      choice("table-claim", "Evaluate", "A student reads the table and says water crossing a membrane always needs a transporter and an energy source, as ions do. Which correction is best?", 3,
        [["Water always crosses directly through the lipid bilayer.", "The table says water crosses a partially permeable membrane, often via channels."],
         ["Water is actively transported when it moves to higher potential.", "Water moves down its potential gradient and does not use active transport here."],
         ["Water needs energy, but ions do not.", "Active uptake of ions is the process that needs an energy source."],
         ["Water follows its potential gradient, often via channels.", ""]],
        "Water moves from higher to lower water potential, often through water channels. Active uptake of ions against their gradient is the example that needs a transporter and energy.",
        ["Compare the last column for water with the last column for the ion."], "Look again at the comparison table.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "diffusion", review: 1, heading: "Net movement down a gradient", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "net", q: net },
      { type: "set", id: "gradients", heading: "Use the gradient", reteachInput: "diffusion", qs: set1 },
      { type: "input", key: "osmosis", review: 2, heading: "Osmosis and active transport", paragraphs: [lesson.explain[1]], table: true, figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "osmosis", heading: "Apply osmosis and active transport", reteachInput: "osmosis", qs: set2 },
      { type: "input", key: "worked", review: 3, heading: "Deciding which way particles move overall", paragraphs: lesson.model, figures: () => fig(lesson.modelDiagrams, 0) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 1.1.4.surface membrane components
  (function () {
    const k = kit.begin("f170/1.1.4.surface");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what each reading shows about the membrane, then link a higher cholesterol content to one benefit and one cost.";

    const pre = choice("pre", "", "What forms the basic structure of a cell membrane?", 0,
      [["A bilayer of phospholipids.", ""],
       ["A single layer of protein.", "Proteins are embedded in the bilayer. They are not its basic structure."],
       ["A rigid wall of cellulose.", "A cellulose wall surrounds a plant cell. It is not the membrane."],
       ["A sheet of cholesterol.", "Cholesterol sits among the phospholipids. It does not form the structure."]],
      "The membrane is a phospholipid bilayer, with proteins and other molecules embedded in or attached to it.",
      ["Think about the two layers of molecules."], lesson.prior?.[1] || "Review the basic membrane structure.");

    const bilayer = choice("bilayer", "Recall", "Why can a small nonpolar molecule (no charged ends, such as oxygen) cross the membrane core while a charged ion cannot?", 1,
      [["The core is hydrophilic (water-loving), so it attracts nonpolar molecules.", "The core is formed by hydrophobic (water-repelling) tails."],
       ["The hydrophobic (water-repelling) core is passable to nonpolar molecules but not to charged particles.", ""],
       ["Nonpolar molecules are always transported by carrier proteins.", "Small nonpolar molecules can diffuse directly through the core."],
       ["Ions are too large to enter any part of the membrane.", "Charged particles are excluded by their charge, not only their size."]],
      "The hydrophobic (water-repelling) core lets small nonpolar molecules diffuse through. Charged particles need a suitable transport protein.",
      ["What are the tails like, and what is a charged particle like?"], "Read the paragraph on the fluid mosaic model.");

    const set1 = [
      choice("cholesterol-effect", "Predict", "At 37 °C a membrane loses some of its cholesterol. Which change is most likely?", 2,
        [["Small polar molecules leak less and tails move less.", "Less cholesterol would reduce that restraint on movement of the tails."],
         ["The membrane stops being a bilayer.", "Phospholipids still form a bilayer when cholesterol is reduced."],
         ["Tails move more freely and small polar molecules may leak more.", ""],
         ["Cholesterol is replaced by hydrophilic (water-loving) tails in the core.", "The tails in the core stay hydrophobic (water-repelling). Their movement is what changes."]],
        "Cholesterol restrains the movement of nearby tails and can reduce leakage. With less of it, the tails move more freely and leakage of small polar molecules may rise.",
        ["What does cholesterol do to the tails at body temperature?"], "Go back to the paragraph on cholesterol."),
      choice("cost", "Evaluate", "A student says more cholesterol always makes a membrane better. Which response is best?", 3,
        [["Agree: more cholesterol always reduces leakage and nothing else changes.", "Excessive ordering can reduce flexibility."],
         ["Agree: cholesterol only helps at low temperatures.", "At body temperature it also restrains some tail movement."],
         ["Disagree: cholesterol has no effect on the membrane.", "Cholesterol affects movement of the tails and leakage."],
         ["Disagree: more can restrict movement and flexibility as well as reduce leakage.", ""]],
        "More cholesterol can reduce leakage but also restricts movement and flexibility, so there is a benefit and a cost.",
        ["Is there a cost as well as a benefit?"], "Go back to the second paragraph on cholesterol.")
    ];

    const set2 = [
      choice("receptor-carrier", "Apply", "An external signal no longer binds to its receptor. A separate glucose carrier still moves glucose down its gradient. Which account fits?", 2,
        [["Glucose must enter by active transport because a protein is present.", "A carrier can move glucose down its gradient without energy."],
         ["The signal must cross the bilayer in order to have any effect.", "A receptor binds the signal at an accessible site. It need not cross the bilayer."],
         ["The receptor's binding site may have changed; the carrier still works.", ""],
         ["Every membrane protein must have stopped working at the same time.", "The carrier still works, so the change is specific to the receptor."]],
        "A receptor needs an accessible binding site of the right shape. That site may have changed while a different protein, the carrier, still functions.",
        ["Are the receptor and the carrier the same protein?"], "Read the paragraph on membrane proteins."),
      choice("surface-protein", "Interpret", "A probe that cannot cross an intact membrane binds a cell. It binds only after the cell is opened. Which conclusion fits?", 1,
        [["The binding site is on the extracellular surface.", "The probe could have bound that site while the cells were intact."],
         ["The site is not exposed on the outside of intact cells.", ""],
         ["The probe was transported by a carrier protein.", "A probe that cannot cross an intact membrane was not transported in."],
         ["The binding site must be a glycoprotein chain.", "A glycoprotein chain is on the outside, so the probe would bind it in intact cells."]],
        "A probe that cannot cross the membrane binds only what is exposed. Binding only after opening suggests the site faces the cytoplasm or is otherwise hidden.",
        ["What can a probe reach on an intact cell?"], "Read the sentences on the position of surface proteins.")
    ];

    const set3 = [
      choice("probe", "Interpret", "A large probe cannot cross an intact membrane. It binds a carbohydrate chain on intact cells. After cells are opened, a second probe binds a protein on the inner surface. Which arrangement fits?", 1,
        [["Both sites must face the extracellular fluid.", "The second probe bound only after the cells were opened."],
         ["The chain is exposed outside and the second site faces the cytoplasm.", ""],
         ["The outer chain must be buried among the tails because the probe cannot cross.", "The probe bound the chain on intact cells, so it is exposed."],
         ["The second site must be on a protein spanning the whole bilayer.", "The readings alone cannot show whether the protein spans the bilayer."]],
        "The first probe binds in intact cells, so the chain is outside. The second binds only after opening, so its site faces the cytoplasm. The readings alone cannot show whether that protein spans the bilayer.",
        ["Which probe works on intact cells, and what does that tell you?"], "Go back to the paragraph on glycoproteins."),
      choice("graft", "Link", "Why can a graft with different cell-surface antigens trigger a response?", 0,
        [["Recipient immune cells recognise the antigens as non-self.", ""],
         ["The graft cells cannot make any membrane proteins.", "Graft cells make proteins. They differ in the antigens on their surface."],
         ["The antigens are released inside the recipient's cells.", "Recognition depends on antigens on the outside of the graft cells."],
         ["The graft's glycoproteins lose their carbohydrate chains.", "The chains are present. Their differences allow recognition."]],
        "Cell-surface antigens, including HLA proteins, allow immune recognition. Different antigens on a graft can be recognised as non-self and trigger a response.",
        ["What does the immune system recognise on a cell?"], "Read the paragraph on glycoproteins.")
    ];

    const vesicle = choice("vesicle", "Link", "Large cargo leaves a cell without crossing the hydrophobic (water-repelling) core. Which process fits?", 2,
      [["Diffusion through an open channel protein.", "A channel allows small particles through. Large cargo does not use it."],
       ["Osmosis of water through the lipid bilayer.", "Osmosis moves water, not large cargo."],
       ["Exocytosis, with a vesicle fusing at the surface.", ""],
       ["Facilitated diffusion by a carrier protein.", "A carrier moves a solute down its gradient and does not release large cargo."]],
      "In exocytosis a vesicle fuses with the surface and releases its contents. The cargo never crosses the hydrophobic (water-repelling) core.",
      ["Which process uses a vesicle?"], "Read the paragraph on endocytosis and exocytosis.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "bilayer", heading: "The fluid mosaic model", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "bilayer", q: bilayer },
      { type: "input", key: "cholesterol", heading: "Cholesterol in the membrane", paragraphs: [lesson.model[0], lesson.model[1]], figures: () => fig(lesson.modelDiagrams, 1) },
      { type: "set", id: "cholesterol", heading: "Predict what changes", reteachInput: "cholesterol", qs: set1 },
      { type: "input", key: "proteins", heading: "Membrane proteins and receptors", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "proteins", heading: "Use the position of a protein", reteachInput: "proteins", qs: set2 },
      { type: "input", key: "surface", heading: "Glycoproteins and recognition", paragraphs: [lesson.explain[2], lesson.model[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "surface", heading: "Read evidence about the surface", reteachInput: "surface", qs: set3 },
      { type: "input", key: "vesicles", heading: "Vesicles", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "vesicle", q: vesicle },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
