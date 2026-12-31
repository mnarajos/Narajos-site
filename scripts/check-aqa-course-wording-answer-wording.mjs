// Verify course-specific dictionary splits and the exact saved-card moves.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const entries=JSON.parse(read('public/dictionary/data.json')).entries;
const app=read('public/dictionary/app.js'),pictures=read('public/assets/keyword-pictures.js'),engine=read('public/assets/vocabulary-engine.js');
const row=id=>{const found=entries.filter(e=>e.id===id);assert.equal(found.length,1,id+' unique');return found[0]};
const expectedDefinitions={
  "SCI-0188": "A difference in concentration between two places.",
  "SCI-0869": "An undifferentiated cell that can divide and develop into specialised cell types.",
  "SCI-0376": "The number of waves passing a point each second.",
  "SCI-0043": "The maximum displacement of a point on a wave from its undisturbed position.",
  "SCI-0976": "The force on an object due to gravity.",
  "SCI-0797": "The single force that has the same effect as all the forces acting on an object together.",
  "SCI-0185": "A substance containing two or more elements chemically combined in fixed proportions.",
  "SCI-0127": "A substance that increases the rate of a reaction without being used up.",
  "SCI-0848": "The energy needed to raise the temperature of 1 kg of a substance by 1 °C.",
  "SCI-0263": "A reaction where a more reactive element takes the place of a less reactive element in a compound.",
  "SCI-0698": "How close repeated results are to each other.",
  "SCI-0740": "The largest value minus the smallest value.",
  "SCI-0015": "The minimum amount of energy that particles must have to react.",
  "SCI-0317": "The relative energy of reactants or products, shown by the height of the line on a reaction profile.",
  "SCI-0999": "A sugar formed by the condensation of two monosaccharides.",
  "SCI-1001": "The bond formed by a condensation reaction between two monosaccharides.",
  "SCI-1013": "A lipid formed by the condensation of one glycerol molecule and three fatty acid molecules.",
  "SCI-1104": "Two amino acids joined by a peptide bond, which forms in a condensation reaction.",
  "SCI-1040": "A non-coding base sequence within a gene. Introns separate the exons.",
  "SCI-1042": "The number of different species in a community.",
  "SCI-1039": "A value that describes the relationship between the number of species in a community and the number of individuals in each species.",
  "SCI-1087": "The change in the species in a community over time, as some species change the environment so that it suits others better.",
  "SCI-0220": "A number from −1 to +1 that shows the direction and strength of a correlation between two variables.",
  "SCI-0543": "Describes rock that has been changed by heat, pressure or both, without melting.",
  "SCI-0474": "A charged particle formed when an atom or group of atoms gains or loses electrons.",
  "SCI-1002": "A reaction in which a molecule of water is used to break a chemical bond.",
  "SCI-1031": "The share of the total pressure contributed by one gas in a mixture.",
  "SCI-0886": "The substance an enzyme binds and acts on in a reaction.",
  "SCI-0253": "The net movement of particles from higher to lower concentration due to their random motion.",
  "SCI-0134": "The sequence in which a cell grows, copies its DNA and divides.",
  "SCI-0727": "A frame used to sample organisms and estimate their abundance or distribution."
};
for(const [id,definition] of Object.entries(expectedDefinitions)) assert.equal(row(id).definition,definition,id+' reviewed definition');
const moves=[
 ['SCI-0686','alevel-biology','SCI-1168'],['SCI-0092','gcse','SCI-1169'],
 ['SCI-0430','alevel-biology','SCI-1170'],['SCI-0394','alevel-biology','SCI-1171'],
 ['SCI-0666','alevel-biology','SCI-1172'],['SCI-0688','alevel-biology','SCI-1173'],
 ['SCI-0897','gcse','SCI-1174'],['SCI-0897','alevel-chemistry','SCI-1174'],
 ['SCI-0897','alevel-biology','SCI-1174'],['SCI-0561','alevel-biology','SCI-1175'],
 ['SCI-0622','gcse','SCI-1177'],['SCI-0622','ks3','SCI-1177'],
 ['SCI-0670','gcse','SCI-1178'],['SCI-0670','ks3','SCI-1178'],
 ['SCI-0057','aaq','SCI-1179'],['SCI-0015','alevel-chemistry','SCI-1180'],
 ['SCI-0214','gcse','SCI-1181'],
 ['SCI-0548','alevel-biology','SCI-1182'],['SCI-0802','alevel-biology','SCI-1183'],
 ['SCI-0269','alevel-biology','SCI-1184'],['SCI-0057','alevel-biology','SCI-1185'],
 ['SCI-1159','alevel-biology','SCI-1186'],['SCI-0179','alevel-biology','SCI-1187'],['SCI-0388','gcse','SCI-1188'],['SCI-0890','gcse','SCI-1189'],['SCI-0678','alevel-biology','SCI-1190'],['SCI-0157','alevel-biology','SCI-1191'],['SCI-0716','alevel-biology','SCI-1192'],['SCI-0720','alevel-biology','SCI-1193'],['SCI-0846','gcse','SCI-1194'],['SCI-0940','alevel-biology','SCI-1195'],['SCI-0513','alevel-biology','SCI-1196'],['SCI-0827','alevel-biology','SCI-1197'],['SCI-0507','alevel-biology','SCI-1198'],['SCI-0542','gcse','SCI-1199'],
];
for(const [from,course,to] of moves){assert(!row(from).courses.includes(course),from+' no longer supplies '+course);assert(row(to).courses.includes(course),to+' supplies '+course);assert(app.includes(`'${from}|${course}': '${to}'`),from+' saved-card move');assert.equal(row(from).term,row(to).term,from+' same term');}
for(const [from,course,to] of moves.filter(([id,course])=>[['SCI-0686','alevel-biology'],['SCI-0092','gcse'],['SCI-0394','alevel-biology'],['SCI-0666','alevel-biology'],['SCI-0688','alevel-biology'],['SCI-0561','alevel-biology']].some(([a,b])=>a===id&&b===course))){assert(!pictures.includes(`${from}@${course}`));assert(pictures.includes(`${to}@${course}`));}
for(const [term,id] of [['homeostasis','SCI-1170'],['genotype','SCI-1171'],['phenotype','SCI-1172']])assert(engine.includes(`"${term}": ["${id}", "alevel-biology"]`),term+' dictionary link');
assert.equal(row('SCI-1180').definition,'The minimum energy that reacting particles must have for a successful collision to lead to a reaction.');
assert.equal(row('SCI-1173').definition,'A group of organisms of the same species in a particular area at a particular time that can potentially interbreed.');
assert.equal(row('SCI-1174').definition,'Readings differ from the true value by a consistent amount each time a measurement is made.');
assert(row('SCI-0897').courses.includes('alevel-physics')&&row('SCI-0897').courses.includes('aaq')&&row('SCI-0897').courses.includes('ks3'));
assert.match(row('SCI-0976').note,/mass.*gravitational field strength/i);
assert.match(row('SCI-0376').note,/hertz/i);
for(const [from,course,to] of moves.filter(([id])=>id==='SCI-0622'||id==='SCI-0670'||id==='SCI-0057'||id==='SCI-0802'||id==='SCI-0269')){assert(!pictures.includes(`${from}@${course}`));assert(pictures.includes(`${to}@${course}`));}
assert(engine.includes('"gcse-osmosis": ["SCI-1177", "gcse"]'));
assert(engine.includes('"aaq-antibody": ["SCI-1179", "aaq"]'));
assert(engine.includes('"gcse-control-variable": ["SCI-1181", "gcse"]'));
assert.equal(row('SCI-1177').definition,'The net movement of water through a partially permeable membrane from a dilute solution to a more concentrated solution.');
assert.equal(row('SCI-1178').definition,'A process in which plants and algae use light energy to make glucose from carbon dioxide and water, releasing oxygen.');
assert(row('SCI-0622').courses.includes('alevel-biology') && row('SCI-0622').courses.includes('aaq'));
assert(row('SCI-0670').courses.includes('alevel-biology') && row('SCI-0670').courses.includes('aaq'));
assert(read('scripts/import-science-dictionary.py').includes("'SCI-1177':[{'label':'Learn about osmosis'"));
const ctx={window:{}};vm.createContext(ctx);for(const f of ['public/assets/vocabulary-school-data.js','public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js'])vm.runInContext(read(f),ctx);
const words=[...ctx.window.SiteVocabularyData,...ctx.window.ALevelVocabularyData],links=JSON.parse(read('data/science-dictionary/glossary-links.json'));
const pairs={
  "gcse-concentration-gradient": "SCI-0188",
  "concentration-gradient": "SCI-0188",
  "gcse-stem-cell": "SCI-1259",
  "gcse-frequency": "SCI-0376",
  "gcse-amplitude": "SCI-0043",
  "gcse-weight": "SCI-0976",
  "gcse-resultant-force": "SCI-0797",
  "gcse-compound": "SCI-0185",
  "ks3-compound": "SCI-1256",
  "gcse-catalyst": "SCI-0127",
  "catalyst": "SCI-0127",
  "gcse-specific-heat-capacity": "SCI-0848",
  "specific-heat-capacity": "SCI-0848",
  "gcse-displacement-reaction": "SCI-0263",
  "gcse-precision": "SCI-0698",
  "precision": "SCI-0698",
  "gcse-range": "SCI-0740",
  "gcse-activation-energy": "SCI-0015",
  "gcse-energy-level-profile": "SCI-0317",
  "disaccharide": "SCI-0999",
  "glycosidic-bond": "SCI-1001",
  "triglyceride": "SCI-1013",
  "dipeptide": "SCI-1104",
  "intron": "SCI-1040",
  "species-richness": "SCI-1042",
  "index-of-diversity": "SCI-1039",
  "succession": "SCI-1087",
  "correlation-coefficient": "SCI-0220",
  "ks3-metamorphic-rock": "SCI-0543",
  "gcse-ion": "SCI-0474",
  "ion": "SCI-0474",
  "hydrolysis": "SCI-1002",
  "aaq-partial-pressure": "SCI-1031",
  "partial-pressure": "SCI-1031",
  "ks3-substrate": "SCI-0886",
  "gcse-substrate-enzyme": "SCI-0886",
  "enzyme-substrate": "SCI-0886",
  "gcse-diffusion": "SCI-0253",
  "aaq-diffusion": "SCI-0253",
  "diffusion": "SCI-0253",
  "gcse-cell-cycle": "SCI-0134",
  "cell-cycle": "SCI-0134",
  "gcse-quadrat": "SCI-0727",
  "quadrat": "SCI-0727",
  "polymer": "SCI-1168",
  "gcse-biodiversity": "SCI-1169",
  "biodiversity": "SCI-0092",
  "homeostasis": "SCI-1170",
  "genotype": "SCI-1171",
  "phenotype": "SCI-1172",
  "population": "SCI-1173",
  "systematic-error": "SCI-1174",
  "monomer": "SCI-1175",
  "gcse-eukaryotic-cell": "SCI-0334",
  "eukaryotic-cell": "SCI-1176",
  "gcse-graph-gradient": "SCI-0402",
  "gradient-maths": "SCI-0402",
  "gcse-sound": "SCI-1250",
  "gcse-electromagnet": "SCI-0297",
  "ks3-electromagnet": "SCI-0297",
  "gcse-radiation": "SCI-0733",
  "gcse-nucleus-atom": "SCI-0601",
  "gcse-receptor": "SCI-0754",
  "gcse-antigen": "SCI-0058",
  "aaq-antigen": "SCI-0058",
  "gcse-ionising-radiation": "SCI-0479",
  "sensory-receptor": "SCI-1318",
  "condensation-reaction": "SCI-0998",
  "allosteric-regulation": "SCI-1047",
  "directional-selection": "SCI-1080",
  "stabilising-selection": "SCI-1086",
  "enzyme": "SCI-0323",
  "genome": "SCI-0393",
  "phloem-source": "SCI-1033",
  "phloem-sink": "SCI-1032",
  "transpiration-stream": "SCI-1034",
  "gcse-osmosis": "SCI-1177",
  "osmosis": "SCI-0622",
  "cellulose": "SCI-1099",
  "polypeptide": "SCI-1092",
  "dna-polymerase": "SCI-1116",
  "transcription": "SCI-1044",
  "relay-neurone": "SCI-0773",
  "neuromuscular-junction": "SCI-1051",
  "gcse-vaccination": "SCI-0947",
  "aaq-antibody": "SCI-1179",
  "gamete": "SCI-0383",
  "glycogen": "SCI-0400",
  "disulfide-bridge": "SCI-1105",
  "transpiration": "SCI-0928",
  "gcse-thermal-energy": "SCI-1265",
  "gcse-photosynthesis": "SCI-1178"
};
Object.assign(pairs, {
  "gcse-covalent-bond": "SCI-1222",
  "gcse-polymer": "SCI-0686",
  "gcse-intermolecular-forces": "SCI-1223",
  "gcse-oxidation-foundation": "SCI-0627",
  "gcse-reduction-foundation": "SCI-0763",
  "gcse-reactivity-series": "SCI-0753",
  "gcse-dynamic-equilibrium": "SCI-0275",
  "gcse-cracking": "SCI-0224",
  "gcse-chromatography": "SCI-1224",
  "gcse-solvent": "SCI-1225",
  "gcse-conservation-energy": "SCI-0202",
  "gcse-efficiency": "SCI-0282",
  "gcse-pressure": "SCI-0702",
  "gcse-wavelength": "SCI-1229",
  "gcse-refraction-foundation": "SCI-1262",
  "gcse-refraction": "SCI-1262",
  "gcse-magnetic-field": "SCI-0514",
  "gcse-proportional": "SCI-1230",
  "gcse-resolution-measurement": "SCI-0791",
  "gcse-independent-variable": "SCI-1264",
  "gcse-dependent-variable": "SCI-0241",
  "gcse-control-variable": "SCI-1181",
  "gcse-repeatable": "SCI-1231",
  "gcse-anomaly": "SCI-0051",
  "gcse-gamma-ray": "SCI-0385",
  "gcse-acid-rain": "SCI-0012"
});
Object.assign(pairs, {
  "covalent-bond": "SCI-0223",
  "metabolism": "SCI-1308",
  "organelle": "SCI-0619",
  "magnification": "SCI-0519",
  "tidal-volume": "SCI-0915",
  "capillary": "SCI-1312",
  "xylem": "SCI-0984",
  "translocation": "SCI-0926",
  "selection-pressure": "SCI-1085",
  "adaptation": "SCI-0021",
  "zone-of-inhibition": "SCI-0988",
  "selective-reabsorption": "SCI-1320",
  "dominant": "SCI-0271",
  "recessive": "SCI-0756",
  "speciation": "SCI-0847",
  "percentage-uncertainty": "SCI-0649",
  "anomaly": "SCI-0051",
  "proportional": "SCI-1326",
  "proportion": "SCI-1327",
  "error-bars": "SCI-1329",
  "evaluate": "SCI-1331"
});
Object.assign(pairs, {
  "ks3-cell-membrane": "SCI-0137",
  "ks3-mixture": "SCI-0550",
  "ks3-chemical-reaction": "SCI-0151",
  "ks3-vibration": "SCI-0962",
  "ks3-inherited": "SCI-0462",
  "ks3-population": "SCI-0688",
  "ks3-breathing": "SCI-0961",
  "ks3-chlorophyll": "SCI-0156",
  "ks3-displacement": "SCI-0261",
  "aaq-homeostasis": "SCI-0430",
  "aaq-concentration": "SCI-1301",
  "aaq-pathogen": "SCI-1303",
  "aaq-allele": "SCI-1304",
  "aaq-genotype": "SCI-0394",
  "aaq-phenotype": "SCI-0666",
  "aaq-homologous": "SCI-1141",
  "aaq-heterozygous": "SCI-0428",
  "aaq-microscope": "SCI-0546",
  "aaq-magnification": "SCI-0519",
  "aaq-chromatography": "SCI-1306",
  "aaq-amino-acid": "SCI-0995",
  "aaq-metabolism": "SCI-1307",
  "aaq-catabolism": "SCI-0126",
  "aaq-zygote": "SCI-0989",
  "aaq-gamete": "SCI-0383",
  "aaq-fertilisation": "SCI-0356",
  "aaq-placenta": "SCI-0674",
  "aaq-pharmacokinetics": "SCI-0661",
  "aaq-adverse-effect": "SCI-0024",
  "aaq-dose-response": "SCI-0272"
});
Object.assign(pairs, {
  "aaq-microscopy-resolution": "SCI-1302",
  "aaq-screening": "SCI-0816",
  "aaq-immunosuppression": "SCI-0446",
  "aaq-ovulation": "SCI-0625"
});
Object.assign(pairs, {
  "ks3-aerobic-respiration": "SCI-1257",
  "ks3-neutralisation": "SCI-0581",
  "ks3-enzyme": "SCI-1258",
  "ks3-particle": "SCI-0635",
  "ks3-change-of-state": "SCI-1255"
});
Object.assign(pairs, {
  "gcse-genotype": "SCI-1215",
  "gcse-phenotype": "SCI-0666",
  "gcse-dominant": "SCI-1216",
  "gcse-recessive": "SCI-1217",
  "gcse-relative-mass": "SCI-0771",
  "gcse-momentum": "SCI-1228",
  "gcse-sustainable-development": "SCI-0892",
  "gcse-ionic-lattice": "SCI-0477",
  "gcse-transverse-wave": "SCI-1234",
  "gcse-recycling": "SCI-0757",
  "gcse-temperature": "SCI-0901",
  "gcse-finite-resource": "SCI-0359",
  "gcse-electrode": "SCI-0293",
  "gcse-electronic-structure": "SCI-1235",
  "gcse-longitudinal-wave": "SCI-1236",
  "gcse-magnetic-flux": "SCI-0516",
  "gcse-desalination": "SCI-0246",
  "gcse-thinking-distance": "SCI-0913",
  "gcse-graphene": "SCI-0404",
  "gcse-avogadro-constant": "SCI-0076",
  "gcse-newton-s-first-law": "SCI-0584",
  "gcse-mixture": "SCI-0550",
  "gcse-noble-gases": "SCI-1238",
  "gcse-non-renewable": "SCI-0594",
  "gcse-vector-physics": "SCI-1239",
  "gcse-period-wave": "SCI-1240",
  "gcse-solid": "SCI-1241",
  "gcse-particle": "SCI-1243",
  "gcse-metal": "SCI-0541",
  "gcse-fuel": "SCI-0379",
  "gcse-distillation": "SCI-1244",
  "gcse-joule": "SCI-1245",
  "gcse-air-resistance": "SCI-0029",
  "gcse-balanced-forces": "SCI-1247",
  "gcse-light": "SCI-1251",
  "gcse-unbalanced-forces": "SCI-1252"
} );
Object.assign(pairs, {
  "messenger-rna": "SCI-1089",
  "transfer-rna": "SCI-1090",
  "translation": "SCI-1045",
  "phloem": "SCI-1313",
  "aseptic-technique": "SCI-1315",
  "calvin-cycle": "SCI-1056",
  "rubisco": "SCI-1067",
  "chromatography": "SCI-1316",
  "stationary-phase": "SCI-1317",
  "nitrogen-fixation": "SCI-1063",
  "action-potential": "SCI-0013",
  "antagonistic-pair": "SCI-0053",
  "insulin": "SCI-0466",
  "mark-recapture": "SCI-1084",
  "conservation": "SCI-1323",
  "transcription-factor": "SCI-1076",
  "rna-interference": "SCI-1075",
  "absorbance": "SCI-1325",
  "significant-figures": "SCI-1328",
  "confidence-interval": "SCI-0196",
  "null-hypothesis": "SCI-0603",
  "correlation": "SCI-1330"
});
Object.assign(pairs, {
  "isomer": "SCI-1100",
  "solute": "SCI-1309",
  "solvent": "SCI-1310",
  "latent-heat-of-vaporisation": "SCI-1121",
  "fluid-mosaic-model": "SCI-1020",
  "effector": "SCI-0280",
  "facilitated-diffusion": "SCI-0992"
});
Object.assign(pairs, {"mitochondrion":"SCI-1182","ribosome":"SCI-1183","dna":"SCI-1184","antibody":"SCI-1185","phospholipid":"SCI-1006","bohr-effect":"SCI-1026","reflex-arc":"SCI-0768","activation-energy":"SCI-1106"});
Object.assign(pairs, {"microscopy-resolution":"SCI-1186", "compare":"SCI-1187", "explain":"SCI-0344", "gcse-gene":"SCI-1188", "gcse-surface-area":"SCI-1189", "plasmid":"SCI-1190", "chloroplast":"SCI-1191", "prokaryotic-cell":"SCI-1192", "gcse-specialised-cell":"SCI-1194", "measurement-uncertainty":"SCI-1195", "lymphocyte":"SCI-1196", "serial-dilution":"SCI-1197", "lipase":"SCI-1198", "gcse-metallic-bonding":"SCI-1199"});
Object.assign(pairs, {
  "surface-area-to-volume-ratio": "SCI-0891",
  "allele": "SCI-0035",
  "triplet": "SCI-1046",
  "hardy-weinberg": "SCI-1083",
  "genetic-counselling": "SCI-1324",
  "confounding-variable": "SCI-0198",
  "cohesion-tension-theory": "SCI-1027",
  "standard-error": "SCI-0860"
});
Object.assign(pairs, {
  "mitosis": "SCI-1311",
  "natural-selection": "SCI-1314",
  "krebs-cycle": "SCI-1059",
  "restriction-endonuclease": "SCI-1074"
});
Object.assign(pairs, {
  "gcse-nucleus-cell": "SCI-1202",
  "gcse-microscope-resolution": "SCI-1159",
  "gcse-bile": "SCI-1206",
  "gcse-capillary": "SCI-1207",
  "gcse-pathogen": "SCI-0638",
  "gcse-aerobic-respiration": "SCI-1208",
  "gcse-anaerobic-respiration": "SCI-1209",
  "gcse-respiration": "SCI-1210",
  "gcse-homeostasis": "SCI-1211",
  "gcse-insulin": "SCI-1212",
  "gcse-stimulus": "SCI-1213",
  "gcse-chromosome": "SCI-1214",
  "gcse-antibody": "SCI-0057",
  "gcse-antibiotic": "SCI-0055",
  "gcse-hormone": "SCI-0435",
  "gcse-limiting-factor": "SCI-0503"
});
Object.assign(pairs, {
  "gcse-natural-selection": "SCI-1218",
  "gcse-community": "SCI-1219",
  "gcse-transect": "SCI-1220",
  "gcse-atom": "SCI-0068",
  "gcse-element": "SCI-1221",
  "gcse-isotope": "SCI-0481",
  "gcse-greenhouse-gas": "SCI-0411",
  "gcse-work-done": "SCI-1226",
  "gcse-resistance": "SCI-1227",
  "gcse-infrared-radiation": "SCI-0459",
  "gcse-periodic-table": "SCI-1232",
  "gcse-gravitational-potential-energy": "SCI-0408",
  "gcse-incomplete-combustion": "SCI-0451",
  "gcse-crude-oil": "SCI-0225",
  "gcse-combustion": "SCI-1233",
  "gcse-magnetic-field-line": "SCI-0515",
  "gcse-permanent-magnet": "SCI-0657",
  "gcse-newton-s-second-law": "SCI-0585",
  "gcse-group-7": "SCI-1237",
  "gcse-fleming-s-left-hand-rule": "SCI-0362",
  "gcse-liquid": "SCI-1242",
  "gcse-gravity": "SCI-1246",
  "gcse-north-pole": "SCI-1248",
  "gcse-south-pole": "SCI-1249",
  "gcse-uncertainty": "SCI-1263"
});
Object.assign(pairs, {"gcse-yield":"SCI-0985", "gcse-carbon-footprint":"SCI-0119", "gcse-reaction-profile":"SCI-0750", "gcse-ionic-compound":"SCI-0476", "gcse-neutralisation":"SCI-0581", "gcse-electrolysis":"SCI-0295", "gcse-fractional-distillation":"SCI-0370", "amylase":"SCI-0044"});
Object.assign(pairs, {
  "ks3-particle-model": "SCI-1254",
  "ks3-cytoplasm": "SCI-1253",
  "gcse-cytoplasm": "SCI-1203",
  "gcse-organ": "SCI-1204",
  "gcse-digestion": "SCI-1205"
});
Object.assign(pairs,{"ks3-protein":"SCI-0720"});
for(const [id,entry] of Object.entries(pairs)){const hits=words.filter(w=>w.id===id);assert.equal(hits.length,1,id);assert.equal(links[id].entry,entry,id+' link');assert.equal(hits[0].meaning,row(entry).definition,id+' aligned wording');}
assert.match(words.find(w=>w.id==='disulfide-bridge').here,/join polypeptide chains/);
assert.match(words.find(w=>w.id==='gcse-thermal-energy').here,/particles have more kinetic energy/);
assert.match(words.find(w=>w.id==='gcse-gamma-ray').here,/unstable atom/);
assert.match(words.find(w=>w.id==='proportion').meaning,/Divide the part by the total/);
assert.match(words.find(w=>w.id==='ks3-change-of-state').meaning,/substance stays the same/);
assert.match(words.find(w=>w.id==='ks3-enzyme').here,/Most enzymes are proteins/);
assert.match(words.find(w=>w.id==='gcse-vector-physics').meaning,/size and direction/);
assert.match(words.find(w=>w.id==='gcse-period-wave').meaning,/pass a point/);
assert.match(words.find(w=>w.id==='nitrogen-fixation').here,/ammonia/);
assert.match(words.find(w=>w.id==='insulin').meaning,/pancreatic beta cells/);
assert.match(words.find(w=>w.id==='mark-recapture').here,/marked and released/);
assert.match(words.find(w=>w.id==='solvent').meaning,/main solvent in cells/);
assert.match(words.find(w=>w.id==='fluid-mosaic-model').here,/move sideways/);
assert.match(row('SCI-0992').note,/does not require energy from ATP/);
assert.match(row('SCI-1006').note,/fatty acid chains/);
assert.match(words.find(w=>w.id==='hardy-weinberg').here,/genotype frequencies/);
assert.match(row('SCI-0860').note,/standard deviation/);
assert.match(words.find(w=>w.id==='mitosis').meaning,/two nuclei/);
assert.match(words.find(w=>w.id==='active-transport').here,/ATP/);
assert.match(words.find(w=>w.id==='krebs-cycle').here,/ATP/);
assert.match(words.find(w=>w.id==='gcse-bile').meaning,/gall bladder/);
assert.match(words.find(w=>w.id==='gcse-nucleus-cell').here,/controls cell activities/);
assert.match(row('SCI-0055').note,/viral infections/);
assert.match(words.find(w=>w.id==='gcse-greenhouse-gas').meaning,/emitted by Earth/);
assert.match(words.find(w=>w.id==='gcse-surface-area').here,/rate of exchange/);
assert.match(words.find(w=>w.id==='ks3-particle-model').meaning,/moving/);
assert.match(words.find(w=>w.id==='ks3-protein').meaning,/many jobs/);
assert.match(words.find(w=>w.id==='gcse-cytoplasm').meaning,/chemical reactions/);
assert.match(words.find(w=>w.id==='gcse-organ').meaning,/different tissues/);
assert.match(words.find(w=>w.id==='gcse-digestion').meaning,/absorbed/);
for (const [id,expected] of [['SCI-0229',/chemical reactions/],['SCI-0636',/moving/],['SCI-0617',/different tissues/],['SCI-0254',/absorbed/]]) assert.match(row(id).note,expected);
assert.match(words.find(w=>w.id==='gcse-newton-s-second-law').here,/constant mass/);
assert.match(words.find(w=>w.id==='gcse-uncertainty').here,/half the range/);
assert.match(words.find(w=>w.id==='gcse-work-done').here,/force × distance/);
assert.match(words.find(w=>w.id==='gcse-neutralisation').here,/metal hydroxide/);
assert.match(words.find(w=>w.id==='amylase').here,/breaks bonds/);
assert.match(words.find(w=>w.id==='compare').here,/similarities, differences or both/);
assert.match(words.find(w=>w.id==='explain').here,/how a process happens/);
assert.match(row('SCI-0295').note,/electric current/);
assert.match(row('SCI-0119').note,/direct and indirect/);
assert.match(row('SCI-0750').note,/activation-energy peak/);
assert(pictures.includes('SCI-1182@alevel-biology'));
assert(!pictures.includes('SCI-0388@gcse') && pictures.includes('SCI-1188@gcse'));
for (const [oldId,newId] of [['SCI-0678','SCI-1190'],['SCI-0157','SCI-1191']]) assert(!pictures.includes(oldId+'@alevel-biology') && pictures.includes(newId+'@alevel-biology'));
assert.match(row('SCI-1191').note,/Chlorophyll absorbs light/);
assert.match(row('SCI-1192').note,/DNA.*cytoplasm/);
assert.match(row('SCI-0720').definition,/many jobs/);
assert(pictures.includes('SCI-1192@alevel-biology'));
assert(pictures.includes('SCI-1194@gcse'));
assert(pictures.includes('SCI-1196@alevel-biology'));
assert.match(row('SCI-1196').note,/specific immune responses/);
assert.match(row('SCI-1199').note,/strong/);
assert.match(words.find(w=>w.id==='gcse-metallic-bonding').meaning,/electrostatic.*delocalised/i);
// Owner-approved GCSE/KS3 follow-ups: keep help and the flashcard aligned.
const homeostasis = "Keeping the body's internal conditions within a narrow range, so that cells and enzymes work at their best.";
assert.equal(row('SCI-1211').definition, homeostasis);
assert.match(words.find(w=>w.id==='gcse-homeostasis').here, /internal and external changes/);
const cardContext = {window:{}}; vm.createContext(cardContext);
vm.runInContext(read('public/gcse/cards-biology.js'), cardContext);
assert.equal(cardContext.window.KeystoneGcseDecks.b5.find(c=>c[0]==='Define homeostasis')[1], homeostasis);
assert.equal(row('SCI-0409').definition, row('SCI-1246').definition);
assert.match(words.find(w=>w.id==='gcse-refraction').here, /without changing direction/);
for (const [oldId,newId] of [['SCI-0769','SCI-1262'],['SCI-0940','SCI-1263']]) {
  assert(!row(oldId).courses.includes('gcse')); assert(row(newId).courses.includes('gcse'));
  assert(app.includes(`'${oldId}|gcse': '${newId}'`));
}
console.log('Course-specific wording: course splits, thirty-five saved-card moves, picture links and reviewed glossary definitions checked.');
