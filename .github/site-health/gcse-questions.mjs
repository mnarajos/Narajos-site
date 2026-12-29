// Puts every written GCSE question on screen at phone width, answers it, and reports feedback that is broken.
// It cannot judge whether the science is right.
import {chromium} from 'playwright';
import {servePublic} from '../../scripts/browser-test-site.mjs';
import {report} from './report.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
await page.addInitScript(() => { window.name = 'kstest'; });
await page.goto(`${base}/gcse/?course=triple&tier=higher`);
await page.waitForFunction(() => window.__k);

const concepts = await page.evaluate(() => window.__k.ev(
  'Object.keys(DATA).flatMap(function(t){return DATA[t].concepts.map(function(c){return [t,c.id];});})'));
const faults = [], totals = {questions: 0, answers: 0};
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
            show();dontKnow();out.answers++;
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
  faults.push(...result.faults);
}
await browser.close();
server.close();

const short = totals.questions < 1000;
const failed = short || faults.length > 0 || errors.length > 0;
await report('GCSE question check found faults', [
  `${totals.questions} questions and ${totals.answers} answers tried: ${faults.length} faults, ${errors.length} script errors.`,
  'Not covered: wrong answers to typed, matching and ordering questions, more than five versions of questions with changing numbers, and whether the science is right.',
  ...(short ? ['Far fewer questions than expected were reached.'] : []),
  ...faults.map(line => `- ${line}`), ...[...new Set(errors)].map(line => `- Script error: ${line}`),
], failed);
// On a pull request this run only proves that the check works, so what it finds in the site does not fail it.
process.exitCode = (process.env.GITHUB_EVENT_NAME === 'pull_request' ? short : failed) ? 1 : 0;
