import assert from 'node:assert/strict';
import {checkTopic,findQuestion} from './alevel-pairs-route-checks.mjs';

await checkTopic({
  topic:'a8', concepts:'mut8 stemcells transfac epigen rnai cancer genome fragments invivo probes fingerprint'.split(' '),
  mixed:['traps8','ctx8','linkp2','wordp2'],passages:['pass8','pass8b'],
  targets:[['#catchup-a6-secondmsg',/second messenger/i], ['#practice-logs',/logarithm/i],
    ['#practice-pct',/percentage change/i], ['#exam-regulation',/Regulate gene expression/i]]
}, async (p,course) => {
  const reteach = p.locator('#qf a[href="#catchup-a8-epigen"]');
  const option = p.getByText('One with tumour suppressor genes silenced by methylation',{exact:true}).locator('..').locator('input');
  await findQuestion(p,course + '#lesson-a8-cancer',option);
  const prompt = await p.locator('#qf legend').innerText();
  await option.focus();
  await p.keyboard.press('Space');
  await p.locator('#act').press('Enter');
  const feedback = p.locator('#fb');
  await feedback.waitFor({state:'visible'});
  const checked = await feedback.innerText();
  assert.match(checked,/correct/i);
  await reteach.press('Enter');
  await p.waitForURL('**/#catchup-a8-epigen');
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await feedback.waitFor({state:'visible'});
  assert.equal(new URL(p.url()).hash,'#lesson-a8-cancer');
  assert.equal(await p.locator('#qf legend').innerText(),prompt);
  assert(await option.isChecked());
  assert.equal(await feedback.innerText(),checked);

  const logs = p.locator('#qf a[href="#practice-logs"]');
  await findQuestion(p,course + '#lesson-a8-ctx8',logs);
  const calculation = await p.locator('#qf legend').innerText();
  await p.locator('#numin').fill('36');
  await logs.click();
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).click();
  assert.equal(await p.locator('#qf legend').innerText(),calculation);
  assert.equal(await p.locator('#numin').inputValue(),'36');
  await p.goto(course + '#topic-a8');
  const model = p.getByRole('link',{name:'Molecular biology model',exact:true});
  assert.equal(await model.getAttribute('href'),'/teaching/simulations/molecular-biology/');
  await model.click();
  assert.equal(await p.locator('#tabs .on').innerText(), 'DNA replication');
  await p.getByRole('button',{name:'Gene expression',exact:true}).click();
  assert.equal(await p.locator('#tabs .on').innerText(), 'Gene expression');
});
