import {alevelSource} from './alevel-source.mjs';
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
// Topic 1 key-term cards added 12 December 2026 (AQA 7402 section 3.1) and the near-miss guards that go with them.
const html=alevelSource();
const ctx={};vm.createContext(ctx);
// The cards and answer rules are in flashcard-data.js; the matcher is shared; the page wires them together.
vm.runInContext(readFileSync("public/assets/flashcard-match.js","utf8"),ctx);vm.runInContext(readFileSync("public/alevel/flashcard-data.js","utf8"),ctx);
vm.runInContext(html.slice(html.indexOf("var FM="),html.indexOf("function deckName(")),ctx);
const fmatch=vm.runInContext("fmatch",ctx);
const cards=ctx.CARDS;
// Printed in AQA 7402 3.1, so they belong in the Topic 1 deck.
const spec=["monosaccharide","polysaccharide","starch","isomers","triglyceride","phospholipid","saturated","amino acid","dipeptide","polypeptide","secondary structure","tertiary structure","quaternary structure","activation energy","enzyme-substrate complex","non-competitive inhibitor","Benedict's reagent","biuret reagent","nucleotide","complementary base pairing","metabolite","solvent","surface tension","latent heat of vaporisation"];
// Used in AQA mark schemes but not printed in the specification, so they belong in the mark-scheme-words deck.
const markScheme=["denaturation"];
function find(deck,term){return cards[deck].filter(c=>c[1]===term);}
for(const [deck,terms] of [["a1",spec],["msw",markScheme]])for(const term of terms){
  const row=find(deck,term);assert.equal(row.length,1,term+" must appear once in "+deck);
  for(const other of Object.keys(cards))if(other!==deck)assert.equal(find(other,term).length,0,term+" also appears in "+other);
  const answers=[row[0][1],...(row[0][2]||[])];
  for(const word of answers)assert.equal(fmatch(word,answers),"exact",term+" / "+word);
  const clue=row[0][0].toLowerCase();
  for(const word of answers)if(word.length>4)assert(!clue.includes(word.toLowerCase()),term+" is given away by its clue");
  if(deck==="a1")assert(Number.isInteger(row[0][3])&&row[0][3]>=1&&row[0][3]<=5,term+" needs a difficulty from 1 to 5");
}
// Neighbouring terms must not be accepted as slips of each other.
const apart=[["saturated",["unsaturated"]],["unsaturated",["saturated"]],["metabolism",["metabolite","metabolites"]],["metabolite",["metabolism"]],
 ["polysaccharide",["monosaccharide","monosaccharides"]],["disaccharide",["monosaccharide","monosaccharides"]],["monosaccharide",["polysaccharide","polysaccharides"]],
 ["polypeptide",["dipeptide","dipeptides"]],["dipeptide",["polypeptide","polypeptides"]],
 ["tertiary structure",["quaternary structure","quaternary"]],["primary structure",["secondary structure","secondary"]],
 ["competitive inhibitor",["non-competitive inhibitor","noncompetitive inhibitor","non-competitive","noncompetitive"]],
 ["Benedict's reagent",["biuret reagent","biuret","biuret solution","biuret test"]],["glycogen",["starch"]]];
for(const [typed,answers] of apart)assert.equal(fmatch(typed,answers),"",typed+" must not be accepted for "+answers[0]);
// Unambiguous slips and dash variants are still credited.
for(const [typed,answers] of [["monosacharide",["monosaccharide"]],["polysacharide",["polysaccharide"]],["tertary structure",["tertiary structure"]],["triglyseride",["triglyceride"]],
 ["benedicts",["Benedict's reagent","Benedicts reagent","Benedict's solution","Benedict's"]],["enzyme–substrate complex",["enzyme-substrate complex"]],["noncompetitive",["non-competitive inhibitor","noncompetitive"]],["denatured",["denaturation","denatured"]]])
  assert(fmatch(typed,answers),typed+" should be accepted");
console.log("Topic 1 key-term checks passed:",spec.length,"specification terms and",markScheme.length,"mark-scheme term; near-miss guards verified.");
