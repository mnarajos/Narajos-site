import {alevelSource} from './alevel-source.mjs';
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
// "Show me this word": every Topic 1 card points to a real Learn page, and every mapped word is a real card.
const html=alevelSource();
const ctx={};vm.createContext(ctx);
vm.runInContext(readFileSync("public/alevel/flashcard-data.js","utf8"),ctx);
const start=html.indexOf("var FCLEARN=");assert(start>0,"FCLEARN map is missing");
vm.runInContext(html.slice(start,html.indexOf("\n",start)),ctx);
const a1=html.slice(html.indexOf("DATA.a1={"),html.indexOf("DATA.a2={"));
const concepts=new Set([...a1.matchAll(/\{id:"([a-z0-9]+)",title:"/g)].map(m=>m[1]));
const cards=[...ctx.CARDS.a1,...ctx.CARDS.msw].map(c=>c[1].toLowerCase());
const seen=new Map();
for(const [id,words] of Object.entries(ctx.FCLEARN)){
  assert(concepts.has(id),id+" is not a Topic 1 concept");
  for(const w of words){assert(cards.includes(w),w+" is not a card key word");assert(!seen.has(w),w+" is mapped twice");seen.set(w,id);}
}
for(const c of ctx.CARDS.a1)assert(seen.has(c[1].toLowerCase()),c[1]+" has no Learn page");
assert(seen.has("denaturation"),"denaturation (mark-scheme deck) needs a Learn page");
assert(html.includes('href="#catchup-a1-'),"the link must open the Learn page");
console.log("Flashcard Learn links: "+seen.size+" words mapped to "+new Set(seen.values()).size+" Topic 1 Learn pages");
