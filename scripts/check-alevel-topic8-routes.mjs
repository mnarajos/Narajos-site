import assert from 'node:assert/strict';
import {checkTopic,findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

await checkTopic({
  topic:'a8', concepts:'mut8 stemcells transfac epigen rnai cancer genome fragments invivo probes fingerprint endtx'.split(' '),
  learnOverrides:{probes:'#theory-a8-probes?route=learn',fingerprint:'#theory-a8-fingerprint?route=learn'},
  mixed:['ctx8'],passages:['pass8','pass8b'],
  targets:[['#catchup-a6-secondmsg',/second messenger/i], ['#practice-logs',/logarithm/i],
    ['#practice-pct',/percentage change/i], ['#exam-regulation',/Regulate gene expression/i]]
}, async (p,course) => {
  await p.goto(course+'#catchup-a8-transfac');
  const receptorFigure=p.getByRole('img',{name:/oestrogen diffuses.*activated receptor acts as a transcription factor/i});
  const teaching=p.getByText(/activated receptor acts as a transcription factor/i).first();
  await teaching.waitFor({state:'attached'});
  if(!await teaching.isVisible()) await p.getByText('Review key knowledge',{exact:true}).press('Enter');
  await teaching.waitFor();
  await receptorFigure.waitFor();

  const receptorQuestion=p.locator('#qf legend').filter({hasText:/activated receptor cannot bind to regulatory DNA/i});
  await findQuestion(p,course+'#lesson-a8-transfac',receptorQuestion);
  await p.getByRole('radio',{name:/transcription is unchanged because oestrogen still binds/i}).press('Space');
  await p.locator('#act').press('Enter');
  await p.locator('#fb').filter({hasText:/must also be able to act at the target gene/i}).waitFor();
  await p.getByRole('button',{name:'Try again',exact:true}).press('Enter');
  await p.getByRole('radio',{name:/transcription is lower because the activated receptor cannot act/i}).press('Space');
  await p.locator('#act').press('Enter');
  await p.locator('#fb.good').filter({hasText:/hormone binding alone is insufficient/i}).waitFor();
  await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#fb.good').filter({hasText:/hormone binding alone is insufficient/i}).waitFor();

  const regulationState = {phase:'model',modelIndex:1,index:0,queue:[0,1,2,3],completed:false};
  await p.evaluate(state=>{
    const key='keystone.alevel.exam-skills.v1';
    localStorage.setItem(key,JSON.stringify({...JSON.parse(localStorage.getItem(key)||'{}'),regulation:state}));
  },regulationState);
  const challengeLink=p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true});
  await challengeLink.press('Enter');
  await p.waitForURL('**/#challenge-a8-transfac');
  const regulation=p.locator('#regulation-evidence');
  await regulation.getByText(/Activator activity falls/).waitFor();
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#fb.good').filter({hasText:/hormone binding alone is insufficient/i}).waitFor();
  await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await challengeLink.press('Enter');
  await regulation.getByRole('radio',{name:/Transcription stays the same/}).press('Space');
  await regulation.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await regulation.getByRole('button',{name:'Try again',exact:true}).waitFor();
  await regulation.getByRole('radio',{name:/Transcription rate can fall/}).press('Space');
  await regulation.getByRole('button',{name:'Try again',exact:true}).press('Enter');
  await regulation.getByRole('status').filter({hasText:/Less activation can reduce initiation/}).waitFor();
  await regulation.getByRole('button',{name:'Try a different question',exact:true}).press('Enter');
  await regulation.getByText(/A repressor that normally binds/).waitFor();
  const regulationDraft='Less repressor binds DNA, so inhibition falls and transcription can increase.';
  await regulation.getByRole('textbox').fill(regulationDraft);
  await regulation.getByRole('button',{name:'Work through an example',exact:true}).press('Enter');
  await regulation.getByRole('button',{name:'Return to your response',exact:true}).first().press('Enter');
  assert.equal(await regulation.getByRole('textbox').inputValue(),regulationDraft);
  await p.reload();
  await regulation.getByRole('textbox').waitFor();
  assert.equal(await regulation.getByRole('textbox').inputValue(),regulationDraft);
  await regulation.getByRole('button',{name:'Compare with the checklist',exact:true}).press('Enter');
  await regulation.getByText('Less active repressor binds its regulatory site.',{exact:true}).waitFor();
  const retainedRegulation=await p.evaluate(()=>JSON.parse(localStorage.getItem('keystone.alevel.exam-skills.v1')).regulation);
  for(const key of Object.keys(regulationState)) assert.deepEqual(retainedRegulation[key],regulationState[key]);
  assert.equal(retainedRegulation.drafts[3],regulationDraft);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);

  await p.goto(course+'#catchup-a8-genome');
  await p.getByText(/DNA sequence gives its protein-coding potential/).waitFor();
  await p.getByText(/Liver and muscle cells in the same person generally share a genome/).waitFor();
  const genomePair=p.locator('#qf .ptile').filter({hasText:'All the genetic material in a cell'});
  await findQuestion(p,course+'#lesson-a8-genome',genomePair);
  const meanings=[
    ['Genome','All the genetic material in a cell'],
    ['Proteome','The full range of proteins that a cell can produce'],
    ['Genotype','The genetic constitution of an organism'],
    ['Phenotype','The expression of the genotype and its interaction with the environment']
  ];
  for (const [term,meaning] of meanings) {
    await p.locator('#pl').getByRole('button',{name:term,exact:true}).press('Space');
    await p.locator('#pr').getByRole('button',{name:meaning,exact:true}).press('Space');
  }
  await waitForGood(p,30000);
  assert.match(await p.locator('#fb').innerText(),/genes and other DNA/);

  await p.goto(course+'#catchup-a8-genome');
  const sequenceFigure=p.locator('figure').filter({has:p.getByRole('img',{name:/UAA ends translation and adds no amino acid/})});
  await sequenceFigure.getByText('Methionine · alanine',{exact:true}).waitFor();
  await sequenceFigure.getByText('UAA ends translation',{exact:true}).waitFor();
  const assignment='independent-practice/stem-cell-evidence/#different-proteins';
  await p.locator('.lesson-more a[href="/alevel/'+assignment+'"]').press('Enter');
  await p.waitForURL(course+assignment);
  // The link opens this question itself, before the questions ahead of it are marked.
  const explanation=p.locator('#q2');
  await explanation.getByRole('heading',{name:'Q2: Explain different proteins'}).waitFor();
  assert.equal(await explanation.locator('.model-answer').count(),0);
  await explanation.getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
  assert.match(await explanation.locator('.model-answer').innerText(),/without changing the DNA/);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  await p.getByRole('link',{name:'Using genome projects',exact:true}).press('Enter');
  await p.waitForURL(course+'#catchup-a8-genome');

  const reteach = p.locator('#qf a:not([data-fallback])[href="#catchup-a8-epigen"]');
  const option = p.getByText('One with tumour suppressor genes silenced by methylation',{exact:true}).locator('..').locator('input');
  await findQuestion(p,course + '#lesson-a8-cancer',option);
  const back = () => p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  const quietLearn = p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
  await checkQuestionReturns(p,{
    answer:()=>option.press('Space'), readAnswer:()=>option.isChecked(),
    detours:[async () => {
      await reteach.press('Enter');
      await p.waitForURL('**/#catchup-a8-epigen');
      await back();
    }, async () => {
      await quietLearn.press('Enter');
      await p.waitForURL('**/#catchup-a8-cancer');
      await back();
    }, async () => {
      await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await p.getByRole('heading',{name:'Distinguish growth from invasion'}).waitFor();
      await back();
    }]
  });
  assert.match(await p.locator('#fb').innerText(),/correct/i);

  const logs = p.locator('#qf a:not([data-fallback])[href="#practice-logs"]');
  await findQuestion(p,course + '#lesson-a8-ctx8',logs);
  const input = p.locator('#numin');
  await checkQuestionReturns(p,{
    answer:()=>input.fill('36'), readAnswer:()=>input.inputValue(),
    detours:[async () => {
      await logs.press('Enter');
      await p.waitForURL('**/#practice-logs');
      await p.getByRole('link',{name:'Return to your topic question',exact:true}).click();
    }]
  });
  await p.goto(course + '#topic-a8');
  assert.equal(await p.locator('.topic-challenge-activities a[href="#lesson-a8-linkp2"]').count(),1,'linking ideas has one Topic Challenge entrance');
  await p.goto(course + '#lesson-a8-linkp2');
  assert(await p.locator('#qf, #go').count(),'old linking URL opens the maintained questions');
  await p.goto(course + '#topic-a8');
  const model = p.getByRole('link',{name:'Gene expression and mutation model',exact:true});
  assert.equal(await model.getAttribute('href'),'/teaching/simulations/gene-expression-mutation/');
  await model.click();
  assert.equal(await p.locator('h1').innerText(), 'Gene expression and mutation','Topic 8 page link opens the Topic 8 simulation');
  assert.deepEqual(await p.locator('#tabs .tab').allInnerTexts(), ['Gene mutations','Control of gene expression','Cancer']);
  assert.equal(await p.locator('#tabs .on').innerText(), 'Gene mutations', 'which opens on Gene mutations');
  await p.locator('#tabs').getByRole('button',{name:'Control of gene expression'}).click();
  assert.equal(await p.locator('#sel-view').inputValue(),'1','and on the overview');
  const model8 = '/teaching/simulations/gene-expression-mutation/', model4 = '/teaching/simulations/molecular-biology/', base = new URL(course).origin;
  for (const [id,view,value] of [['transfac','tf','3'],['epigen','epi','2'],['rnai','si','5']]) {
    await p.goto(course + '#catchup-a8-' + id);
    const sim = p.locator('.al-quiet-link', {hasText:'Simulation'}).first();
    assert.equal(await sim.getAttribute('href'), model8 + '?view=' + view, id + ' lesson links to its gene expression view');
    await p.goto(base + model8 + '?view=' + view);
    assert.equal(await p.locator('#sel-view').inputValue(), value, id + ' opens on the matching view');
    // a link saved before the move is sent on to the same view
    await p.goto(base + model4 + '?tab=genex&view=' + view);
    await p.waitForURL(u => u.pathname === model8);
    assert.equal(new URL(p.url()).search, '?view=' + view, id + ' old link keeps its view');
    assert.equal(await p.locator('#sel-view').inputValue(), value, id + ' old link opens on the matching view');
  }
  await p.goto(base + model4 + '?tab=genex');
  await p.waitForURL(u => u.pathname === model8);
  assert.equal(new URL(p.url()).search, '?tab=genex', 'an old link with no view opens the gene expression tab');
  assert.equal(await p.locator('#sel-view').inputValue(), '1', 'an old link with no view opens the overview');
  await p.goto(base + model8 + '?view=nonsense');
  assert.equal(await p.locator('#sel-view').inputValue(), '1', 'an unknown view opens the overview');
  await p.goto(base + model4 + '?tab=nonsense');
  assert.equal(await p.locator('#tabs .on').innerText(), 'DNA replication', 'an unknown tab opens DNA replication');
  await p.goto(base + model4);
  assert.equal(await p.locator('#tabs .on').innerText(), 'DNA replication', 'the plain address is unchanged');
  assert.deepEqual(await p.locator('#tabs .tab').allInnerTexts(), ['DNA replication','Meselson–Stahl','Transcription','Splicing','Translation'], 'Molecular biology keeps its five Year 12 sections');
  assert.equal(await p.locator('.moved-note a').getAttribute('href'), model8 + '?tab=genex', 'and points to gene expression in the Topic 8 simulation');
  const uncertain = p.locator('#qf legend').filter({hasText:/carrot root/});
  await findQuestion(p,course + '#lesson-a8-stemcells',uncertain);
  await p.locator('#idk').press('Enter');
  await p.locator('#fb').waitFor({state:'visible'});
  assert.equal(await p.locator('#qf a:not([data-fallback])[href^="#catchup-"]').count(),0);
  assert.equal(await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).getAttribute('href'),'#catchup-a8-stemcells');

  await p.goto(course + '#catchup-a8-stemcells');
  await p.getByText(/mRNA is translated into polypeptides/).waitFor();
  await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  await p.getByRole('heading',{name:'Explain the new protein'}).waitFor();
  const draft = p.locator('#osmosis-answer');
  await draft.fill('The same gene can be expressed differently.');
  await p.reload();
  await draft.waitFor();
  assert.equal(await draft.inputValue(),'The same gene can be expressed differently.');
  await p.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
  assert.match(await p.locator('.osm-feedback').innerText(),/transcription of the gene/);
  await p.getByRole('link',{name:'Continue: Use two kinds of evidence'}).press('Enter');
  await p.getByRole('heading',{name:'Use two kinds of evidence'}).waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);

  await p.goto(course+'independent-practice/stem-cell-evidence/');
  await p.getByRole('heading',{name:'Evidence of cell specialisation'}).waitFor();
  const answer = p.locator('#q1 .model-answer');
  assert.equal(await answer.count(),0);
  await p.locator('#q1').getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
  assert.match(await answer.innerText(),/45%/);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);

  // The bee passage is a teaching model, not a claim that a real colony has
  // one genome or that the simulated result establishes causation.
  const beeQuestion = p.locator('#qf legend').filter({hasText:'queens and workers share many genes'});
  await findQuestion(p,course + '#lesson-a8-pass8b',beeQuestion);
  const passage = p.locator('#psg');
  if (await passage.getAttribute('open') === null) await passage.locator('summary').press('Enter');
  assert.match(await passage.innerText(),/individual genomes can differ/i);
  assert.match(await passage.innerText(),/experimental results are simulated/i);
  assert.equal(await p.locator('#qf > .actions').evaluate(el => getComputedStyle(el).position),'static');
  const beeAnswer = p.getByText('Differences in which genes are expressed',{exact:true}).locator('..').locator('input');
  await beeAnswer.press('Space');
  await p.locator('#act').press('Enter');
  assert.match(await p.locator('#fb').innerText(),/does not mean individual bees have identical genomes/i);

  const recurrence = p.locator('#qf legend').filter({hasText:/relative percentage decrease in recurrence|second simulated comparison/});
  await findQuestion(p,course + '#lesson-a8-pass8',recurrence);
  if (await passage.getAttribute('open') === null) await passage.locator('summary').press('Enter');
  assert.match(await passage.innerText(),/activated receptor acts as a transcription factor/);
  assert.match(await passage.innerText(),/In a simulated comparison/);
  await p.locator('#numin').fill((await recurrence.innerText()).includes('second simulated') ? '35.7' : '34.4');
  await p.locator('#act').press('Enter');
  await waitForGood(p,30000);

  await p.goto(course + '#topic-a8');
  await p.locator('h1').filter({hasText:'Control of gene expression'}).waitFor();
  await p.goto(course + '#lesson-a8-pass8?task=recurrence-claim');
  await p.locator('#qf legend').filter({hasText:/Tamoxifen stops breast cancer coming back/}).waitFor();
  const recurrenceAnswer = p.getByRole('radio',{name:/In the simulated data, recurrence is lower/});
  await recurrenceAnswer.press('Space');
  await p.locator('#act').press('Enter');
  await p.locator('#fb.good').filter({hasText:'11 percentage points lower'}).waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);

  await p.goto(course + '#catchup-a8-cancer');
  await p.getByText(/Growth rates vary\. A rapidly growing mass alone does not show invasion/).waitFor();
  await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  await p.getByRole('heading',{name:'Distinguish growth from invasion'}).waitFor();
  const cancerDraft = p.locator('#osmosis-answer');
  await cancerDraft.fill('B invaded neighboring tissue.');
  await p.reload();
  await cancerDraft.waitFor();
  assert.equal(await cancerDraft.inputValue(),'B invaded neighboring tissue.');
  await p.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
  assert.match(await p.locator('.osm-feedback').innerText(),/stronger evidence of malignancy/);
  await p.getByRole('link',{name:'Continue: Connect expression to cell division'}).press('Enter');
  await p.getByRole('heading',{name:'Connect expression to cell division'}).waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);

  const regulationProgress={phase:'model',modelIndex:1,index:0,queue:[0,1,2],completed:false};
  await p.evaluate(progress=>{
    const key='keystone.alevel.exam-skills.v1';
    localStorage.setItem(key,JSON.stringify({...JSON.parse(localStorage.getItem(key)||'{}'),geneExpression:progress}));
  },regulationProgress);
  for (const [concept, evidence] of [
    ['epigen', 'Leaf measurements (mean; range)'],
    ['rnai', 'Measurements after RNA introduction (mean; range)']
  ]) {
    const route=course+'#challenge-a8-'+concept;
    await p.goto(course+'#catchup-a8-'+concept);
    await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await p.waitForURL(route);
    const investigation=p.locator('#regulation-evidence');
    await investigation.getByRole('table',{name:evidence,exact:true}).waitFor();
    const response=investigation.locator('textarea');
    const written='The measurements support a possible explanation for '+concept+'.';
    await response.fill(written);
    await investigation.getByRole('button',{name:'Work through an example',exact:true}).press('Enter');
    await investigation.getByRole('button',{name:'Return to your response',exact:true}).first().press('Enter');
    assert.equal(await response.inputValue(),written);
    await p.reload();
    assert.equal(await response.inputValue(),written);
    await investigation.getByRole('button',{name:'Compare with the checklist',exact:true}).press('Enter');
    await investigation.getByRole('button',{name:'Finish review',exact:true}).waitFor();
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  }
  const savedRegulation=await p.evaluate(()=>JSON.parse(localStorage.getItem('keystone.alevel.exam-skills.v1')).geneExpression);
  for(const key of Object.keys(regulationProgress)) assert.deepEqual(savedRegulation[key],regulationProgress[key]);

});
