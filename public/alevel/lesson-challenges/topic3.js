/* Topic 3 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const leafFig = C.figure('le-fig', 'Diagram of a cross-section of a dicotyledonous leaf. From top to bottom: waxy cuticle, upper epidermis, a layer of tall palisade mesophyll cells, spongy mesophyll cells with air spaces between them, and the lower epidermis with a stoma between two guard cells.', '0 0 300 206',
    '<rect x="6" y="12" width="150" height="5" fill="#e0d6a8" stroke="#b9ab72" stroke-width="0.8"/>' +
    '<rect x="6" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="24.75" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="43.5" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="62.25" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="81" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="99.75" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="118.5" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="137.25" y="17" width="18.75" height="22" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="8" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="24.4" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="40.8" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="57.199999999999996" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="73.6" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="90" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="106.39999999999999" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="122.79999999999998" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<rect x="139.2" y="42" width="13" height="48" rx="6" fill="#bfe0a8" stroke="#6a9a52"/>' +
    '<ellipse cx="22" cy="108" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<ellipse cx="54" cy="122" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<ellipse cx="86" cy="104" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<ellipse cx="116" cy="124" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<ellipse cx="142" cy="106" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<ellipse cx="70" cy="134" rx="12" ry="8" fill="#cfe5b5" stroke="#7aa65e"/>' +
    '<rect x="6" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="24.5" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="43" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="101" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="119.5" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<rect x="138" y="146" width="18.5" height="16" fill="#eef5e4" stroke="#a9b99a"/>' +
    '<ellipse cx="68" cy="154" rx="9" ry="9" fill="#8cc06c" stroke="#4f8a38"/><ellipse cx="94" cy="154" rx="9" ry="9" fill="#8cc06c" stroke="#4f8a38"/>' +
    '<path d="M148 15L164 26" stroke="#000" stroke-width="1.1"/><text x="168" y="31" font-size="14" fill="#000" text-anchor="start">waxy cuticle</text>' +
    '<path d="M150 30L164 47" stroke="#000" stroke-width="1.1"/><text x="168" y="52" font-size="14" fill="#000" text-anchor="start">upper epidermis</text>' +
    '<path d="M146 66L164 76" stroke="#000" stroke-width="1.1"/><text x="168" y="81" font-size="14" fill="#000" text-anchor="start">palisade mesophyll</text>' +
    '<path d="M150 106L164 108" stroke="#000" stroke-width="1.1"/><text x="168" y="113" font-size="14" fill="#000" text-anchor="start">spongy mesophyll</text>' +
    '<path d="M130 113L164 134" stroke="#000" stroke-width="1.1"/><text x="168" y="139" font-size="14" fill="#000" text-anchor="start">air space</text>' +
    '<path d="M150 154L164 162" stroke="#000" stroke-width="1.1"/><text x="168" y="167" font-size="14" fill="#000" text-anchor="start">lower epidermis</text>' +
    '<path d="M30 184L79 160" stroke="#000" stroke-width="1.1"/><text x="8" y="198" font-size="14" fill="#000" text-anchor="start">stoma</text>' +
    '<path d="M108 184L96 163" stroke="#000" stroke-width="1.1"/><text x="104" y="198" font-size="14" fill="#000" text-anchor="start">guard cell</text>',
    'Simplified. Not to scale.', '20rem');
  const spiroFig = C.graph('ve-spiro-fig', 'Spirometer trace of a person breathing at rest for 20 seconds. Lung volume rises and falls smoothly between 2.4 dm³ at the end of each breath out and 2.9 dm³ at the end of each breath in, with one breath every 5 seconds.', {
    x: {label: 'Time / s', min: 0, max: 20, step: 5}, y: {label: 'Lung volume / dm³', min: 2.0, max: 3.2, step: 0.1, fmt: v => v.toFixed(1)},
    series: [{points: [[0.0, 2.4], [0.25, 2.412], [0.5, 2.448], [0.75, 2.503], [1.0, 2.573], [1.25, 2.65], [1.5, 2.727], [1.75, 2.797], [2.0, 2.852], [2.25, 2.888], [2.5, 2.9], [2.75, 2.888], [3.0, 2.852], [3.25, 2.797], [3.5, 2.727], [3.75, 2.65], [4.0, 2.573], [4.25, 2.503], [4.5, 2.448], [4.75, 2.412], [5.0, 2.4], [5.25, 2.412], [5.5, 2.448], [5.75, 2.503], [6.0, 2.573], [6.25, 2.65], [6.5, 2.727], [6.75, 2.797], [7.0, 2.852], [7.25, 2.888], [7.5, 2.9], [7.75, 2.888], [8.0, 2.852], [8.25, 2.797], [8.5, 2.727], [8.75, 2.65], [9.0, 2.573], [9.25, 2.503], [9.5, 2.448], [9.75, 2.412], [10.0, 2.4], [10.25, 2.412], [10.5, 2.448], [10.75, 2.503], [11.0, 2.573], [11.25, 2.65], [11.5, 2.727], [11.75, 2.797], [12.0, 2.852], [12.25, 2.888], [12.5, 2.9], [12.75, 2.888], [13.0, 2.852], [13.25, 2.797], [13.5, 2.727], [13.75, 2.65], [14.0, 2.573], [14.25, 2.503], [14.5, 2.448], [14.75, 2.412], [15.0, 2.4], [15.25, 2.412], [15.5, 2.448], [15.75, 2.503], [16.0, 2.573], [16.25, 2.65], [16.5, 2.727], [16.75, 2.797], [17.0, 2.852], [17.25, 2.888], [17.5, 2.9], [17.75, 2.888], [18.0, 2.852], [18.25, 2.797], [18.5, 2.727], [18.75, 2.65], [19.0, 2.573], [19.25, 2.503], [19.5, 2.448], [19.75, 2.412], [20.0, 2.4]], colour: '#3b6fb6', marks: false}]
  }, 'Simulated data.');
  const tracheaFig = C.figure('in-fig', 'Diagram of part of an insect tracheal system. An opening in the body wall, the spiracle, leads into a wide trachea. The trachea branches into narrower tubes and then into many fine tracheoles that end among muscle cells.', '0 0 300 200',
    '<g transform="scale(0.857)"><path d="M20 60H330V170H20Z" fill="#f4ecd8" stroke="#b39c6e" stroke-width="3.5"/><rect x="16" y="104" width="8" height="18" rx="3" fill="#fff" stroke="#8c6d46" stroke-width="2.4"/><path d="M24 113H110" stroke="#8fa9c4" stroke-width="9" fill="none"/><path d="M110 113L170 82M110 113L170 113M110 113L170 144" stroke="#8fa9c4" stroke-width="4.6" fill="none"/><path d="M170 82L215 70M170 82L215 92M170 113L215 104M170 113L215 122M170 144L215 136M170 144L215 156" stroke="#8fa9c4" stroke-width="2" fill="none"/><rect x="215" y="66" width="86" height="94" rx="8" fill="#e7b5ad" stroke="#c96f63" stroke-width="2.4"/></g>' +
    '<text x="4" y="22" font-size="14" fill="#000" text-anchor="start">spiracle</text>' +
    '<text x="84" y="22" font-size="14" fill="#000" text-anchor="start">trachea</text>' +
    '<text x="156" y="22" font-size="14" fill="#000" text-anchor="start">tracheole</text>' +
    '<path d="M26 28L17 89" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M94 28L62 93" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M172 28L167 65" stroke="#000" stroke-width="1.1"/>' +
    '<text x="17" y="190" font-size="14" fill="#000" text-anchor="start">body wall</text>' +
    '<text x="283" y="190" font-size="14" fill="#000" text-anchor="end">muscle cells</text>' +
    '<path d="M50 147L50 174" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M235 138L235 174" stroke="#000" stroke-width="1.1"/>',
    'Simplified. Not to scale.', '20rem');
  const co2Fig = C.graph('in-co2-fig', 'Graph of carbon dioxide released by a resting cockroach over 30 minutes. The rate stays near zero, with a sharp burst up to 3 units about every 5 minutes, at 2, 7, 12, 17, 22 and 27 minutes.', {
    x: {label: 'Time / minutes', min: 0, max: 30, step: 5}, y: {label: 'CO₂ released / arbitrary units', min: 0, max: 3.5, step: 0.5, fmt: v => v.toFixed(1)},
    series: [{points: [[0, 0.1], [1.4, 0.1], [2, 3.0], [2.6, 0.1], [6.4, 0.1], [7, 3.0], [7.6, 0.1], [11.4, 0.1], [12, 3.0], [12.6, 0.1], [16.4, 0.1], [17, 3.0], [17.6, 0.1], [21.4, 0.1], [22, 3.0], [22.6, 0.1], [26.4, 0.1], [27, 3.0], [27.6, 0.1], [30, 0.1]], colour: '#3b6fb6', marks: false}]
  }, 'Simulated data.');
  const jarFig = C.figure('ve-fig', 'Bell jar model of the thorax. A glass tube passes through a stopper in the top of a bell jar and branches into two balloons inside the jar. A rubber sheet closes the bottom of the jar and is being pulled down by a knob.', '0 0 300 258',
    '<g transform="translate(-48 0) scale(0.88)"><path d="M110 40H150V60Q200 70 205 110V230H55V110Q60 70 110 60Z" fill="#eef5f8" stroke="#7ea6b8" stroke-width="3.4"/><rect x="112" y="32" width="36" height="14" rx="3" fill="#b9a27c"/><path d="M127 8V100M133 8V100" stroke="#8a8a8a" stroke-width="2.4"/><path d="M127 100L105 120M133 100L155 120" stroke="#8a8a8a" stroke-width="2.4"/><ellipse cx="96" cy="146" rx="24" ry="30" fill="#f2b8a8" stroke="#c96f63" stroke-width="2.4"/><ellipse cx="164" cy="146" rx="24" ry="30" fill="#f2b8a8" stroke="#c96f63" stroke-width="2.4"/><path d="M55 230Q130 268 205 230" fill="none" stroke="#8c6d46" stroke-width="4.6"/><path d="M130 249V272" stroke="#8c6d46" stroke-width="3.4"/><circle cx="130" cy="276" r="5.5" fill="#8c6d46"/></g>' +
    '<path d="M69.9 12.3L176 12.3" stroke="#000" stroke-width="1.1"/><text x="182" y="17.3" font-size="14" fill="#000" text-anchor="start">glass tube</text>' +
    '<path d="M131.5 105.6L176 54.6" stroke="#000" stroke-width="1.1"/><text x="182" y="59.6" font-size="14" fill="#000" text-anchor="start">bell jar</text>' +
    '<path d="M117.4 128.5L176 103.8" stroke="#000" stroke-width="1.1"/><text x="182" y="108.8" font-size="14" fill="#000" text-anchor="start">balloon</text>' +
    '<path d="M119.2 216.5L176 216.5" stroke="#000" stroke-width="1.1"/><text x="182" y="221.5" font-size="14" fill="#000" text-anchor="start">rubber sheet</text>' +
    '<path d="M70.8 242.9L176 242.9" stroke="#000" stroke-width="1.1"/><text x="182" y="247.9" font-size="14" fill="#000" text-anchor="start">pulled down</text>',
    '', '20rem');
  const wallFig = C.figure('lu-fig', 'Section through the wall between an alveolus and a capillary. From left to right: alveolar air, the alveolar epithelium (0.2 µm thick), a very thin gap, the capillary endothelium (0.3 µm thick), then plasma with a red blood cell.', '0 0 300 240',
    '<rect x="10" y="64" width="90" height="104" fill="#eaf1fa"/>' +
    '<rect x="100" y="64" width="20" height="104" fill="#f2d8bd" stroke="#e0b07c"/>' +
    '<rect x="146" y="64" width="30" height="104" fill="#f4cdc8" stroke="#d98f86"/>' +
    '<rect x="176" y="64" width="114" height="104" fill="#fbe9e7"/>' +
    '<ellipse cx="236" cy="132" rx="24" ry="28" fill="#e88f88"/>' +
    '<text x="55" y="112" font-size="14" fill="#000" text-anchor="middle">alveolar</text>' +
    '<text x="55" y="128" font-size="14" fill="#000" text-anchor="middle">air</text>' +
    '<text x="236" y="84" font-size="14" fill="#000" text-anchor="middle">plasma</text>' +
    '<path d="M110 64L110 30" stroke="#000" stroke-width="1.1"/><text x="134" y="22" font-size="14" fill="#000" text-anchor="end">alveolar epithelium</text>' +
    '<path d="M161 64L161 52" stroke="#000" stroke-width="1.1"/><text x="150" y="44" font-size="14" fill="#000" text-anchor="start">capillary endothelium</text>' +
    '<path d="M100 180V188M120 180V188M100 184H120" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M146 180V188M176 180V188M146 184H176" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M110 184V198M161 184V216" stroke="#000" stroke-width="1.1"/>' +
    '<text x="110" y="214" font-size="14" fill="#000" text-anchor="middle">0.2 µm</text>' +
    '<text x="161" y="232" font-size="14" fill="#000" text-anchor="middle">0.3 µm</text>' +
    '<path d="M246 155L262 190" stroke="#000" stroke-width="1.1"/><text x="296" y="206" font-size="14" fill="#000" text-anchor="end">red blood cell</text>',
    'Not to scale.', '20rem');

  /* Surface area to volume ratio */
  C.add('a3', 'sav', {
    teaching: '<p>As an organism gets larger, its surface area to volume ratio gets smaller, so its surface is too small for diffusion alone and the diffusion distance to central cells is too long. Larger organisms have flattened shapes, specialised exchange surfaces and mass transport systems. Efficient exchange surfaces have a large surface area, a short diffusion distance and a maintained steep concentration gradient. Small mammals have a large surface area to volume ratio, so they lose heat quickly and need a high metabolic rate.</p>',
    tasks: [
      {id: 'sa-ratio', teaching: "<ul><li>Surface area describes the outside of an object; volume describes the space inside it.</li><li>Calculate both for each cube, then divide the surface area by the volume to compare the ratios.</li></ul>", title: 'Which cube?', intro: '<p>Three agar cubes have sides of 1 cm, 2 cm and 3 cm.</p>', prompt: 'Which cube has the largest surface area to volume ratio?', kind: 'choice',
        choices: [['1', 'The 1 cm cube'], ['2', 'The 2 cm cube'], ['3', 'The 3 cm cube'], ['same', 'They are all the same']], answer: '1',
        hints: ['For a cube of side L, the ratio is 6 ÷ L.'], correct: 'The 1 cm cube: ⟦6 cm²|1 cm³⟧ = 6:1, compared with 3:1 and 2:1.', retry: 'Smaller objects have larger ratios.', model: 'The 1 cm cube.'},
      {id: 'sa-calc', teaching: "<ul><li>A cuboid has three pairs of equal rectangular faces. Add all six areas and calculate the volume from length × width × height.</li><li>For example, a 3 × 2 × 1 cuboid has surface area 22 and volume 6; divide 22 by 6 for its ratio to 1.</li></ul>", title: 'Calculate the ratio', intro: '<p>A cuboid of agar measures 4 cm × 2 cm × 1 cm.</p>', prompt: 'Calculate its surface area to volume ratio. Enter the first number of the ratio to 1 (for 2.5 : 1, enter 2.5).', kind: 'number', answer: 3.5, tolerance: 0.01, unitLabel: '',
        hints: ['Surface area = 2(4×2 + 4×1 + 2×1). Volume = 4 × 2 × 1.'], correct: 'Surface area = 2(8 + 4 + 2) = 28 cm². Volume = 8 cm³. ⟦28|8⟧ = 3.5:1.', retry: 'Add the areas of all six faces.', model: '3.5:1.'},
      {id: 'sa-time', teaching: "<ul><li>Compare values in a table using division when the question asks how many times larger one value is.</li><li>For example, a change from 5 to 15 is a threefold increase, not an increase of three units.</li></ul>", title: 'Agar cubes in acid', intro: `<p>Agar cubes containing an indicator were placed in acid. The time for the colour to change all the way through was recorded (simulated).</p>${table('Time for colour change in agar cubes', 'Time for the whole cube to change colour', ['Side / cm', 'Time / s'], [['0.5', '35'], ['1', '140'], ['2', '560']])}`, prompt: 'Which statement best describes the pattern?', kind: 'choice',
        choices: [['four', 'Doubling the side length makes the time about four times longer'], ['two', 'Doubling the side length doubles the time'], ['same', 'The time does not depend on size'], ['less', 'Larger cubes change colour faster']], answer: 'four',
        hints: ['Compare 35, 140 and 560.'], correct: '35 → 140 → 560: each doubling of side length multiplies the time by 4, because the distance to the centre doubles and the ratio falls.', retry: 'Divide each time by the one before.', model: 'About four times longer for each doubling.'},
      {id: 'sa-explain', teaching: "<ul><li>Cells use oxygen in respiration. Oxygen must cross a surface and reach cells throughout an organism.</li><li>Compare the available surface with the amount of tissue and consider the distance to inner cells.</li></ul>", title: 'Why large animals need lungs', intro: '<p>A flatworm 1 mm thick gets enough oxygen by diffusion across its body surface. A mouse cannot.</p>', prompt: 'Explain why a mouse needs specialised exchange surfaces and a transport system. (3 marks)', kind: 'written',
        hints: ['Use surface area to volume ratio and diffusion distance.'],
        criteria: marks(['The mouse is larger, so has a smaller surface area to volume ratio.', 'Its surface is too small to supply all its cells / diffusion distance to inner cells is too long.', 'It has a high metabolic rate, so needs a lot of oxygen; lungs give a large surface area and blood carries oxygen to cells.']),
        model: 'The mouse has a much smaller surface area to volume ratio than a flatworm, so its body surface cannot supply enough oxygen, and inner cells are too far from the surface for diffusion. It also has a high metabolic rate. Lungs provide a large exchange surface and blood carries oxygen to the cells.'},
      {id: 'sa-shrew', teaching: "<ul><li>Heat is lost across the body surface and is generated by respiration in tissues.</li><li>Compare the amount of surface with the amount of tissue when considering heat loss per gram.</li></ul>", title: 'Heat loss in small mammals', intro: '<p>A pygmy shrew has a mass of about 5 g. An elephant has a mass of about 5,000 kg.</p>', prompt: 'Which statement is correct?', kind: 'choice',
        choices: [['shrew', 'The shrew loses heat faster per gram, so needs a higher metabolic rate per gram'], ['elephant', 'The elephant loses heat faster per gram'], ['same', 'Both lose heat at the same rate per gram'], ['vol', 'The shrew has a smaller surface area to volume ratio']], answer: 'shrew',
        hints: ['Small animals have a large surface area to volume ratio.'], correct: 'The shrew’s large surface area to volume ratio means it loses heat quickly, so it respires fast to keep warm.', retry: 'Which has more surface per unit of volume?', model: 'The shrew loses heat faster per gram.'},
      {id: 'sa-rate', teaching: "<ul><li>To compare two rates given per gram, divide one rate by the other.</li><li>For example, 0.12 divided by 0.03 gives a fourfold difference.</li></ul>", title: 'Metabolic rate per gram', intro: '<p>A 20 g mouse uses 0.06 cm³ of oxygen per gram per minute. A 70 kg human uses 0.004 cm³ per gram per minute.</p>', prompt: 'How many times greater is the mouse’s oxygen use per gram?', kind: 'number', answer: 15, tolerance: 0, unitLabel: 'times',
        hints: ['⟦0.06|0.004⟧.'], correct: '⟦0.06|0.004⟧ = 15 times.', retry: 'Divide the mouse value by the human value.', model: '15 times.'},
      {id: 'sa-evaluate', teaching: "<ul><li>A model represents selected features of a real system and leaves others out.</li><li>For an evaluation, identify what a model demonstrates and a relevant difference that limits its use.</li></ul>", title: 'Evaluate the model', intro: '<p>A student uses agar cubes to model how diffusion into animals changes with size.</p>', prompt: 'Evaluate agar cubes as a model of oxygen supply to a large animal. (3 marks)', kind: 'written',
        hints: ['What does the model show well, and what does it leave out?'],
        criteria: marks(['For: it shows that larger objects have smaller SA:V and longer diffusion distances / slower diffusion to the centre.', 'Against: animals are not cubes / have specialised exchange surfaces.', 'Against: animals have mass transport (blood) and use oxygen in respiration, which the agar does not.'], 'Any three.'),
        model: 'The cubes show well that as size increases, surface area to volume ratio falls and the centre takes longer to reach. But animals are not simple cubes, they have specialised exchange surfaces, they use oxygen in respiration, and blood carries oxygen around the body, so the model leaves out key features.'}
    ]
  });

  /* Gas exchange in single-celled organisms and insects */
  C.add('a3', 'insects', {
    teaching: '<p>Single-celled organisms exchange gases across their cell-surface membrane (large surface area to volume ratio, short distance). Insects use a tracheal system: air enters through spiracles, travels along tracheae into tracheoles that reach the cells, and oxygen diffuses into the cells. Abdominal pumping ventilates the tracheae. In flight, lactate in muscles lowers water potential, so water leaves the tracheoles by osmosis and air moves further in. A waxy cuticle, closable spiracles and hairs reduce water loss.</p>',
    tasks: [
      {id: 'in-path', teaching: "<ul><li>Insect gas exchange uses a branching network of air-filled tubes rather than blood to deliver oxygen.</li><li>Follow the structures from the outside of the insect towards its tissues.</li></ul>", title: 'Follow the air', intro: `${tracheaFig}<p>Oxygen travels from the air to a flight muscle cell in a locust.</p>`, prompt: 'Which is the correct route?', kind: 'choice',
        choices: [['right', 'Spiracle → trachea → tracheole → muscle cell'], ['w1', 'Trachea → spiracle → tracheole → muscle cell'], ['w2', 'Spiracle → blood → trachea → muscle cell'], ['w3', 'Tracheole → trachea → spiracle → muscle cell']], answer: 'right',
        hints: ['Air enters through openings on the body surface.'], correct: 'Air enters through spiracles, travels along tracheae into tracheoles, and oxygen diffuses into the cells.', retry: 'Spiracles are the openings.', model: 'Spiracle → trachea → tracheole → cell.'},
      {id: 'in-amoeba', teaching: "<ul><li>Oxygen must cross a surface and then reach respiring parts of a cell.</li><li>Compare the available surface with the volume needing oxygen and consider how far molecules must travel.</li></ul>", title: 'A single-celled organism', intro: '<p>An amoeba has no lungs or gills.</p>', prompt: 'Why can it get enough oxygen by diffusion across its cell-surface membrane?', kind: 'choice',
        choices: [['ratio', 'It has a large surface area to volume ratio and a short diffusion distance'], ['slow', 'It does not respire'], ['blood', 'It has blood that carries oxygen'], ['pump', 'It pumps oxygen in using ATP']], answer: 'ratio',
        hints: ['Think about size.'], correct: 'Its small size gives a large surface area to volume ratio and a short diffusion distance.', retry: 'Amoebae respire aerobically.', model: 'Large SA:V and short distance.'},
      {id: 'in-spiracle', teaching: "<ul><li>Percentage decrease is the difference divided by the starting value, multiplied by 100.</li><li>For example, a fall from 8 to 6 is two divided by eight, then multiplied by 100, or 25%.</li></ul>", title: 'Spiracles and water loss', intro: `<p>Scientists measured water loss from insects with spiracles held open or closed (simulated).</p>${table('Water loss from insects', 'Water lost / mg per hour', ['Spiracles', 'Water loss'], [['Open', '1.8'], ['Closed', '0.6']])}`, prompt: 'Calculate the percentage decrease in water loss when the spiracles are closed. Give your answer to the nearest whole number.', kind: 'number', answer: 67, tolerance: 0.5, unitLabel: '%',
        hints: ['⟦1.8 − 0.6|1.8⟧ × 100.'], correct: '⟦1.2|1.8⟧ × 100% = 66.7%, so 67%.', retry: 'Divide the decrease by the open value.', model: '67%.'},
      {id: 'in-flight', teaching: "<ul><li>Diffusion supplies oxygen to respiring cells.</li><li>The medium through which molecules travel and the distance they travel affect how quickly they reach the cells.</li></ul>", title: 'During flight', intro: '<p>During flight, the ends of the tracheoles contain less water than at rest.</p>', prompt: 'Explain why less water in the tracheoles helps the insect during flight. (3 marks)', kind: 'written',
        hints: ['Start with lactate in the muscle.'],
        criteria: marks(['Lactate builds up in the flight muscles, which lowers the water potential of the muscle cells.', 'Water moves out of the tracheoles into the muscle by osmosis.', 'Air (oxygen) moves further into the tracheoles / gas diffuses faster in air than in water, so more oxygen reaches the muscle.']),
        model: 'Flight muscles produce lactate, which makes their water potential more negative. Water moves from the tracheoles into the muscles by osmosis, so air fills more of each tracheole and oxygen reaches the muscle cells faster.'},
      {id: 'in-trade', teaching: "<ul><li>A gas-exchange surface permits molecules to move between an organism and its surroundings.</li><li>A feature that restricts an opening can affect movement in both directions.</li></ul>", title: 'A trade-off', intro: '<p>Insects need oxygen but must also conserve water.</p>', prompt: 'Which feature reduces water loss but also reduces gas exchange?', kind: 'choice',
        choices: [['spiracle', 'Closing the spiracles'], ['cuticle', 'Having tracheoles close to every cell'], ['pump', 'Abdominal pumping'], ['lactate', 'Lactate in flight muscle']], answer: 'spiracle',
        hints: ['Which feature stops air entering?'], correct: 'Closed spiracles reduce evaporation but also stop air entering, limiting gas exchange.', retry: 'The other features increase gas exchange.', model: 'Closing the spiracles.'},
      {id: 'in-hairs', teaching: "<ul><li>Net diffusion depends on a difference in concentration between two regions.</li><li>Air movement around a surface can affect the concentration of water vapour next to it.</li></ul>", title: 'Hairs around spiracles', intro: '<p>Desert beetles have dense hairs around their spiracles.</p>', prompt: 'Explain how the hairs reduce water loss. (2 marks)', kind: 'written',
        hints: ['What do the hairs trap?'],
        criteria: marks(['Hairs trap moist air next to the spiracles.', 'This reduces the water potential gradient / concentration gradient of water vapour, so less water evaporates.']),
        model: 'The hairs trap a layer of moist air around the spiracles. This reduces the water potential gradient between the tracheae and the outside air, so less water vapour diffuses out.'},
      {id: 'in-evaluate', teaching: "<ul><li>An experiment measures particular variables; other events may be inferred rather than observed directly.</li><li>Check whether the data support a claim for every case or only for the conditions tested.</li></ul>", title: 'Evaluate the claim', intro: `<p>The graph shows the CO₂ released by a resting cockroach over 30 minutes in a simulated study.</p>${co2Fig}`, prompt: 'A student says: “This proves that the cockroach exchanges gases only once every 5 minutes, when its spiracles open.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What was measured, what was not measured, and what was assumed?'],
        criteria: marks(['For: the bursts are consistent with the spiracles opening about every 5 minutes and releasing CO₂ that has built up in the tracheae.', 'Against: the spiracles were not observed, so their opening is inferred, not proved.', 'Against: only CO₂ release was measured, not oxygen uptake / a small amount of CO₂ is released between bursts, so some gas exchange continues.', 'Against: respiration produces CO₂ all the time; it is stored in the tracheae and released in bursts.', 'Against: one resting cockroach / simulated data, so it cannot be generalised.'], 'Any three, including at least one point against.'),
        model: 'The bursts are consistent with the spiracles opening about every 5 minutes and releasing CO₂ that has built up. But the spiracles were not observed, so this is inferred. Only CO₂ release was measured, and a small amount is released between bursts, so gas exchange does not stop completely. The cockroach respires all the time; the CO₂ is stored and released in bursts. Only one resting cockroach was studied.'}
    ]
  });

  /* Gas exchange in fish */
  const lamFig = C.figure('fi-fig', 'Diagram of one gill lamella. Blood flows inside the lamella from left to right. Water flows over both surfaces of the lamella from right to left.', '0 0 300 162',
    '<defs><marker id="fi-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c0392b"/></marker><marker id="fi-arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3b6fb6"/></marker></defs>' +
    '<rect x="20" y="52" width="210" height="54" rx="27" fill="#f6d2cc" stroke="#d29a91" stroke-width="2"/>' +
    '<path d="M54 90H196" stroke="#c0392b" stroke-width="3" marker-end="url(#fi-arr-r)"/>' +
    '<path d="M232 34H22" stroke="#3b6fb6" stroke-width="3" marker-end="url(#fi-arr-b)"/>' +
    '<path d="M232 126H22" stroke="#3b6fb6" stroke-width="3" marker-end="url(#fi-arr-b)"/>' +
    '<text x="127" y="22" font-size="14" fill="#000" text-anchor="middle">water</text>' +
    '<text x="127" y="152" font-size="14" fill="#000" text-anchor="middle">water</text>' +
    '<text x="125" y="76" font-size="14" fill="#000" text-anchor="middle">blood</text>' +
    '<path d="M226 92L242 104" stroke="#000" stroke-width="1.1"/><text x="246" y="109" font-size="14" fill="#000" text-anchor="start">lamella</text>',
    '', '20rem');
  const flowFig = id => C.graph(id, 'Graph of oxygen saturation along one lamella with countercurrent flow. Water falls steadily from 100% where it enters to 20% where it leaves. Blood, next to it, is always 15 percentage points lower: 85% where the water enters, 45% in the middle and 5% where the water leaves.', {
    x: {label: 'Distance along lamella from where water enters / %', min: 0, max: 100, step: 25}, y: {label: 'Oxygen saturation / %', min: 0, max: 100, step: 20},
    series: [{name: 'water', points: [[0, 100], [25, 80], [50, 60], [75, 40], [100, 20]], colour: '#3b6fb6', labelAt: [78, 47]}, {name: 'blood', points: [[0, 85], [25, 65], [50, 45], [75, 25], [100, 5]], colour: '#c0392b', labelAt: [50, 12]}]
  }, 'Simulated data.');
  C.add('a3', 'fish', {
    teaching: '<p>Gills have many gill filaments covered in thin lamellae, giving a large surface area and short diffusion distance. Water enters the mouth and is forced over the gills. In the countercurrent system, blood in the lamellae flows the opposite way to the water, so the water stays more oxygenated than the blood next to it along the whole lamella and a diffusion gradient is maintained. In parallel flow the gradient falls and can reach equilibrium.</p>',
    tasks: [
      {id: 'fi-counter', title: 'Countercurrent flow', intro: `${lamFig}<p>The diagram shows the flow of blood and water at one gill lamella.</p>`, prompt: 'What does “countercurrent” mean here?', kind: 'choice',
        choices: [['opp', 'Blood and water flow in opposite directions'], ['same', 'Blood and water flow in the same direction'], ['still', 'Water stays still while blood moves'], ['pulse', 'Water flows in pulses']], answer: 'opp',
        hints: ['Counter means against.'], correct: 'Blood flows in the opposite direction to the water passing over the lamellae.', retry: 'Same-direction flow is parallel flow.', model: 'Opposite directions.'},
      {id: 'fi-read', title: 'Read the graph', intro: `<p>The graph shows the oxygen saturation of water and blood along one lamella with countercurrent flow.</p>${flowFig('fi-read-fig')}`, prompt: 'What is the difference in oxygen saturation between water and blood in the middle of the lamella (50%)?', kind: 'number', answer: 15, tolerance: 0, unitLabel: 'percentage points',
        hints: ['60 − 45.'], correct: '60 − 45 = 15 percentage points; the difference is similar along the whole lamella.', retry: 'Subtract the blood value from the water value.', model: '15 percentage points.'},
      {id: 'fi-why', title: 'Why countercurrent is efficient', intro: `<p>The graph shows the oxygen saturation of water and blood along one lamella with countercurrent flow.</p>${flowFig('fi-why-fig')}`, prompt: 'Explain why the countercurrent system allows blood to take up so much oxygen. (3 marks)', kind: 'written',
        hints: ['Look at the gap between the two lines at each position.'],
        criteria: marks(['Water always has a higher oxygen saturation than the blood next to it (along the whole lamella).', 'So a diffusion / concentration gradient is maintained all the way along.', 'Blood leaving the lamella has picked up oxygen from water at near 100%, so it becomes highly saturated (85%) / equilibrium is not reached.']),
        model: 'All along the lamella the water is more oxygenated than the blood next to it, so oxygen keeps diffusing into the blood. Blood leaving the lamella meets water that has just entered, at 100%, so it reaches 85% saturation; equilibrium is never reached.'},
      {id: 'fi-parallel', title: 'Parallel flow', intro: '<p>In a model with parallel flow, water enters at 100% saturation and blood at 0%, both flowing the same way.</p>', prompt: 'What is the maximum saturation the blood could reach?', kind: 'choice',
        choices: [['50', 'About 50%, when water and blood reach equilibrium'], ['100', '100%'], ['85', '85%'], ['0', '0%']], answer: '50',
        hints: ['Where does net diffusion stop in parallel flow?'], correct: 'In parallel flow, oxygen diffuses until water and blood are equal, about 50% each; then there is no net diffusion.', retry: 'Net diffusion stops when the two are equal.', model: 'About 50%.'},
      {id: 'fi-area', title: 'Surface area of gills', intro: `${C.photo('/assets/micrographs/wellcome-sturgeon-gill.webp', 480, 640, 'Photograph of one gill arch from a sturgeon, with hundreds of thin red gill filaments in a row along the curved arch.', 'Michael Frank, Royal College of Surgeons, Wellcome Collection. CC BY 4.0.', '16rem')}<p>The photograph shows one gill arch from a sturgeon. A fish has 4 gill arches on each side. Each arch has 200 filaments. Each filament has a total lamella area of 2.5 mm².</p>`, prompt: 'Calculate the total lamella surface area of the fish’s gills, in mm².', kind: 'number', answer: 4000, tolerance: 0, unitLabel: 'mm²',
        hints: ['8 arches × 200 filaments × 2.5 mm².'], correct: '8 × 200 × 2.5 = 4,000 mm².', retry: 'Remember both sides: 8 arches.', model: '4,000 mm².'},
      {id: 'fi-active', title: 'Active fish', intro: '<p>Tuna swim fast and continuously. Their gills have more lamellae per filament and thinner lamellae than slow-moving fish.</p>', prompt: 'Explain how these features help tuna. (2 marks)', kind: 'written',
        hints: ['Link each feature to a factor affecting diffusion.'],
        criteria: marks(['More lamellae give a larger surface area for gas exchange.', 'Thinner lamellae give a shorter diffusion distance, so more oxygen diffuses into the blood per second for their high rate of respiration.']),
        model: 'More lamellae give a larger surface area, and thinner lamellae a shorter diffusion distance. Together, oxygen diffuses into the blood faster, supplying their high rate of respiration.'},
      {id: 'fi-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Fish gills collapse out of water, so fish die in air because there is no oxygen in air.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Is there oxygen in air? What happens to the gill structure?'],
        criteria: marks(['Air contains more oxygen than water, so “no oxygen” is wrong.', 'Out of water, the filaments / lamellae stick together, greatly reducing the surface area.', 'The lamellae may also dry out, so not enough oxygen diffuses into the blood and the fish dies.'], 'Any three.'),
        model: 'Air actually contains more oxygen than water, so that part is wrong. The reason fish die is that, without water to support them, the filaments and lamellae stick together and the surface area falls hugely; they also dry out. Too little oxygen diffuses into the blood.'}
    ]
  });

  /* Gas exchange in leaves and xerophytes */
  C.add('a3', 'leafgas', {
    teaching: '<p>In a dicotyledonous leaf, gases diffuse through stomata and the air spaces of the spongy mesophyll; many cells touch the air, giving a large surface area and short distance. Guard cells open and close stomata, controlling gas exchange and water loss. Xerophytes reduce water loss with a thick waxy cuticle, sunken stomata, hairs, rolled leaves and fewer stomata. Sunken stomata, hairs and rolled leaves trap moist air, reducing the water potential gradient.</p>',
    tasks: [
      {id: 'le-path', title: 'Into the leaf', intro: `${leafFig}<p>Carbon dioxide moves from the air to a palisade cell.</p>`, prompt: 'Which is the correct route?', kind: 'choice',
        choices: [['right', 'Stoma → air spaces in spongy mesophyll → palisade cell'], ['w1', 'Cuticle → upper epidermis → palisade cell'], ['w2', 'Xylem → stoma → palisade cell'], ['w3', 'Guard cell → nucleus → palisade cell']], answer: 'right',
        hints: ['The cuticle is waxy and waterproof.'], correct: 'CO₂ enters through stomata and diffuses through air spaces to the mesophyll cells.', retry: 'Gases enter through stomata.', model: 'Stoma → air spaces → palisade cell.'},
      {id: 'le-marram', title: 'Marram grass', intro: '<p>Marram grass grows on sand dunes. Its leaves roll up in dry weather, with the stomata on the inside of the roll, among hairs.</p>', prompt: 'Explain how these features reduce water loss. (2 marks)', kind: 'written',
        hints: ['What is trapped inside the roll?'],
        criteria: marks(['Moist air is trapped inside the rolled leaf / around the stomata by the hairs.', 'This reduces the water potential gradient between the leaf and the air, so less water evaporates / diffuses out.']),
        model: 'Rolling and the hairs trap moist air next to the stomata. This reduces the water potential gradient between the air spaces in the leaf and the air outside, so less water vapour diffuses out.'},
      {id: 'le-density', title: 'Stomatal density', intro: '<p>A student counted 24 stomata in a field of view with an area of 0.12 mm².</p>', prompt: 'Calculate the number of stomata per mm².', kind: 'number', answer: 200, tolerance: 0, unitLabel: 'per mm²',
        hints: ['⟦24|0.12⟧.'], correct: '⟦24|0.12⟧ = 200 stomata per mm².', retry: 'Divide the count by the area.', model: '200 per mm².'},
      {id: 'le-compare', title: 'Compare two plants', intro: `${table('Stomata in two plants', 'Mean stomata per mm² (simulated)', ['Plant', 'Upper surface', 'Lower surface'], [['Oleander (dry habitat)', '0', '120'], ['Water lily (floating)', '460', '0']])}`, prompt: 'Which explanation fits the water lily data?', kind: 'choice',
        choices: [['top', 'Its lower surface is on the water, so stomata on top are in contact with air'], ['dry', 'It lives in a dry habitat'], ['photo', 'It does not photosynthesise'], ['cuticle', 'Its upper surface has a thick cuticle with no stomata']], answer: 'top',
        hints: ['Where is the air for a floating leaf?'], correct: 'A floating leaf’s underside touches water, so gas exchange must happen through stomata on the upper surface.', retry: 'Think about where air is for a floating leaf.', model: 'Stomata face the air on the upper surface.'},
      {id: 'le-trade', title: 'Close the stomata?', intro: `${C.photo('/assets/micrographs/wellcome-lettuce-stoma-sem.webp', 640, 431, 'Scanning electron micrograph of an open stoma on a lettuce leaf: two curved guard cells around an oval pore in the leaf surface.', 'Debbie Marshall, Wellcome Collection. CC BY 4.0.', '24rem')}<p>The micrograph shows an open stoma on a lettuce leaf. On a hot, dry afternoon, a plant closes its stomata.</p>`, prompt: 'Explain one advantage and one disadvantage of closing stomata. (2 marks)', kind: 'written',
        hints: ['What leaves and enters through stomata?'],
        criteria: marks(['Advantage: less water lost by evaporation / transpiration.', 'Disadvantage: less CO₂ enters, so less photosynthesis.']),
        model: 'Closing stomata reduces water loss, which helps on a hot, dry day. But it also stops CO₂ entering, so photosynthesis slows.'},
      {id: 'le-percent', title: 'Water saved', intro: '<p>A plant lost 4.0 g of water per hour with stomata open and 0.6 g per hour with stomata closed.</p>', prompt: 'Calculate the percentage decrease in water loss when stomata close.', kind: 'number', answer: 85, tolerance: 0.05, unitLabel: '%',
        hints: ['⟦4.0 − 0.6|4.0⟧ × 100.'], correct: '⟦3.4|4.0⟧ × 100% = 85%.', retry: 'Divide the decrease by the open value.', model: '85%.'},
      {id: 'le-evaluate', title: 'Evaluate the claim', intro: `${table('Stomata in two plants', 'Mean stomata per mm² (simulated)', ['Plant', 'Upper surface', 'Lower surface'], [['Oleander (dry habitat)', '0', '120'], ['Water lily (floating)', '460', '0']])}`, prompt: 'A student concludes: “Plants in dry habitats always have fewer stomata than plants in wet habitats.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['How many plants? Is it fair to compare these two?'],
        criteria: marks(['For: oleander has fewer stomata in total (120 vs 460 per mm²).', 'Only two species were compared, so it cannot show “always”.', 'The water lily is a floating plant, which is not typical of wet habitats; means without spread / simulated data.'], 'Any three.'),
        model: 'Oleander does have far fewer stomata (120 compared with 460 per mm²). But only two species are compared, and a floating water lily is not typical of all wet-habitat plants, so “always” is not supported.'}
    ]
  });

  /* Human gas exchange system */
  C.add('a3', 'lungs', {
    teaching: '<p>Air passes down the trachea, into two bronchi, then bronchioles, and into millions of alveoli. The alveolar epithelium is one cell thick, with flattened cells, and is surrounded by capillaries whose endothelium is also one cell thick. Oxygen diffuses from alveolar air across the epithelium and endothelium into the blood. Millions of alveoli give a very large surface area; ventilation and blood flow maintain a steep concentration gradient.</p>',
    tasks: [
      {id: 'lu-route', title: 'Route of air', intro: `${C.photo('/assets/micrographs/wellcome-lung-alveoli-sem.webp', 640, 474, 'Coloured scanning electron micrograph of lung tissue, showing many small air sacs with very thin walls.', 'David Gregory and Debbie Marshall, Wellcome Collection. CC BY 4.0.', '24rem')}<p>The micrograph shows alveoli in a human lung. Air is breathed in through the mouth.</p>`, prompt: 'Which is the correct order?', kind: 'choice',
        choices: [['right', 'Trachea → bronchus → bronchiole → alveolus'], ['w1', 'Bronchus → trachea → bronchiole → alveolus'], ['w2', 'Trachea → bronchiole → bronchus → alveolus'], ['w3', 'Alveolus → bronchiole → bronchus → trachea']], answer: 'right',
        hints: ['The tubes get narrower.'], correct: 'Trachea, then two bronchi, then narrower bronchioles, then alveoli.', retry: 'The bronchi branch from the trachea.', model: 'Trachea → bronchus → bronchiole → alveolus.'},
      {id: 'lu-cells', title: 'How many cells to cross?', intro: '<p>An oxygen molecule diffuses from alveolar air into a red blood cell.</p>', prompt: 'Which layers of cells does it cross?', kind: 'choice',
        choices: [['two', 'The alveolar epithelium and the capillary endothelium'], ['one', 'Only the capillary endothelium'], ['muscle', 'A layer of smooth muscle and cartilage'], ['four', 'Four layers of epithelial cells']], answer: 'two',
        hints: ['Both layers are one cell thick.'], correct: 'It crosses the alveolar epithelium and the capillary endothelium, each one cell thick.', retry: 'Alveoli and capillaries each have a wall one cell thick.', model: 'Alveolar epithelium and capillary endothelium.'},
      {id: 'lu-distance', title: 'Diffusion distance', intro: `${wallFig}<p>An oxygen molecule diffuses from the alveolar air into the plasma.</p>`, prompt: 'Use the diagram to find the total thickness of the two cell layers it crosses, in µm.', kind: 'number', answer: 0.5, tolerance: 0.001, unitLabel: 'µm',
        hints: ['Add the two.'], correct: '0.2 + 0.3 = 0.5 µm.', retry: 'Add the thickness of both layers.', model: '0.5 µm.'},
      {id: 'lu-area', title: 'Total surface area', intro: '<p>An adult lung has about 480 million alveoli. Each has a surface area of about 0.15 mm².</p>', prompt: 'Calculate the total surface area of the alveoli, in m². (1 m² = 1,000,000 mm²)', kind: 'number', answer: 72, tolerance: 0.05, unitLabel: 'm²',
        hints: ['480,000,000 × 0.15 mm², then ÷ 1,000,000.'], correct: '480,000,000 × 0.15 = 72,000,000 mm² = 72 m².', retry: 'Multiply first, then convert mm² to m².', model: '72 m².'},
      {id: 'lu-gradient', title: 'Maintaining the gradient', intro: '<p>The concentration of oxygen in the alveoli stays higher than in the blood arriving at the lungs.</p>', prompt: 'Explain how a steep oxygen concentration gradient is maintained. (2 marks)', kind: 'written',
        hints: ['One process brings air; the other removes blood.'],
        criteria: marks(['Ventilation brings fresh air with a high oxygen concentration into the alveoli.', 'Blood flow carries oxygenated blood away and brings deoxygenated blood, keeping the blood oxygen concentration low.']),
        model: 'Breathing (ventilation) keeps replacing alveolar air with fresh air rich in oxygen, while blood flow carries oxygenated blood away and brings in blood low in oxygen, so the gradient stays steep.'},
      {id: 'lu-fluid', title: 'Fluid in the alveoli', intro: '<p>In pneumonia, the alveoli partly fill with fluid.</p>', prompt: 'Which effect would this have?', kind: 'choice',
        choices: [['less', 'Longer diffusion distance and less surface area in contact with air, so less oxygen enters the blood'], ['more', 'More oxygen enters the blood'], ['co2', 'Only carbon dioxide exchange is affected'], ['none', 'No effect, because fluid contains oxygen']], answer: 'less',
        hints: ['Gas must diffuse through the fluid.'], correct: 'Fluid increases the diffusion distance and reduces the surface area exposed to air, so less oxygen diffuses into the blood.', retry: 'Think about distance and area.', model: 'Less oxygen enters the blood.'},
      {id: 'lu-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “The lungs are efficient because they are big organs.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What actually makes exchange efficient?'],
        criteria: marks(['Efficiency comes from the very large surface area of millions of alveoli, not the size of the organ itself.', 'A short diffusion distance: epithelium and endothelium are each one cell thick.', 'A steep gradient maintained by ventilation and blood flow.'], 'Any three.'),
        model: 'The size of the organ is not what matters. The lungs are efficient because millions of alveoli give a huge surface area, the alveolar epithelium and capillary endothelium are each one cell thick, giving a short diffusion distance, and ventilation and blood flow keep the gradient steep.'}
    ]
  });

  /* Ventilation */
  C.add('a3', 'ventilation', {
    teaching: '<p>Inspiration: external intercostal muscles contract and internal intercostal muscles relax, moving the ribcage up and out; the diaphragm contracts and flattens. Thorax volume increases, pressure falls below atmospheric pressure and air moves in. Expiration at rest is mainly passive: the external intercostals and diaphragm relax and the lungs recoil; volume decreases, pressure rises above atmospheric and air moves out. In forced expiration, internal intercostal muscles contract.</p>',
    tasks: [
      {id: 've-diaphragm', title: 'Breathing in', intro: '<p>A person breathes in at rest.</p>', prompt: 'What happens to the diaphragm?', kind: 'choice',
        choices: [['flat', 'It contracts and flattens'], ['relax', 'It relaxes and domes upwards'], ['none', 'It does not move'], ['int', 'It is pulled down by the internal intercostal muscles']], answer: 'flat',
        hints: ['Inspiration increases the volume of the thorax.'], correct: 'The diaphragm contracts and flattens, increasing the volume of the thorax.', retry: 'Relaxing makes it dome upwards, which happens in expiration.', model: 'It contracts and flattens.'},
      {id: 've-pressure', title: 'Pressure and air flow', intro: '<p>During inspiration, the volume of the thorax increases.</p>', prompt: 'Why does air move into the lungs?', kind: 'choice',
        choices: [['lower', 'Pressure in the lungs falls below atmospheric pressure'], ['higher', 'Pressure in the lungs rises above atmospheric pressure'], ['suck', 'The lungs suck air in using muscles in their walls'], ['diff', 'Oxygen diffuses in down a concentration gradient']], answer: 'lower',
        hints: ['Air moves from higher to lower pressure.'], correct: 'Increasing volume lowers the pressure inside the lungs below atmospheric pressure, so air flows in.', retry: 'The lungs have no muscle to pull air in.', model: 'Lung pressure falls below atmospheric.'},
      {id: 've-volume', title: 'Read the spirometer trace', intro: `<p>The graph shows a spirometer trace of a person breathing at rest.</p>${spiroFig}`, prompt: 'Use the graph to find the volume of air breathed in with each breath, in cm³. (1 dm³ = 1,000 cm³)', kind: 'number', answer: 500, tolerance: 0, unitLabel: 'cm³',
        hints: ['Read the highest and lowest volumes, subtract, then convert.'], correct: '2.9 − 2.4 = 0.5 dm³ = 500 cm³.', retry: 'Subtract, then multiply by 1,000.', model: '500 cm³.'},
      {id: 've-forced', title: 'Forced expiration', intro: '<p>A person blows out a candle as hard as they can.</p>', prompt: 'Which muscles contract to force air out?', kind: 'choice',
        choices: [['int', 'Internal intercostal muscles (and abdominal muscles)'], ['ext', 'External intercostal muscles'], ['dia', 'Only the diaphragm'], ['none', 'No muscles: forced expiration is passive']], answer: 'int',
        hints: ['Resting expiration is passive; forced expiration is not.'], correct: 'Internal intercostal muscles contract, pulling the ribcage down and in.', retry: 'External intercostals contract during inspiration.', model: 'Internal intercostal muscles.'},
      {id: 've-explain', title: 'Explain inspiration', intro: `${jarFig}<p>In this model of the thorax, the balloons represent the lungs and the rubber sheet represents the diaphragm.</p>`, prompt: 'Explain how pulling the rubber sheet down makes the balloons inflate, and link this to inspiration. (3 marks)', kind: 'written',
        hints: ['Volume → pressure → air movement.'],
        criteria: marks(['Pulling the sheet down increases the volume inside the jar (like the diaphragm contracting and flattening).', 'The pressure inside falls below atmospheric pressure.', 'Air moves in, inflating the balloons, as air enters the lungs.']),
        model: 'Pulling the sheet down, like the diaphragm contracting, increases the volume inside the jar. The pressure falls below atmospheric pressure, so air moves into the balloons, just as air enters the lungs.'},
      {id: 've-model', title: 'Limits of the model', intro: '<p>The bell jar model has a rigid glass wall.</p>', prompt: 'Which feature of real breathing does the model not show?', kind: 'choice',
        choices: [['ribs', 'The ribcage moving up and out as intercostal muscles contract'], ['pressure', 'Air moving from higher to lower pressure'], ['dia', 'The diaphragm changing shape'], ['lungs', 'The lungs inflating']], answer: 'ribs',
        hints: ['Which part of the model cannot move?'], correct: 'The rigid jar cannot move like the ribcage, so the role of the intercostal muscles is missing.', retry: 'The jar wall represents the ribcage.', model: 'Movement of the ribcage.'},
      {id: 've-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “When we breathe out, the lungs push the air out using their own muscles.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Do the lungs have muscle that pushes air? What does happen?'],
        criteria: marks(['The lungs do not push air out with their own muscles.', 'At rest, expiration is passive: external intercostals and diaphragm relax and the elastic lungs recoil, reducing thorax volume.', 'Pressure rises above atmospheric so air moves out; in forced expiration the internal intercostal muscles contract.'], 'Any three.'),
        model: 'The statement is wrong. At rest, the external intercostal muscles and diaphragm relax and the stretched lungs recoil elastically, reducing the volume of the thorax. Pressure rises above atmospheric, so air moves out. Only in forced expiration do muscles, the internal intercostals, contract.'}
    ]
  });

  /* Pulmonary ventilation rate and lung disease data */
  const spiro = table('Breathing at rest and in exercise', 'Simulated spirometer data', ['Condition', 'Tidal volume / dm³', 'Breaths per minute'], [['Rest', '0.5', '12'], ['Exercise', '2.0', '30']]);
  C.add('a3', 'lungdata', {
    teaching: '<p>Tidal volume is the volume breathed in or out in each breath at rest; breathing rate is breaths per minute. Pulmonary ventilation rate = tidal volume × breathing rate (dm³ min⁻¹). A spirometer records lung volume against time. Fibrosis thickens alveolar walls (longer diffusion distance); emphysema breaks down alveolar walls (smaller surface area, less elastic recoil); asthma narrows bronchioles (less airflow). A correlation does not prove a cause.</p>',
    tasks: [
      {id: 'ld-term', title: 'Name the term', intro: '<p>A person breathes in 0.5 dm³ in each resting breath.</p>', prompt: 'What is this volume called?', kind: 'choice',
        choices: [['tidal', 'Tidal volume'], ['pv', 'Pulmonary ventilation rate'], ['rate', 'Breathing rate'], ['vital', 'Total lung volume']], answer: 'tidal',
        hints: ['It is the volume per breath at rest.'], correct: 'The volume per resting breath is the tidal volume.', retry: 'Pulmonary ventilation rate is per minute.', model: 'Tidal volume.'},
      {id: 'ld-rest', title: 'Calculate at rest', intro: spiro, prompt: 'Calculate the pulmonary ventilation rate at rest.', kind: 'number', answer: 6, tolerance: 0.001, unitLabel: 'dm³ min⁻¹',
        hints: ['Tidal volume × breathing rate.'], correct: '0.5 × 12 = 6 dm³ min⁻¹.', retry: 'Multiply tidal volume by breaths per minute.', model: '6 dm³ min⁻¹.'},
      {id: 'ld-times', title: 'Compare with exercise', intro: spiro, prompt: 'How many times greater is pulmonary ventilation rate during exercise than at rest?', kind: 'number', answer: 10, tolerance: 0.001, unitLabel: 'times',
        hints: ['Exercise: 2.0 × 30.'], correct: '2.0 × 30 = 60 dm³ min⁻¹; ⟦60|6⟧ = 10 times.', retry: 'Calculate the exercise value first.', model: '10 times.'},
      {id: 'ld-disease', title: 'Match the disease', intro: '<p>A patient’s alveolar walls have broken down, leaving fewer, larger air spaces. Their lungs also recoil less well.</p>', prompt: 'Which disease is this, and how does it affect gas exchange?', kind: 'choice',
        choices: [['emph', 'Emphysema; smaller surface area for gas exchange'], ['fib', 'Fibrosis; longer diffusion distance'], ['asth', 'Asthma; narrower bronchioles'], ['none', 'No disease; larger spaces improve gas exchange']], answer: 'emph',
        hints: ['Which disease breaks down alveolar walls?'], correct: 'Emphysema destroys alveolar walls, reducing the surface area and elastic recoil.', retry: 'Fibrosis thickens walls; asthma narrows airways.', model: 'Emphysema; smaller surface area.'},
      {id: 'ld-fibrosis', title: 'Explain fibrosis', intro: '<p>People with pulmonary fibrosis are often breathless even at rest, and breathe faster.</p>', prompt: 'Explain why. (3 marks)', kind: 'written',
        hints: ['What does fibrosis do to the alveolar walls?'],
        criteria: marks(['Scar tissue thickens the alveolar walls, increasing the diffusion distance.', 'So oxygen diffuses into the blood more slowly / less oxygen reaches the blood.', 'Breathing faster increases ventilation to try to keep enough oxygen entering / fibrosis also makes lungs less elastic, reducing the volume per breath.']),
        model: 'Fibrosis thickens the alveolar walls with scar tissue, increasing the diffusion distance, so less oxygen diffuses into the blood. The lungs are also stiffer, so each breath is smaller. Breathing faster increases ventilation to compensate.'},
      {id: 'ld-asthma', title: 'Asthma and air flow', intro: '<p>During an asthma attack, the volume a patient can breathe out in the first second falls from 3.6 dm³ to 2.7 dm³.</p>', prompt: 'Calculate the percentage decrease.', kind: 'number', answer: 25, tolerance: 0.05, unitLabel: '%',
        hints: ['⟦3.6 − 2.7|3.6⟧ × 100.'], correct: '⟦0.9|3.6⟧ × 100% = 25%.', retry: 'Divide the decrease by the original value.', model: '25%.'},
      {id: 'ld-evaluate', title: 'Evaluate the evidence', intro: `<p>A study compared the number of cigarettes smoked per day with the death rate from lung cancer.</p>${table('Smoking and lung cancer', 'Deaths from lung cancer per 100,000 people per year (simulated)', ['Cigarettes per day', 'Deaths'], [['0', '10'], ['1–14', '80'], ['15–24', '140'], ['25 or more', '230']])}`, prompt: 'A student concludes: “Smoking causes lung cancer.” Evaluate this conclusion using only these data. (3 marks)', kind: 'written',
        hints: ['What do the data show, and what can they not show alone?'],
        criteria: marks(['For: a positive correlation: death rate rises with cigarettes per day (10 to 230).', 'A correlation alone does not prove cause; other factors (e.g. air pollution, occupation, age) may be involved / were not controlled.', 'The table does not give the number of people in each group, so it is not known whether each death rate is representative; other studies (or a mechanism) would be needed to support cause.'], 'Any three.'),
        model: 'There is a strong positive correlation: deaths rise from 10 to 230 per 100,000 as smoking increases. But on their own these data cannot show cause, as other factors such as pollution or occupation were not controlled, and the table does not give the number of people in each group, so each death rate may not be representative. Other studies and a known mechanism would be needed.'}
    ]
  });

  /* Digestion */
  C.add('a3', 'digestion', {
    teaching: '<p>Digestion is hydrolysis of large molecules into smaller ones that can be absorbed. Amylases (salivary glands and pancreas) hydrolyse starch to maltose; membrane-bound disaccharidases (maltase, sucrase, lactase) on the ileum epithelium hydrolyse disaccharides to monosaccharides. Bile salts emulsify lipids into droplets, increasing the surface area for lipase, which hydrolyses ester bonds giving monoglycerides and fatty acids. Endopeptidases hydrolyse peptide bonds inside polypeptides, exopeptidases at the ends, and membrane-bound dipeptidases hydrolyse dipeptides into amino acids.</p>',
    tasks: [
      {id: 'dg-starch', title: 'Digesting starch', intro: '<p>Bread contains starch.</p>', prompt: 'Which enzymes complete the digestion of starch to glucose, in order?', kind: 'choice',
        choices: [['right', 'Amylase, then membrane-bound maltase'], ['lip', 'Lipase, then maltase'], ['pep', 'Endopeptidase, then exopeptidase'], ['mal', 'Maltase, then amylase']], answer: 'right',
        hints: ['Starch → maltose → glucose.'], correct: 'Amylase hydrolyses starch to maltose; maltase on the ileum epithelium hydrolyses maltose to glucose.', retry: 'Lipase and peptidases act on lipids and proteins.', model: 'Amylase then maltase.'},
      {id: 'dg-endo', title: 'Endo- and exopeptidases', intro: '<p>A polypeptide has 30 amino acids.</p>', prompt: 'Why does an endopeptidase speed up digestion by exopeptidases?', kind: 'choice',
        choices: [['ends', 'It cuts inside the chain, making more ends for exopeptidases to act on'], ['all', 'It hydrolyses all the peptide bonds itself'], ['ester', 'It hydrolyses ester bonds'], ['dip', 'It joins dipeptides together']], answer: 'ends',
        hints: ['Exopeptidases act only at the ends.'], correct: 'Endopeptidases hydrolyse bonds inside the chain, producing many shorter pieces with more ends for exopeptidases.', retry: 'Exopeptidases need chain ends.', model: 'More ends for exopeptidases.'},
      {id: 'dg-bile', title: 'Emulsification', intro: '<p>A 1 cm diameter fat droplet has a surface area of 3.14 cm². Bile salts break it into droplets with a total surface area of 314 cm².</p>', prompt: 'By what factor has the surface area increased?', kind: 'number', answer: 100, tolerance: 0, unitLabel: 'times',
        hints: ['⟦314|3.14⟧.'], correct: '⟦314|3.14⟧ = 100 times larger.', retry: 'Divide the new area by the old area.', model: '100 times.'},
      {id: 'dg-explain', title: 'Why bile helps', intro: '<p>People whose bile duct is blocked digest fats slowly.</p>', prompt: 'Explain why. (2 marks)', kind: 'written',
        hints: ['What do bile salts do, and what does lipase need?'],
        criteria: marks(['Without bile salts, lipids are not emulsified into small droplets.', 'So there is a smaller surface area for lipase to act on / hydrolyse ester bonds, so digestion is slower.']),
        model: 'Bile salts emulsify fats into small droplets. Without them, the fat stays in large droplets with a small surface area, so lipase hydrolyses the ester bonds much more slowly.'},
      {id: 'dg-lactase', title: 'A membrane-bound enzyme', intro: '<p>Lactase is a membrane-bound enzyme on the epithelial cells of the ileum.</p>', prompt: 'Explain why having lactase bound to the cell-surface membrane is an advantage. (2 marks)', kind: 'written',
        hints: ['Where are the products released?'],
        criteria: marks(['Lactose is hydrolysed right next to the cell surface.', 'So the glucose and galactose are produced close to where they are absorbed / short diffusion distance, and the enzyme is not lost with the gut contents.']),
        model: 'The enzyme hydrolyses lactose at the cell surface, so glucose and galactose are produced right where they can be absorbed, and the enzyme stays in place instead of being carried away.'},
      {id: 'dg-products', title: 'Products of digestion', intro: '<p>A meal contains starch, a triglyceride and a protein.</p>', prompt: 'Which list gives the final products of digestion that are absorbed?', kind: 'choice',
        choices: [['right', 'Glucose; monoglycerides and fatty acids; amino acids'], ['glyc', 'Maltose; glycerol only; dipeptides'], ['poly', 'Starch; triglycerides; polypeptides'], ['mix', 'Glucose; amino acids; nucleotides']], answer: 'right',
        hints: ['Lipase gives monoglycerides and fatty acids.'], correct: 'Glucose from starch, monoglycerides and fatty acids from triglyceride, and amino acids from protein.', retry: 'Maltose and dipeptides are hydrolysed further.', model: 'Glucose; monoglycerides and fatty acids; amino acids.'},
      {id: 'dg-evaluate', title: 'Evaluate the claim', intro: `<p>A student mixed starch with saliva and tested samples with iodine (simulated).</p>${table('Starch digestion by saliva', 'Time for iodine to stop turning blue-black', ['Saliva', 'Time / s'], [['Fresh', '90'], ['Boiled', 'Still blue-black at 600']])}`, prompt: 'The student concludes: “Saliva contains amylase, which digests starch.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['What does boiling do, and what does iodine test for?'],
        criteria: marks(['For: fresh saliva removed starch in 90 s, but boiled saliva did not, so a heat-sensitive substance (an enzyme) is responsible.', 'Iodine only shows starch disappeared; it does not show which enzyme or that maltose was produced.', 'A Benedict’s test for reducing sugar / repeats would strengthen the conclusion.'], 'Any three.'),
        model: 'Fresh saliva removed the starch in 90 s but boiled saliva did not, which suggests a heat-sensitive enzyme. However, iodine only shows that starch disappeared; it does not identify amylase or show maltose was made. Testing for reducing sugar and repeating would strengthen the conclusion.'}
    ]
  });

  /* The mammalian circulatory system */
  C.add('a3', 'circulation', {
    teaching: '<p>Mammals have a closed, double circulation: blood passes through the heart twice per circuit, once to the lungs (pulmonary) and once to the body (systemic). Returning blood to the heart after the lungs allows it to be pumped to the body at high pressure. The septum separates the ventricles. Know the vena cava, aorta, pulmonary artery and vein, and renal artery and vein. Coronary arteries supply heart muscle; a blockage can cause a myocardial infarction.</p>',
    tasks: [
      {id: 'ci-vessel', title: 'Name the vessel', intro: '<p>Blood leaves the right ventricle to go to the lungs.</p>', prompt: 'Which vessel carries it?', kind: 'choice',
        choices: [['pa', 'Pulmonary artery'], ['pv', 'Pulmonary vein'], ['ao', 'Aorta'], ['vc', 'Vena cava']], answer: 'pa',
        hints: ['Arteries carry blood away from the heart.'], correct: 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.', retry: 'The pulmonary vein returns blood to the heart.', model: 'Pulmonary artery.'},
      {id: 'ci-route', title: 'Route of a red blood cell', intro: '<p>A red blood cell starts in the vena cava.</p>', prompt: 'Which route takes it to the kidney?', kind: 'choice',
        choices: [['right', 'Right side of heart → pulmonary artery → lungs → pulmonary vein → left side → aorta → renal artery'], ['w1', 'Right side of heart → aorta → renal artery'], ['w2', 'Left side of heart → pulmonary artery → renal vein'], ['w3', 'Pulmonary vein → lungs → aorta → renal vein']], answer: 'right',
        hints: ['In a double circulation, blood goes to the lungs before the body.'], correct: 'Blood goes through the right side to the lungs, back to the left side, then out of the aorta to the renal artery.', retry: 'The renal artery carries blood to the kidney.', model: 'Through the lungs, then aorta → renal artery.'},
      {id: 'ci-count', title: 'Passes through the heart', intro: '<p>A red blood cell travels from the kidney back to the kidney once.</p>', prompt: 'How many times does it pass through the heart?', kind: 'number', answer: 2, tolerance: 0, unitLabel: 'times',
        hints: ['Double circulation.'], correct: 'Twice: once for the pulmonary circuit and once for the systemic circuit.', retry: 'It goes to the lungs and back before reaching the body.', model: '2.'},
      {id: 'ci-why', title: 'Why a double circulation?', intro: '<p>Fish have a single circulation: blood goes from the heart to the gills, then straight on to the body.</p>', prompt: 'Explain the advantage of a double circulation for a mammal. (2 marks)', kind: 'written',
        hints: ['What happens to pressure in the lung capillaries?'],
        criteria: marks(['Blood loses pressure passing through the lung capillaries.', 'Returning to the heart lets it be pumped to the body at high pressure, so oxygen is delivered quickly to tissues with a high metabolic rate.']),
        model: 'Blood loses pressure going through the lung capillaries. In a double circulation it returns to the heart to be pumped again, so it reaches the body at high pressure and delivers oxygen quickly, which mammals need for their high metabolic rate.'},
      {id: 'ci-hole', title: 'A hole in the septum', intro: '<p>A baby has a hole between the left and right ventricles. Pressure in the left ventricle is higher.</p>', prompt: 'Which way will blood flow through the hole?', kind: 'choice',
        choices: [['ltor', 'From the left ventricle to the right ventricle'], ['rtol', 'From the right ventricle to the left ventricle'], ['none', 'No blood flows'], ['both', 'Equally in both directions']], answer: 'ltor',
        hints: ['Blood flows from higher to lower pressure.'], correct: 'Blood flows from the higher-pressure left ventricle to the right ventricle.', retry: 'Which side has the higher pressure?', model: 'Left to right.'},
      {id: 'ci-coronary', title: 'Coronary arteries', intro: '<p>A blood clot blocks a branch of a coronary artery.</p>', prompt: 'Explain why this can cause a myocardial infarction. (2 marks)', kind: 'written',
        hints: ['What do coronary arteries supply?'],
        criteria: marks(['Coronary arteries supply heart muscle with oxygenated blood / oxygen and glucose.', 'Without oxygen, the muscle cannot respire aerobically, so the cells die (heart attack).']),
        model: 'The coronary arteries supply the heart muscle with oxygenated blood. If one is blocked, part of the muscle gets no oxygen, cannot respire aerobically and dies: a myocardial infarction.'},
      {id: 'ci-evaluate', title: 'Evaluate the claim', intro: `${table('Blood flow to organs', 'Blood flow / cm³ per minute (simulated)', ['Organ', 'Rest', 'Exercise'], [['Muscles', '1,000', '12,500'], ['Kidneys', '1,100', '600'], ['Brain', '750', '750']])}`, prompt: 'A student concludes: “During exercise, the heart pumps less blood to every organ except the muscles.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Check each organ.'],
        criteria: marks(['For: kidney blood flow falls (1,100 to 600).', 'Against: brain blood flow stays the same (750), so not every other organ gets less.', 'Only three organs shown / simulated / one person, so “every organ” cannot be supported.'], 'Any three.'),
        model: 'Kidney blood flow does fall, from 1,100 to 600 cm³ per minute. But brain blood flow stays at 750, so not every other organ gets less, and only three organs are shown. The conclusion is not supported.'}
    ]
  });

  /* The heart and the cardiac cycle */
  const pressFig = (id) => C.graph(id, 'Graph of pressure against time for one cardiac cycle of 0.8 s in the left side of the heart. Aorta pressure stays between about 10 and 16 kPa. Left ventricle pressure is near zero until about 0.12 s, rises above aorta pressure at about 0.19 s, peaks at 16 kPa at 0.30 s, falls below aorta pressure at about 0.39 s and is near zero from 0.50 s. Left atrium pressure stays below 1.5 kPa, with a small peak of 1.2 kPa at 0.10 s.', {
    x: {label: 'Time / s', min: 0, max: 0.8, step: 0.1, fmt: v => v.toFixed(1)}, y: {label: 'Pressure / kPa', min: 0, max: 18, step: 2},
    series: [
      {name: 'aorta', points: [[0, 10.6], [0.05, 10.4], [0.1, 10.2], [0.15, 10.1], [0.2, 10.8], [0.25, 13.4], [0.3, 15.2], [0.35, 15.0], [0.4, 12.6], [0.45, 12.0], [0.5, 11.6], [0.55, 11.4], [0.6, 11.2], [0.7, 10.9], [0.8, 10.6]], colour: '#c8553d', marks: false, labelAt: [0.62, 12.4]},
      {name: 'left ventricle', points: [[0, 0.4], [0.05, 0.9], [0.1, 1.1], [0.15, 5], [0.2, 11], [0.25, 14.6], [0.3, 16], [0.35, 15.8], [0.4, 12], [0.45, 5], [0.5, 0.5], [0.55, 0.4], [0.6, 0.4], [0.7, 0.4], [0.8, 0.4]], colour: '#3b6fb6', marks: false, labelAt: [0.33, 16.9]},
      {name: 'left atrium', points: [[0, 0.5], [0.05, 1.0], [0.1, 1.2], [0.15, 0.6], [0.2, 0.3], [0.25, 0.3], [0.3, 0.4], [0.35, 0.5], [0.4, 0.6], [0.45, 0.7], [0.5, 0.8], [0.55, 0.7], [0.6, 0.6], [0.7, 0.5], [0.8, 0.5]], colour: '#4d7a1f', dash: true, marks: false, labelAt: [0.56, 1.9]}
    ]}, 'Simulated data.');
  C.add('a3', 'heart', {
    teaching: '<p>The heart has two atria and two ventricles. Atrioventricular valves lie between atria and ventricles; semi-lunar valves lie at the bases of the aorta and pulmonary artery. Valves open when pressure behind them is higher and close when pressure in front is higher, keeping flow one way. Cardiac cycle: atrial systole; ventricular systole (atrioventricular valves close, semi-lunar valves open); diastole (semi-lunar valves close, chambers fill). Cardiac output = stroke volume × heart rate.</p>',
    tasks: [
      {id: 'he-valve', title: 'Which valve?', intro: '<p>The ventricles contract and pressure in the left ventricle rises above pressure in the left atrium.</p>', prompt: 'What happens to the left atrioventricular valve?', kind: 'choice',
        choices: [['close', 'It closes'], ['open', 'It opens'], ['none', 'It stays as it was'], ['semi', 'It becomes a semi-lunar valve']], answer: 'close',
        hints: ['Pressure in front of the valve is now higher.'], correct: 'Higher pressure in the ventricle pushes the atrioventricular valve shut, stopping backflow into the atrium.', retry: 'Valves close when pressure in front is higher.', model: 'It closes.'},
      {id: 'he-read', title: 'Read the graph', intro: `<p>The graph shows pressure changes in the left side of the heart during one cardiac cycle.</p>${pressFig('he-fig')}`, prompt: 'Between which times is the semi-lunar valve into the aorta open?', kind: 'choice',
        choices: [['30', 'About 0.19 s to 0.39 s'], ['05', '0.00 s to 0.10 s'], ['50', 'About 0.40 s to 0.80 s'], ['15', 'About 0.12 s to 0.19 s']], answer: '30',
        hints: ['It is open only when ventricle pressure is higher than aorta pressure.'], correct: 'The left ventricle line is above the aorta line from about 0.19 s to 0.39 s, so the semi-lunar valve is open then.', retry: 'Find where the left ventricle line is above the aorta line.', model: 'About 0.19 s to 0.39 s.'},
      {id: 'he-output', title: 'Cardiac output', intro: '<p>An athlete at rest has a heart rate of 50 beats per minute and a stroke volume of 100 cm³.</p>', prompt: 'Calculate the cardiac output in dm³ per minute.', kind: 'number', answer: 5, tolerance: 0.001, unitLabel: 'dm³ min⁻¹',
        hints: ['50 × 100 cm³, then ÷ 1,000.'], correct: '50 × 100 = 5,000 cm³ = 5 dm³ per minute.', retry: 'Multiply, then convert cm³ to dm³.', model: '5 dm³ min⁻¹.'},
      {id: 'he-rate', title: 'Heart rate from the graph', intro: `<p>The graph shows pressure changes in the left side of the heart during one complete cardiac cycle.</p>${pressFig('he-fig-rate')}`, prompt: 'Calculate the heart rate in beats per minute.', kind: 'number', answer: 75, tolerance: 0, unitLabel: 'beats per minute',
        hints: ['⟦60|0.8⟧.'], correct: '⟦60|0.8⟧ = 75 beats per minute.', retry: 'How many 0.8 s cycles fit in 60 s?', model: '75 beats per minute.'},
      {id: 'he-backflow', title: 'Explain the valves', intro: `<p>The graph shows pressure changes in the left side of the heart during one cardiac cycle.</p>${pressFig('he-fig-back')}`, prompt: 'Use the graph to explain how the valves keep blood flowing in one direction at 0.50 s. (3 marks)', kind: 'written',
        hints: ['Compare atrium with ventricle, and ventricle with aorta.'],
        criteria: marks(['Atrium pressure is higher than ventricle pressure, so the atrioventricular valve is open and the ventricle fills.', 'Aorta pressure (about 11.6 kPa) is much higher than ventricle pressure, so the semi-lunar valve is closed.', 'So blood cannot flow back from the aorta into the ventricle.']),
        model: 'At 0.50 s, atrium pressure (about 0.8 kPa) is higher than ventricle pressure (about 0.5 kPa), so the atrioventricular valve is open and blood fills the ventricle. Aorta pressure (about 11.6 kPa) is much higher than ventricle pressure, so the semi-lunar valve is closed and blood cannot flow back.'},
      {id: 'he-wall', title: 'Thicker wall', intro: '<p>The wall of the left ventricle is about three times thicker than the wall of the right ventricle.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['body', 'It pumps blood all round the body at higher pressure; the right pumps only to the lungs'], ['more', 'It pumps a larger volume of blood per beat'], ['oxy', 'It carries oxygenated blood, which is heavier'], ['valves', 'It has more valves']], answer: 'body',
        hints: ['Where does each ventricle send blood?'], correct: 'The left ventricle generates higher pressure to pump blood through the whole systemic circulation.', retry: 'Both ventricles pump the same volume per beat.', model: 'Higher pressure for the systemic circulation.'},
      {id: 'he-evaluate', title: 'Evaluate the claim', intro: '<p>Athlete A: resting heart rate 50 beats per minute, stroke volume 100 cm³. Person B: resting heart rate 75 beats per minute, stroke volume 70 cm³.</p>', prompt: 'A student says: “Person B’s heart pumps more blood at rest, because their heart beats faster.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Calculate both cardiac outputs.'],
        criteria: marks(['A: 50 × 100 = 5,000 cm³ (5.0 dm³) per minute.', 'B: 75 × 70 = 5,250 cm³ (5.25 dm³) per minute, so B does pump slightly more.', 'But the reason is not heart rate alone; cardiac output depends on stroke volume too, and the difference is small / single readings.'], 'Any three.'),
        model: 'A pumps 50 × 100 = 5,000 cm³ per minute and B pumps 75 × 70 = 5,250 cm³ per minute, so B does pump slightly more. But this is not simply because B’s heart beats faster: cardiac output also depends on stroke volume, which is larger in A. The difference is small and these are single readings.'}
    ]
  });

  /* Blood vessels and tissue fluid */
  C.add('a3', 'vessels', {
    teaching: '<p>Arteries have thick walls with muscle and elastic tissue, a narrow lumen and smooth endothelium; elastic tissue stretches and recoils, maintaining pressure. Arterioles contract or relax to control blood flow. Veins have thin walls, a wide lumen and valves; pressure is low. Capillaries have an endothelium one cell thick and are numerous. Tissue fluid forms when hydrostatic pressure at the arteriole end forces water and small solutes out; plasma proteins stay in the blood. In the simplified model, water re-enters at the venule end by osmosis. The lymphatic system returns excess tissue fluid to the blood.</p>',
    tasks: [
      {id: 've2-vein', title: 'Identify the vessel', intro: '<p>A blood vessel has a thin wall, a wide lumen and valves.</p>', prompt: 'What type of vessel is it?', kind: 'choice',
        choices: [['vein', 'A vein'], ['artery', 'An artery'], ['cap', 'A capillary'], ['arteriole', 'An arteriole']], answer: 'vein',
        hints: ['Which vessel carries low-pressure blood and has valves?'], correct: 'Veins have thin walls, wide lumens and valves to stop backflow at low pressure.', retry: 'Arteries have thick, muscular, elastic walls.', model: 'A vein.'},
      {id: 've2-elastic', title: 'Elastic tissue', intro: '<p>The aorta stretches when the left ventricle contracts and recoils when it relaxes.</p>', prompt: 'Explain how this helps blood flow. (2 marks)', kind: 'written',
        hints: ['What happens to pressure during recoil?'],
        criteria: marks(['Elastic tissue stretches during ventricular systole and recoils during diastole.', 'Recoil keeps the pressure high / pushes blood on, smoothing the flow.']),
        model: 'When the ventricle contracts, the elastic tissue in the aorta stretches. As the ventricle relaxes, it recoils, pushing blood on and keeping the pressure high, so flow is smoother.'},
      {id: 've2-pressure', title: 'Net movement of fluid', intro: '<p>At the arteriole end of a capillary, hydrostatic pressure is 4.3 kPa outwards and the effect of plasma proteins (osmosis) draws water in at 3.3 kPa.</p>', prompt: 'What is the net pressure forcing fluid out, in kPa?', kind: 'number', answer: 1, tolerance: 0.001, unitLabel: 'kPa',
        hints: ['4.3 − 3.3.'], correct: '4.3 − 3.3 = 1.0 kPa outwards, so tissue fluid forms.', retry: 'Subtract the inward value from the outward value.', model: '1.0 kPa.'},
      {id: 've2-protein', title: 'Plasma proteins', intro: '<p>Tissue fluid contains glucose, ions and water, but almost no plasma proteins.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['large', 'Plasma proteins are too large to be forced out through the capillary walls'], ['used', 'Cells use all the proteins'], ['lymph', 'The lymph removes them instantly'], ['active', 'Proteins are actively pumped back']], answer: 'large',
        hints: ['Which substances are forced out?'], correct: 'Only water and small solutes are forced out; plasma proteins are too large and stay in the blood.', retry: 'Think about molecule size.', model: 'Proteins are too large to leave.'},
      {id: 've2-oedema', title: 'Swollen ankles', intro: '<p>A person with high blood pressure develops swollen ankles caused by extra tissue fluid (oedema).</p>', prompt: 'Explain why high blood pressure can cause tissue fluid to build up. (3 marks)', kind: 'written',
        hints: ['Think about hydrostatic pressure at both ends of the capillary.'],
        criteria: marks(['Higher hydrostatic pressure at the arteriole end forces more fluid out.', 'Hydrostatic pressure at the venule end is also higher, so less water returns by osmosis.', 'The lymphatic system cannot remove the extra fluid fast enough, so it accumulates.']),
        model: 'High blood pressure raises hydrostatic pressure in capillaries, forcing more fluid out at the arteriole end and allowing less to return by osmosis at the venule end. The lymphatic system cannot remove the excess fast enough, so tissue fluid builds up.'},
      {id: 've2-flow', title: 'Arterioles in exercise', intro: '<p>During exercise, muscle in the walls of arterioles supplying the skeletal muscles relaxes.</p>', prompt: 'What is the effect?', kind: 'choice',
        choices: [['more', 'The arterioles widen, so more blood flows to the skeletal muscles'], ['less', 'The arterioles narrow, so less blood flows to the muscles'], ['same', 'Blood flow does not change'], ['veins', 'Blood is diverted into veins']], answer: 'more',
        hints: ['Relaxed muscle in the wall widens the lumen.'], correct: 'Relaxation widens the arterioles, increasing blood flow to the muscles.', retry: 'Contraction narrows the lumen.', model: 'More blood flows to the muscles.'},
      {id: 've2-evaluate', title: 'Evaluate the model', intro: '<p>A textbook model says tissue fluid forms at the arteriole end of every capillary and is reabsorbed by osmosis at the venule end.</p>', prompt: 'Evaluate this model. (3 marks)', kind: 'written',
        hints: ['What does it explain well? What does it leave out?'],
        criteria: marks(['For: it explains why fluid leaves at higher hydrostatic pressure and why plasma proteins draw water back.', 'Against: not all fluid is reabsorbed; the excess is returned by the lymphatic system, which the model omits.', 'It is simplified: pressures vary between capillaries and over time / not every capillary reabsorbs at its venule end.'], 'Any three.'),
        model: 'The model explains why fluid leaves where hydrostatic pressure is high and why plasma proteins draw water back. But not all the fluid returns this way: the excess is returned by the lymphatic system, which the model leaves out, and pressures vary between capillaries, so it is a simplification.'}
    ]
  });

  /* Cardiovascular disease: risk factors and data */
  const cvdData = table('Blood pressure and heart disease', 'Cases of coronary heart disease per 1,000 people over 10 years (simulated)', ['Systolic blood pressure / mmHg', 'Cases'], [['Below 120', '20'], ['120–139', '35'], ['140–159', '60'], ['160 or above', '95']]);
  C.add('a3', 'cvd', {
    teaching: '<p>Risk factors for cardiovascular disease include smoking, high blood pressure, high blood cholesterol, lack of exercise, obesity, diets high in salt or saturated fat, and genetic factors. A correlation shows two variables change together; it does not show cause, because other factors may be involved. Evaluate evidence using sample size, how representative the sample is, whether other variables were controlled and whether studies agree.</p>',
    tasks: [
      {id: 'cv-factor', title: 'Spot the risk factor', intro: '<p>A doctor reviews a patient’s lifestyle.</p>', prompt: 'Which is a risk factor for cardiovascular disease?', kind: 'choice',
        choices: [['smoke', 'Smoking'], ['fibre', 'Eating a high-fibre diet'], ['exercise', 'Regular exercise'], ['low', 'Low blood pressure']], answer: 'smoke',
        hints: ['Which one increases risk?'], correct: 'Smoking is a risk factor; the others are not.', retry: 'Regular exercise lowers risk.', model: 'Smoking.'},
      {id: 'cv-ratio', title: 'Compare the groups', intro: cvdData, prompt: 'How many times more cases are there in the highest blood pressure group than in the lowest?', kind: 'number', answer: 4.75, tolerance: 0.005, unitLabel: 'times',
        hints: ['⟦95|20⟧.'], correct: '⟦95|20⟧ = 4.75 times.', retry: 'Divide the highest group by the lowest group.', model: '4.75 times.'},
      {id: 'cv-correlation', title: 'Describe the pattern', intro: cvdData, prompt: 'What do the data show?', kind: 'choice',
        choices: [['pos', 'A positive correlation between blood pressure and cases of heart disease'], ['cause', 'High blood pressure causes heart disease'], ['neg', 'A negative correlation'], ['none', 'No relationship']], answer: 'pos',
        hints: ['Correlation is not the same as cause.'], correct: 'As blood pressure increases, cases increase: a positive correlation. The data alone do not show cause.', retry: 'A table of two variables shows a correlation, not a cause.', model: 'A positive correlation.'},
      {id: 'cv-percent', title: 'Risk in percentage terms', intro: cvdData, prompt: 'What percentage of people in the 140–159 mmHg group developed coronary heart disease over 10 years?', kind: 'number', answer: 6, tolerance: 0.001, unitLabel: '%',
        hints: ['60 out of 1,000.'], correct: '⟦60|1,000⟧ × 100% = 6%.', retry: 'Divide by 1,000 and multiply by 100.', model: '6%.'},
      {id: 'cv-confound', title: 'Other factors', intro: '<p>People with high blood pressure are also more likely to be older and to smoke.</p>', prompt: 'Explain why this makes it harder to conclude that high blood pressure causes heart disease. (2 marks)', kind: 'written',
        hints: ['What else could explain the extra cases?'],
        criteria: marks(['Age and smoking are also risk factors / could cause the extra cases.', 'They were not controlled, so the effect of blood pressure alone cannot be separated.']),
        model: 'Age and smoking are risk factors themselves. Unless they are controlled for, the extra cases in the high blood pressure groups could be partly due to them, so the effect of blood pressure alone cannot be separated.'},
      {id: 'cv-design', title: 'Improve the study', intro: '<p>The study above was carried out in one town.</p>', prompt: 'Which change would most improve how far the results can be generalised?', kind: 'choice',
        choices: [['repr', 'Study a large sample from many places, ages and backgrounds'], ['fewer', 'Study fewer people more closely'], ['same', 'Repeat the study in the same town'], ['bp', 'Only study people with high blood pressure']], answer: 'repr',
        hints: ['Is one town representative?'], correct: 'A large, representative sample makes it more likely the results apply to the whole population.', retry: 'Repeating in one town does not make it more representative.', model: 'A large, representative sample.'},
      {id: 'cv-evaluate', title: 'Evaluate the advice', intro: `${cvdData}<p>In a separate trial, 2,000 people with high blood pressure were randomly given a blood-pressure drug or a placebo. After five years, heart disease cases were 25% lower in the drug group.</p>`, prompt: 'A doctor says: “The evidence shows that lowering blood pressure reduces heart disease.” Evaluate this statement. (4 marks)', kind: 'written',
        hints: ['Compare what each type of study can show.'],
        criteria: marks(['The table shows a positive correlation only, which alone cannot show cause.', 'The randomised placebo-controlled trial controls other factors, so it supports a causal effect of lowering blood pressure.', 'The two types of evidence agree, which strengthens the statement.', 'Limitations: only one trial / one drug / 5 years; it may not apply to everyone.'], 'Any four.'),
        model: 'The table alone shows only a correlation. But the randomised, placebo-controlled trial controls other factors, so the 25% fall supports a causal effect of lowering blood pressure, and the two types of evidence agree. It is still one trial of one drug over five years, so it may not apply to everyone.'}
    ]
  });
})();
