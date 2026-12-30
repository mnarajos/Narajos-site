// Puts every written question of one course (gcse or alevel) on screen at phone width, answers it, and reports feedback that is broken.
// It cannot judge whether the science is right.
import {chromium} from 'playwright';
import {servePublic} from '../../scripts/browser-test-site.mjs';
import {report} from './report.mjs';

const COURSES = {
  gcse: {name: 'GCSE', address: '/gcse/?course=triple&tier=higher', least: 1000, reasons: true},
  // GCSE writes a reason for every wrong choice. A-level does not yet, so there they are only counted.
  alevel: {name: 'A-level', address: '/alevel/', least: 1000, reasons: false},
};
const course = COURSES[process.argv[2] || 'gcse'];
if (!course) throw new Error(`Unknown course: ${process.argv[2]}`);
const {server, base} = await servePublic();
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
await page.addInitScript(() => { window.name = 'kstest'; });
// The A-level page has no way in for this script, so give it one in the copy served to this run only.
await page.route(`${base}/alevel/`, async route => {
  const response = await route.fetch();
  const body = (await response.text()).replace('window.__k={', 'window.__k={ev:function(x){return eval(x);},');
  await route.fulfill({response, body});
});
await page.goto(base + course.address);
await page.waitForFunction(() => window.__k && window.__k.ev);

const concepts = await page.evaluate(() => window.__k.ev(
  'Object.keys(DATA).flatMap(function(t){return DATA[t].concepts.map(function(c){return [t,c.id];});})'));
const faults = [], totals = {questions: 0, answers: 0, unexplained: 0};
for (const [topic, concept] of concepts) {
  const result = await page.evaluate(([topic, concept]) => window.__k.ev(`(async function(t,id){
    var c=DATA[t].byId[id],out={questions:0,answers:0,faults:[]};
    var BROKEN=/\\bundefined\\b|\\bNaN\\b|\\[object |⟦|⟧|<\\/?(sub|sup|b|i|em|strong|br|span)\\b/;
    /* fractions and other tidying happen just after the page changes, so wait before reading it */
    var tick=function(){return new Promise(function(done){setTimeout(done,0);});};
    for(var n=0;n<c.qs.length;n++)await (async function(q0){
      out.questions++;
      var name=t+"/"+id+" question "+(n+1)+" ("+q0.t+"): "+String(q0.q||q0.text||q0.g||"").slice(0,70);
      function fault(what){out.faults.push(name+" — "+what);}
      function show(){L={t:t,c:c,queue:[q0],total:1,i:0,first:new Map(),retried:new Set(),phase:"q",tier:S.tier};showQ();}
      async function look(when){
        await tick();
        var main=document.querySelector("main"),found=main.innerText.match(BROKEN);
        if(found)fault(when+": shows "+JSON.stringify(found[0]));
        if(document.documentElement.scrollWidth>innerWidth+1)fault(when+": page scrolls sideways");
      }
      async function pick(values,right,label){
        show();
        values.forEach(function(v){var box=document.querySelector('input[name=a][value="'+v+'"]');box.checked=true;});
        check();out.answers++;
        var fb=document.querySelector("#fb");
        if(!fb||fb.hidden||fb.innerText.trim().length<3){fault(label+": no feedback");return;}
        if(fb.classList.contains("good")!==right)fault(label+": marked "+(right?"wrong although correct":"correct although wrong"));
        await look(label);
      }
      try{
        show();await look("question");
        /* a right answer much longer than the rest gives itself away; picture questions are exempt */
        if(q0.t==="mcq"&&q0.opts.length>2&&!q0.graphs&&!q0.dc){
          var size=q0.opts.map(function(o){return String(o).replace(/<[^>]+>/g,"").length;});
          var next=Math.max.apply(null,size.filter(function(_,i){return i!==q0.a;}));
          if(size[q0.a]>next+8&&size[q0.a]>next*1.25)fault("the right answer stands out: "+size[q0.a]+" characters, next longest "+next);
        }
        if(q0.t==="mcq")for(var v=0;v<q0.opts.length;v++){
          if(v!==q0.a&&!(q0.fb&&q0.fb[v]))fault("option "+(v+1)+": no reason written for this wrong answer");
          await pick([v],v===q0.a,"option "+(v+1));
        }
        else if(q0.t==="multi"){
          await pick(q0.a,true,"correct choices");
          for(var w=0;w<q0.opts.length;w++)if(q0.a.indexOf(w)<0)await pick(q0.a.slice(1).concat(w),false,"wrong option "+(w+1));
        }else{ /* other kinds: the explanation shown to a learner who does not know */
          /* "gen" questions get new numbers each time, so try several */
          for(var go=0;go<(q0.t==="gen"?5:1);go++){
            show();if(typeof dontKnow==="function")dontKnow();else{L.cur.idk=true;check();}out.answers++;
            var fb=document.querySelector("#fb");
            if(!fb||fb.hidden||fb.innerText.trim().length<3)fault("no explanation");
            await look("explanation");
          }
        }
      }catch(error){fault("the page failed: "+error.message);}
    })(c.qs[n]);
    return out;
  })(${JSON.stringify(topic)},${JSON.stringify(concept)})`), [topic, concept]);
  totals.questions += result.questions;
  totals.answers += result.answers;
  for (const fault of result.faults) {
    if (!course.reasons && fault.endsWith('no reason written for this wrong answer')) totals.unexplained++;
    else faults.push(fault);
  }
}
await browser.close();
server.close();

const short = totals.questions < course.least;
const failed = short || faults.length > 0 || errors.length > 0;
await report(`${course.name} question check found faults`, [
  `${totals.questions} questions and ${totals.answers} answers tried: ${faults.length} faults, ${errors.length} script errors.`,
  'Not covered: wrong answers to typed, matching and ordering questions, more than five versions of questions with changing numbers, and whether the science is right.',
  ...(totals.unexplained ? [`${totals.unexplained} wrong options have no reason of their own. These are counted, not treated as faults.`] : []),
  ...(short ? ['Far fewer questions than expected were reached.'] : []),
  ...faults.map(line => `- ${line}`), ...[...new Set(errors)].map(line => `- Script error: ${line}`),
], failed);
// On a pull request this run only proves that the check works, so what it finds in the site does not fail it.
process.exitCode = (process.env.GITHUB_EVENT_NAME === 'pull_request' ? short : failed) ? 1 : 0;
