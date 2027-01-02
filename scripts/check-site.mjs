import "./check-option-order.mjs";
import "./check-assessment-integrity.mjs";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

// Dependency-free static verification. Browser interaction and visual tests remain manual.
const root=path.resolve("public");
const failures=[];
const requireTrue=(condition,message)=>{if(!condition)failures.push(message);};
const read=relative=>readFileSync(path.join(root,relative),"utf8");
const siteOrigin = "https://narajos.com";
const requiredSharingFields = ["og:title", "og:description", "og:image", "og:image:width", "og:image:height",
 "og:image:type", "og:image:alt", "og:url", "og:type", "og:site_name",
 "twitter:card", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt"];
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function pngSize(relative) {
 const file = path.join(root, relative);
 if (!existsSync(file) || !statSync(file).isFile()) return;
 const png = readFileSync(file);
 if (png.length >= 33 && png.subarray(0, 8).equals(pngSignature) && png.toString("ascii", 12, 16) === "IHDR") {
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
 }
}

function htmlTags(html, tag) {
 const tags = new RegExp(`<${tag}(?=[\\s/>])((?:[^"'<>]|"[^"]*"|'[^']*')*)>`, "gi");
 return [...html.matchAll(tags)].map(([, attributes]) => Object.fromEntries(
  [...attributes.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)]
   .map(([, name, doubleQuoted, singleQuoted, bare]) => [name.toLowerCase(), doubleQuoted ?? singleQuoted ?? bare ?? ""])
 ));
}

