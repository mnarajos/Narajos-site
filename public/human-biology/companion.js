/* Keystone Human Biology companion. Catch-up lessons and original general practice. */
(function(){
"use strict";
var root=window.KeystoneHumanData,bank=window.KeystoneHumanChallenges,other=window.KeystoneHumanKnowledge;
if(!root||!bank||!other)return;
var notes={
  "f171": {
    "1.2.1": {
      title: "How airway and alveolar damage affect breathing",
      lines: ["Airway narrowing can reduce airflow. Loss of alveolar walls reduces the area for gas exchange.", "A symptom can have more than one cause. Compare the function measured with the tissue affected."]
    },
    "4.1": {
      title: "Choosing a physiological measurement",
      lines: ["Spirometry, peak flow and pulse oximetry measure different features.", "Check the measurement conditions and distinguish a reading from a clinical conclusion."]
    },
    "2.1": {
      "title": "Choosing a treatment",
      "lines": [
        "A cast immobilises the injured part to protect alignment while bone heals. Plaster moulds closely; fibreglass is generally lighter and more durable. A waterproof outer shell does not make the entire cast waterproof.",
        "Surgery can treat a local tumour or relieve pressure at its site. A systemic drug can reach cancer cells at several sites. Treatment decisions consider the location of disease, likely response, adverse effects, and recovery time."
      ]
    },
    "2.2": {
      "title": "Managing symptoms and function",
      "lines": [
        "Management therapies can relieve symptoms or support quality of life.",
        "An improvement in function can be valuable even when the underlying condition persists."
      ]
    },
    "2.3": {
      "title": "Prevention and early detection",
      "lines": [
        "Reducing exposure to a risk factor aims to reduce the chance of developing disease. Screening can identify people without symptoms who may already have disease or a precursor.",
        "A screen can produce a false positive or false negative. Diagnostic follow-up helps establish whether the condition is present. Earlier detection helps when appropriate care can follow."
      ]
    },
    "4.2.1": {
      "title": "Interpreting screening and diagnostic results",
      "lines": [
        "Screening identifies people who may need further assessment. A positive screen can occur in someone who does not have the condition.",
        "Compare the screening result with an independent assessment. A false negative is a missed case and a false positive can lead to an unnecessary follow-up."
      ]
    },
    "4.2.2": {
      "title": "Taking repeat measurements for monitoring",
      "lines": [
        "Monitoring uses a series of readings to identify a change over time. Comparisons are more meaningful when devices are suitable and measurement conditions are consistent.",
        "A measurement can be repeatable but inaccurate. A missing reading is unknown, so it cannot be treated as a normal value. Consider measurement quality and access before using trends to prioritise follow-up."
      ]
    },
    "3.2.1": {
      "title": "Immune dysfunction and clinical immunology",
      "lines": [
        "Innate defences act broadly. Adaptive B and T lymphocytes make responses to particular antigens; failures and misdirected responses can cause illness.",
        "Primary immunodeficiencies generally arise from inherited or developmental problems; acquired immunodeficiencies develop later, for example through certain infections or treatments.",
        "In autoimmune disease, immune responses damage the body\u2019s own tissues. In allergy, an otherwise harmless substance triggers an inappropriate immune reaction.",
        "Transplant rejection can occur when recipient immune cells recognise donor tissue as foreign. Immunosuppression reduces this risk but can increase vulnerability to infection."
      ]
    },
    "3.2.2": {
      "title": "Vaccine types and immune memory",
      "lines": [
        "Vaccines expose the adaptive immune system to antigens, or instructions to produce them, to stimulate specific responses and immune memory without requiring the person to experience the target disease.",
        "Inactivated vaccines use killed organisms; live attenuated vaccines contain weakened organisms that can replicate; toxoid vaccines contain inactivated toxins.",
        "mRNA vaccines deliver instructions for cells to produce an antigen; viral-vector vaccines use modified viruses to deliver genetic instructions; subunit vaccines deliver selected pathogen components.",
        "A conjugate vaccine links a polysaccharide antigen to a carrier protein, often making the response stronger in young children. A booster can renew or strengthen immune protection.",
        "Protection varies by vaccine, pathogen, and recipient. Live attenuated vaccines may not be suitable for some people with severe immunosuppression."
      ]
    },
    "a1": {
      "title": "Causes and effects of disease",
      "lines": [
        "A symptom is something a patient experiences and describes. A sign is an objective finding that can be observed or measured.",
        "A disease may have infectious or non-infectious causes. Risk factors increase the chance of a condition but do not prove it will occur.",
        "When explaining disease, connect a change in tissue structure or function to its effect on the person."
      ]
    },
    "a2": {
      "title": "Treating disease",
      "lines": [
        "Preventative care reduces risk. Curative treatment aims to remove a cause; supportive treatment reduces symptoms or helps function.",
        "Different treatments have benefits, limitations, and unwanted effects. The most appropriate option depends on the condition and patient.",
        "Antibiotics act against susceptible bacteria; they do not treat influenza or other viral infections."
      ]
    },
    "a3": {
      "title": "The immune response",
      "lines": [
        "Lymphocytes recognise specific antigens. Activated B cells can develop into plasma cells that secrete antibodies.",
        "Memory lymphocytes support a more rapid specific response after later exposure to the same antigen.",
        "Vaccines can stimulate immune memory, but protection is not guaranteed to be complete or lifelong."
      ]
    },
    "a4": {
      "title": "Diagnosis and monitoring",
      "lines": [
        "A clinical measurement is useful only when the technique, instrument and conditions are appropriate.",
        "An ECG records cardiac electrical activity; peak flow measures maximum expiratory airflow; a blood-pressure cuff measures arterial pressure.",
        "A positive screening result is not always a diagnosis. Interpretation depends on the test and the clinical context."
      ]
    },
    "a5": {
      "title": "Using evidence responsibly",
      "lines": [
        "Look at numerical values, axes, units and the size of a sample before interpreting a chart.",
        "Reports should distinguish observed results from explanations or conclusions. An association does not always show cause and effect.",
        "Patient information is confidential. Use appropriate access controls and only share necessary information."
      ]
    }
  },
  "f172": {
    "a1": {
      "title": "Genes and chromosomes",
      "lines": [
        "DNA carries genetic information. A gene is a DNA sequence that can contribute to a functional product.",
        "Alleles are versions of a gene. Typical human body cells have paired homologous chromosomes.",
        "Genotype describes alleles; phenotype describes characteristics influenced by genotype and environment."
      ]
    },
    "a2": {
      "title": "Inheritance",
      "lines": [
        "Mitosis produces nuclei with the same chromosome number, whereas meiosis forms haploid gametes.",
        "Carrier parents may be unaffected yet have a child with a recessive condition.",
        "A Punnett square lists possible allele combinations. Each pregnancy is an independent event."
      ]
    },
    "a3": {
      "title": "Genetic testing",
      "lines": [
        "Genetic tests investigate particular variants or chromosomal changes.",
        "Test results need interpretation and may have limitations or uncertain significance.",
        "Informed consent and confidentiality matter because information can affect relatives as well as the tested person."
      ]
    },
    "a4": {
      "title": "Gene therapy",
      "lines": [
        "Somatic gene therapy changes selected body cells rather than gametes.",
        "Gene editing and gene delivery are different steps and both can have limitations.",
        "A targeted approach does not guarantee safety or that every intended cell has been changed."
      ]
    }
  },
  "f173": {
    "a1": {
      "title": "Biomedical laboratories",
      "lines": [
        "Biomedical scientists examine samples to help clinicians diagnose and monitor conditions.",
        "Correct labelling, quality control and safe handling make results more dependable.",
        "A test result supports a clinical decision; it is not always a diagnosis on its own."
      ]
    },
    "a2": {
      "title": "Cells and microscopy",
      "lines": [
        "Light microscopes can examine suitable living cells. Electron microscopes reveal finer structural details in prepared specimens.",
        "TEM reveals internal structures in thin sections; SEM shows detailed surface features.",
        "Magnification = ⟦image size|actual size⟧. Convert measurements into matching units first."
      ]
    },
    "a3": {
      "title": "Biomolecule tests",
      "lines": [
        "Different reagents detect different molecules: Biuret for peptide bonds, iodine for starch, and Benedict's for reducing sugars.",
        "Chromatography separates substances according to movement between mobile and stationary phases.",
        "Controls and consistent conditions help distinguish a real result from contamination or another influence."
      ]
    }
  },
  "f174": {
    "a1": {
      "title": "Nutrients and health",
      "lines": [
        "Carbohydrates can supply substrates for respiration; proteins provide amino acids for growth and repair; fats are important energy stores.",
        "Vitamins and minerals are needed in different amounts for particular functions.",
        "A balanced diet depends on age, activity, health, and other individual needs."
      ]
    },
    "a2": {
      "title": "Nutrition-related conditions",
      "lines": [
        "Nutrient deficiency can impair normal functions such as tissue repair, blood formation, or bone health.",
        "Dehydration occurs when water losses exceed intake. Fluid and electrolyte balance affect organ function.",
        "Avoid assuming someone's body mass alone establishes their health or nutritional status."
      ]
    },
    "a3": {
      "title": "Metabolism and hormones",
      "lines": [
        "Enzymes catalyse reactions. Digestive enzymes hydrolyse larger food molecules into absorbable products.",
        "Insulin generally lowers plasma glucose; glucagon helps raise it when appropriate.",
        "Hormonal feedback helps regulate concentrations and energy availability."
      ]
    },
    "a4": {
      "title": "Measurements and interpretation",
      "lines": [
        "BMI is mass in kilograms divided by height in metres squared.",
        "BMI can be useful for population screening but does not directly distinguish fat from muscle or diagnose health.",
        "Interpret biological measurements alongside other evidence rather than from one number."
      ]
    },
    "4.3.3": {
      title: "Evaluating evidence for meditation, counselling and other support",
      lines: ["Judge evidence by the outcome measured, the comparison group, the sample size and the follow-up.", "Better wellbeing is a real benefit and does not show that the condition is treated."]
    },
    "3.1.2": {
      title: "Physical activity, energy needs and lifestyle change",
      lines: ["More physical activity raises respiration and metabolic rate, so estimated energy needs rise.", "Lifestyle change is judged by the outcome it aims to change, not by body mass alone."]
    }
  },
  "f175": {
    "2.1": {
      title: "First antenatal appointment and later monitoring",
      lines: ["Booking history supplies context for later care. Starting measurements provide a baseline.", "Later measures can address a separate question about foetal growth or a possible condition."]
    },
    "a1": {
      "title": "Conception and pregnancy",
      "lines": [
        "An oviduct is also called a Fallopian tube or uterine tube. Fertilisation usually occurs within an oviduct.",
        "The zygote begins cleavage as it travels towards the uterus. The embryo develops into a blastocyst that may implant in the uterine lining. Development continues after implantation.",
        "FSH supports follicle development, while a surge in LH normally triggers ovulation."
      ]
    },
    "a2": {
      "title": "Pregnancy and antenatal care",
      "lines": [
        "The placenta supports exchange of oxygen, nutrients and wastes between maternal and foetal circulations.",
        "Maternal and foetal blood are normally separated by the placental barrier.",
        "Ultrasound uses reflected sound waves to create images for antenatal assessment."
      ]
    },
    "a3": {
      "title": "Fertility and infertility",
      "lines": [
        "Fertility depends on viable gametes, reproductive anatomy, and suitable physiology.",
        "Absent ovulation, low sperm motility or blocked oviducts can reduce the chance of fertilisation.",
        "A test result is evidence, not always proof of one particular cause of infertility."
      ]
    },
    "a4": {
      "title": "Assisted reproduction",
      "lines": [
        "In vitro fertilisation (IVF) allows sperm and oocyte to combine outside the body.",
        "An early embryo can then be transferred into the uterus; this bypasses blocked oviducts.",
        "Fertilisation and embryo transfer are separate stages. Success and suitability vary by individual circumstance."
      ]
    }
  },
  "f176": {
    "a1": {
      "title": "The nervous system",
      "lines": [
        "The brain and spinal cord form the central nervous system.",
        "The cerebellum contributes to movement coordination; the hypothalamus helps regulate homeostasis.",
        "The meninges and cerebrospinal fluid help protect and support the central nervous system."
      ]
    },
    "a2": {
      "title": "Neurones and synapses",
      "lines": [
        "Sensory neurones transmit towards the CNS; motor neurones transmit towards effectors.",
        "Action potentials propagate along axons. Myelin can make conduction faster between nodes of Ranvier.",
        "At chemical synapses, released neurotransmitters bind receptors on another cell."
      ]
    },
    "a3": {
      "title": "Pain and signalling",
      "lines": [
        "Nociceptors detect potentially tissue-damaging stimuli.",
        "Pain is a perceptual experience influenced by signal processing in the nervous system.",
        "Analgesics may act through different pathways and do not always eliminate the cause of pain."
      ]
    },
    "a4": {
      "title": "Brain injury and disorders",
      "lines": [
        "A brain injury may alter function even without a visible skull fracture.",
        "Symptoms of neurological disorders vary with the structures and processes affected.",
        "Different investigations are used for different clinical questions."
      ]
    },
    "a5": {
      "title": "Brain investigations",
      "lines": [
        "EEG records electrical activity measured at the scalp.",
        "MRI produces detailed tissue images without ionising radiation; CT uses X-rays.",
        "An image, electrical trace or symptom history does not answer exactly the same question."
      ]
    }
  },
  "f177": {
    "a1": {
      "title": "Medicines and mechanisms",
      "lines": [
        "A drug may prevent disease, manage symptoms or treat a condition.",
        "Different drug classes have different targets; antibiotics act against susceptible bacteria.",
        "An agonist activates a receptor, whereas an antagonist blocks or reduces the receptor's response."
      ]
    },
    "a2": {
      "title": "Research and trials",
      "lines": [
        "Drug development includes laboratory investigation, preclinical assessment, and clinical research.",
        "Random allocation helps reduce selection bias. Blinding can reduce expectation and measurement effects.",
        "A comparison group provides evidence about changes that would occur without the tested treatment."
      ]
    },
    "a3": {
      "title": "Interpreting evidence and risk",
      "lines": [
        "Regulatory decisions consider evidence of safety, effectiveness, and quality.",
        "A small trial may miss uncommon harms; wider use can reveal additional information.",
        "A useful conclusion weighs benefits, uncertainty and unwanted effects rather than relying on a single result."
      ]
    }
  }
};
var sectionById={},areaById={};root.areas.forEach(function(a){areaById[a.id]=a;a.sections.forEach(function(s){sectionById[s.id]={section:s,area:a};});});
var units=[{id:"f170",title:"Fundamentals of human biology",areas:root.areas.map(function(a){return{code:"a"+a.number,title:a.title,sections:a.sections};})},
 {id:"f171",title:"Health and disease",areas:["Causes and effects of disease","Treating disease","The immune response","Diagnosis and monitoring","Using evidence responsibly"].map(function(t,i){return{code:"a"+(i+1),title:t};})}];
other.units.forEach(function(u){units.push({id:u.id,title:u.title,areas:u.areas.map(function(t,i){return{code:"a"+i,title:t};}).filter(function(a,i){return a.title&&notes[u.id]&&notes[u.id][a.code];})});});
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function crumb(to,text){return '<p class="crumb"><a href="#'+esc(to)+'">← '+esc(text)+'</a></p>';}
function unitKind(unit){return unit==="f170"||unit==="f171"?"Externally assessed":"NEA knowledge support";}
const focusedLessons={
 "f170/3.3.3.pregnancy":{area:"a3",section:"3.3.3",title:"How can later pregnancy affect different people?",practice:"3.3.3",lines:["Compare biological changes with individual circumstances."]},
 "f171/5.2.method": {area:"a5",section:"5.2",title:"Choosing a feasible research method",practice:"a5",lines:["Match the evidence collected to the question and the resources available."]},
 "f172/a1.meiosis":{area:"a1",section:"a1",title:"Meiosis and variation",practice:"a1",lines:["Follow one pair of chromosomes through meiosis."]},
 "f172/a1.mitosis":{area:"a1",section:"a1",title:"Comparing mitosis and meiosis",practice:"a1",lines:["Compare what the daughter cells receive."]},
 "f172/a1.dna":{area:"a1",section:"a1",title:"DNA and making proteins",practice:"a1",lines:["Copying DNA, making proteins and protecting chromosome ends."]},
 "f172/a1.expression":{area:"a1",section:"a1",title:"Gene expression",practice:"a1",lines:["Why cells with the same genes can differ."]},
"f172/a3.types":{area:"a3",section:"a3",title:"Types of genetic test",practice:"a3",lines:["Compare tests in adults, before birth and in newborns."]},
"f172/a3.counselling":{area:"a3",section:"a3",title:"Counselling, consent and privacy",practice:"a3",lines:["Explain how people are supported and their data protected."]},
 "f172/a4.delivery":{area:"a4",section:"a4",title:"Delivering a gene therapy",practice:"a4",lines:["Compare vectors, places of treatment and types of cell."]},
 "f172/a4.engineering":{area:"a4",section:"a4",title:"Genetic engineering and CRISPR",practice:"a4",lines:["Compare genetic engineering with gene therapy."]},
 "f172/a2.patterns":{area:"a2",section:"a2",title:"Codominance, sex linkage and pedigrees",practice:"a2",lines:["Predict X-linked outcomes and read a family tree."]},
 "f172/a2.mutations":{area:"a2",section:"a2",title:"Mutations and chromosome changes",practice:"a2",lines:["Describe mutations and read a karyotype."]},
 "f172/1.1":{area:"a1",section:"1.1",title:"How can a cell use the same DNA in different ways?",practice:"1.1",lines:["Compare replication, transcription and translation by following their products."]},
 "f172/1.3.1":{area:"a1",section:"1.3.1",title:"How can inheritance help map a human gene?",practice:"a1",lines:["Use the proportion of changed combinations to compare genetic markers."]},
 "f172/2.3.3":{area:"a2",section:"2.3.3",title:"Why can a condition run in families without a simple inheritance pattern?",practice:"a2",lines:["Explain genetic predisposition using family and group evidence."]},
 "f173/2.2.1":{area:"a2",section:"2.2.1",title:"What can a cell sample or a tissue section show?",practice:"a2",lines:["Compare cell features with the arrangement of a tissue."]},
 "f173/1.3":{area:"a1",section:"1.3",title:"Which reference values fit this result?",practice:"a1",lines:["Choose a suitable population and compare results collected under similar conditions."]},
 "f173/1.1.2":{area:"a1",section:"1.1.2",title:"Why can one patient need several laboratory disciplines?",practice:"a1",lines:["Combine a measured result and a second source of evidence."]},
 "f174/4.2.1":{area:"a4",section:"4.2.1",title:"Reading a child’s growth chart",practice:"a4",lines:["Use serial measurements to compare a child’s growth with reference curves."]},
 "f174/2.1.2":{area:"a2",section:"2.1.2",title:"What does a percentage on a food label mean?",practice:"a2",lines:["Compare food mass, portion mass and a daily reference intake."]},
 "f174/2.2.3":{area:"a2",section:"2.2.3",title:"How can a nutrient build up in the body?",practice:"a2",lines:["Compare energy storage with altered amino acid metabolism."]},
 "f175/a1.cycle":{area:"a1",section:"a1",title:"The menstrual cycle and fertile window",practice:"a1",lines:["Link each hormone to what it does."]},
 "f175/a1.fertilisation":{area:"a1",section:"a1",title:"Fertilisation and early development",practice:"a1",lines:["Follow the zygote to implantation."]},
"f175/a3.investigations":{area:"a3",section:"a3",title:"Causes and tests for infertility",practice:"a3",lines:["Link common causes to the tests used."]},
 "f175/a4.compare":{area:"a4",section:"a4",title:"Comparing IUI, IVF and ICSI",practice:"a4",lines:["Compare the methods and how clinics are regulated."]},
 "f175/1.4":{area:"a1",section:"1.4",title:"How do contraceptive methods differ?",practice:"lesson-1.4-revise",lines:["Trace the routes of the gametes to compare where contraceptive methods act."]},
 "f175/2.4":{area:"a2",section:"2.4",title:"Interpreting signs of pre-eclampsia",practice:"a2",lines:["Explain why the team assesses both the pregnant patient and the baby."]},
 "f175/4.2":{area:"a4",section:"4.2",title:"What does a fertility treatment success rate measure?",practice:"4.2",lines:["Compare like outcomes for the group that answers the question."]},
 "f171/5.2": {area:"a5",section:"5.2",title:"Choosing a healthcare study design",practice:"lesson-5.2-revise",lines:["How researchers select groups determines which comparison they can make."]},
 "f170/1.1.2.counting":{area:"a1",section:"1.1.2",title:"Choosing a cell-counting method",practice:"f170-cell-counting-transfer",lines:[
  "A haemocytometer uses a ruled grid and known depth. Visible cells are counted in a defined volume, with any dilution allowed for.",
  "A Coulter counter registers electrical pulses when particles pass through an aperture, allowing rapid counting and size estimation. Clumps and similarly sized debris can distort the result."
 ]},
 "f170/3.1.2.monitoring":{area:"a3",section:"3.1.2",title:"What can a glucose monitor tell us?",practice:"3.1.2",lines:["Compare sample sites, timing and evidence of accuracy."]},
 "f170/2.1.3.arteries":{area:"a2",section:"2.1.3",title:"How do narrowing and widening affect an artery?",practice:"2.1.3",lines:["Compare a plaque with a local bulge and follow the artery to the tissue it supplies."]},
 "f170/2.1.3.defects":{area:"a2",section:"2.1.3",title:"How does a heart defect change the route of blood?",practice:"2.1.3",lines:["Use the connected chambers and their pressure difference to explain abnormal blood flow."]},
 "f170/2.1.3.sections":{area:"a2",section:"2.1.3",title:"What can heart and lung sections tell us?",practice:"2.1.3",lines:["Compare visible tissue changes and infer their possible functional effects."]},
 "f173/2.1.mounts":{area:"a2",section:"2.1",title:"Which mount suits the observation?",practice:"a2",lines:["Choose a specimen mount and separate observation errors from handling hazards."]},
 "f174/1.2.processing":{area:"a1",section:"1.2",title:"How can preparation change the nutrients in a portion?",practice:"a1",lines:["Compare peeling, cooking and storage using the portion eaten."]},
 "f170/3.1.2.temperature":{area:"a3",section:"3.1.2",title:"What does a change in core temperature tell us?",practice:"3.1.2",lines:["Compare core readings with signs of heat loss or heat gain."]},
 "f170/2.1.3.stomach":{area:"a2",section:"2.1.3",title:"How can an ulcer or a tumour affect the stomach?",practice:"2.1.3",lines:["Use the location of a tissue change to explain bleeding or impaired stomach emptying."]},
 "f170/2.1.3.bowel":{area:"a2",section:"2.1.3",title:"How can disease of the colon or pancreas change what the organ does?",practice:"2.1.3",lines:["Link a growth or inflammation in the colon, or a growth in the pancreas, to its effect on digestion, absorption or blood glucose."]},
 "f170/3.1.1.sources":{area:"a3",section:"3.1.1",title:"Which gland makes each named hormone, and what does it do?",practice:"3.1.1",lines:["Name the gland or tissue that makes each hormone named in the course and say what the hormone does."]},
 "f170/2.2.3.tools":{area:"a2",section:"2.2.3",title:"How do a radial pulse reading and a colonoscopy help diagnosis?",practice:"2.2.3",lines:["Say what each tool shows, and give a benefit and a limit of each."]},
 "f170/3.2.2.planes":{area:"a3",section:"3.2.2",title:"How do a vertical and a transverse section show the brain and spinal cord?",practice:"3.2.2",lines:["Decide which kind of section an image shows and what it can and cannot show."]},
 "f170/1.1.5.inheritance":{area:"a1",section:"1.1.5",title:"How are characteristics inherited?",practice:"1.1.5",lines:["Predict offspring with a Punnett square and explain mitochondrial inheritance."]},
 "f170/1.2.2.nervousblood":{area:"a1",section:"1.2.2",title:"How are bone, nervous tissue and blood organised?",practice:"1.2.2",lines:["Explain why neurones differ and why blood is a tissue."]},
 "f170/2.1.2.vessels":{area:"a2",section:"2.1.2",title:"How does the structure of a blood vessel suit its function?",practice:"2.1.2",lines:["Compare arteries, veins and capillaries."]},
 "f170/2.1.2.liver":{area:"a2",section:"2.1.2",title:"How is the liver built to process blood?",practice:"2.1.2",lines:["Describe the two blood supplies, sinusoids and canaliculi."]},
 "f170/2.1.2.gut":{area:"a2",section:"2.1.2",title:"What happens in each part of the gut?",practice:"2.1.2",lines:["Link the stomach and intestines to their functions."]},
 "f170/2.1.2.kidney":{area:"a2",section:"2.1.2",title:"How does a kidney make urine?",practice:"2.1.2",lines:["Explain ultrafiltration, reabsorption and kidney failure."]},
 "f170/2.1.2.airways":{area:"a2",section:"2.1.2",title:"How does air reach the alveoli?",practice:"2.1.2",lines:["Trace the route of air and explain breathing in and out."]},
 "f170/2.1.2.bonemuscle":{area:"a2",section:"2.1.2",title:"How do muscle and bone work as organs?",practice:"2.1.2",lines:["Explain bone repair and muscle deterioration."]},
 "f170/2.1.4.artificial":{area:"a2",section:"2.1.4",title:"What can artificial organs and corrective surgery do?",practice:"2.1.4",lines:["Compare artificial organs with transplants."]},
 "f170/2.2.2.transport":{area:"a2",section:"2.2.2",title:"How do the blood and lymphatic systems serve the body?",practice:"2.2.2",lines:["Compare the blood and lymphatic systems."]},
 "f170/2.2.3.heartchecks":{area:"a2",section:"2.2.3",title:"What do blood pressure and an ECG show?",practice:"2.2.3",lines:["Say what each shows, with a benefit and a limit."]},
 "f170/2.2.3.othertests":{area:"a2",section:"2.2.3",title:"What can ultrasound, urinalysis, spirometry and a FeNO test show?",practice:"2.2.3",lines:["Say what each tool shows, with a benefit and a limit."]},
 "f170/3.2.1.divisions":{area:"a3",section:"3.2.1",title:"How is the nervous system organised, and how does it differ from hormonal control?",practice:"3.2.1",lines:["Relate the CNS and ANS and compare nervous with hormonal control."]},
 "f170/4.1.4.cultures":{area:"a4",section:"4.1.4",title:"What can plates and broths show, and how is the work kept safe?",practice:"4.1.4",lines:["Describe cultures on agar and in broth, and safety records."]},
 "f171/1.2.2.causes":{area:"a1",title:"Why do physiological disorders develop?",practice:"a1",lines:["Match disorders to causes and weigh polypharmacy."]},
 "f171/2.1.transplants":{area:"a2",title:"What can gene, cell and organ transplants treat?",practice:"a2",lines:["Match the therapy to the level of the fault."]},
 "f171/2.3.promotion":{area:"a2",title:"How do preventive strategies protect health?",practice:"a2",lines:["Give the reason for each preventive strategy."]},
 "f171/3.2.2.classes":{area:"a3",title:"How do subunit, toxoid and viral vector vaccines work, and why are boosters given?",practice:"a3",lines:["Compare vaccine types and explain boosters."]},
 "f171/4.1.practitioners":{area:"a4",title:"Who does what in a diagnosis?",practice:"a4",lines:["Describe five practitioners' roles and interpersonal skills."]},
 "f170/3.3.2.timing":{area:"a3",section:"3.3.2",title:"Why is ovulation periodic but sperm production continuous?",practice:"3.3.2",lines:["Explain how hormone patterns set the timing of egg release and sperm production."]},
 "f171/2.2.autoimmune":{area:"a2",title:"How are multiple sclerosis and rheumatoid arthritis managed?",practice:"a2",lines:["Explain why these diseases are managed, and what each kind of management does."]},
 "f170/3.3.1.variation":{area:"a3",section:"3.3.1",title:"Why can a reproductive system differ from the typical male or female pattern?",practice:"3.3.1",lines:["Explain how differences in hormone levels during development can lead to variations in sex traits."]},
 "f170/3.3.2.pregnancy":{area:"a3",section:"3.3.2",title:"What do hormones do in pregnancy and at birth?",practice:"3.3.2",lines:["Describe how oestrogen and progesterone support a pregnancy and how hormone changes help to start birth."]},
 "f170/1.1.2.units":{area:"a1",section:"1.1.2",title:"How do we compare sizes and find the volume of a cell?",practice:"1.1.2",lines:["Convert micrometres to nanometres and calculate how many times larger."]},
 "f170/1.1.2.powers":{area:"a1",section:"1.1.2",title:"How do you compare sizes in powers of 10?",practice:"1.1.2",lines:["Write small sizes in standard form and compare them by order of magnitude."]},
 "f170/1.1.2.uncertainty":{area:"a1",section:"1.1.2",title:"How can you check a measurement and a calculation?",practice:"1.1.2",lines:["Find a percentage uncertainty, and use an estimate to check an answer."]},
 "f170/1.1.4.linegraph":{area:"a1",section:"1.1.4",title:"How do you read a straight-line graph?",practice:"1.1.4",lines:["Find the slope and the intercept, and say what they mean."]},
 "f170/2.2.2.sketches":{area:"a2",section:"2.2.2",title:"What shape will the graph have?",practice:"2.2.2",lines:["Choose the shape of a sketch graph and sensible scales for real data."]},
 "f170/3.2.2.cord":{area:"a3",section:"3.2.2",title:"What can you see in a slice across the spinal cord?",practice:"3.2.2",lines:["Identify grey matter, white matter, the central canal and the meninges."]},
 "f170/3.3.1.male":{area:"a3",section:"3.3.1",title:"What does the male reproductive system look like from the side?",practice:"3.3.1",lines:["Name the parts in a side view and trace the route of sperm."]},
 "f170/4.1.1.capsule":{area:"a4",section:"4.1.1",title:"What is the outermost layer of some bacteria?",practice:"4.1.1",lines:["Name the layers around a bacterial cell in order and describe the capsule."]},
 "f171/3.1.antibodies":{area:"a3",title:"How do antibodies help to destroy pathogens?",practice:"a3",lines:["Explain neutralisation, opsonisation and complement activation."]},
 "f171/4.1.goodpractice":{area:"a4",title:"How do you take a measurement correctly?",practice:"a4",lines:["Describe good practice for six measurements and explain how a mistake changes a result."]},
 "f171/4.1.ranges":{area:"a4",title:"How do you compare a test result with the normal range?",practice:"a4",lines:["Compare results with a normal range and state the uncertainty of a reading."]},
 "f171/1.3.1.hospital":{area:"a1",title:"How are infections in hospital found and prevented?",practice:"a1",lines:["Explain how a swab finds the cause of a wound infection, and give exact precautions."]},
 "f171/2.1.plates":{area:"a2",title:"How do you test which antibiotic works best?",practice:"a2",lines:["Compare clear zones, explain the control disc and calculate an area."]},
 "f171/2.1.casts":{area:"a2",title:"Plaster or fibreglass: which cast is better?",practice:"a2",lines:["Compare two types of cast and choose one for a patient."]},
 "f171/2.2.nocure":{area:"a2",title:"Why can some diseases be managed but not cured?",practice:"a2",lines:["Explain why inherited, autoimmune and neurodegenerative diseases are managed."]},
 "f171/2.2.lines":{area:"a2",title:"What does y = mx + c tell you about a patient?",practice:"a2",lines:["Use the slope and the intercept of a line to describe and predict a change."]},
 "f171/4.2.1.averages":{area:"a4",title:"Which average should you use?",practice:"a4",lines:["Find the mean, the median and the mode, and choose the best one."]},
 "f171/4.1.calculations":{area:"a4",title:"How do you calculate with patient data?",practice:"a4",lines:["Round to significant figures, and calculate a percentage change, a fraction and a ratio."]},
 "f171/4.2.2.choosing":{area:"a4",title:"Which monitoring method suits the patient?",practice:"a4",lines:["Compare ways to monitor a patient and give reasons that fit the patient."]},
 "f171/5.2.trials":{area:"a5",title:"What makes a clinical trial fair?",practice:"a5",lines:["Explain control groups, placebos and samples, and find weaknesses in a plan."]},
 "f171/4.2.1.growth":{area:"a4",title:"What does a growth chart tell us about a child’s health?",practice:"4.2.1",lines:["Read percentile lines and explain what a fall across them could mean."]},
 "f171/2.1.diet":{area:"a2",title:"Why is a dietary programme introduced?",practice:"a2",lines:["Give reasons for introducing a dietary programme and say what it can and cannot do."]},
 "f171/2.2.therapies":{area:"a2",title:"What can exercise and cognitive therapy add to managing a disease?",practice:"a2",lines:["Say what exercise and cognitive therapy add to management, and why they do not cure."]},
 "f171/3.2.1.cancer":{area:"a3",title:"Why is cancer a topic in clinical immunology?",practice:"a3",lines:["Link a weaker immune response to cancer and say how clinical immunology tests help."]},
 "f170/3.1.2.effects":{area:"a3",section:"3.1.2",title:"Why do changes in blood glucose produce different symptoms?",practice:"3.1.2",lines:["Connect symptoms to their causes and compare the effects of activity in the two types of diabetes."]},
 "f173/3.3.1.tests":{area:"a3",section:"3.3.1",title:"What do Fehling's, Benedict's, Sudan III and emulsion tests show?",practice:"a3",lines:["Choose a chemical test for a sugar, lipid or protein and say how far the result can be trusted."]},
 "f173/3.4.blots":{area:"a3",section:"3.4",title:"Southern, Northern and Western blots: which molecule?",practice:"a3",lines:["Match each blot to DNA, RNA or protein and say where PCR fits."]},
 "f173/3.5.1.titration":{area:"a3",section:"3.5.1",title:"How does a titration find a concentration?",practice:"a3",lines:["Calculate a concentration from titration volumes and choose an indicator or instrument."]},
 "f174/3.2.1.aminogroups":{area:"a3",section:"3.2.1",title:"What does the liver do with the amino groups of amino acids?",practice:"a3",lines:["Distinguish transamination from deamination and explain why urea is made."]},
 "f172/1.3.1.evolution":{area:"a1",section:"1.3.1",title:"How do gene variants and recombination feed evolution?",practice:"a1",lines:["Explain how new alleles and new combinations give variation for natural selection."]},
 "f172/1.3.2.nationaldata":{area:"a1",section:"1.3.2",title:"When can a class's measurements be compared with national figures?",practice:"a1",lines:["Say what limits a comparison between a group and national statistics."]},
 "f173/3.1.strips":{area:"a3",section:"3.1",title:"What do reagent test strips tell us, and how far can we trust them?",practice:"a3",lines:["Say what a strip measures, how it is read, its limits and what a result can point to."]},
 "f173/3.2.1.cations":{area:"a3",section:"3.2.1",title:"How can we identify positive ions (cations)?",practice:"a3",lines:["Choose and read hydroxide, ammonium and flame tests."]},
 "f173/3.2.1.anions":{area:"a3",section:"3.2.1",title:"How do we test for anions?",practice:"a3",lines:["Choose and read the tests for carbonate, halide, sulfate and nitrate ions."]},
 "f173/3.5.2.colorimetry":{area:"a3",section:"3.5.2",title:"How does a colorimeter find a concentration?",practice:"a3",lines:["Explain blanks, wavelength, serial dilution and calibration curves."]},
 "f173/3.2.2.instruments":{area:"a3",section:"3.2.2",title:"How can instruments identify and measure ions?",practice:"a3",lines:["Compare AAS, AES and ICP-MS."]},
 "f173/3.4.centrifugation":{area:"a3",section:"3.4",title:"How does centrifugation separate blood and cell parts?",practice:"a3",lines:["Explain differential centrifugation."]},
 "f173/3.4.flowcytometry":{area:"a3",section:"3.4",title:"How does flow cytometry identify and count cells?",practice:"a3",lines:["Read a simple scatter plot."]},
 "f173/3.4.hplc":{area:"a3",section:"3.4",title:"How does HPLC separate and measure substances?",practice:"a3",lines:["Interpret retention times and peaks."]},
 "f173/3.4.electrophoresis":{area:"a3",section:"3.4",title:"What can electrophoresis separate?",practice:"a3",lines:["Compare DNA, protein, cell and ion electrophoresis."]},
 "f173/3.5.3.biosensors":{area:"a3",section:"3.5.3",title:"How do biosensors detect and measure biological molecules?",practice:"a3",lines:["Choose a biosensor and weigh its limits."]},
 "f172/2.1.2.chisquare":{area:"a2",section:"2.1.2",title:"Do the results fit the expected ratio?",practice:"a2",lines:["Use chi-squared on a genetic cross."]},
 "f172/2.2.1.genemutations":{area:"a2",section:"2.2.1",title:"How can a DNA sequence change?",practice:"a2",lines:["Recognise four types of gene mutation."]},
 "f172/2.2.2.acquired":{area:"a2",section:"2.2.2",title:"Are all mutations inherited?",practice:"a2",lines:["Compare acquired and inherited mutations."]},
 "f172/2.3.1.pedigrees":{area:"a2",section:"2.3.1",title:"What can a family tree tell us about a disorder?",practice:"a2",lines:["Classify disorders and read X-linked pedigrees."]},
 "f175/1.3.development":{area:"a1",section:"1.3",title:"How does a zygote develop into a fetus?",practice:"a1",lines:["Order the stages of development."]},
 "f175/2.2.careplan":{area:"a2",section:"2.2",title:"What goes into an antenatal care plan?",practice:"a2",lines:["Name the parts and the professionals."]},
 "f175/2.5.regulators":{area:"a2",section:"2.5",title:"How do NICE and integrated care boards affect antenatal care?",practice:"a2",lines:["Compare national guidance and local planning."]},
 "f175/3.4.fertilityplan":{area:"a3",section:"3.4",title:"What goes into a reproductive health plan?",practice:"a3",lines:["Name the parts and the professionals."]},
 "f172/2.1.1.incomplete":{area:"a2",section:"2.1.1",title:"What happens when neither allele is dominant?",practice:"a2",lines:["Distinguish incomplete dominance from codominance."]},
 "f173/2.3.haematology":{area:"a2",section:"2.3",title:"What can blood tests in haematology show?",practice:"a2",lines:["Describe blood counts, films, iron and blood typing."]},
 "f173/2.4.microbiology":{area:"a2",section:"2.4",title:"How are bacteria and fungi cultured and identified safely?",practice:"a2",lines:["Describe safe culturing, plates and media."]},
 "f173/2.5.immunoassays":{area:"a2",section:"2.5",title:"How do immunoassays detect a substance?",practice:"a2",lines:["Explain antibodies, labels and types of result."]},
 "f173/3.3.2.gcms":{area:"a3",section:"3.3.2",title:"How do GC, LC and mass spectrometry identify substances?",practice:"a3",lines:["Explain each technique and why they are combined."]},
 "f174/3.2.2.liverjobs":{area:"a3",section:"3.2.2",title:"What does the liver do with fats, stores and toxins?",practice:"a3",lines:["Describe fat metabolism, storage and detoxification."]},
 "f174/3.3.3.saltwater":{area:"a3",section:"3.3.3",title:"Why must salt and water be kept in balance?",practice:"a3",lines:["Explain salt, water potential and changing needs."]},
 "f174/4.2.2.biomarkers":{area:"a4",section:"4.2.2",title:"What can biomarkers in blood, urine, saliva and tissue show?",practice:"a4",lines:["Compare biomarkers and samples."]},
 "f174/4.3.1.management":{area:"a4",section:"4.3.1",title:"How are nutritional disorders treated, and who helps?",practice:"a4",lines:["Match treatments and describe who supports the person."]},
 "f175/3.2.images":{area:"a3",section:"3.2",title:"What can ultrasound and laparoscopy images show?",practice:"a3",lines:["Look for causes of infertility on ultrasound and laparoscopy images."]},
 "f175/3.3.preconception":{area:"a3",section:"3.3",title:"How can preconception care and fertility tests help?",practice:"a3",lines:["Describe preconception care and the main fertility tests."]},
 "f175/4.1.treatments":{area:"a4",section:"4.1",title:"Which treatment suits which cause of infertility?",practice:"a4",lines:["Match treatments to causes and describe regulation."]},
 "f173/4.2.skills":{area:"a1",section:"4.2",title:"What do hypothesis, variable, hazard and risk mean?",practice:"a1",lines:["Use the general terms of planning: hypotheses, variables, contamination, hazards and risks."]},
 "f173/4.3.recording":{area:"a1",section:"4.3",title:"How should data be recorded?",practice:"a1",lines:["Distinguish types of data and set out a results table."]},
 "f173/5.1.errors":{area:"a1",section:"5.1.2",title:"How are anomalies and errors recognised?",practice:"a1",lines:["Tell anomalies, measurement errors and systematic errors apart."]},
 "f173/2.1.count":{area:"a2",section:"2.1",title:"How many red blood cells are in a microlitre?",practice:"a2",lines:["Estimate red cell concentration from a known volume and dilution."]},
 "f171/5.3":{area:"a5",section:"5.3",title:"When can patient information be shared?",practice:"5.3",lines:["Identify the purpose, the authority and the minimum information needed."]},
 "f171/1.2.1.hiatus":{area:"a1",title:"Hiatus hernia and reflux",practice:"f171-hiatus-mechanism-transfer",lines:[
  "In a sliding hiatus hernia, the junction between the oesophagus and stomach and part of the upper stomach move above the diaphragm.",
  "This can weaken the barrier to reflux. Reflux can irritate the oesophagus and cause heartburn, but a hernia may cause no symptoms."
 ]},
 "f170/3.1.2.water":{area:"a3",section:"3.1.2",title:"What can blood measurements tell us about water balance?",practice:"3.1.2",lines:["Compare the effects of water loss on plasma concentration and arterial pressure."]},
 "f171/1.2.1.pkd":{area:"a1",title:"Polycystic kidney disease and filtration",practice:"1.2.1",lines:[
  "In autosomal dominant polycystic kidney disease, enlarging cysts can damage functioning kidney tissue.",
  "As the kidneys filter less well, urea builds up in the blood."
 ]},
 "f170/3.2.1.trace":{area:"a3",section:"3.2.1",title:"How do you read a nerve impulse trace?",practice:"3.2.1",lines:["Follow the voltage at one point on an axon over time."]},
 "f174/1.1":{area:"a1",section:"1.1",title:"How do you draw glucose and an amino acid?",practice:"a1",lines:["Draw the units that form starch and proteins."]},
 "f171/1.2.1.hodgkin":{area:"a1",title:"Hodgkin lymphoma and lymph nodes",practice:"f171-hodgkin-mechanism-transfer",lines:[
  "Hodgkin lymphoma is a cancer of lymphatic tissue. Affected nodes may enlarge as tumour tissue and surrounding inflammatory cells accumulate.",
  "The effects depend on the sites involved. A swollen node or a report of night sweats alone cannot establish the diagnosis."
 ]}
};
function indexComparisons(){
 for(const [key,lesson] of Object.entries(window.KeystoneHumanLessons || {})){
 const area=key==="f173/2.1.calibration"?"a2":/^f170\/2\.1\.3\./.test(key)?"a2":(/^f171\/1\.[23]\.1\./.test(key)||/^f170\/1\.1\.[1345]\./.test(key))?"a1":null;
 if(area && lesson.title && !focusedLessons[key]){
  focusedLessons[key]={area,section:key.split("/")[1].split(".").slice(0,3).join("."),title:lesson.title,practice:lesson.practice || key.split("/")[1].split(".").slice(0,3).join("."),lines:lesson.explain};
 }
}
}
indexComparisons();
function lessonFor(unit,id){return (window.KeystoneHumanLessons||{})[unit+"/"+id];}
var buildPractice={
 "f170/1.1.2":"p-cell-actual-width",
 "f170/1.1.3":"p-cell-protein-route",
 "f170/1.1.4":"p-cell-membrane-transport",
 "f170/1.1.5":"p-cell-stage-metaphase",
 "f170/2.1.2":"p-phys-heart-septum",
 "f170/2.1.3":"p-phys-homeostasis-cross",
 "f170/2.1.4":"p-phys-transplant",
 "f170/2.2.2":"p-phys-homeostasis-cross",
 "f170/2.2.3":"p-phys-peakflow-technique",
 "f170/3.1.1":"p-endo-insulin-loop",
 "f170/3.1.2":"p-endo-type1",
 "f170/3.3.1":"p-endo-gametes",
 "f170/4.1.1":"p-micro-gram",
 "f170/4.1.4":"p-micro-culture-phases",
 "f171/1.2.1":"p-health-copd",
 "f171/1.2.1.pkd":"p-f171-pkd-physiology",
 "f171/4.1":"p-health-bp-repeat",
 "f171/2.1":"p-f171-local-systemic",
 "f171/2.2":"p-health-parkinsons-therapy",
 "f171/a2":"p-f171-local-systemic",
 "f171/2.3":"p-f171-treatment-prevention",
 "f171/a3":"p-f171-antigen-antibody-complex",
 "f171/3.2.1":"p-f171-transplant-immunosuppression",
 "f171/3.2.2":"p-f171-vaccine-types",
 "f171/4.2.1":"p-health-screening",
 "f171/a4":"p-f171-monitoring-repeats",
 "f171/4.2.2":"p-f171-monitoring-repeats",
 "f171/a5":"p-f171-research-designs"
};
function practiceScope(unit,id){
 var point=buildPractice[unit+"/"+id];
 return point&&window.KeystoneHumanProgressions?.get(point)?point:null;
}
function topicPracticeScope(unit,id){
 if(lessonFor(unit,id)?.reviseWith)return "lesson-"+id+"-revise";
 // Lessons marked practice:false use their own authored Revise set when one exists (catchup = lesson id, non-stretch).
 // These lessons' earlier mapped scopes did not open a Revise set, so they use their own lesson set.
 const ownRevise={"f171/1.3.1.bacteria":1,"f171/1.3.1.protozoa":1,"f171/1.3.1.worms":1};
 if(lessonFor(unit,id)?.practice===false||ownRevise[unit+"/"+id]){
  const own=(window.KeystoneHumanChallenges?.questions||[]).some(q=>q.unit===unit&&q.catchup===id&&q.level!=="stretch");
  return own?"lesson-"+id+"-revise":null;
 }
 // An applied lesson (such as 4.1.ranges) with at least four Revise questions of its own opens those, not the set for the whole topic or section.
 if(/^\d+(?:\.\d+)*\.[a-z]/.test(id)&&(window.KeystoneHumanChallenges?.questions||[]).filter(q=>q.unit===unit&&q.catchup===id&&q.level!=="stretch").length>=4)return "lesson-"+id+"-revise";
 return focusedLessons[unit+"/"+id]?.practice||lessonFor(unit,id)?.practice||({"f173/a3":"3.4","f177/a3":"2.6","f174/3.1.2":"a3","f174/4.3.3":"a4"})[unit+"/"+id]||id;
}
function buildLink(unit,id,origin){
 var scope=practiceScope(unit,id);
 var label=unit==="f170"&&id==="3.1.2"?"Explore type 1 diabetes and insulin replacement":unit==="f170"&&id==="3.3.1"?"Practise sperm production and maturation":"Build understanding";
 return scope?'<a data-hb-build href="#challenge/'+esc(unit)+'/'+esc(scope)+'?from='+esc(origin)+'">'+esc(label)+'</a>':"";
}
function questionReturn(origin){
 var engine=window.KeystoneHumanChallenge;
 return engine&&(engine.resumeRoute(origin)||engine.resumeRoute(origin.replace(/\/\d+$/,"")));
}
function sameQuestionSet(href,other){
 return Boolean(href&&other&&href.split("?")[0]===other.split("?")[0]);
}
function skillLinks(unit,id,lesson){
 var library=window.KeystoneHumanSkills;
 if(!library||!lesson.skills)return "";
 return '<details class="hb-prerequisite"><summary>Practise a related method</summary><ul>'+
  lesson.skills.map(function(skillId){
   var skill=library.get(skillId);
   if(!skill)return "";
   return '<li><a href="#skills/'+skill.unit+'/'+skill.id+'?from=catchup/'+unit+'/'+id+'">'+
    esc(skill.name)+'</a><p>'+esc(skill.description)+'</p></li>';
  }).join("")+'</ul></details>';
}
function practiceLabel(unit,id,topic){
 var labels={"2.1":"Practise treatment decisions","2.3":"Practise prevention and early detection","3.2.1":"Practise immune dysfunction","3.2.2":"Practise vaccine types","4.2.1":"Practise interpreting screening results","4.2.2":"Practise monitoring and repeat measurements"};
 if(unit==="f170"&&id==="1.1.5.meiosis")return "Practise crossing over";
 return (unit==="f171"&&labels[id])||"Practise "+topic.replace(/\S+/g,function(w){return /[A-Z].*[A-Z]/.test(w)?w:w.toLowerCase();});
}
// Lessons that open a simulation. Bacteria and antibiotics: F170 4.1.3 and 4.1.4 (sampling, aseptic technique, bacterial growth) and F171 2.1 (treating disease). F173 2.1 calibration opens the cheek cell page; F173 a3 opens the A-level chromatography (Rf) page. Cell fractionation: F170 1.1.2 and F173 3.4 (centrifugation).
var BACTERIA_SIM="/human-biology/bacteria-antibiotics/",FRACTION_SIM="/teaching/simulations/cell-fractionation/?course=hb&mode=guided";   /* a lesson link opens the simulation in Guided (see /assets/sim-modes.js) */
var simulationLessons={"f170/4.1.3":BACTERIA_SIM,"f170/4.1.4":BACTERIA_SIM,"f171/a2":BACTERIA_SIM,"f170/1.1.2":FRACTION_SIM,"f173/3.4.centrifugation":FRACTION_SIM,"f173/2.1.calibration":"/human-biology/cheek-cells/","f173/a3":"/alevel/chromatography/"};
function simulationLink(unit,id){
 if(!simulationLessons[unit+"/"+id])return "";
 var eye=window.KeystoneHumanChallenge&&window.KeystoneHumanChallenge.icon?window.KeystoneHumanChallenge.icon("eye"):"";
 return '<p class="hb-model-link"><a data-hb-simulation href="'+simulationLessons[unit+"/"+id]+'" target="_blank" rel="noopener">'+eye+'Open simulation<span class="sr-only"> (opens in a new tab)</span></a></p>';
}
// The unit overviews show the simulation under the last F170 bacteria lesson (4.1.4) and under F171 Area 2 (treating disease), so it can be found without opening a lesson first.
function simulationRow(unit,id){
 if(!((unit==="f170"&&id==="4.1.4")||(unit==="f171"&&id==="a2")))return "";
 return '<a class="lesson hb-lesson-link hb-lesson-sub" data-hb-simulation-row href="/human-biology/bacteria-antibiotics/" target="_blank" rel="noopener"><div><span class="hb-sub-kicker">Simulation</span><strong>Bacteria and antibiotics: open simulation<span class="sr-only"> (opens in a new tab)</span></strong></div></a>';
}
function relatedLinks(unit,id,origin,practice,label,back){
 const build=buildLink(unit,id,origin);
 const resume=back?'<a data-hb-resume href="#'+esc(back)+'">Resume question set</a>':"";
 const practiceLink=!practice||sameQuestionSet(practice,back)?"":'<a data-hb-practice href="#'+esc(practice)+'">'+esc(label)+'</a>';
 const exactLessonPractice=unit==="f170"&&lessonFor(unit,id)?.practice;
 const transplantTopic=unit==="f170"&&id==="2.1.4";
 const activities=transplantTopic?["kidney-evidence","dialysis-judgement"].map(key=>window.KeystoneTransplantActivities?.get(key)).filter(Boolean).map(activity=>
  '<a href="#challenge/f170/'+activity.id+'?from=catchup/f170/2.1.4">'+esc(activity.title)+'</a>').join(""):"";
 const primary=activities+(exactLessonPractice?(resume||practiceLink):resume+build+(!resume&&!build?practiceLink:""));
 let further=exactLessonPractice?build+(resume?practiceLink:""):(build||resume?practiceLink:"");
 if(transplantTopic)further+='<a href="#challenge/f170/p-phys-treatment-types">Classify surgery, transplantation and artificial support</a>';
 const focused=unit==="f170"&&window.KeystoneHumanProgressions?.tissueRoutes?.[id];
 if(focused?.sectionRevise){
  const activity="revise/f170/"+id+"?from="+origin;
  if(!sameQuestionSet(activity,back))further+='<a href="#'+esc(activity)+'">'+esc(focused.title)+'</a>';
 }
 const other=lessonFor(unit,id)?.further || [];
 for(const [route,title] of other){
  const href=route.startsWith("challenge/")?route+"?from="+origin:route;
  further+='<a href="#'+esc(href)+'">'+esc(title)+'</a>';
 }
 if(unit==="f170"&&sectionById[id])further+='<a href="#cards/'+esc(id)+'">Flashcards for this topic</a>';
 if(unit==="f171"){
  const deck=(window.KeystoneF171Recall||[]).find(d=>d[0]===id);
  further+='<a href="#'+(deck?"cards/f171-"+id:"flashcards/f171")+'">'+(deck?"Flashcards for this topic":"F171 flashcards")+'</a>';
 }
 return '<nav class="hb-teach-related" aria-label="Related learning">'+simulationLink(unit,id)+primary+
  (further?'<h2 class="hb-related-heading">'+(other.length?'Related learning and practice':'More practice for this topic')+'</h2><div class="hb-teach-related-more">'+further+'</div>':"")+'</nav>';
}
function showHome(render){
 var h='<div class="k-wrap">'+crumb("home","Home")+'<div class="k-unit-hero"><div class="k-eyebrow">Your learning companion</div><h1>Learn</h1><p>Choose a unit to find explanations and worked examples.</p></div><div class="k-unit-tiles">';
 units.forEach(function(u){
  h+='<a class="k-unit-tile k-catchup-tile" href="#catchup/'+u.id+'"><span class="k-icon">'+window.KeystoneHumanChallenge.icon("book")+'</span><span><small>'+u.id.toUpperCase()+(" · "+unitKind(u.id))+'</small><strong>'+esc(u.title)+'</strong><em>'+u.areas.length+' learning areas</em></span><span aria-hidden="true">›</span></a>';
 });
 h+='</div><p class="k-small-note">Guided lessons and short recaps cover selected content. NEA units use general examples for independent learning.</p></div>';
 render(h);
}
function focusedLessonLinks(unit,area,includeHeading=true){
 const links=Object.entries(focusedLessons).filter(([key,lesson])=>key.startsWith(unit+"/")&&lesson.area===area);
 return (includeHeading&&links.length?'<h3 class="hb-focused-heading">Focused lessons</h3>':'')+links.map(([key,lesson])=>'<a class="lesson hb-lesson-link" href="#catchup/'+
  esc(key)+'"><div><strong>'+esc(lesson.title)+'</strong></div></a>').join("");
}
// Extra lessons sit directly under the numbered lesson whose section they belong to.
function focusedSubRows(unit,sectionId){
 // Further lessons within the same specification section: numbered as parts, not presented as optional extension.
 return Object.entries(focusedLessons).filter(([key,lesson])=>key.startsWith(unit+"/")&&lesson.section===sectionId).map(([key,lesson],i)=>'<a class="lesson hb-lesson-link hb-lesson-sub" href="#catchup/'+esc(key)+'"><div><span class="hb-sub-kicker">In context ('+(i+1)+')</span><strong>'+esc(contextTitles[key]||lesson.title)+'</strong></div></a>').join("");
}
function areaLessons(unit,a,heading){
 var h="";
  if(unit==="f170"){
   h+='<section class="hb-learn-sections">'+(heading?'<h2>'+esc(a.title)+'</h2>':'')+'<div class="lesson-list">';
   a.sections.forEach(function(s){h+='<a class="lesson hb-lesson-link" href="#catchup/'+unit+'/'+esc(s.id)+'"><div><span class="num">'+esc(s.id)+'</span><strong>'+esc(s.title)+'</strong></div></a>'+focusedSubRows(unit,s.id)+simulationRow(unit,s.id);});
   h+='</div></section>';
  }else{
   const hasFocusedLessons=unit==="f171"&&["a1","a2","a3","a4"].includes(a.code);
   h+=(unit==="f171"?'<section class="hb-unit-area hb-unit-area-f171">':'')+'<a class="k-area k-catchup-area" href="#catchup/'+unit+'/'+a.code+'"><span class="k-area-num">'+a.code.slice(1)+'</span><span class="k-area-label"><strong>'+esc(a.title)+'</strong><small>'+(lessonFor(unit,a.code)?'Guided lesson':'Short recap')+'</small></span><span aria-hidden="true">›</span></a>'+(hasFocusedLessons?'<h3 class="hb-focused-heading">Focused lessons</h3><div class="hb-area-lesson-links">':'');
   if(unit==="f173"&&a.code==="a1") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f175"&&a.code==="a1")h+=focusedLessonLinks(unit,a.code);
   if(unit==="f173"&&a.code==="a2"){ indexComparisons(); h+=focusedLessonLinks(unit,a.code); }
   if(unit==="f171"&&a.code==="a1"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f171/1.2.1">Airway and alveolar damage</a></div>'+focusedLessonLinks(unit,a.code,false);
   }
   if(unit==="f171"&&a.code==="a2"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f171/2.1">Choosing a treatment</a><a class="button secondary" href="#catchup/f171/2.2">Managing symptoms and function</a><a class="button secondary" href="#catchup/f171/2.3">Prevention and early detection</a></div>';
    h+=simulationRow(unit,a.code);
   }
   if(unit==="f171"&&a.code==="a4"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f171/4.1">Choosing a physiological measurement</a><a class="button secondary" href="#catchup/f171/4.2.1">Interpreting screening results</a><a class="button secondary" href="#catchup/f171/4.2.2">Taking repeat measurements</a></div>';
   }
   if(unit==="f171"&&a.code==="a3"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f171/3.2.1">Immune dysfunction</a><a class="button secondary" href="#catchup/f171/3.2.2">Vaccine types</a></div>';
   }
   if(unit==="f172"&&a.code==="a1") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f174"&&a.code==="a1")h+=focusedLessonLinks(unit,a.code);
   if(unit==="f171"&&a.code==="a5") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f172"&&a.code==="a2") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f174"&&a.code==="a2") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f174"&&a.code==="a4"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f174/4.2.1">Reading a child’s growth chart</a><a class="button secondary" href="#catchup/f174/4.3.3">Evidence for complementary support</a></div>';
   }
   if(unit==="f174"&&a.code==="a3"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f174/3.1.2">Physical activity and energy needs</a></div>';
   }
   if(unit==="f175"&&a.code==="a4") h+=focusedLessonLinks(unit,a.code);
   if(unit==="f175"&&a.code==="a2"){
    h+='<div class="companion-lesson-actions"><a class="button secondary" href="#catchup/f175/2.1">First antenatal appointment</a><a class="button secondary" href="#catchup/f175/2.4">Interpreting signs of pre-eclampsia</a></div>';
   }
   // Any focused lesson registered for this area and not listed above is listed here, so every lesson can be reached from the unit page.
   {const unlisted=Object.entries(focusedLessons).filter(([key,lesson])=>key.startsWith(unit+"/")&&lesson.area===a.code&&!h.includes('#catchup/'+key+'"'));
    h+=unlisted.map(([key,lesson])=>'<a class="lesson hb-lesson-link" href="#catchup/'+esc(key)+'"><div><strong>'+esc(lesson.title)+'</strong></div></a>').join("");}
   if(hasFocusedLessons)h+='</div>';
   if(unit==="f171")h+='</section>';
  }
 return h;
}

