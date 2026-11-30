/* Original illustrative models for variation and population allele frequencies. */
(function () {
 "use strict";
 // Each row follows one sperm and one egg through a single fertilisation.
 function fertilisationRow(y, spermAllele, genotype) {
  return `<g transform="translate(0 ${y})">
   <path d="M39 3C30 3 30 14 19 10S9 8 5 13" fill="none" stroke="#416880" stroke-width="2.5" stroke-linecap="round"/>
   <ellipse cx="50" cy="0" rx="14" ry="10" transform="rotate(-16 50 0)" fill="#d7e9f3" stroke="#416880" stroke-width="2"/>
   <text x="50" y="5" font-weight="700">${spermAllele}</text>
   <text x="90" y="6">+</text>
   <circle cx="135" cy="0" r="20" fill="#fbefd9" stroke="#9a7949" stroke-width="2"/>
   <circle cx="135" cy="0" r="11" fill="#fffaf1" stroke="#baa078"/>
   <text x="135" y="5" font-weight="700">A</text>
   <path d="M174 0H202m-7-6 7 6-7 6" fill="none" stroke="#344958" stroke-width="2" stroke-linejoin="round"/>
   <circle cx="250" cy="0" r="21" fill="#e0eee7" stroke="#527763" stroke-width="2"/>
   <ellipse cx="250" cy="0" rx="16" ry="12" fill="#f8fcf9" stroke="#8aaa97"/>
   <text x="250" y="5" font-weight="700">${genotype}</text>
  </g>`;
 }
 const figures={
  "a7/varsel/0": [{
   title:"Environment can affect phenotype",
   alt:"A hypothetical comparison shows two genetically identical plants grown with different water supplies. The plant with adequate water is taller than the plant with very little water. This illustrates an environmental effect on phenotype, not measured results or a universal response.",
   caption:"Compare plants with the same genotype but different water supplies. Their phenotype can differ because of the environment; this is a hypothetical example, not measured growth data.",
   height:290,
   art:`<text x="150" y="24" text-anchor="middle">Same genotype · different water</text><path d="M73 196V82M73 143q-35-1-35-31q32 0 35 31m0-27q33-2 33-32q-31 0-33 32" fill="#a6d3ab" stroke="#4b8361" stroke-width="3"/><path d="M221 196V139M221 171q-24-1-24-22q22 0 24 22m0-15q24-1 24-22q-22 0-24 22" fill="#d9e8ca" stroke="#789464" stroke-width="3"/><path d="M20 198h260" stroke="#805d45" stroke-width="3"/><path d="M49 77q-12-16 0-31q12 15 0 31ZM73 77q-12-16 0-31q12 15 0 31ZM97 77q-12-16 0-31q12 15 0 31ZM221 111q-12-16 0-31q12 15 0 31Z" fill="#cbdcf0" stroke="#537a94" stroke-width="2"/><text x="73" y="231" text-anchor="middle">Adequate</text><text x="73" y="253" text-anchor="middle">water</text><text x="221" y="231" text-anchor="middle">Little</text><text x="221" y="253" text-anchor="middle">water</text>`
  },{
   title:"From parental genotypes to offspring",
   alt:"At one autosomal locus, the father has genotype Aa and the mother has genotype AA. Meiosis produces sperm carrying A or a with equal probability, and eggs all carrying A. Two alternative fertilisations are shown. An A sperm and an A egg form an AA zygote. An a sperm and an A egg form an Aa zygote. Each outcome has probability one half.",
   caption:"Mutation can introduce a new allele. In this cross, meiosis separates alleles already present. At fertilisation one sperm fuses with one egg, restoring two copies at this locus. With random fertilisation, AA and Aa each have a ½ chance.",
   height:326,
   art:`<g text-anchor="middle">
    <text x="150" y="24" font-weight="700">Parental genotypes</text>
    <rect x="6" y="36" width="138" height="57" rx="8" fill="#edf4f9" stroke="#7999ac"/>
    <rect x="156" y="36" width="138" height="57" rx="8" fill="#fbf3e6" stroke="#ad8c58"/>
    <text x="75" y="58">Father</text><text x="75" y="82" font-weight="700">Aa</text>
    <text x="225" y="58">Mother</text><text x="225" y="82" font-weight="700">AA</text>
    <text x="150" y="120" font-weight="700">Gametes after meiosis</text>
    <text x="75" y="146">Sperm: A or a</text><text x="225" y="146">Eggs: A only</text>
    <path d="M6 164H294" stroke="#b8c8cd"/>
    <text x="150" y="190" font-weight="700">Two possible fertilisations</text>
    <text x="47" y="217">Sperm</text><text x="135" y="217">Egg</text><text x="250" y="217">Zygote</text>
    ${fertilisationRow(247, "A", "AA")}
    ${fertilisationRow(299, "a", "Aa")}
   </g>`
  }],
  "a7/hardy/0": [{
   title:"Alleles in a population",
   alt:"A hypothetical population at one time contains four diploid individuals of one species. At one gene their genotypes are AA, Aa, Aa and aa. Across these eight allele copies there are four A and four a, so each allele has frequency four eighths or one half. The whole gene pool contains alleles of all genes, not just this one.",
   caption:"Count allele copies for this one gene: four A and four a among eight copies, so each has frequency ½. A population's full gene pool contains alleles of all its genes; this example is hypothetical.",
   height:325,
   art:`<text x="150" y="24" text-anchor="middle">One population · one time</text><path d="M25 45h250v159H25z" fill="#f2f7f6" stroke="#789c94" stroke-width="2" stroke-dasharray="6 4"/><g fill="#d9e8ca" stroke="#4b8361" stroke-width="2"><ellipse cx="82" cy="92" rx="28" ry="22"/><ellipse cx="218" cy="92" rx="28" ry="22"/><ellipse cx="82" cy="161" rx="28" ry="22"/><ellipse cx="218" cy="161" rx="28" ry="22"/></g><text x="82" y="98" text-anchor="middle">AA</text><text x="218" y="98" text-anchor="middle">Aa</text><text x="82" y="167" text-anchor="middle">Aa</text><text x="218" y="167" text-anchor="middle">aa</text><text x="150" y="235" text-anchor="middle">One gene: 8 allele copies</text><text x="150" y="267" text-anchor="middle">A: 4/8 = ½</text><text x="150" y="295" text-anchor="middle">a: 4/8 = ½</text>`
  }]
 };
 window.ALevelVariationPool={render(topic,id,group){
  const list=figures[topic+"/"+id+"/"+group];if(!list)return "";
  return list.map(f=>`<figure class="kc-visual"><div class="kc-visual-heading"><strong>${f.title}</strong></div><div class="kc-visual-art kc-visual-art-compact"><svg viewBox="0 0 300 ${f.height}" role="img" aria-label="${f.alt}" xmlns="http://www.w3.org/2000/svg" style="font:16px system-ui,sans-serif;fill:#233e4c">${f.art}</svg></div><figcaption>${f.caption}</figcaption></figure>`).join("");
 }};
})();
