import assert from "node:assert/strict";
import {handleReport,sendDigest,buildDigest,validate,mime} from "../workers/answer-reports/index.js";

function kv(){const m=new Map();return {m,async get(k,t){const v=m.get(k);return v===undefined?null:t==="json"?JSON.parse(v):v;},async put(k,v){m.set(k,String(v));},async delete(k){m.delete(k);},
 async list({prefix}){return {keys:[...m.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name})),list_complete:true};}};}
const env=()=>({REPORTS:kv(),FROM:"reports@narajos.com",TO:"support@narajos.com"});
const good={v:1,deck:"a1",id:"a1:k3f9",clue:"The bond that joins the nucleotides in a polynucleotide",answer:"phosphodiester bond",typed:"phosphodiester link"};
const post=(body,headers={})=>new Request("https://narajos.com/api/answer-reports",{method:"POST",headers:{origin:"https://narajos.com","content-type":"application/json",...headers},body:typeof body==="string"?body:JSON.stringify(body)});
const now=new Date("2026-12-21T12:00:00Z");

let e=env();
assert.equal((await handleReport(post(good),e,now)).status,204);
assert.equal((await handleReport(post({...good,typed:"Phosphodiester  LINK"}),e,now)).status,204,"Case and spacing must merge into one report");
const stored=[...e.REPORTS.m.entries()].filter(([k])=>k.startsWith("r:"));
assert.equal(stored.length,1);
const rec=JSON.parse(stored[0][1]);
assert.equal(rec.count,2);
assert.deepEqual(Object.keys(rec).sort(),["answer","clue","count","deck","first","id","typed"],"A report must hold nothing but the word, the card and a count");
assert.equal((await handleReport(new Request("https://narajos.com/api/answer-reports",{method:"GET"}),e,now)).status,405);
assert.equal((await handleReport(post(good,{origin:"https://example.com"}),e,now)).status,403);
assert.equal((await handleReport(new Request("https://narajos.com/api/answer-reports",{method:"POST",body:JSON.stringify(good)}),e,now)).status,403,"A request with no origin is refused");
assert.equal((await handleReport(post("not json"),e,now)).status,400);
assert.equal((await handleReport(post({...good,typed:""}),e,now)).status,400);
assert.equal((await handleReport(post({...good,v:2}),e,now)).status,400);
assert.equal((await handleReport(post({...good,deck:"A1!"}),e,now)).status,400);
assert.equal((await handleReport(post({...good,id:"a2:k3f9"}),e,now)).status,400,"The card must belong to the named deck");
assert.equal((await handleReport(post("x".repeat(3000)),e,now)).status,413);
assert.equal((await handleReport(new Request("https://narajos.com/other",{method:"POST"}),e,now)).status,404);
assert.equal(validate({...good,typed:"a".repeat(200)}).typed.length,80,"Typed text is capped");
assert.equal(validate({...good,typed:"line\none\u0000two"}).typed,"line one two","Control characters are removed");

// Daily cap
e=env();e.REPORTS.m.set("meta:day:2026-12-21","500");
assert.equal((await handleReport(post(good),e,now)).status,429);

// Digest: merged, counted, sent once, then cleared. Nothing to send means no email.
e=env();
for(const t of ["phosphodiester link","phosphodiester link","phosphodiester linkage"])await handleReport(post({...good,typed:t}),e,now);
const sent=[];
const result=await sendDigest(e,async(from,to,raw)=>{sent.push({from,to,raw});},now);
assert.deepEqual(result,{sent:true,reports:2});
assert.equal(sent.length,1);assert.equal(sent[0].to,"support@narajos.com");
assert.match(sent[0].raw,/Subject: Narajos answer reports, 2026-12-21/);
assert.equal([...e.REPORTS.m.keys()].filter(k=>k.startsWith("r:")).length,0,"Reports are deleted once sent");
assert.deepEqual(await sendDigest(e,async()=>{throw new Error("must not send");},now),{sent:false,reports:0});
const text=buildDigest([{...good,count:7,first:"2026-12-20"},{...good,typed:"other",count:1,first:"2026-12-21"}],"2026-12-21");
assert.match(text,/8 presses on 2 different answers/);assert.match(text,/\(7 times; first seen 2026-12-20\)/);
assert(!/ip|cookie|user.?agent/i.test(text.replace(/Nothing about the students is collected\./,"")),"The digest must not mention identifying data");
assert.match(mime({from:"a@b.c",to:"d@e.f",subject:"S",text:"é",date:now}),/Content-Transfer-Encoding: base64/);
console.log("Answer report worker checks passed: validation, merging, cap, digest, clean-up and privacy.");