/* Topic-area lesson rows and the lesson-end "Next steps" block share one ordered list,
   read from the same markup the Learn list already shows, so the two cannot drift apart. */

/* Topic-page labels. Main rows use the OCR v8 specification wording for their number; every other
   lesson is an "In context" lesson within the section above it, with a short title. */
const specTitles={
 f170:{"1.1.1":"Generalised human cell and cell specialisation","1.1.2":"Observing cells and organelles","1.1.3":"Link between organelle structure and function","1.1.4":"Structure and function of the cell surface membrane","1.1.5":"Mitosis and meiosis","1.2.1":"Definition of a tissue","1.2.2":"The link between tissue structure and function","1.2.3":"Use of tissues in research and development","2.1.1":"The concept of human physiology","2.1.2":"The organ","2.1.3":"Biological basis of disease/failure of organs","2.1.4":"Transplanted and artificial organs","2.2.1":"The system","2.2.2":"Structure and function of different systems","2.2.3":"Measuring the activity of systems","3.1.1":"The endocrine system and homeostasis","3.1.2":"Monitoring homeostasis","3.2.1":"The structure and function of the nervous system","3.2.2":"Basic features of the brain and spinal cord","3.3.1":"Structure and function of the reproductive system","3.3.2":"Hormonal control of gametogenesis","3.3.3":"Reproductive changes during ageing","4.1.1":"Features of bacteria found in humans","4.1.2":"Features of fungi found in humans","4.1.3":"Location of bacteria in the human body and external environment","4.1.4":"Reproduction and culture of bacteria","4.1.5":"Viruses","4.2":"Beneficial microbes"},
 f171:{"a1":"Topic overview","a2":"Topic overview","a3":"Topic overview","a4":"Topic overview","a5":"Topic overview","1.1":"Definitions of health and disease","1.2.1":"Physiological disorders/diseases and their effects","1.2.2":"Causes of physiological disorders/diseases","1.3.1":"Causes of communicable diseases","1.3.2":"Effects of communicable diseases","2.1":"Curative therapies","2.2":"Management therapies","2.3":"Preventative therapies","3.1":"The immune system","3.2.1":"Clinical immunology as the study of disease caused by immune system dysfunction","3.2.2":"Vaccines","4.1":"Diagnostic techniques","4.2.1":"Groups requiring monitoring","4.2.2":"Methods of monitoring","5.1.1":"Types of health data gathered","5.1.2":"The process of analytics","5.2":"Research","5.3":"Confidentiality"}
};
const contextTitles={
 "f170/1.1.1.surfaces":"Cell surfaces","f170/1.1.1.signals":"Rod cells","f170/1.1.1.muscle":"Muscle cells","f170/1.1.2.counting":"Counting cells",
 "f170/1.1.3.evidence":"Organelle evidence","f170/1.1.4.surface":"Membrane components","f170/1.1.5.meiosis":"Chromosomes in meiosis",
 "f170/2.1.3.cirrhosis":"Cirrhosis",
 "f171/1.2.1.hiatus":"Reflux","f171/1.2.1.pkd":"Polycystic kidney disease","f171/1.2.1.hodgkin":"Hodgkin lymphoma",
 "f171/1.2.1.movement":"Motor neurone disease and Parkinson’s","f171/1.2.1.aorta":"Aortic aneurysm and hypertension","f171/1.2.1.airways":"Asthma and COPD",
 "f171/1.2.1.digestive":"Crohn’s disease and hiatus hernia","f171/1.2.1.renal":"Nephritis and polycystic kidney disease","f171/1.2.1.oxygen":"Cystic fibrosis and anaemia",
 "f171/1.2.1.tissues":"MS, arthritis, melanoma and rickets","f171/1.3.1.viruses":"COVID-19 and HIV","f171/1.3.1.bacteria":"Lyme disease, MRSA and TB",
 "f171/1.3.1.fungi":"Thrush and histoplasmosis","f171/1.3.1.protozoa":"Malaria and toxoplasmosis","f171/1.3.1.worms":"Fasciolosis and hydatid disease"
};
// A lesson is a main row when its id is a specification number (or an F171 topic-area overview) with known wording.
// F171 1.2.1 has no overview lesson: its numbered lesson teaches only airway and alveolar damage, so it is shown In context under a 1.2.1 heading.
const notMain={"f171/1.2.1":"Airways and alveoli"};
function mainSpecTitle(unit,id){return specTitles[unit]?.[id]||"";}
function rowLabel(unit,item){
 const spec=notMain[unit+"/"+item.id]?"":mainSpecTitle(unit,item.id);
 if(notMain[unit+"/"+item.id])return {main:false,num:"",title:notMain[unit+"/"+item.id]};
 return spec?{main:true,num:/^\d/.test(item.id)?item.id:"",title:spec}:{main:false,num:"",title:contextTitles[unit+"/"+item.id]||item.title};
}
function stripTags(html){return String(html).replace(/<span class="(?:num|hb-sub-kicker|sr-only)">[\s\S]*?<\/span>/g,"").replace(/<small>[\s\S]*?<\/small>/g,"").replace(/<[^>]+>/g," ").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();}
function areaLessonItems(unit,a){
 const html=areaLessons(unit,a,false),items=[],seen=new Set();
 const re=/<a ([^>]*)href="#catchup\/(f17[0-7])\/([a-z0-9.]+)"[^>]*>([\s\S]*?)<\/a>/g;let m;
 while((m=re.exec(html))){
  if(m[2]!==unit||seen.has(m[3]))continue;seen.add(m[3]);
  const strong=/<strong>([\s\S]*?)<\/strong>/.exec(m[4]);
  const num=unit==="f170"?(/<span class="num">([\s\S]*?)<\/span>/.exec(m[4])||[])[1]:"";
  items.push({unit,id:m[3],area:a.code,title:stripTags(strong?strong[1]:m[4]),num:num||"",sub:/hb-lesson-sub/.test(m[1])});
 }
 return placeAfter(unit==="f170"?items:inSpecOrder(items));
}
/* Outside F170 the list is built in several parts, so lessons are put in the order of the specification numbers. Without this, a topic page repeats
   its headings (2.1, 2.3, 2.2, 2.1 …). The topic overview stays first, and lessons with the same number keep the order in which they are registered. */
