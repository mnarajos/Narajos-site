import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const read=p=>readFileSync("public/"+p,"utf8");
const memory=new Map();
const window={addEventListener(){}};
const document={getElementById(){return {};}};
const localStorage={getItem(k){return memory.has(k)?memory.get(k):null;},setItem(k,v){memory.set(k,String(v));},removeItem(k){memory.delete(k);}};
const ctx=vm.createContext({window,document,localStorage,console,Date,Math});
for(const f of ["assets/spaced-review.js","human-biology/content-f170.js","human-biology/cards-f171.js","human-biology/key-terms.js","human-biology/key-terms-app.js"])vm.runInContext(read(f),ctx,{filename:f});
const data=window.KeystoneHumanKeyTermData,api=window.KeystoneHumanKeyTerms;
assert(Array.isArray(data)&&data.length>=10,"Key-term decks missing");
const f170=new Set(window.KeystoneHumanData.areas.flatMap(a=>a.sections.map(s=>s.id)));
const f171=new Set(["1.1","1.2.1","1.2.2","1.3.1","1.3.2","2.1","2.2","2.3","3.1","3.2.1","3.2.2","4.1","4.2.1","4.2.2","5.1.1","5.1.2","5.2","5.3"]);
const ids=new Set();let total=0;
for(const [unit,section,title,cards] of data){
 assert(unit==="f170"||unit==="f171","Unknown unit "+unit);
 assert((unit==="f170"?f170:f171).has(section),"Section "+unit+" "+section+" does not exist in the sentence-card decks");
 assert(!ids.has(unit+section),"Duplicate deck "+unit+section);ids.add(unit+section);
 assert(title&&cards.length>=6,"Deck too small: "+section);
 const answers=new Set();
 for(const [clue,term,alt,diff] of cards){
  total++;
  assert(clue.length>15&&clue.length<150,"Clue length: "+clue);
  assert(term&&term.length<45,"Term: "+term);
  assert(Array.isArray(alt),"Alternatives must be an array: "+term);
  assert(Number.isInteger(diff)&&diff>=1&&diff<=5,"Difficulty 1-5: "+clue);
  const lower=clue.toLowerCase();
  if(term.length>3&&!/^\d/.test(term))assert(!lower.includes(term.toLowerCase()),"Clue gives away its answer: "+clue);
  answers.add(term.toLowerCase());
 }
}
assert(total>=400,"Expected at least 400 key-term cards");
const have=new Set(data.filter(d=>d[0]==="f170").map(d=>d[1]));assert.equal(have.size,28,"Every F170 section needs a key-term deck");
assert.equal(new Set(data.filter(d=>d[0]==="f171").map(d=>d[1])).size,18,"Every F171 subtopic heading needs a key-term deck");
const first=api.decks[0].cards[0];
assert.equal(api.check(first.a,first),"ok");
assert.equal(api.check("Golgi body",first),"ok","alias accepted");
assert.equal(api.check("golgi aparatus",first),"near","one slip in a long word is a spelling near-match");
assert.equal(api.check("ribosome",first),false);
const pelletCard=api.decks.find(d=>d.id==="1.1.2").cards.find(c=>c.a==="pellet");
assert.equal(api.check("pellat",pelletCard),"near");
const ciliaCard=api.decks.find(d=>d.id==="1.1.1").cards.find(c=>c.a==="cilia");
assert.equal(api.check("cilla",ciliaCard),false,"words under six letters must be exact");
assert.equal(api.check("",ciliaCard),false);
function lev(a,b){const p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let prev=p[0];p[0]=i;for(let j=1;j<=b.length;j++){const t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=t;}}return p[b.length];}
const terms=[...new Set(api.decks.flatMap(d=>d.cards.map(c=>c.a.toLowerCase())))].filter(t=>t.length>=6&&!/\d/.test(t));
for(let i=0;i<terms.length;i++)for(let j=i+1;j<terms.length;j++)assert(lev(terms[i],terms[j])>1,"Two different answers are one slip apart, so a spelling near-match could hide a wrong answer: "+terms[i]+" / "+terms[j]);
const pool=api.decks.flatMap(d=>d.cards);
assert.equal(api.pickRound(pool).length,10);
assert(api.pickRound(pool).every((c,i,a)=>i===0||a[i-1].diff<=c.diff),"Round goes easiest to hardest");
console.log("Human Biology key terms OK: "+data.length+" decks, "+total+" cards");
