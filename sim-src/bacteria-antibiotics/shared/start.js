/* ================= Animation loop and start-up ================= */
window.__rp6={cset:(off,seed)=>{wc.plate=contamPlate(off,seed);wc.t=48;wc.play=false;wRender();},wst:()=>({wc,wd,ww,wn}),latestRun,find,goArea,cApply,doStep,cStep,st:()=>ST,cr:()=>cr,runs:()=>cRuns,SECTIONS,setPanel,renderTasks,at:()=>activeTask(),pv:()=>pv,cl:()=>cl,makePlate,meanD,zoneOf,plRender,clRender};
let lastT=performance.now();
function frame(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;cStep(dt);plStep(dt);if(panel==="close")clStep(dt);if(panel==="task")wStep(dt);requestAnimationFrame(frame);}
cNew();plReset();
{const r=latestRun("x",{ev:"plate"});if(r){cr.plate=makePlate(r.d.seed);cr.step=6;cr.flame=1;cr.seed=r.d.seed;pv.t=48;}}
renderTasks();cSync();requestAnimationFrame(frame);
}
