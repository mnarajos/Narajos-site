import assert from 'node:assert/strict';
import {checkTopic,findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

await checkTopic({
  topic:'a7',
  concepts:'genterms codom sexlink dihybrid linkage epistasis chisq genepool hweq hardy pedigree varsel speciation ecosys niche capacity interact fieldwork mrrc succession conserve'.split(' '),
  mixed:['traps7','ctx7'], passages:[],
  targets:[
    ['#exam-hardy',/Hardy/], ['#exam-dihybrid',/Derive gametes and crosses/i], ['#practice-hw',/Hardy/],
    ['#practice-gratio',/ratio|probabilit/i], ['#practice-mrr',/recapture/i],
    ['#practical-12',/fieldwork|sampling|investigation/i], ['#practical-12-simulation',/fieldwork|sampling|investigation/i]
  ]
}, async (p, course, width) => {
  await p.goto(course + '#topic-a7');
  assert.equal(await p.locator('.topic-exam-technique a[href="#lesson-a7-pass7b"]').count(),0,'rabbits have no duplicate Exam technique row');
  assert.equal(await p.locator('.topic-challenge-activities a[href="#lesson-a7-pass7b"]').count(),1,'rabbits are a Topic Challenge activity');
  await p.goto(course+'#lesson-a7-pass7b');
  assert.match(await p.locator('#psg summary').innerText(),/rabbits and myxomatosis/i,'old passage URL opens maintained content');
  await p.goto(course + '#topic-a7');
  assert.equal(await p.locator('.topic-exam-technique a[href="#lesson-a7-pass7"]').count(),0,'squirrels have no duplicate Exam technique row');
  assert.equal(await p.locator('a.lesson-icon[href="#lesson-a7-pass7"]').count(),1,'squirrels are a named conservation Challenge activity');
  await p.goto(course+'#lesson-a7-pass7');
  assert.match(await p.locator('#psg summary').innerText(),/squirrels/i,'old passage URL opens maintained content');
  await p.goto(course + '#topic-a7');
  const sections = p.locator('section.stage');
  for (const [heading, count] of [
    ['7A Genetics',8], ['7B Populations and evolution',5], ['7C Populations in ecosystems',8]
  ]) {
    const section = sections.filter({has:p.getByRole('heading',{name:heading,exact:true})});
    assert.equal(await section.locator('.concept').count(),count,heading);
  }
  const inheritance = sections.filter({has:p.getByRole('heading',{name:'7A Genetics',exact:true})});
  await inheritance.locator('a[href="#lesson-a7-pedigree"]').waitFor();
  const ecology = sections.filter({has:p.getByRole('heading',{name:'7C Populations in ecosystems',exact:true})});
  await ecology.locator('a[href="#practical-12"]').first().waitFor();
  const numerical = p.locator('#numin');
  const quietLearn = p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
  const goBack = () => p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  const routes = [
    ['ctx7','#exam-hardy',/1 in (2500|3600)/],
    ['fieldwork','#catchup-a7-fieldwork',/quadrat/i],
    ['sexlink','#catchup-a7-pedigree',/probability/i],
    ['mrrc','#practice-mrr',/recapture|mark|population/i]
  ];
  for (const [id, href, question] of routes) {
    const targeted = p.locator('#qf a:not([data-fallback])[href="' + href + '"]');
    await findQuestion(p,course + '#lesson-a7-' + id,targeted);
    assert.match(await p.locator('#qf legend').innerText(),question);
    const detours = [async () => {
      await targeted.press('Enter');
      await p.waitForURL('**/' + href);
      if (id === 'fieldwork') {
        await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Required practical 12',exact:true}).click();
        await p.waitForURL('**/#practical-12');
        if (width === 375) await p.goBack();
        else await p.getByRole('link',{name:/Back to Learn/}).press('Enter');
      }
      if (id === 'mrrc') await p.getByRole('link',{name:'Return to your topic question',exact:true}).click();
      else await goBack();
    }];
    if (id === 'sexlink') detours.push(async () => {
      await quietLearn.press('Enter');
      await p.waitForURL('**/#catchup-a7-sexlink');
      await goBack();
    });
    await checkQuestionReturns(p,{answer:()=>numerical.fill('37'),readAnswer:()=>numerical.inputValue(),detours});
  }
  const bloodGroups = p.locator('#qf legend').filter({hasText:/Two people with blood group AB/});
  await findQuestion(p,course + '#lesson-a7-codom',bloodGroups);
  await p.locator('#idk').press('Enter');
  await p.locator('#fb').waitFor({state:'visible'});
  assert.match(await p.locator('#fb').innerText(), /1 A : 2 AB : 1 B/);
  await p.locator('#qf a:not([data-fallback])[href="#catchup-a7-codom"]').first().press('Enter');
  await p.getByRole('heading', {name:'Codominance and multiple alleles',exact:true,level:1}).waitFor();
  await goBack();
  await bloodGroups.waitFor();
  assert.equal(await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).getAttribute('href'),'#catchup-a7-codom');

});
