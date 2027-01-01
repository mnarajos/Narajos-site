/* Check the article, its no-data disclosures, and the manually routed figures. */
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";

const reviewDir=process.env.TEACHING_REVIEW_DIR ?? "/tmp/narajos-teaching-integrated-review";

const slugs=["performance","challenge-support","responsive-teaching","success-motivation"];
const principalSlugs=["integrated-learning"];
const entry="/teaching-for-lasting-learning/";
const route=entry+"full/";
const figureSources={
 performance:["soderstrom"],
 "challenge-support":["wood","kalyuga"],
 "responsive-teaching":["black"],
 "success-motivation":["bandura"]
};
const descriptionSources={
 performance:["Soderstrom and Bjork"],
 "challenge-support":["Wood, Bruner, and Ross","Kalyuga"],
 "responsive-teaching":["Black and Wiliam"],
 "success-motivation":["Bandura"]
};

export async function checkTeachingArticle(browser,base,{screenshots=true,audit=null}={}) {
 if(screenshots)mkdirSync(reviewDir,{recursive:true});
 for(const width of [1280,768,390,320]) {
  const context=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390});
  const page=await context.newPage();
  await page.goto(base+"/about/");
  assert.equal(await page.getByRole("link",{name:"Teaching and learning",exact:true}).getAttribute("href"),entry);
  await page.getByRole("link",{name:"Teaching and learning",exact:true}).click();
  await page.waitForURL(base+entry);
  assert.equal(await page.locator("main details.faq").count(),6);
  assert.equal(await page.locator("main details.faq[open]").count(),0,"Questions should start closed");
  assert((await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=2,`Questions page overflows at ${width}px`);
  await page.getByRole("link",{name:"Read the full article, with the evidence",exact:true}).click();
  await page.waitForURL(base+route);
  assert.equal(await page.title(),"Teaching for lasting learning | Narajos");
  assert.equal(await page.locator("main h1").textContent(),"Teaching for lasting learning");
  const visibleText=await page.locator("main").innerText();
  assert.match(visibleText,/Classroom teaching/i);
  assert.match(visibleText,/Website-assisted learning/i);
  assert.match(visibleText,/feedback/i);
  const words=await page.locator('main p').evaluateAll(paragraphs=>paragraphs.filter(p=>!p.closest('details, figcaption')).map(p=>p.innerText).join(' ').trim().split(/\s+/).length);
  assert(words>=90&&words<=250,`Immediately visible prose has ${words} words`);
  assert.equal(await page.locator('.principal-figure').count(),1);
  assert.match((await page.locator('#figure-integrated-learning figcaption').innerText()).trim(),/^My mental model of/i);
  assert(await page.locator('#figure-integrated-learning img').first().getAttribute('alt'),'Principal diagram lacks an accessible text equivalent');
  assert.equal(await page.locator('a[href="mailto:support@narajos.com"]').count(),1);
  assert.equal(await page.locator(".site-nav details").count(),2);
  assert.equal(await page.locator(".article-figure").count(),5);
  assert.equal(await page.locator("main details.article-disclosure").count(),4);
  assert.equal(await page.locator("main details.article-disclosure[open]").count(),0,"Supporting material should start collapsed");
  for(const id of ["conditions","foundations","complexity","independence","durable","responsive","motivation","self-regulation"])assert.equal(await page.locator(`#principles #${id} h3`).count(),1,`Missing principle: ${id}`);
  assert.equal(await page.locator(".diagnostic-scenario").count(),12);
  assert((await page.locator("#references li").count())>=20,"Seminal research references should be retained");
  assert.equal(await page.locator("#diagnostic input, #diagnostic textarea, #diagnostic form").count(),0);
  assert((await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=2,`Article overflows at ${width}px`);
  await page.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(img=>img.decode())]));
  for(const link of await page.locator('main a[href^="#ref-"]').all()) {
   const href=await link.getAttribute("href");
   assert.equal(await page.locator(href).count(),1,"Missing reference target "+href);
  }
  for(const slug of principalSlugs){
   const figure=page.locator("#figure-"+slug);
   const current=await figure.locator("picture img").evaluate(img=>img.currentSrc);
   assert(current.endsWith(`${slug}-${width<=800?"mobile":"desktop"}.svg`),"Incorrect responsive diagram: "+current);
   if(screenshots)await figure.screenshot({path:`${reviewDir}/${slug}-${width}.png`});
  }
  if(screenshots){
   // Capture the single integrated figure in greyscale print emulation.
   const comparison=await context.newPage();
   await comparison.goto(base+route);
   await comparison.evaluate(()=>{
    const figures=[...document.querySelectorAll('#figure-integrated-learning')].map(el=>el.cloneNode(true));
    const main=document.querySelector('main');
    main.replaceChildren(...figures);
    main.style.cssText='max-width: 800px; margin: 0 auto; padding: 16px;';
    document.querySelector('header.topbar')?.remove(); document.querySelector('footer')?.remove();
   });
   await comparison.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(img=>img.decode())]));
   await comparison.screenshot({path:`${reviewDir}/integrated-${width}.png`,fullPage:true});
   await comparison.emulateMedia({media:'print'});
   await comparison.waitForFunction(()=>document.querySelector('.principal-figure picture img')?.currentSrc.endsWith('integrated-learning-desktop.svg'));
   await comparison.addStyleTag({content:'html { filter: grayscale(1) !important; }'});
   await comparison.screenshot({path:`${reviewDir}/integrated-${width}-greyscale.png`,fullPage:true});
   await comparison.close();
   if(width===1280){
    // Equivalent layout viewport and output density to a 1280px browser at 200% zoom.
    const zoomContext=await browser.newContext({viewport:{width:640,height:450},deviceScaleFactor:2});
    const zoom=await zoomContext.newPage();
    await zoom.goto(base+route);
    assert((await zoom.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=2,'Article overflows at 200% zoom');
    await zoom.screenshot({path:`${reviewDir}/article-200-percent.png`,fullPage:true});
    await zoomContext.close();
   }
  }
  // Open the supplementary sections before inspecting their figures and diagnostics.
  await page.evaluate(()=>document.querySelectorAll("main details").forEach(el=>el.open=true));
  for(const slug of slugs){
   const figure=page.locator("#figure-"+slug);
   for(const source of figureSources[slug])assert.equal(await figure.locator(`figcaption a[href="#ref-${source}"]`).count(),1,`Missing figure source: ${slug} / ${source}`);
   const current=await figure.locator("picture img").evaluate(img=>img.currentSrc);
   assert(current.endsWith(`${slug}-${width<=600?"mobile":"desktop"}.svg`),"Incorrect responsive diagram: "+current);
   if(screenshots)await figure.screenshot({path:`/tmp/narajos-teaching-${slug}-${width}.png`});
  }
  const before=await page.evaluate(()=>JSON.stringify(localStorage));
  const requests=[];
  page.on("request",request=>requests.push(request.url()));
  await page.locator("#diagnostic > summary").click();
  await page.locator("#diagnostic > summary").click();
  assert.equal(await page.locator("#diagnostic .diagnostic-scenario:visible").count(),12);
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before,"Diagnostic tool changed local storage");
  assert.deepEqual(requests,[],"Opening a diagnostic disclosure sent a request");
  if(screenshots)await page.screenshot({path:`/tmp/narajos-teaching-article-${width}.png`,fullPage:true});
  if(audit){
   await page.addScriptTag({content:audit});
   const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}})).violations.map(rule=>({id:rule.id,impact:rule.impact,nodes:rule.nodes.map(node=>node.target)})));
   assert.deepEqual(violations,[],`Accessibility findings at ${width}px`);
  }
  await context.close();
 }
 // The diagnostic material is ordinary HTML and remains operable without scripts.
 const noScript=await browser.newContext({viewport:{width:320,height:800},javaScriptEnabled:false});
 const noScriptPage=await noScript.newPage();
 await noScriptPage.goto(base+route);
 await noScriptPage.locator("#diagnostic > summary").focus();
 await noScriptPage.keyboard.press("Enter");
 assert(await noScriptPage.locator("#diagnostic").evaluate(el=>el.open));
 assert(await noScriptPage.locator("#diagnostic .diagnostic-scenario").first().isVisible());
 // A citation link must reveal its target in the initially closed references
 // disclosure, including when scripts are disabled.
 await noScriptPage.locator("#principles > summary").focus();
 await noScriptPage.keyboard.press("Enter");
 await noScriptPage.locator('#responsive a[href="#ref-narajos"]').first().focus();
 await noScriptPage.keyboard.press("Enter");
 assert(await noScriptPage.locator("#references").evaluate(el=>el.open),"Citation did not open references without scripts");
 assert(await noScriptPage.locator("#ref-narajos").isVisible(),"Citation target is hidden without scripts");
 await noScript.close();

 const page=await browser.newPage();
 for(const slug of [...slugs,...principalSlugs])for(const mode of ["desktop","mobile"])for(const font of [null,"DejaVu Sans"]) {
  await page.goto(base+`/assets/teaching-for-lasting-learning/${slug}-${mode}.svg`);
  const description=await page.locator("desc#description").textContent();
  for(const source of descriptionSources[slug]??[])assert(description.includes(source),`Missing accessible source: ${slug} ${mode} / ${source}`);
  // Check a common wider fallback as well as the browser's default system font.
  if(font)await page.evaluate(font=>{
   const style=document.createElementNS("http://www.w3.org/2000/svg","style");
   style.textContent=`text { font-family: "${font}" !important; }`;
   document.querySelector("svg").append(style);
  },font);
  const errors=await page.evaluate(({mode,slug})=>{
   const svg=document.querySelector("svg"),view=svg.viewBox.baseVal;
   const scale=mode==="desktop"?Math.min(1,800/view.width):Math.min(1,288/view.width);
   const b=el=>{const r=el.getBBox();return {x:r.x,y:r.y,w:r.width,h:r.height};};
   const texts=[...svg.querySelectorAll("text")].map(el=>({label:el.textContent,box:b(el),node:el.closest("[data-node]")?.getAttribute("data-node")}));
   const nodes=[...svg.querySelectorAll(".diagram-node")].map(el=>({id:el.getAttribute("data-node"),group:el.getAttribute("data-related-group"),box:b(el.querySelector("rect"))}));
   const errors=[];
   const overlaps=(a,c)=>a.x<c.x+c.w&&a.x+a.w>c.x&&a.y<c.y+c.h&&a.y+a.h>c.y;
   const expand=(r,n)=>({x:r.x-n,y:r.y-n,w:r.w+2*n,h:r.h+2*n});
   for(const t of texts){
    const r=t.box;
    if(r.x<-.1||r.y<-.1||r.x+r.w>view.width+.1||r.y+r.h>view.height+.1)errors.push(`Text outside canvas: ${t.label}`);
    if(t.node){const n=nodes.find(n=>n.id===t.node).box;const inset=Math.min(r.x-n.x,r.y-n.y,n.x+n.w-r.x-r.w,n.y+n.h-r.y-r.h)*scale;if(inset<11.9)errors.push(`Text padding ${inset.toFixed(1)}px: ${t.label}`);}
   }
   for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++)if(overlaps(texts[i].box,texts[j].box))errors.push(`Overlapping text: ${texts[i].label} / ${texts[j].label}`);
   for(const t of texts)for(const n of nodes)if(t.node!==n.id&&overlaps(t.box,expand(n.box,8/scale)))errors.push(`Text too close to unrelated node: ${t.label} / ${n.id}`);
   for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i].box,c=nodes[j].box;
    const dx=Math.max(c.x-(a.x+a.w),a.x-(c.x+c.w),0),dy=Math.max(c.y-(a.y+a.h),a.y-(c.y+c.h),0);
    if(dx===0&&dy===0)errors.push(`Overlapping nodes: ${nodes[i].id} / ${nodes[j].id}`);
    // Related cells in the mobile matrix share axes and remain at least 12px apart.
    const relatedMatrix=slug==="challenge-support"&&mode==="mobile"&&nodes[i].group==="matrix"&&nodes[j].group==="matrix";
    if((dx!==0||dy!==0)&&(dx===0||dy===0)&&Math.max(dx,dy)*scale<(relatedMatrix?11.5:23.5))errors.push(`Node spacing: ${nodes[i].id} / ${nodes[j].id}`);
   }
   // The figures use explicitly positioned orthogonal M/H/V paths.
   const edges=[...svg.querySelectorAll(".diagram-edge")].map(path=>{
    const tokens=path.getAttribute("d").match(/[MHV]|-?\d+(?:\.\d+)?/g),segments=[];let x=0,y=0,i=0;
    while(i<tokens.length){const command=tokens[i++];if(command==="M"){x=Number(tokens[i++]);y=Number(tokens[i++]);}else if(command==="H"){const next=Number(tokens[i++]);segments.push({x1:x,y1:y,x2:next,y2:y});x=next;}else if(command==="V"){const next=Number(tokens[i++]);segments.push({x1:x,y1:y,x2:x,y2:next});y=next;}else errors.push("Unsupported path command");}
    return segments;
   });
   const lineHits=(s,r)=>s.x1===s.x2?s.x1>r.x&&s.x1<r.x+r.w&&Math.max(s.y1,s.y2)>r.y&&Math.min(s.y1,s.y2)<r.y+r.h:s.y1>r.y&&s.y1<r.y+r.h&&Math.max(s.x1,s.x2)>r.x&&Math.min(s.x1,s.x2)<r.x+r.w;
   const onBoundary=(x,y,r)=>((Math.abs(x-r.x)<.1||Math.abs(x-r.x-r.w)<.1)&&y>=r.y&&y<=r.y+r.h)||((Math.abs(y-r.y)<.1||Math.abs(y-r.y-r.h)<.1)&&x>=r.x&&x<=r.x+r.w);
   const relations=[];
   for(const edge of edges){
    if(!edge.length)continue;
    const start=nodes.find(n=>onBoundary(edge[0].x1,edge[0].y1,n.box));
    if(!start)errors.push("Connector starts away from a node");
    const last=edge.at(-1),end=nodes.find(n=>onBoundary(last.x2,last.y2,n.box));
    if(!end)errors.push("Arrow ends away from a node");
    if(start&&end)relations.push(`${start.id}->${end.id}`);
    for(const seg of edge){
     for(const n of nodes){
      if(lineHits(seg,{x:n.box.x+.1,y:n.box.y+.1,w:n.box.w-.2,h:n.box.h-.2}))errors.push(`Connector crosses node: ${n.id}`);
      if(n!==start&&n!==end&&lineHits(seg,expand(n.box,8/scale)))errors.push(`Connector too close to unrelated node: ${n.id}`);
     }
     for(const t of texts)if(lineHits(seg,expand(t.box,8/scale)))errors.push(`Connector too close to text: ${t.label}`);
    }
   }
   for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)for(const a of edges[i])for(const c of edges[j]){
    const ah=a.y1===a.y2,ch=c.y1===c.y2;
    if(ah!==ch){const h=ah?a:c,v=ah?c:a;if(v.x1>Math.min(h.x1,h.x2)&&v.x1<Math.max(h.x1,h.x2)&&h.y1>Math.min(v.y1,v.y2)&&h.y1<Math.max(v.y1,v.y2))errors.push("Connectors cross");}
    else if(ah&&a.y1===c.y1&&Math.min(Math.max(a.x1,a.x2),Math.max(c.x1,c.x2))>Math.max(Math.min(a.x1,a.x2),Math.min(c.x1,c.x2)))errors.push("Connectors overlap");
    else if(!ah&&a.x1===c.x1&&Math.min(Math.max(a.y1,a.y2),Math.max(c.y1,c.y2))>Math.max(Math.min(a.y1,a.y2),Math.min(c.y1,c.y2)))errors.push("Connectors overlap");
   }
   if(slug==="integrated-learning"){
    for(const relation of ["prior->engagement","instruction->engagement","engagement->knowledge","knowledge->performance","performance->instruction","knowledge->outcomes"])if(!relations.includes(relation))errors.push(`Missing integrated relationship: ${relation}`);
    const instruction=svg.querySelector('[data-node="instruction"]');
    const performance=svg.querySelector('[data-node="performance"]');
    for(const node of [instruction,performance]){
     if(!node){errors.push('Missing comparison node');continue;}
     const labels=[...node.querySelectorAll('text')];
     const classroom=labels.find(t=>/^classroom(?: teaching)?$/i.test(t.textContent.trim()));
     const website=labels.find(t=>/^website(?:-assisted learning)?$/i.test(t.textContent.trim()));
     if(!classroom||!website)errors.push(`Missing comparison labels: ${node.getAttribute('data-node')}`);
     else if(Math.abs(Number(classroom.getAttribute('y'))-Number(website.getAttribute('y')))>.1||Number(classroom.getAttribute('x'))>=Number(website.getAttribute('x'))||getComputedStyle(classroom).fontWeight!==getComputedStyle(website).fontWeight)errors.push(`Inconsistent comparison headings: ${node.getAttribute('data-node')}`);
    }
    for(const label of ['Designed instruction','Responsive instruction','Learner regulation'])if(!instruction?.textContent.includes(label))errors.push(`Missing instruction heading: ${label}`);
    for(const label of ['Prior knowledge','Developing knowledge','Observable performance','Intended outcomes','Self-regulation'])if(!svg.textContent.includes(label))errors.push(`Missing learning concept: ${label}`);
    if(!svg.textContent.includes('feedback'))errors.push('Missing feedback');
    const marker=svg.querySelector('marker#arrow');
    if(!marker||marker.getAttribute('orient')!=='auto'||marker.getAttribute('refX')!=='8'||marker.getAttribute('refY')!=='4'||marker.getAttribute('markerUnits')!=='userSpaceOnUse')errors.push('Arrow marker geometry changed');
    for(const edge of svg.querySelectorAll('.diagram-edge'))if(edge.getAttribute('marker-end')!=='url(#arrow)')errors.push('Connector missing arrowhead');
    for(const edge of edges){const seg=edge.at(-1);if(seg&&Math.hypot(seg.x2-seg.x1,seg.y2-seg.y1)<12)errors.push('Final arrow segment too short');}
   }
   if(slug==="challenge-support"&&mode==="mobile"){
    const get=id=>nodes.find(n=>n.id===id)?.box;
    const a=get("independent-stretch"),b=get("supported-stretch"),c=get("independent-consolidation"),d=get("supported-foundations");
    if(!a||!b||!c||!d||a.x!==c.x||b.x!==d.x||a.y!==b.y||c.y!==d.y||a.x>=b.x||a.y>=c.y)errors.push("Challenge and support are not arranged as a two-dimensional matrix");
   }
   return errors;
  },{mode,slug});
  assert.deepEqual(errors,[],`${slug} ${mode} ${font??"default font"} geometry`);
 }
 await page.close();
 console.log("Teaching article: responsive diagrams, geometry, disclosures, links, privacy, and screenshots passed.");
}
