import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[['gillFlow',0],['gillFlow',1],['gillFlow',2],['gillFlow',3]];
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280])for(const colorScheme of ['light','dark']){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditEB=(fig,i)=>{var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig===fig)found.push([t,c,q])})));var [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(const [fig,index] of cases){
      const q=await page.evaluate(([fig,i])=>window.__auditEB(fig,i),[fig,index]);assert.equal(q.fig,fig);
      const svg=page.locator('#qf > figure svg').first();
      const texts=await svg.locator('text').evaluateAll(es=>es.map(e=>{let r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return {text:e.textContent,inside:r.left>=s.left-0.5&&r.right<=s.right+0.5&&r.top>=s.top-0.5&&r.bottom<=s.bottom+0.5}}));
      assert.ok(texts.every(t=>t.inside),JSON.stringify(texts));
      const sizes=await svg.locator('text').evaluateAll(nodes=>nodes.map(node=>parseFloat(getComputedStyle(node).fontSize)*Math.hypot(node.getScreenCTM().a,node.getScreenCTM().b)));
      assert.ok(sizes.length>0&&sizes.every(size=>size>=14),`Gill labels are too small at ${width}px/${colorScheme}: ${sizes}`);
      const clarity=await svg.evaluate(root=>{
        const luminance=color=>{const c=color.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*c[0]+.7152*c[1]+.0722*c[2];};
        const contrast=(a,b)=>{const x=[luminance(a),luminance(b)].sort((a,b)=>a-b);return(x[1]+.05)/(x[0]+.05);};
        let parent=root,paper;do{paper=getComputedStyle(parent).backgroundColor;parent=parent.parentElement;}while(paper==='rgba(0, 0, 0, 0)'&&parent);
        const streams=[...root.querySelectorAll('rect')].filter(r=>getComputedStyle(r).stroke!=='none');
        const texts=[...root.querySelectorAll('text')],boxes=texts.map(t=>t.getBBox());
        const textContrast=texts.map((t,i)=>{const b=boxes[i],r=streams.find(r=>{const a=r.getBBox();return b.x+b.width/2>=a.x&&b.x+b.width/2<=a.x+a.width&&b.y+b.height/2>=a.y&&b.y+b.height/2<=a.y+a.height;});return contrast(getComputedStyle(t).fill,r?getComputedStyle(r).fill:paper);});
        const numbers=texts.filter(t=>t.classList.contains('f-ptxt'));
        const contained=numbers.every(t=>{const b=t.getBBox();return streams.some(r=>{const a=r.getBBox();return b.x>=a.x&&b.x+b.width<=a.x+a.width&&b.y>=a.y&&b.y+b.height<=a.y+a.height;});});
        let overlap=false;for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y)overlap=true;}
        return{streams:streams.length,numbers:numbers.length,contained,overlap,minText:Math.min(...textContrast),minOutline:Math.min(...streams.flatMap(r=>[contrast(getComputedStyle(r).stroke,paper),contrast(getComputedStyle(r).stroke,getComputedStyle(r).fill)]))};
      });
      assert.equal(clarity.streams,4);assert.equal(clarity.numbers,20);
      assert.ok(clarity.contained&&!clarity.overlap&&clarity.minText>=4.5&&clarity.minOutline>=3,JSON.stringify(clarity));

      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Gill question overflows the page');

      if(q.t==='num')await page.locator('#numin').fill(String(q.a));
      else {const scope=q.t==='two'?'#p1 ':'';await page.locator(`${scope}label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      if(q.t==='two'){
        assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 label.opt[data-i="${q.a2}"] input`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');
      }
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),q.q);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level fish-gill figure bounds, choices and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