const lessonAfter={"1.3.1.hospital":"1.3.1.bacteria","1.1.4.linegraph":"1.1.4.surface"};
function inSpecOrder(items){
 const parts=id=>(/^\d+(?:\.\d+)*/.exec(id)||["0"])[0].split(".").map(Number);
 const compare=(x,y)=>{const a=parts(x.id),b=parts(y.id);for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]??-1)-(b[i]??-1);if(d)return d;}return (/[a-z]/.test(x.id)&&/^\d/.test(x.id)?1:0)-(/[a-z]/.test(y.id)&&/^\d/.test(y.id)?1:0);};
 return items.map((item,i)=>({item,i})).sort((x,y)=>compare(x.item,y.item)||x.i-y.i).map(x=>x.item);
}
/* A few lessons come straight after a named lesson of the same section. */
function placeAfter(items){
 const sorted=[...items];
 for(const [id,after] of Object.entries(lessonAfter)){
  const from=sorted.findIndex(x=>x.id===id),to=sorted.findIndex(x=>x.id===after);
  if(from>=0&&to>=0&&from<to){const [moved]=sorted.splice(from,1);sorted.splice(to,0,moved);}
 }
 return sorted;
}
function lessonSequence(unit){
 const u=units.find(item=>item.id===unit);
 return u?u.areas.flatMap(area=>areaLessonItems(unit,area)):[];
}
function lessonRouteTargets(unit,id){
 const origin="catchup/"+unit+"/"+id;
 const revise=lessonRevision(unit,id,origin,topicPracticeScope(unit,id)).href||"";
 const challenge=window.KeystoneHumanChallenge?.lessonChallengeRoute(unit,id,origin)||"";
 return {learn:origin,revise,challenge};
}
function areaSkillLinks(unit,items){
 const library=window.KeystoneHumanSkills;if(!library)return "";
 const ids=[...new Set(items.flatMap(item=>lessonFor(unit,item.id)?.skills||[]))].map(id=>library.get(id)).filter(Boolean);
 if(!ids.length)return "";
 return '<section class="hb-area-skills" aria-labelledby="hb-area-skills-heading"><h2 id="hb-area-skills-heading">Skills used in this topic</h2><ul>'+
  ids.map(skill=>'<li><a href="#skills/'+skill.unit+'/'+skill.id+'">'+esc(skill.name)+'</a></li>').join("")+'</ul></section>';
}

