import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function knownRuleIds(){
 return new Set([...fs.readFileSync(path.join(root,'docs/editing-checklist.md'),'utf8')
  .matchAll(/^\| ([A-Z]+-\d{2}) \|/gm)].map(match=>match[1]));
}
export const changeTypes=['documentation','content','assessment','visual','layout','navigation','shared-controls','external-resource','tooling'];
const requiredRules={content:['SCI-01','LRN-01'],assessment:['SCI-01','ASM-01'],visual:['SCI-01','VIS-01'],layout:['UI-01'],navigation:['NAV-01'],'shared-controls':['UI-01','NAV-01'],'external-resource':['SCI-01','EXT-01']};
const policyDocs=new Set(['docs/editing-guide.md','docs/editing-checklist.md','docs/learning-and-ui-standards.md','docs/teaching-content-standards.md','docs/course-skin-standard.md','docs/visual-conventions.md','docs/diagram-standard.md','docs/instructional-language-standard.md','docs/learning-sequence-and-progression-standard.md']);
export function isSafeguardFile(file){
 return ['AGENTS.md','CLAUDE.md'].includes(file)||file.startsWith('.github/')||/^scripts\/check-.*\.mjs$/.test(file)||policyDocs.has(file)||/^docs\/[^/]*standards?\.md$/i.test(file)||/^docs\/[^/]*checklist\.md$/i.test(file);
}
function field(section,label){
 for(const line of section.split('\n')){
  const clean=line.replace(/^\s*[-*]\s+/,'').replace(/\*\*/g,'').trim(),colon=clean.indexOf(':');
  if(colon>=0&&clean.slice(0,colon).toLowerCase()===label.toLowerCase())return clean.slice(colon+1).trim();
 }
 return '';
}
export function validateGuidanceBody(body,ids=knownRuleIds(),context={}){
 let fence=null;
 const text=String(body||'').replace(/<!--[\s\S]*?-->/g,'').split('\n').filter(line=>{
  const mark=line.match(/^ {0,3}(`{3,}|~{3,})/);
  if(fence){if(mark&&mark[1][0]===fence[0]&&mark[1].length>=fence.length)fence=null;return false;}
  if(mark){fence=mark[1];return false;}return true;
 }).join('\n'),sections=new Map(),errors=[];
 const headings=[...text.matchAll(/^##\s+([^\n]+)\s*$/gm)];
 headings.forEach((h,i)=>{
  const name=h[1].trim().replace(/:$/,'').toLowerCase();
  if(sections.has(name))errors.push(`Duplicate section: ${name}.`);
  sections.set(name,text.slice(h.index+h[0].length,headings[i+1]?.index??text.length).trim());
 });
 const get=name=>sections.get(name)||'';
 for(const name of ['scope','standards applied','verification','exceptions and limits']){
  if(!get(name))errors.push(`Add substantive content under "## ${name}" (HTML comments do not count).`);
 }
 const standards=get('standards applied'),verification=get('verification'),scope=get('scope');
 const types=field(scope,'Change types').split(/[,;]/).map(x=>x.replace(/`/g,'').trim().toLowerCase().replace(/\s+/g,'-')).filter(Boolean);
 if(!types.length)errors.push(`Scope needs Change types: ${changeTypes.join(', ')} (select relevant types).`);
 for(const type of types)if(!changeTypes.includes(type))errors.push(`Unknown change type ${type}; use ${changeTypes.join(', ')}.`);
 for(const label of ['Courses','Routes'])if(!field(scope,label))errors.push(`Scope needs ${label}: name the affected scope or explain why not applicable.`);
 const referenced=new Set(standards.match(/\b[A-Z]+-\d{2}\b/g)||[]),needed=new Set(['DOC-01']);
 for(const type of types)for(const id of requiredRules[type]||[])needed.add(id);
 for(const id of needed)if(!referenced.has(id))errors.push(`Standards applied must include ${id} and its concrete decision for this scope.`);
 if(!/\bQA-01\b/.test(verification))errors.push('Verification must include QA-01 and actual checks/results/limits.');
 for(const [name,section] of [['standards applied',standards],['verification',verification]]){
  for(const id of new Set(section.match(/\b[A-Z]+-\d{2}\b/g)||[]))if(!ids.has(id))errors.push(`Unknown rule ID ${id}; use docs/editing-checklist.md.`);
  const explanation=section.replace(/\b[A-Z]+-\d{2}\b/g,'').replace(/[^\p{L}\p{N}]/gu,'');
  if(section&&explanation.length<12)errors.push(`${name} needs a concrete explanation, not only rule IDs or checkboxes.`);
 }
 const head=field(verification,'Head reviewed').replace(/`/g,'').toLowerCase();
 if(!/^[a-f0-9]{40}$/.test(head))errors.push('Verification needs Head reviewed: the full current PR head SHA.');
 else if(context.headSha&&head!==context.headSha.toLowerCase())errors.push(`Head reviewed is stale; current PR head is ${context.headSha}. Review the diff and refresh the evidence record; do not rerun unrelated tests without a reason.`);
 for(const label of ['Current checks','Earlier checks','Not run'])if(!field(verification,label))errors.push(`Verification needs ${label}: record results/commit applicability, or None with a truthful explanation.`);
 const files=context.changedFiles||[];
 if(files.some(file=>/^(public|sim-src)\//.test(file))&&!types.some(t=>!['documentation','tooling'].includes(t)))errors.push('Learner-resource files changed: declare the actual content/assessment/visual/navigation/control/external scope, not documentation/tooling only.');
 if(types.some(t=>['navigation','shared-controls'].includes(t))){
  for(const label of ['Journeys','State'])if(!field(get('preservation'),label))errors.push(`Navigation/control changes need ## Preservation with ${label}: affected direct/return journeys and draft/feedback/progress evidence or a specific limit.`);
 }
 if(types.some(t=>['content','assessment'].includes(t))){
  for(const label of ['Learning objective','Reuse and gap'])if(!field(scope,label))errors.push(`Content/assessment scope needs ${label}: state the bounded objective and retained material/gap.`);
  for(const label of ['Navigation','Learning content','Scientific review','Journey verification'])if(!field(get('completion claims'),label))errors.push(`Content/assessment changes need ## Completion claims with ${label}: distinguish implemented/authored/reviewed/verified from partial or not done.`);
 }
 if(files.some(isSafeguardFile)){
  const safeguard=get('safeguard changes'),impact=field(safeguard,'Impact').toLowerCase();
  if(!['unchanged','clarification','stronger','weaker','mixed'].includes(impact))errors.push('Safeguard files changed: add ## Safeguard changes and Impact: unchanged, clarification, stronger, weaker or mixed.');
  for(const label of ['Reason','Authorisation'])if(!field(safeguard,label))errors.push(`Safeguard changes need ${label}: explain the policy/test change and authorised reason; green CI alone is not a reason to weaken it.`);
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
  if(event.pull_request){
   const filesPath=process.argv[3]||process.env.GUIDANCE_FILES_PATH;
   if(!/^[a-f0-9]{40}$/i.test(event.pull_request.head?.sha||''))errors.push('PR payload is missing its head SHA; cannot verify the reviewed commit.');
   if(!filesPath)errors.push('PR validation requires the changed-file JSON list; safeguard scope cannot be skipped.');
   else{
    const changedFiles=JSON.parse(fs.readFileSync(filesPath,'utf8'));
    if(!Array.isArray(changedFiles)||changedFiles.some(file=>typeof file!=='string'))errors.push('Changed-file JSON must be an array of paths.');
    else errors.push(...validateGuidanceBody(event.pull_request.body,knownRuleIds(),{headSha:event.pull_request.head?.sha,changedFiles}));
   }
  }
  else console.log('No pull-request payload: checked repository entry points only.');
 }else console.log('No event supplied: PR evidence was not checked.');
 if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
 else console.log('Guidance contract passed. This checks structure, not reading, scientific quality or truth of evidence.');
}
