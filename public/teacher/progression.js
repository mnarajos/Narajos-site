// Authored classroom sequences. Order is a teaching judgement, not a measured difficulty score.
const FQ_SEQUENCES={};
function addSequence(k,y,name,rows){
 LESSONS.push({k,y,unit:y>=12?'AQA A-level Biology': 'Chemistry Paper 1',name,sci:y>=12?'Biology':'Chemistry'});
 FQ_SEQUENCES[k]=rows.map(([q,a],i)=>({id:k+'-step-'+i,l:k,ty:i<2?'R':i<4?'C':'A',f:'short',m:'b',lv:i<2?1:i<4?2:3,t:'F',idea:k+i,q,a,step:i}));
 QS.push(...FQ_SEQUENCES[k]);
}
addSequence('fq-bond',11,'Bonding, structure and dot and cross diagrams',[
 ['Sodium has electron arrangement 2,8,1. How many outer-shell electrons does it have?','1.'],
 ['Chlorine has arrangement 2,8,7. How many electrons does it need to gain for a full outer shell?','1.'],
 ['A sodium atom loses one electron. Write the charge on the ion.','+1 (Na⁺).'],
 ['A chlorine atom gains one electron. Write the ion symbol and charge.','Cl⁻.'],
 ['Use dots for chlorine electrons and a cross for the transferred electron. Draw the outer shell of a chloride ion, with brackets and charge.','Eight outer electrons: seven dots and one cross, in brackets labelled −.'],
 ['Draw an outer-shell dot and cross diagram for sodium chloride. Show both ions, brackets and charges.','[Na]⁺ and [Cl]⁻; chloride has eight outer electrons, including one from sodium. Sodium’s now-full outer shell may also be shown.'],
 ['Magnesium has arrangement 2,8,2. How many electrons does it lose and what ion forms?','Loses two; Mg²⁺.'],
 ['Draw the ions in magnesium chloride using outer-shell dots and crosses. Include the correct number of chloride ions.','One Mg²⁺ and two Cl⁻ ions; each chloride has seven dots and one cross, with brackets and charges.'],
 ['An ionic bond is an electrostatic attraction. Between which particles?','Oppositely charged ions.'],
 ['Complete: an ionic solid has a giant ___ of oppositely charged ___.','Lattice; ions.'],
 ['Why does sodium chloride have a high melting point? Link structure, attractions and energy.','Strong electrostatic attractions between oppositely charged ions throughout a giant lattice require much energy to overcome.'],
 ['Why does solid sodium chloride not conduct, but molten sodium chloride does?','In the solid the ions are fixed; in the melt ions move and carry charge.'],
 ['Each hydrogen atom supplies one electron. Draw an outer-shell dot and cross diagram for H₂.','One shared pair, one dot and one cross, between the two H atoms.'],
 ['Oxygen has six outer electrons. Draw the outer-shell dot and cross diagram for H₂O, including lone pairs.','Two O–H shared pairs, each containing one electron from O and one from H; two lone pairs on O.'],
 ['Draw an outer-shell dot and cross diagram for methane without a template.','Central C with four H atoms; each C–H bond has one dot and one cross; no lone pairs on carbon.'],
 ['Draw an outer-shell dot and cross diagram for CO₂.','O=C=O; two shared pairs in each double bond and two lone pairs on each oxygen. Distinguish C electrons from O electrons.'],
 ['A student says water boils because its covalent bonds break. Correct the explanation.','Boiling overcomes intermolecular forces between water molecules; O–H covalent bonds within molecules remain intact.'],
 ['Diamond and graphite both contain strong covalent bonds. Explain why graphite conducts electricity and diamond does not.','Graphite has a delocalised electron per carbon that can move; diamond’s four outer electrons per carbon are in covalent bonds, with no mobile charge carriers.'],
 ['A substance melts at 800 °C, does not conduct as a solid and conducts when molten. Suggest its structure and justify it.','Giant ionic lattice: strong attractions give high melting point; ions are fixed in the solid and mobile in the melt.'],
 ['Silicon dioxide has a high melting point but carbon dioxide has a low boiling point. Explain using both structures and the forces overcome.','SiO₂ is a giant covalent network: many strong covalent bonds must be broken. CO₂ consists of small molecules: only weak intermolecular forces are overcome when it boils.']
]);
addSequence('fq-cp1',11,'Chemistry Paper 1 — mixed topics',[
 ['An atom has six protons. What is its atomic number?','6.'],
 ['An atom has six protons and eight neutrons. Use mass number = protons + neutrons to find its mass number.','14.'],
 ['An atom has arrangement 2,8,1. Give its period and group.','Period 3, Group 1.'],
 ['Define isotopes in terms of subatomic particles.','Atoms of the same element with the same number of protons but different numbers of neutrons.'],
 ['Draw an outer-shell dot and cross diagram for HCl. Chlorine has seven outer electrons.','One shared pair, one electron from each atom; chlorine has three lone pairs.'],
 ['Draw the ions in magnesium oxide, including outer-shell electrons and charges. Mg: 2,8,2; O: 2,6.','Mg²⁺ and O²⁻ in brackets; oxygen has six original electrons and two transferred electrons.'],
 ['Why does an ionic compound conduct when molten?','Its ions can move and carry charge.'],
 ['Balance: Mg + O₂ → MgO.','2Mg + O₂ → 2MgO.'],
 ['Use relative formula mass = sum of relative atomic masses to find Mᵣ of CaCO₃. Ca=40, C=12, O=16.','40 + 12 + 3×16 = 100.'],
 ['Find the amount in moles in 5.0 g of CaCO₃ (Mᵣ=100). Use n=m/Mᵣ.','0.050 mol.'],
 ['Calcium carbonate loses carbon dioxide in an open container when heated. Explain the measured mass decrease.','CO₂ gas escapes; total mass including escaped gas is conserved.'],
 ['Calculate the mass of MgO formed from 2.4 g Mg in excess oxygen. 2Mg + O₂ → 2MgO; Aᵣ Mg=24, O=16.','0.10 mol Mg gives 0.10 mol MgO; mass = 0.10×40 = 4.0 g.'],
 ['Write the word equation for hydrochloric acid reacting with magnesium.','Magnesium + hydrochloric acid → magnesium chloride + hydrogen.'],
 ['Choose a way to make copper sulfate crystals from dilute sulfuric acid and insoluble copper oxide. Give the first two steps.','Warm acid gently; add copper oxide in excess until no more reacts.'],
 ['Why filter before crystallising copper sulfate solution in that preparation?','Remove excess insoluble copper oxide; dissolved copper sulfate passes through.'],
 ['Predict the products at inert electrodes during electrolysis of molten lead bromide. Explain the cathode product.','Lead at cathode: Pb²⁺ gains electrons. Bromine at anode: bromide ions lose electrons.'],
 ['Copper is below hydrogen in the reactivity series. Predict the cathode product when aqueous copper sulfate is electrolysed with inert electrodes.','Copper; copper is less reactive than hydrogen, so copper ions are discharged.'],
 ['A reaction mixture warms its surroundings. State the sign of its energy change and compare reactant and product energy levels.','Negative energy change; exothermic, with products at lower energy than reactants.'],
 ['For H₂ + Cl₂ → 2HCl, calculate the energy change. Bond energies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol.','Bonds broken − bonds formed = 436+243−2×432 = −185 kJ/mol.'],
 ['A student claims every reaction with bond breaking is endothermic. Evaluate the claim.','Bond breaking requires energy, but bond formation releases energy. The overall change depends on the balance; a reaction is exothermic when formation releases more than breaking requires.']
]);
addSequence('fq-a1',12,'Biological molecules',[
 ['Glucose is a monosaccharide. What type of molecule forms when two monosaccharides join?','A disaccharide.'],
 ['Complete: condensation forms a bond and releases ___.','Water.'],
 ['Starch contains α-glucose. Name the monomer in cellulose.','β-glucose.'],
 ['A triglyceride contains glycerol. Name its other components and the bonds that join them.','Three fatty acids joined to glycerol by ester bonds.'],
 ['Why is cellulose suited to strengthening plant cell walls?','Straight chains form hydrogen bonds with neighbouring chains, forming strong microfibrils that resist tension.'],
 ['Heating an enzyme reduces its activity. Explain why adding more substrate may not restore the rate.','Heat can disrupt bonds maintaining tertiary structure, altering active-site shape; substrate no longer forms enzyme–substrate complexes effectively.']
]);
addSequence('fq-a2',12,'Cells and membranes',[
 ['Which organelle contains most DNA in a eukaryotic cell?','Nucleus.'],
 ['Use magnification = image size ÷ actual size: image 20 mm, actual 0.02 mm. Find magnification.','×1000.'],
 ['Describe the orientation of phospholipids in a bilayer.','Hydrophilic heads face aqueous surroundings; hydrophobic tails face inward.'],
 ['Oxygen crosses a membrane down its concentration gradient. Does this require ATP? Explain.','No; simple diffusion is passive.'],
 ['Why can increasing carrier concentration increase the maximum rate of facilitated diffusion?','More carrier proteins can transport molecules at the same time; saturation occurs at a higher total rate.'],
 ['A drug stops ATP production in intestinal epithelial cells. Predict its effect on sodium–glucose cotransport and explain.','The sodium pump loses its ATP supply, so the sodium gradient declines and sodium–glucose cotransport decreases.']
]);
addSequence('fq-a3',12,'Exchange and transport',[
 ['Name the oxygen-carrying protein in red blood cells.','Haemoglobin.'],
 ['Complete: diffusion is faster with a larger surface area and a shorter diffusion ___.','Distance.'],
 ['Explain how ventilation maintains oxygen uptake at an alveolus.','Replaces alveolar air, maintaining a higher oxygen concentration than in incoming blood.'],
 ['In fish gills, water and blood flow in opposite directions. Explain how this supports diffusion along the lamella.','Blood meets water with a higher oxygen concentration throughout, maintaining a diffusion gradient.'],
 ['At respiring tissue, carbon dioxide concentration rises. Predict the change in haemoglobin affinity for oxygen.','Affinity decreases; the dissociation curve shifts right and more oxygen is released (Bohr effect).'],
 ['A plant wilts even though its soil is wet after a large fertiliser addition. Suggest a water-potential explanation.','Dissolved ions lower soil water potential; the gradient into root cells decreases or reverses, reducing water uptake or causing water loss.']
]);
addSequence('fq-a4',12,'Genetic information, variation and relationships',[
 ['Name the sugar in DNA.','Deoxyribose.'],
 ['Complete the complementary DNA sequence to ATGC.','TACG.'],
 ['Distinguish transcription from translation.','Transcription makes RNA from a DNA template; translation uses mRNA to assemble a polypeptide at a ribosome.'],
 ['Why does meiosis halve chromosome number before fertilisation?','Fertilisation restores the diploid number; without halving, chromosome number would double each generation.'],
 ['Explain how crossing over generates variation.','Non-sister chromatids of homologous chromosomes exchange DNA, creating new combinations of alleles.'],
 ['A base substitution leaves the amino-acid sequence unchanged. Explain why this is possible and why a protein-sequence comparison may miss it.','The genetic code is degenerate: different codons can encode the same amino acid. DNA differs but the protein sequence does not.']
]);
addSequence('fq-a5',13,'Energy transfers',[
 ['Which organelle carries out photosynthesis?','Chloroplast.'],
 ['Complete: oxidation is loss of ___; reduction is gain of ___.','Electrons; electrons.'],
 ['What is the role of chlorophyll in the light-dependent reaction?','Absorbs light energy, exciting electrons.'],
 ['Name the two products of the light-dependent reaction used in the Calvin cycle.','ATP and reduced NADP.'],
 ['Explain how a proton gradient enables ATP synthesis in mitochondria.','Protons flow down their electrochemical gradient through ATP synthase, driving phosphorylation of ADP.'],
 ['A substance makes the inner mitochondrial membrane permeable to protons. Predict ATP production and explain.','Oxidative phosphorylation decreases because the proton gradient dissipates without protons passing through ATP synthase.']
]);
addSequence('fq-a6',13,'Responses and homeostasis',[
 ['Name the hormone that lowers blood glucose concentration.','Insulin.'],
 ['Complete: a receptor detects a stimulus; an ___ produces a response.','Effector.'],
 ['Explain negative feedback when a regulated variable rises above its normal range.','A response opposes the rise, returning the variable towards its normal range and reducing the corrective response.'],
 ['Why does opening voltage-gated sodium channels depolarise an axon membrane?','Na⁺ enters down its electrochemical gradient, making the inside less negative.'],
 ['Why does an action potential normally travel in one direction along an axon?','The region behind it is refractory: sodium channels are inactivated, preventing immediate re-excitation.'],
 ['A person produces ADH but their kidney collecting ducts do not respond. Predict urine volume and concentration and explain.','Large volume of dilute urine: fewer aquaporins are inserted, so less water is reabsorbed by osmosis.']
]);
addSequence('fq-a7',13,'Genetics, populations and ecosystems',[
 ['Define an allele.','An alternative form of a gene.'],
 ['For Aa × Aa, use a genetic cross to find the probability of aa offspring.','¼; gametes A and a from each parent give AA, Aa, Aa, aa.'],
 ['In Hardy–Weinberg notation, q² = 0.09. Find q.','0.3.'],
 ['Use p + q = 1 and 2pq to find heterozygote frequency if q = 0.3.','p = 0.7; 2pq = 0.42.'],
 ['Explain how antibiotic use can increase the frequency of a resistance allele.','Resistant bacteria survive and reproduce more successfully in the presence of the antibiotic, passing on resistance; allele frequency increases.'],
 ['Two populations have different allele frequencies. Explain why that alone does not show they are different species.','Allele frequencies can differ within a species; reproductive isolation and inability to produce fertile offspring would support separation under the biological species concept.']
]);
addSequence('fq-a8',13,'Control of gene expression',[
 ['Name the enzyme that joins DNA fragments.','DNA ligase.'],
 ['Complete: a transcription factor binds DNA and can affect the rate of ___.','Transcription.'],
 ['Why can cells with the same genome make different proteins?','Different genes are expressed; transcription and translation differ between cell types.'],
 ['Explain how DNA methylation can reduce transcription.','It can inhibit transcription-factor binding and recruit proteins that condense chromatin, reducing access to DNA.'],
 ['Why are complementary primers needed in PCR?','They anneal to opposite strands at the boundaries of the target and provide starting points for DNA polymerase.'],
 ['PCR detects a disease-associated allele. Explain why this alone may not predict whether a person develops the disease.','Risk may depend on penetrance, other genes and environmental factors; detecting the allele does not establish the phenotype in every carrier.']
]);
for(const y of [12,13]){
 const keys=LESSONS.filter(l=>l.y===y).map(l=>l.k);
 SEQ[y]=y===13?[...LESSONS.filter(l=>l.y===12).map(l=>l.k),...keys]:[...Y9,"inf","bio",...keys];
 TODAY[y]=keys;
}
TODAY[11]=['fq-bond','fq-cp1','c1','c2','c3','c4','c5',...TODAY[11]];
SEQ[11].push('fq-bond','fq-cp1');
function courseOf(y){return y<=8?'KS3':y<=11?'GCSE':'A-level Biology';}
function renderCourses(){
 const box=$('#courses');box.replaceChildren();
 for(const [name,year] of [['KS3',7],['GCSE',11],['A-level Biology',12]]){
  const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=name;b.setAttribute('aria-pressed',String(courseOf(S.year)===name));
  b.addEventListener('click',()=>{if(courseOf(S.year)===name)return;S.year=year;S.lesson=TODAY[year][0];S.sources=null;S.related=false;$('#source-search').value='';initYears();initLessons();regen();$('#courses [aria-pressed=true]').focus();});box.append(b);
 }
}
function sourceOptions(){return [...new Set([S.lesson,...LESSONS.filter(l=>courseOf(l.y)===courseOf(S.year)).map(l=>l.k)])].filter(k=>lessonOf(k)&&QS.some(q=>q.l===k&&modeOK(q)));}
function chosenSourceKeys(){const allowed=sourceOptions();const keys=Array.isArray(S.sources)?S.sources.filter(k=>allowed.includes(k)):[];return keys.length?[...new Set(keys)]:[S.lesson];}
function relatedSourceKeys(){
 const chosen=chosenSourceKeys(),available=sourceOptions();
 const mapping={'fq-bond':['c1'],'c2':['c1']};
 return [...new Set(chosen.flatMap(k=>[...(mapping[k]||[]),...(NEEDS[k]||[]).map(x=>x.split(':')[0])]))].filter(k=>available.includes(k)&&!chosen.includes(k));
}
function quizSourceKeys(){return [...chosenSourceKeys(),...(S.related?relatedSourceKeys():[])];}
function sourceBank(key){
 const authored=FQ_SEQUENCES[key];
 const bank=(authored||QS.filter(q=>q.l===key&&modeOK(q))).filter(q=>S.types.includes(q.ty));
 return authored?bank:bank.slice().sort((a,b)=>(a.lv||2)-(b.lv||2)||'RPCA'.indexOf(a.ty)-'RPCA'.indexOf(b.ty));
}
function filterSources(){
 const query=$('#source-search').value.trim().toLowerCase();
 document.querySelectorAll('#source-list label').forEach(label=>{label.hidden=!label.textContent.toLowerCase().includes(query);});
}
function renderSources(){
 const selected=chosenSourceKeys();
 $("#include-related").checked=!!S.related;
 const related=relatedSourceKeys();$("#related-help").textContent=related.length?"Available related topics: "+related.map(k=>lessonOf(k).name).join(", ")+".":"No mapped related topics are available for this selection.";
 $('#source-count').textContent='· '+selected.length+' selected';
 const box=$('#source-list');box.replaceChildren();
 for(const key of sourceOptions()){
  const lesson=lessonOf(key), label=document.createElement('label'),input=document.createElement('input');
  input.type='checkbox';input.checked=selected.includes(key);input.value=key;
  const used=sugg.filter(q=>q.l===key).length;
  const text=document.createElement('span');text.textContent=`Year ${lesson.y} · ${lesson.sci} · ${lesson.name} (${sourceBank(key).length} available${input.checked?', '+used+' in quiz':''})`;
  input.addEventListener('change',()=>{
   const keys=chosenSourceKeys();
   if(!input.checked&&keys.length===1){input.checked=true;toast('Keep at least one question source.');return;}
   S.sources=input.checked?[...keys,key]:keys.filter(k=>k!==key);
   // Keep focus in the source list after rebuilding it.
   regen();[...box.querySelectorAll('input')].find(x=>x.value===key)?.focus();
  });
  label.append(input,text);box.append(label);
 }
 filterSources();
}
// Prioritise endpoints, then split the widest remaining gap. A longer selection
// retains earlier questions; each source gets a turn before another is repeated.
function sourcePriority(bank){
 const indices=bank.length?[0]:[];
 if(bank.length>1)indices.push(bank.length-1);
 while(indices.length<bank.length){
  const sorted=indices.slice().sort((a,b)=>a-b);let left=0,gap=0;
  for(let i=1;i<sorted.length;i++)if(sorted[i]-sorted[i-1]>gap){left=sorted[i-1];gap=sorted[i]-left;}
  indices.push(left+Math.floor(gap/2));
 }
 return indices;
}
function generateQuiz(){
 const keys=quizSourceKeys(),banks=keys.map(sourceBank),priorities=banks.map(sourcePriority);
 const selected=[];const seen=new Set();
 for(let round=0;selected.length<S.count&&priorities.some(p=>p.length>round);round++){
  for(let source=0;source<keys.length&&selected.length<S.count;source++){
   const index=priorities[source][round];if(index===undefined)continue;
   const q=banks[source][index],text=q.q.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
   if(seen.has(text))continue;seen.add(text);selected.push({q,index,source});
  }
 }
 selected.sort((a,b)=>keys.length===1?a.index-b.index:(a.q.lv||2)-(b.q.lv||2)||a.source-b.source||a.index-b.index);
 return selected.map(({q})=>({...q,on:true,slot:'recent',reason:(keys.length===1&&FQ_SEQUENCES[keys[0]]?'Prepared progression · ':(S.related&&relatedSourceKeys().includes(q.l)?'Related · ':'Source · '))+lessonOf(q.l).name}));
}