/* Lessons a pupil has marked as done, on this device only. */
const DONE_KEY="narajos-hb-lessons-done";
function doneMap(){try{return JSON.parse(localStorage.getItem(DONE_KEY)||"{}")||{};}catch(_){return {};}}
function isDone(unit,id){return !!doneMap()[unit+"/"+id];}
function setDone(unit,id,on){const m=doneMap();if(on)m[unit+"/"+id]=1;else delete m[unit+"/"+id];try{localStorage.setItem(DONE_KEY,JSON.stringify(m));return true;}catch(_){return false;}}
function areaProgress(unit,a){const items=areaLessonItems(unit,a);return {done:items.filter(it=>isDone(unit,it.id)).length,total:items.length};}
document.addEventListener("click",function(e){
 const b=e.target.closest&&e.target.closest("[data-hb-done]");if(!b)return;
 const [unit,id]=b.getAttribute("data-hb-done").split("|"),on=b.getAttribute("aria-pressed")!=="true";
 if(!setDone(unit,id,on)){b.nextElementSibling&&(b.nextElementSibling.textContent="Could not save on this device.");return;}
 document.querySelectorAll('[data-hb-done="'+b.getAttribute("data-hb-done")+'"]').forEach(x=>{x.setAttribute("aria-pressed",on?"true":"false");x.innerHTML=doneLabel(on);});
 const st=b.nextElementSibling;if(st)st.textContent=on?"Marked as done on this device.":"";
});
function doneLabel(on){return on?'<span aria-hidden="true">✓</span> Done':'Mark lesson as done';}
/* Lesson hub (docs/learning-and-ui-standards.md): one box per lesson. The whole box opens Learn, one Revise button
   sits inside it, and icons under the title show what else the lesson has. The drawings match the A-level set. */
