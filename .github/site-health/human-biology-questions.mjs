// Puts every Human Biology challenge and revise question on screen at phone width, answers it, and reports
// feedback that is broken. It cannot judge whether the science is right, and does not reach the activities
// inside Learn lessons.
import {chromium} from 'playwright';
import {servePublic} from '../../scripts/browser-test-site.mjs';
import {report} from './report.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
// The question engine has no way in for this script, so give it one in the copy served to this run only.
await page.route(`${base}/human-biology/challenge.js*`, async route => {
  const response = await route.fetch();
  const body = (await response.text()).replace('window.KeystoneHumanChallenge={',
    'window.__hb={ev:function(x){return eval(x);}};window.KeystoneHumanChallenge={');
  await route.fulfill({response, body});
});
await page.goto(`${base}/human-biology/#challenge/f170/all`);
await page.waitForFunction(() => window.__hb && window.__hb.ev('!!render && !!session'));

const ids = await page.evaluate(() => window.__hb.ev('all.map(function(q){return q.id;})'));
// Reasons already written but shown only after Help, because they may give the answer away. Counted by unit.
const held = await page.evaluate(() => window.__hb.ev(`(function(){var o={};all.forEach(function(q){
  if(!Array.isArray(q.options)||!q.optionFeedback)return;
  var safe=q.safeOptionFeedback||[],right=[].concat(q.correct);
  var n=q.options.filter(function(_,i){return right.indexOf(i)<0&&q.optionFeedback[i]&&safe.indexOf(i)<0;}).length;
  if(n)o[q.unit]=(o[q.unit]||0)+n;
});return o;})()`));
const faults = [], totals = {questions: 0, answers: 0, unexplained: 0};
for (const id of ids) {
  const result = await page.evaluate(id => window.__hb.ev(`(async function(id){
    var q=byId[id],out={answers:0,unexplained:0,faults:[]};
    var BROKEN=/\\bundefined\\b|\\bNaN\\b|\\[object |⟦|⟧|<\\/?(sub|sup|b|i|em|strong|br|span)\\b/;
    var name=id+" ("+q.type+"): "+String(q.stem||"").slice(0,70);
    var blank=JSON.parse(JSON.stringify(session));
    function fault(what){out.faults.push(name+" — "+what);}
    function show(){
      session=Object.assign(JSON.parse(JSON.stringify(blank)),{queue:[id],index:0,phase:"ask",answers:{},first:{},outcomes:{},
        objectiveFirst:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},lastResult:undefined,wasSkipped:false,skillId:null,point:null});
      visible=true;drawQuestion();
    }
    async function look(when){
      await new Promise(function(done){setTimeout(done,0);});
      var found=main.innerText.match(BROKEN);
      if(found)fault(when+": shows "+JSON.stringify(found[0]));
      if(document.documentElement.scrollWidth>innerWidth+1)fault(when+": page scrolls sideways");
    }
    async function answered(when){
      out.answers++;
      var fb=main.querySelector(".k-feedback");
      if(!fb||fb.innerText.trim().length<3)fault(when+": no feedback");
      await look(when);
    }
    try{
      show();await look("question");
      if(q.type==="single"||q.type==="diagram"||q.type==="multi"){
        var right=[].concat(q.correct),wrong=q.options.map(function(_,i){return i;}).filter(function(i){return right.indexOf(i)<0;});
        var tries=[right].concat(wrong.map(function(i){return right.slice(1).concat(i);}));
        for(var n=0;n<tries.length;n++){
          show();
          tries[n].forEach(function(v){var box=main.querySelector('input[name="kchoice"][value="'+v+'"]');box.click();});
          check(false);
          if(session.lastResult!==(n===0))fault("marked "+(n===0?"wrong although correct":"correct although wrong"));
          if(n&&!(q.optionFeedback&&q.optionFeedback[wrong[n-1]]))out.unexplained++;
          await answered(n?"wrong option "+(wrong[n-1]+1):"correct choice");
        }
      }else{ /* other kinds: what a learner sees on revealing the answer */
        show();check(true);await answered("answer shown");
      }
    }catch(error){fault("the page failed: "+error.message);}
    session=blank;
    return out;
  })(${JSON.stringify(id)})`), id);
  totals.questions++;
  totals.answers += result.answers;
  totals.unexplained += result.unexplained;
  faults.push(...result.faults);
}
await browser.close();
server.close();

const short = totals.questions < 1000;
const failed = short || faults.length > 0 || errors.length > 0;
await report('Human Biology question check found faults', [
  `${totals.questions} questions and ${totals.answers} answers tried: ${faults.length} faults, ${errors.length} script errors.`,
  'Not covered: activities inside Learn lessons, skills questions with changing numbers, wrong answers to typed, matching and ordering questions, and whether the science is right.',
  ...(totals.unexplained ? [`${totals.unexplained} wrong options have no reason of their own. These are counted, not treated as faults.`] : []),
  `Reasons shown only after Help: ${Object.keys(held).sort().map(unit => `${unit} ${held[unit]}`).join(', ') || 'none'}.`,
  ...(short ? ['Far fewer questions than expected were reached.'] : []),
  ...faults.map(line => `- ${line}`), ...[...new Set(errors)].map(line => `- Script error: ${line}`),
], failed);
// On a pull request this run only proves that the check works, so what it finds in the site does not fail it.
process.exitCode = (process.env.GITHUB_EVENT_NAME === 'pull_request' ? short : failed) ? 1 : 0;
