/* The author's own photographs in Human Biology Learn pages (added 29 December 2026).
 * Each is placed after a numbered explanation paragraph. This file loads after every file that makes
 * lessons, because a photograph cannot be placed in a lesson that does not exist yet.
 * A caption for an animal specimen says what was done to it and that medical students and doctors practise this way first
 * (rule in docs/own-photo-bank.md).
 */
(function () {
 'use strict';
 const place = window.KeystoneHumanPlacePhoto;
 if (!place) return;
 const own = (file, width, height, alt, caption) => ({ src: '/assets/own-photos/' + file + '.webp', width, height, compact: true, alt, caption });
 const photos = {
  ecmo: own("lead-thyroid-collar-ecmo", 621, 1280, "A doctor in a surgical cap, mask and blue gown stands behind equipment. Tubes of dark red blood run to an ECMO machine in front of him. He wears a patterned collar around his neck.",
   "This doctor is working with an ECMO machine. It takes blood out of the patient, adds oxygen, removes carbon dioxide and returns the blood. This supports a patient whose lungs or heart are failing. It does not cure the cause."),
  intestine: own("intestine-stitched-practice", 1208, 832, "A loop of grey, see-through animal intestine pinned to a cork board. A small group of green stitches holds it together.",
   "This piece of animal intestine has been stitched because it was used to practise surgery. After surgeons remove a diseased part of an intestine, they often join the two healthy ends. Medical students and doctors practise joining tissue like this before they treat patients."),
  tendon: own("tendon-stitched-practice", 720, 480, "A pale, shiny cord of tissue lies along the inside of an animal limb. Dark stitches hold it together at one point. The skin has been folded back.",
   "The pale cord is a tendon in an animal limb. It was cut and then stitched together so that a medical student could practise repairing it. The dark spot is the stitching. Medical students and doctors practise like this before they treat patients. A cut tendon cannot pull on the bone, so a repair can help movement to return."),
  trotter: own("trotter-closed-cut-practice", 1024, 816, "A pig's trotter on a black tray with scissors, a needle holder and blue thread beside it. A thin straight line along the skin shows where a cut has been closed.",
   "This pig's trotter was used to practise closing a wound. The skin was cut and then stitched, so that its edges meet. Medical students and doctors practise like this before they treat patients. After a real operation, staff check a closed wound like this for signs of infection."),
  cheek: own("cheek-cells-labelled", 600, 700, "Three overlapping human cheek cells under a light microscope, each with a dark oval in it. Letters mark a dark oval (A), the pale material around it (B) and the outer edge of a cell (C).",
   "Cells collected from the lining of a cheek and stained. A: nucleus. B: cytoplasm. C: cell-surface membrane. You can see the shape of each cell, but not how the cells were arranged in the tissue."),
  mould: own("mould-hyphae-and-spores", 864, 704, "A blue-stained mould under a light microscope. Thin branching threads carry clusters of small round dots.",
   "A mould stained blue. The thin threads are hyphae. The small round dots are spores."),
  label: own("pasta-label-reference-intake", 624, 755, "Part of the label on a bag of pasta. It lists energy and nutrients per 100 g, and percentages of the reference intake for a 180 g cooked portion. Energy is 14 percent.",
   "The label on a bag of pasta. %RI is the percentage of an adult's daily reference intake. One 180 g cooked portion supplies 14% of the reference intake for energy."),
  stairs: own("stairs-climbed-in-a-week", 1234, 858, "A bar chart from a phone. It shows flights of stairs climbed each day for a week. Saturday is about 109. Every other day is 13 or fewer.",
   "The flights of stairs that one person climbed each day for a week, counted by a phone. His muscles used more energy for climbing on Saturday than on the other days. The chart does not show other activity, such as cycling."),
  steps: own("steps-in-an-unfinished-week", 1234, 863, "A bar chart from a phone. It shows steps from Monday to Friday. Friday is highest, at about 12,000. There are no bars for Saturday and Sunday.",
   "The steps that one person took, counted by a phone. There are no bars for Saturday and Sunday because the week had not finished. It does not mean that he took no steps. Check that a record is complete before you use it to judge a plan."),
  ecg: own("ecg-printout-two-traces", 1280, 295, "Two ECG traces printed on squared paper. Each repeats the same pattern at regular intervals. The lower trace has one tall upward peak in each heartbeat.",
   "Part of a real ECG printout, with two traces recorded at the same time. In the lower trace, each tall peak is one heartbeat. The peaks are evenly spaced, so the rhythm is regular."),
  tubes: own("blood-collection-tubes", 912, 512, "Two empty clear plastic tubes with yellow caps. One has a label with blank spaces for details such as the address and ward.",
   "Blood collection tubes before use. The patient's details are written on the label, so that the result is matched to the right person."),
  thermal: own("thermal-camera-screen-neck", 1280, 931, "The screen of a thermal camera showing a person's chin, neck and upper chest in false colours, with a temperature scale from 18.4 to 33.5 degrees Celsius.",
   "A thermal camera shows the temperature of the skin, not the core. Here the skin of the neck and chest is at different temperatures, and all of it is cooler than 37 °C."),
  medicine: own("dupilumab-two-syringes-in-box", 990, 340, "An open box holding two pre-filled syringes in white plastic cases with green caps. Each is labelled dupilumab, for subcutaneous use.",
   "B lymphocytes that become plasma cells make antibodies in your body. Antibodies can also be made in laboratory-grown cells and used as medicines. These two pre-filled syringes, each with a needle inside its case, contain one, dupilumab, which is injected under the skin."),
 };
 place('f171/a3', 0, photos.medicine);
 place('f170/2.1.4.artificial', 0, photos.ecmo);
 place('f170/2.1.4.artificial', 2, photos.intestine);
 place('f170/2.1.2.bonemuscle', 0, photos.tendon);
 place('f171/1.3.1.hospital', 0, photos.trotter);
 place('f173/2.2.1', 0, photos.cheek);
 place('f170/4.1.2', 0, photos.mould);
 place('f174/2.1.2', 3, photos.label);
 place('f174/3.1.2', 3, photos.stairs);
 place('f174/3.1.2', 5, photos.steps);
 place('f170/2.2.3.heartchecks', 2, photos.ecg);
 place('f173/2.3.haematology', 0, photos.tubes);
 place('f170/3.1.2.temperature', 0, photos.thermal);
}());
