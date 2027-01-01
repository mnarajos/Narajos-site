/* F174 section 1.1: drawing the units that form starch and proteins. */
(function () {
  "use strict";
  const key = "f174/1.1";
  const lesson = {
    title: "How do you draw glucose and an amino acid?",
    goal: "Draw a glucose molecule and a general amino acid, then use their structures to distinguish the sources of starch and protein.",
    revision: 1, practice: false,
    explain: ["Starch in foods such as rice and potatoes consists of long chains of glucose units. Both glucose and starch contain carbon, hydrogen and oxygen. The elements alone cannot distinguish a single glucose molecule from a chain of glucose units. Digestion can release glucose for respiration. A formula gives the numbers of atoms, but a structural drawing also shows how they connect."],
    takeHome: [
      "Glucose has six carbons. In its usual ring form five carbons and one oxygen form the ring, and a sixth carbon lies outside it.",
      "An amino acid has a central carbon bonded to an amino group, a carboxyl group, a hydrogen and a variable side chain.",
      "Starch supplies glucose units. Dietary proteins supply amino acids used to make proteins such as enzymes and collagen."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "glucose", heading: "Build the glucose ring", paragraphs: [
      ...lesson.explain,
      "On paper, draw a six-sided ring. Mark the upper-right corner O. Each of the other five corners represents a carbon atom. On the carbon immediately to the left of O, draw a bond up to CH₂OH. Count the carbons again: the sixth is in CH₂OH.",
      "For the alpha form shown, start at the ring carbon immediately to the right of O and move clockwise. Add an OH group to each of the next four carbon positions, starting at that first carbon: down, down, up, down. Each ring carbon also has a hydrogen. These hydrogens are left implicit in the drawing. The completed molecule has formula C₆H₁₂O₆."
    ], figures: [{src:"/human-biology/f174-glucose-ring.svg",width:300,height:244,compact:true,alt:"Alpha glucose ring with an oxygen at the upper right and a CH₂OH group above the upper-left carbon. Starting to the right of the ring oxygen and moving clockwise, the four OH groups point down, down, up and down.",caption:"Draw the ring oxygen first. The CH₂OH group contains the sixth carbon."}]},
    {type: "ask", id: "ring", q: kit.choice("ring", "Check your drawing", "A drawing has six carbon corners in a ring and a CH₂OH group outside it. Which change gives the ring framework of glucose?", 1, [
      ["Remove the carbon from the external CH₂OH group.", "Glucose does have a carbon outside the ring."],
      ["Replace one ring carbon with the ring oxygen.", ""],
      ["Add an oxygen between two existing ring corners.", "That would give a seven-membered ring. Glucose in the form shown has six ring members."]
    ], "The five ring carbons plus the external carbon give six carbons altogether.", ["Count ring members separately from carbon atoms."], "Compare your ring with the worked drawing.")},
    {type: "input", key: "amino", heading: "Build an amino acid around its central carbon", paragraphs: [
      "Beans, eggs and fish contain proteins. Digestion releases amino acids. Cells join amino acids in particular sequences to make their own proteins. Some amino acids are essential in the diet because the body cannot make enough of them.",
      "Draw C at the centre and give it four single bonds. Attach H, an amino group (NH₂), a carboxyl group (COOH) and R, the variable side chain. The amino group attaches through its nitrogen. The carboxyl group attaches through its carbon. To expand COOH, draw that carbon double-bonded to O and single-bonded to OH.",
      "R varies between amino acids. For glycine, replace R with H. The central carbon then has two hydrogen atoms. Check that the amino and carboxyl groups are still present."
    ], figures:[{src:"/human-biology/f174-amino-acid.svg",width:300,height:166,compact:true,alt:"Central carbon bonded to NH₂ through nitrogen, to COOH through carbon, to hydrogen, and to the variable group R. The carboxyl carbon is double-bonded to O and single-bonded to OH.",caption:"General amino acid in its uncharged drawing convention."}]},
    {type: "input", key: "lipids", heading: "What makes a triglyceride different from starch or protein?", paragraphs: [
      "Oils, nuts and seeds are rich in lipids. A triglyceride contains one glycerol molecule joined to three fatty acids. Unlike a starch molecule, it has no long chain of repeating glucose units.",
      "Cells can store triglycerides and use their fatty acids as fuel. Phospholipids have a different structure and form the bilayer of cell membranes."
    ]},
    {type: "input", key: "amounts", heading: "Why do the amounts of different nutrients matter?", paragraphs: [
      "A gram of fat supplies about 37 kJ. Carbohydrate and protein each supply about 17 kJ per gram. A smaller mass of fat can therefore supply the same energy as a larger mass of carbohydrate.",
      "Energy is only one requirement. During growth, cells also need amino acids to build new proteins. Adding oil can increase a meal’s energy content, but it does not supply those amino acids."
    ]},
    {type:"ask",id:"draw",heading:"Try it yourself",q:window.KeystoneHumanTeaching.written(
      "Cover the diagrams. On paper draw the alpha glucose ring and a general amino acid from memory. Replace R with CH₃ to show the amino acid alanine. In the box, explain one structural feature that distinguishes the amino acid from glucose, and name a dietary molecule that supplies each unit.",
      ["Check the glucose ring has one oxygen, five carbons, the external CH₂OH and correctly placed OH groups.", "Check alanine has NH₂, COOH, H and CH₃ bonded to the central carbon.", "Identify the nitrogen-containing amino group and connect dietary protein with amino acids and starch with glucose."],
      "In alanine the central carbon is bonded to H, CH₃, NH₂ and COOH. Its amino group contains nitrogen. Glucose contains carbon, hydrogen and oxygen and has no amino group. Digesting dietary protein supplies amino acids. Digesting starch supplies glucose. Compare each bond in your drawings with the worked figures.",
      ["Locate the nitrogen. Which larger food molecule contains amino acid units?"]
    )}
  ]);
})();