function checkSharing(relative, html) {
 // Strip non-markup content before looking for metadata that a crawler can read without scripts.
 const markup = html.replace(/<!--[\s\S]*?-->|<(style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
 const head = /<head\b[^>]*>([\s\S]*?)<\/head\s*>/i.exec(markup)?.[1] ?? "";
 const links = htmlTags(head, "link");
 const icons = links.filter(link => link.rel?.toLowerCase() === "icon");
 const touchIcons = links.filter(link => link.rel?.toLowerCase() === "apple-touch-icon");
 requireTrue(icons.length === 1 && icons[0].href === "/favicon.svg" && icons[0].type === "image/svg+xml",
  "Expected one Narajos SVG favicon in " + relative);
 requireTrue(touchIcons.length === 1 && touchIcons[0].href === "/apple-touch-icon.png" && touchIcons[0].sizes === "180x180",
  "Expected one 180×180 Apple touch icon in " + relative);

 const socialTags = source => htmlTags(source, "meta").flatMap(tag => ["name", "property"]
  .filter(attribute => /^(og|twitter):/i.test(tag[attribute] ?? ""))
  .map(attribute => ({ key: tag[attribute].toLowerCase(), attribute, content: tag.content })));
 const tags = socialTags(head);
 requireTrue(socialTags(markup).length === tags.length, "Social sharing metadata outside initial head in " + relative);
 if (relative === "404.html") {
  requireTrue(tags.length === 0, "Social sharing metadata on error page: " + relative);
  return;
 }

 const canonical = `${siteOrigin}/${relative.replace(/index\.html$/, "")}`;
 const canonicals = links.filter(link => link.rel?.toLowerCase() === "canonical");
 requireTrue(canonicals.length === 1 && canonicals[0].href === canonical, "Incorrect canonical URL in " + relative);
 const values = new Map();
 for (const { key, attribute, content } of tags) {
  const expectedAttribute = key.startsWith("og:") ? "property" : "name";
  requireTrue(attribute === expectedAttribute, `Expected ${expectedAttribute} for ${key} in ${relative}`);
  requireTrue(!values.has(key), `Duplicate ${key} in ${relative}`);
  values.set(key, content);
 }
 for (const key of requiredSharingFields) {
  requireTrue(values.get(key)?.trim(), `Missing ${key} in ${relative}`);
 }
 requireTrue(values.get("og:url") === canonical, "Open Graph URL disagrees with the canonical URL in " + relative);
 requireTrue(values.get("twitter:card") === "summary_large_image", "Incorrect Twitter card type in " + relative);
 for (const field of ["title", "description", "image", "image:alt"]) {
  requireTrue(values.get(`twitter:${field}`) === values.get(`og:${field}`), `Twitter and Open Graph ${field} disagree in ${relative}`);
 }

 const image = values.get("og:image");
 let imageUrl;
 try { imageUrl = new URL(image); } catch {}
 requireTrue(imageUrl?.origin === siteOrigin && !imageUrl.username && !imageUrl.password && imageUrl.pathname.endsWith(".png"),
  "Expected an absolute HTTPS URL for a Narajos PNG preview in " + relative);
 requireTrue(values.get("og:image:width") === "1200" && values.get("og:image:height") === "630" && values.get("og:image:type") === "image/png",
  "Incorrect Open Graph PNG type or dimensions in " + relative);
 if (imageUrl?.origin === siteOrigin) {
  requireTrue(pngSize(imageUrl.pathname.slice(1)) === "1200x630", `Expected a 1200×630 PNG at ${image} in ${relative}`);
 }
}

const fileList=[];
function walk(directory){
 for(const name of readdirSync(directory)){
  const full=path.join(directory,name);
  if(statSync(full).isDirectory())walk(full);
  else fileList.push(full);
 }
}
walk(root);
const htmlFiles=fileList.filter(f=>f.endsWith(".html"));
const required=[
 "index.html","gcse/index.html","alevel/index.html","human-biology/index.html","teacher/index.html",
 "teaching/index.html","teaching/simulations/index.html","privacy/index.html","about/index.html","teaching-for-lasting-learning/index.html"
];
for(const p of required)requireTrue(existsSync(path.join(root,p)),"Missing public page: "+p);
const simSlugs=["enzyme-kinetics","enzyme-inhibition","cell-fractionation","eye","molecular-biology","gene-expression-mutation","gene-technologies","bioenergetics","cardiac-cycle","barn-owls","kidney","lac-operon","mitosis-apoptosis","gene-control"];
for(const slug of simSlugs)requireTrue(existsSync(path.join(root,"teaching/simulations",slug,"index.html")),"Missing simulation: "+slug);
requireTrue(existsSync(path.join(root, "favicon.svg")) && /<svg\b/.test(read("favicon.svg")), "Missing Narajos SVG favicon");
requireTrue(pngSize("apple-touch-icon.png") === "180x180", "Expected a 180×180 PNG Apple touch icon");
let scriptCount=0,linkCount=0;
for(const full of htmlFiles){
 const relative=path.relative(root,full).replaceAll(path.sep,"/");
 const html=readFileSync(full,"utf8");
 requireTrue(html.includes('href="/assets/home-link.css"'),"Shared homepage control styles missing: "+relative);
 requireTrue(html.includes('src="/assets/units-together.js"'),"Shared number-and-unit script missing (keeps a value with its unit on one line): "+relative);
 requireTrue(html.includes('href="/" id="site-home" class="narajos-home" aria-label="Narajos homepage"'),"Canonical homepage control missing: "+relative);
 requireTrue(/<html\b[^>]*lang="en(?:-GB)?"/i.test(html),"Missing English language attribute: "+relative);
 requireTrue(/<title>[^<]+<\/title>/i.test(html),"Missing page title: "+relative);
 requireTrue(/<meta[^>]*name="viewport"/i.test(html),"Missing viewport meta: "+relative);
 // Script syntax only: never execute untrusted page code in tests.
 const withoutScripts=html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(_all,attrs,code)=>{
  const type=/\btype\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1]||"";
  if(!/\bsrc\s*=/.test(attrs)&&!type.includes("json")&&type!=="module"&&code.trim()){
   scriptCount++;
   try{new vm.Script(code,{filename:relative});}
   catch(e){failures.push("Script parse error in "+relative+": "+e.message);}
  }
  return "";
 });
 checkSharing(relative, withoutScripts);
 const footers=(withoutScripts.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi)||[]).join("\n");
 const footerLinks=[...footers.matchAll(/<nav class="narajos-footer-links"[^>]*>([\s\S]*?)<\/nav>/g)];
 requireTrue(footerLinks.length===1,"Expected one shared footer navigation: "+relative);
 const footerHrefs=[...(footerLinks[0]?.[1]||"").matchAll(/href="([^"]+)"/g)].map(match=>match[1]);
 requireTrue(JSON.stringify(footerHrefs)===JSON.stringify(["/about/","/about/#feedback","/privacy/","/terms/"]),"Incorrect footer links or order: "+relative);
 requireTrue(html.includes('/assets/site-footer.css'),"Missing shared footer styles: "+relative);
 requireTrue(html.includes('/assets/coloured-overlay.js') && html.includes('/assets/coloured-overlay.css'),"Missing site-wide coloured overlay: "+relative);
 const copyright=footers.match(/<p\b[^>]*\bclass="[^"]*\bsite-copyright\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i)?.[1];
 requireTrue(copyright?.replace(/\s+/g," ").trim()==="© 2026 <strong>Narajos</strong> <em>/nerr-RA-hoss/</em>","Missing or incorrect footer copyright: "+relative);
 requireTrue((footers.match(/\/nerr-RA-hoss\//g)||[]).length===1,"Expected one footer pronunciation: "+relative);
 requireTrue(!/(?:designed|made) by Dr\.?\s+Narajos\b|\bVersion\s+1\.1\b/i.test(footers),"Obsolete project credit or version in footer: "+relative);
 // Local absolute hrefs must point to files or folders with an index.
 const links=[...withoutScripts.matchAll(/<a\b[^>]*\bhref=["'](\/[^"']*)["']/gi)].map(m=>m[1]);
 for(const href of links){
  linkCount++;
  const urlPath=href.split(/[?#]/,1)[0];
  if(urlPath.includes("{")||urlPath.includes("$"))continue;
  const target=path.join(root,decodeURIComponent(urlPath).replace(/^\/+/,""));
  requireTrue(existsSync(target)||(existsSync(path.join(target,"index.html"))),"Broken internal link in "+relative+": "+href);
 }
 if(relative.startsWith("teaching/simulations/")&&relative!=="teaching/simulations/index.html"){
  requireTrue(html.includes('class="sim-utility-nav"'),"Missing shared simulation navigation: "+relative);
  requireTrue(/<h1\b/.test(html),"Missing primary heading: "+relative);
 }
}
const home=read("index.html"),teacher=read("teacher/index.html");
const alevel=read("alevel/index.html"),gcse=read("gcse/index.html");
const humanIndex=read("human-biology/index.html");
requireTrue(humanIndex.includes('/human-biology/companion.js'),"Human Biology companion not loaded");
requireTrue(alevel.includes('href="#catchup-')&&alevel.includes('if(h==="catchup")')&&alevel.includes('href="#topics"'),"A-level Topics or legacy teaching routes are missing");
requireTrue(home.includes('href="/human-biology/"'),"Human Biology link missing from homepage");
requireTrue(read("human-biology/index.html").includes('/human-biology/app.js'),"Human Biology application script missing");
requireTrue(read("human-biology/index.html").includes('href="/" id="site-home"'),"Human Biology site return link missing");
requireTrue(home.includes("Retrieval questions"),"Teacher tool not discoverable from homepage");
const sharedHeaderPages=["index.html","teaching/index.html","teaching/simulations/index.html","privacy/index.html","about/index.html"];
for(const p of sharedHeaderPages){
 const html=read(p);
 requireTrue(!/<nav class="site-nav"/.test(html),"Duplicate shared navigation in "+p);
 requireTrue(html.includes('src="/assets/site-nav.js"'),"Shared navigation script missing from "+p);
}

const about=read("about/index.html"), sharedNav=read("assets/site-nav.js");
const teachingArticle=read("teaching-for-lasting-learning/full/index.html");
requireTrue(about.includes('href="/teaching-for-lasting-learning/">Teaching and learning</a>'),"About article link missing");
requireTrue(read("sitemap.xml").includes("https://narajos.com/teaching-for-lasting-learning/"),"Teaching article missing from sitemap");
requireTrue(read("teaching-for-lasting-learning/index.html").includes('href="/teaching-for-lasting-learning/full/"'),"Link to the full teaching article missing");
requireTrue(!sharedNav.includes('/teaching-for-lasting-learning/'),"Teaching article should not be added to the main navigation");
requireTrue((teachingArticle.match(/class="article-figure(?: [^"]*)?"/g)||[]).length===5,"Teaching article needs the integrated diagram and four supporting illustrations");
requireTrue((teachingArticle.match(/class="diagnostic-scenario"/g)||[]).length===12,"Teaching article needs classroom and website-assisted diagnostic scenarios");
for(const slug of ["performance","challenge-support","responsive-teaching","success-motivation","integrated-learning"])for(const mode of ["desktop","mobile"]){
 const figure="assets/teaching-for-lasting-learning/"+slug+"-"+mode+".svg";
 requireTrue(existsSync(path.join(root,figure)),"Teaching diagram missing: "+figure);
 if(existsSync(path.join(root,figure)))requireTrue(/<title\b/.test(read(figure))&&/<desc\b/.test(read(figure)),"Accessible SVG title or description missing: "+figure);
}
requireTrue(read("sitemap.xml").includes("https://narajos.com/about/"),"About missing from sitemap");
requireTrue(about.includes('id="feedback"') && about.includes('href="mailto:support@narajos.com"'),"About feedback anchor or email missing");
for(const href of ["https://my.chartered.college/impact_article/feedback-is-not-a-gift/","https://www.sagepub.com/shop/buy-a-book/teaching-hacks-fixing-everyday-classroom-issues-with-metacognition-1-285877"]){
 requireTrue(about.includes('href="'+href+'"'),"About publication link missing: "+href);
}
requireTrue(sharedNav.indexOf('id="nav-courses"') < sharedNav.indexOf('Models and simulations') && sharedNav.indexOf('Models and simulations') < sharedNav.indexOf('id="nav-years"'),"Courses and simulations must precede year links in shared navigation");

for(const p of ["gcse/index.html","alevel/index.html","human-biology/index.html","teacher/index.html","alevel/respiration/index.html"]){
 const html=read(p);
 requireTrue(html.includes('href="/about/"') && html.includes('href="/about/#feedback"'),"Resource footer links missing: "+p);
}
const teachingOverview=read("teaching/index.html");
const learnerCards=[...teachingOverview.matchAll(/<a class="app-card[^"]*" href="(\/[^"]+)"/g)].map(m=>m[1]);
requireTrue(learnerCards.join(",")==="/gcse/,/alevel/,/human-biology/","Teaching overview must show all three learner apps before educator tools");
requireTrue(teachingOverview.includes('href="/teacher/"')&&teachingOverview.includes("For educators"),"Retrieval questions needs a separate educator section");
requireTrue(home.includes("complement classroom teaching rather than replace it"),"Homepage missing teacher-complement rationale");
requireTrue(home.includes("Learning &amp; Teaching in Science"),"Homepage title missing");
requireTrue(home.includes("used freely for personal study and classroom teaching"),"Homepage missing educational permission");
requireTrue(home.includes('href="/terms/"'),"Homepage Terms of Use link missing");
const terms=read("terms/index.html");
requireTrue(terms.includes("Third-party materials")&&terms.includes("their own licences"),"Terms must describe third-party licences separately");
const support=read("support/index.html");
requireTrue(home.includes('<a href="/support/">Support this website</a>'),"Footer support link missing");
requireTrue(support.includes("I am aged 18 or over")&&support.includes("current students"),"Support declaration is incomplete");
requireTrue(!support.includes('href="https://ko-fi.com/narajos"'),"Ko-fi link must only be enabled after both declarations");
for(const [route,label] of [["/ks3/","KS3 Science"],["/human-biology/","Cambridge OCR AAQ Human Biology"]]){
 // The card holds a decorative drawing, the exam-board line, the subject name and an arrow; its text must still read as the course label.
 const card=home.match(new RegExp(`<a class="home-course[^"]*" href="${route}">([^]*?)</a>`));
 const cardText=card?card[1].replace(/<svg[\s\S]*?<\/svg>/g,"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim():"";
 requireTrue(cardText===label,`Homepage course entrance missing: ${label}`);
}
// A-level Biology offers the two exam boards as separate course choices.
for(const [route,label] of [["/alevel/","AQA A-level Biology"],["/ocr-biology-a/","OCR Biology A"]])
 requireTrue(home.includes(`<a href="${route}" aria-label="${label}">`),`Homepage course entrance missing: ${label}`);
// GCSE is one card with a button for each course.
for(const [course,label] of [["combined","Combined"],["triple","Triple"]])
 requireTrue(home.includes(`<a href="/gcse/?course=${course}" aria-label="${label} Science">${label}<svg`),`Homepage GCSE ${label} button missing`);
requireTrue((home.match(/class="home-icon"/g)||[]).length===2,"Homepage tools must have distinctive icons");
const simulated=read("teaching/simulations/index.html");
const simulationCards=htmlTags(simulated,"a").filter(tag=>tag.class?.split(/\s+/).includes("sim-card"));
const simulationDestinations=[
 "/teaching/simulations/enzyme-kinetics/", "/teaching/simulations/enzyme-inhibition/?board=ocr",
 "/alevel/muscle-contraction/", "/alevel/synapse/", "/alevel/summation/", "/alevel/synapse-drugs/", "/alevel/water-potential/",
 "/teaching/simulations/cardiac-cycle/?board=ocr", "https://phet.colorado.edu/sims/html/neuron/latest/neuron_all.html", "/alevel/beetroot/", "/alevel/chromatography/",
 "/alevel/#practical-8-simulation", "/alevel/respiration/", "/alevel/#practical-10-simulation",
 "/alevel/species-distribution/",
 "/alevel/glucose-calibration/", "/alevel/antimicrobial-agar/", "/teaching/simulations/cell-fractionation/", "/teaching/simulations/kidney/?board=ocr", "/teaching/simulations/lac-operon/", "/teaching/simulations/gene-control/", "/teaching/simulations/mitosis-apoptosis/", "/teaching/simulations/eye/", "/teaching/simulations/motion-graphs/", "/teaching/simulations/acceleration-practical/", "/teaching/simulations/falling-and-parachutes/", "/teaching/simulations/molecular-biology/", "/teaching/simulations/gene-expression-mutation/", "/teaching/simulations/gene-technologies/",
 "/teaching/simulations/bioenergetics/", "/alevel/#practical-12-simulation"
];
for(const href of simulationDestinations)requireTrue(simulationCards.filter(card=>card.href===href).length===1,"Missing or duplicate simulation card: "+href);
requireTrue(simulationCards.every(card=>card.href),"Every simulation card must have a destination");
requireTrue(new Set(simulationCards.map(card=>card.href)).size===simulationCards.length,"Duplicate simulation catalogue destination");
requireTrue(/<a\b[^>]*href="\/alevel\/beetroot\/"[^>]*>(?:(?!<\/a>)[\s\S])*?<h[34]>Membrane permeability in beetroot<\/h[34]>(?:(?!<\/a>)[\s\S])*?<\/a>/.test(simulated),"Beetroot simulation card title or destination is incorrect");
requireTrue(existsSync(path.join(root,"assets/site-nav.js")),"Site nav script missing");
requireTrue(existsSync(path.join(root,"assets/catchup-visuals.css")),"Catch-up diagram styles missing");
requireTrue(alevel.includes('src="/assets/catchup-visuals.js"')&&alevel.includes("KeystoneCatchupVisuals.render(t,c.id)"),"A-level catch-up visuals not wired");
requireTrue(humanIndex.includes('src="/assets/catchup-visuals.js"')&&read("human-biology/companion.js").includes("KeystoneCatchupVisuals.render(unit,id)"),"Human Biology catch-up visuals not wired");
try{
 const visualSandbox=vm.createContext({window:{}});
 vm.runInContext(read("assets/catchup-visuals.js"),visualSandbox);
 const visual=visualSandbox.window.KeystoneCatchupVisuals;
 for(const [u,id,expected] of [["a1","enzfactors","enzyme-kinetics"],["a4","transcription","molecular-biology"],["a3","heart","cardiac-cycle"],["f170","2.1.2","cardiac-cycle"]]){
  requireTrue(visual.render(u,id).includes("/teaching/simulations/"+expected+"/"),"Missing curated simulation cross-link "+u+"/"+id);
 }
 for(const [u,id] of [["a1","monopoly"],["a2","osmosis"],["a5","chemios"],["f171","3.2.2"]]){
  requireTrue(visual.render(u,id).includes('role="img"'),"Missing accessible catch-up diagram "+u+"/"+id);
 }
requireTrue(!visual.render("f170","3.2.1").includes('<science-sequence kind="reflex">')&&humanIndex.includes('src="/assets/science-sequences.js"'),"F170 reflex arc should be drawn once");
 requireTrue(visual.render("f175","a1").indexOf("kc-simulation-link")<0,"Unrelated simulation link in F175 knowledge recap");
 requireTrue(humanIndex.includes("reproduction-simulation.js")&&humanIndex.includes("reproduction-simulation.css"),"F175 interactive model assets missing");
 requireTrue(read("human-biology/reproduction-simulation.js").includes("LH surge")&&read("human-biology/companion.js").includes("KeystoneReproductionSimulation.mount"),"F175 hormone-sequence model must be available in catch-up");
}catch(e){failures.push("Catch-up visual script failed to parse or render: "+e.message);}
requireTrue(teacher.includes('class="narajos-home" aria-label="Narajos homepage"'),"Retrieval questions return link missing");
requireTrue(["printq","printms","printboth"].every(id=>teacher.includes('id="'+id+'"')),"Retrieval questions print options missing");
for(const [name,html] of [["GCSE",gcse],["A-level",alevel]]){
 requireTrue(html.includes('class="narajos-home"'),name+" main site return link missing");
 requireTrue(html.includes("beforeunload"),name+" browser exit protection missing");
}
requireTrue(read("alevel/flashcard-data.js").includes('"The stage of the cell cycle in which DNA replicates","S phase"'),"A-level replication card missing");
const sitemap=[...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
requireTrue(new Set(sitemap).size===sitemap.length,"Sitemap contains duplicate URLs");
requireTrue(sitemap.includes("https://narajos.com/science-catch-up/"),"Sitemap must contain the catch-up catalogue");
for(const href of sitemap){
 const url=new URL(href);
 const page=url.pathname.slice(1)+"index.html";
 requireTrue(url.origin==="https://narajos.com"&&!url.hash&&!url.search,"Sitemap URL must be canonical: "+href);
 const html=read(page);
 requireTrue(html.includes('rel="canonical" href="'+href+'"'),"Sitemap URL disagrees with page canonical: "+href);
 requireTrue(!/<meta[^>]*name="robots"[^>]*noindex/i.test(html),"Sitemap lists a noindex page: "+href);
}
requireTrue(existsSync(path.join(root,"assets/site.css")),"Site CSS missing");
requireTrue(existsSync(path.join(root,"assets/simulation-shell.css")),"Simulation shell CSS missing");
// The website makes no reference to GitHub (site owner, 25 December 2026); credits for Narajos material link to /terms/.
for(const file of fileList.filter(f=>/\.(html|js|json|css|xml|txt|svg)$/.test(f)))
 requireTrue(!/github|mnarajos/i.test(readFileSync(file,"utf8")),"Reference to GitHub on the website: "+path.relative(root,file));

if(failures.length){
 console.error("Website check failed ("+failures.length+" issue(s)):");
 for(const f of failures)console.error(" - "+f);
 process.exitCode=1;
}else{
 console.log("Website check passed: "+htmlFiles.length+" pages, "+scriptCount+" inline scripts parsed, "+linkCount+" local links checked.");
}
