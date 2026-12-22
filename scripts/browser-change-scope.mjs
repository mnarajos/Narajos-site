// Conservative browser selection. Unknown changes always keep the full suite.
import {readFileSync, readdirSync, appendFileSync} from 'node:fs';
import {resolve, basename, extname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export function parseChanges(raw) {
  const fields=raw.split('\0');
  if(fields.at(-1)==='')fields.pop();
  const changes=[];
  for(let i=0;i<fields.length;){
    const status=fields[i++],path=fields[i++];
    if(!/^[ACDMRTUXB][0-9]*$/.test(status)||!path)throw Error('Invalid git change record');
    const change={status,path};
    if(/^[RC]/.test(status)){change.oldPath=path;change.path=fields[i++];if(!change.path)throw Error('Missing rename destination');}
    changes.push(change);
  }
  return changes;
}

// Actions checks out the synthetic merge commit. Its two parents let us inspect
// the actual integration diff without fetching the repository's complete history.
export function mergeDiffRange(pr,sha,parents) {
  if(!pr||![pr.base?.sha,pr.head?.sha,sha].every(value=>/^[a-f0-9]{40}$/.test(value||'')))return null;
  return parents.length===2&&parents[0]===pr.base.sha&&parents[1]===pr.head.sha
    ?[pr.base.sha,sha]:null;
}

function prose(path) {
  return /^docs\/.*\.(md|txt|rst|png|jpe?g|webp|pdf)$/i.test(path)||
    /^(README|AGENTS|CLAUDE|CONTRIBUTING|CHANGELOG)\.md$/.test(path)||
    path==='.github/pull_request_template.md';
}
function bank(path) {
  return /^public\/assets\/own-photos\/bank\/own-\d+\.webp$/.test(path)||
    /^public\/assets\/diagram-bank\/[a-zA-Z0-9_-]+\.svg$/.test(path);
}
function files(root) {
  return readdirSync(root,{withFileTypes:true}).flatMap(entry=>{
    const path=resolve(root,entry.name);
    // A symlink could point outside the reviewed tree: do not assume it is inert.
    if(entry.isSymbolicLink())throw Error('Cannot classify a symlink in public/');
    return entry.isDirectory()?files(path):[path];
  });
}

// Until 22 December 2026 the browser workflow started only when one of these paths changed, and a
// separate gate passed at once for anything else. The workflow now starts on every pull request, so
// that its own gate job can report without a second job waiting for it; a pull request that touches
// none of these paths is skipped exactly as it was before.
export function coveredByBrowserTests(changes) {
  const covered=path=>/^(?:public|scripts)\//.test(path||'')||path==='.github/workflows/browser-smoke.yml';
  return changes.some(change=>covered(change.path)||covered(change.oldPath));
}

export function classifyChanges(changes,root=process.cwd()) {
  const full=reason=>({browserRequired:true,scope:'full',reason});
  if(!changes.length)return full('No complete change list; keep full coverage.');
  if(changes.some(c=>c.oldPath))return full('Renamed/copied files need full coverage.');
  if(changes.every(c=>prose(c.path)))return {browserRequired:false,scope:'docs',reason:'Only prose/documentation illustrations changed.'};
  const assets=changes.filter(c=>!prose(c.path));
  if(!assets.every(c=>c.status==='A'&&bank(c.path)))return full('Code, data, existing assets or an unknown path changed.');
  const added=new Set(assets.map(c=>resolve(root,c.path)));
  try {
    for(const asset of assets){
      const content=readFileSync(resolve(root,asset.path));
      if(extname(asset.path)==='.webp'){
        if(content.length<30||content.toString('ascii',0,4)!=='RIFF'||content.toString('ascii',8,12)!=='WEBP')return full('A bank image needs inspection.');
      }else{
        // XML parsing rejects malformed SVG; disallow active/external content on the fast path.
        execFileSync('python3',['-c','import sys,xml.etree.ElementTree as E; r=E.parse(sys.argv[1]).getroot(); assert r.tag in ("svg","{http://www.w3.org/2000/svg}svg"); allowed=set("svg title desc g defs marker path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask pattern use".split()); assert all(e.tag.rsplit("}",1)[-1] in allowed for e in r.iter())',resolve(root,asset.path)],{stdio:'pipe',timeout:3000});
        if(/<\s*(?:script|foreignObject)\b|\bon[a-z]+\s*=|<!ENTITY|<!DOCTYPE|(?:href\s*=\s*["'](?!#))|url\(\s*(?!#)/i.test(content.toString()))return full('An SVG is outside the inert bank fast path.');
      }
    }
    const names=assets.map(c=>basename(c.path));
    for(const file of files(resolve(root,'public'))){
      if(added.has(file)||!['.html','.htm','.js','.mjs','.cjs','.css','.json','.svg','.csv','.txt','.xml','.webmanifest','.ts','.tsx','.jsx'].includes(extname(file)))continue;
      const source=readFileSync(file,'utf8');
      if(names.some(name=>source.includes(name)||source.includes(encodeURIComponent(name))))return full('A new bank asset is referenced by the site.');
      // First-pass policy: do not optimise a bank directory used by runtime code at all.
      // This also catches ordinary prefix/filename concatenation and array joins.
      if(source.includes('own-photos/bank')||source.includes('diagram-bank')||
        (/["'`](?:bank\/|diagram-bank\/?)["'`]/.test(source)||source.includes('own-photos')&&/["'`]bank["'`]/.test(source)))return full('The site accesses a bank directory; retain full coverage.');
    }
  }catch{return full('Could not prove that the new assets are inert and unused.');}
  return {browserRequired:false,scope:'unused-bank',reason:'Only new inert, unreferenced bank assets and documentation changed.'};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  let result={browserRequired:true,scope:'full',reason:'Main/manual runs retain full coverage.'};
  if(event.pull_request){
    const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
    const parents=execFileSync('git',['show','-s','--format=%P','HEAD'],{encoding:'utf8'}).trim().split(/\s+/);
    const range=mergeDiffRange(event.pull_request,sha,parents);
    if(range){
      const raw=execFileSync('git',['diff','--name-status','-z','--find-renames',...range],{encoding:'utf8',maxBuffer:16*1024*1024});
      const changes=parseChanges(raw);
      result=classifyChanges(changes);
      // An empty list is not proof of anything, so it keeps full coverage.
      if(result.browserRequired&&changes.length&&!coveredByBrowserTests(changes))
        result={browserRequired:false,scope:'not-covered',reason:'No file under public/ or scripts/ changed, and not the browser workflow itself.'};
    }else result={browserRequired:true,scope:'full',reason:'The checkout is not the expected PR merge; retain full coverage.'};
  }
  console.log(JSON.stringify(result));
  if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,`browser_required=${result.browserRequired}\nscope=${result.scope}\n`);
  if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,`Browser scope: **${result.scope}**. ${result.reason}\n`);
}
