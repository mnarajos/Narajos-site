import assert from "node:assert/strict";
import {handleReport,buildMessage,validate,mime} from "../workers/answer-reports/index.js";

function kv(){const m=new Map();return {m,async get(k){return m.has(k)?m.get(k):null;},async put(k,v){m.set(k,String(v));}};}
const env=()=>({REPORTS:kv(),FROM:"reports@narajos.com",TO:"owner@example.com"});
const good={v:1,deck:"a1",id:"a1:k3f9",clue:"The bond that joins the nucleotides in a polynucleotide",answer:"phosphodiester bond",typed:"phosphodiester link"};
const post=(body,headers={})=>new Request("https://narajos.com/api/answer-reports",{method:"POST",headers:{origin:"https://narajos.com","content-type":"application/json",...headers},body:typeof body==="string"?body:JSON.stringify(body)});
const now=new Date("2026-12-21T12:00:00Z");
const outbox=()=>{const sent=[];return {sent,send:async(from,to,raw)=>{sent.push({from,to,raw});}};};

let e=env(),o=outbox();
assert.equal((await handleReport(post(good),e,o.send,now)).status,204);
assert.equal(o.sent.length,1,"One press sends one email");
assert.equal(o.sent[0].to,"owner@example.com");assert.equal(o.sent[0].from,"reports@narajos.com");
assert.match(o.sent[0].raw,/Subject: Answer request: "phosphodiester link" for phosphodiester bond/);
const body=Buffer.from(o.sent[0].raw.split("\r\n\r\n")[1].replace(/\r\n/g,""),"base64").toString();
assert.match(body,/Expected: phosphodiester bond/);assert.match(body,/Typed:    phosphodiester link/);assert.match(body,/Card:     a1:k3f9/);
assert.deepEqual([...e.REPORTS.m.keys()],["meta:day:2026-12-21"],"Nothing is stored except the daily counter");
await handleReport(post(good),e,o.send,now);assert.equal(o.sent.length,2,"A second press sends a second email");

// Refusals send nothing
const refuse=async(req)=>{const x=outbox();const r=await handleReport(req,env(),x.send,now);assert.equal(x.sent.length,0);return r.status;};
assert.equal(await refuse(new Request("https://narajos.com/api/answer-reports",{method:"GET"})),405);
assert.equal(await refuse(post(good,{origin:"https://example.com"})),403);
assert.equal(await refuse(new Request("https://narajos.com/api/answer-reports",{method:"POST",body:JSON.stringify(good)})),403,"A request with no origin is refused");
assert.equal(await refuse(post("not json")),400);
assert.equal(await refuse(post({...good,typed:""})),400);
assert.equal(await refuse(post({...good,v:2})),400);
assert.equal(await refuse(post({...good,deck:"A1!"})),400);
assert.equal(await refuse(post({...good,id:"a2:k3f9"})),400,"The card must belong to the named deck");
assert.equal(await refuse(post("x".repeat(3000))),413);
assert.equal(await refuse(new Request("https://narajos.com/other",{method:"POST"})),404);
assert.equal(validate({...good,typed:"a".repeat(200)}).typed.length,80,"Typed text is capped");
assert.equal(validate({...good,typed:"line\none\u0000two"}).typed,"line one two","Control characters are removed");

// Daily cap protects the inbox; a failed send reports 502 and is not retried by the client.
e=env();e.REPORTS.m.set("meta:day:2026-12-21","100");o=outbox();
assert.equal((await handleReport(post(good),e,o.send,now)).status,429);assert.equal(o.sent.length,0);
assert.equal((await handleReport(post(good),env(),async()=>{throw new Error("down");},now)).status,502);

const text=buildMessage(good,"2026-12-21");
assert(!/\bip\b|cookie|user.?agent/i.test(text.replace("Nothing about the student is collected.","")),"The message must not mention identifying data");
assert.match(mime({from:"a@b.c",to:"d@e.f",subject:"S",text:"é",date:now}),/Content-Transfer-Encoding: base64/);
console.log("Answer report worker checks passed: validation, one email per press, nothing stored, cap and privacy.");
