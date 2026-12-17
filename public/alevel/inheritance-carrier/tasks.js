/* Original practice scenarios. Allele symbols in input labels are also accepted without superscripts. */
(function () {
'use strict';
const f=(id,label,type,answer,tokens,wrong,correct)=>({id,label,type,answer,tokens,wrong,correct});
const geno=(id,label,answer,tokens,wrong,correct)=>f(id,label,'alleles',answer,tokens,wrong,correct);
const set=(id,label,answer,tokens,wrong,correct)=>f(id,label,'set',answer,tokens,wrong,correct);
const ratio=(id,label,answer,wrong,correct)=>f(id,label,'ratio',answer,null,wrong,correct);
const prob=(id,label,answer,wrong,correct)=>f(id,label,'probability',answer,null,wrong,correct);
const word=(id,label,answer,wrong,correct)=>f(id,label,'word',answer,null,wrong,correct);
window.GeneticCrossesTasks = [
{
 id:'mono', stage:'1 · Monohybrid', title:'Build a cross from evidence', kind:'Guided', teach:'genterms', figure:['inheritance','genterms',0],
 context:'In a plant, <b>P</b> gives purple flowers and <b>p</b> gives white flowers. P is dominant. A purple plant crossed with a white plant produces some white offspring. Assume a single autosomal gene and equal survival.',
 prompt:'Use the evidence to fill in the genetic diagram. Enter allele sets separated by commas; allele order within a genotype may be reversed.',
 fields:[
  geno('key','Symbol for the dominant purple allele',['P'],['P','p'],'The allele key distinguishes the uppercase dominant allele from the lowercase recessive allele.','P is the dominant purple allele; p is recessive.'),
  geno('parent','Genotype of the purple parent',['Pp'],['P','p'],'A white offspring needs p from both parents. Could a PP parent provide it?','White offspring show that the purple parent carries p: it is Pp.'),
  set('gametes','Gametes of the purple parent',['P','p'],['P','p'],'A gamete receives one allele of this gene, not both.','The heterozygous parent makes P and p gametes.'),
  set('offspring','Possible offspring genotypes',['Pp','pp'],['P','p'],'Combine one allele from each parent; the white parent can provide only p.','Combining P or p with p gives Pp and pp.'),
  ratio('ratio','Expected purple : white phenotype ratio',[1,1],'Which offspring genotypes correspond to each colour? Map them to phenotypes before counting.','Pp is purple and pp white, each expected with probability 1/2.')],
 hint:'The white parent is pp. A white offspring must inherit p from each parent.',
 model:'<b>Allele key:</b> P purple, p white; P dominant. <b>Parents:</b> purple Pp × white pp. <b>Gametes:</b> P and p; p only. <b>Offspring:</b> Pp (purple) and pp (white), each 1/2. Genotype ratio 1 Pp : 1 pp; phenotype ratio 1 purple : 1 white.'
},
{
 id:'diagram',stage:'1 · Monohybrid',title:'Construct a complete diagram',kind:'Independent transfer',teach:'genterms',figure:['pedigree','pedigree',0],
 context:'In this fully penetrant autosomal recessive model, <b>A</b> is the dominant unaffected allele and <b>a</b> the recessive condition allele. Two unaffected carriers are <b>Aa × Aa</b>. The pedigree shows their affected daughter. Consider a further child; assume random fertilisation and equal gamete frequencies.',
 prompt:'On paper or below, construct a fully labelled genetic diagram. Include the allele key, parental phenotypes and genotypes, gametes, offspring genotypes, phenotype mapping and expected genotype and phenotype ratios. Then compare it with the model.',
 type:'review',hint:'Start with the parents and list one allele per gamete. Combine each gamete from one parent with each from the other.',
 model:'<b>Key:</b> A unaffected, a recessive condition allele. <b>Parents:</b> unaffected carriers Aa × Aa. <b>Gametes:</b> A and a from each parent. <b>Offspring:</b> AA, Aa, Aa, aa, equally likely. <b>Genotypes:</b> 1 AA : 2 Aa : 1 aa. <b>Phenotypes:</b> AA and Aa unaffected; aa affected, so 3 unaffected : 1 affected.<br><br><b>Self-check:</b> Did you label both parents, each set of gametes, all combinations, phenotype mapping and both ratios? Add missing labels to your diagram.'
},
{
 id:'probability',stage:'1 · Monohybrid',title:'Condition on an unaffected child',kind:'Independent transfer',teach:'pedigree',
 context:'Use the same fully penetrant autosomal recessive cross, <b>Aa × Aa</b>, with equal gamete frequencies and random fertilisation.',
 prompt:'Given that the child is unaffected, what is the probability that they are a carrier? Give a fraction, decimal or percentage.',
 fields:[prob('p','Probability of carrier given unaffected',2/3,'The child is known to be unaffected. Remove the affected outcome before choosing the denominator; the two Aa outcomes still count separately.','Excluding aa leaves AA, Aa and Aa: two of three equally likely unaffected outcomes are carriers, so 2/3.')],
 hint:'Which outcomes remain possible after removing the affected genotype? Count carrier outcomes among those remaining.',
 model:'AA, Aa, Aa and aa are equally likely. Exclude aa because the child is unaffected. Two of the three remaining outcomes, AA, Aa and Aa, are carriers: <b>2/3</b>. This conditional probability differs from the joint probability of a carrier among all offspring, 1/2.'
},
{
 id:'lethal',stage:'1 · Monohybrid',title:'Transfer: survival changes the denominator',kind:'Independent transfer',teach:'genterms',
 context:'In a fictional beetle, <b>Ss</b> has a striped shell and <b>ss</b> a plain shell. <b>SS</b> embryos do not hatch. Two Ss beetles are crossed; zygote combinations are equally likely.',
 prompt:'Among the beetles that hatch, what fraction are striped?',
 fields:[prob('p','Probability of striped given hatching',2/3,'The 3:1 zygote phenotype idea includes SS. What happens to that class before hatching?','SS is excluded. Of the surviving Ss, Ss and ss outcomes, two are striped: 2/3.')],
 hint:'Count genotypes at fertilisation first, then exclude the genotype that does not hatch.',
 model:'Ss × Ss gives SS, Ss, Ss, ss in equal proportions at fertilisation. SS does not hatch. Two of the three surviving combinations are Ss and striped: <b>2/3</b>. The surviving phenotype ratio is 2 striped : 1 plain.'
},
{
 id:'codominance',stage:'2 · Codominance and contrast',title:'Map alleles to a phenotype',kind:'Guided',teach:'codom',figure:['inheritance','codom',0],
 context:'In a simplified cattle model, C<sup>R</sup> gives red hairs and C<sup>W</sup> gives white hairs. A heterozygote has both red and white hairs (roan). Cross a roan animal with a red animal.',
 prompt:'Predict the cross. Type CR and CW for C<sup>R</sup> and C<sup>W</sup>; separate different gametes or genotypes with commas.',
 fields:[geno('parent','Genotype of the roan parent',['CRCW'],['CR','CW'],'Roan expresses both alleles. Which two alleles must it carry?','Roan carries Cᴿ and Cᵂ.'),set('offspring','Possible offspring genotypes',['CRCR','CRCW'],['CR','CW'],'The red parent supplies only Cᴿ; combine it with each roan gamete.','The offspring are CᴿCᴿ or CᴿCᵂ.'),ratio('ratio','Expected red : roan ratio',[1,1],'Do not treat roan as red: both hair colours are expressed.','One outcome is red and one roan; the expected ratio is 1 : 1.')],
 hint:'A gamete gets one allele. The red parent has two Cᴿ alleles.',
 model:'<b>Parents:</b> roan CᴿCᵂ × red CᴿCᴿ. <b>Gametes:</b> Cᴿ or Cᵂ; Cᴿ only. <b>Offspring:</b> 1 CᴿCᴿ red : 1 CᴿCᵂ roan. Both alleles are expressed in the roan phenotype.'
},
{
 id:'snapdragons',stage:'2 · Codominance and contrast',title:'Transfer: snapdragon flowers',kind:'Independent transfer',teach:'codom',
 context:'In snapdragons, C<sup>R</sup>C<sup>R</sup> flowers are red, C<sup>W</sup>C<sup>W</sup> are white and C<sup>R</sup>C<sup>W</sup> are pink. Pink is an intermediate phenotype: this is incomplete dominance, unlike codominance where both allele effects are expressed.',
 prompt:'Cross a pink-flowered plant with a white-flowered plant. Construct a labelled genetic diagram and explain why pink is not the same phenotype pattern as roan cattle.',
 type:'review',hint:'Write the two parental genotypes from the phenotype information, then list their gametes.',
 model:'<b>Key and parents:</b> pink CᴿCᵂ × white CᵂCᵂ. <b>Gametes:</b> Cᴿ, Cᵂ and Cᵂ. <b>Offspring:</b> 1 CᴿCᵂ pink : 1 CᵂCᵂ white. Pink is intermediate in this model; roan has both red and white hairs, showing both allele effects.<br><br><b>Self-check:</b> Label parents, gametes, offspring genotypes, phenotypes and the 1 : 1 ratio; compare intermediate colour with simultaneous expression of both alleles.'
},
{
 id:'abo',stage:'3 · Multiple alleles: ABO',title:'Cross AB with O',kind:'Guided',teach:'codom',
 context:'The population has three common ABO alleles: I<sup>A</sup>, I<sup>B</sup> and I<sup>O</sup>. I<sup>A</sup> and I<sup>B</sup> are codominant and both are dominant to I<sup>O</sup>. A person has at most two alleles. Cross a group AB parent with a group O parent.',
 prompt:'Use IA, IB and IO to type the alleles. Separate distinct gametes or genotypes with commas.',
 fields:[geno('parent','Genotype of the AB parent',['IAIB'],['IA','IB','IO'],'AB expresses both A and B antigen. O contributes neither.','AB is IᴬIᴮ.'),set('gametes','Gametes from the AB parent',['IA','IB'],['IA','IB','IO'],'Each gamete gets one ABO allele, not a pair.','The AB parent makes Iᴬ or Iᴮ gametes.'),set('offspring','Possible offspring genotypes',['IAIO','IBIO'],['IA','IB','IO'],'The O parent can provide only Iᴼ. Combine that with each gamete.','The offspring are IᴬIᴼ or IᴮIᴼ.'),ratio('ratio','Expected group A : group B ratio',[1,1],'Map each genotype to its blood group. Iᴼ is recessive to both Iᴬ and Iᴮ.','IᴬIᴼ is group A and IᴮIᴼ is group B, equally likely.')],
 hint:'The group O parent has two Iᴼ alleles. Which allele goes into each gamete?',
 model:'<b>Parents:</b> AB IᴬIᴮ × O IᴼIᴼ. <b>Gametes:</b> Iᴬ or Iᴮ; Iᴼ only. <b>Offspring:</b> IᴬIᴼ (A) and IᴮIᴼ (B), each 1/2. Expected A : B = 1 : 1.'
},
{
 id:'abo-transfer',stage:'3 · Multiple alleles: ABO',title:'Transfer: infer the parents',kind:'Independent transfer',teach:'codom',
 context:'A group A parent and a group B parent have a group O child. Assume the usual ABO model, inheritance from both biological parents and no rare variants.',
 prompt:'Use the child’s phenotype to infer each parent’s genotype. Then calculate the probability that their next child has group AB.',
 fields:[geno('a','Group A parent genotype',['IAIO'],['IA','IB','IO'],'Which allele must the group O child inherit from this parent, and which other allele gives group A?','The group A parent is IᴬIᴼ.'),geno('b','Group B parent genotype',['IBIO'],['IA','IB','IO'],'Which allele must the group O child inherit from this parent, and which other allele gives group B?','The group B parent is IᴮIᴼ.'),prob('p','Probability of group AB',1/4,'Group AB requires Iᴬ from one parent and Iᴮ from the other. Consider their independent gametes.','IᴬIᴼ × IᴮIᴼ gives AB in one of four equally likely combinations: 1/4.')],
 hint:'What alleles must a group O child inherit from its parents, and how does that constrain each parent’s genotype?',
 model:'The O child requires Iᴼ from each parent, so the parents are IᴬIᴼ and IᴮIᴼ. Their gametes are Iᴬ/Iᴼ and Iᴮ/Iᴼ. Offspring: AB, A, B, O, each 1/4. The probability of AB is <b>1/4</b>.'
},
{
 id:'sex-linkage',stage:'4 · Sex linkage',title:'Keep sex and phenotype together',kind:'Guided',teach:'sexlink',figure:['inheritance','sexlink',0],
 context:'A recessive allele h on the X chromosome causes an idealised condition; H is unaffected. The Y lacks this locus. A carrier female X<sup>H</sup>X<sup>h</sup> and affected male X<sup>h</sup>Y have children. Assume XX females, XY males, equal gamete frequencies and full penetrance.',
 prompt:'Type XH, Xh and Y for chromosomes; separate distinct gametes or genotypes with commas.',
 fields:[set('gametes','Mother’s possible gametes',['XH','Xh'],['XH','Xh','Y'],'Each egg receives one X chromosome, carrying one allele.','The eggs carry Xᴴ or Xʰ.'),set('sons','Possible genotypes of sons',['XHY','XhY'],['XH','Xh','Y'],'A son receives the father’s Y and one of the mother’s X chromosomes.','Sons are XᴴY or XʰY.'),prob('joint','Probability that a child is an affected son',1/4,'This is among all children: include the chance of a son as well as his chance of inheriting Xʰ.','Half the children are sons and half of sons inherit Xʰ: 1/4 of all children.'),prob('conditional','Probability of being affected given the child is a son',1/2,'The child is already known to be a son. Do not multiply by the probability of being a son again.','Among sons, half receive Xʰ from the mother: 1/2.')],
 hint:'The father passes Y to sons and Xʰ to daughters. Decide whether the question asks about all children or sons only.',
 model:'<b>Gametes:</b> mother Xᴴ, Xʰ; father Xʰ, Y. <b>Offspring:</b> XᴴXʰ carrier daughter, XʰXʰ affected daughter, XᴴY unaffected son, XʰY affected son, each 1/4 of all children. P(affected son) = 1/4; P(affected | son) = 1/2.'
},
{
 id:'sex-transfer',stage:'4 · Sex linkage',title:'Transfer: follow a father’s X',kind:'Independent transfer',teach:'pedigree',
 context:'In an idealised mammal, X<sup>N</sup> gives normal vision and X<sup>n</sup> gives a recessive vision condition. An affected father X<sup>n</sup>Y and a homozygous unaffected mother X<sup>N</sup>X<sup>N</sup> have children. The Y has no allele at this locus.',
 prompt:'Predict the daughters’ genotype and the probability that a son has the condition.',
 fields:[geno('daughter','Genotype of each daughter',['XNXn'],['XN','Xn','Y'],'A daughter gets the father’s X and one X from the mother.','All daughters are XᴺXⁿ, unaffected carriers.'),prob('son','Probability affected given son',0,'Which sex chromosome does a son inherit from each parent, and which allele can the mother pass on?','All sons are XᴺY and unaffected, so the probability is 0.')],
 hint:'Separate the father’s X-bearing and Y-bearing gametes.',
 model:'Mother makes Xᴺ eggs; father makes Xⁿ and Y sperm. Daughters are all XᴺXⁿ carriers, sons all XᴺY unaffected. Among sons, the probability of the condition is <b>0</b>.'
},
{
 id:'dihybrid',stage:'5 · Dihybrid crosses',title:'Combine independent gametes',kind:'Guided',teach:'dihybrid',figure:['inheritance','dihybrid',0], figureNote:'The visual shows an AaBb parent as a separate example; use the parents given in this question.',
 context:'Two genes assort independently. At each, the uppercase allele is dominant. Cross <b>Aabb × aaBb</b>. Assume separate traits and equal gamete frequencies and survival.',
 prompt:'Each gamete carries one allele for each gene. Enter sets separated by commas.',
 fields:[set('gametes1','Gametes of Aabb',['Ab','ab'],['A','a','B','b'],'A gamete receives one allele from each gene. Which alleles can the first parent pass on?','Aabb produces Ab and ab.'),set('gametes2','Gametes of aaBb',['aB','ab'],['A','a','B','b'],'A gamete receives one allele from each gene. Which alleles can the second parent pass on?','aaBb produces aB and ab.'),set('offspring','Possible offspring genotypes',['AaBb','Aabb','aaBb','aabb'],['A','a','B','b'],'Combine one complete gamete from each parent; retain two alleles at each locus.','The four genotypes are AaBb, Aabb, aaBb and aabb.'),prob('p','Probability of both recessive phenotypes',1/4,'Which offspring genotype gives both recessive phenotypes? Count it among the equally likely combinations.','aabb occurs in one of four combinations: 1/4.')],
 hint:'The homozygous pair contributes the same allele to every gamete. Combine it with each allele from the heterozygous pair.',
 model:'<b>Parents:</b> Aabb × aaBb. <b>Gametes:</b> Ab, ab × aB, ab. <b>Offspring:</b> AaBb, Aabb, aaBb, aabb, each 1/4. With separate traits and complete dominance, the four phenotype combinations are 1 : 1 : 1 : 1; both recessive = <b>1/4</b>.'
},
{
 id:'dihybrid-transfer',stage:'5 · Dihybrid crosses',title:'Transfer: choose the relevant cross',kind:'Independent transfer',teach:'dihybrid',
 context:'In a plant, tall T is dominant to short t and round R to wrinkled r. The genes are unlinked. Cross <b>TtRr × Ttrr</b>; assume independent assortment and equal survival.',
 prompt:'Construct a fully labelled genetic diagram. Find the probability of a short, wrinkled offspring. Do not assume a familiar ratio applies.',
 type:'review',hint:'Work out the gametes of each parent; the second parent can pass only r at the second locus.',
 model:'<b>Key:</b> T tall, t short; R round, r wrinkled. <b>Parents:</b> tall round TtRr × tall wrinkled Ttrr. <b>Gametes:</b> TR, Tr, tR, tr × Tr, tr. The eight equally likely offspring combinations are TTRr, TtRr, TTrr, Ttrr, TtRr, ttRr, Ttrr and ttrr. The phenotype ratio is 3 tall round : 3 tall wrinkled : 1 short round : 1 short wrinkled. Short wrinkled ttrr occurs once in eight, so <b>1/8</b>.<br><br><b>Self-check:</b> Did you label both sets of gametes, combine them correctly, map genotypes to phenotypes, and use eight equally likely outcomes?'
},
{
 id:'linkage',stage:'6 · Autosomal linkage',title:'Predict linked gamete frequencies',kind:'Guided',teach:'linkage',
 context:'Two autosomal loci are linked. One heterozygote has chromosome arrangement <b>AB / ab</b> and is test-crossed with <b>ab / ab</b>. Crossing over between the loci produces recombinant gametes with a combined frequency of 20%; the two recombinant types are equally frequent, as are the two non-recombinant types. Assume equal survival.',
 prompt:'Enter gamete sets separated by commas; use a fraction, decimal or percentage for frequency.',
 fields:[set('parental','Non-recombinant gamete types from AB / ab',['AB','ab'],['A','a','B','b'],'Non-recombinant combinations are the alleles already together on each chromosome, not all four possible pairs.','AB and ab are the non-recombinant combinations.'),set('recombinant','Recombinant gamete types',['Ab','aB'],['A','a','B','b'],'Recombinants exchange the original combinations between loci.','Ab and aB are recombinant.'),prob('frequency','Frequency of an Ab gamete',1/10,'The 20% is the combined frequency of two equally frequent recombinant types.','Ab is half of 20%, or 10% (1/10).')],
 hint:'Read the alleles together on each chromosome before deciding which combinations are new.',
 model:'AB and ab are non-recombinant gametes, each 40%; Ab and aB are recombinant gametes, each 10%. The test-cross parent supplies ab, so offspring reflect those gamete frequencies: AaBb 40%, aabb 40%, Aabb 10%, aaBb 10%, with phase determined by the gametes.'
},
{
 id:'linkage-transfer',stage:'6 · Autosomal linkage',title:'Transfer: evidence from offspring',kind:'Independent transfer',teach:'linkage',
 context:'A test cross of <b>LM / lm × lm / lm</b> yields offspring corresponding to these gametes from the heterozygote: LM 180, lm 170, Lm 30, lM 20. Each class is detectable and survival is assumed equal.',
 prompt:'Find the observed recombinant fraction and evaluate whether these counts support linkage rather than independent assortment. State an assumption and why observed counts may differ from expectations.',
 type:'review',hint:'Identify the non-recombinant combinations from the chromosomes given. Compare the two non-recombinant counts with the two recombinant counts.',
 model:'<b>Non-recombinant classes:</b> LM and lm (350 total); <b>recombinant:</b> Lm and lM (50). Recombinant fraction = 50/400 = <b>1/8 or 12.5%</b>. The excess of non-recombinant offspring is consistent with linkage, but the data alone do not establish a mechanism: unequal survival or classification could affect counts. Under independent assortment and equal viability, expected counts are 100 per class; χ² = 226, df = 3, above 7.815 at 5%, so reject that stated equal-frequency model. Sampling variation can produce differences from expected ratios; a significant result does not by itself identify their cause. <a href="/alevel/#catchup-a7-chisq" target="_blank" rel="noopener noreferrer">Revisit χ² teaching (opens in a new tab)</a>.<br><br><b>Self-check:</b> Identify phase, calculate the recombinant fraction, compare with the independent model, state assumptions, and distinguish sampling variation from other possible causes.'
},
{
 id:'epistasis',stage:'7 · Epistasis',title:'Map genotype classes before ratios',kind:'Guided',teach:'epistasis',figure:['population','epistasis',0], figureNote:'The visual shows a separate two-enzyme pathway. Its enzymes A and B are not the E and B alleles in this question.',
 context:'A hypothetical mammal makes pigment when E is present; <b>ee</b> prevents pigment deposition, producing cream regardless of B. Among E_ animals, <b>B_</b> is black and <b>bb</b> is brown. Here _ means either allele. Cross BbEe × BbEe; the genes are unlinked and survival is equal.',
 prompt:'Use the described gene interaction to map the genotype classes; do not assume the four genotype classes have four phenotypes.',
 fields:[word('mapping','Phenotype of bbee (black, brown or cream)',['cream'],'First check E: the question states what ee does regardless of B.','ee prevents deposition, so bbee is cream.'),ratio('ratio','Expected black : brown : cream phenotype ratio',[9,3,4],'Combine every ee genotype class into cream after deriving the independent-locus probabilities.','B_E_ is 9/16, bbE_ is 3/16, and all __ee is 4/16: 9 : 3 : 4.'),prob('p','Probability of a cream offspring',1/4,'Cream is determined by ee in this model, regardless of B.','Ee × Ee gives ee in 1/4 of offspring.')],
 hint:'E controls whether pigment is deposited at all. What happens to both B_ee and bbee?',
 model:'<b>Parents:</b> BbEe × BbEe; each produces BE, Be, bE, be. B_E_ = 9/16 black, bbE_ = 3/16 brown and all __ee = 4/16 cream. The phenotype ratio is <b>9 : 3 : 4</b>; cream has probability 1/4. E affects expression at the other gene: this is epistasis.'
},
{
 id:'epistasis-transfer',stage:'7 · Epistasis',title:'Transfer: a two-step pathway',kind:'Independent transfer',teach:'epistasis',
 context:'In a fictional fungus, pigment forms only if at least one dominant allele at <b>both</b> unlinked genes P and Q is present. All other combinations are white. Cross <b>PpQq × ppQq</b>; gametes are equally frequent and survival is equal.',
 prompt:'Construct the genetic diagram and determine the expected coloured : white ratio. Explain how the two genes interact.',
 type:'review',hint:'Find P(P_) and P(Q_) separately, then use the rule that both steps are needed.',
 model:'<b>Alleles:</b> P and Q permit their respective steps; pp or qq blocks pigment. <b>Parents:</b> coloured PpQq × white ppQq. <b>Gametes:</b> PQ, Pq, pQ, pq × pQ, pq. The eight equally likely offspring combinations are PpQQ, PpQq, PpQq, Ppqq, ppQQ, ppQq, ppQq and ppqq. Only P_Q_ is coloured. P(P_) = 1/2 and P(Q_) = 3/4, so coloured = 3/8; remaining 5/8 is white, giving <b>3 : 5</b>. A recessive homozygote at either gene prevents pigment, masking the effect of the other gene.<br><br><b>Self-check:</b> Include the allele key, parental phenotypes and genotypes, labelled gametes, offspring genotype combinations, their phenotype mapping and ratio.'
},
{
 id:'abo-rhesus',stage:'8 · Integrated Challenge',title:'Family evidence and two blood groups',kind:'Challenge',teach:'pedigree',
 context:'One parent is group AB and Rhesus positive; the other is group A and Rhesus positive. They have a group B, Rhesus negative child. Use I<sup>A</sup>, I<sup>B</sup> and I<sup>O</sup> for ABO; D is Rhesus positive and d negative. Assume both loci are autosomal, unlinked, fully penetrant and independently assorted, with equal gamete frequencies.',
 prompt:'Infer the parents’ genotypes, then find the probability their next child is group AB and Rhesus negative. Use IA, IB and IO to type ABO alleles.',
 fields:[geno('abo','ABO genotype of the group A parent',['IAIO'],['IA','IB','IO'],'The group B child must receive Iᴮ from the AB parent and another allele compatible with group B from the A parent.','The group A parent must provide Iᴼ and is IᴬIᴼ.'),geno('rh','Rhesus genotype of either positive parent',['Dd'],['D','d'],'Which allele must a negative child inherit from each parent, and how does a positive phenotype constrain the other allele?','Both positive parents are Dd.'),prob('joint','Probability of group AB and Rhesus negative',1/16,'This asks for both traits among all children. Combine the independent ABO and Rhesus probabilities.','P(AB) = 1/4 and P(negative) = 1/4, so P(AB and negative) = 1/16.')],
 hint:'Start with the ABO alleles that can give group B, and the Rhesus alleles a negative child must receive.',
 model:'The B child is IᴮIᴼ; the A parent must contribute Iᴼ. Both positive parents must carry d to have a dd child. Parents are <b>IᴬIᴮ Dd × IᴬIᴼ Dd</b>. Gametes: IᴬD, Iᴬd, IᴮD, Iᴮd × IᴬD, Iᴬd, IᴼD, Iᴼd. At the ABO locus the offspring are IᴬIᴬ, IᴬIᴼ, IᴬIᴮ and IᴮIᴼ, each 1/4; at the Rhesus locus DD, Dd, Dd and dd are equally likely. P(AB) = 1/4 and P(dd) = 1/4. With independent assortment P(AB and negative) = <b>1/16</b>. The evidence is consistent with D being dominant under the stated assumptions; a single family alone cannot exclude every other model.'
},
{
 id:'combined-x',stage:'8 · Integrated Challenge',title:'Sex linkage and a masking gene',kind:'Challenge',teach:'epistasis',
 context:'In a fictional XX/XY mammal, X<sup>N</sup> gives solid colour and X<sup>n</sup> gives spots when no X<sup>N</sup> is present; Y has no allele at this locus. An unlinked autosomal gene is required for pigment: P_ permits colour and <b>pp</b> produces white, masking the X-linked pattern. A Pp X<sup>N</sup>X<sup>n</sup> female is crossed with a pp X<sup>n</sup>Y male. Assume independent assortment, equal gamete frequencies and survival.',
 prompt:'Construct a labelled cross. What is the probability that an offspring is a spotted male? Also give the probability of spots given that an offspring is a pigmented male.',
 type:'review',hint:'Find the chance of being Pp, then follow the mother’s X and the father’s sex chromosome. White pp offspring mask the pattern.',
 model:'<b>Key:</b> Xᴺ solid, Xⁿ spots when Xᴺ is absent; P allows pigment, pp masks the pattern. <b>Parents:</b> solid female Pp XᴺXⁿ × white male pp XⁿY. <b>Gametes:</b> female PXᴺ, PXⁿ, pXᴺ, pXⁿ; male pXⁿ, pY. Each of eight combinations is 1/8. <b>Phenotypes:</b> Pp XᴺXⁿ solid female; Pp XⁿXⁿ spotted female; Pp XᴺY solid male; Pp XⁿY spotted male (each 1/8); pp XᴺXⁿ and pp XⁿXⁿ are white females; pp XᴺY and pp XⁿY are white males (each 1/8). P(spotted male) = <b>1/8</b>. Among pigmented males there are equal solid and spotted outcomes, so P(spotted | pigmented male) = <b>1/2</b>.<br><br><b>Self-check:</b> Include both parents, all gametes, offspring genotypes, sex and phenotype including white, and choose the denominator for each probability.'
},
{
 id:'evaluate',stage:'8 · Integrated Challenge',title:'Evaluate an inheritance claim',kind:'Challenge',teach:'chisq',
 context:'A breeder crosses two unaffected animals and observes 72 unaffected and 28 affected offspring. A student proposes a fully penetrant autosomal recessive allele, with both parents heterozygous. Assume the offspring are independent and all are counted equally.',
 prompt:'Evaluate the proposed model using the data. State the expected counts, perform or interpret a χ² goodness-of-fit check (critical value 3.84 at 5%, one degree of freedom), give an assumption and explain why observed and expected counts may differ.',
 type:'review',hint:'The proposed parental cross predicts three unaffected for each affected. Apply those proportions to 100 offspring.',
 model:'Aa × Aa predicts 3 unaffected : 1 affected, so expected counts are 75 and 25. χ² = (72−75)²/75 + (28−25)²/25 = <b>0.48</b>, below 3.84. Do not reject the specified 3 : 1 model at 5%; this is consistency, not proof of the model. The result assumes independent offspring, full penetrance and equal detection/survival. Random fertilisation and sampling variation can cause discrepancies; selection, misclassification or a different genetic model are also possible. Further crosses and larger samples could discriminate alternatives.<br><br><b>Self-check:</b> Use counts, state a null model and assumption, compare χ² with the critical value, and avoid claiming that a non-significant result proves the model.'
}
];
})();
