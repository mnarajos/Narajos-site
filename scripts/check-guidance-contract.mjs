import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function knownRuleIds(){
 return new Set([...fs.readFileSync(path.join(root,'docs/editing-checklist.md'),'utf8')
  .matchAll(/^\| ([A-Z]+-\d{2}) \|/gm)].map(match=>match[1]));
}
export function validateGuidanceBody(body,ids=knownRuleIds()){
 const text=String(body||'').replace(/<!--[\s\S]*?-->/g,''),sections=new Map();
 const headings=[...text.matchAll(/^##\s+([^\n]+)\s*$/gm)];
 headings.forEach((h,i)=>sections.set(h[1].trim().replace(/:$/,'').toLowerCase(),
  text.slice(h.index+h[0].length,headings[i+1]?.index??text.length).trim()));
 const errors=[];
 for(const name of ['standards applied','verification','exceptions and limits']){
  const section=sections.get(name)||'';
  if(!section)errors.push(`Add substantive content under "## ${name}" (HTML comments do not count).`);
 }
 const standards=sections.get('standards applied')||'',verification=sections.get('verification')||'';
 if(!/\bDOC-01\b/.test(standards))errors.push('Standards applied must include DOC-01 and the actual source/scope decision.');
 if(!/\bQA-01\b/.test(verification))errors.push('Verification must include QA-01 and actual checks/results/limits.');
 for(const [name,section] of [['standards applied',standards],['verification',verification]]){
  for(const id of new Set(section.match(/\b[A-Z]+-\d{2}\b/g)||[])){
   if(!ids.has(id))errors.push(`Unknown rule ID ${id}; use docs/editing-checklist.md.`);
  }
  const explanation=section.replace(/\b[A-Z]+-\d{2}\b/g,'').replace(/[^\p{L}\p{N}]/gu,'');
  if(section&&explanation.length<12)errors.push(`${name} needs a concrete explanation, not only rule IDs or checkboxes.`);
 }
 return errors;
}
function checkEntryPoints(){
 const errors=[];
 for(const name of ['AGENTS.md','CLAUDE.md','docs/editing-guide.md','docs/editing-checklist.md','.github/pull_request_template.md']){
  if(!fs.existsSync(path.join(root,name)))errors.push(`Missing guidance entry point: ${name}`);
 }
 if(errors.length)return errors;
 const agents=fs.readFileSync(path.join(root,'AGENTS.md'),'utf8'),claude=fs.readFileSync(path.join(root,'CLAUDE.md'),'utf8');
 for(const target of ['docs/editing-guide.md','docs/editing-checklist.md'])if(!agents.includes(target))errors.push(`AGENTS.md must point to ${target}.`);
 if(!/^@AGENTS\.md\s*$/m.test(claude))errors.push('CLAUDE.md must import @AGENTS.md, not fork the policy.');
 const ids=knownRuleIds();for(const id of ['DOC-01','QA-01'])if(!ids.has(id))errors.push(`Checklist is missing ${id}.`);
 return errors;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const errors=checkEntryPoints(),eventPath=process.argv[2]||process.env.GITHUB_EVENT_PATH;
 if(eventPath){
  const event=JSON.parse(fs.readFileSync(eventPath,'utf8'));
  if(event.pull_request)errors.push(...validateGuidanceBody(event.pull_request.body));
  else console.log('No pull-request payload: checked repository entry points only.');
 }else console.log('No event supplied: PR evidence was not checked.');
 if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
 else console.log('Guidance contract passed. This checks structure, not reading, scientific quality or truth of evidence.');
}
