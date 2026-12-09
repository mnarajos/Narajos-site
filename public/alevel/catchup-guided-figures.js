/* Original worked representations for water potential and allele frequencies. */
(function () {
 "use strict";
 const figures = {
  "osmosis/0": {
   title: "Comparing water potentials",
   alt: "A number line from minus 600 to zero kilopascals places minus 200 to the right of minus 600. Minus 200 is higher because it is closer to zero.",
   caption: "Read towards zero to find the higher water potential. Keep the negative sign when comparing values.",
   art: `<text x="150" y="30" text-anchor="middle">Water potential / kPa</text><path d="M30 108h240m-8-6 8 6-8 6M48 97v22m135-22v22m67-22v22" stroke="#344958" stroke-width="3" fill="none"/><text x="48" y="147" text-anchor="middle">−600</text><text x="183" y="147" text-anchor="middle">−200</text><text x="250" y="147" text-anchor="middle">0</text><path d="M57 180h83m-8-6 8 6-8 6" stroke="#32776d" stroke-width="3" fill="none"/><text x="150" y="220" text-anchor="middle">Increasing water potential</text><text x="150" y="252" text-anchor="middle">−200 kPa is higher than −600 kPa</text>`
  },
  "osmosis/1": {
   title: "Net water movement across a membrane",
   alt: "A cell at minus 600 kilopascals is surrounded by solution at minus 200 kilopascals. Water crosses the partially permeable membrane in both directions, but net movement is into the cell, from higher to lower water potential.",
   caption: "Compare the solution and cell values: water crosses both ways, but net movement is into the cell. The arrows show direction, not measured rates.",
   art: `<text x="150" y="25" text-anchor="middle">Solution · −200 kPa</text><text x="150" y="46" text-anchor="middle">Higher water potential</text><ellipse cx="150" cy="155" rx="103" ry="66" fill="#e4f1ee" stroke="#32776d" stroke-width="3"/><text x="150" y="150" text-anchor="middle">Cell · −600 kPa</text><text x="150" y="173" text-anchor="middle">Lower water potential</text><path d="M95 72v48m-6-7 6 7 6-7" stroke="#32776d" stroke-width="4" fill="none"/><path d="M204 121V80m-6 7 6-7 6 7" stroke="#a76125" stroke-width="2" fill="none"/><text x="150" y="246" text-anchor="middle">Partially permeable membrane</text><path d="M150 230v-9" stroke="#344958" stroke-width="2"/><text x="150" y="274" text-anchor="middle">Net movement into cell</text>`
  },
  "pressures/0": {
   title: "Pressure and a one-way valve",
   alt: "An idealised one-way valve connects an upstream chamber to a downstream chamber. When upstream pressure exceeds downstream pressure the valve opens and blood can flow forward. When downstream pressure exceeds upstream pressure the valve closes, preventing backflow.",
   caption: "Compare pressure on both sides of the valve. A forward pressure difference opens it; a reverse difference closes it. The chambers and valve are schematic.",
   art: `<text x="150" y="24" text-anchor="middle">Upstream pressure higher</text><path d="M28 61h244M28 111h244" stroke="#537a94" stroke-width="3"/><path d="M130 61l22 15M130 111l22-15" stroke="#a76125" stroke-width="5"/><path d="M62 86h155m-9-6 9 6-9 6" stroke="#32776d" stroke-width="3" fill="none"/><text x="150" y="140" text-anchor="middle">Valve open · forward flow</text><path d="M20 153h260" stroke="#d6e1de" stroke-width="2"/><text x="150" y="180" text-anchor="middle">Downstream pressure higher</text><path d="M28 201h244M28 251h244" stroke="#537a94" stroke-width="3"/><path d="M145 201l7 25-7 25" stroke="#a76125" stroke-width="5" fill="none"/><text x="150" y="278" text-anchor="middle">Valve closed · backflow limited</text>`
  },
  "dihybrid/0": {
   title: "Two heterozygous parents",
   alt: "Each parent has two homologous pairs of chromosomes. The first pair carries A and a at the same locus; the other carries B and b. Both parents therefore have genotype AaBb. The genes are unlinked in this example.",
   caption: "Locate the two alleles at each locus. Both parents have the same genotype; the two loci are on different chromosome pairs in this example.",
   art: `<text x="150" y="27" text-anchor="middle">Each parent: AaBb</text><path d="M60 76v118M103 76v118M196 76v118M239 76v118" stroke="#537a94" stroke-width="7" stroke-linecap="round"/><path d="M49 119h21M92 119h21M185 119h21M228 119h21" stroke="#a76125" stroke-width="4"/><text x="60" y="67" text-anchor="middle">A</text><text x="103" y="67" text-anchor="middle">a</text><text x="196" y="67" text-anchor="middle">B</text><text x="239" y="67" text-anchor="middle">b</text><text x="81" y="225" text-anchor="middle">One locus</text><text x="218" y="225" text-anchor="middle">Other locus</text><text x="150" y="265" text-anchor="middle">Parent × parent: AaBb × AaBb</text>`
  },
  "dihybrid/1": {
   title: "One allele at each locus",
   alt: "Four possible gametes from each AaBb parent are shown: AB, Ab, aB and ab. Each has one allele from the A locus and one from the B locus. For unlinked loci with normal segregation, these gametes are equally likely.",
   caption: "Compare the four gametes. Each receives one allele at each locus; equal frequencies here assume unlinked loci and normal segregation.",
   art: `<text x="150" y="27" text-anchor="middle">Possible gametes from AaBb</text><g fill="#f2f8f6" stroke="#32776d" stroke-width="2"><circle cx="75" cy="91" r="45"/><circle cx="225" cy="91" r="45"/><circle cx="75" cy="208" r="45"/><circle cx="225" cy="208" r="45"/></g><g stroke="#537a94" stroke-width="5" stroke-linecap="round"><path d="M63 76v33M87 76v33M213 76v33M237 76v33M63 193v33M87 193v33M213 193v33M237 193v33"/></g><g text-anchor="middle"><text x="63" y="71">A</text><text x="87" y="71">B</text><text x="213" y="71">A</text><text x="237" y="71">b</text><text x="63" y="188">a</text><text x="87" y="188">B</text><text x="213" y="188">a</text><text x="237" y="188">b</text><text x="150" y="280">Four equally likely combinations</text></g>`
  },
  "hardy/0": {
   h: 170,
   title: "Letters for allele frequencies",
   alt: "A gene pool of 7 A and 3 a. The letter p stands for the frequency of the dominant allele A. The letter q stands for the frequency of the recessive allele a. p plus q equals 1.",
   caption: "p and q are just names for the two allele frequencies.",
   art: `<rect x="14" y="10" width="272" height="42" rx="10" fill="#fff" stroke="#80938d" stroke-width="2" stroke-dasharray="5 4"/><circle cx="33" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="33" y="36" text-anchor="middle">A</text><circle cx="59" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="59" y="36" text-anchor="middle">A</text><circle cx="85" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="85" y="36" text-anchor="middle">A</text><circle cx="111" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="111" y="36" text-anchor="middle">A</text><circle cx="137" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="137" y="36" text-anchor="middle">A</text><circle cx="163" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="163" y="36" text-anchor="middle">A</text><circle cx="189" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="189" y="36" text-anchor="middle">A</text><circle cx="215" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="215" y="36" text-anchor="middle">a</text><circle cx="241" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="241" y="36" text-anchor="middle">a</text><circle cx="267" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="267" y="36" text-anchor="middle">a</text><text x="150" y="84" text-anchor="middle">p = frequency of A (dominant)</text><text x="150" y="112" text-anchor="middle">q = frequency of a (recessive)</text><text x="150" y="148" text-anchor="middle" font-weight="700">p + q = 1</text>`
  },
  "hardy/1": {
   h: 214,
   title: "Two equations",
   alt: "Two boxes. The first, labelled alleles, shows p plus q equals 1. The second, labelled genotypes, shows p squared plus 2pq plus q squared equals 1.",
   caption: "",
   art: `<rect x="10" y="14" width="280" height="86" rx="10" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="150" y="42" text-anchor="middle" font-size="14">Alleles</text><text x="150" y="78" text-anchor="middle" font-weight="700">p + q = 1</text><rect x="10" y="118" width="280" height="86" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="146" text-anchor="middle" font-size="14">Genotypes</text><text x="150" y="182" text-anchor="middle" font-weight="700">p² + 2pq + q² = 1</text>`
  },
  "hardy/2": {
   h: 130,
   title: "From q to p",
   alt: "p plus q equals 1. q equals 0.3. p equals 1 minus 0.3, left for you to work out.",
   caption: "The two allele frequencies always add to 1.",
   art: `<text x="150" y="32" text-anchor="middle">p + q = 1</text><text x="150" y="66" text-anchor="middle">q = 0.3</text><text x="150" y="104" text-anchor="middle" font-weight="700">p = 1 − 0.3 = ?</text>`
  },
  "hardy/3": {
   h: 168,
   title: "Each genotype has its own term",
   alt: "Three rows. AA, homozygous dominant, has frequency p squared. Aa, heterozygous, has frequency 2pq. aa, homozygous recessive, has frequency q squared.",
   caption: "Each term is the frequency (share) of one genotype in the population.",
   art: `<rect x="6" y="10" width="288" height="44" rx="9" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="34" y="38" text-anchor="middle" font-weight="700">AA</text><text x="150" y="38" text-anchor="middle" font-size="14">homozygous dominant</text><text x="262" y="38" text-anchor="middle" font-weight="700">p²</text><rect x="6" y="62" width="288" height="44" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="34" y="90" text-anchor="middle" font-weight="700">Aa</text><text x="150" y="90" text-anchor="middle" font-size="14">heterozygous</text><text x="262" y="90" text-anchor="middle" font-weight="700">2pq</text><rect x="6" y="114" width="288" height="44" rx="9" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="34" y="142" text-anchor="middle" font-weight="700">aa</text><text x="150" y="142" text-anchor="middle" font-size="14">homozygous recessive</text><text x="262" y="142" text-anchor="middle" font-weight="700">q²</text>`
  },
  "hardy/4": {
   h: 170,
   title: "Putting numbers into the terms",
   alt: "With p equal to 0.7 and q equal to 0.3: AA is p squared, 0.7 times 0.7, which is 0.49. Aa is 2pq, 2 times 0.7 times 0.3, left for you to work out. aa is q squared, 0.3 times 0.3, which is 0.09.",
   caption: "Squaring means multiplying a number by itself. Don't forget the 2 in 2pq.",
   art: `<text x="150" y="24" text-anchor="middle" font-weight="700">p = 0.7,  q = 0.3</text><text x="30" y="66" text-anchor="middle" font-weight="700">AA</text><text x="82" y="66" text-anchor="middle">p²</text><text x="180" y="66" text-anchor="middle" font-size="15">0.7 × 0.7</text><text x="266" y="66" text-anchor="middle" font-size="15">= 0.49</text><text x="30" y="110" text-anchor="middle" font-weight="700">Aa</text><text x="82" y="110" text-anchor="middle">2pq</text><text x="180" y="110" text-anchor="middle" font-size="15">2 × 0.7 × 0.3</text><text x="266" y="110" text-anchor="middle" font-size="15">= ?</text><text x="30" y="154" text-anchor="middle" font-weight="700">aa</text><text x="82" y="154" text-anchor="middle">q²</text><text x="180" y="154" text-anchor="middle" font-size="15">0.3 × 0.3</text><text x="266" y="154" text-anchor="middle" font-size="15">= 0.09</text>`
  },
  "hardy/5": {
   h: 136,
   title: "The genotypes add up to 1",
   alt: "AA plus Aa plus aa is everyone in the population, so p squared plus 2pq plus q squared equals 1. 0.49 plus an unknown plus 0.09 equals 1.",
   caption: "Every individual is AA, Aa or aa.",
   art: `<text x="150" y="30" text-anchor="middle">AA + Aa + aa = everyone</text><text x="150" y="70" text-anchor="middle" font-weight="700">p² + 2pq + q² = 1</text><text x="150" y="116" text-anchor="middle">0.49 + ? + 0.09 = 1</text>`
  },
  "hardy/6": {
   h: 184,
   title: "Allele or genotype?",
   alt: "Two boxes. Allele frequencies are p and q. Genotype frequencies are p squared, 2pq and q squared.",
   caption: "A squared term or a 2pq is always about genotypes (individuals), not alleles.",
   art: `<rect x="10" y="14" width="130" height="156" rx="10" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="75" y="40" text-anchor="middle" font-weight="700">Allele</text><text x="75" y="62" text-anchor="middle" font-size="13">frequencies</text><text x="75" y="106" text-anchor="middle">p</text><text x="75" y="138" text-anchor="middle">q</text><rect x="160" y="14" width="130" height="156" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="225" y="40" text-anchor="middle" font-weight="700">Genotype</text><text x="225" y="62" text-anchor="middle" font-size="13">frequencies</text><text x="225" y="98" text-anchor="middle">p²</text><text x="225" y="126" text-anchor="middle">2pq</text><text x="225" y="154" text-anchor="middle">q²</text>`
  },
  "hardy/7": {
   h: 198,
   title: "Who shows the recessive phenotype?",
   alt: "Three boxes. AA has the dominant phenotype and frequency p squared. Aa has the dominant phenotype and frequency 2pq. aa has the recessive phenotype and frequency q squared. 9% of the population show the recessive phenotype.",
   caption: "Change 9% to a decimal: 0.09.",
   art: `<text x="150" y="18" text-anchor="middle" font-size="14">Phenotype shown by each genotype</text><rect x="6" y="28" width="90" height="98" rx="9" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="51" y="54" text-anchor="middle" font-weight="700">AA</text><text x="51" y="84" text-anchor="middle">dominant</text><text x="51" y="113" text-anchor="middle">p²</text><rect x="105" y="28" width="90" height="98" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="54" text-anchor="middle" font-weight="700">Aa</text><text x="150" y="84" text-anchor="middle">dominant</text><text x="150" y="113" text-anchor="middle">2pq</text><rect x="204" y="28" width="90" height="98" rx="9" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="249" y="54" text-anchor="middle" font-weight="700">aa</text><text x="249" y="84" text-anchor="middle">recessive</text><text x="249" y="113" text-anchor="middle">q²</text><text x="150" y="156" text-anchor="middle">9% show the recessive phenotype</text><text x="150" y="184" text-anchor="middle" font-weight="700">Which term equals 0.09?</text>`
  },
  "hardy/8": {
   h: 160,
   title: "From q² to q",
   alt: "q squared equals 0.09. q equals the square root of 0.09, left for you to work out. The square root is the number that gives 0.09 when multiplied by itself.",
   caption: "",
   art: `<text x="150" y="34" text-anchor="middle">q² = 0.09</text><path d="M150 48L150 82M146.2 75.0L150 82L153.8 75.0" stroke="#344958" stroke-width="2.5" fill="none"/><text x="178" y="70" text-anchor="start" font-size="14">square root</text><text x="150" y="114" text-anchor="middle" font-weight="700">q = √0.09 = ?</text><text x="150" y="146" text-anchor="middle" font-size="14">? × ? = 0.09</text>`
  },
  "hardy/9": {
   h: 170,
   title: "Carriers",
   alt: "Carriers are heterozygous, genotype Aa, with frequency 2pq. 2pq equals 2 times 0.7 times 0.3, left for you to work out.",
   caption: "",
   art: `<rect x="70" y="14" width="160" height="58" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="38" text-anchor="middle" font-weight="700">Carriers: Aa</text><text x="150" y="60" text-anchor="middle" font-size="14">frequency 2pq</text><text x="150" y="106" text-anchor="middle" font-weight="700">2pq = 2 × 0.7 × 0.3 = ?</text><text x="150" y="146" text-anchor="middle" font-size="14">p = 0.7, q = 0.3</text>`
  },
  "hardy/10": {
   h: 150,
   title: "From a frequency to a number",
   alt: "The frequency of carriers is 0.42. The population is 500 people. The number of carriers is 0.42 times 500, left for you to work out.",
   caption: "Multiply by the population size only when the question asks how many individuals.",
   art: `<text x="150" y="32" text-anchor="middle">Frequency of carriers = 0.42</text><text x="150" y="64" text-anchor="middle">Population = 500</text><text x="150" y="110" text-anchor="middle" font-weight="700">Number = 0.42 × 500 = ?</text>`
  }
 };
 window.ALevelGuidedFigures = {render(family,index) {
  const f=figures[family+"/"+index]; if(!f)return "";
  return `<figure class="kc-visual"><div class="kc-visual-heading"><strong>${f.title}</strong></div><div class="kc-visual-art kc-visual-art-compact"><svg viewBox="0 0 300 ${f.h||290}" role="img" aria-label="${f.alt}" xmlns="http://www.w3.org/2000/svg" style="font:16px system-ui,sans-serif;fill:#233e4c${["osmosis", "dihybrid", "hardy"].includes(family) || (family === "pressures" && index === 0) ? ";max-width:320px;margin:auto" : ""}">${f.art}</svg></div>${f.caption ? `<figcaption>${f.caption}</figcaption>` : ""}</figure>`;
 }};
})();
