import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const ids=['dnachrom','code','rnas','transcription','translation','mutation','chromut','meiosis','meiosisvar','natsel','selection','aseptic','species','taxonomy','biodiv','investdiv','sampling'];
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/';
try {
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(app+'#topic-a4');
  const rendered=await page.locator('a.lesson-row-title[href^="#catchup-a4-"]').evaluateAll(links=>links.map(a=>a.getAttribute('href').slice('#catchup-a4-'.length)).filter(id=>!/^(traps|ctx)\d$/.test(id)).sort());
  assert.deepEqual(rendered,[...ids].sort(),'all Topic 4 mappings are covered');
  for(const id of ids){
    const learn='#catchup-a4-'+id,revise='#lesson-a4-'+id;
    const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
    assert.equal(await card.count(),1,`${id}: card`);
    const title=(await card.locator('h3 a').innerText()).trim();
    assert.equal(await card.locator(`a.lesson-row-title[href="${learn}"]`).count(),1,`${id}: Learn`);
    assert.equal(await card.locator(`a.lesson-row-revise[href="${revise}"]`).count(),1,`${id}: Revise`);
    await page.goto(app+learn);
    assert.equal((await page.locator('main h1').first().innerText()).trim(),title,`${id}: teaching title`);
    assert((await page.locator('main').innerText()).length>120,`${id}: teaching content`);
    await page.goto(app+revise);
    assert(await page.locator('#qf, #go').count(),`${id}: direct question entry`);
    await page.goto(app+'#topic-a4');
  }
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a4-pass4"]').count(),0,'beaks have no duplicate Exam technique row');
  assert.equal(await page.locator('a.lesson-icon[href="#lesson-a4-pass4"]').count(),1,'beaks are a named selection Challenge activity');
  await page.goto(app+'#lesson-a4-pass4');
  assert.match(await page.locator('#psg summary').innerText(),/beaks and drought/i,'old passage URL opens maintained content');
  await page.goto(app+'#topic-a4');
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a4-pass4b"]').count(),0,'red panda has no duplicate Exam technique row');
  assert.equal(await page.locator('a.lesson-icon[href="#lesson-a4-pass4b"]').count(),1,'red panda is a named classification Challenge activity');
  await page.goto(app+'#lesson-a4-pass4b');
  assert.match(await page.locator('#psg summary').innerText(),/red panda/i,'old passage URL opens maintained content');
  await page.goto(app+'#topic-a4');
  assert.equal(await page.locator('.topic-challenge-activities a[href="#lesson-a4-linkp1"]').count(),1,'linking ideas has one Topic Challenge entrance');
  await page.goto(app+'#lesson-a4-linkp1');
  assert(await page.locator('#qf, #go').count(),'old linking URL opens the maintained questions');
  for(const id of ['traps4','ctx4']){
    await page.goto(app+'#topic-a4');
    const card=page.locator('.concept').filter({has:page.locator(`a.lesson-row-revise[href="#lesson-a4-${id}"]`)});
    assert.equal(await card.count(),1,`${id}: mixed practice remains directly accessible`);
    assert.equal(await card.locator(`a[href="#catchup-a4-${id}"]`).count(),1,`${id}: existing recap remains available`);
    await page.goto(app+`#lesson-a4-${id}`);
    assert(await page.locator('#qf, #go').count(),`${id}: question bank opens`);
  }
  for(const [id,tabs] of [['transcription',['transcription','splicing']],['translation',['translation']]]){
    await page.goto(app+`#catchup-a4-${id}`);
    const hrefs=await page.locator('a.kc-simulation-link').evaluateAll(a=>a.map(x=>x.getAttribute('href')));
    assert.deepEqual(hrefs,tabs.map(t=>`/teaching/simulations/molecular-biology/?tab=${t}`),`${id}: simulation links open on the matching tab`);
    for(const t of tabs){
      await page.goto(base+`/teaching/simulations/molecular-biology/?tab=${t}`);
      assert.equal((await page.locator('.tab.on').innerText()).trim().toLowerCase(),t,`${id}: ${t} link opens on the ${t} tab`);
    }
  }
  await page.goto(base+'/teaching/simulations/molecular-biology/');
  assert.equal((await page.locator('.tab.on').innerText()).trim(),'DNA replication','simulation opens on the stated process');
  await page.getByRole('button',{name:'Transcription',exact:true}).press('Enter');
  assert.equal((await page.locator('.tab.on').innerText()).trim(),'Transcription');
  await page.getByRole('button',{name:'Translation',exact:true}).press('Enter');
  assert.equal((await page.locator('.tab.on').innerText()).trim(),'Translation');
  assert.deepEqual(errors,[]);await page.close();
  for(const viewport of [{width:1280,height:900},{width:375,height:812}]){
    const p=await browser.newPage({viewport,reducedMotion:'reduce'});
    await p.goto(app+'#topic-a4');
    await p.locator('h3 a[href="#catchup-a4-dnachrom"]').press('Enter');
    await p.locator('main h1').filter({hasText:/DNA/i}).waitFor();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Learn reflows');
    await p.getByRole('link',{name:'Revise',exact:true}).press('Enter');
    const answer=p.getByText('A section of DNA that holds the instructions for making a protein or an RNA',{exact:true}).locator('..').locator('input');
    await answer.focus();await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await answer.isChecked(),'Learn return restores draft');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const feedback=await p.locator('#fb').innerText();
    await p.locator('#act').press('Enter');await p.locator('#qback').press('Enter');
    assert(await answer.isChecked(),'Back restores response');
    assert.equal(await p.locator('#fb').innerText(),feedback,'Back restores feedback');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Revise reflows');
    // A wrong ordinary Topic 4 answer offers one clearly named teaching action.
    await p.goto(app+'#topic-a4');
    await p.locator('h3 a[href="#catchup-a4-dnachrom"]').waitFor();
    await p.goto(app+'#lesson-a4-dnachrom');
    const wrong=p.getByText('A whole chromosome',{exact:true}).locator('..').locator('input');
    await wrong.focus();await p.keyboard.press('Space');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    assert.equal(await p.getByRole('link',{name:'Reteach',exact:true}).count(),1,'one Reteach after an incorrect answer');
    assert.equal(await p.getByRole('link',{name:/Revisit the catch-up explanation/i}).count(),0,'no duplicate teaching link');

    // Practical 6 keeps the originating lesson and checked answer.
    await p.goto(app+'#lesson-a4-aseptic');
    if(await p.locator('#go').count())await p.locator('#go').press('Enter');
    const aseptic=p.getByText('To kill unwanted microorganisms',{exact:true}).locator('..').locator('input');
    await aseptic.focus();await p.keyboard.press('Space');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const asepticFeedback=await p.locator('#fb').innerText();
    const asepticQuestion=await p.locator('#qf legend').innerText();
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Required practical \d+$/}).press('Enter');
    await p.locator('#rp-activity').waitFor();
    await p.goBack();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert.equal(await p.locator('#qf legend').innerText(),asepticQuestion);
    assert(await aseptic.isChecked(),'RP6 restores answer');
    assert.equal(await p.locator('#fb').innerText(),asepticFeedback,'RP6 restores feedback');
    // Reach authored question-specific teaching in the actual lesson sequence.
    const seek = async (id,pattern) => {
      await p.goto(app+'#topic-a4');
      await p.locator(`h3 a[href="#catchup-a4-${id}"]`).waitFor();
      await p.goto(app+`#lesson-a4-${id}`);
      await p.locator('#qf').waitFor();
      for(let step=0;step<65;step++){
        if(await p.locator('#rtgo').count()){await p.locator('#rtgo').press('Enter');continue;}
        if(!await p.locator('#qf').count())break;
        if(pattern.test(await p.locator('#qf legend').first().innerText()))return;
        await p.locator('#idk').press('Enter');
        await p.locator('#act').press('Enter');
      }
      assert.fail(`${id}: target question not reached`);
    };
    for(const [id,pattern,option,target,teaching] of [
      ['code',/One base is added/, 'The reading frame shifts','#catchup-a4-mutation',/adding or deleting one base/i],
      ['rnas',/same genome but different proteomes/, 'Different genes are expressed','#catchup-a8-genome',/different expression/i],
      ['investdiv',/same amino acid sequence in a protein/, 'The genetic code is degenerate','#catchup-a4-code',/degenerate/i]
    ]){
      await seek(id,pattern);
      const prompt=await p.locator('#qf legend').first().innerText();
      const optionInput=p.getByText(option,{exact:true}).locator('..').locator('input');
      await optionInput.focus();await p.keyboard.press('Space');
      if(id==='code'||id==='rnas'){
        await p.locator('#act').press('Enter');
        await p.locator('#p2').waitFor({state:'visible'});
      }
      const specific=p.getByRole('link',{name:'Reteach',exact:true});
      assert.equal(await specific.getAttribute('href'),target,`${id}: specific teaching`);
      await specific.press('Enter');
      await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
      assert.match(await p.locator('main').innerText(),teaching,`${id}: relevant explanation`);
      await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
      await p.locator('#qf').waitFor();
      assert.equal(await p.locator('#qf legend').first().innerText(),prompt);
      assert(await optionInput.isChecked(),`${id}: targeted return preserves response`);
      if(id==='code'||id==='rnas')assert(await p.locator('#p2').isVisible(),`${id}: second part restored`);
    }

    // Frameshift feedback distinguishes regrouping from every triplet changing.
    await seek('mutation',/single-base deletion in a coding sequence have a greater effect|one base is deleted near the start of a coding sequence/i);
    const isTwo=await p.getByText('It causes a frameshift',{exact:true}).count()>0;
    const mutationAnswer=p.getByText(isTwo?'It causes a frameshift':'It causes a frameshift, regrouping later bases into triplets',{exact:true}).locator('..').locator('input');
    await mutationAnswer.focus();await p.keyboard.press('Space');
    await p.locator('#act').press('Enter');
    if(isTwo){
      await p.locator('#p2').waitFor({state:'visible'});
      const reason=p.getByText('Later bases are grouped differently into triplets, so the amino acid sequence may change',{exact:true}).locator('..').locator('input');
      await reason.focus();await p.keyboard.press('Space');await p.locator('#act').press('Enter');
    }
    await p.locator('#fb').waitFor({state:'visible'});
    assert.match(await p.locator('#fb').innerText(),/some triplets (?:may )?(?:remain|can remain) the same by chance/i);
    assert.doesNotMatch(await p.locator('#fb').innerText(),/every (?:following|later) triplet.*changes/i);
    await seek('mutation',/A complete coding triplet is deleted/);
    const codon=p.getByText('One amino acid is lost, but the reading frame is not changed',{exact:true}).locator('..').locator('input');
    await codon.focus();await p.keyboard.press('Space');await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    assert.match(await p.locator('#fb').innerText(),/without shifting the later reading frame/i);

    // Question-specific teaching can cross topics while retaining the checked answer.
    await p.goto(app+'#lesson-a4-sampling');
    const mean=p.locator('label',{has:p.getByText('5 cm',{exact:true})}).locator('input');
    await mean.focus();await p.keyboard.press('Space');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const meanFeedback=await p.locator('#fb').innerText();
    await p.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
    await p.waitForURL('**/#catchup-a7-fieldwork');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    assert.match(await p.locator('main').innerText(),/3 \+ 5 \+ 4 \+ 4 \+ 5.*4\.2/s,'worked mean is available');
    await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Required practical \d+$/}).press('Enter');
    await p.locator('#rp-activity').waitFor();
    await p.getByRole('link',{name:/Back to Learn/}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await mean.isChecked(),'cross-topic return restores answer');
    assert.equal(await p.locator('#fb').innerText(),meanFeedback,'cross-topic return restores feedback');

    // Reach a later unsupported mean + SD question using existing answer reveal.
    await p.goto(app+'#topic-a4');
    await p.locator('h3 a[href="#catchup-a4-sampling"]').waitFor();
    await p.goto(app+'#lesson-a4-sampling');
    await p.locator('#qf').waitFor();
    let found=false;
    for(let step=0;step<40;step++){
      if(await p.locator('#rtgo').count()){await p.locator('#rtgo').press('Enter');continue;}
      if(!await p.locator('#qf').count())break;
      const prompt=await p.locator('#qf legend').first().innerText();
      if(/mean \+ 1 SD/i.test(prompt)){found=true;break;}
      await p.locator('#idk').press('Enter');
      await p.locator('#act').press('Enter');
    }
    assert(found,'reached a mean + SD question');
    for(const h of await p.getByRole('link',{name:'Reteach',exact:true}).evaluateAll(a=>a.map(x=>x.getAttribute('href'))))assert.equal(h,'#catchup-a4-sampling','Reteach goes to the lesson Learn page, not unrelated calculation teaching');
    assert.equal(await p.getByRole('link',{name:'Learn',exact:true}).getAttribute('href'),'#catchup-a4-sampling','general sampling recap remains available');
    await p.close();
  }
  // The bank rotates two mean versions; deterministic seeds exercise both.
  for(const [seed,version] of [[2,/Four leaves/],[3,/Five leaves/]]){
    const p=await browser.newPage();
    await p.addInitScript(seed=>{let state=seed;Math.random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};},seed);
    await p.goto(app+'#lesson-a4-sampling');
    const seek=async pattern=>{
      for(let i=0;i<50;i++){
        if(await p.locator('#rtgo').count()){await p.locator('#rtgo').press('Enter');continue;}
        if(!await p.locator('#qf').count())break;
        if(pattern.test(await p.locator('#qf legend').first().innerText()))return;
        await p.locator('#idk').press('Enter');await p.locator('#act').press('Enter');
      }
      assert.fail(`seed ${seed}: question not reached`);
    };
    await seek(/(?:Four|Five) leaves/);
    assert.match(await p.locator('#qf legend').first().innerText(),version);
    await p.locator('#numin').fill('12');
    await p.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    assert.match(await p.locator('main').innerText(),/3 \+ 5 \+ 4 \+ 4 \+ 5.*4\.2/s);
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#numin').waitFor();
    assert.equal(await p.locator('#numin').inputValue(),'12','numeric draft restored');
    await p.locator('#idk').press('Enter');await p.locator('#act').press('Enter');
    await seek(/mean \+ 1 SD/i);
    for(const h of await p.getByRole('link',{name:'Reteach',exact:true}).evaluateAll(a=>a.map(x=>x.getAttribute('href'))))assert.equal(h,'#catchup-a4-sampling','Reteach goes to the lesson Learn page, not an unrelated worked example');
    assert.equal(await p.getByRole('link',{name:'Learn',exact:true}).getAttribute('href'),'#catchup-a4-sampling');
    await p.close();
  }
  console.log(`Checked ${ids.length} Topic 4 mappings and desktop/mobile learning and RP6 journeys.`);
} finally {await browser.close();server.close();}