const HUB_ICONS={
 skill:["Maths skill",'<rect x="6" y="3.5" width="12" height="17" rx="2" fill="var(--hub-paper)"/><rect x="8.5" y="6" width="7" height="3.5" rx=".8" fill="#7fc59a"/><path d="M9 13h.01M12 13h.01M15 13h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01" stroke-width="2.2"/>'],
 simulation:["Simulation",'<rect x="3.5" y="5" width="17" height="14" rx="2" fill="var(--hub-paper)"/><path d="M7 10h10M7 14.5h10"/><circle cx="10" cy="10" r="1.9" fill="#3b82c4"/><circle cx="14.500" cy="14.500" r="1.9" fill="#3b82c4"/>'],
 challenge:["Challenge",'<path d="M12 3.6l2.5 5.2 5.700.8-4.100 4 1 5.700L12 16.600 6.900 19.300l1-5.700-4.100-4 5.700-.8z" fill="#e8823f"/>'],
 revise:["Revise",'<path d="M19.500 12a7.500 7.500 0 0 1-13.200 4.900M4.500 12a7.500 7.500 0 0 1 13.200-4.900" stroke="#00a38a" stroke-width="2.800"/><path d="M18.100 3.200v4.200h-4.200M5.900 20.800v-4.200h4.200" stroke="#00a38a" stroke-width="2.800"/>'],
 practical:["Required practical",'<path d="M9.200 3h5.600M10 3v5.800L5.200 18.300A1.800 1.800 0 0 0 6.800 21h10.400a1.800 1.800 0 0 0 1.600-2.700L14 8.800V3z" fill="var(--hub-paper)"/><path d="M7.900 14.500h8.200l1.900 3.700a.9.9 0 0 1-.8 1.300H6.800a.9.9 0 0 1-.8-1.300z" fill="#2fa7a0" stroke="none"/>'],
 practice:["Independent Practice",'<path d="M3.500 21h9"/><path d="M19.600 3.600a2 2 0 0 1 1.900 3.300L10 19.500l-4.600 1.400 1.200-4.700z" fill="#8a63d2"/><path d="M16.200 6.200l3 3"/>'],
 exam:["Exam skill",'<rect x="5" y="4.500" width="14" height="16" rx="2" fill="var(--hub-paper)"/><rect x="9" y="2.800" width="6" height="3.400" rx="1.200" fill="#e0a526"/><path d="M8.500 13.200l2.400 2.400 4.600-5.200" stroke="#2f9e5b" stroke-width="2.200"/>'],
 video:["Video",'<rect x="2.500" y="4.500" width="19" height="15" rx="3" fill="var(--hub-paper)"/><path d="M10 8.800l5.200 3.200-5.200 3.200z" fill="#d94f4f"/>'],
 cards:["Flashcards",'<rect x="7.500" y="4" width="12" height="13" rx="2" fill="var(--hub-paper)"/><rect x="4.500" y="7" width="12" height="13" rx="2" fill="#f2c94c"/><path d="M7.500 12h6M7.500 15.500h4"/>']
};
function hubIcon(kind){return '<svg class="hub-icon-svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+HUB_ICONS[kind][1]+'</svg>';}
function hubFinePointer(){return !!(window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches);}
/* What else a lesson has, always in this order: video, Independent Practice, required practical, simulation, maths skills, exam skill, Challenge last; Revise is the button at the far right. */
function lessonExtras(unit,id){
 const out=[],library=window.KeystoneHumanSkills;
 /* A required practical shows only when the lesson has one: set practical:{href,name} on the lesson. None exist for Human Biology yet. */
 const lesson=lessonFor(unit,id)||{},prac=lesson.practical;
 /* Same rule for the other A-level kinds: each shows only when the lesson sets it. video:{href,name}, practice:{href,name}, exam:{href,name}. None exist for Human Biology yet. */
 if(lesson.video?.href)out.push({kind:"video",label:"Video: "+(lesson.video.name||"this lesson"),text:"Video",href:lesson.video.href,newTab:true});
 if(lesson.practice&&lesson.practice.href)out.push({kind:"practice",label:"Independent Practice: "+(lesson.practice.name||"this lesson"),text:"Independent Practice",href:lesson.practice.href});
 if(prac?.href)out.push({kind:"practical",label:"Required practical: "+(prac.name||"this lesson"),text:"Required practical",href:prac.href});
 if(lesson.exam?.href)out.push({kind:"exam",label:"Exam skill: "+(lesson.exam.name||"this lesson"),text:"Exam skill",href:lesson.exam.href});
 if((unit==="f170"&&id==="4.1.4")||(unit==="f171"&&id==="a2"))out.push({kind:"simulation",label:"Simulation: bacteria and antibiotics",text:"Simulation",href:"/human-biology/bacteria-antibiotics/",newTab:true});
 if(simulationLessons[unit+"/"+id]===FRACTION_SIM)out.push({kind:"simulation",label:"Simulation: cell fractionation",text:"Simulation",href:FRACTION_SIM,newTab:true});
 (lessonFor(unit,id)?.skills||[]).map(k=>library?.get(k)).filter(Boolean).forEach(skill=>out.push({kind:"skill",label:"Maths skill: "+skill.name,text:skill.name,href:"#skills/"+skill.unit+"/"+skill.id}));
 const t=lessonRouteTargets(unit,id);
 if(t.challenge)out.push({kind:"challenge",label:"Challenge",text:"Challenge",href:"#"+t.challenge,tab:true});
 return {extras:out,targets:t};
}
function hubRowIcon(x,title,links){
 const attrs=' class="hub-row-icon" data-icon="'+x.kind+'" data-tip="'+esc(x.label)+'"';
 return links?'<a'+attrs+' href="'+esc(x.href)+'"'+(x.newTab?' target="_blank" rel="noopener"':'')+' aria-label="'+esc(x.label+": "+title)+(x.newTab?" (opens in a new tab)":"")+'">'+hubIcon(x.kind)+'</a>':
  '<span'+attrs+'>'+hubIcon(x.kind)+'<span class="sr-only">'+esc(x.label)+'</span></span>';
}
/* Section headings as printed in the OCR specification (Cambridge Advanced National in Human Biology, version 4, May 2025). */
const SECTION_TITLES={
 f170:{"1.1":"Key features of the cell and methods to observe them","1.2":"Tissue structure and function","2.1":"Human physiology","2.2":"Systems in the human body",
  "3.1":"Key concepts of endocrinology","3.2":"Key concepts of neurobiology","3.3":"Key concepts of reproduction","4.1":"Key features of microbes","4.2":"Beneficial microbes"},
 f171:{"1.1":"Definitions of health and disease","1.2":"The nature of physiological disorders/diseases","1.3":"The nature of communicable diseases","2.1":"Curative therapies","2.2":"Management therapies","2.3":"Preventative therapies",
  "3.1":"The immune system","3.2":"Immune dysfunction and clinical immunology","4.1":"Diagnostic techniques","4.2":"Monitoring techniques"}
};
function areaRows(unit,a,compact=false){
 const items=areaLessonItems(unit,a);
 if(!items.length)return "";
 const hasSpec=!!specTitles[unit],links=hubFinePointer();let current="",upNext="",group="",out="",open=false;
 const close=()=>{if(open){out+='</ul>';open=false;}};
 let numbered="";
 items.forEach(item=>{
  let label=item.num,title=unit==="f172"&&item.id==="a1"?"Genes and chromosomes":item.title,sub=item.sub,head="";
  if(hasSpec){
   const r=rowLabel(unit,item);title=r.title;label=r.num;sub=!r.main;
   const section=(/^\d+(?:\.\d+)*/.exec(item.id)||[""])[0];
   if(r.main)current=section;
   else{
    // An applied lesson whose specification section has no main lesson gets that section as an unlinked heading.
    if(section&&section!==current&&mainSpecTitle(unit,section)){current=section;head='<p class="hub-subhead"><span class="num">'+esc(section)+'</span> <strong>'+esc(mainSpecTitle(unit,section))+'</strong></p>';}
    label="Applied:";
   }
   // Lessons sit under headings that follow the specification's own numbering (1.1, 1.2, …).
   const part=(/^\d+\.\d+/.exec(item.id)||[""])[0];
   if(part&&part!==group){
    close();group=part;
    // A section that is one lesson (its number is the lesson's number) needs no heading: the box carries the title.
    const name=SECTION_TITLES[unit]?.[part];
    if(item.id!==part)out+='<h3 class="hub-group" id="hub-group-'+esc(unit+"-"+part.replace(".","-"))+'">'+esc(part)+(name?' '+esc(name):'')+'</h3>';
   }
  }
  // The unlinked heading for a group of applied lessons sits between lists, so it does not take a box's height.
  if(head){close();out+=head;}
  if(!open){out+='<ul class="hb-lesson-rows hub-rows">';open=true;}
  const done=isDone(unit,item.id),next=!done&&!upNext;if(next)upNext=item.id;
  const more=lessonExtras(unit,item.id);
  // A smaller lesson under a numbered row has no button of its own: that row's Revise includes its questions,
  // and the lesson keeps its Revise tab.
  if(!sub)numbered=/^\d+(?:\.\d+)*$/.test(item.id)&&more.targets.revise?item.id:"";
  const revise=numbered&&item.id.startsWith(numbered+".")?"":more.targets.revise;
  if(compact){
   const prefix=sub?'Lesson':label;
   const state=done?'Done':next?(items[0]===item?'Start here':'Up next'):'';
   out+='<li class="hb-topic-row'+(sub?' hb-topic-related':'')+'"><a class="hub-row-title" href="#catchup/'+unit+'/'+esc(item.id)+'"><span>'+
    (prefix?'<small>'+esc(prefix)+'</small> ':'')+'<strong>'+esc(title)+'</strong>'+
    (state?' <span class="hb-topic-state">'+state+'</span>':'')+'</span><span aria-hidden="true">›</span></a>'+
    more.extras.map(x=>hubRowIcon(x,title,true)).join('')+
    (revise?'<a class="hub-row-revise" href="#'+esc(revise)+'">Revise<span class="sr-only">: '+esc(title)+'</span></a>':'')+'</li>';
   return;
  }
  out+='<li class="hb-lesson-row hub-row'+(sub?' hb-lesson-row-sub':'')+(done?' is-done':'')+(next?' is-next':'')+'">'+
   '<div class="hub-row-head"><a class="hb-lesson-title hub-row-title" href="#catchup/'+unit+'/'+esc(item.id)+'">'+
   (label?'<span class="num">'+esc(label)+'</span> ':'')+'<strong>'+esc(title)+'</strong></a>'+
   (done?'<span class="hb-row-state hb-row-done"><span aria-hidden="true">✓</span> Done</span>':next?'<span class="hb-row-state hb-row-next">Up next</span>':'')+'</div>'+
   (revise?'<a class="hub-row-revise" href="#'+esc(revise)+'">Revise<span class="sr-only">: '+esc(title)+'</span></a>':'')+
   '<p class="hub-row-icons">'+more.extras.map(x=>hubRowIcon(x,title,links)).join("")+'</p></li>';
 });
 close();
 return out;
}
/* On a lesson page, one line under the tabs links what else the lesson has: icon, then the fewest words. */
function lessonMoreLine(unit,id){
 const list=lessonExtras(unit,id).extras.filter(x=>!x.tab);
 if(!list.length)return "";
 return '<nav class="hub-more" aria-label="More for this lesson"><span class="hub-more-label">More:</span><span class="hub-more-clip"><span class="hub-more-list">'+
  list.map(x=>'<span class="hub-more-item"><a href="'+esc(x.href)+'" data-tip="'+esc(HUB_ICONS[x.kind][0])+'"'+(x.newTab?' target="_blank" rel="noopener"':'')+'>'+hubIcon(x.kind)+
   (x.kind==="skill"?'<span class="sr-only">Maths skill: </span>':'')+esc(x.text)+(x.newTab?'<span class="sr-only"> (opens in a new tab)</span>':'')+'</a></span>').join("")+'</span></span></nav>';
}
/* A click on the empty part of a lesson box opens the lesson, like its title. */
document.addEventListener("click",function(e){
 const row=e.target.closest&&e.target.closest(".hub-row");if(!row||e.target.closest("a,button"))return;
 const title=row.querySelector(".hub-row-title");if(title)title.click();
});
function lessonNextSteps(unit,id,resuming){
 const seq=lessonSequence(unit),i=seq.findIndex(item=>item.id===id);
 const t=lessonRouteTargets(unit,id),prev=i>0?seq[i-1]:null,next=i>=0?seq[i+1]:null;

 const label=item=>esc(specTitles[unit]?rowLabel(unit,item).title:item.title)+(seq[i]&&item.area!==seq[i].area?' <span class="lp-dir">(next topic)</span>':'');
 return '<section class="hb-next-steps" aria-labelledby="hb-next-steps-heading"><h2 id="hb-next-steps-heading">Next steps</h2>'+
  '<div class="hb-next-actions"><button type="button" class="button secondary hb-done-btn" data-hb-done="'+unit+'|'+esc(id)+'" aria-pressed="'+(isDone(unit,id)?'true':'false')+'">'+doneLabel(isDone(unit,id))+'</button><span class="hb-done-status" role="status"></span>'+
  (t.revise&&!resuming?'<a class="button primary learning-primary" href="#'+esc(t.revise)+'">Revise this lesson</a>':'')+'</div>'+
  ((prev||next)?'<nav class="lesson-pager" aria-label="Previous and next lessons">'+
   (prev?'<a class="lp-prev" href="#catchup/'+unit+'/'+esc(prev.id)+'"><span class="lp-dir">← Previous lesson</span><strong>'+label(prev)+'</strong></a>':'')+
   (next?'<a class="lp-next" href="#catchup/'+unit+'/'+esc(next.id)+'"><span class="lp-dir">Next lesson →</span><strong>'+label(next)+'</strong></a>':'')+'</nav>':'')+
  '</section>';
}
function withNextSteps(render,unit,id){
 return function(html){
  if(typeof html==="string"&&!/class="hb-next-steps"/.test(html)){
   // While a question set is unfinished, the page already has one Resume link; do not add a second route back.
   // A done toggle also sits under the route tabs at the top, for pupils who already know the lesson.
   const top='<div class="hb-done-top"><button type="button" class="button secondary hb-done-btn" data-hb-done="'+unit+'|'+esc(id)+'" aria-pressed="'+(isDone(unit,id)?'true':'false')+'">'+doneLabel(isDone(unit,id))+'</button><span class="hb-done-status" role="status"></span></div>';
   const navAt=html.indexOf('aria-label="Learning routes"');
   if(navAt>-1){const end=html.indexOf('</nav>',navAt);if(end>-1)html=html.slice(0,end+6)+lessonMoreLine(unit,id)+top+html.slice(end+6);}
   const steps=lessonNextSteps(unit,id,/data-hb-resume/.test(html)),marker='<nav class="hb-teach-related"';
   if(steps)html=html.includes(marker)?html.replace(marker,steps+marker):html.replace(/(<\/div>\s*)$/,steps+"$1");
  }
  return render(html);
 };
}
function showUnit(unit,render){
 var u=units.find(item=>item.id===unit);if(!u)return showHome(render);
 var h='<div class="k-wrap hb-unit-overview">'+crumb("challenge/"+unit,"Unit overview")+'<div class="k-compact-hero"><div class="k-eyebrow">'+unit.toUpperCase()+' · Learn</div><h1>'+esc(u.title)+'</h1></div><div class="lesson-list">';
 h+=u.areas.map(area=>areaLessons(unit,area,true)).join("");
 h+='</div></div>';render(h);
}
function areaForLesson(unit,id){
 if(unit==="f170")return focusedLessons[unit+"/"+id]?.area||"a"+(sectionById[id]?.area.number||"");
 if(/^a[1-5]$/.test(id))return id;
 if(focusedLessons[unit+"/"+id]?.area)return focusedLessons[unit+"/"+id].area;
 if(unit==="f171"||unit==="f175")return "a"+id.charAt(0);
 return "";
}
// A recap line gets a figure only where the particular idea matches it.
// Unmapped lines intentionally remain unillustrated pending editorial review.
const labRecap = function(caption) { return {
 src:"/human-biology/lab-sample-workflow.svg",width:280,height:360,compact:true,
 alt:"A labelled sample passes through laboratory testing with quality controls to a result report. The report is considered alongside clinical context to inform a decision.",caption:caption
}; };
const nutritionRecap = function(file, alt, caption, height) { return {
 src:"/human-biology/"+file+".svg",width:280,height:height,compact:true,alt:alt,caption:caption
}; };
const recapFigureMap = {
 "f171/3.2.1/2": [["f171/3.2.1", "modelDiagrams", 0]],
 "f171/3.2.1/3": [["f171/3.2.1", "modelDiagrams", 1]],
 "f170/2.2.1/1": [["f174/a3", "teachingDiagram"], nutritionRecap("f170-nephron-overview", "Blood reaches a glomerulus inside the capsule, where fluid is filtered into the nephron. The capsule opens into one continuous tubule that ends in the collecting duct, with its fill fading from pale filtrate to yellow urine. Some water and ions return from the tubule to a blood capillary; remaining fluid and wastes continue as urine. The pathway is simplified.", "Follow filtration into the tubule, then reabsorption of some water and ions back to blood. Remaining fluid and wastes form urine. The tube is one continuous passage, and its colour fades from pale filtrate to yellow urine (schematic colour). This overview omits secretion and detailed tubule regions.", 425)],
 "f170/3.2.1/2": [nutritionRecap("f170-autonomic-cns-pns", "The brain and spinal cord regulate autonomic pathways. A schematic signal leaves the central nervous system, passes through an autonomic ganglion in the peripheral nervous system and can influence effectors such as cardiac muscle, smooth muscle or glands. The illustration simplifies many distinct circuits.", "Follow a simplified autonomic motor pathway from the CNS through a peripheral ganglion. Different pathways can influence cardiac muscle, smooth muscle or glands; feedback and circuit differences are omitted.", 390)],
 "f170/4.1.1/2": [nutritionRecap("f170-mesosome-artefact", "A conceptual bacterial membrane is shown before and after a possible alteration during chemical fixation. A membrane infolding is a possible preparation artefact; the drawing is not an actual observation and not every preparation causes it.", "Compare the membrane outlines: chemical fixation can create an infolding that was historically called a mesosome. This is a schematic possibility, not proof that all infoldings or preparations are artefacts.", 365)],
 "f175/2.1/1": [["f175/2.1", "explainDiagrams", 1]],
 "f170/3.3.1/2": [["f170/3.3.1", "explainPhotos", 0]],
 "f170/3.3.1/1": [nutritionRecap("f170-male-side-view", "A simplified side view with the front of the body on the left. Labels name the vas deferens, bladder, seminal vesicle, prostate, epididymis, testis and urethra. The vas deferens runs from the epididymis up and over the bladder.", "Follow sperm from the testis into the epididymis, along the vas deferens and out through the urethra. The seminal vesicle and the prostate add fluid. Simplified side view, not to scale; only one testis is shown.", 280)],
 "f170/3.1.2/2": [nutritionRecap("f170-glucose-testing-context", "A fasting period precedes one blood sample, providing a more standardised starting condition. A wearable sensor measures glucose in fluid beneath the skin and provides a trend over time; sensor readings can lag behind blood glucose.", "Compare the single fasting blood sample with the sensor trend. Fasting standardises recent food intake; interstitial-fluid readings can differ from or lag behind blood glucose.", 393)],
 "f171/1.2.1.tissues/1": [["f171/1.2.1.tissues", "explainDiagrams", 1]],
 "f171/1.2.1.tissues/2": [["f171/1.2.1.tissues", "explainDiagrams", 2]],
 "f170/3.3.2/2": [nutritionRecap("f170-gamete-patterns", "A conceptual time line shows oocyte maturation and release generally recurring in cycles, with variable intervals. A second line shows sperm production as relatively continuous after puberty. The drawing has no time scale and does not predict fertility.", "Compare the recurring ovarian pattern with relatively continuous sperm production. Timing and production vary; ovulation does not occur in every cycle and this is not a fertility prediction.", 325)],
 "f171/1.2.1.oxygen/1": [["f171/1.2.1.oxygen", "explainDiagrams", 1]],
 "f171/1.2.1.oxygen/2": [["f171/1.2.1.oxygen", "explainDiagrams", 2]],
 "f171/1.2.1.oxygen/3": [["f171/1.2.1.oxygen", "explainDiagrams", 3]],
 "f170/4.1.3/0": [nutritionRecap("f170-microbiota-sites", "A schematic body marks mouth, skin, gut and genital tract as examples of microbiota sites. Communities vary by site and include bacteria and fungi.", "Locate the example sites. Microbial communities vary by body site and person; the markers do not represent exact species or quantities.", 420), nutritionRecap("f170-microbial-environments", "Examples of bacterial locations include the conjunctiva, teeth, water, soil and surfaces; presence and abundance vary.", "Locate the body and environmental examples. These are possible locations, not positive test results.", 395)],
 "f170/4.1.3/1": [nutritionRecap("f170-sampling-contamination", "Material from an unintended surface can reach a sample alongside material from the intended site, obscuring the source of a result; unknown samples can present unknown risks.", "Compare the intended site with the unintended source. This conceptual diagram is not a sampling or culture protocol.", 380)],
 "f170/4.1.3/2": [nutritionRecap("f170-asepsis-limit", "Aseptic technique aims to reduce accidental entry into a sample and escape to the environment, but an unknown sample may still contain harmful organisms.", "The bars indicate reduced transfer, not a guarantee or proof that the original sample is safe.", 335)],
 "f171/1.2.1.digestive/1": [["f171/1.2.1.digestive", "explainDiagrams", 1]],
 "f171/1.2.1.digestive/2": [["f171/1.2.1.digestive", "explainDiagrams", 2]],
 "f170/4.2/2": [nutritionRecap("f170-microbiota-interventions", "A schematic compares probiotics containing live microbes with faecal microbiota transplantation using screened donor material. FMT is an established option for selected recurrent C. difficile infections; use for obesity remains investigational.", "Compare the intervention and the evidence context. Probiotic effects vary by product and condition; FMT is not an established obesity treatment. The figure does not recommend treatment for an individual.", 480)],
 "f171/1.2.1.movement/1": [["f171/1.2.1.movement", "explainDiagrams", 1]],
 "f171/1.2.1.movement/2": [["f171/1.2.1.movement", "explainDiagrams", 2]],
 "f170/4.2/0": [nutritionRecap("f170-microbiota-sites", "A schematic body marks mouth, skin, gut and genital tract as examples of microbiota sites. Communities vary by site and include bacteria and fungi.", "Locate the example sites. Microbial communities vary by body site and person; the markers do not represent exact species or quantities.", 420), nutritionRecap('f170-microbial-metabolites', 'Some gut microbes ferment fibre to short-chain fatty acids such as butyrate, which colon cells can use for energy; microbial metabolites can influence immune responses. Not all microbes perform this pathway and effects depend on context.', 'Follow this example of microbial fermentation and its possible effects. The pathway is qualitative; immune responses vary with context.', 365), nutritionRecap("f170-microbiota-benefits", "Resident gut microbes and an incoming potential pathogen compete for space and nutrients near the lining. Some gut bacteria also synthesise vitamins.", "Compare the competing microbes, then follow the example of vitamin synthesis. Competition can make establishment harder, but does not prevent every infection.", 395)],
 "f170/4.2/1": [nutritionRecap("f170-microbiota-benefits", "Resident gut microbes and an incoming potential pathogen compete for space and nutrients near the lining. Some gut bacteria also synthesise vitamins.", "Compare the competing microbes, then follow the example of vitamin synthesis. Competition can make establishment harder, but does not prevent every infection.", 395)],
 "f171/1.2.1.airways/1": [["f171/1.2.1.airways", "explainDiagrams", 1]],
 "f171/1.2.1.airways/2": [["f171/1.2.1.airways", "explainDiagrams", 2]],
 "f170/4.1.2/2": [nutritionRecap("f170-fungal-disease-examples", "An outline of a person with three shaded areas: the lungs for aspergillosis, caused by Aspergillus; the opening of the vagina for vaginal candidiasis, caused by Candida; and the skin around the toes of one foot for athlete's foot, often caused by Trichophyton.", "Each label gives the disease, then a fungus that causes it. These are examples of sites, not the only sites affected. Athlete's foot is also called tinea pedis.", 436)],
 "f171/1.2.1.renal/1": [["f171/1.2.1.renal", "explainDiagrams", 1]],
 "f171/1.2.1.renal/2": [["f171/1.2.1.renal", "explainDiagrams", 2]],
 "f170/4.1.2/0": [nutritionRecap("f170-fungal-hyphae", "A branching network of hyphae extends through a substrate. An enlarged section of a hypha shows two cross-walls (septa). Each has a central pore.", "Follow one hypha into the branching mycelium. The enlarged section shows one type of hypha. Each septum shown has a pore connecting the compartments on either side.", 390)],
 "f170/4.1.2/1": [nutritionRecap("f170-fungal-digestion", "A hypha releases enzymes outside the cell; large food molecules are broken into smaller soluble products, which are absorbed. Saprotrophs use non-living material, while parasites obtain resources from living hosts.", "Follow enzyme release, extracellular breakdown and absorption. The two nutritional sources are examples; the model is not to scale.", 425)],
 "f171/1.2.1.hodgkin/1": [["f171/1.2.1.hodgkin", "explainDiagrams", 1]],
 "f171/1.2.1.pkd/1": [["f171/1.2.1.pkd", "modelDiagrams", 1]],
 "f171/4.2.2/1": [["f171/4.2.2", "modelDiagrams", 0]],
 "f170/4.1.4/1": [["f170/4.1.4", "modelDiagrams", 0], ["f170/4.1.4", "explainDiagrams", 0]],
 "f170/4.1.1/1": [["f170/4.1.1", "explainDiagrams", 0], ["f170/4.1.1", "explainPhotos", 1]],
 "f171/2.2/1": [["f171/2.2", "explainDiagrams", 0]],
 "f170/3.3.3/1": [nutritionRecap("f170-menopause-therapy", "Two sections. A skin patch on the skin: hormone passes by simple diffusion through the skin into a blood capillary and is carried to the whole body. Vaginal oestrogen on the lining of the vagina: the hormone passes into the lining and acts mainly there.", "Compare where the hormone goes. From a skin patch it enters the blood and reaches the whole body, so it can relieve hot flushes. Vaginal oestrogen acts mainly in the lining of the vagina, so it can relieve dryness but does not treat hot flushes.", 412)],
 "f170/3.3.3/0": [nutritionRecap("f170-menopause-change", "A schematic compares ovarian follicular activity before and after decline, with changing hormone patterns followed by irregular cycles and eventual cessation of periods. Hot flushes and vaginal dryness can occur, but experiences vary.", "Follow declining follicular activity to changing ovarian hormones and menstrual cycles. The follicle symbols are not counts; symptoms vary.", 420)],
 "f170/3.3.3/2": [nutritionRecap("f170-prostate-enlargement", "Two simplified sections show the urethra running from the bladder through the prostate; an enlarged prostate can narrow the channel and affect urination.", "Compare the urethra through each prostate. Enlargement can restrict urine flow but does not always cause symptoms; these drawings are not to scale.", 470), nutritionRecap('f170-age-fertility', 'Two schematic ovaries show a general decline in remaining follicles with age. An upward arrow notes that some pregnancy risks, such as miscarriage, increase with maternal age on average. Symbols are not counts or predictions for an individual.', 'Compare these qualitative examples: follicle reserve generally falls with age, and some pregnancy risks can increase. Fertility and pregnancy outcomes vary between individuals; the dots are not measurements.', 370)],
 "f170/3.3.2/1": [nutritionRecap('f170-ovarian-lining', 'A developing follicle produces oestrogen, which supports regrowth of the uterine lining. After ovulation, the corpus luteum produces progesterone, helping maintain and prepare the lining. The simplified diagrams show selected roles; both hormones have other effects.', 'Compare two contributions to the uterine lining: oestrogen supports regrowth, and progesterone helps maintain and prepare it. The ovarian cycle is simplified.', 365), ["f170/3.3.2", "explainDiagrams", 1], nutritionRecap('f170-testosterone-puberty', 'Testosterone contributes to selected puberty changes: development of facial and body hair, larynx and vocal-fold growth associated with a lower voice, and muscle development. The extent and timing vary between individuals; these features are not diagnostic.', 'Explore three examples of changes testosterone can support at puberty. Timing and extent vary, and these characteristics are not exclusive to one sex or diagnostic.', 365)],
 "f170/2.2.3/1": [["f170/2.2.3", "explainDiagrams", 1], ["f171/4.1", "modelDiagrams", 0], nutritionRecap('f170-feno-measurement', 'A simplified airway and lungs lead to an arrow representing exhaled breath entering a nitric oxide analyser. FeNO measures nitric oxide in breath and can provide an indicator of airway inflammation when interpreted with other clinical information. No reading is shown.', 'Follow exhaled air to the analyser. FeNO measures nitric oxide and can indicate airway inflammation in context; it does not establish a diagnosis alone. No patient reading is shown.', 335)],
 "f170/3.1.2/1": [["f170/3.1.2", "explainDiagrams", 1]],
 "f170/2.2.2/1": [nutritionRecap("bone-functions", "A schematic long bone supports a muscle attached by a tendon. A cutaway marks red marrow inside the bone, and a double arrow indicates calcium exchange between bone and blood.", "Locate the muscle attachment and marrow. Bone supports movement, stores calcium and contains blood-forming marrow; the drawing is not to scale.", 350)],
 "f170/3.1.1/1": [["f170/3.1.1", "modelDiagrams", 0], ["f170/3.1.1", "modelDiagrams", 1], ["f170/3.1.1", "modelDiagrams", 2]],
 "f170/3.1.1/2": [["f170/3.1.1", "modelDiagrams", 2], nutritionRecap("adh-epo-kidney", "ADH signals kidney collecting ducts to reabsorb more water into blood. Separately, the kidney releases erythropoietin, which stimulates red-cell production in bone marrow.", "Compare the targets: ADH acts on kidney collecting ducts; erythropoietin travels from the kidney to bone marrow. These are simplified pathways.", 360)],
 "f170/2.1.3/2": [nutritionRecap("dexa-scan", "A simplified side view shows a person on a DXA table, an X-ray source underneath and a detector above. An X-ray beam with two energy peaks passes through tissue and bone; absorption is used to estimate bone mineral density.", "Follow the X-rays from source to detector. The beam has two energy peaks; their different absorption helps estimate bone mineral density.", 330)],
 "f170/2.1.3.cirrhosis/1": [["f170/2.1.3.cirrhosis", "explainDiagrams", 1]],
 "f170/1.2.1/2": [nutritionRecap("gut-wall-tissues", "A simplified cutaway of gut wall shows the epithelium at the lumen, underlying connective tissue and a nerve plexus between layers of smooth muscle.", "Locate each tissue in this simplified wall. The epithelium lines the lumen, connective tissue supports it, and nerves help coordinate smooth muscle.", 350)],
 "f170/2.1.2/1": [["f170/1.1.1.surfaces", "comparisonFigures", 3], nutritionRecap('f170-alveolar-area', 'A model compares one sphere with eight spheres, each half its radius. The eight smaller spheres have the same total volume but greater combined surface area. The spheres are mathematical models, not a drawing of the exact shape or surface area of real alveoli.', 'Compare the model spheres: eight at half the radius have the same combined volume and more surface area than the single larger sphere. Numerous alveoli provide a large exchange surface; real alveoli are not separate spheres.', 390), ["f174/a3", "teachingDiagram"], nutritionRecap('f170-colon-water', 'A schematic section of colon lining shows net water movement from intestinal contents across the epithelium, through tissue fluid and into blood. The small intestine also absorbs much water. The drawing is not to scale.', 'Follow net water movement from the colon lumen to blood. Much water is also absorbed in the small intestine; this section is simplified.', 256)],
 "f170/2.1.3/1": [nutritionRecap("artery-plaque-comparison", "Two schematic cross-sections have the same outer diameter; one has an artery-wall plaque projecting into and narrowing the lumen.", "Compare the open lumens. A plaque can narrow an artery and restrict blood supply; these sections are simplified models.", 230), ["f171/1.2.1", "explainDiagrams", 0]],
 "f170/1.2.1/1": [["f170/1.2.1", "explainDiagrams", 0]],
 "f170/1.1.5/1": [["f170/1.1.5.meiosis", "explainDiagrams", 0], ["f170/1.1.5.meiosis", "explainDiagrams", 1], ["f170/1.1.5.meiosis", "modelDiagrams", 2]],
 "f170/2.2.1/0": [["f170/2.1.3", "explainDiagrams", 0]],
 "f170/2.2.1/2": [["f170/2.1.3", "explainDiagrams", 0]],
 "f170/2.2.3/2": [["f170/2.2.3", "explainDiagrams", 0]],
 "f170/1.1.5.meiosis/1": [["f170/1.1.5.meiosis", "explainDiagrams", 1]],
 "f170/1.1.5.meiosis/2": [["f170/1.1.5.meiosis", "explainDiagrams", 2]],
 "f170/1.1.5/2": [["f172/a2", "teachingDiagram"], nutritionRecap('f170-mitochondrial-donation', 'In usual fertilisation, the egg contributes most embryonic mitochondria and one set of nuclear DNA; sperm contributes the other set of nuclear DNA. In one mitochondrial donation approach, nuclear DNA from the intended mother is placed in a donor egg whose nuclear DNA has been removed, then sperm contributes nuclear DNA. Most resulting mitochondria come from the donor egg; some maternal mitochondrial DNA can remain.', 'Compare the mitochondrial source in the two examples. Mitochondrial donation may reduce transmission of some mitochondrial-DNA disorders, but it is not a guarantee and does not prevent disorders caused by nuclear DNA. The diagram simplifies one approach.', 430)],
 "f170/2.1.4/0": [["f170/1.1.4.surface", "explainDiagrams", 2], nutritionRecap('f170-transplant-risk', 'A donor and recipient share some schematic tissue-marker symbols. Matching helps assess compatibility. A medicine symbol represents immunosuppression, which reduces immune responses against the transplanted organ. Neither approach makes rejection impossible.', 'Compare the donor and recipient markers, then the reduced immune response to the organ. Matching and immunosuppressants can reduce rejection risk; rejection is still possible. The symbols are illustrative, not test results.', 390)],
 "f170/2.1.4/1": [nutritionRecap("ventricular-assist", "A simplified ventricular assist device carries blood from the left ventricle through a pump to the aorta, supporting circulation.", "Follow blood from the ventricle through the assist pump to the aorta. Such support may bridge to recovery or transplant; infection and clotting remain possible.", 300), nutritionRecap('f170-vad-risks', 'A schematic shows germs near a driveline passing through skin; organisms may enter at the exit site in some ventricular assist devices. A second schematic shows a clot within a blood pathway that can obstruct flow. These are possible complications, not inevitable outcomes.', 'Compare two possible complications of a ventricular assist device: infection at a driveline exit and a clot affecting blood flow. Not every device or patient experiences these problems.', 360)],
 "f170/2.1.4/2": [nutritionRecap("valve-repair", "A section through the whole heart, showing all four chambers, drawn twice while the ventricles relax. Before repair, the leaflets of the valve between the left ventricle and the aorta leave a gap, and some blood flows back from the aorta into the ventricle. After repair, the leaflets meet and no blood flows back.", "Compare the valve between the left ventricle and the aorta in the two drawings. Repair lets the leaflets meet, so blood no longer flows back. The patient keeps their own heart; results vary with the problem and the procedure.", 604)],
 "f170/1.1.2/2": [["f170/1.1.2", "explainDiagrams", 2]],
 "f170/1.1.2/3": [["f170/1.1.2", "modelDiagrams", 3], ["f170/1.1.2", "afterComparisonDiagrams", 1], ["f170/1.1.2.counting", "explainDiagrams", 0]],
 "f170/1.1.1.signals/1": [["f170/1.1.1.signals", "explainDiagrams", 1]],
 "f170/2.1.1/0": [nutritionRecap("f170-alveolar-barrier", "A schematic alveolar barrier separates air and capillary blood. Oxygen moves from air to blood and carbon dioxide moves in the opposite direction.", "Anatomy describes the thin barrier; physiology investigates processes such as gas movement across it. The layers are enlarged for clarity.", 295)],
 "f170/2.1.1/1": [nutritionRecap("pulse-measurement-context", "A resting person and a person after activity each lead to a clock, representing pulse counts over the same time interval with conditions recorded.", "Compare the two conditions when measuring pulse. This is a method, not a set of measured results.", 300)],
 "f170/2.1.1/2": [nutritionRecap("pulse-measurement-context", "A resting person and a person after activity each lead to a clock, representing pulse counts over the same time interval with conditions recorded.", "Record the activity condition alongside each pulse count. Hydration and time of day can also matter.", 300)],
 "f170/1.2.3/0": [nutritionRecap("cell-culture-vessel", "A schematic covered vessel contains cells and medium. A thermometer and labels indicate that temperature and medium pH are controlled to suit the culture.", "Locate the cells and medium. Suitable conditions and aseptic handling help maintain a culture; the drawing is a simplified setup.", 365)],
 "f170/1.2.3/1": [nutritionRecap("organoid-structure", "A schematic cross-section of a three-dimensional organoid shows a layer of cells around a lumen. Other organoids have different structures.", "Notice the organised cell layer around the lumen in this section through a three-dimensional model. Not every organoid has this shape.", 280)],
 "f170/1.2.3/2": [nutritionRecap("organoid-context", "A simplified organoid represents selected tissue features, while a body has interconnected systems. Models vary and do not reproduce the whole body.", "Compare selected tissue features with whole-body context. Some organoids include vascular or immune components, but no organoid reproduces the entire body's physiology.", 290)],
 "f170/3.2.2/2": [nutritionRecap("meninges-csf", "A schematic section shows skull, dura, arachnoid, a cerebrospinal-fluid-filled subarachnoid space, pia, and brain tissue containing a ventricle with cerebrospinal fluid.", "Locate the CSF-filled space around the brain and the ventricle within it. The layers are exaggerated for clarity.", 360)],
 "f170/3.2.2/0": [["f176/a1", "explanationDiagram"]],
 "f170/3.2.2/1": [nutritionRecap("f170-medulla-control", "A side-view schematic highlights the medulla in the lower brainstem above the spinal cord. Arrows connect it to heart-rate regulation and the muscles of breathing. The arrows indicate functions, not anatomical nerve routes; other brainstem regions also contribute.", "Locate the medulla, then follow its contribution to heart-rate regulation and breathing muscles. The pons and other circuits also influence breathing; arrows are functional, not nerve maps.", 326), nutritionRecap("hypothalamus-pituitary", "A simplified side view locates the hypothalamus within the brain and the pituitary below it, linked by a stalk. The hypothalamus helps regulate homeostasis and influences pituitary activity.", "Locate the hypothalamus and the pituitary below it. The hypothalamus helps regulate homeostasis and influences pituitary activity.", 276)],
 "f170/1.2.2/2": [nutritionRecap("connective-tissue-comparison", "A compact-bone schematic shows concentric matrix around a central canal, with cells marked. A hyaline-cartilage schematic shows cells in spaces within extracellular matrix.", "Compare the selected examples: both contain cells within extracellular matrix; the matrix and arrangement differ. These drawings are not to scale.", 300), nutritionRecap("blood-components", "Red blood cells, a white blood cell and small platelets are shown suspended in plasma. The symbols are schematic and not to scale.", "Locate red cells, a white cell and platelets within the plasma. Colours and sizes are schematic.", 320)],
 "f170/1.2.2/0": [nutritionRecap("epithelia-comparison", "Three types of epithelium. Thin, flat squamous cells, with a wavy arrow crossing them. Ciliated cells with an arrow moving material over their surface. Block-shaped cuboidal cells.", "Compare the cell shapes. The thin layer supports exchange; cilia move surface material, while many cuboidal cells absorb or secrete.", 340)],
 "f170/1.2.2/1": [nutritionRecap("muscle-tissue-comparison", "Three simplified muscle shapes: a long striated skeletal fibre, a branched striated cardiac cell, and a spindle-shaped smooth muscle cell without striations.", "Compare the striations and branching. The drawings show selected features, not size or an identification test.", 320)],
 "f170/1.1.3.evidence/1": [["f170/1.1.3.evidence", "explainDiagrams", 1]],
 "f170/1.1.3.evidence/2": [["f170/1.1.3.evidence", "explainDiagrams", 2]],
 "f170/4.1.5/0": [nutritionRecap("virus-particle", "A schematic enveloped virus has an outer envelope and spikes surrounding a protein capsid and genetic material. Some viruses do not have an envelope.", "Locate the genetic material and protein capsid. The outer envelope and spikes shown here occur in some viruses, not all.", 300)],
 "f170/4.1.5/1": [nutritionRecap("virus-host", "A virus delivers genetic material to a living host cell. The viral genome is copied and host ribosomes make viral proteins; new virus particles assemble.", "Follow this generalised example. Viruses depend on a living host cell; details differ between viruses.", 300)],
 "f170/4.1.5/2": [nutritionRecap("bacteriophage", "A tailed bacteriophage has a protein capsid, genetic material and tail. It attaches to a bacterial cell and its genome enters that cell.", "Follow the genome into the bacterial cell. This is one type of bacteriophage; their structures vary.", 300)],
 "f170/1.1.4/1": [["f170/1.1.4", "explainDiagrams", 0], ["f170/1.1.4", "explainDiagrams", 1]],
 "f170/1.1.4/2": [["f170/1.1.4", "explainDiagrams", 1], ["f170/1.1.4.surface", "explainDiagrams", 2]],
 "f170/1.1.4.surface/1": [["f170/1.1.4.surface", "explainDiagrams", 1]],
 "f170/1.1.4.surface/2": [["f170/1.1.4.surface", "explainDiagrams", 2]],
 "f170/1.1.4.surface/3": [["f170/1.1.4.surface", "explainDiagrams", 3]],
 "f174/a2/0": [nutritionRecap("iron-blood-oxygen", "A schematic chain shows less iron available over time, less haemoglobin potentially being made and a possible fall in the oxygen-carrying capacity of blood.", "Follow this example from low iron to blood oxygen-carrying capacity. Other deficiencies can affect different functions.", 280)],
 "f174/a2/1": [nutritionRecap("water-balance", "A small arrow enters a body representing water intake. A thicker arrow leaves the body representing a greater water loss over time. The arrow widths are schematic.", "Compare intake and loss over time. The thicker arrow represents greater loss in this example; it is not a measurement.", 250)],
 "f174/a2/2": [nutritionRecap("body-composition", "Two equal-height bars represent equal total body mass but have different proportions of fat mass and other mass. The bars are illustrative rather than measured values.", "Compare equal totals with different compositions. Neither bar establishes an individual's health or nutritional status.", 280)],
 "f173/a1/0": [labRecap("Follow the sample from the laboratory test to the report that supports a clinical decision.")],
 "f173/a1/1": [labRecap("Locate the sample label and quality controls: they help make the reported result dependable.")],
 "f173/a1/2": [labRecap("Notice that a report is considered with clinical context. A result does not always establish a diagnosis on its own.")],
 "f170/1.1.2.counting/0": [["f170/1.1.2.counting", "explainDiagrams", 0]],
 "f170/1.1.2.counting/1": [["f170/1.1.2.counting", "explainDiagrams", 1], ["f170/1.1.2.counting", "modelDiagrams", 1]],
 "f170/1.1.3/1": [["f170/1.1.3", "explainDiagrams", 3]],
 "f170/1.1.3/2": [["f170/1.1.3", "explainDiagrams", 1], ["f170/1.1.3.evidence", "explainDiagrams", 1]],
 "f170/1.1.2/1": [["f170/1.1.2", "comparisonPhotos", 2]],
 "f170/3.2.1/1": [["f176/a2", "explanationDiagram"], ["f170/3.2.1", "myelinDiagram"]],
 "f172/a1/1": [["f172/a1", "teachingDiagram"]],
 "f172/a2/1": [["f172/a2", "teachingDiagram"]],
 "f172/a2/2": [["f172/a2", "teachingDiagram"]],
 "f172/a3/1": [["f172/a3", "teachingDiagram"]],
 "f172/a4/2": [["f172/a4", "teachingDiagram"]],
 "f173/a2/1": [["f173/a2", "explanationPhoto"], ["f173/a2", "explanationPhoto2"]],
 "f173/a3/1": [["f173/a3", "teachingDiagram"]],
 "f173/a3/2": [["f173/a3", "explanationDiagram"]],
 "f174/a3/0": [["f174/a3", "teachingDiagram"]],
 "f175/a3/1": [["f175/a3", "teachingDiagram"]],
 "f176/a1/0": [["f176/a1", "teachingDiagram"]],
 "f176/a2/0": [["f176/a1", "teachingDiagram"]],
 "f176/a3/1": [["f176/a3", "teachingDiagram"]],
 "f177/a1/2": [["f177/a1", "teachingDiagram"]],
 "f177/a2/2": [["f177/a2", "teachingDiagram"]]
};
Object.assign(recapFigureMap, window.HumanF176F177RecapFigures || {});
Object.assign(recapFigureMap, window.KeystoneF174F175RecapFigures || {});
Object.assign(recapFigureMap, window.KeystoneF172F173RecapFigures || {});
Object.assign(recapFigureMap, window.HumanF170SystemsGrowthRecapFigures || {});
Object.assign(recapFigureMap, window.HumanF170StemRecapFigures || {});
Object.assign(recapFigureMap, window.KeystoneF171VaccineRecaps || {});
Object.assign(recapFigureMap, window.HumanF171ScreenTreatmentRecapFigures || {});
Object.assign(recapFigureMap, window.HumanF171FocusedRecapFigures || {});
Object.assign(recapFigureMap, window.KeystoneF171MeasureEvidenceRecaps || {});
Object.assign(recapFigureMap, window.KeystoneF171DiseaseBasicsRecaps || {});
Object.assign(recapFigureMap, window.HumanF170OrganelleRecapFigures || {});
Object.assign(recapFigureMap, window.KeystoneF171DailyLifeRecaps || {});
function recapFigures(unit,id,step,indices) {
 const teaching=window.KeystoneHumanTeaching, lessons=window.KeystoneHumanLessons || {};
 if (!teaching) return "";
 return (recapFigureMap[unit+"/"+id+"/"+step] || []).filter(function(_,index) {return !indices || indices.includes(index);}).map(function(entry) {
  if (!Array.isArray(entry)) return teaching.renderDiagram(entry);
  const field=lessons[entry[0]]?.[entry[1]];
  const item=entry.length>2 ? field?.[entry[2]] : field;
  return (Array.isArray(item) ? item : [item]).filter(Boolean).map(function(visual) {
   return (entry[1].startsWith("explanationPhoto") || entry[1] === "explainPhotos" || entry[1] === "modelPhotos" || entry[1] === "comparisonPhotos") ? teaching.renderPhoto(visual) : teaching.renderDiagram(visual);
  }).join("");
 }).join("");
}
function recapBody(unit,id,step,point) {
 const groupedRecaps = {
  "f170/2.1.2/1": [
  {heading:"Gas exchange", text:"Alveoli provide a large surface area for gas exchange.", figures:[0,1]},
  {heading:"Small intestine", text:"The small intestine absorbs digested molecules;", figures:[2]},
  {heading:"Colon", text:"the colon reabsorbs water.", figures:[3]}
  ],
  "f170/2.1.2/2": [
   {heading:"Nephrons", text:"Nephrons form urine by filtration and selective reabsorption;", figures:[0]},
   {heading:"Pancreas", text:"the pancreas has exocrine digestive and endocrine hormonal functions.", figures:[1]}
  ],
  "f170/2.2.3/1": [
   {heading:"Spirometry", text:"Spirometry measures volumes and flow;", figures:[1]},
   {heading:"Peak flow", text:"peak flow measures maximal expiratory flow;", figures:[0]},
   {heading:"FeNO", text:"FeNO can indicate airway inflammation in an appropriate clinical context.", figures:[2]}
  ],
  "f170/1.1.5/2": [
   {heading:"Allele transmission", text:"Punnett squares model allele transmission.", figures:[0]},
   {heading:"Mitochondrial DNA", text:"Most mitochondrial DNA is maternally inherited; mitochondrial replacement can reduce transmission of some mtDNA disorders.", figures:[1]}
  ],
  "f170/2.2.1/1": [
   {heading:"Digestive system", text:"The gastrointestinal system digests and absorbs;", figures:[0]},
   {heading:"Renal system", text:"the renal/excretory system removes wastes and regulates water and ions.", figures:[1]}
  ],
  "f170/1.1.2/3": [
   {heading:"Magnification", text:"Magnification = ⟦image size|actual size⟧.", figures:[0]},
   {heading:"Fractionation", text:"Differential centrifugation separates components by sedimentation;", figures:[1]},
   {heading:"Cell counting", text:"a haemocytometer estimates cell concentration from a known chamber volume.", figures:[2]}
  ],
  "f170/3.2.2/1": [
   {heading:"Hypothalamus and pituitary", text:"The hypothalamus regulates aspects of homeostasis and influences the pituitary;", figures:[1]},
   {heading:"Medulla", text:"the medulla contains centres important in cardiovascular and respiratory control.", figures:[0]}
  ],
  "f170/1.2.2/2": [
   {heading:"Connective tissues", text:"Bone and cartilage are specialised connective tissues.", figures:[0]},
   {heading:"Blood", text:"Blood is a tissue composed of plasma, erythrocytes, leukocytes, and platelets.", figures:[1]}
  ],
  "f170/2.1.3/1": [
   {heading:"Atherosclerosis", text:"Atherosclerotic plaques narrow arteries and may restrict blood supply.", figures:[0]},
   {heading:"COPD", text:"COPD can reduce effective ventilation and gas exchange.", figures:[1]}
  ],
  "f170/3.1.1/2": [
   {heading:"Insulin", text:"Insulin lowers plasma glucose;", figures:[0]},
   {heading:"ADH and erythropoietin", text:"ADH increases water reabsorption in kidney collecting ducts; erythropoietin stimulates red cell production.", figures:[1]}
  ],
  "f170/1.1.4/2": [
   {heading:"Osmosis", text:"Osmosis is net water movement across a partially permeable membrane down a water-potential gradient.", figures:[0]},
   {heading:"Recognition", text:"Cell-surface glycoproteins contribute to recognition and transplant rejection.", figures:[1]}
  ],
  "f170/3.3.2/1": [
   {heading:"Oestrogen and progesterone", text:"Oestrogen and progesterone are important in endometrial and reproductive regulation;", figures:[0]},
   {heading:"Testosterone", text:"testosterone supports male-typical secondary sexual characteristics and sperm production.", figures:[1,2]}
  ],
  "f170/3.3.3/2": [
   {heading:"Prostate enlargement", text:"Benign prostatic enlargement can obstruct the urethra and affect urination;", figures:[0]},
   {heading:"Age and fertility", text:"fertility and pregnancy risks change with age.", figures:[1]}
  ],
  "f170/4.2/0": [
   {heading:"Microbiota sites", text:"The human microbiota includes bacteria and fungi in different body sites;", figures:[0]},
   {heading:"Microbial activities", text:"its activities can support metabolism, colonisation resistance, and immune responses.", figures:[1,2]}
  ],
  "f170/1.1.1/1": [
   {heading:"Protein handling", text:"Rough endoplasmic reticulum carries ribosomes; the Golgi modifies and packages cell products.", figures:[0]},
   {heading:"ATP supply", text:"Mitochondria supply ATP by aerobic respiration.", figures:[1]}
  ],
  "f171/a4/1": [
   {heading:"ECG", text:"An ECG records cardiac electrical activity;", figures:[0]},
   {heading:"Peak flow", text:"peak flow measures maximum expiratory airflow;", figures:[1]},
   {heading:"Blood pressure", text:"a blood-pressure cuff measures arterial pressure.", figures:[2]}
  ],
  "f171/a5/1": [
   {heading:"Observation", text:"Reports should distinguish observed results from explanations or conclusions.", figures:[0]},
   {heading:"Association", text:"An association does not always show cause and effect.", figures:[1]}
  ],
  "f171/a1/1": [
   {heading:"Causes", text:"A disease may have infectious or non-infectious causes.", figures:[0]},
   {heading:"Risk factors", text:"Risk factors increase the chance of a condition but do not prove it will occur.", figures:[1]}
  ]
 };
 const groups = groupedRecaps[unit+"/"+id+"/"+step];
 // If the authored fact changes, retain it in full rather than displaying stale fragments.
 if (!groups || groups.map(group => group.text).join(" ") !== point) return '<p class="k-catchup-text">'+esc(point)+'</p>'+recapFigures(unit,id,step);
 return groups.map(function(group) {
  return '<div class="k-recap-group"><h3>'+esc(group.heading)+'</h3><p class="k-catchup-text">'+esc(group.text)+'</p>'+recapFigures(unit,id,step,group.figures)+'</div>';
 }).join("");
}
function lessonRevision(unit,id,origin,scope){
 const tissue=unit==="f170"&&window.KeystoneHumanProgressions?.tissueRoutes?.[id];
 if(tissue){
  // Both Learn return links keep the original step of an unfinished set.
  const base="revise/f170/"+id,back=questionReturn(origin);
  if(back?.split("?")[0]===base)return {href:back,title:tissue.title};
  if(tissue.sectionRevise)return {href:"challenge/f170/"+id+"?from="+origin};
  return {href:base+"?from="+origin,title:tissue.title};
 }
 if(window.KeystoneHumanChallenge?.canReviseLesson(unit,id,scope))return {href:"challenge/"+unit+"/"+scope+"?from="+origin};
 return {};
}
function lessonRoutes(origin,revision,mode,revisionTitle,resume){
 const [,unit,id]=origin.split("/");
 const challenge=window.KeystoneHumanChallenge?.lessonChallengeRoute(unit,id,origin);
 if(mode==="challenge"&&!revision){
  const available=lessonRevision(unit,id,origin,topicPracticeScope(unit,id));
  revision=available.href;
  revisionTitle=available.title;
 }
 const links=[
  ["Learn",origin,false],
  ["Revise",revision||origin+"?route=revise",!revision],
  ["Challenge",challenge||origin+"?route=challenge",!challenge]
 ];
 return '<nav class="hb-learning-routes learning-routes" aria-label="Learning routes">'+links.map(([label,href,missing])=>{
  const current=label.toLowerCase()===mode;
  const learnReturn=label==="Learn"&&mode!=="learn";
  const name=label==="Revise"&&revisionTitle&&!current?' aria-label="Revise: '+esc(revisionTitle)+'"':"";
  if(sameQuestionSet(href,resume))href=origin+"?route="+label.toLowerCase();
  return '<a href="#'+esc(href)+'" data-route-icon="'+label.toLowerCase()+'"'+(current?' aria-current="page"':"")+(learnReturn?' data-reteach-to="'+esc(origin)+'"':"")+name+'>'+label+
   (missing?'<small>In development</small>':"")+'</a>';
 }).join("")+'</nav>';
}
function showConcept(unit,id,step,render,review,simulationStage,resumeStage,explanationTarget,mode="learn"){
 var u=units.find(item=>item.id===unit);
 if(!u)return showHome(render);
 indexComparisons();
 const area=u.areas.find(item=>item.code===areaForLesson(unit,id));
 const breadcrumb=crumb(area?"unit/"+unit+"/"+area.code:"challenge/"+unit,area?.title||u.title);
 const focus=focusedLessons[unit+"/"+id];
 var topic,points;
 if(focus){topic=focus.title;points=focus.lines;}
 else if(unit==="f170"){
  var item=sectionById[id];if(!item)return showUnit(unit,render);
  topic=item.section.title;points=item.section.points;
 }else{
  var item=(notes[unit]||{})[id];if(!item)return showUnit(unit,render);
  topic=item.title;points=item.lines;
 }
 if(!Array.isArray(points)||!points.length)return showUnit(unit,render);
 step=Math.max(0,Math.min(points.length-1,Number(step)||0));
 var origin="catchup/"+unit+"/"+id+(step?"/"+step:""),key="#catchup/"+unit+"/"+id;
 var scope=topicPracticeScope(unit,id);
 var practice=scope?"challenge/"+unit+"/"+scope+"?from="+origin:null,label=practiceLabel(unit,id,topic);
 const engine=window.KeystoneHumanChallenge;
 const revision=lessonRevision(unit,id,origin,scope);
 const resume=questionReturn(origin);
 const routes=id==="1.1.4.surface"&&unit==="f170"&&mode==="learn"?"":lessonRoutes(origin,revision.href,mode,revision.title,resume);
 if(mode!=="learn"){
  const destination=mode==="revise"?revision.href:engine.lessonChallengeRoute(unit,id,origin);
  const label=mode==="revise"?"Revise":"Challenge";
  const returning=sameQuestionSet(destination,resume);
  const holding=destination?'<p><a class="button primary learning-primary" href="#'+esc(returning?resume:destination)+'">'+(returning?'Resume question set':'Start '+label)+'</a></p>':
   engine.learningDevelopment(topic,label,origin,"Back to Learn");
  render('<div class="k-wrap k-catchup-concept" data-unit="'+esc(unit)+'">'+breadcrumb+'<h1>'+esc(topic)+'</h1>'+routes+holding+'</div>');
  return;
 }
 if(scope!==id&&!focus&&unit!=="f170"&&!/^lesson-/.test(scope||""))label=unit==="f173"?"Practise chromatogram interpretation":"Practise medicine safety surveillance";
 var related=relatedLinks(unit,id,origin,practice,label,resume);
 var lesson=lessonFor(unit,id),teaching=window.KeystoneHumanTeaching;
 var learningContext=unit.toUpperCase()+" · Learn";
 if(unit!=="f170"&&unit!=="f171")learningContext+=" · "+unitKind(unit);
 var lessonId=unit==="f171"?({"a2":"2.1","a4":"4.2.2"}[id]||id):id;
 if(lesson&&teaching&&step===0){
  var visual=window.KeystoneCatchupVisuals?window.KeystoneCatchupVisuals.render(...(lesson.visualFrom||[unit,id]),Boolean(lesson.revision&&lesson.visual==="model")):"";
  var recap='<details class="paper panel"><summary>Review the key ideas</summary><ul class="keylines">'+
   points.map(function(point,i){return "<li>"+recapBody(unit,id,i,point)+"</li>";}).join("")+"</ul></details>";
  var sim=lesson.simulation&&window.KeystoneReproductionSimulation;
  var reviewFigures=null;
  if(sim && simulationStage && teaching.renderDiagram){
   const models=lesson.modelDiagrams || {};
   const first=item=>Array.isArray(item)?item[0]:item;
   const ovulation=Array.isArray(models[1])?models[1][1]:models[1];
   const stages={follicle:first(models[0]),ovulation,transport:first(models[2]),fertilisation:first(models[3]),development:first(models[3]),implantation:first(models[3])};
   reviewFigures=Object.fromEntries(Object.entries(stages).filter(([,item])=>item).map(([name,item])=>[name,teaching.renderDiagram(item)]));
  }
  var interactive=sim?'<details class="hb-inline-model"'+(simulationStage?' open':'')+'><summary>Open the reproductive pathway model</summary>'+sim.render(reviewFigures)+'</details>':"";
  render('<div class="k-wrap k-catchup-concept" data-unit="'+unit+'">'+breadcrumb+
   '<div class="k-eyebrow">'+esc(learningContext)+'</div><h1>'+esc(topic)+'</h1>'+routes+
   (lesson.flow&&window.KeystoneHumanSequence?window.KeystoneHumanSequence.render:teaching.render)(lesson,{booklet:unit==="f170"||unit==="f171",inline:lesson.visual==="model"?"":visual,method:skillLinks(unit,id,lesson),modelVisual:(lesson.visual==="model"?visual:"")+interactive,related:(lesson.flow?"":unit==="f170"&&["1.1.1","1.1.3","1.2.1","3.3.2"].includes(id)?recap:(unit==="f170"||unit==="f171"?"":recap))+related})+'</div>');
  if(lesson.flow&&window.KeystoneHumanSequence)window.KeystoneHumanSequence.mount(document,unit+"/"+lessonId,lesson,review);else teaching.mount(unit+"/"+lessonId,lesson,simulationStage?1:review,resumeStage);
  if(unit==="f170"&&((id==="1.1.2"&&["comparison","fractionation"].includes(explanationTarget))||(id==="2.1.2"&&explanationTarget==="septum")||(id==="3.1.2"&&explanationTarget==="diabetes")||(id==="3.2.1"&&["reflex","myelin"].includes(explanationTarget))||(id==="3.3.1"&&["gamete-contributions","testis"].includes(explanationTarget))||(id==="3.3.2"&&explanationTarget==="reproductive-hormones"))){
   var target=document.querySelector('[data-hb-explanation="'+explanationTarget+'"]');
   if(target)target.focus();
  }
  if(sim)sim.mount(document,simulationStage,simulationStage&&document.querySelector("[data-hb-resume]"));
  return;
 }

 var h='<div class="k-wrap k-catchup-concept">'+breadcrumb+'<div class="k-eyebrow">'+esc(learningContext)+' · '+(step+1)+' of '+points.length+'</div><h1>'+esc(topic)+'</h1>'+routes+'<div class="progress-track" role="progressbar" aria-label="Key ideas reviewed" aria-valuemin="0" aria-valuemax="'+points.length+'" aria-valuenow="'+(step+1)+'"><div style="width:'+(100*(step+1)/points.length)+'%"></div></div>';
 h+='<section class="paper panel"><h2>Key idea '+(step+1)+'</h2>'+recapBody(unit,id,step,points[step])+'</section>';
 if(step===0&&window.KeystoneCatchupVisuals)h+=window.KeystoneCatchupVisuals.render(unit,id);
 h+='<div class="k-catchup-controls">'+(step>0?'<a class="button secondary" href="'+key+'/'+(step-1)+'">Previous</a>':'')+
 (step<points.length-1?'<a class="button primary" href="'+key+'/'+(step+1)+'">Next key idea →</a>':sameQuestionSet(practice,resume)?'':practice?'<a class="button primary" href="#'+esc(practice)+'">'+esc(label)+' →</a>':'<a class="button primary" href="#catchup/'+esc(unit)+'">Choose another topic</a>')+'</div>';
 h+='<p class="k-small-note">Short recap of selected key ideas.</p>'+related;
 if(unit==="f175"&&id==="a1"&&step===points.length-1&&window.KeystoneReproductionSimulation){
  h+=window.KeystoneReproductionSimulation.render();
 }
 h+='</div>';render(h);
 if(unit==="f175"&&id==="a1"&&step===points.length-1&&window.KeystoneReproductionSimulation){
  window.KeystoneReproductionSimulation.mount(document);
 }
}
function linkFor(q){
 if(!q)return null;
 if(q.unit==="f170" && sectionById[q.catchup])return "catchup/f170/"+q.catchup;
 if(q.id==="f170-microvilli-transfer")return "catchup/f170/1.1.1.surfaces";
 if(focusedLessons[q.unit+"/"+q.catchup])return "catchup/"+q.unit+"/"+q.catchup;
 if(q.unit==="f170"&&sectionById[q.section])return "catchup/f170/"+q.section;
 if(q.unit==="f171"&&q.section==="5.2")return "catchup/f171/a5";
 if(q.unit==="f175"&&q.section==="1.3")return "catchup/f175/a2";
 if(q.unit==="f176"&&q.section==="3.2.1")return "catchup/f176/a2";
 if(q.unit==="f177"&&["2.3","2.6"].includes(q.section))return "catchup/f177/a3";
 if(q.section&&notes[q.unit]&&notes[q.unit][q.section])return "catchup/"+q.unit+"/"+q.section;
 var area="a"+q.area;
 return notes[q.unit]&&notes[q.unit][area]?"catchup/"+q.unit+"/"+area:null;
}
function reteachFor(q,answer){
 var route=linkFor(q);
 var area3Point=q.point||(q.family?"p-"+q.family:"");
 if(area3Point==="p-endo-reflex-arc")return {route:"catchup/f170/3.2.1",href:"catchup/f170/3.2.1?explain=reflex",label:"Reteach"};
 if(q.id==="endo-ms-myelin"||q.family==="endo-ms-myelin")return {route:"catchup/f170/3.2.1",href:"catchup/f170/3.2.1?explain=myelin",label:"Reteach"};
 if(area3Point==="p-endo-brain")return {route:"catchup/f170/3.2.2",href:"catchup/f170/3.2.2?review=2",label:"Reteach"};
 if(q.id==="cell-testis-photo-evidence")return {route:"catchup/f170/3.3.1",href:"catchup/f170/3.3.1?explain=testis",label:"Reteach"};
 if(q.id==="f170-gamete-contributions")return {route:"catchup/f170/3.3.1",href:"catchup/f170/3.3.1?explain=gamete-contributions",label:"Reteach"};
 if(area3Point==="p-endo-gametes")return {route:"catchup/f170/3.3.1/1",href:"catchup/f170/3.3.1/1",label:"Reteach"};
 if(area3Point==="p-endo-repro-hormones")return {route:"catchup/f170/3.3.2",href:"catchup/f170/3.3.2?explain=reproductive-hormones",label:"Reteach"};
 if(area3Point==="p-endo-menopause")return {route:"catchup/f170/3.3.3",href:"catchup/f170/3.3.3?review=1",label:"Reteach"};
 // The focused sequences use the explanation that teaches the question's idea.
 if(q.point==="p-endo-insulin-loop"||q.family==="endo-insulin-loop")return {route:"catchup/f170/3.1.1",href:"catchup/f170/3.1.1?review="+(q.stage==="foundation"?1:q.stage==="diagnostic"?3:4),label:"Reteach"};
 if(q.point==="p-endo-type1"||q.family==="endo-type1")return {route:"catchup/f170/3.1.2",href:"catchup/f170/3.1.2?explain=diabetes",label:"Reteach"};
 if(["learn-glucose-guided","learn-glucose-followup","learn-glucose-apply"].includes(q.id))return {route:"catchup/f170/3.1.2",href:"catchup/f170/3.1.2?review=3",label:"Reteach"};
 if(q.id==="p-phys-tissue-order-diagnostic")return {route:"catchup/f170/2.2.1",href:"catchup/f170/2.2.1?review=1",label:"Reteach"};
 if(q.family==="phys-ventilation")return {route:"catchup/f170/2.2.3",href:"catchup/f170/2.2.3?review=2",label:"Reteach"};
 if(q.point==="p-phys-homeostasis-cross"||q.family==="phys-homeostasis-cross")return {route:"catchup/f170/2.2.2",href:"catchup/f170/2.2.2?review="+(q.stage==="foundation"?2:3),label:"Reteach"};
 var organPoint=q.point||(q.family?"p-"+q.family:"");
 if(organPoint==="p-phys-heart-septum")return {route:"catchup/f170/2.1.2",href:"catchup/f170/2.1.2?explain=septum",label:"Reteach"};
 var organTeaching={"p-f170-physiology-function":"catchup/f170/2.1.1?review=1","p-phys-bone-dexa":"catchup/f170/2.1.3/2","p-phys-transplant":"catchup/f170/2.1.4?review=1"}[organPoint];
 if(organTeaching)return {route:organTeaching.split("?")[0],href:organTeaching,label:"Reteach"};
 var tissueTeaching=q.id==="p-cell-organoid-foundation"?"catchup/f170/1.2.3?review=2":
  {"p-f170-tissue-hierarchy":"catchup/f170/1.2.1","p-cell-epithelium":"catchup/f170/1.2.2?review=1","p-cell-organoid":"catchup/f170/1.2.3?review=3"}[q.point||(q.family?"p-"+q.family:"")];
 if(tissueTeaching)return {route:tissueTeaching.split("?")[0],href:tissueTeaching,label:"Reteach"};
 var targets={
  "f170/1.1.2":[3,"Revisit the scale-bar calculation"],
  "f170/1.1.3":[2,"Revisit how proteins move through the cell"],
  "f170/2.1.2":[1,"Revisit blood flow and valve pressure"],
  "f170/2.1.3":[2,"Revisit oxygen diffusion into blood"],
  "f170/2.2.2":[3,"Revisit how circulation supports oxygen delivery"],
  "f170/2.2.3":[2,"Revisit what ventilation measures"],
  "f170/3.1.2":[3,"Revisit comparing glucose with baseline"],
  "f170/3.1.1":[3,"Revisit insulin action on target tissues"],
  "f170/3.3.1":[3,"Revisit the features that identify reproductive tissues"],
  "f170/4.1.4":[3,"Revisit what a population plateau can show"],
  "f171/1.2.1":[2,"Revisit how tissue damage changes breathing"],
  "f171/2.2":[3,"Revisit what improvement in function shows"],
  "f171/2.1":[3,"Revisit how evidence supports a treatment choice"],
  "f171/2.3":[3,"Revisit screening and diagnostic follow-up"],
  "f171/a3":[3,"Revisit the roles of immune cells"],
  "f171/3.2.1":[2,"Revisit rejection and infection risk"],
  "f171/4.2.1":[3,"Revisit where missed cases appear in the table"],
  "f171/4.2.2":[2,"Revisit when repeat readings are comparable"],
  "f171/a5":[3,"Revisit what the evidence supports"]
 };
 if(!route)return null;
 if(route==="catchup/f170/1.1.2"&&q.id==="cell-microscope-method")return {route:route,href:route+"?explain=comparison",label:"Compare microscopy methods"};
 if(route==="catchup/f170/1.1.2"&&q.id==="f170-fractionation-guided")return {route:route,href:route+"?explain=fractionation",label:"Revisit pellet and supernatant"};
 var reproduction={
  "f175-w1":["transport","Revisit where the gametes can meet"],
  "f175-hormones":["follicle","Revisit follicle development and ovulation"],
  "f175-ovulation":answer?.selected?.[0]===1?["follicle","Revisit what FSH does"]:["ovulation","Revisit what the LH surge triggers"],
  "f175-transport":["ovulation","Revisit how the oocyte enters the oviduct"],
  "f175-diagram-oviduct":["transport","Revisit the oviduct and the gamete routes"],
  "f175-early":["development","Revisit cleavage and blastocyst formation"],
  "f175-implant":["implantation","Revisit implantation in the uterine lining"]
 }[q.id];
 if(reproduction)return {route:route,href:route+"?stage="+reproduction[0],label:reproduction[1]};
 const focus=focusedLessons[route.slice("catchup/".length)];
 const foundationReview={
  "f170-gamete-contributions":[0,"Compare what the sperm and oocyte contribute"],
  "f170-blood-cell-evidence":[0,"Revisit blood-cell structures and functions"],
  "f170-tubule-microvilli-id":[1,"Revisit microvilli and reabsorption"],
  "f170-tubule-liver-evidence":[1,"Revisit mitochondria and active transport"],
  "f170-hepatocyte-rer-id":[1,"Revisit rough endoplasmic reticulum in liver cells"],
  "f170-hepatocyte-rer-function":[1,"Revisit rough endoplasmic reticulum in liver cells"],
  "f170-ribosome-fractions":[0,"Revisit ribosome type and location"],
  "f170-nucleolus-export":[0,"Revisit assembly in the nucleolus and export"],
  "f170-lysosome-evidence":[2,"Revisit delivery and the conditions for digestion"],
  "f170-graft-recognition":[0,"Revisit surface antigens and recognition"],
  "f170-vesicle-directions":[0,"Revisit inward and outward vesicle movement"],
  "f170-division-variation":[3,"Revisit assortment and crossing over"]
 }[q.id];
 if(foundationReview)return {route:route,href:route+(foundationReview[0]?"?review="+foundationReview[0]:""),label:foundationReview[1]};
 if(focus)return {route:route,href:route+"?review=1",label:"Revisit the worked example"};
 var target=targets[route.slice("catchup/".length)];
 target=({
  "f170-microscopy-preparation-transfer":[0,"Revisit choosing a preparation for microscopy"],
  "f170-microvilli-transfer":[1,"Revisit epithelial surface area"],
  "f170-microscopy-slide-transfer":[0,"Revisit coverslips, contrast and thin sections"],
  "f170-organelle-coordination-transfer":[0,"Revisit the nucleus and mitochondrial proteins"],
  "f171-bmi-interpretation-transfer":[0,"Revisit how BMI is calculated and interpreted"],
  "f171-next-investigation-transfer":[0,"Revisit how to select a further investigation"],
  "f171-expiratory-evidence-transfer":[2,"Revisit flow and volume measurements"],
  "f172-diagram-alleles":[1,"Revisit alleles on homologous chromosomes"],
  "f172-recessive":[2,"Revisit combining parental alleles"],
  "f172-carrier":[2,"Revisit reading the Punnett square"],
  "f173-tests":[1,"Revisit choosing a microscope for the feature"],
  "f173-micro-contrast":[1,"Revisit surface and internal views"],
  "f173-mag":[3,"Revisit scale and magnification"],
  "f173-chromatogram-transfer":[1,"Revisit measuring from the chromatogram baseline"],
  "f174-digestion":[1,"Revisit digestion and absorption"],
  "f174-enzymes":[2,"Revisit how glucose reaches the blood"],
  "f174-hormones":[3,"Revisit glucose uptake and storage"],
  "f174-diagram-glucose":[3,"Revisit insulin action in target tissues"],
  "f176-synapse":[4,"Revisit what crosses a chemical synapse"],
  "f176-relay-threshold":[6,"Revisit the threshold comparison"],
  "f177-placebo":[2,"Revisit the purpose of the comparison group"],
  "f177-diagram-randomise":[2,"Revisit what random allocation changes"],
  "f177-blinding":[3,"Revisit how blinding reduces bias"],
  "f177-safety-signal":[3,"Revisit what suspected adverse-event reports show"]
 })[q.id]||target;
 if(route==="catchup/f170/1.1.2"&&(q.type==="number"||q.id==="p-cell-actual-width-diagnostic")){
  target=[4,"Revisit the worked unit conversion"];
 }
 if(route==="catchup/f171/4.2.1"&&(q.stage==="foundation"||q.stage==="diagnostic"||q.type==="number")){
  target=[2,"Revisit why a positive screen can be false"];
 }
 return { route:route, href:route+(target?.[0]?"?review="+target[0]:""),
  label:target?target[1]:"Reteach" };
}
function resumeActivities(){
 const stages=window.KeystoneHumanTeaching?.savedStages()||{};
 const labels={guided:"With support",independent:"Your turn",followup:"Fresh check"};
 const items=[];
 for(const key of Object.keys(stages).sort()){
  const [unit,id]=key.split("/");
  const lesson=lessonFor(unit,id);
  if(!lesson||key!==unit+"/"+id+(lesson.revision?"/"+lesson.revision:""))continue;
  const title=focusedLessons[unit+"/"+id]?.title||(unit==="f170"?sectionById[id]?.section.title:notes[unit]?.[id]?.title);
  const stage=stages[key];
  if(title)items.push({route:"catchup/"+unit+"/"+id+"?continue="+stage,unit:unit.toUpperCase(),title,position:labels[stage]});
 }
 return items;
}
window.KeystoneHumanCatchup={route:function(hash,render){
 if(hash==="catchup")return showHome(render);
 var m=/^catchup\/(f17[0-7])(?:\/([a-z0-9.]+))?(?:\/(\d+))?(?:\?review=(\d+)|\?stage=(follicle|ovulation|transport|fertilisation|development|implantation)|\?continue=(guided|independent|followup)|\?explain=(comparison|fractionation|septum|diabetes|reflex|myelin|gamete-contributions|reproductive-hormones|testis)|\?route=(learn|revise|challenge))?$/.exec(hash);
 if(!m)return showHome(render);
 if(!m[2])return showUnit(m[1],render);
 var simulationStage=m[1]==="f175"&&m[2]==="a1"?m[5]:null;
 const plainLearn=!m[3]&&!m[4]&&!m[5]&&!m[6]&&!m[7]&&(!m[8]||m[8]==="learn");
 return showConcept(m[1],m[2],m[3],plainLearn?withNextSteps(render,m[1],m[2]):render,Number(m[4])||0,simulationStage,m[6],m[7],m[8]);
},unitList:units,areaLessons:areaLessons,areaRows:areaRows,areaProgress:areaProgress,lessonSequence:lessonSequence,resumeActivities:resumeActivities,linkFor:linkFor,reteachFor:reteachFor,practiceScope:practiceScope,topicPracticeScope:topicPracticeScope,lessonRoutes,searchTopics:function(){
 const aliases={
  "f170/1.1.2.counting":"haemocytometer coulter electronic impedance cell count",
  "f171/1.2.1.hiatus":"sliding hiatal hernia heartburn gastro oesophageal reflux",
  "f171/1.2.1.hodgkin":"lymphatic lymph node cancer",
  "f170/1.1.2":"microscope micrograph magnification resolution scale bar TEM SEM",
  "f170/2.1.4":"kidney transplant creatinine dialysis haemodialysis artificial organs surgery evidence",
  "f170/3.1.1":"glucose insulin hormones blood sugar negative feedback",
  "f171/4.2.1":"screen false positive false negative sensitivity specificity screening test",
  "f171/a3":"immunity antibody antibodies antigen adaptive innate vaccination lymphocytes",
  "f171/a5":"clinical research studies evidence trial data controls",
  "f173/a2":"photomicrographs magnification scale bar light microscope TEM SEM",
  "f173/a3":"chromatography chromatogram retention factor solvent front biochemical test",
  "f174/a4":"BMI nutrient intake dietary measurements",
  "f175/a1":"FSH LH ovulation follicle gamete oocyte fertilisation implantation menstrual cycle",
  "f175/a4":"assisted reproduction IVF fertility",
  "f176/a2":"synapse synaptic transmission inhibition excitation disinhibition neurotransmitter",
  "f176/a5":"EEG MRI CT scan brain investigations electroencephalogram",
  "f177/a2":"clinical trials trial randomisation blinding placebo controlled study",
  "f177/a3":"preclinical testing safety pharmacovigilance adverse events surveillance"
 };
 const entries=[];
 for(const unit of units){
  const code=unit.id.toUpperCase();
  const unitKindText=unitKind(unit.id);
  entries.push({group:unit.id,title:unit.title,context:code+" · "+unitKindText,keywords:code,actions:[["Open unit","#challenge/"+unit.id]]});
  if(unit.id==="f170")for(const area of unit.areas){
   entries.push({group:unit.id,title:area.title,context:code+" · Topic "+area.code.slice(1),actions:[["Open topic","#unit/"+unit.id+"/"+area.code]]});
  }
  const topics=unit.id==="f170"?Object.entries(sectionById).map(([id,item])=>[id,item.section]):Object.entries(notes[unit.id]||{});
  topics.push(...Object.entries(focusedLessons).filter(([key])=>key.startsWith(unit.id+"/")).map(([key,lesson])=>[key.split("/")[1],lesson]));
  for(const [id,topic] of topics){
   const studyRoute="#catchup/"+unit.id+"/"+id;
   const point=practiceScope(unit.id,id);
   const actions=[["Learn",studyRoute]];
   if(point)actions.push(["Build Understanding","#challenge/"+unit.id+"/"+point+"?from="+studyRoute.slice(1)]);
   if(unit.id==="f175"&&id==="a1")actions.push(["Open interactive model",studyRoute+"?stage=follicle"]);
   const topicScope=topicPracticeScope(unit.id,id);
   if(topicScope&&(topic.practice||(unit.id==="f173"&&id==="a3")||(unit.id==="f177"&&id==="a3"))){
    actions.push(["Practise","#challenge/"+unit.id+"/"+topicScope+"?from="+studyRoute.slice(1)]);
   }
   entries.push({group:unit.id,title:unit.id==="f173"&&id==="a3"?"Biomolecule tests and chromatography":topic.title,
    context:code+" · "+unit.title,keywords:(aliases[unit.id+"/"+id]||"")+" "+id,
    concept:!id.startsWith("a"),actions});
  }
 }
 return entries;
},count:function(){return {units:units.length,concepts:Object.values(notes).reduce(function(n,x){return n+Object.keys(x).length;},0)+Object.keys(sectionById).length+Object.keys(focusedLessons).length};}};
})();
