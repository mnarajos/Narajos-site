/* ================= Data tab and the measuring task ================= */
//@@ alevel
const MEAS=["B","E","H"];
//@@ human
const MEAS=["A","S","T"];
//@@ end
const plateRun=()=>latestRun("x",{ev:"plate"});
const runPlate=r=>r?makePlate(r.d.seed):null;
function dataHTML(){const r=plateRun();if(!r)return`<div class="fig app"><p class="spec">Your results appear here once your plate has been incubated.</p></div>`;
//@@ alevel
 const pl=runPlate(r),done=ST.res.c9;
//@@ human
 const pl=runPlate(r),done=ST.res.c10;
//@@ end
 let h=`<div class="fig app"><h3 class="figh">Diameter of clear zone / mm <span class="spec" style="font-weight:500">(your latest plate)</span></h3><div class="scroll"><table class="dt"><thead><tr><th>Disc</th><th>Antibiotic</th><th>1st</th><th>2nd</th><th>Mean</th></tr></thead><tbody>`;
 pl.z.forEach(z=>{const mine=MEAS.includes(z.L),show=!mine||done;
  h+=`<tr${mine?' class="mine"':""}><th scope="row">${z.L}</th><td class="tl">${z.n}</td>`+(show?(z.d1?`<td>${z.d1}</td><td>${z.d2}</td><td>${f1(meanD(z))}</td>`:`<td>0</td><td>0</td><td>0</td>`):`<td colspan="3" class="spec">you measure this</td>`)+`</tr>`;});
 h+=`</tbody></table></div><p class="spec">Each diameter is the whole clear zone, edge to edge, including the 6 mm disc. 0 means no clear zone: the disc itself is not a zone. Rows you measure are highlighted.</p></div>`;
 return h;}
function renderData(){const el=$("#p-data");if(el)el.innerHTML=dataHTML();}
/* measuring task: three zones, two diameters each, read from the ruler in the Plate tab */
function measureTaskHTML(t){const r=plateRun();let h="";
 if(!r)return`<p>${t.missing}</p>${needLine(t,false)}</div>`;
 const pl=runPlate(r),res=ST.res[t.id],M=ST.meas||{},F=ST.measFb||{};
 h+=`<p>${t.q}</p><div class="scroll"><table class="dt mtab"><thead><tr><th>Disc</th><th>1st (across) / mm</th><th>2nd (up and down) / mm</th><th>Mean / mm</th></tr></thead><tbody>`;
 MEAS.forEach(L=>{const z=zoneOf(pl,L);h+=`<tr><th scope="row">${L}</th>`;
  for(const k of[1,2]){const key=L+k,ok=res||F[key]===true;h+=`<td>${ok?`<span class="ok">${esc(M[key])} ✓</span>`:`<input inputmode="decimal" data-meas="${key}" aria-label="Zone ${L}, ${k===1?"first":"second"} diameter in mm" value="${esc(M[key]||"")}">`}${!ok&&typeof F[key]==="string"?`<span class="mfb">${F[key]}</span>`:""}</td>`;}
  h+=`<td>${res?f1(meanD(z)):"–"}</td></tr>`;});
 h+=`</tbody></table></div>`;
 if(res)return h+`<div class="fb good${nw(t.id)}"><h3>Correct.</h3><p>${t.why}</p></div>${nextBtn(t)}</div>`;
 return h+`<p class="spec">Open the ${I("dish",16)} Plate tab and choose ${I("ruler",16)} Measure. Readings to the nearest whole mm.</p><div class="row ask"><button type="button" class="btn primary" data-act="meas" data-id="${t.id}">Check</button></div><p class="msg" id="m-${t.id}" aria-live="polite"></p>${helpRow(t)}</div>`;}
$("#tasks").addEventListener("input",e=>{const k=e.target.dataset.meas;if(k){ST.meas=ST.meas||{};ST.meas[k]=e.target.value;save();}});
function measureCheck(t){const r=plateRun();if(!r)return;const pl=runPlate(r),M=ST.meas||{},F=ST.measFb=ST.measFb||{};let all=true,any=false;
 MEAS.forEach(L=>{const z=zoneOf(pl,L);for(const k of[1,2]){const key=L+k;if(F[key]===true)continue;const v=parseNum(M[key]),tv=k===1?z.d1:z.d2;
  if(!isFinite(v)){F[key]=undefined;all=false;continue;}any=true;
  if(Math.abs(v-tv)<=1)F[key]=true;else{all=false;F[key]=Math.abs(v-(tv-DISC))<=1?"Include the disc: measure the whole clear zone, edge to edge.":Math.abs(v-tv/2)<=1?"That looks like a radius: measure all the way across.":Math.abs(v*10-tv)<=10?"Check the units: the ruler is marked in cm; give mm.":"Check your reading: line the ruler up across the widest part of the zone.";ST.tried[t.id]=1;}}});
 if(!any){$("#m-"+t.id).textContent="Enter your readings first.";return;}
 fresh=t.id;if(all)resolveCheck(t,!!ST.tried[t.id]);renderTasks();}
