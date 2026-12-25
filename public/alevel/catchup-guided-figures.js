/* Original worked representations for water potential and allele frequencies. */
(function () {
 "use strict";
 const crossTable = cfg => (typeof window !== "undefined" && window.ALevelCross) ? window.ALevelCross.table(cfg) : "";
 // Allele letters in the same colours as the builder: R/r teal and orange, Y/y blue and raspberry.
 const alleles = text => [...text].map(c => `<span class="gen-${c === c.toUpperCase() ? "d" : "r"}${"Rr".includes(c) ? 1 : 2}">${c}</span>`).join("");
 const svgAlleles = text => [...text].map(c => `<tspan fill="${{ R: "#0b6b5f", r: "#b0461a", Y: "#2a5aa6", y: "#a3264f" }[c]}">${c}</tspan>`).join("");
 const dihybridGametes = ["RY", "Ry", "rY", "ry"];
 const dihybridGenotypes = [
  ["RRYY", "RRYy", "RrYY", "RrYy"],
  ["RRYy", "RRyy", "RrYy", "Rryy"],
  ["RrYY", "RrYy", "rrYY", "rrYy"],
  ["RrYy", "Rryy", "rrYy", "rryy"]
 ];
 const dihybridTable = `<details><summary>Read the genotype table</summary><table style="width:100%;table-layout:fixed;border-collapse:collapse;font:14px system-ui,sans-serif;color:#233e4c;background:#fff"><caption>RrYy × RrYy: one gamete from each parent</caption><thead><tr><td style="width:14%"></td>${dihybridGametes.map(g=>`<th scope="col" style="padding:4px 2px;border:1px solid #6d8680">${alleles(g)}</th>`).join("")}</tr></thead><tbody>${dihybridGenotypes.map((row,i)=>`<tr><th scope="row" style="padding:4px 2px;border:1px solid #6d8680">${alleles(dihybridGametes[i])}</th>${row.map(g=>`<td style="padding:4px 2px;border:1px solid #6d8680;text-align:center">${alleles(g)}</td>`).join("")}</tr>`).join("")}</tbody></table></details>`;
 const numTable = (caption, head, rows, total) => `<table class="num-table"><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>${total ? `<tfoot><tr><th scope="row">${total[0]}</th>${total.slice(1).map(c => `<td>${c}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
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
   caption: "Compare the solution and cell values: water crosses both ways, but net movement is into the cell. There are more arrows into the cell than out.",
   art: `<text x="150" y="25" text-anchor="middle">Solution · −200 kPa</text><text x="150" y="46" text-anchor="middle">Higher water potential</text><ellipse cx="150" cy="155" rx="103" ry="66" fill="#e4f1ee" stroke="#32776d" stroke-width="3"/><text x="150" y="150" text-anchor="middle">Cell · −600 kPa</text><text x="150" y="173" text-anchor="middle">Lower water potential</text><path d="M84.0 62.0Q77.6 65.7 84.0 69.4Q90.4 73.1 84.0 76.8Q77.6 80.4 84.0 84.1Q90.4 87.8 84.0 91.5Q77.6 95.2 84.0 98.9Q90.4 102.6 84.0 106.2Q77.6 109.9 84.0 113.6Q90.4 117.3 84.0 121.0" fill="none" stroke="#1f6fb5" stroke-width="2.6"/><path d="M84.0 130.0L78.5 121.0L89.5 121.0Z" fill="#1f6fb5"/><path d="M104.0 62.0Q97.6 65.7 104.0 69.4Q110.4 73.1 104.0 76.8Q97.6 80.4 104.0 84.1Q110.4 87.8 104.0 91.5Q97.6 95.2 104.0 98.9Q110.4 102.6 104.0 106.2Q97.6 109.9 104.0 113.6Q110.4 117.3 104.0 121.0" fill="none" stroke="#1f6fb5" stroke-width="2.6"/><path d="M104.0 130.0L98.5 121.0L109.5 121.0Z" fill="#1f6fb5"/><path d="M124.0 62.0Q117.6 65.7 124.0 69.4Q130.4 73.1 124.0 76.8Q117.6 80.4 124.0 84.1Q130.4 87.8 124.0 91.5Q117.6 95.2 124.0 98.9Q130.4 102.6 124.0 106.2Q117.6 109.9 124.0 113.6Q130.4 117.3 124.0 121.0" fill="none" stroke="#1f6fb5" stroke-width="2.6"/><path d="M124.0 130.0L118.5 121.0L129.5 121.0Z" fill="#1f6fb5"/><path d="M204.0 128.0Q210.4 124.4 204.0 120.9Q197.6 117.3 204.0 113.8Q210.4 110.2 204.0 106.6Q197.6 103.1 204.0 99.5Q210.4 95.9 204.0 92.4Q197.6 88.8 204.0 85.2Q210.4 81.7 204.0 78.1Q197.6 74.6 204.0 71.0" fill="none" stroke="#1f6fb5" stroke-width="2.6"/><path d="M204.0 62.0L209.5 71.0L198.5 71.0Z" fill="#1f6fb5"/><text x="150" y="246" text-anchor="middle">Partially permeable membrane</text><path d="M150 230v-9" stroke="#344958" stroke-width="2"/><text x="150" y="274" text-anchor="middle">Net movement into cell</text>`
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
  // BEGIN step-lesson figures (generated)
  "dihy/0": {
   h: 262,
   title: "Two genes on two chromosome pairs",
   alt: "Two pairs of homologous chromosomes. The first pair carries the seed-shape gene, with allele R on one chromosome and r on the other. The second pair carries the seed-colour gene, with Y on one and y on the other. The genotype is RrYy.",
   caption: "Each gene has two alleles, so a dihybrid genotype has four letters.",
   art: `<text x="150" y="22" text-anchor="middle">Genotype <tspan fill="#0b6b5f">R</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#a3264f">y</tspan></text><rect x="41" y="40" width="18" height="130" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="41" y="75" width="18" height="10" fill="#0b6b5f"/><text x="72" y="86" text-anchor="start" font-weight="700"><tspan fill="#0b6b5f">R</tspan></text><rect x="107" y="40" width="18" height="130" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="107" y="75" width="18" height="10" fill="#b0461a"/><text x="138" y="86" text-anchor="start" font-weight="700"><tspan fill="#b0461a">r</tspan></text><rect x="181" y="40" width="18" height="130" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="181" y="115" width="18" height="10" fill="#2a5aa6"/><text x="212" y="126" text-anchor="start" font-weight="700"><tspan fill="#2a5aa6">Y</tspan></text><rect x="247" y="40" width="18" height="130" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="247" y="115" width="18" height="10" fill="#a3264f"/><text x="278" y="126" text-anchor="start" font-weight="700"><tspan fill="#a3264f">y</tspan></text><text x="85" y="200" text-anchor="middle">Seed shape</text><text x="225" y="200" text-anchor="middle">Seed colour</text><text x="150" y="228" text-anchor="middle"><tspan fill="#0b6b5f">R</tspan> round, <tspan fill="#b0461a">r</tspan> wrinkled</text><text x="150" y="252" text-anchor="middle"><tspan fill="#2a5aa6">Y</tspan> yellow, <tspan fill="#a3264f">y</tspan> green</text>`
  },
  "dihy/1": {
   h: 200,
   title: "One allele of each gene in each gamete",
   alt: "A parent with genotype RrYy makes gametes that each carry one allele of the shape gene and one of the colour gene: RY, Ry, rY and ry.",
   caption: "",
   art: `<text x="150" y="24" text-anchor="middle" font-weight="700">Parent <tspan fill="#0b6b5f">R</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#a3264f">y</tspan></text><path d="M150 36L150 62M146.2 55.0L150 62L153.8 55.0" stroke="#344958" stroke-width="2.5" fill="none"/><text x="150" y="86" text-anchor="middle">Each gamete gets one of <tspan fill="#0b6b5f">R</tspan> or <tspan fill="#b0461a">r</tspan></text><text x="150" y="110" text-anchor="middle">and one of <tspan fill="#2a5aa6">Y</tspan> or <tspan fill="#a3264f">y</tspan></text><rect x="17.0" y="144" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="42" y="166" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><rect x="89.0" y="144" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="114" y="166" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><rect x="161.0" y="144" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="186" y="166" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><rect x="233.0" y="144" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="258" y="166" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text>`
  },
  "dihy/2": {
   h: 284,
   title: "Independent assortment",
   alt: "Two ways the two chromosome pairs can line up either side of the equator in meiosis I. If R and Y are on the same side, the gametes are RY and ry. If R and y are on the same side, the gametes are Ry and rY. Both arrangements are equally likely, so each of the four gamete types has a chance of one quarter. Each bar represents a duplicated chromosome; crossing over is omitted.",
   caption: "Each bar represents one duplicated chromosome. Each row shows possible gamete types; crossing over is omitted.",
   art: `<text x="150" y="22" text-anchor="middle">Two ways to line up at meiosis I</text><rect x="16" y="58" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="16" y="75" width="16" height="10" fill="#0b6b5f"/><text x="24" y="52" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan></text><rect x="44" y="58" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="44" y="75" width="16" height="10" fill="#2a5aa6"/><text x="52" y="52" text-anchor="middle" font-weight="700"><tspan fill="#2a5aa6">Y</tspan></text><path d="M80 34V110" stroke="#80938d" stroke-width="2" stroke-dasharray="4 4"/><rect x="100" y="58" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="100" y="75" width="16" height="10" fill="#b0461a"/><text x="108" y="52" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan></text><rect x="128" y="58" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="128" y="75" width="16" height="10" fill="#a3264f"/><text x="136" y="52" text-anchor="middle" font-weight="700"><tspan fill="#a3264f">y</tspan></text><path d="M154 80L182 80M175.0 83.8L182 80L175.0 76.2" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="189.0" y="64" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="214" y="86" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><rect x="243.0" y="64" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="268" y="86" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><rect x="16" y="162" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="16" y="179" width="16" height="10" fill="#0b6b5f"/><text x="24" y="156" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan></text><rect x="44" y="162" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="44" y="179" width="16" height="10" fill="#a3264f"/><text x="52" y="156" text-anchor="middle" font-weight="700"><tspan fill="#a3264f">y</tspan></text><path d="M80 138V214" stroke="#80938d" stroke-width="2" stroke-dasharray="4 4"/><rect x="100" y="162" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="100" y="179" width="16" height="10" fill="#b0461a"/><text x="108" y="156" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan></text><rect x="128" y="162" width="16" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="128" y="179" width="16" height="10" fill="#2a5aa6"/><text x="136" y="156" text-anchor="middle" font-weight="700"><tspan fill="#2a5aa6">Y</tspan></text><path d="M154 184L182 184M175.0 187.8L182 184L175.0 180.2" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="189.0" y="168" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="214" y="190" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><rect x="243.0" y="168" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="268" y="190" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text x="150" y="272" text-anchor="middle" font-weight="700">Each gamete type: ¼</text>`
  },
  "dihy/3": {
   h: 292,
   title: "A 4 × 4 Punnett square",
   alt: "A Punnett square with the four gametes of one RrYy parent across the top and the four gametes of the other down the side. The first box, RY with RY, is RRYY. The other boxes are left blank. There are 16 boxes.",
   caption: "Each box is one gamete from each parent.",
   art: `<text style="font-size:18px" x="86" y="30" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="30" y="70" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="138" y="30" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="30" y="122" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="190" y="30" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="30" y="174" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="242" y="30" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="30" y="226" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><rect x="60" y="44" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><text style="font-size:18px" x="86" y="76" text-anchor="middle"><tspan fill="#0b6b5f">R</tspan><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#2a5aa6">Y</tspan></text><rect x="112" y="44" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="164" y="44" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="216" y="44" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="60" y="96" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="112" y="96" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="164" y="96" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="216" y="96" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="60" y="148" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="112" y="148" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="164" y="148" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="216" y="148" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="60" y="200" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="112" y="200" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="164" y="200" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><rect x="216" y="200" width="52" height="52" fill="#fff" stroke="#6d8680" stroke-width="1.5"/><text style="font-size:18px" x="165" y="282" text-anchor="middle" font-weight="700">4 × 4 = 16 boxes</text>`
  },
  "dihy/4": {
   h: 372,
   title: "Grouping the 16 boxes by phenotype",
   alt: "A completed Punnett square shows the offspring genotype in every cell, formed from its row and column gametes RY, Ry, rY and ry. The cells are coloured by phenotype. 9 boxes are round and yellow, 3 are round and green, 3 are wrinkled and yellow and 1 is wrinkled and green.",
   table: dihybridTable,
   caption: "With complete dominance this gives a 9 : 3 : 3 : 1 phenotype ratio.",
   art: `<text style="font-size:18px" x="86" y="30" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="30" y="70" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="138" y="30" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="30" y="122" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="190" y="30" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="30" y="174" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text style="font-size:18px" x="242" y="30" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text style="font-size:18px" x="30" y="226" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><rect x="60" y="44" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="112" y="44" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="164" y="44" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="216" y="44" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="60" y="96" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="112" y="96" width="52" height="52" fill="#e4f1ee" stroke="#32776d" stroke-width="1.5"/><rect x="164" y="96" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="216" y="96" width="52" height="52" fill="#e4f1ee" stroke="#32776d" stroke-width="1.5"/><rect x="60" y="148" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="112" y="148" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="164" y="148" width="52" height="52" fill="#f8efe1" stroke="#a76125" stroke-width="1.5"/><rect x="216" y="148" width="52" height="52" fill="#f8efe1" stroke="#a76125" stroke-width="1.5"/><rect x="60" y="200" width="52" height="52" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><rect x="112" y="200" width="52" height="52" fill="#e4f1ee" stroke="#32776d" stroke-width="1.5"/><rect x="164" y="200" width="52" height="52" fill="#f8efe1" stroke="#a76125" stroke-width="1.5"/><rect x="216" y="200" width="52" height="52" fill="#edf1f6" stroke="#537a94" stroke-width="1.5"/>${dihybridGenotypes.flatMap((row,i)=>row.map((g,j)=>`<text style="font-size:18px" x="${86+j*52}" y="${76+i*52}" text-anchor="middle">${svgAlleles(g)}</text>`)).join("")}<rect x="40" y="258" width="18" height="18" fill="#fff3c4" stroke="#a08300" stroke-width="1.5"/><text style="font-size:18px" x="66" y="272" text-anchor="start">round yellow 9</text><rect x="40" y="284" width="18" height="18" fill="#e4f1ee" stroke="#32776d" stroke-width="1.5"/><text style="font-size:18px" x="66" y="298" text-anchor="start">round green 3</text><rect x="40" y="310" width="18" height="18" fill="#f8efe1" stroke="#a76125" stroke-width="1.5"/><text style="font-size:18px" x="66" y="324" text-anchor="start">wrinkled yellow 3</text><rect x="40" y="336" width="18" height="18" fill="#edf1f6" stroke="#537a94" stroke-width="1.5"/><text style="font-size:18px" x="66" y="350" text-anchor="start">wrinkled green 1</text>`
  },
  "dihy/5": {
   h: 284,
   title: "A dihybrid test cross",
   alt: "Each of the four gametes from the RrYy parent joins an ry gamete from the rryy parent. The offspring are RrYy round yellow, Rryy round green, rrYy wrinkled yellow and rryy wrinkled green, in a 1 to 1 to 1 to 1 ratio.",
   caption: "rryy makes only ry gametes, so each offspring shows which gamete came from the other parent.",
   art: `<text x="40" y="18" text-anchor="middle"><tspan fill="#0b6b5f">R</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#a3264f">y</tspan></text><text x="40" y="37" text-anchor="middle">gametes</text><text x="118" y="18" text-anchor="middle"><tspan fill="#b0461a">r</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan><tspan fill="#a3264f">y</tspan></text><text x="118" y="37" text-anchor="middle">gamete</text><text x="176" y="28" text-anchor="start">Offspring</text><g transform="translate(0 20)"><rect x="15.0" y="42" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="40" y="64" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#2a5aa6">Y</tspan></text><text x="84" y="64" text-anchor="middle">+</text><rect x="93.0" y="42" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="118" y="64" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text x="152" y="64" text-anchor="start">→</text><text x="176" y="56" text-anchor="start" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#a3264f">y</tspan></text><text x="176" y="76" text-anchor="start">round yellow</text><rect x="15.0" y="88" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="40" y="110" text-anchor="middle" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#a3264f">y</tspan></text><text x="84" y="110" text-anchor="middle">+</text><rect x="93.0" y="88" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="118" y="110" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text x="152" y="110" text-anchor="start">→</text><text x="176" y="102" text-anchor="start" font-weight="700"><tspan fill="#0b6b5f">R</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan><tspan fill="#a3264f">y</tspan></text><text x="176" y="122" text-anchor="start">round green</text><rect x="15.0" y="134" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="40" y="156" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan></text><text x="84" y="156" text-anchor="middle">+</text><rect x="93.0" y="134" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="118" y="156" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text x="152" y="156" text-anchor="start">→</text><text x="176" y="148" text-anchor="start" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#2a5aa6">Y</tspan><tspan fill="#a3264f">y</tspan></text><text x="176" y="168" text-anchor="start">wrinkled yellow</text><rect x="15.0" y="180" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="40" y="202" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text x="84" y="202" text-anchor="middle">+</text><rect x="93.0" y="180" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="118" y="202" text-anchor="middle" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan></text><text x="152" y="202" text-anchor="start">→</text><text x="176" y="194" text-anchor="start" font-weight="700"><tspan fill="#b0461a">r</tspan><tspan fill="#b0461a">r</tspan><tspan fill="#a3264f">y</tspan><tspan fill="#a3264f">y</tspan></text><text x="176" y="214" text-anchor="start">wrinkled green</text><text x="150" y="252" text-anchor="middle" font-weight="700">1 : 1 : 1 : 1</text></g>`
  },
  "link/0": {
   h: 234,
   title: "Two linked genes",
   alt: "One pair of homologous chromosomes. Both genes are on the same chromosome. One chromosome carries A and B; the other carries a and b. The genotype is AaBb.",
   caption: "Linked genes are on the same chromosome, so their alleles tend to be inherited together.",
   art: `<text style="font-size:18px" x="150" y="22" text-anchor="middle">A homologous pair</text><rect x="106" y="40" width="18" height="150" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="106" y="75" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="137" y="86" text-anchor="start" font-weight="700">A</text><rect x="106" y="140" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="137" y="151" text-anchor="start" font-weight="700">B</text><rect x="176" y="40" width="18" height="150" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="176" y="75" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="207" y="86" text-anchor="start" font-weight="700">a</text><rect x="176" y="140" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="207" y="151" text-anchor="start" font-weight="700">b</text><text style="font-size:18px" x="150" y="222" text-anchor="middle" font-weight="700">Genotype AaBb</text>`
  },
  "link/1": {
   h: 282,
   title: "Non-recombinant gametes",
   alt: "Without crossing over between the two genes, the chromosome with A and B goes into one gamete and the chromosome with a and b into another, giving the non-recombinant gametes AB and ab.",
   caption: "",
   art: `<text style="font-size:18px" x="150" y="22" text-anchor="middle">Parent AaBb</text><rect x="76" y="36" width="18" height="110" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="76" y="61" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="107" y="72" text-anchor="start" font-weight="700">A</text><rect x="76" y="111" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="107" y="122" text-anchor="start" font-weight="700">B</text><rect x="206" y="36" width="18" height="110" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="206" y="61" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="237" y="72" text-anchor="start" font-weight="700">a</text><rect x="206" y="111" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="237" y="122" text-anchor="start" font-weight="700">b</text><path d="M85 156L85 184M81.2 177.0L85 184L88.8 177.0" stroke="#344958" stroke-width="2.5" fill="none"/><path d="M215 156L215 184M211.2 177.0L215 184L218.8 177.0" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="60.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="85" y="220" text-anchor="middle" font-weight="700">AB</text><rect x="190.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="215" y="220" text-anchor="middle" font-weight="700">ab</text><text style="font-size:18px" x="150" y="268" text-anchor="middle" font-weight="700">Non-recombinant gametes</text>`
  },
  "link/2": {
   h: 276,
   title: "Crossing over makes recombinants",
   alt: "Two non-sister chromatids exchange sections between A and B; their sister chromatids are omitted. The row lists possible gamete types (non-recombinant AB and ab; dashed recombinant Ab and aB), not their relative frequencies.",
   caption: "Two non-sister chromatids are shown; their sisters are omitted. Below are possible gamete types, not their relative frequencies.",
   art: `<text style="font-size:18px" x="150" y="22" text-anchor="middle">Exchange between the genes</text><rect x="91" y="36" width="18" height="120" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="91" y="59" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="122" y="70" text-anchor="start" font-weight="700">A</text><rect x="91" y="123" width="18" height="10" fill="#32776d"/><text style="font-size:18px" x="122" y="134" text-anchor="start" font-weight="700">B</text><rect x="191" y="36" width="18" height="120" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="191" y="59" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="222" y="70" text-anchor="start" font-weight="700">a</text><rect x="191" y="123" width="18" height="10" fill="#a76125"/><text style="font-size:18px" x="222" y="134" text-anchor="start" font-weight="700">b</text><path d="M108 66 Q150 96 192 126 M108 126 Q150 96 192 66" stroke="#a76125" stroke-width="3" fill="none"/><rect x="15.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="40" y="220" text-anchor="middle" font-weight="700">AB</text><rect x="88.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2" stroke-dasharray="5 4"/><text style="font-size:18px" x="113" y="220" text-anchor="middle" font-weight="700">Ab</text><rect x="162.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2" stroke-dasharray="5 4"/><text style="font-size:18px" x="187" y="220" text-anchor="middle" font-weight="700">aB</text><rect x="235.0" y="198" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="260" y="220" text-anchor="middle" font-weight="700">ab</text><text style="font-size:18px" x="150" y="264" text-anchor="middle" font-weight="700">Dashed: recombinant gametes</text>`
  },
  "link/3": {
   h: 250,
   title: "A test cross with linked genes",
   alt: "Offspring of an AaBb parent crossed with an aabb parent. Offspring from AB gametes (AaBb): 42. From ab gametes (aabb): 40. From recombinant Ab gametes (Aabb): 9. From recombinant aB gametes (aaBb): 9. Total 100.",
   caption: "The aabb parent adds only ab, so each offspring shows which gamete came from the AaBb parent.",
   art: `<text style="font-size:18px" x="44" y="24" text-anchor="middle">Gamete</text><text style="font-size:18px" x="250" y="24" text-anchor="middle">Offspring</text><rect x="10" y="36" width="280" height="36" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><rect x="19.0" y="38" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="44" y="60" text-anchor="middle" font-weight="700">AB</text><text style="font-size:18px" x="150" y="60" text-anchor="middle">non-recombinant</text><text style="font-size:18px" x="262" y="60" text-anchor="middle" font-weight="700">42</text><rect x="10" y="78" width="280" height="36" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><rect x="19.0" y="80" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="44" y="102" text-anchor="middle" font-weight="700">ab</text><text style="font-size:18px" x="150" y="102" text-anchor="middle">non-recombinant</text><text style="font-size:18px" x="262" y="102" text-anchor="middle" font-weight="700">40</text><rect x="10" y="120" width="280" height="36" rx="8" fill="#f8efe1" stroke="#a76125" stroke-width="2" stroke-dasharray="5 4"/><rect x="19.0" y="122" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="44" y="144" text-anchor="middle" font-weight="700">Ab</text><text style="font-size:18px" x="150" y="144" text-anchor="middle">recombinant</text><text style="font-size:18px" x="262" y="144" text-anchor="middle" font-weight="700">9</text><rect x="10" y="162" width="280" height="36" rx="8" fill="#f8efe1" stroke="#a76125" stroke-width="2" stroke-dasharray="5 4"/><rect x="19.0" y="164" width="50" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="44" y="186" text-anchor="middle" font-weight="700">aB</text><text style="font-size:18px" x="150" y="186" text-anchor="middle">recombinant</text><text style="font-size:18px" x="262" y="186" text-anchor="middle" font-weight="700">9</text><text style="font-size:18px" x="150" y="236" text-anchor="middle" font-weight="700">Total 100</text>`
  },
  "link/4": {
   h: 268,
   title: "Linked or unlinked?",
   alt: "A bar chart of the test-cross offspring: 42 AaBb, 40 aabb, 9 Aabb and 9 aaBb. A dashed line at 25 shows what a 1 to 1 to 1 to 1 ratio would give for 100 offspring.",
   caption: "Far more non-recombinant offspring than recombinant offspring suggests the genes are linked.",
   art: `<text style="font-size:18px" x="150" y="24" text-anchor="middle">Number of offspring</text><rect x="40" y="74" width="44" height="126" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="62" y="222" text-anchor="middle" font-weight="700">AaBb</text><text style="font-size:18px" x="62" y="66" text-anchor="middle">42</text><rect x="104" y="80" width="44" height="120" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="126" y="222" text-anchor="middle" font-weight="700">aabb</text><text style="font-size:18px" x="126" y="72" text-anchor="middle">40</text><rect x="168" y="173" width="44" height="27" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text style="font-size:18px" x="190" y="222" text-anchor="middle" font-weight="700">Aabb</text><text style="font-size:18px" x="190" y="165" text-anchor="middle">9</text><rect x="232" y="173" width="44" height="27" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text style="font-size:18px" x="254" y="222" text-anchor="middle" font-weight="700">aaBb</text><text style="font-size:18px" x="254" y="165" text-anchor="middle">9</text><path d="M30 125H290" stroke="#344958" stroke-width="2" stroke-dasharray="6 4"/><text style="font-size:18px" x="150" y="256" text-anchor="middle">Dashed line: 25 each if unlinked</text>`
  },
  "epi/0": {
   h: 266,
   title: "A pathway with two genes",
   alt: "A two-step pathway. A colourless substance is turned into pigment by an enzyme made by gene E. Gene B then decides the colour: B underscore gives black and bb gives brown. An ee animal makes no enzyme and no pigment, so it is white.",
   caption: "",
   art: `<rect x="80" y="10" width="140" height="40" rx="8" fill="#fff" stroke="#80938d" stroke-width="2"/><text style="font-size:18px" x="150" y="36" text-anchor="middle">Colourless</text><path d="M150 52L150 84M146.2 77.0L150 84L153.8 77.0" stroke="#344958" stroke-width="2.5" fill="none"/><text style="font-size:18px" x="160" y="74" text-anchor="start">enzyme from E</text><rect x="80" y="86" width="140" height="40" rx="8" fill="#f1ecf7" stroke="#6b4f8f" stroke-width="2"/><text style="font-size:18px" x="150" y="112" text-anchor="middle">Pigment</text><path d="M150 128V154M78 180V154H222V180M74.2 173L78 180L81.8 173M218.2 173L222 180L225.8 173" stroke="#344958" stroke-width="2.5" fill="none"/><text style="font-size:18px" x="160" y="144" text-anchor="start">gene B</text><rect x="14" y="182" width="128" height="40" rx="8" fill="#e6e6e6" stroke="#344958" stroke-width="2"/><text style="font-size:18px" x="78" y="208" text-anchor="middle">B_ black</text><rect x="158" y="182" width="128" height="40" rx="8" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text style="font-size:18px" x="222" y="208" text-anchor="middle">bb brown</text><text style="font-size:18px" x="150" y="254" text-anchor="middle" font-weight="700">ee: no enzyme, so white</text>`
  },
  "epi/1": {
   h: 156,
   title: "Four genotype classes",
   alt: "Four boxes for the genotype classes of EeBb crossed with EeBb: 9 E_B_, 3 E_bb, 3 eeB_ and 1 eebb. Their colours are left as question marks.",
   caption: "Expected class proportions for the cross EeBb × EeBb, with the two genes unlinked.",
   art: `<text style="font-size:18px" x="150" y="20" text-anchor="middle">EeBb × EeBb</text><rect x="6" y="30" width="68" height="108" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="40" y="58" text-anchor="middle" font-weight="700">9</text><text style="font-size:18px" x="40" y="86" text-anchor="middle">E_B_</text><text style="font-size:18px" x="40" y="118" text-anchor="middle">?</text><rect x="79" y="30" width="68" height="108" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="113" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="113" y="86" text-anchor="middle">E_bb</text><text style="font-size:18px" x="113" y="118" text-anchor="middle">?</text><rect x="152" y="30" width="68" height="108" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="186" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="186" y="86" text-anchor="middle">eeB_</text><text style="font-size:18px" x="186" y="118" text-anchor="middle">?</text><rect x="225" y="30" width="68" height="108" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text style="font-size:18px" x="259" y="58" text-anchor="middle" font-weight="700">1</text><text style="font-size:18px" x="259" y="86" text-anchor="middle">eebb</text><text style="font-size:18px" x="259" y="118" text-anchor="middle">?</text>`
  },
  "epi/2": {
   h: 196,
   title: "Masking changes the ratio",
   alt: "The same four boxes coloured: 9 E_B_ black, 3 E_bb brown, 3 eeB_ white and 1 eebb white. A bracket joins the two white classes: 3 plus 1 is 4.",
   caption: "ee masks gene B: 9 black : 3 brown : 4 white.",
   art: `<text style="font-size:18px" x="150" y="20" text-anchor="middle">EeBb × EeBb</text><rect x="6" y="30" width="68" height="108" rx="8" fill="#e6e6e6" stroke="#344958" stroke-width="2"/><text style="font-size:18px" x="40" y="58" text-anchor="middle" font-weight="700">9</text><text style="font-size:18px" x="40" y="86" text-anchor="middle">E_B_</text><text style="font-size:18px" x="40" y="118" text-anchor="middle">black</text><rect x="79" y="30" width="68" height="108" rx="8" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text style="font-size:18px" x="113" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="113" y="86" text-anchor="middle">E_bb</text><text style="font-size:18px" x="113" y="118" text-anchor="middle">brown</text><rect x="152" y="30" width="68" height="108" rx="8" fill="#fff" stroke="#80938d" stroke-width="2"/><text style="font-size:18px" x="186" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="186" y="86" text-anchor="middle">eeB_</text><text style="font-size:18px" x="186" y="118" text-anchor="middle">white</text><rect x="225" y="30" width="68" height="108" rx="8" fill="#fff" stroke="#80938d" stroke-width="2"/><text style="font-size:18px" x="259" y="58" text-anchor="middle" font-weight="700">1</text><text style="font-size:18px" x="259" y="86" text-anchor="middle">eebb</text><text style="font-size:18px" x="259" y="118" text-anchor="middle">white</text><path d="M152 146 V158 H286 V146" stroke="#344958" stroke-width="2" fill="none"/><text style="font-size:18px" x="219" y="182" text-anchor="middle" font-weight="700">3 + 1 = 4</text>`
  },
  "epi/3": {
   h: 196,
   title: "Dominant epistasis",
   alt: "Four boxes for WwYy crossed with WwYy, where any dominant W gives white: 9 W_Y_ white, 3 W_yy white, 3 wwY_ yellow and 1 wwyy green. A bracket joins the two white classes: 9 plus 3 is 12.",
   caption: "A dominant allele masks the other gene: 12 : 3 : 1.",
   art: `<text style="font-size:18px" x="150" y="20" text-anchor="middle">WwYy × WwYy</text><rect x="6" y="30" width="68" height="108" rx="8" fill="#fff" stroke="#80938d" stroke-width="2"/><text style="font-size:18px" x="40" y="58" text-anchor="middle" font-weight="700">9</text><text style="font-size:18px" x="40" y="86" text-anchor="middle">W_Y_</text><text style="font-size:18px" x="40" y="118" text-anchor="middle">white</text><rect x="79" y="30" width="68" height="108" rx="8" fill="#fff" stroke="#80938d" stroke-width="2"/><text style="font-size:18px" x="113" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="113" y="86" text-anchor="middle">W_yy</text><text style="font-size:18px" x="113" y="118" text-anchor="middle">white</text><rect x="152" y="30" width="68" height="108" rx="8" fill="#fff3c4" stroke="#a08300" stroke-width="2"/><text style="font-size:18px" x="186" y="58" text-anchor="middle" font-weight="700">3</text><text style="font-size:18px" x="186" y="86" text-anchor="middle">wwY_</text><text style="font-size:18px" x="186" y="118" text-anchor="middle">yellow</text><rect x="225" y="30" width="68" height="108" rx="8" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="259" y="58" text-anchor="middle" font-weight="700">1</text><text style="font-size:18px" x="259" y="86" text-anchor="middle">wwyy</text><text style="font-size:18px" x="259" y="118" text-anchor="middle">green</text><path d="M6 146 V158 H147 V146" stroke="#344958" stroke-width="2" fill="none"/><text style="font-size:18px" x="76" y="182" text-anchor="middle" font-weight="700">9 + 3 = 12</text>`
  },
  "chi/0": {
   h: 154,
   title: "Observed and expected",
   alt: "A table of 40 offspring. Tall: observed 28, expected 30. Dwarf: observed 12, expected 10.",
   caption: "Expected counts come from the predicted ratio, here 3 : 1.",
   art: `<text style="font-size:18px" x="50" y="24" text-anchor="middle" font-weight="700"></text><text style="font-size:18px" x="150" y="24" text-anchor="middle" font-weight="700">Observed</text><text style="font-size:18px" x="250" y="24" text-anchor="middle" font-weight="700">Expected</text><path d="M6 36H294" stroke="#c9d3d0"/><text style="font-size:18px" x="50" y="62" text-anchor="middle">Tall</text><text style="font-size:18px" x="150" y="62" text-anchor="middle">28</text><text style="font-size:18px" x="250" y="62" text-anchor="middle">30</text><path d="M6 74H294" stroke="#c9d3d0"/><text style="font-size:18px" x="50" y="100" text-anchor="middle">Dwarf</text><text style="font-size:18px" x="150" y="100" text-anchor="middle">12</text><text style="font-size:18px" x="250" y="100" text-anchor="middle">10</text><text style="font-size:18px" x="150" y="140" text-anchor="middle" font-weight="700">Is the difference due to chance?</text>`
  },
  "chi/1": {
   h: 166,
   title: "Expected counts",
   alt: "A bar split three quarters to one quarter for 40 offspring. 40 times three quarters is 30. 40 times one quarter is 10.",
   caption: "Multiply the total by each fraction of the ratio.",
   art: `<text style="font-size:18px" x="150" y="26" text-anchor="middle">40 offspring, ratio 3 : 1</text><rect x="20" y="44" width="195" height="40" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><rect x="215" y="44" width="65" height="40" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text style="font-size:18px" x="117" y="70" text-anchor="middle">¾</text><text style="font-size:18px" x="247" y="70" text-anchor="middle">¼</text><text style="font-size:18px" x="150" y="120" text-anchor="middle">40 × ¾ = 30</text><text style="font-size:18px" x="150" y="150" text-anchor="middle">40 × ¼ = 10</text>`
  },
  "chi/2": {
   h: 154,
   title: "Calculating χ²",
   alt: "A table. First row: observed 28, expected 30, O minus E squared is 4, divided by E is 0.13. Second row: observed 12, expected 10, O minus E squared is 4, divided by E is left for you. Chi-squared is 0.13 plus the second value.",
   caption: "For each category, work out ⟦(O − E)²|E⟧. Then add.",
   art: `<text style="font-size:18px" x="40" y="24" text-anchor="middle" font-weight="700">O</text><text style="font-size:18px" x="100" y="24" text-anchor="middle" font-weight="700">E</text><text style="font-size:18px" x="175" y="24" text-anchor="middle" font-weight="700">(O−E)²</text><text style="font-size:18px" x="255" y="24" text-anchor="middle" font-weight="700">÷ E</text><path d="M6 36H294" stroke="#c9d3d0"/><text style="font-size:18px" x="40" y="62" text-anchor="middle">28</text><text style="font-size:18px" x="100" y="62" text-anchor="middle">30</text><text style="font-size:18px" x="175" y="62" text-anchor="middle">4</text><text style="font-size:18px" x="255" y="62" text-anchor="middle">0.13</text><path d="M6 74H294" stroke="#c9d3d0"/><text style="font-size:18px" x="40" y="100" text-anchor="middle">12</text><text style="font-size:18px" x="100" y="100" text-anchor="middle">10</text><text style="font-size:18px" x="175" y="100" text-anchor="middle">4</text><text style="font-size:18px" x="255" y="100" text-anchor="middle">?</text><text style="font-size:18px" x="150" y="140" text-anchor="middle" font-weight="700">χ² = 0.13 + ?</text>`
  },
  "chi/3": {
   h: 150,
   title: "Degrees of freedom",
   alt: "Degrees of freedom equal the number of categories minus 1. A 3 to 1 ratio has 2 categories, so 1 degree of freedom. A 9 to 3 to 3 to 1 ratio is left for you.",
   caption: "",
   art: `<text style="font-size:18px" x="150" y="30" text-anchor="middle">Degrees of freedom</text><text style="font-size:18px" x="150" y="58" text-anchor="middle" font-weight="700">= categories − 1</text><text style="font-size:18px" x="150" y="104" text-anchor="middle">3 : 1  →  2 − 1 = 1</text><text style="font-size:18px" x="150" y="136" text-anchor="middle">9 : 3 : 3 : 1  →  ?</text>`
  },
  "chi/4": {
   h: 204,
   title: "Compare with the critical value",
   alt: "A chi-squared number line with 5% critical value 3.84 for 1 degree of freedom: values below are not significant, values above are significant. The calculated value 0.53 is below 3.84, so do not reject the null hypothesis at this threshold; the result does not prove the 3 to 1 ratio.",
   caption: "",
   art: `<rect x="20" y="62" width="160" height="36" fill="#e4f1ee" opacity=".7"/><rect x="180" y="62" width="100" height="36" fill="#f8efe1" opacity=".8"/><path d="M20 80H280" stroke="#344958" stroke-width="3"/><path d="M180 54V106" stroke="#a76125" stroke-width="3"/><text style="font-size:18px" x="180" y="44" text-anchor="middle">3.84</text><circle cx="43" cy="80" r="7" fill="#32776d"/><text style="font-size:18px" x="43" y="128" text-anchor="middle">0.53</text><text style="font-size:18px" x="95" y="154" text-anchor="middle">not significant</text><text style="font-size:18px" x="240" y="154" text-anchor="middle">significant</text><text style="font-size:18px" x="150" y="190" text-anchor="middle">1 degree of freedom, p = 0.05</text>`
  },
  "act/0": {
   h: 244,
   title: "Active transport",
   alt: "A membrane with a carrier protein. Molecules are few on the low-concentration side and many on the high-concentration side. An arrow shows the carrier moving a molecule from low to high concentration, using energy from ATP hydrolysed to ADP and phosphate.",
   caption: "Against the concentration gradient, using a carrier protein and ATP.",
   art: `<text x="150" y="22" text-anchor="middle">Low concentration</text><circle cx="55" cy="66" r="5" fill="#32776d"/><circle cx="219" cy="42" r="5" fill="#32776d"/><circle cx="149" cy="50" r="5" fill="#32776d"/><circle cx="189" cy="64" r="5" fill="#32776d"/><rect x="0" y="84" width="300" height="40" fill="#f8efe1"/><path d="M0 84H300M0 124H300" stroke="#a76125" stroke-width="2"/><rect x="88" y="76" width="44" height="56" rx="12" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><path d="M110 60L110 170M106.2 163.0L110 170L113.8 163.0" stroke="#32776d" stroke-width="3" fill="none"/><circle cx="37" cy="179" r="5" fill="#32776d"/><circle cx="46" cy="182" r="5" fill="#32776d"/><circle cx="64" cy="150" r="5" fill="#32776d"/><circle cx="21" cy="196" r="5" fill="#32776d"/><circle cx="38" cy="160" r="5" fill="#32776d"/><circle cx="90" cy="174" r="5" fill="#32776d"/><circle cx="79" cy="175" r="5" fill="#32776d"/><circle cx="183" cy="152" r="5" fill="#32776d"/><circle cx="205" cy="155" r="5" fill="#32776d"/><circle cx="159" cy="170" r="5" fill="#32776d"/><circle cx="279" cy="194" r="5" fill="#32776d"/><circle cx="257" cy="159" r="5" fill="#32776d"/><circle cx="225" cy="163" r="5" fill="#32776d"/><circle cx="174" cy="152" r="5" fill="#32776d"/><circle cx="180" cy="202" r="5" fill="#32776d"/><circle cx="266" cy="194" r="5" fill="#32776d"/><circle cx="262" cy="158" r="5" fill="#32776d"/><text x="150" y="232" text-anchor="middle">High concentration</text><text x="146" y="111" text-anchor="start">ATP → ADP + Pi</text>`
  },
  "act/1": {
   h: 282,
   title: "Co-transport",
   alt: "A carrier protein in a membrane moves sodium ions and glucose together. Sodium ions move from high to low concentration, down their gradient. Both cross the membrane in the same direction. This carries glucose from low to high concentration, against its gradient.",
   caption: "",
   art: `<text x="150" y="22" text-anchor="middle">One carrier, two substances</text><rect x="0" y="90" width="300" height="40" fill="#f8efe1"/><path d="M0 90H300M0 130H300" stroke="#a76125" stroke-width="2"/><rect x="118" y="80" width="64" height="60" rx="12" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><path d="M132 48L132 186M128.2 179.0L132 186L135.8 179.0" stroke="#537a94" stroke-width="3" fill="none"/><text x="80" y="60" text-anchor="middle">Na⁺</text><text x="80" y="84" text-anchor="middle">high</text><text x="80" y="204" text-anchor="middle">low</text><path d="M168 48L168 186M164.2 179.0L168 186L171.8 179.0" stroke="#a76125" stroke-width="3" fill="none"/><text x="222" y="204" text-anchor="middle">glucose</text><text x="222" y="84" text-anchor="middle">low</text><text x="222" y="180" text-anchor="middle">high</text><text x="150" y="246" text-anchor="middle">Na⁺: down its gradient</text><text x="150" y="270" text-anchor="middle">Glucose: against its gradient</text>`
  },
  "act/2": {
   h: 310,
   title: "Glucose absorption in the ileum",
   alt: "An epithelial cell between the lumen and the blood. 1: on the blood side, the sodium–potassium pump uses ATP to move sodium out and potassium in. 2: on the lumen side, a co-transporter moves sodium and glucose into the cell. 3: on the blood side, glucose leaves by facilitated diffusion. Inside the cell, sodium is low and glucose is high.",
   caption: "glc = glucose.",
   art: `<text x="40" y="22" text-anchor="middle">Lumen</text><text x="150" y="22" text-anchor="middle">Epithelial cell</text><text x="260" y="22" text-anchor="middle">Blood</text><rect x="80" y="34" width="140" height="210" rx="10" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><circle cx="80" cy="90" r="16" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="80" y="96" text-anchor="middle">2</text><circle cx="220" cy="90" r="16" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="220" y="96" text-anchor="middle">1</text><circle cx="220" cy="190" r="16" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="220" y="196" text-anchor="middle">3</text><path d="M30 80L60 84M52.5 86.9L60 84L53.5 79.3" stroke="#344958" stroke-width="2.5" fill="none"/><text x="30" y="66" text-anchor="middle">Na⁺</text><path d="M30 104L60 100M53.5 104.7L60 100L52.5 97.1" stroke="#a76125" stroke-width="2.5" fill="none"/><text x="30" y="128" text-anchor="middle">glc</text><path d="M238 82L282 82M275.0 85.8L282 82L275.0 78.2" stroke="#344958" stroke-width="2.5" fill="none"/><text x="262" y="70" text-anchor="middle">Na⁺</text><path d="M282 104L238 100M245.3 96.8L238 100L244.6 104.5" stroke="#a76125" stroke-width="2.5" fill="none"/><text x="262" y="126" text-anchor="middle">K⁺</text><path d="M238 190L282 190M275.0 193.8L282 190L275.0 186.2" stroke="#32776d" stroke-width="2.5" fill="none"/><text x="262" y="214" text-anchor="middle">glc</text><text x="150" y="150" text-anchor="middle">Na⁺ low</text><text x="150" y="174" text-anchor="middle">glucose high</text><text x="150" y="272" text-anchor="middle">1 pump (ATP)  2 co-transporter</text><text x="150" y="298" text-anchor="middle">3 facilitated diffusion</text>`
  },
  "tcell/0": {
   h: 246,
   title: "An antigen-presenting cell",
   alt: "A phagocyte that has engulfed a pathogen, with the pathogen's antigens, shown as orange triangles, displayed on its cell-surface membrane.",
   caption: "",
   art: `<circle cx="150" cy="120" r="70" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="126" text-anchor="middle">Phagocyte</text><path d="M150 39L157 52L143 52Z" fill="#a76125" transform="rotate(0 150 46)"/><path d="M222 113L229 126L215 126Z" fill="#a76125" transform="rotate(90 222 120)"/><path d="M78 113L85 126L71 126Z" fill="#a76125" transform="rotate(-90 78 120)"/><path d="M150 187L157 200L143 200Z" fill="#a76125" transform="rotate(180 150 194)"/><text x="150" y="232" text-anchor="middle" font-weight="700">Pathogen antigens on its surface</text>`
  },
  "tcell/1": {
   h: 244,
   title: "A matching helper T cell",
   alt: "An antigen-presenting cell with an antigen on its surface binds a helper T cell whose receptor is complementary to that antigen. Another T cell, with a receptor that does not fit, is not activated.",
   caption: "",
   art: `<circle cx="70" cy="120" r="52" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="70" y="126" text-anchor="middle">APC</text><path d="M122 113L129 126L115 126Z" fill="#a76125" transform="rotate(90 122 120)"/><path d="M132 108 L152 120 L132 132" stroke="#32776d" stroke-width="3" fill="none"/><circle cx="196" cy="120" r="40" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="196" y="126" text-anchor="middle">Helper T</text><circle cx="256" cy="40" r="26" fill="#fff" stroke="#80938d" stroke-width="2"/><text x="256" y="46" text-anchor="middle">T</text><text x="256" y="82" text-anchor="middle">no fit</text><text x="150" y="206" text-anchor="middle">Only the T cell with a</text><text x="150" y="230" text-anchor="middle" font-weight="700">complementary receptor binds</text>`
  },
  "tcell/2": {
   h: 248,
   title: "Clonal expansion",
   alt: "One activated helper T cell undergoes repeated mitotic divisions to form a clone of identical T cells. The number shown is illustrative, not the result of one division.",
   caption: "",
   art: `<circle cx="40" cy="120" r="26" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="40" y="126" text-anchor="middle">T</text><path d="M70 120L118 120M111.0 123.8L118 120L111.0 116.2" stroke="#344958" stroke-width="2.5" fill="none"/><text style="font-size:18px" x="94" y="74" text-anchor="middle">Repeated</text><text style="font-size:18px" x="94" y="96" text-anchor="middle">mitosis</text><circle cx="160" cy="60" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="160" y="66" text-anchor="middle">T</text><circle cx="220" cy="60" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="220" y="66" text-anchor="middle">T</text><circle cx="160" cy="120" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="160" y="126" text-anchor="middle">T</text><circle cx="220" cy="120" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="220" y="126" text-anchor="middle">T</text><circle cx="160" cy="180" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="160" y="186" text-anchor="middle">T</text><circle cx="220" cy="180" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="220" y="186" text-anchor="middle">T</text><circle cx="276" cy="120" r="22" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text style="font-size:18px" x="276" y="126" text-anchor="middle">T</text><text style="font-size:18px" x="150" y="236" text-anchor="middle" font-weight="700">A clone of identical T cells</text>`
  },
  "tcell/3": {
   h: 330,
   title: "What activated helper T cells do",
   alt: "An activated helper T cell, Th, stimulates three types of cell: phagocytes to engulf more pathogens, B cells to divide and differentiate into plasma cells that secrete antibodies, and cytotoxic T cells, which kill infected body cells using perforin.",
   caption: "",
   art: `<circle cx="150" cy="36" r="26" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="150" y="42" text-anchor="middle">Th</text><path d="M124 36H16V256" stroke="#344958" stroke-width="2.5" fill="none"/><path d="M16 112H40M33 108L40 112L33 116" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="40" y="84" width="252" height="56" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="166" y="107" text-anchor="middle">Phagocytes</text><text x="166" y="130" text-anchor="middle">engulf more pathogens</text><path d="M16 184H40M33 180L40 184L33 188" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="40" y="156" width="252" height="56" rx="8" fill="#f1ecf7" stroke="#6b4f8f" stroke-width="2"/><text x="166" y="179" text-anchor="middle">B cells → plasma cells</text><text x="166" y="202" text-anchor="middle">secrete antibodies</text><path d="M16 256H40M33 252L40 256L33 260" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="40" y="228" width="252" height="56" rx="8" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="166" y="251" text-anchor="middle">Cytotoxic T cells</text><text x="166" y="274" text-anchor="middle">kill infected cells</text><text x="150" y="316" text-anchor="middle">Cytotoxic T cells use perforin</text>`
  },
  "bcell/0": {
   h: 276,
   title: "Clonal selection",
   alt: "Three B cells with differently shaped antibodies on their surfaces. Only the middle B cell's antibody is complementary to the antigen. It binds the antigen and, stimulated by a helper T cell (Th), is selected.",
   caption: "",
   art: `<text x="150" y="22" text-anchor="middle">Antigen</text><path d="M142 36 L158 36 L150 50 Z" fill="#a76125"/><circle cx="60" cy="110" r="26" fill="#fff" stroke="#80938d" stroke-width="2"/><text x="60" y="116" text-anchor="middle">B</text><path d="M52 84 V72 H68 V84" stroke="#80938d" stroke-width="2.5" fill="none"/><circle cx="150" cy="110" r="26" fill="#f1ecf7" stroke="#6b4f8f" stroke-width="2"/><text x="150" y="116" text-anchor="middle">B</text><path d="M142 84 L150 70 L158 84" stroke="#6b4f8f" stroke-width="2.5" fill="none"/><circle cx="240" cy="110" r="26" fill="#fff" stroke="#80938d" stroke-width="2"/><text x="240" y="116" text-anchor="middle">B</text><path d="M231 84 Q240 66 249 84" stroke="#80938d" stroke-width="2.5" fill="none"/><text x="150" y="262" text-anchor="middle" font-weight="700">Complementary: selected</text><circle cx="240" cy="210" r="20" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="240" y="216" text-anchor="middle">Th</text><path d="M222 198L172 128M179.2 131.5L172 128L173.0 135.9" stroke="#32776d" stroke-width="2.5" fill="none"/>`
  },
  "bcell/1": {
   h: 236,
   title: "Plasma cells and memory cells",
   alt: "The selected B cell divides by mitosis. Some daughter cells become plasma cells, which secrete antibodies. Others become memory cells, which stay in the body.",
   caption: "",
   art: `<circle cx="40" cy="120" r="26" fill="#f1ecf7" stroke="#6b4f8f" stroke-width="2"/><text x="40" y="126" text-anchor="middle">B</text><path d="M32 94 L40 80 L48 94" stroke="#6b4f8f" stroke-width="2.5" fill="none"/><path d="M70 120L104 120M97.0 123.8L104 120L97.0 116.2" stroke="#344958" stroke-width="2.5" fill="none"/><text x="82" y="88" text-anchor="middle">mitosis</text><circle cx="140" cy="64" r="26" fill="#f1ecf7" stroke="#6b4f8f" stroke-width="2"/><text x="140" y="70" text-anchor="middle">P</text><path d="M132 38 L140 24 L148 38" stroke="#6b4f8f" stroke-width="2.5" fill="none"/><text x="176" y="58" text-anchor="start">plasma cells</text><text x="176" y="82" text-anchor="start">make antibody</text><circle cx="140" cy="184" r="26" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="140" y="190" text-anchor="middle">M</text><path d="M132 158 L140 144 L148 158" stroke="#32776d" stroke-width="2.5" fill="none"/><text x="176" y="178" text-anchor="start">memory cells</text><text x="176" y="202" text-anchor="start">stay in body</text>`
  },
  "bcell/2": {
   h: 272,
   title: "Antibody structure",
   alt: "An antibody: four polypeptide chains. Two heavy chains run side by side down the stem and into the arms, joined by disulfide bridges. A light chain lies on the outer side of each arm, joined to its heavy chain by a disulfide bridge. The variable regions at the tips of the arms form the two antigen-binding sites; the rest is the constant region.",
   caption: "Four polypeptide chains: two heavy and two light, held together by disulfide bridges (black). Purple: variable region. Blue: constant region.",
   art: `<path d="M146 166L154 166" stroke="#111" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 177L154 177" stroke="#111" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M125.6 129.7L114.9 137.1" stroke="#111" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M142 262L142 150L102.3 92.2" stroke="#3f6b8c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M116.6 143.1L88.3 101.9" stroke="#8db3cf" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M101.2 90.6L70 45.2" stroke="#7a5aa6" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M87.2 100.2L56 54.9" stroke="#b79ad6" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M174.4 129.7L185.1 137.1" stroke="#111" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 262L158 150L197.7 92.2" stroke="#3f6b8c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M183.4 143.1L211.7 101.9" stroke="#8db3cf" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M198.8 90.6L230 45.2" stroke="#7a5aa6" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M212.8 100.2L244 54.9" stroke="#b79ad6" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="4" y="18" text-anchor="start" fill="#111">antigen-binding site</text><path d="M62 24L65.8 54.2" stroke="#000" stroke-width="0.9" fill="none"/><text x="296" y="18" text-anchor="end" fill="#111">variable region</text><path d="M262 24L237.8 63.9" stroke="#000" stroke-width="0.9" fill="none"/><text x="150" y="72" text-anchor="middle" fill="#111">heavy chain</text><path d="M168 78L186.7 106.5" stroke="#000" stroke-width="0.9" fill="none"/><text x="296" y="166" text-anchor="end" fill="#111">light chain</text><path d="M248 151L203.2 114.3" stroke="#000" stroke-width="0.9" fill="none"/><text x="4" y="218" text-anchor="start" fill="#111">disulfide bridge</text><path d="M112 203L119.8 133.7" stroke="#000" stroke-width="0.9" fill="none"/><text x="296" y="262" text-anchor="end" fill="#111">constant region</text><path d="M214 247L159 222" stroke="#000" stroke-width="0.9" fill="none"/>`
  },
  "bcell/3": {
   h: 270,
   title: "Agglutination",
   alt: "Three pathogens linked into a clump by Y-shaped antibodies. Each antibody binds one pathogen with each of its two antigen-binding sites.",
   caption: "Phagocytes engulf the clump more easily.",
   art: `<circle cx="70" cy="80" r="30" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><circle cx="230" cy="80" r="30" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><circle cx="150" cy="200" r="30" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><path d="M100 80L150 72L200 80M150 72V50M86.6 105L102.8 143.6L133.4 175M102.8 143.6L83.2 153.4M213.4 105L197.2 143.6L166.6 175M197.2 143.6L216.8 153.4" stroke="#537a94" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M49 59L40 34M219 155L232 164" stroke="#344958" stroke-width="1.5" fill="none"/><text x="4" y="26" text-anchor="start">pathogen</text><text x="296" y="180" text-anchor="end">antibody</text><text x="150" y="258" text-anchor="middle" font-weight="700">Pathogens clumped together</text>`
  },
  "bcell/4": {
   h: 280,
   title: "Primary and secondary responses",
   alt: "A graph of antibody concentration against time. The primary response is slow and small. After a second infection, the secondary response is faster and much larger.",
   caption: "",
   art: `<path d="M40 20V220H290" stroke="#344958" stroke-width="2" fill="none"/><text transform="rotate(-90 26 120)" x="26" y="120" text-anchor="middle">antibody concentration</text><path d="M50 218 C80 216 90 180 110 180 C130 180 140 216 170 216" stroke="#537a94" stroke-width="3" fill="none"/><path d="M180 218 C192 214 198 40 220 40 C240 40 250 200 286 210" stroke="#a76125" stroke-width="3" fill="none" stroke-dasharray="6 4"/><text x="110" y="166" text-anchor="middle">primary</text><text x="206" y="50" text-anchor="end">secondary</text><text x="288" y="244" text-anchor="end">time</text><path d="M176 222V230" stroke="#344958"/><text x="176" y="268" text-anchor="middle">second infection</text>`
  },
  "micro/0": {
   h: 292,
   title: "The magnification triangle",
   alt: "A triangle split into three parts: I, image size, at the top; A, actual size, and M, magnification, at the bottom. Magnification equals image size divided by actual size.",
   caption: "Cover the one you want: M = ⟦I|A⟧, A = ⟦I|M⟧, I = A × M.",
   art: `<path d="M150 20 L270 220 L30 220 Z" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><path d="M70 150H230M150 150V220" stroke="#537a94" stroke-width="2"/><text x="150" y="124" text-anchor="middle" font-weight="700">I</text><text x="110" y="196" text-anchor="middle" font-weight="700">A</text><text x="190" y="196" text-anchor="middle" font-weight="700">M</text><text x="150" y="254" text-anchor="middle">I = image size, A = actual size</text><text x="150" y="280" text-anchor="middle">M = magnification</text>`
  },
  "micro/1": {
   h: 310,
   title: "Converting units",
   alt: "A ladder of units. Millimetres to micrometres: multiply by 1000. Micrometres to nanometres: multiply by 1000. Going up the ladder, divide by 1000.",
   caption: "Both sizes must be in the same unit before you divide.",
   art: `<rect x="40" y="14" width="90" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="85" y="42" text-anchor="middle" font-weight="700">mm</text><rect x="40" y="104" width="90" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="85" y="132" text-anchor="middle" font-weight="700">µm</text><rect x="40" y="194" width="90" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="85" y="222" text-anchor="middle" font-weight="700">nm</text><path d="M150 50L150 118M146.2 111.0L150 118L153.8 111.0" stroke="#344958" stroke-width="2.5" fill="none"/><text x="162" y="88" text-anchor="start">× 1000</text><path d="M150 140L150 208M146.2 201.0L150 208L153.8 201.0" stroke="#344958" stroke-width="2.5" fill="none"/><text x="162" y="178" text-anchor="start">× 1000</text><text x="150" y="272" text-anchor="middle">To a smaller unit: × 1000</text><text x="150" y="298" text-anchor="middle">To a larger unit: ÷ 1000</text>`
  },
  "micro/2": {
   h: 180,
   title: "Resolution",
   alt: "Two objects the same distance apart. With low resolution they blur into one. With high resolution they are seen as two separate objects.",
   caption: "Resolution: the smallest distance apart two objects can be and still be seen as separate.",
   art: `<text x="80" y="24" text-anchor="middle">Low resolution</text><text x="222" y="24" text-anchor="middle">High resolution</text><ellipse cx="80" cy="100" rx="50" ry="32" fill="#c9d3d0" opacity=".9"/><circle cx="66" cy="100" r="18" fill="#80938d" opacity=".7"/><circle cx="94" cy="100" r="18" fill="#80938d" opacity=".7"/><circle cx="202" cy="100" r="14" fill="#537a94"/><circle cx="242" cy="100" r="14" fill="#537a94"/><text x="80" y="164" text-anchor="middle">one blur</text><text x="222" y="164" text-anchor="middle">two objects</text>`
  },
  "micro/3": {
   h: 228,
   title: "TEM and SEM",
   alt: "A table comparing electron microscopes. TEM gives a two-dimensional image, the highest resolution and needs thin specimens. SEM gives a three-dimensional image of the surface, lower resolution, and can use whole specimens. Both need a vacuum, so specimens must be dead.",
   caption: "",
   art: `<text x="62" y="24" text-anchor="middle" font-weight="700"></text><text x="168" y="24" text-anchor="middle" font-weight="700">TEM</text><text x="254" y="24" text-anchor="middle" font-weight="700">SEM</text><path d="M6 36H294" stroke="#c9d3d0"/><text x="62" y="62" text-anchor="middle">Image</text><text x="168" y="62" text-anchor="middle">2D</text><text x="254" y="62" text-anchor="middle">3D</text><path d="M6 74H294" stroke="#c9d3d0"/><text x="62" y="100" text-anchor="middle">Resolution</text><text x="168" y="100" text-anchor="middle">highest</text><text x="254" y="100" text-anchor="middle">lower</text><path d="M6 112H294" stroke="#c9d3d0"/><text x="62" y="138" text-anchor="middle">Specimen</text><text x="168" y="138" text-anchor="middle">thin</text><text x="254" y="138" text-anchor="middle">whole</text><text x="150" y="190" text-anchor="middle">Both need a vacuum, so</text><text x="150" y="214" text-anchor="middle">specimens must be dead</text>`
  },
  "hiv/0": {
   h: 250,
   title: "The structure of HIV",
   alt: "A virus particle: an outer lipid envelope with attachment proteins sticking out; inside, a protein capsid holding two RNA strands and the enzyme reverse transcriptase.",
   caption: "Not to scale.",
   art: `<circle cx="150" cy="118" r="72" fill="#f8efe1" stroke="#a76125" stroke-width="3"/><path d="M216.5 145.6L229.5 150.9" stroke="#6b4f8f" stroke-width="4"/><circle cx="229.5" cy="150.9" r="6" fill="#6b4f8f"/><path d="M177.6 184.5L182.9 197.5" stroke="#6b4f8f" stroke-width="4"/><circle cx="182.9" cy="197.5" r="6" fill="#6b4f8f"/><path d="M122.4 184.5L117.1 197.5" stroke="#6b4f8f" stroke-width="4"/><circle cx="117.1" cy="197.5" r="6" fill="#6b4f8f"/><path d="M83.5 145.6L70.5 150.9" stroke="#6b4f8f" stroke-width="4"/><circle cx="70.5" cy="150.9" r="6" fill="#6b4f8f"/><path d="M83.5 90.4L70.5 85.1" stroke="#6b4f8f" stroke-width="4"/><circle cx="70.5" cy="85.1" r="6" fill="#6b4f8f"/><path d="M122.4 51.5L117.1 38.5" stroke="#6b4f8f" stroke-width="4"/><circle cx="117.1" cy="38.5" r="6" fill="#6b4f8f"/><path d="M177.6 51.5L182.9 38.5" stroke="#6b4f8f" stroke-width="4"/><circle cx="182.9" cy="38.5" r="6" fill="#6b4f8f"/><path d="M216.5 90.4L229.5 85.1" stroke="#6b4f8f" stroke-width="4"/><circle cx="229.5" cy="85.1" r="6" fill="#6b4f8f"/><path d="M150 70 L188 158 L112 158 Z" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><path d="M136 112q6 -8 12 0t12 0M136 126q6 -8 12 0t12 0" stroke="#32776d" stroke-width="3" fill="none"/><circle cx="150" cy="142" r="6" fill="#32776d"/><path d="M186 32L200 22M99 169L62 214M181 140L240 130M136 112L44 101M155 144L238 202" stroke="#344958" stroke-width="1.5" fill="none"/><text x="296" y="17" text-anchor="end">attachment protein</text><text x="4" y="232" text-anchor="start">lipid envelope</text><text x="296" y="136" text-anchor="end">capsid</text><text x="4" y="106" text-anchor="start">RNA</text><text x="296" y="214" text-anchor="end">reverse</text><text x="296" y="234" text-anchor="end">transcriptase</text>`
  },
  "hiv/1": {
   h: 296,
   title: "How HIV replicates",
   alt: "Five steps. 1, an attachment protein binds to a CD4 receptor on a helper T cell. 2, the RNA and reverse transcriptase enter the cell. 3, reverse transcriptase makes DNA from the viral RNA. 4, the DNA is inserted into the cell's DNA. 5, the cell makes new viruses.",
   caption: "",
   art: `<rect x="8" y="14" width="284" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="28" y="42" text-anchor="middle" font-weight="700">1</text><text x="160" y="33" text-anchor="middle">Attachment protein binds</text><text x="160" y="51" text-anchor="middle">CD4 on a helper T cell</text><rect x="8" y="70" width="284" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="28" y="98" text-anchor="middle" font-weight="700">2</text><text x="160" y="89" text-anchor="middle">RNA and reverse</text><text x="160" y="107" text-anchor="middle">transcriptase enter</text><rect x="8" y="126" width="284" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="28" y="154" text-anchor="middle" font-weight="700">3</text><text x="160" y="145" text-anchor="middle">Reverse transcriptase</text><text x="160" y="163" text-anchor="middle">makes DNA from the RNA</text><rect x="8" y="182" width="284" height="44" rx="8" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="28" y="210" text-anchor="middle" font-weight="700">4</text><text x="160" y="201" text-anchor="middle">The DNA joins the cell's</text><text x="160" y="219" text-anchor="middle">DNA</text><rect x="8" y="238" width="284" height="44" rx="8" fill="#f7f9fa" stroke="#537a94" stroke-width="2"/><text x="28" y="266" text-anchor="middle" font-weight="700">5</text><text x="160" y="257" text-anchor="middle">The cell makes new</text><text x="160" y="275" text-anchor="middle">viruses</text>`
  },
  "hiv/2": {
   h: 286,
   title: "Indirect ELISA",
   alt: "A well with antigen fixed to the bottom. A patient's antibody binds the antigen. A second antibody, joined to an enzyme, binds the patient's antibody. When substrate is added, the enzyme makes a colour change, showing the patient's antibody is present.",
   caption: "Wash between each step so unbound antibodies are removed.",
   art: `<path d="M20 30 V210 H140 V30" stroke="#537a94" stroke-width="3" fill="#f7f9fa"/><text x="80" y="236" text-anchor="middle">Well</text><path d="M70 210 l10 -14 l10 14 Z" fill="#a76125"/><text x="154" y="206" text-anchor="start">antigen</text><path d="M92 150 V174 M92 174 L80 196 M92 174 L104 196" stroke="#537a94" stroke-width="4" fill="none"/><text x="154" y="172" text-anchor="start">patient antibody</text><path d="M80 112 V128 M80 128 L68 150 M80 128 L92 150" stroke="#6b4f8f" stroke-width="4" fill="none"/><circle cx="80" cy="104" r="8" fill="#32776d"/><text x="154" y="104" text-anchor="start">2nd antibody</text><text x="154" y="128" text-anchor="start">with enzyme</text><text x="150" y="272" text-anchor="middle" font-weight="700">Substrate added: colour = positive</text>`
  },
  "sexl/0": {
   h: 262,
   title: "Sex chromosomes",
   alt: "In the usual XX/XY model shown, a female has two X chromosomes and a male has one X and a shorter Y. For an X-linked gene absent from the Y, females have two alleles and males have one.",
   caption: "",
   art: `<text x="80" y="22" text-anchor="middle">Female</text><text x="220" y="22" text-anchor="middle">Male</text><rect x="45" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="55" y="182" text-anchor="middle" font-weight="700">X</text><rect x="95" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="105" y="182" text-anchor="middle" font-weight="700">X</text><rect x="190" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="200" y="182" text-anchor="middle" font-weight="700">X</text><rect x="240" y="40" width="20" height="60" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="250" y="122" text-anchor="middle" font-weight="700">Y</text><text x="150" y="226" text-anchor="middle">One X-linked allele in males</text><text x="150" y="250" text-anchor="middle">when the gene is absent from Y</text>`
  },
  "sexl/1": {
   h: 262,
   title: "Writing sex-linked genotypes",
   alt: "A carrier female has one X with the dominant allele H and one with the recessive allele h: XᴴXʰ. An affected male has one X, carrying h, and a Y: XʰY.",
   caption: "The allele is written as a superscript on the X.",
   art: `<text x="80" y="22" text-anchor="middle">Carrier female</text><text x="222" y="22" text-anchor="middle">Affected male</text><rect x="45" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="55" y="182" text-anchor="middle" font-weight="700">X</text><rect x="45" y="70" width="20" height="10" fill="#a76125"/><text x="71" y="80" text-anchor="start" font-weight="700">Xᴴ</text><rect x="108" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="118" y="182" text-anchor="middle" font-weight="700">X</text><rect x="108" y="70" width="20" height="10" fill="#a76125"/><text x="134" y="80" text-anchor="start" font-weight="700">Xʰ</text><rect x="190" y="40" width="20" height="120" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="200" y="182" text-anchor="middle" font-weight="700">X</text><rect x="190" y="70" width="20" height="10" fill="#a76125"/><text x="216" y="80" text-anchor="start" font-weight="700">Xʰ</text><rect x="252" y="40" width="20" height="60" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="262" y="122" text-anchor="middle" font-weight="700">Y</text><text x="150" y="226" text-anchor="middle"></text><text x="80" y="250" text-anchor="middle" font-weight="700">XᴴXʰ</text><text x="222" y="250" text-anchor="middle" font-weight="700">XʰY</text>`
  },
  "sexl/2": {
   h: 262,
   title: "A sex-linked cross",
   alt: "A Punnett square for a carrier mother, XᴴXʰ, and an unaffected father, XᴴY. The four boxes are XᴴXᴴ daughter, XᴴY son, XᴴXʰ carrier daughter and XʰY affected son.",
   caption: "Before the child’s sex is known: ¼ per box.",
   art: `<text x="116" y="24" text-anchor="middle" font-weight="700">Xᴴ</text><text x="206" y="24" text-anchor="middle" font-weight="700">Y</text><text x="40" y="74" text-anchor="middle" font-weight="700">Xᴴ</text><text x="40" y="154" text-anchor="middle" font-weight="700">Xʰ</text><rect x="70" y="36" width="92" height="80" fill="#f7f9fa" stroke="#537a94" stroke-width="1.5"/><text x="116" y="70" text-anchor="middle" font-weight="700">XᴴXᴴ</text><text x="116" y="94" text-anchor="middle">daughter</text><rect x="162" y="36" width="92" height="80" fill="#f7f9fa" stroke="#537a94" stroke-width="1.5"/><text x="208" y="70" text-anchor="middle" font-weight="700">XᴴY</text><text x="208" y="94" text-anchor="middle">son</text><rect x="70" y="116" width="92" height="80" fill="#f7f9fa" stroke="#537a94" stroke-width="1.5"/><text x="116" y="150" text-anchor="middle" font-weight="700">XᴴXʰ</text><text x="116" y="174" text-anchor="middle">carrier</text><rect x="162" y="116" width="92" height="80" fill="#f8efe1" stroke="#a76125" stroke-width="1.5"/><text x="208" y="150" text-anchor="middle" font-weight="700">XʰY</text><text x="208" y="174" text-anchor="middle">affected</text><text x="150" y="226" text-anchor="middle">Father's gametes along the top,</text><text x="150" y="250" text-anchor="middle">mother's down the side</text>`
  },
  "mono/0": {
   h: 236,
   title: "Alleles at a locus",
   alt: "A pair of homologous chromosomes. The same gene sits at the same position, its locus, on both. One chromosome carries allele T and the other allele t.",
   caption: "",
   art: `<text x="150" y="22" text-anchor="middle">A homologous pair</text><rect x="106" y="40" width="18" height="150" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="106" y="105" width="18" height="10" fill="#32776d"/><text x="137" y="116" text-anchor="start" font-weight="700">T</text><rect x="176" y="40" width="18" height="150" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><rect x="176" y="105" width="18" height="10" fill="#a76125"/><text x="207" y="116" text-anchor="start" font-weight="700">t</text><path d="M60 115H96" stroke="#344958" stroke-width="2"/><text x="56" y="108" text-anchor="end">same</text><text x="56" y="130" text-anchor="end">locus</text><text x="150" y="222" text-anchor="middle" font-weight="700">T and t: two alleles of one gene</text>`
  },
  "mono/1": {
   h: 156,
   title: "Gametes carry one allele",
   alt: "A Tt parent makes gametes with T or t, half each. A tt parent makes only t gametes.",
   caption: "",
   art: `<text x="80" y="24" text-anchor="middle" font-weight="700">Tt parent</text><text x="222" y="24" text-anchor="middle" font-weight="700">tt parent</text><path d="M80 36L50 70M51.8 62.2L50 70L57.5 67.3" stroke="#344958" stroke-width="2.5" fill="none"/><path d="M80 36L110 70M102.5 67.3L110 70L108.2 62.2" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="27.0" y="76" width="46" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="50" y="98" text-anchor="middle" font-weight="700">T</text><rect x="87.0" y="76" width="46" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="110" y="98" text-anchor="middle" font-weight="700">t</text><path d="M222 36L222 70M218.2 63.0L222 70L225.8 63.0" stroke="#344958" stroke-width="2.5" fill="none"/><rect x="199.0" y="76" width="46" height="32" rx="16" fill="#fff" stroke="#537a94" stroke-width="2"/><text x="222" y="98" text-anchor="middle" font-weight="700">t</text><text x="80" y="140" text-anchor="middle">T and t: ½ each</text><text x="222" y="140" text-anchor="middle">only t</text>`
  },
  "idiv/0": {
   title: "Same richness, different evenness",
   alt: "",
   caption: "Both communities have 3 species and 30 individuals. In Q one species makes up almost all of them.",
   html: numTable("Number of individuals of each species in communities P and Q", ["Species", "Community P", "Community Q"], [["A", 10, 28], ["B", 10, 1], ["C", 10, 1]], ["Total", 30, 30])
  },
  "idiv/1": {
   title: "How to set out the working",
   alt: "",
   caption: "A different sample. N = 4 + 2 + 1 = 7, so N(N − 1) = 7 × 6 = 42. Then d = ⟦42|14⟧ = 3.",
   html: numTable("Working for a sample of three species", ["Species", "n", "n − 1", "n(n − 1)"], [["A", 4, 3, 12], ["B", 2, 1, 2], ["C", 1, 0, 0]], ["Total", "N = 7", "", "Σn(n − 1) = 14"])
  },
  "dil/0": {
   title: "Standards for the glucose practical",
   alt: "",
   caption: "More glucose leaves a paler solution, so the absorbance falls as the concentration rises.",
   html: numTable("Absorbance of treated glucose standards", ["Glucose concentration (mmol dm⁻³)", "Absorbance"], [[0, "0.90"], [2, "0.72"], [4, "0.54"], [6, "0.36"], [8, "0.18"]])
  },
  "dil/1": {
   title: "Six glucose standards",
   alt: "",
   caption: "Each tube has 2 cm³ in total. The stock solution is 10 mmol dm⁻³ glucose.",
   html: numTable("Volumes for the six standards", ["Glucose (mmol dm⁻³)", "Stock (cm³)", "Water (cm³)"], [[0, "0.0", "2.0"], [2, "0.4", "1.6"], [4, "0.8", "1.2"], [6, "?", "?"], [8, "1.6", "0.4"], [10, "2.0", "0.0"]])
  },
  "dil/2": {
   title: "The six standards after Benedict’s test",
   alt: "",
   caption: "Glucose concentrations 0, 2, 4, 6, 8 and 10 mmol dm⁻³. The colour changes from blue through green to olive-brown as the concentration rises. Photo: Mr R Meade, with permission.",
   html: `<img src="/assets/contributed-photos/benedicts-standards-0-to-10.webp" width="750" height="1000" loading="lazy" style="display:block;margin:auto;width:100%;max-width:300px;height:auto" alt="Six test tubes in a wooden rack, numbered 0, 2, 4, 6, 8 and 10. The liquids change from bright blue, through blue-green and green, to olive-brown.">`
  },
  "sarc/0": {
   h: 336,
   title: "A relaxed and a contracted sarcomere",
   alt: "Two sarcomeres drawn between Z lines. In the relaxed sarcomere, 2.4 micrometres long, thin actin filaments reach in from each Z line towards the middle of the thick myosin filaments, leaving a gap called the H zone, 0.4 micrometres long. The A band, the length of the myosin, is 1.6 micrometres. In the contracted sarcomere, 1.8 micrometres long, the actin has slid inwards, the Z lines are closer together and there is no H zone. The A band is still 1.6 micrometres.",
   caption: "Actin slides over myosin. The filaments keep their length, so the A band does not change.",
   art: `<text x="150" y="32" text-anchor="middle" font-weight="700">Relaxed: 2.4 µm</text><rect x="70" y="78" width="160" height="12" rx="3" fill="#344958"/><path d="M30 70H130" stroke="#537a94" stroke-width="3"/><path d="M270 70H170" stroke="#537a94" stroke-width="3"/><path d="M30 98H130" stroke="#537a94" stroke-width="3"/><path d="M270 98H170" stroke="#537a94" stroke-width="3"/><path d="M30 54V114" stroke="#233e4c" stroke-width="4"/><text x="30" y="48" text-anchor="middle" font-size="14">Z</text><path d="M270 54V114" stroke="#233e4c" stroke-width="4"/><text x="270" y="48" text-anchor="middle" font-size="14">Z</text><path d="M70 124H230M70 118V130M230 118V130" stroke="#233e4c" stroke-width="2" fill="none"/><text x="150" y="146" text-anchor="middle" font-size="14">A band (myosin) 1.6 µm</text><path d="M130 156H170M130 150V162M170 150V162" stroke="#233e4c" stroke-width="2" fill="none"/><text x="150" y="178" text-anchor="middle" font-size="14">H zone 0.4 µm</text><text x="150" y="210" text-anchor="middle" font-weight="700">Contracted: 1.8 µm</text><rect x="70" y="256" width="160" height="12" rx="3" fill="#344958"/><path d="M60 248H160" stroke="#537a94" stroke-width="3"/><path d="M240 248H140" stroke="#537a94" stroke-width="3"/><path d="M60 276H160" stroke="#537a94" stroke-width="3"/><path d="M240 276H140" stroke="#537a94" stroke-width="3"/><path d="M60 232V292" stroke="#233e4c" stroke-width="4"/><text x="60" y="226" text-anchor="middle" font-size="14">Z</text><path d="M240 232V292" stroke="#233e4c" stroke-width="4"/><text x="240" y="226" text-anchor="middle" font-size="14">Z</text><path d="M70 302H230M70 296V308M230 296V308" stroke="#233e4c" stroke-width="2" fill="none"/><text x="150" y="324" text-anchor="middle" font-size="14">A band 1.6 µm (unchanged)</text>`
  },
  "sarc/1": {
   title: "Lengths in this lesson",
   alt: "",
   caption: "The A band stays the same. The I band is the sarcomere length minus the A band.",
   html: numTable("Sarcomere lengths in µm", ["Part", "Relaxed", "Contracted"], [["Sarcomere (Z line to Z line)", "2.4", "1.8"], ["A band (myosin)", "1.6", "1.6"], ["I band (actin only)", "0.8", "0.2"], ["H zone (myosin only)", "0.4", "0"]])
  },
  "wood/0": {
   title: "Woodlice on the damp side",
   alt: "",
   caption: "Ten woodlice were placed in a choice chamber with a damp side and a dry side.",
   html: numTable("Woodlice on the damp side of the chamber", ["Time (minutes)", "On the damp side", "On the dry side"], [[0, 5, 5], [5, 7, 3], [10, 8, 2], [15, 9, 1]])
  },
  "wood/1": {
   title: "Three repeats of the test",
   alt: "",
   caption: "Each repeat used 10 woodlice and the same conditions.",
   html: numTable("Woodlice on the damp side after 10 minutes", ["Repeat", "On the damp side"], [[1, 6], [2, 8], [3, 7]], ["Total", 21])
  },
  "mono/2": {
   title: "Tt × Tt: the four boxes",
   alt: "A Punnett square. Gametes T and t from one parent are along the top and T and t from the other parent are down the side. The boxes show TT, Tt, Tt and tt.",
   caption: "Each box has probability ¼. Dominant T is teal; recessive t is orange.",
   html: crossTable({genes:["Tt"],top:["T","t"],side:["T","t"],caption:"Punnett square for Tt × Tt"})
  },
  "mono/3": {
   title: "Genotypes and phenotypes",
   alt: "The same Punnett square with phenotypes. TT, Tt and Tt are tall and tt is dwarf.",
   caption: "Three boxes are tall and one is dwarf: 3 tall : 1 dwarf.",
   html: crossTable({genes:["Tt"],top:["T","t"],side:["T","t"],caption:"Phenotypes for Tt × Tt",labels:b=>b[0].includes("T")?"tall":"dwarf"})
  },
  "codom/0": {
   h: 196,
   title: "ABO blood groups",
   alt: "A table. Genotypes IᴬIᴬ and IᴬIᴼ give blood group A. IᴮIᴮ and IᴮIᴼ give group B. IᴬIᴮ gives group AB. IᴼIᴼ gives group O.",
   caption: "Iᴬ and Iᴮ are codominant; Iᴼ is recessive to both.",
   art: `<text x="90" y="24" text-anchor="middle" font-weight="700">Genotype</text><text x="230" y="24" text-anchor="middle" font-weight="700">Blood group</text><path d="M6 36H294" stroke="#c9d3d0"/><text x="90" y="62" text-anchor="middle">IᴬIᴬ, IᴬIᴼ</text><text x="230" y="62" text-anchor="middle">A</text><path d="M6 74H294" stroke="#c9d3d0"/><text x="90" y="100" text-anchor="middle">IᴮIᴮ, IᴮIᴼ</text><text x="230" y="100" text-anchor="middle">B</text><path d="M6 112H294" stroke="#c9d3d0"/><text x="90" y="138" text-anchor="middle">IᴬIᴮ</text><text x="230" y="138" text-anchor="middle">AB</text><path d="M6 150H294" stroke="#c9d3d0"/><text x="90" y="176" text-anchor="middle">IᴼIᴼ</text><text x="230" y="176" text-anchor="middle">O</text>`
  },
  "sel/0": {
   h: 300,
   title: "Two types of selection",
   alt: "Two graphs with phenotype value horizontally and frequency vertically. Directional selection: after selection, the dashed curve has shifted towards one extreme. Stabilising selection: after selection, the dashed curve is narrower and taller around the middle; the average stays the same.",
   caption: "Horizontal: phenotype value. Vertical: frequency.",
   art: `<text x="150" y="20" text-anchor="middle">Directional selection</text><path d="M20 120H280" stroke="#344958" stroke-width="2"/><path d="M20 118 L26 118 L33 118 L40 118 L46 118 L52 117 L59 117 L66 115 L72 114 L78 111 L85 108 L92 103 L98 96 L104 89 L111 80 L118 70 L124 60 L130 51 L137 44 L144 40 L150 38 L156 40 L163 44 L170 51 L176 60 L182 70 L189 80 L196 89 L202 96 L208 103 L215 108 L222 111 L228 114 L234 115 L241 117 L248 117 L254 118 L260 118 L267 118 L274 118 L280 118" fill="none" stroke="#537a94" stroke-width="3"/><path d="M20 118 L26 118 L33 118 L40 118 L46 118 L52 118 L59 118 L66 118 L72 118 L78 118 L85 118 L92 118 L98 117 L104 117 L111 115 L118 114 L124 111 L130 108 L137 103 L144 96 L150 89 L156 80 L163 70 L170 60 L176 51 L182 44 L189 40 L196 38 L202 40 L208 44 L215 51 L222 60 L228 70 L234 80 L241 89 L248 96 L254 103 L260 108 L267 111 L274 114 L280 115" fill="none" stroke="#a76125" stroke-width="3" stroke-dasharray="6 4"/><path d="M150 50L196 50M189.0 53.8L196 50L189.0 46.2" stroke="#a76125" stroke-width="2.5" fill="none"/><text x="150" y="160" text-anchor="middle">Stabilising selection</text><path d="M20 262H280" stroke="#344958" stroke-width="2"/><path d="M20 260 L26 260 L33 260 L40 260 L46 260 L52 259 L59 259 L66 258 L72 257 L78 255 L85 252 L92 249 L98 244 L104 238 L111 231 L118 224 L124 217 L130 210 L137 205 L144 201 L150 200 L156 201 L163 205 L170 210 L176 217 L182 224 L189 231 L196 238 L202 244 L208 249 L215 252 L222 255 L228 257 L234 258 L241 259 L248 259 L254 260 L260 260 L267 260 L274 260 L280 260" fill="none" stroke="#537a94" stroke-width="3"/><path d="M20 260 L26 260 L33 260 L40 260 L46 260 L52 260 L59 260 L66 260 L72 260 L78 260 L85 260 L92 260 L98 259 L104 257 L111 252 L118 243 L124 229 L130 211 L137 191 L144 176 L150 170 L156 176 L163 191 L170 211 L176 229 L182 243 L189 252 L196 257 L202 259 L208 260 L215 260 L222 260 L228 260 L234 260 L241 260 L248 260 L254 260 L260 260 L267 260 L274 260 L280 260" fill="none" stroke="#a76125" stroke-width="3" stroke-dasharray="6 4"/><text x="150" y="288" text-anchor="middle">Solid: before · dashed: after</text>`
  },
  // END step-lesson figures
  "hardy/0": {
   h: 170,
   title: "Letters for allele frequencies",
   alt: "A gene pool of 7 A and 3 a. The letter p stands for the frequency of the dominant allele A. The letter q stands for the frequency of the recessive allele a. p plus q equals 1.",
   caption: "p and q are just names for the two allele frequencies.",
   art: `<rect x="14" y="10" width="272" height="42" rx="10" fill="#fff" stroke="#80938d" stroke-width="2" stroke-dasharray="5 4"/><circle cx="33" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="33" y="36" text-anchor="middle">A</text><circle cx="59" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="59" y="36" text-anchor="middle">A</text><circle cx="85" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="85" y="36" text-anchor="middle">A</text><circle cx="111" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="111" y="36" text-anchor="middle">A</text><circle cx="137" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="137" y="36" text-anchor="middle">A</text><circle cx="163" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="163" y="36" text-anchor="middle">A</text><circle cx="189" cy="31" r="11" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="189" y="36" text-anchor="middle">A</text><circle cx="215" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="215" y="36" text-anchor="middle">a</text><circle cx="241" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="241" y="36" text-anchor="middle">a</text><circle cx="267" cy="31" r="11" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="267" y="36" text-anchor="middle">a</text><text x="150" y="84" text-anchor="middle"><tspan class="hwc-p">p</tspan> = frequency of A (dominant)</text><text x="150" y="112" text-anchor="middle"><tspan class="hwc-q">q</tspan> = frequency of a (recessive)</text><text x="150" y="148" text-anchor="middle" font-weight="700"><tspan class="hwc-p">p</tspan> + <tspan class="hwc-q">q</tspan> = 1</text>`
  },
  "hardy/1": {
   title: "Two equations",
   caption: "",
   // HTML, not a drawing: each term is a button that explains itself.
   html: `<div class="hw-eqs"><div class="hw-box hw-box-alleles"><span class="hw-label">Alleles</span><p class="hw-line"><button type="button" class="hw-term hw-p" aria-label="p: what it means" data-meaning="<strong>p</strong> is the frequency of the dominant allele (A): the proportion of all the alleles of this gene in the gene pool that are A. For example, p = 0.7 means 70% of the alleles are A.">p</button> + <button type="button" class="hw-term hw-q" aria-label="q: what it means" data-meaning="<strong>q</strong> is the frequency of the recessive allele (a): the proportion of all the alleles of this gene in the gene pool that are a. For example, q = 0.3 means 30% of the alleles are a.">q</button> = <button type="button" class="hw-term hw-one" aria-label="1 in p + q = 1: what it means" data-meaning="<strong>1</strong> means 100% of the alleles of this gene in the gene pool. Every copy is A or a, so the two allele frequencies add up to 100%: p + q = 1.">1</button></p></div><div class="hw-box hw-box-genotypes"><span class="hw-label">Genotypes</span><p class="hw-line"><button type="button" class="hw-term hw-p2" aria-label="p squared: what it means" data-meaning="<strong>p²</strong> is the frequency of homozygous dominant individuals (AA): p × p, because both alleles are A.">p²</button> + <button type="button" class="hw-term hw-pq" aria-label="2pq: what it means" data-meaning="<strong>2pq</strong> is the frequency of heterozygous individuals (Aa), the carriers. Aa can form two ways: A from the mother and a from the father, or a from the mother and A from the father. So pq + qp = 2pq.">2pq</button> + <button type="button" class="hw-term hw-q2" aria-label="q squared: what it means" data-meaning="<strong>q²</strong> is the frequency of homozygous recessive individuals (aa): q × q, because both alleles are a. These individuals show the recessive phenotype.">q²</button> = <button type="button" class="hw-term hw-one" aria-label="1 in p² + 2pq + q² = 1: what it means" data-meaning="<strong>1</strong> means 100% of the population. Every individual is AA, Aa or aa, so the three genotype frequencies add up to 100%: p² + 2pq + q² = 1.">1</button></p></div><p class="hw-meaning" aria-live="polite">Tap or point to a term to see what it means.</p></div>`
  },
  "hardy/2": {
   h: 130,
   title: "From q to p",
   alt: "p plus q equals 1. q equals 0.3. p equals 1 minus 0.3, left for you to work out.",
   caption: "The two allele frequencies always add to 1.",
   art: `<text x="150" y="32" text-anchor="middle"><tspan class="hwc-p">p</tspan> + <tspan class="hwc-q">q</tspan> = 1</text><text x="150" y="66" text-anchor="middle"><tspan class="hwc-q">q</tspan> = 0.3</text><text x="150" y="104" text-anchor="middle" font-weight="700"><tspan class="hwc-p">p</tspan> = 1 − 0.3 = ?</text>`
  },
  "hardy/3": {
   h: 168,
   title: "Each genotype has its own term",
   alt: "Three rows. AA, homozygous dominant, has frequency p squared. Aa, heterozygous, has frequency 2pq. aa, homozygous recessive, has frequency q squared.",
   caption: "Each term is the frequency (share) of one genotype in the population.",
   art: `<rect x="6" y="10" width="288" height="44" rx="9" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="34" y="38" text-anchor="middle" font-weight="700">AA</text><text x="150" y="38" text-anchor="middle" font-size="14">homozygous dominant</text><text x="262" y="38" text-anchor="middle" font-weight="700"><tspan class="hwc-p2">p²</tspan></text><rect x="6" y="62" width="288" height="44" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="34" y="90" text-anchor="middle" font-weight="700">Aa</text><text x="150" y="90" text-anchor="middle" font-size="14">heterozygous</text><text x="262" y="90" text-anchor="middle" font-weight="700"><tspan class="hwc-pq">2pq</tspan></text><rect x="6" y="114" width="288" height="44" rx="9" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="34" y="142" text-anchor="middle" font-weight="700">aa</text><text x="150" y="142" text-anchor="middle" font-size="14">homozygous recessive</text><text x="262" y="142" text-anchor="middle" font-weight="700"><tspan class="hwc-q2">q²</tspan></text>`
  },
  "hardy/4": {
   h: 170,
   title: "Putting numbers into the terms",
   alt: "With p equal to 0.7 and q equal to 0.3: AA is p squared, 0.7 times 0.7, which is 0.49. Aa is 2pq, 2 times 0.7 times 0.3, left for you to work out. aa is q squared, 0.3 times 0.3, which is 0.09.",
   caption: "Squaring means multiplying a number by itself. Don't forget the 2 in 2pq.",
   art: `<text x="150" y="24" text-anchor="middle" font-weight="700"><tspan class="hwc-p">p</tspan> = 0.7,  <tspan class="hwc-q">q</tspan> = 0.3</text><text x="30" y="66" text-anchor="middle" font-weight="700">AA</text><text x="82" y="66" text-anchor="middle"><tspan class="hwc-p2">p²</tspan></text><text x="180" y="66" text-anchor="middle" font-size="15">0.7 × 0.7</text><text x="266" y="66" text-anchor="middle" font-size="15">= 0.49</text><text x="30" y="110" text-anchor="middle" font-weight="700">Aa</text><text x="82" y="110" text-anchor="middle"><tspan class="hwc-pq">2pq</tspan></text><text x="180" y="110" text-anchor="middle" font-size="15">2 × 0.7 × 0.3</text><text x="266" y="110" text-anchor="middle" font-size="15">= ?</text><text x="30" y="154" text-anchor="middle" font-weight="700">aa</text><text x="82" y="154" text-anchor="middle"><tspan class="hwc-q2">q²</tspan></text><text x="180" y="154" text-anchor="middle" font-size="15">0.3 × 0.3</text><text x="266" y="154" text-anchor="middle" font-size="15">= 0.09</text>`
  },
  "hardy/5": {
   h: 136,
   title: "The genotypes add up to 1",
   alt: "AA plus Aa plus aa is everyone in the population, so p squared plus 2pq plus q squared equals 1. 0.49 plus an unknown plus 0.09 equals 1.",
   caption: "Every individual is AA, Aa or aa.",
   art: `<text x="150" y="30" text-anchor="middle">AA + Aa + aa = everyone</text><text x="150" y="70" text-anchor="middle" font-weight="700"><tspan class="hwc-p2">p²</tspan> + <tspan class="hwc-pq">2pq</tspan> + <tspan class="hwc-q2">q²</tspan> = 1</text><text x="150" y="116" text-anchor="middle">0.49 + ? + 0.09 = 1</text>`
  },
  "hardy/6": {
   h: 184,
   title: "Allele or genotype?",
   alt: "Two boxes. Allele frequencies are p and q. Genotype frequencies are p squared, 2pq and q squared.",
   caption: "A squared term or a 2pq is always about genotypes (individuals), not alleles.",
   art: `<rect x="10" y="14" width="130" height="156" rx="10" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="75" y="40" text-anchor="middle" font-weight="700">Allele</text><text x="75" y="62" text-anchor="middle" font-size="13">frequencies</text><text x="75" y="106" text-anchor="middle"><tspan class="hwc-p">p</tspan></text><text x="75" y="138" text-anchor="middle"><tspan class="hwc-q">q</tspan></text><rect x="160" y="14" width="130" height="156" rx="10" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="225" y="40" text-anchor="middle" font-weight="700">Genotype</text><text x="225" y="62" text-anchor="middle" font-size="13">frequencies</text><text x="225" y="98" text-anchor="middle"><tspan class="hwc-p2">p²</tspan></text><text x="225" y="126" text-anchor="middle"><tspan class="hwc-pq">2pq</tspan></text><text x="225" y="154" text-anchor="middle"><tspan class="hwc-q2">q²</tspan></text>`
  },
  "hardy/7": {
   h: 198,
   title: "Who shows the recessive phenotype?",
   alt: "Three boxes. AA has the dominant phenotype and frequency p squared. Aa has the dominant phenotype and frequency 2pq. aa has the recessive phenotype and frequency q squared. 9% of the population show the recessive phenotype.",
   caption: "Change 9% to a decimal: ⟦9|100⟧ = 0.09. A frequency of 1 is 100%, so 0.09 is 9%.",
   art: `<text x="150" y="18" text-anchor="middle" font-size="14">Phenotype shown by each genotype</text><rect x="6" y="28" width="90" height="98" rx="9" fill="#e4f1ee" stroke="#32776d" stroke-width="2"/><text x="51" y="54" text-anchor="middle" font-weight="700">AA</text><text x="51" y="84" text-anchor="middle">dominant</text><text x="51" y="113" text-anchor="middle"><tspan class="hwc-p2">p²</tspan></text><rect x="105" y="28" width="90" height="98" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="54" text-anchor="middle" font-weight="700">Aa</text><text x="150" y="84" text-anchor="middle">dominant</text><text x="150" y="113" text-anchor="middle"><tspan class="hwc-pq">2pq</tspan></text><rect x="204" y="28" width="90" height="98" rx="9" fill="#f8efe1" stroke="#a76125" stroke-width="2"/><text x="249" y="54" text-anchor="middle" font-weight="700">aa</text><text x="249" y="84" text-anchor="middle">recessive</text><text x="249" y="113" text-anchor="middle"><tspan class="hwc-q2">q²</tspan></text><text x="150" y="156" text-anchor="middle">9% show the recessive phenotype</text><text x="150" y="184" text-anchor="middle" font-weight="700">Which term equals 0.09?</text>`
  },
  "hardy/8": {
   h: 160,
   title: "From q² to q",
   alt: "q squared equals 0.09. q equals the square root of 0.09, left for you to work out. The square root is the number that gives 0.09 when multiplied by itself.",
   caption: "",
   art: `<text x="150" y="34" text-anchor="middle"><tspan class="hwc-q2">q²</tspan> = 0.09</text><path d="M150 48L150 82M146.2 75.0L150 82L153.8 75.0" stroke="#344958" stroke-width="2.5" fill="none"/><text x="178" y="70" text-anchor="start" font-size="14">square root</text><text x="150" y="114" text-anchor="middle" font-weight="700"><tspan class="hwc-q">q</tspan> = √0.09 = ?</text><text x="150" y="146" text-anchor="middle" font-size="14">? × ? = 0.09</text>`
  },
  "hardy/9": {
   h: 170,
   title: "Carriers",
   alt: "Carriers are heterozygous, genotype Aa, with frequency 2pq. 2pq equals 2 times 0.7 times 0.3, left for you to work out.",
   caption: "",
   art: `<rect x="70" y="14" width="160" height="58" rx="9" fill="#edf1f6" stroke="#537a94" stroke-width="2"/><text x="150" y="38" text-anchor="middle" font-weight="700">Carriers: Aa</text><text x="150" y="60" text-anchor="middle" font-size="14">frequency <tspan class="hwc-pq">2pq</tspan></text><text x="150" y="106" text-anchor="middle" font-weight="700"><tspan class="hwc-pq">2pq</tspan> = 2 × 0.7 × 0.3 = ?</text><text x="150" y="146" text-anchor="middle" font-size="14"><tspan class="hwc-p">p</tspan> = 0.7, <tspan class="hwc-q">q</tspan> = 0.3</text>`
  },
  "hardy/10": {
   h: 150,
   title: "From a frequency to a number",
   alt: "The frequency of carriers is 0.42. The population is 500 people. The number of carriers is 0.42 times 500, left for you to work out.",
   caption: "Multiply by the population size only when the question asks how many individuals. For a percentage, multiply the frequency by 100: 0.42 is 42%.",
   art: `<text x="150" y="32" text-anchor="middle">Frequency of carriers = 0.42</text><text x="150" y="64" text-anchor="middle">Population = 500</text><text x="150" y="110" text-anchor="middle" font-weight="700">Number = 0.42 × 500 = ?</text>`
  },
  "hardy/11": {
   title: "Move q and watch the genotypes",
   caption: "The bar shows the whole population as 1 (100%).",
   html: `<div class="hw-live" data-hw-live><label class="hw-live-label">Frequency of the recessive allele, <span class="hwc-q">q</span>: <output data-out="q">0.30</output><input type="range" min="0.05" max="0.95" step="0.05" value="0.3" aria-label="Frequency of the recessive allele, q"></label><table class="hw-live-table"><caption class="sr-only">Allele and genotype frequencies for the chosen q</caption><tbody><tr><th scope="row"><span class="hwc-p">p</span></th><td>allele A</td><td data-out="p">0.70</td></tr><tr><th scope="row"><span class="hwc-q">q</span></th><td>allele a</td><td data-out="qq">0.30</td></tr><tr><th scope="row"><span class="hwc-p2">p²</span></th><td>AA</td><td data-out="AA">0.49</td></tr><tr><th scope="row"><span class="hwc-pq">2pq</span></th><td>Aa (carriers)</td><td data-out="Aa">0.42</td></tr><tr><th scope="row"><span class="hwc-q2">q²</span></th><td>aa</td><td data-out="aa">0.09</td></tr></tbody></table><div class="hw-live-bar" aria-hidden="true"><span class="hw-seg hw-seg-AA" style="width:49%"></span><span class="hw-seg hw-seg-Aa" style="width:42%"></span><span class="hw-seg hw-seg-aa" style="width:9%"></span></div><p class="hw-live-note" data-out="note" aria-live="polite"></p></div>`
  },
  "hardy/12": {
   title: "Estimate q from a sample",
   caption: "Simulated population. You can see phenotypes only, as in a real survey.",
   html: `<div class="hw-sample" data-hw-sample><label>Sample size <select><option value="50">50 individuals</option><option value="200">200 individuals</option><option value="1000">1000 individuals</option></select></label><div class="hw-sample-buttons"><button type="button" class="btn" data-act="take">Take a sample</button><button type="button" class="btn" data-act="reveal">Show the true q</button><button type="button" class="btn" data-act="new">New population</button></div><div class="hw-sample-out" aria-live="polite"><p>Take a sample to see an estimate of q.</p></div><ul class="hw-sample-log" aria-label="Your estimates so far"></ul></div>`
  }
 };
 window.ALevelGuidedFigures = {render(family,index) {
  const f=figures[family+"/"+index]; if(!f)return "";
  if(f.html)return `<figure class="kc-visual hw-figure"><div class="kc-visual-heading"><strong>${f.title}</strong></div><div class="kc-visual-art kc-visual-art-compact">${f.html}</div>${f.caption ? `<figcaption>${f.caption}</figcaption>` : ""}</figure>`;
  return `<figure class="kc-visual"><div class="kc-visual-heading"><strong>${f.title}</strong></div><div class="kc-visual-art kc-visual-art-compact"><svg viewBox="0 0 300 ${f.h||290}" role="img" aria-label="${f.alt}" xmlns="http://www.w3.org/2000/svg" style="font:16px system-ui,sans-serif;fill:#233e4c${["osmosis", "dihybrid", "hardy"].includes(family) || (family === "pressures" && index === 0) ? ";max-width:320px;margin:auto" : ""}">${f.art}</svg></div>${f.table || ""}${f.caption ? `<figcaption>${f.caption}</figcaption>` : ""}</figure>`;
 }};
})();

