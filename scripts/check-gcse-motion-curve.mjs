import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  const page = await browser.newPage({viewport:{width:320,height:900},reducedMotion:'reduce'});
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.goto(base + '/gcse/#lesson-b1-cells');
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="p5";L.c=DATA.p5.byId.dtgraph;L.queue=[L.c.qs.find(q=>q.fig==="dtCurve"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  const geometry = await page.locator('#qf svg').evaluate(svg => {
    const curve = svg.querySelector('path.f-line');
    if (!curve) return null;
    const length = curve.getTotalLength();
    function atX(x) {
      let lo=0, hi=length;
      for(let i=0;i<35;i++){const mid=(lo+hi)/2;if(curve.getPointAtLength(mid).x<x)lo=mid;else hi=mid;}
      return curve.getPointAtLength((lo+hi)/2).y;
    }
    const xs = Array.from({length:7}, (_,i) => 52+274*i/6);
    const x4=xs[4];
    return {ys:xs.map(atX),left:atX(x4)-atX(x4-1),right:atX(x4+1)-atX(x4)};
  });
  assert.ok(geometry, 'A continuous curve is present');
  geometry.ys.forEach((y,i) => assert.ok(Math.abs(y-(204-4.75*i*i))<0.15, `Curve passes through point ${i}`));
  assert.ok(Math.abs(geometry.left-geometry.right)<0.05, 'The marked point has a continuous tangent');
  await page.locator('#qf summary').filter({hasText: /Show (?:the data as a table|data table)/}).press('Enter');
  assert.match(await page.locator('#qf table').innerText(), /16/);
  await page.getByText('Draw a tangent at that time and find its gradient', {exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE motion curve geometry and assessment check passed.');
} finally {
  await browser.close();
  server.close();
}
