import assert from 'node:assert/strict';
import {checkTopic,findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

await checkTopic({
  topic:'a7',
  concepts:'genterms codom sexlink dihybrid linkage epistasis chisq hardy pedigree varsel speciation ecosys interact fieldwork mrrc succession conserve'.split(' '),
  mixed:['traps7','ctx7'], passages:['pass7','pass7b'],
  targets:[
    ['#exam-hardy',/Hardy/], ['#exam-dihybrid',/Derive gametes and crosses/i], ['#practice-hw',/Hardy/],
    ['#practice-gratio',/ratio|probabilit/i], ['#practice-mrr',/recapture/i],
    ['#practical-12',/fieldwork|sampling|investigation/i], ['#practical-12-simulation',/fieldwork|sampling|investigation/i]
  ]
}, async (p, course, width) => {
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
    const targeted = p.locator('#qf a[href="' + href + '"]');
    await findQuestion(p,course + '#lesson-a7-' + id,targeted);
    assert.match(await p.locator('#qf legend').innerText(),question);
    const detours = [async () => {
      await targeted.press('Enter');
      await p.waitForURL('**/' + href);
      if (id === 'fieldwork') {
        await p.getByRole('link',{name:'Explore the practical',exact:true}).click();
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
  const uncertain = p.locator('#qf legend').filter({hasText:/Two pink plants/});
  await findQuestion(p,course + '#lesson-a7-codom',uncertain);
  await p.locator('#qhelp summary').press('Enter');
  await p.locator('#idk').press('Enter');
  await p.locator('#fb').waitFor({state:'visible'});
  assert.equal(await p.locator('#qf a[href^="#catchup-"]').count(),0);
  assert.equal(await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).getAttribute('href'),'#catchup-a7-codom');

});
