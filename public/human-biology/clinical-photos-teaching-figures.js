/* Clinical-context photographs for Human Biology Learn pages (F171 and F174).
 * Each photograph is placed after a named explanation paragraph of an existing lesson.
 * Photographs are appended to any figure already attached to that paragraph, so this file
 * must load after the other lesson figure scripts (see index.html). A photograph with no
 * caption is self-explanatory beside its paragraph; teaching.js omits an empty figcaption.
 * Images are 640 px WebP copies in /assets/clinical-photos/. They are illustrative, not patient data.
 */
(function () {
 'use strict';
 const lessons = window.KeystoneHumanLessons;
 if (!lessons) return;
 const base = '/assets/clinical-photos/';
 const photo800 = (file, alt, caption) => ({ src: base + file + '.webp', width: 800, height: 800, compact: true, alt, caption });
 const photo = (file, alt, caption) => ({ src: base + file + '.webp', width: 640, height: 640, compact: true, alt, caption });
 const photos = {
  kidneyCut: { src: '/assets/own-photos/kidney-cut-open-labelled.webp', width: 830, height: 790, compact: true,
   alt: 'An animal kidney cut in half lengthways and laid open on paper. Labels point to the capsule, the thin outer skin; the cortex, the outer band of tissue; the medulla, the darker inner tissue around the pelvis; and the pale renal pelvis in the centre.',
   caption: 'A kidney cut open lengthways. The nephrons lie in the cortex and medulla; urine drains into the pale renal pelvis.' },
  earThermometer: { src: '/assets/own-photos/ear-thermometer-reading.webp', width: 720, height: 960, compact: true,
   alt: 'A hand holds a white and silver digital ear thermometer. Its screen shows a reading of 37.9 degrees Celsius, with age-range symbols below it.',
   caption: 'An ear thermometer. It measures the heat given off by the eardrum, which is close to core temperature.' },
  peas: photo800('pea-flowers-purple-white',
   'Two patches of garden pea plants side by side. The plants on the left have purple and blue-purple flowers. The plants on the right have white flowers. Green pods hang on both.',
   'Two flower colours in garden peas: two phenotypes of one characteristic.'),
  swabKit: photo800('swab-kit-handover',
   'A health worker in blue gloves holds out a sealed white swab package to a seated person. A small sample tube lies on a tray on the counter.',
   'A swab kit: cells are collected from the person before a genetic test.'),
  sampleTubes: photo800('sample-tubes-rack',
   'Hands in purple gloves lift one small screw-top tube from a blue rack holding several tubes with blank white labels. Laboratory equipment is blurred behind.'),
  consentForm: photo800('consent-form-discussion',
   'A doctor with a stethoscope and a man sit side by side at a desk, both looking at a printed form the man holds. A clipboard lies on the desk.'),
  infusion: photo800('iv-infusion',
   'A woman sits in a reclining chair with a thin tube taped to her forearm. A nurse in blue scrubs stands beside a drip stand and adjusts a bag of clear fluid.',
   'Some treatments are given into a vein by a drip. Some gene therapies are delivered this way.'),
  tem: photo800('tem-room',
   'A person seen from behind sits at a desk in a small room. A tall white column with pipes and dials stands beside the desk, and a monitor shows a grey speckled image.',
   'A transmission electron microscope: a tall column in a dedicated room, used with very thin prepared samples.'),
  benedict: photo800('benedict-colour-series',
   'Five test tubes stand in a white rack. Their liquids are blue, green, yellow, orange and dark red-brown from left to right.',
   'A colour series from a Benedict\'s test: blue shows little or no reducing sugar, then green, yellow and orange, up to brick red for the most.'),
  chromatography: photo800('chromatography-beaker',
   'A strip of paper hangs from a glass rod into a beaker with a little liquid at the bottom. Five coloured spots lie in a line up the strip: red and yellow near the bottom, then green, blue and purple higher up.',
   'A chromatography strip: different substances have moved different distances from the starting line.'),
  glucoseMeter: photo800('glucose-meter',
   'A man at a kitchen table holds a handheld meter with a test strip in it while he touches a fingertip to the strip. A black pouch with a lancing pen lies beside him.'),
  foodDiary: photo800('food-diary',
   'A woman writes with a silver pen in an open lined notebook. Beside it are a bowl of berries and a plate with scrambled egg, avocado and toast.'),
  bloodSample: photo800('blood-sample-draw',
   'A person in gloves holds a needle and a blood tube against the inner arm of a seated patient. A red tourniquet band is tied above the elbow.'),
  meditation: photo800('meditation-class',
   'Six adults of different ages sit cross-legged on cushions on a wooden floor in a bright room, with their eyes closed and hands resting in their laps.'),
  ultrasound: photo800('ultrasound-scan-room',
   'In a dim room, a sonographer in navy scrubs holds an ultrasound probe on the abdomen of a smiling pregnant woman lying back. A monitor behind them shows a grey-blue scan image.'),
  fertilityConsult: photo800('fertility-consultation',
   'A doctor with a clipboard sits facing a man and a woman on a sofa. The couple listen with their hands clasped. A box of tissues stands on the table.'),
  incubator: photo800('laboratory-incubator',
   'A scientist in a hair cover, mask and gloves places a small clear dish containing pink liquid onto a shelf inside an open laboratory incubator.',
   'An incubator keeps cultures at a controlled temperature.'),
  stadiometer: photo800('height-stadiometer',
   'A nurse in navy scrubs reaches up to lower a flat headpiece onto the head of a woman who stands upright against a wall-mounted height measure.'),
  scales: photo800('weighing-scales',
   'A close view of bare feet standing on a white and black digital floor scale in a clinic. The scale has a small blue display.'),
  treadmill: photo800('treadmill-gas-analysis',
   'A man walks on a treadmill wearing a mask over his nose and mouth, joined to a long clear tube, and a chest strap with sensors. A scientist at a computer sits behind him.',
   'Oxygen use can be measured during exercise: the mask and tube carry the air he breathes to a gas analyser.'),
  cellCabinet: photo800('cell-culture-cabinet',
   'A scientist in a white coat and blue gloves uses a pipette to add pink liquid to a plastic flask inside a glass-fronted metal safety cabinet. A rack of capped tubes stands beside her.',
   'Cells can be handled in a sterile cabinet. In some approaches, target cells are changed outside the body.'),
  bump: photo800('bump-measurement',
   'A midwife in blue scrubs holds a paper tape measure around the front of a seated pregnant woman, who looks down at it.'),
  iodine: photo800('iodine-starch-potato',
   'A cut potato half sits on a white plate. A round dark blue-black patch lies in the centre of the cut surface.',
   'Iodine solution turns blue-black where starch is present.'),
  slides: photo800('stained-slides-rack',
   'A clear plastic rack holds many glass slides standing on edge. Each slide carries a thin pink or purple stained section.',
   'Staining makes the structures in a thin section easier to see under a light microscope.'),
  bpPregnancy: photo800('bp-pregnancy',
   'A midwife in navy scrubs holds the arm of a seated pregnant woman, who has a black blood pressure cuff on her upper arm. An ultrasound machine stands behind them.'),
  booking: photo800('antenatal-booking',
   'A midwife in navy scrubs writes on a clipboard while she talks to a pregnant woman sitting across a table. A laptop sits open on the table.'),
  ironPlate: photo800('iron-rich-plate',
   'A plate seen from above holds green lentils, fresh spinach leaves, slices of cooked red meat and orange slices.',
   'Sources of iron: lentils, spinach and red meat. Vitamin C in the orange helps the body absorb iron from plant foods.'),
  lightMicroscope: photo800('light-microscope-bench',
   'A scientist in a white coat and purple gloves looks into a light microscope at a bench beside a window. A tray of stained slides lies in front of her.'),
  icsi: photo800('icsi-workstation',
   'A scientist in a hair cover and mask looks at a microscope with two fine glass tools reaching a small dish. A monitor behind shows a large round cell held by a pipette on the left.',
   'An ICSI workstation: one fine glass tool holds the egg cell while the other injects a single sperm.'),
  dietitian: photo('food-groups-dietitian',
   'A dietitian sits at a table and points at foods in front of her while she talks to a seated woman. The table holds rice, pasta, sliced bread, a baguette, potatoes, raw chicken, eggs, berries, an orange, an apple, broccoli, lettuce and a red pepper.',
   'Different foods supply different nutrients, such as starchy foods for carbohydrate and chicken or eggs for protein.'),
  spirometryHandheld: photo('spirometry-handheld',
   'A seated woman breathes out through a mouthpiece on a white handheld spirometer with a small screen. A nurse in blue scrubs stands beside her.',
   'Spirometry: the person breathes out through a mouthpiece and the device records volume and flow.'),
  spirometryClinic: photo('spirometry-clinic',
   'A seated man breathes into a mouthpiece connected by tubing to a machine. A nurse in navy scrubs watches him. A poster of lungs hangs on the wall behind them.',
   'Spirometry in clinic: breathing through a mouthpiece into a machine that records volume and flow.'),
  pulseOximeter: photo('pulse-oximeter',
   'A nurse in navy scrubs and blue gloves clips a small pulse oximeter on the finger of a man lying in a hospital bed. A monitor stands behind them.',
   'A pulse oximeter on a finger estimates oxygen saturation.'),
  inhaler: photo('inhaler-spacer',
   'A teenage girl in a navy football kit breathes in from a blue inhaler attached to a clear spacer. Teammates stand blurred in the background.',
   'An inhaler used with a spacer, a chamber that holds the medicine so it can be breathed in.'),
  grip: photo('grip-strength-test',
   'A seated man squeezes a handheld grip-strength device while a nurse in navy scrubs, holding a tablet, rests a hand on his shoulder.',
   'Grip strength measured with a handheld device.'),
  urine: photo('urine-test-strip',
   'A gloved hand holds a test strip with coloured pads over a clear cup of urine. A tub with a colour chart stands in the background.',
   'A urine test strip: the pad colours are compared with a chart to look for substances such as glucose or protein.'),
  cast: photo('cast-consultation',
   'A doctor talks with a boy whose arm is in a sling and cast, and with the boy’s parents. A white cast sample and a blue cast sample lie on the table.',
   'A doctor discusses treatment with a child and parents. Cast samples are on the table.'),
  fixation: photo('fracture-fixation-teaching',
   'A doctor points to a screen showing X-rays of a leg bone repaired with metal plates, screws and a rod, with matching drawings below. Four people in scrubs take notes at a table that holds bone models and metal fixing parts.',
   'X-rays of bones held by metal plates and screws, or by a rod inside the bone.'),
  physio: photo('physiotherapy-resistance-band',
   'A physiotherapist in dark scrubs kneels beside a man seated on a treatment couch. She steadies his knee while his foot pushes against a blue resistance band.',
   'A physiotherapist guides an exercise using a resistance band.'),
  dialysis: photo('haemodialysis',
   'A man sits in a reclining chair under a white blanket beside a haemodialysis machine. Tubing carries blood from his arm to the machine. A nurse in blue scrubs and gloves stands by the machine.',
   'Haemodialysis: blood passes through a machine that removes some waste and excess fluid, then returns to the body.'),
  pool: photo('pool-exercise-class',
   'Four older women stand in a swimming pool, each holding a coloured foam pool noodle in front of her. An instructor crouches at the poolside and shows them the movement.',
   'A supervised group exercise class in a pool.'),
  bp: photo('blood-pressure-check',
   'A man in a grey T-shirt sits with a dark blue cuff on his upper arm, attached to a small digital monitor. A nurse in blue scrubs holds the monitor.'),
  peakFlow: photo('peak-flow-meter',
   'A woman in a grey top blows into a white peak flow meter held in one hand. Lung charts hang on the wall behind her.',
   'Using a peak flow meter. The reading estimates the fastest flow of air out of the lungs.'),
  ot: photo('occupational-therapy',
   'An occupational therapist guides a seated woman, whose arm is in a sling and wrist support, as she places coloured rings on pegs. Adapted cutlery, a thick-handled mug and a deep bowl are on the table.',
   'Occupational therapy: practising a hand task, with adapted equipment for daily activities.'),
  slt: photo('speech-therapy-cards',
   'A woman holds up a picture card of a person for a man seated opposite her. More picture cards, a notebook and a pen lie on the desk.',
   'A therapist using picture cards. Speech and language therapy and neurological testing both use tasks like this.'),
  rollator: photo('rollator-walking',
   'A smiling older man walks along a bright corridor with a four-wheeled rollator that has a seat and a bag.',
   'A rollator: a wheeled walking aid with brakes and a seat.'),
  hiatus: { src: '/human-biology/f171-hiatus-hernia.svg', width: 360, height: 360, compact: true, alt: 'Side view of the chest and abdomen, divided by the diaphragm. The oesophagus comes down through a wide opening in the diaphragm. The upper part of the stomach has slid up through the opening and sits in the chest cavity. The rest of the stomach stays below the diaphragm in the abdominal cavity.' },
  polio: photo('oral-polio-vaccine',
   'A health worker drops a vaccine from a dropper into the open mouth of a toddler held by his mother.',
   'An oral vaccine given as drops.'),
  candida: photo('candida-yeast-illustration',
   'Illustration of round and chain-like yeast cells growing on a pink, moist body surface.',
   'Illustration of yeast cells and hyphae growing on a moist surface of the body.'),
  organoids: photo('organoids-culture-plate',
   'Rows of clear plastic wells each hold several small, round, cream-coloured clumps of cells in a pale liquid.',
   'Organoids growing in the wells of a culture plate. Each clump is a small three-dimensional tissue model.'),
  tick: photo('tick-on-skin',
   'A brown tick with a dark shield and eight legs is attached to skin, with a small spot of blood at the bite.',
   'A tick attached to skin. In Lyme disease the tick is the vector.'),
  farmer: photo('farmer-dog-lunch',
   'A muddy farmer sits on a ute tray beside a kelpie-type dog, one hand on the dog and the other at his mouth. A packed lunch lies beside him and sheep graze behind.',
   'Handling working dogs and then eating without washing hands is an exposure route for hydatid disease.'),
  fluke: { ...photo('watercress-fluke-eggs', 'Watercress growing in a stream, with a freshwater snail on a rock and an inset microscope view of oval liver fluke eggs. Labels name the plant, the snail and the parasite.'), width: 800, height: 800 },
  daily: photo('daily-tasks-difficulty',
   'Four scenes of the same woman struggling to button a shirt, open a jar, go down stairs and prepare vegetables.',
   'Everyday tasks that rheumatoid arthritis can make difficult: buttoning, opening a jar, using stairs and preparing food.'),
  counselling: photo('counselling-session',
   'Two women sit in armchairs talking. One listens while the other gestures as she speaks. A tissue box and a glass of water stand on a small table between them.',
   'A counselling conversation.'),
  colon: photo('colon-lining-endoscopy',
   'View along a section of bowel through an endoscope. The pink lining has folds and fine blood vessels, and the passage narrows into the distance.',
   'A normal bowel lining seen through an endoscope.'),
  pilus: photo('bacterial-conjugation-pilus',
   'Two rod-shaped bacteria with rough surfaces face each other. A thin thread joins the end of one to the side of the other.',
   'Two bacteria joined by a pilus. Genes, including resistance genes, can pass between them.'),
  handwashHome: photo('handwashing-home-dog',
   'A smiling woman washes soapy hands at a bathroom sink while a yellow Labrador stands in the doorway behind her.',
   'Washing hands with soap and water after contact with a dog.'),
  vaccination: photo('vaccination-injection',
   'A healthcare worker in blue gloves injects a syringe into the upper arm of a person seen from behind.'),
  handwash: photo('handwashing-scrub',
   'Three people in scrubs, caps, masks and eye protection stand in a row at long steel sinks. They wash their hands and forearms, which are covered in soap lather.',
   'Staff washing hands and forearms with soap and water. Hand hygiene reduces the spread of microbes by contact.'),
  reflux: photo('reflux-symptoms-panels',
   'Four scenes of the same woman. She presses a hand to her chest beside a meal. She leans on a counter with a hand over her mouth. She coughs in bed at night. She holds her throat while speaking to someone.',
   'Illustrated symptoms that can accompany a hiatus hernia, such as chest burning after a meal and a night-time cough.'),
  baby: photo('baby-stethoscope-check',
   'A doctor in a white coat listens to the chest of a smiling baby with a stethoscope. The baby lies in a nappy on an examination couch while a parent rests a hand on the baby\u2019s arm.',
   'Auscultation: listening to body sounds with a stethoscope, here at a baby\u2019s chest.'),
  armsOut: photo('arms-outstretched-exam',
   'An older man sits with both arms held out in front of him, palms down, while a doctor in a white coat watches. A reflex hammer and a pen torch lie on the desk beside him.',
   'A clinician watches a person hold both arms out, one part of a neurological examination for tremor and steadiness.'),
  stream: photo('stream-foraging',
   'A woman in a green coat crouches at the edge of a stream and picks small leafy plants by hand. A wicker basket of the cut leaves sits beside her.',
   'Raw freshwater plants can be contaminated with liver fluke.')
 };
 const bedside = (caption) => ({ ...photo('hospital-bedside-family',
   'An older woman rests in a hospital bed with a drip stand behind her. A man and a woman sit close beside the bed, smiling and holding her hands.', caption) });

 // One-page flow lessons (lesson.flow) build each step from chosen explain paragraphs and do not read
 // every explainDiagrams entry. So the photo is also added to the flow step that shows the same paragraph,
 // unless that step already shows it. If the paragraph is not on the page, an optional step key says where
 // the photo belongs; with neither, the photo is left out because the text it illustrated is gone.
 function placeInFlow(lesson, index, item, stepKey) {
  if (!Array.isArray(lesson.flow)) return;
  const text = lesson.explain[index];
  const inputs = lesson.flow.filter(entry => entry.type === 'input');
  const step = inputs.find(entry => (entry.paragraphs || []).includes(text)) || inputs.find(entry => stepKey && entry.key === stepKey);
  if (!step) return;
  const own = step.figures;
  step.figures = () => {
   const shown = typeof own === 'function' ? own() : own || [];
   return shown.some(figure => figure && figure.src === item.src) ? shown : [...shown, item];
  };
 }
 function place(id, index, item, stepKey) {
  const lesson = lessons[id];
  if (!lesson || !Array.isArray(lesson.explain) || index >= lesson.explain.length) return;
  lesson.explainDiagrams = { ...lesson.explainDiagrams, [index]: [...(lesson.explainDiagrams?.[index] || []), item] };
  placeInFlow(lesson, index, item, stepKey);
 }
 function placeAboveComparison(id, item) {
  const lesson = lessons[id];
  if (!lesson || !lesson.compare || lesson.comparisonFigures || lesson.comparisonPhotos) return;
  lesson.comparisonDiagrams = [...(lesson.comparisonDiagrams || []), item];
 }

 // F171 Health and medical terms: a measured sign, and social well-being.
 place('f171/a1', 1, bedside('Social health includes relationships. Family and friends can support a person who is in hospital.'));
 place('f171/a1', 3, photos.grip);
 // F171 Asthma and COPD.
 place('f171/1.2.1.airways', 1, photos.inhaler);
 place('f171/1.2.1.airways', 2, photos.spirometryClinic);
 // F171 Crohn's disease and hiatus hernia, and the hiatus hernia lesson.
 place('f171/1.2.1.digestive', 2, photos.reflux);
 place('f171/1.2.1.hiatus', 1, photos.reflux);
 // F171 Motor neurone disease and Parkinson's disease.
 place('f171/1.2.1.movement', 1, photos.grip);
 place('f171/1.2.1.movement', 2, photos.armsOut);
 place('f171/1.2.1.movement', 3, bedside('Illness changes family life too. Relatives often give support and care.'));
 // F171 infection examples.
 place('f171/1.3.1.bacteria', 0, photos.handwash);
 place('f171/1.3.1.worms', 0, photos.stream);
 // F171 treatment, management and prevention.
 place('f171/2.1', 0, photos.cast);
 place('f171/2.1', 0, photos.fixation);
 place('f171/2.1', 1, bedside('Supportive and palliative care focus on comfort and quality of life rather than cure.'));
 place('f171/2.2', 0, photos.physio);
 place('f171/2.2', 1, photos.dialysis);
 place('f171/2.3', 0, photos.pool);
 place('f171/2.3', 1, { ...photos.baby, caption: 'A routine baby check, with the parent present. Routine checks are a form of prevention and monitoring.' }, 'purposes');
 // F171 immunity and vaccines.
 place('f171/3.2.2', 0, photos.vaccination);
 place('f171/3.2.2', 0, photos.polio);
 place('f171/a3', 1, photos.vaccination);
 // F171 assessment and monitoring.
 place('f171/4.1', 0, photos.baby);
 place('f171/4.1', 3, photos.spirometryHandheld);
 place('f171/4.1', 3, photos.pulseOximeter);
 placeAboveComparison('f171/4.1', photos.urine);
 placeAboveComparison('f171/4.2.1', { ...photos.baby, caption: 'Routine baby checks can include listening to the heart and lungs. Repeated checks help show whether development follows the expected pattern.' });
 place('f171/4.2.2', 1, photos.peakFlow);
place('f171/4.2.2', 0, photos.daily);
 placeAboveComparison('f171/4.2.2', photos.armsOut);
 // F174 nutrients.
 place('f174/a1', 0, photos.dietitian);

 // Second batch.
 place('f171/4.1', 1, photos.bp);
 placeAboveComparison('f171/4.2.1', photos.colon);
 // photos.hiatus (side view) is kept but no longer placed: the lesson already compares the usual position with a sliding hiatus hernia.
 void photos.hiatus;
 place('f171/1.3.1.fungi', 0, photos.candida);
 // F170 Tissue cultures and organoids: cultures are kept at a controlled temperature; organoids in a culture plate.
 place('f170/2.2.1', 1, photos.kidneyCut);
 place('f170/3.1.2.temperature', 0, photos.earThermometer, 'cold');
 place('f170/1.2.3', 0, photos.incubator);
 place('f170/1.2.3', 1, photos.organoids);
 place('f171/1.3.1.bacteria', 0, photos.tick);
 place('f171/1.3.1.worms', 0, photos.fluke);
 place('f171/1.3.1.worms', 0, photos.farmer);
 place('f171/2.2', 3, photos.ot, 'outcomes');
 place('f171/1.2.1.movement', 3, photos.rollator);
 place('f171/1.3.1.worms', 1, photos.handwashHome, 'compare');
 place('f171/1.2.1.movement', 2, photos.slt);
 place('f172/a3', 1, photos.counselling);
 place('f174/4.3.3', 0, photos.counselling);
 place('f174/a3', 1, { animation: 'enzyme-binding' });
 place('f172/a2',0,photos.peas);
 place('f172/a3',0,photos.swabKit); place('f172/a3',0,photos.sampleTubes); place('f172/a3',2,photos.consentForm,'consent');
 place('f172/a4',0,photos.cellCabinet); place('f172/a4',0,photos.infusion);
 place('f173/a2',0,photos.lightMicroscope); place('f173/a2',0,photos.slides); place('f173/a2',0,photos.tem);
 place('f173/a3',0,photos.benedict); place('f173/a3',1,photos.chromatography);
 place('f174/a3',0,photos.glucoseMeter); place('f174/a3',0,photos.iodine);
 place('f174/a4',0,photos.stadiometer); place('f174/a4',0,photos.scales); place('f174/a4',1,photos.foodDiary); place('f174/a4',1,photos.bloodSample);
 place('f174/4.3.3',0,photos.meditation);
 place('f175/2.1',0,photos.booking); place('f175/2.1',0,photos.bpPregnancy); place('f175/2.1',0,photos.ultrasound); place('f175/2.1',0,photos.bump);
 place('f175/a3',0,photos.fertilityConsult);
 place('f175/a4',0,photos.icsi);
 place('f174/a1',0,photos.ironPlate);
 place('f174/3.1.2',1,photos.treadmill);
 // own-photo-teaching-figures.js uses this after the later lesson files have loaded.
 window.KeystoneHumanPlacePhoto = place;
}());