// Hardy–Weinberg terms: tap, click, hover or focus a term to show its meaning under the equations.
(function () {
 function show(term) {
  const box = term.closest(".hw-eqs");
  if (!box) return;
  box.querySelectorAll(".hw-term[aria-pressed]").forEach(other => other.removeAttribute("aria-pressed"));
  term.setAttribute("aria-pressed", "true");
  const meaning = box.querySelector(".hw-meaning");
  meaning.innerHTML = term.dataset.meaning;
  meaning.className = "hw-meaning " + [...term.classList].find(name => name !== "hw-term" && name.startsWith("hw-"));
 }
 if (typeof document === "undefined") return;
 for (const type of ["click", "focusin", "mouseover"])
  document.addEventListener(type, event => {
   const term = event.target.closest?.(".hw-term");
   if (term) show(term);
  });
})();

// Hardy–Weinberg live slider and sampling figures (moved from the retired explorer page, December 2026).
(function () {
 if (typeof document === "undefined") return;
 const f = (x, d = 2) => x.toFixed(d);
 function live(root) {
  const q = Math.round(parseFloat(root.querySelector("input").value) * 100) / 100, p = 1 - q;
  const g = {AA: p * p, Aa: 2 * p * q, aa: q * q};
  const out = name => root.querySelector(`[data-out="${name}"]`);
  out("q").textContent = f(q); out("p").textContent = f(p); out("qq").textContent = f(q);
  for (const k of ["AA", "Aa", "aa"]) { out(k).textContent = f(g[k]); root.querySelector(".hw-seg-" + k).style.width = (g[k] * 100) + "%"; }
  out("note").textContent = `aa (recessive phenotype): ${f(g.aa * 100, 0)}% of the population. Carriers (Aa): ${f(g.Aa * 100, 0)}%.`;
 }
 function sample(root, act) {
  const st = root._hw || (root._hw = {});
  if (act === "new" || st.q == null) { st.q = Math.round((0.1 + Math.floor(Math.random() * 9) * 0.05) * 100) / 100; root.querySelector(".hw-sample-log").innerHTML = ""; }
  const box = root.querySelector(".hw-sample-out");
  if (act === "new") { box.innerHTML = "<p>A new population is ready. Take a sample.</p>"; return; }
  if (act === "reveal") { box.insertAdjacentHTML("beforeend", `<p><strong>True q for this population: ${f(st.q)}.</strong> Compare it with your estimates.</p>`); return; }
  const n = parseInt(root.querySelector("select").value, 10), aa = st.q * st.q;
  let rec = 0; for (let i = 0; i < n; i++) if (Math.random() < aa) rec++;
  const q2 = rec / n, qe = Math.sqrt(q2);
  box.innerHTML = `<p>Sample of <strong>${n}</strong>: <strong>${rec}</strong> show the recessive phenotype.</p><p><span class="hwc-q2">q²</span> = ⟦${rec}|${n}⟧ = ${f(q2, 3)}, so <span class="hwc-q">q</span> = √${f(q2, 3)} = <strong>${f(qe)}</strong>.</p>`;
  root.querySelector(".hw-sample-log").insertAdjacentHTML("beforeend", `<li>${n} individuals: q ≈ ${f(qe)}</li>`);
 }
 document.addEventListener("input", e => { const r = e.target.closest?.("[data-hw-live]"); if (r) live(r); });
 document.addEventListener("click", e => { const b = e.target.closest?.("[data-hw-sample] [data-act]"); if (b) sample(b.closest("[data-hw-sample]"), b.dataset.act); });
 const css = document.createElement("style");
 css.textContent = `.hw-live label,.hw-sample label{display:block;font-weight:600;margin:.25rem 0 .5rem}.hw-live input[type=range]{display:block;width:100%;margin-top:.35rem;accent-color:#b0461a}.hw-live-table{border-collapse:collapse;width:100%;margin:.25rem 0}.hw-live .hw-live-table th,.hw-live .hw-live-table td{padding:.2rem .4rem;border:0;border-bottom:1px solid #d8dfdc;text-align:left;background:none}.hw-live .hw-live-table td:last-child{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}.hw-live-bar{display:flex;height:18px;border-radius:6px;overflow:hidden;margin:.5rem 0}.hw-seg-AA{background:#2a5aa6}.hw-seg-Aa{background:#7b3c9e}.hw-seg-aa{background:#a3264f}.hw-live-note{margin:.25rem 0 0}.hw-sample select{margin-left:.4rem;font:inherit}.hw-sample-buttons{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.hw-sample-out p{margin:.3rem 0}.hw-sample-log{margin:.3rem 0 0;padding-left:1.2rem}`;
 document.head.append(css);
})();
