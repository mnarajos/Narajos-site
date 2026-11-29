import assert from 'node:assert/strict';
import {checkTopic,findQuestion} from './alevel-pairs-route-checks.mjs';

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
  for (const [id, href] of [['ctx7','#exam-hardy'],['fieldwork','#catchup-a7-fieldwork']]) {
    const link = p.locator('#qf a[href="' + href + '"]').filter({hasText:/Related teaching/});
    await findQuestion(p, course + '#lesson-a7-' + id, link);
    const legend = p.locator('#qf legend'), input = p.locator('#numin'), feedback = p.locator('#fb');
    const prompt = await legend.innerText();
    assert.match(prompt,id === 'ctx7' ? /1 in (2500|3600)/ : /quadrat/i);
    await input.fill('37');
    await p.locator('#act').press('Enter');
    await feedback.waitFor({state:'visible'});
    const checked = await feedback.innerText();
    assert(checked.trim());
    await link.press('Enter');
    await p.waitForURL('**/' + href);
    if (id === 'fieldwork') {
      await p.getByRole('link',{name:'Explore the practical',exact:true}).click();
      await p.waitForURL('**/#practical-12');
      if (width === 375) await p.goBack();
      else await p.getByRole('link',{name:/Back to Learn/}).press('Enter');
    }
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await feedback.waitFor({state:'visible'});
    assert.equal(new URL(p.url()).hash,'#lesson-a7-' + id);
    assert.equal(await legend.innerText(),prompt);
    assert.equal(await input.inputValue(),'37');
    assert.equal(await feedback.innerText(),checked);
  }
  const mrr = p.locator('#qf a[href="#practice-mrr"]');
  await findQuestion(p,course + '#lesson-a7-mrrc',mrr);
  const prompt = await p.locator('#qf legend').innerText();
  await p.locator('#numin').fill('23');
  await mrr.click();
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).click();
  assert.equal(await p.locator('#qf legend').innerText(),prompt);
  assert.equal(await p.locator('#numin').inputValue(),'23');
});
