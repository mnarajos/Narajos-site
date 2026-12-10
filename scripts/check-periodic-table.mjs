import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
// RSC periodic table: https://www.rsc.org/periodic-table
const rows = [
 'H He', 'Li Be B C N O F Ne', 'Na Mg Al Si P S Cl Ar',
 'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr',
 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe',
 'Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn',
 'Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'
];
const groups = [['Li','Na','K','Rb','Cs','Fr'],['F','Cl','Br','I','At','Ts'],['He','Ne','Ar','Kr','Xe','Rn','Og']];
const {server,base} = await servePublic();
const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}), args:['--no-sandbox']});
try {
 for (const width of [320,1280]) {
  const page = await browser.newPage({viewport:{width,height:900}});
  await page.goto(`${base}/science-catch-up/lesson/?year=8&topic=periodic-table`);
  const reference = page.getByText('Explore the full periodic table (optional)', {exact:true});
  await reference.focus(); await page.keyboard.press('Enter');
  const grid=page.locator('.catchup-periodic').first(); await grid.waitFor();
  assert(await page.getByText(/Key: In each box, the number at the top is the atomic number/).first().isVisible(), 'element key is visible');
  const cells=await grid.locator(':scope > span').evaluateAll(els=>els.map(e=>({symbol:e.dataset.symbol,number:+e.dataset.atomicNumber,row:+getComputedStyle(e).gridRowStart,column:+getComputedStyle(e).gridColumnStart,classes:e.className})));
  const ordered=rows.flatMap(r=>r.split(' ')); assert.equal(cells.length,118);
  ordered.forEach((symbol,i)=>assert.equal(cells.find(c=>c.symbol===symbol)?.number,i+1,`${symbol} atomic number`));
  const expectedRows = [
    [[1,'H'],[18,'He']],
    'Li Be B C N O F Ne'.split(' ').map((s,i)=>[[1,2,13,14,15,16,17,18][i],s]),
    'Na Mg Al Si P S Cl Ar'.split(' ').map((s,i)=>[[1,2,13,14,15,16,17,18][i],s]),
    rows[3].split(' ').map((s,i)=>[i+1,s]), rows[4].split(' ').map((s,i)=>[i+1,s]),
    'Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn'.split(' ').map((s,i)=>[i+1,s]),
    'Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ').map((s,i)=>[i+1,s]),
    'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' ').map((s,i)=>[i+4,s]),
    'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ').map((s,i)=>[i+4,s])
  ];
  expectedRows.forEach((row,i)=>row.forEach(([column,symbol])=>{const c=cells.find(c=>c.symbol===symbol); assert.deepEqual([c.row,c.column],[i+1,symbol==='H'?9:column],`${symbol} position`);}));
  for(const [i,names] of groups.entries()) for(const symbol of names) {const c=cells.find(c=>c.symbol===symbol); assert.equal(c.column,[1,17,18][i],symbol); assert(c.classes.includes(['catchup-group-one','catchup-group-seven','catchup-group-zero'][i]),symbol);}
  assert.equal(cells.find(c=>c.symbol==='H').column,9);
  assert(!cells.find(c=>c.symbol==='H').classes.includes('catchup-group-one'));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'page reflows');
  const scroller=page.getByRole('region',{name:/Complete periodic table/}).first(); await scroller.focus(); for (let i=0;i<8;i++) await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
  if (await scroller.evaluate(e=>e.scrollWidth>e.clientWidth)) assert(await scroller.evaluate(e=>e.scrollLeft>0),'keyboard scrolling');
  await page.close();
 }
 console.log('Periodic table numbers, highlighted groups, mobile reflow and keyboard scrolling passed.');
} finally {await browser.close();server.close();}
