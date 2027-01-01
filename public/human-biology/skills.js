/* Original, seeded practice families. OCR v8 Appendix D / HSW, F170/F171 only.
   Generated tasks use the existing challenge checker, hints, and local progress.
   Numeric variants are finite; reasoning contexts are curated and rotate. */
(function(){
"use strict";
var definitions=[
 ["units","f170",1,"1.1.2","Microscope units","Convert mm, µm and nm before calculating.","M0.1, M1.4"],
 ["magnification","f170",1,"1.1.2","Magnification and actual size","Choose the equation, convert units, and rearrange.","M2.2"],
 ["division","f170",1,"1.1.5","Percentages of dividing cells","Find a percentage or work backwards to a cell count.","M0.3; F170 sample style"],
 ["ventilation","f170",2,"2.2.3","Pulmonary ventilation","Use breathing rate and tidal volume, including litre conversions.","M2.3, M2.4"],
 ["growth","f170",4,"4.1.4","Bacterial growth","Use doubling, generations and the time for each division.","M0.5, M2.5"],
 ["genetics","f170",1,"1.1.5","Inheritance probabilities","Use parental genotypes, then interpret conditional information.","M1.3"],
 ["magnitude","f170",1,"1.1.2","Orders of magnitude","Use standard form, and find how many times larger one size is than another.","M0.2, M1.4"],
 ["linegraph","f170",1,"1.1.4","Straight-line graphs","Find the slope and the intercept, and use them to predict a value.","M3.3, M3.4"],
 ["uncertainty","f170",1,"1.1.2","Measurement uncertainty","Use stated uncertainties; distinguish one reading from a difference.","M1.5"],
 ["cardiac","f171",2,"2.2","Cardiac output","Apply a supplied equation and compare changes in circulation.","M3.3"],
 ["percentage","f171",5,"5.1.2","Percentage change","Keep the starting value as the denominator, including decreases.","M0.3"],
 ["averages","f171",4,"4.2.1","Mean, median and mode","Find each average, and see how one very large value changes the mean.","M1.2"],
 ["graph","f171",5,"5.2","Read a graph","Read axes and values, then compare groups and changes.","M1.6, M3.1"],
 ["rate","f171",3,"3.2.2","Rates from graphs","Calculate change over time using a labelled graph.","M3.5"],
 ["variables","f171",5,"5.2","Practical design","Identify variables, controls, fair comparisons, and useful repeats.","HSW3, HSW4, HSW6"],
 ["evidence","f171",5,"5.2","Evaluate evidence","Distinguish association, causation, sample limitations, and conclusions.","HSW5, HSW6"],
 ["heartrate","f170",2,"2.2.3","Heart rate from a trace","Turn beats and seconds into beats per minute.","M0.1, M2.3; ECG interpretation"],
 ["anomaly","f170",1,"1.1.2","Anomalous readings and the mean","Identify an unusual reading. Use the sample record to decide which values belong in a mean.","M1.2, M0.2"],
 ["commands","f170",1,"1.1","Command words","Match your answer to state, outline, describe, explain, compare and other command words.","Assessment command words"],
 ["reference","f171",4,"4.2","Compare with a normal range","Use values to say how a result compares with the normal range or another patient.","M1.6; HSW5"],
 ["precise","f171",1,"1.1","Say it precisely","Choose the wording that earns the mark, and see why a vague answer does not.","Precise scientific terminology"],
 ["casestudy","f171",1,"1.2","Read a case study","Spot the clue in a patient story, say what it means, then answer the question.","Stimulus interpretation"],
 ["diagrams","f170",1,"1.1","Interpret a diagram","Go from naming a part, to saying what it shows, to drawing a conclusion.","Diagram interpretation"],
 ["extended","f171",5,"5.2","6- and 9-mark answers","Plan, judge and improve extended answers: link evidence, add your own knowledge, reach a reasoned conclusion.","Levels-marked responses (analyse, discuss)"]
].map(function(d){return {id:d[0],unit:d[1],area:d[2],section:d[3],name:d[4],description:d[5],reference:d[6]};});
function get(id){return definitions.filter(function(s){return s.id===id;})[0];}
function random(seed){var n=seed>>>0;return function(){n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
function round(n){return Math.round(n*1e6)/1e6;}
function fmt(n){return String(round(n));}
function number(stem,a,unit,explain,wrong){return {type:"number",stem:stem,correct:round(a),answerUnit:unit,model:fmt(a)+(unit?" "+unit:""),explain:explain,slips:wrong||[],tolerance:1e-6};}
function sup(n){return String(n).replace("-","⁻").replace(/\d/g,function(d){return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(Number(d));});}
function sci(a,p){return fmt(a)+" × 10"+sup(p);}
function choice(stem,options,explain,misconception){return {type:"single",stem:stem,options:options,correct:0,model:options[0],explain:explain,misconception:misconception};}
var practicals=[
 {context:"A culture study changes glucose concentration and measures bacterial cell number after six hours.",iv:"Glucose concentration",dv:"Bacterial cell number after six hours",control:"Incubation temperature",why:"Temperature also affects bacterial growth."},
 {context:"An investigation changes disinfectant concentration and measures the number of surviving bacteria after five minutes.",iv:"Disinfectant concentration",dv:"Number of surviving bacteria",control:"Contact time",why:"Longer contact could kill more bacteria independently of concentration."},
 {context:"A study changes exercise duration and measures heart rate immediately afterwards.",iv:"Exercise duration",dv:"Heart rate immediately afterwards",control:"Exercise intensity",why:"Exercise intensity can change heart rate independently of duration."},
 {context:"A membrane study changes temperature and measures the mass change of identical tissue samples after ten minutes.",iv:"Temperature",dv:"Mass change after ten minutes",control:"External solution concentration",why:"Solution concentration also affects the movement of water."},
 {context:"An investigation changes antibiotic concentration and measures the diameter of the inhibition zone after 24 hours.",iv:"Antibiotic concentration",dv:"Inhibition-zone diameter after 24 hours",control:"Bacterial species",why:"Different species can have different sensitivities to the same antibiotic."},
 {context:"A culture investigation changes pH and measures bacterial population size after four hours.",iv:"pH",dv:"Bacterial population size after four hours",control:"Initial bacterial population size",why:"Starting with more bacteria could produce a larger final population without a pH effect."}
];
function generate(id,level,seed){
 var sk=get(id);if(!sk)throw new Error("Unknown Human Biology skill");
 level=Math.max(1,Math.min(4,level||1));var rng=random(seed),pick=function(a){return a[Math.floor(rng()*a.length)];},int=function(a,b){return a+Math.floor(rng()*(b-a+1));};
 var q,a,b,n,out,why,unit;
 if(id==="units"){
  var pairs=level<3?[["mm","µm",1000],["µm","nm",1000]]:[["µm","mm",.001],["nm","µm",.001],["nm","mm",.000001]];
  var p=pick(pairs);a=level<3?int(1,90)/10:int(10,900)*10;out=a*p[2];
  q=number("Convert "+fmt(a)+" "+p[0]+" to "+p[1]+".",out,p[1],"1 mm = 1000 µm; 1 µm = 1000 nm. "+fmt(a)+" × "+p[2]+" = "+fmt(out)+" "+p[1]+".",[a/p[2],a*100,a/100]);
  q.hintCue="There are 1000 µm in a mm and 1000 nm in a µm. Decide whether converting to smaller units needs a larger number.";
  q.misconception="Check whether the answer needs more smaller units or fewer larger units.";
 }else if(id==="magnification"){
  a=int(2,35)*2;b=pick([100,200,400,500,1000]);n=a*b/1000;
  if(level<3)q=number("A cell is "+a+" µm long. Its image is "+fmt(n)+" mm long. Calculate magnification.",b,"×","Convert image length: "+fmt(n)+" mm = "+(n*1000)+" µm. Magnification = ⟦image|actual⟧ = "+(n*1000)+" ÷ "+a+" = "+b+".",[n/a,a/n,b/1000]);
  else q=number("An image is "+fmt(n)+" mm long at ×"+b+" magnification. Calculate actual cell length in "+(level===4?"nm":"µm")+".",a*(level===4?1000:1),level===4?"nm":"µm","Actual length = ⟦image length|magnification⟧. "+fmt(n)+" × 1000 ÷ "+b+" = "+a+" µm"+(level===4?" = "+a*1000+" nm.":"."),[n*b,n/b,a/1000]);
  q.hintCue="Put the image and actual length in the same unit before using magnification = ⟦image|actual⟧.";
 }else if(id==="division"){
  a=pick([100,200,400,500]);b=int(2,16)*5;n=a*b/100;
  q=level<3?number(n+" of "+a+" cells are in mitosis. What percentage are dividing?",b,"%","⟦cells in mitosis|total cells⟧ × 100% = "+"⟦"+n+"|"+a+"⟧"+" × 100% = "+b+"%.",[n/(a-n)*100,n/a,n]):number(b+"% of "+a+" cells are in mitosis. How many "+(level===4?"are not":"are")+" in mitosis?",level===4?a-n:n,"cells",b+" ÷ 100 × "+a+" = "+n+" dividing cells."+(level===4?" Not dividing = "+a+" − "+n+" = "+(a-n)+".":""),[b,a,n]);
  q.hintCue=level<3?"A percentage compares the number dividing with the total, multiplied by 100.":"Convert the percentage to a fraction of the total; if asked for cells not dividing, subtract from the total.";
 }else if(id==="ventilation"||id==="cardiac"){
  var vent=id==="ventilation";a=vent?int(10,25):pick([60,70,80,90,100,120]);b=vent?int(4,10)*100:pick([50,60,70,80,90]);out=a*b;
  var equation=vent?"Ventilation = breathing rate × tidal volume.":"Cardiac output = heart rate × stroke volume.";
  var given=vent?"Breathing rate is "+a+" breaths/min; tidal volume is "+b+" cm³.":"Heart rate is "+a+" beats/min; stroke volume is "+b+" cm³/beat.";
  if(level<3)q=number(given+" Calculate "+(vent?"ventilation":"cardiac output")+" in "+(level===1?"cm³/min":"L/min")+". "+equation,level===1?out:out/1000,level===1?"cm³/min":"L/min",equation+" "+a+" × "+b+" = "+out+" cm³/min = "+fmt(out/1000)+" L/min.",[a+b,out/100,out*1000]);
  else q=number((vent?"Ventilation":"Cardiac output")+" is "+fmt(out/1000)+" L/min. "+(vent?"Breathing":"Heart")+" rate is "+a+(vent?" breaths/min.":" beats/min.")+" Find "+(vent?"tidal":"stroke")+" volume in cm³. "+equation,b,"cm³",fmt(out/1000)+" L/min = "+out+" cm³/min. Volume = "+"⟦"+out+"|"+a+"⟧"+" = "+b+" cm³.",[out*a,out/1000/a,out]);
  q.hintCue=level<3?"Multiply the rate by the volume per breath or beat. For litres, convert from cm³ using 1000 cm³ per litre.":"Convert litres to cm³, then rearrange the supplied equation to divide output per minute by rate.";
 }else if(id==="growth"){
  a=pick([20,40,50,100,200]);b=int(2,level<3?5:8);n=pick([15,20,30,40]);out=a*Math.pow(2,b);
  q=level<3?number("A culture starts with "+a+" bacteria and doubles every generation. How many after "+b+" generations?",out,"bacteria","Final number = initial number × 2ⁿ = "+a+" × 2^"+b+" = "+out+".",[a*2*b,a+b,a*Math.pow(2,b-1)]):number("A culture starts with "+a+" bacteria and doubles every "+n+" minutes. How many after "+b*n+" minutes? Assume uninterrupted exponential growth.",out,"bacteria","Generations = "+b*n+" ÷ "+n+" = "+b+". Final number = "+a+" × 2^"+b+" = "+out+".",[a*2*b,a*b,a*Math.pow(2,b-1)]);
  q.hintCue="Find how many doublings occur, then multiply the starting population by 2 for each doubling.";
 }else if(id==="genetics"){
  var crosses=[["Rr","Rr",.25,.5],["Rr","rr",.5,.5],["RR","rr",0,1],["RR","Rr",0,.5]],cross=pick(level===4?[crosses[0]]:crosses),kind=pick(["rr","Rr"]),prob=kind==="rr"?cross[2]:cross[3];
  var stem="R is completely dominant to r. Parents are "+cross[0]+" × "+cross[1]+". ";
  if(level===4){stem+="Given a child has the dominant phenotype, what is the probability they are Rr? Give a percentage to 1 decimal place.";prob=2/3;out=66.7;why="Rr × Rr gives RR, Rr, Rr and rr. Exclude rr because the child has the dominant phenotype. Two of the three remaining outcomes are Rr: 2/3 = 66.7%.";}
  else{stem+="What percentage of children are expected to be "+kind+"?";out=prob*100;why="List one allele from each parent in each Punnett-square outcome. "+(cross[0]==="Rr"&&cross[1]==="Rr"?"The four equally likely outcomes are RR, Rr, Rr and rr. ":cross[0]==="Rr"?"The equally likely outcomes are Rr and rr. ":cross[1]==="rr"?"All offspring are Rr. ":"Half of offspring are RR and half are Rr. ")+out+"% are "+kind+".";}
  q=number(stem,out,"%",why,[25,50,75]);q.tolerance=level===4?.05:1e-6;q.hintCue="Use the parental gametes; if extra information rules out an outcome, remove it before finding the proportion.";
 }else if(id==="uncertainty"){
  a=pick([10,20,25,40,50,80]);b=pick([.1,.2,.5]);n=level<3?1:2;out=b*n/a*100;
  q=number((n===1?"A length is "+a+" mm, with stated absolute uncertainty ±"+b+" mm.":"A length of "+a+" mm is found by subtracting two readings, each with stated uncertainty ±"+b+" mm. Add the absolute uncertainties.")+" Calculate percentage uncertainty.",out,"%","Absolute uncertainty = "+n+" × "+b+" = "+fmt(n*b)+" mm. Percentage uncertainty = "+"⟦"+fmt(n*b)+"|"+a+"⟧"+" × 100% = "+fmt(out)+"%.",[b/a*100,a/b,b/a]);
  q.hintCue="First decide whether one stated uncertainty or the sum of two stated uncertainties applies.";
 }else if(id==="percentage"){
  a=int(10,80)*10;b=pick([10,20,25,40,50]);n=level<3?1:pick([-1,1]);out=a*(1+n*b/100);
  q=number("A study count changes from "+a+" to "+fmt(out)+". Calculate the percentage change, using a minus sign for a decrease.",n*b,"%","(Final − initial) ÷ initial × 100% = ("+fmt(out)+" − "+a+") ÷ "+a+" × 100% = "+n*b+"%.",[(out-a)/out*100,out-a,out/a*100]);
  q.hintCue="Calculate the change first; divide by the starting value, then multiply by 100.";
 }else if(id==="magnitude"){
  if(level===1){
   a=int(2,9);n=int(5,8);var zeros="0."+new Array(n).join("0")+a;
   q=choice("A "+["cell","bacterium","small bacterium","virus"][n-5]+" is "+zeros+" m long. How do you write this in standard form?",[sci(a,-n)+" m",sci(a,n)+" m",sci(a,-(n-1))+" m",sci(a/10,-(n-1))+" m"],"The "+a+" is in place number "+n+" after the decimal point, so the power is −"+n+". The size is less than 1 m, so the power is negative.","The first number must be 1 or more, but less than 10. A size smaller than 1 has a negative power.");
   q.hintCue="In which place after the decimal point is the "+a+"?";
  }else if(level===2){
   var g1=-int(6,9),g2=g1+int(1,4);a=int(1,9);out=g2-g1;
   q=number("Structure P is "+sci(a,g1)+" m long. Structure Q is "+sci(a,g2)+" m long. How many orders of magnitude longer is structure Q?",out,out===1?"order of magnitude":"orders of magnitude","The power goes from −"+(-g1)+" to −"+(-g2)+". The difference is "+out+", so structure Q is 10"+sup(out)+" = "+Math.pow(10,out)+" times longer.",[Math.pow(10,out),-g1-g2]);
   q.hintCue="Find the difference between the two powers of 10.";
  }else if(level===3){
   a=pick([1.5,2,2.5,3,4]);b=pick([2,3,4]);while(a*b>=10)b=2;n=int(1,3);var low=-int(5,6)-n;out=b*Math.pow(10,n);
   q=number("A cell is "+sci(a*b,low+n)+" m long. A structure inside it is "+sci(a,low)+" m long. How many times longer is the cell?",out,"times","Times longer = ⟦larger size|smaller size⟧. "+fmt(a*b)+" divided by "+fmt(a)+" is "+b+". The powers differ by "+n+", so multiply by 10"+sup(n)+". The answer is "+fmt(out)+".",[b,Math.pow(10,n),1/out]);
   q.hintCue="Divide the first numbers. Then use the difference between the two powers.";
  }else{
   a=pick([20,40,50,80,100,200]);b=pick([100,200,250,400,500]);out=b;var um=a*b/1000;
   q=number("A virus is "+a+" nm wide. A cell is "+fmt(um)+" µm wide. How many times wider is the cell?",out,"times","Use the same unit. "+fmt(um)+" µm × 1000 = "+fmt(a*b)+" nm. Times wider = ⟦"+fmt(a*b)+"|"+a+"⟧ = "+b+".",[um/a,um*a,b/1000]);
   q.hintCue="Change the size of the cell into nanometres first. There are 1000 nm in 1 µm.";
  }
  q.misconception=q.misconception||"One order of magnitude means 10 times larger, not one more.";
 }else if(id==="linegraph"){
  a=int(1,6);b=int(1,9);n=pick([2,4,5]);var lt=[0,n,2*n],lv=lt.map(function(v){return a*v+b;});
  var top4=Math.ceil(lv[2]/20)*20;
  if(level===1)q=number("The graph shows the concentration of a substance in a cell. What is the intercept?",b,"mmol/L","The line meets the vertical axis at "+b+" mmol/L. This is the concentration when the time is zero.",[lv[1],lv[2],a]);
  else if(level===2)q=number("The graph shows the concentration of a substance in a cell. Calculate the slope of the line.",a,"mmol/L per minute","Slope = ⟦change in y|change in x⟧ = ⟦"+lv[2]+" − "+b+"|"+2*n+"⟧ = "+a+" mmol/L per minute.",[lv[2]-b,lv[2]/(2*n),2*n/(lv[2]-b)]);
  else if(level===3){var later=2*n+int(1,6);q=number("The concentration in a cell is y = "+(a===1?"":a)+"x + "+b+", where x is the time in minutes. Use the equation to find the concentration after "+later+" minutes.",a*later+b,"mmol/L","y = "+a+" × "+later+" + "+b+" = "+(a*later+b)+" mmol/L.",[a*later,a*later-b,(a+b)*later]);}
  else{var when=2*n+int(1,6);q=number("The concentration in a cell is y = "+(a===1?"":a)+"x + "+b+", where x is the time in minutes. After how many minutes is the concentration "+(a*when+b)+" mmol/L?",when,"minutes","Subtract the intercept: "+(a*when+b)+" − "+b+" = "+a*when+". Then divide by the slope: ⟦"+a*when+"|"+a+"⟧ = "+when+" minutes.",[(a*when+b)/a,a*when,a*when+2*b]);}
  if(level<3)q.graph={times:lt,values:lv,scaleMax:top4,xLabel:"Time / minutes",yLabel:"Concentration / mmol/L",caption:"Concentration in the cell"};
  q.hintCue=["Where does the line meet the vertical axis?","Read the value at the start and at the end. Divide the change in concentration by the change in time.","Put the time in place of x. Multiply first, and then add.","Take away the intercept first. Then divide by the slope."][level-1];
  q.misconception="The intercept is the value at time zero. The slope is the change for each minute.";
 }else if(id==="averages"){
  a=int(10,30);b=int(2,6);
  var mix=function(list){list=list.slice();for(var k=list.length-1;k>0;k--){var r=int(0,k),h=list[k];list[k]=list[r];list[r]=h;}return list;};
  var ctx=pick([["Nights in hospital","nights"],["Waiting times","minutes"],["Days to recover","days"]]),values,shown;
  if(level===1){
   shown=mix([a-b,a,a+b]);q=number(ctx[0]+" for three patients: "+shown.join(", ")+" "+ctx[1]+". Calculate the mean.",a,ctx[1],"Mean = ⟦"+shown.join(" + ")+"|3⟧ = ⟦"+3*a+"|3⟧ = "+a+" "+ctx[1]+".",[a*3,shown[1],2*b]);
   q.hintCue="Add the values. How many values are there?";
  }else if(level===2){
   shown=mix([a,a,a,a+b,a+b,a+2*b,a-1]);q=number(ctx[0]+" for seven patients: "+shown.join(", ")+" "+ctx[1]+". What is the mode?",a,ctx[1],a+" appears three times. No other value appears so often.",[a+b,3,a+2*b]);
   q.hintCue="Which value appears most often?";
  }else if(level===3){
   values=[a-b,a-1,a,a+1,a+b+3];shown=mix(values);q=number(ctx[0]+" for five patients: "+shown.join(", ")+" "+ctx[1]+". What is the median?",a,ctx[1],"In order: "+values.join(", ")+". The middle value is "+a+".",[shown[2]===a?a+1:shown[2],(5*a+3)/5,2*b+3]);
   q.hintCue="Write the values in order. Which one is in the middle?";
  }else{
   values=[a-2,a-1,a,a+1,a+40+5*b];n=values.reduce(function(x,y){return x+y;},0)/5;shown=mix(values);
   q=number(ctx[0]+" for five patients: "+shown.join(", ")+" "+ctx[1]+". One value is very large. By how much is the mean higher than the median?",n-a,ctx[1],"Mean = ⟦"+5*n+"|5⟧ = "+fmt(n)+". In order, the middle value is "+a+", so the median is "+a+". Difference = "+fmt(n)+" − "+a+" = "+fmt(n-a)+".",[n,a,values[4]-a]);
   q.hintCue="Find the mean and the median. Then subtract.";
  }
  q.misconception="Put the values in order before you find the median. One very large value changes the mean, but not the median.";q.assessmentRevision=1;
 }else if(id==="graph"||id==="rate"){
  a=int(2,8)*10;b=int(1,4)*10;n=pick([2,4,5,10]);var vals=[a,a+b,a+3*b],times=[0,n,2*n];
  q=number(id==="rate"?"Use the graph: calculate mean rate of increase from "+n+" to "+2*n+" days.":level<3?"Use the graph: what is the response at "+n+" days?":"Use the graph: how much does the response increase between "+n+" and "+2*n+" days?",id==="rate"?2*b/n:level<3?a+b:2*b,id==="rate"?"arbitrary units/day":"arbitrary units",id==="rate"?"Mean rate = ⟦change in response|change in time⟧ = ("+(a+3*b)+" − "+(a+b)+") ÷ ("+2*n+" − "+n+") = "+fmt(2*b/n)+" arbitrary units/day.":level<3?"Read the response on the vertical axis at "+n+" days: "+(a+b)+" arbitrary units.":"Final − initial = "+(a+3*b)+" − "+(a+b)+" = "+2*b+" arbitrary units.",[a+3*b,2*b,3*b]);
  q.graph={times:times,values:vals,xLabel:"Time / days",yLabel:"Antibody response / arbitrary units"};
  q.hintCue=id==="rate"?"Read the two response values. A rate uses the difference in response divided by the difference in time.":"Find the time on the horizontal axis, move to the plotted line, then read the vertical axis.";
 }else if(id==="variables"){
  var p=pick(practicals),mode=level===1?0:level===2?1:level===3?2:3;
  if(mode===0)q=choice(p.context+" Which is the independent variable?",[p.iv,p.dv,p.control,"The number of repeats"],"The independent variable is deliberately changed: "+p.iv+".","The measured result is the dependent variable.");
  else if(mode===1)q=choice(p.context+" Which is the dependent variable?",[p.dv,p.iv,p.control,"The hypothesis"],"The dependent variable is the measured result: "+p.dv+".","What is changed and what is measured are different roles.");
  else if(mode===2)q=choice(p.context+" Which should be controlled for a fair comparison?",[p.control,p.iv,p.dv,"The conclusion"],p.why,"Do not keep the independent variable constant across the different conditions.");
  else q=choice(p.context+" Which change best tests reproducibility?",["An independent team repeats the study using an appropriate comparable method","The same person rereads the same recorded value","The original results are copied into a new table","The original team removes results that disagree"],"Reproducibility concerns consistent findings with a different investigator or method. Repeated measurements by the same team assess repeatability.","Copying data or selectively deleting results is not replication.");
  q.hintCue=["Identify what the investigator deliberately changes.","Identify the outcome measured in response to the change.","Consider another factor that could affect the outcome and should be kept consistent.","Who carries out the comparison, and is it a new investigation or just the same data?"][mode];
 }else if(id==="evidence"){
  a=int(20,70);b=int(5,15);n=int(40,150)*10;
  var contexts=["exercise frequency and heart health","smoking exposure and lung disease","sleep duration and self-reported tiredness","dietary fibre intake and bowel health","age and vaccine antibody response","air pollution exposure and respiratory symptoms"];
  var context=pick(contexts);
  if(level<3)q=choice("An observational study of "+n+" adults finds an association between "+context+". Which conclusion is justified?",["The measured variables are associated; this alone does not establish causation","The first variable definitely causes the second","Confounding variables cannot explain the association","Every individual follows the same pattern"],"Observational associations may reflect confounding or other explanations. A larger sample alone does not establish cause.","Association and causation are different claims.");
  else if(level===3)q=choice("A study of "+context+" recruits "+n+" volunteers from one sports club. What limits generalisation?",["The sample may not represent the wider population","The sample guarantees a causal conclusion","Volunteering removes all selection bias","A large sample always represents everyone"],"Recruiting from one club may select people with shared characteristics. Sample size does not fix a biased sampling method.","A representative sample matters as well as the number of participants.");
  else q=choice("A trial reports recovery in "+a+"% of a treatment group and "+(a-b)+"% of a control group. Which extra information best helps judge the difference?",["Group sizes and uncertainty around each estimate","Only the name of the treatment","Only the colours used on the chart","Only the order of the results in the report"],"Sample size and uncertainty help judge how consistent the data are with a real difference. Percentages alone do not establish statistical significance.","A numerical difference does not by itself demonstrate a reliable treatment effect.");
  q.hintCue=level<3?"Could another factor explain an observed association without a direct causal link?":level===3?"What might people in one sports club have in common that differs from other people?":"What information would help you judge how precisely the percentages estimate each group?";

 }else if(id==="heartrate"){
  if(level<3){
   var t=pick([6,10,12,15,20,30]),k=60/t,lo=Math.ceil(50/k),hi=Math.floor(150/k);n=int(lo,hi);out=n*k;
   q=number("An ECG strip shows "+n+" heartbeats in "+t+" seconds. Calculate the heart rate in beats per minute.",out,"beats per minute","Beats per second = "+"⟦"+n+"|"+t+"⟧"+". There are 60 seconds in a minute, so heart rate = "+"⟦"+n+"|"+t+"⟧"+" × 60 = "+fmt(out)+" beats per minute.",[n/t,t/n*60,n*t]);
   q.hintCue="The answer must be per minute, not per second. How many seconds are in a minute?";
   q.misconception="Dividing beats by seconds gives beats per second. Multiply by 60 to get beats per minute.";
  }else if(level===3){
   a=pick([0.4,0.5,0.6,0.75,0.8,1.2]);out=60/a;
   q=number("On an ECG, the time from one heartbeat to the next is "+fmt(a)+" s. Calculate the heart rate in beats per minute.",out,"beats per minute","One beat takes "+fmt(a)+" s, so the number of beats in 60 s is 60 ÷ "+fmt(a)+" = "+fmt(out)+" beats per minute.",[a*60,1/a,60*a/10]);
   q.hintCue="If one beat takes this many seconds, how many beats fit into 60 seconds?";
  }else{
   a=pick([0.5,0.6,0.75,0.8,1.2]);n=int(6,11);b=int(1,5)/10;var t2=round(b+(n-1)*a);out=60/a;
   q=number("On an ECG, the 1st heartbeat peak is at "+fmt(b)+" s and the "+n+"th peak is at "+fmt(t2)+" s. Calculate the heart rate in beats per minute.",out,"beats per minute","From the 1st to the "+n+"th peak there are "+(n-1)+" beat-to-beat intervals, not "+n+". Time = "+fmt(t2)+" − "+fmt(b)+" = "+fmt(round(t2-b))+" s. Heart rate = "+(n-1)+" ÷ "+fmt(round(t2-b))+" × 60 = "+fmt(out)+" beats per minute.",[round(n/(t2-b)*60),round((n-1)/t2*60),round(n/t2*60)]);
   q.hintCue="Count the gaps between peaks, not the peaks. Start timing from the first peak.";
   q.misconception="Between the 1st and the nth peak there are n − 1 complete beats.";
  }
 }else if(id==="anomaly"){
  var ctxs=[["Width of ten red blood cells placed side by side","µm",70,4],["Time for a pulse to return to resting rate","min",4,3],["Thickness of a tissue layer","µm",50,6],["Time for a small cut to stop bleeding","min",5,4],["Mass of a tissue sample","g",25,3]];
  var c=pick(ctxs),count=level<4?6:8,base=c[2]*10,vals=[],i;
  for(i=0;i<count;i++)vals.push(base+int(-c[3],c[3]));
  var spot=int(0,count-1),dir=pick([-1,1]);vals[spot]=base+dir*int(c[3]*4,c[3]*6);
  var shown=vals.map(function(v){return (v/10).toFixed(1);}),others=vals.filter(function(_,j){return j!==spot;});
  var sum=others.reduce(function(x,y){return x+y;},0),dp=level===2?1:2,mean=Math.round(sum*Math.pow(10,dp)/(10*others.length))/Math.pow(10,dp);
  var allMean=Math.round(vals.reduce(function(x,y){return x+y;},0)*Math.pow(10,dp)/(10*count))/Math.pow(10,dp);
  var cut=Math.floor(sum*Math.pow(10,dp)/(10*others.length))/Math.pow(10,dp);
  var table=c[0]+" ("+c[1]+") for "+count+" samples: "+shown.join(", ")+".";
  if(level===1){
   var opts=[shown[spot]];others.slice().sort(function(x,y){return Math.abs(y-base)-Math.abs(x-base);}).forEach(function(v){var f=(v/10).toFixed(1);if(opts.indexOf(f)<0&&opts.length<4)opts.push(f);});
   while(opts.length<4)opts.push(((base+opts.length*7)/10).toFixed(1));
   q=choice(table+" Which reading is anomalous?",opts.map(function(o){return o+" "+c[1];}),shown[spot]+" "+c[1]+" is far from all the other readings, which are close together. Check how it was measured before deciding whether to include it in a mean.","An anomaly is a reading that does not fit the pattern of the others, not simply the biggest or smallest number.");
   q.hintCue="Most readings are close together. Which one is far away from the rest?";
  }else{
   q=number(table+(level===2?" The sample record shows that "+shown[spot]+" "+c[1]+" came from a different group. Calculate the mean for the intended group to 1 decimal place.":" The sample record confirms that the reading outside the cluster came from a different group. Calculate the mean for the intended group to 2 decimal places."),mean,c[1],"Keep "+shown[spot]+" "+c[1]+" in the record for its own group. Add the other "+others.length+" readings: "+fmt(sum/10)+". Divide by "+others.length+" (not "+count+"): "+"⟦"+fmt(sum/10)+"|"+others.length+"⟧"+" = "+fmt(round(sum/10/others.length))+". Rounded to "+dp+" decimal place"+(dp>1?"s":"")+": "+mean.toFixed(dp)+" "+c[1]+".",[allMean,cut!==mean?cut:round(mean+Math.pow(10,-dp)),round(sum/10/count)]);
   q.hintCue=level===2?"Which readings belong to the intended group? Divide their sum by their count.":"Use the sample record to identify the values for this group. Count those values before dividing.";
   q.misconception="Divide by the number of readings you kept, and round rather than cut off the digits.";
   q.model=mean.toFixed(dp)+" "+c[1];
  }
 }else if(id==="commands"){
  var words=[["State","Give a feature or a short fact, with no explanation needed."],["Identify","Name or pick out a feature, often from the information given."],["Outline","Give a short account or summary of the main points."],["Describe","Say what something is like or what happens, step by step."],["Explain","Give reasons or causes: say why or how it happens."],["Compare","Give similarities and differences, mentioning both things in each point."],["Calculate","Work out a number and show your working."],["Choose","Pick an answer from the options you are given."],["Analyse","Break information into parts and explain how they link or what they show."],["Discuss","Give points for and against, then reach a reasoned judgement."]];
  var tasks=[
   ["Outline the job of the digestive system. [2]","It breaks food down into small molecules and absorbs them into the blood.","The oesophagus contracts in waves, which pushes food to the stomach.","The stomach and intestines are found in the abdomen.","Food goes down the oesophagus, into the stomach and then the small intestine.","The question asks for the job the system does. Describing how food moves is the mechanism, not the job."],
   ["Explain why someone with a high temperature might breathe faster. [2]","Their cells respire faster, so more oxygen is needed and more carbon dioxide has to be removed.","They breathe faster and their face goes red.","Breathing rate is measured in breaths per minute.","A high temperature is above 37.5 °C.","Explain needs a reason: link the faster breathing to more respiration and gas exchange."],
   ["Compare bone and cartilage. [2]","Both contain a matrix with fibres; bone's matrix is hard because it is calcified, but cartilage's matrix is flexible.","Bone is hard.","Cartilage is found at the end of bones and in the ear.","Bone is made by osteocytes. Cartilage helps joints.","Each comparison point mentions both tissues, using words like both, whereas or but."],
   ["State one organ that is commonly transplanted. [1]","Kidney","Organs from a donor","An organ made in a laboratory","Organs that are needed by the body","State needs one precise fact: here, a named organ. A general description is not a named organ."],
   ["Describe how the number of measles cases changed between 2000 and 2010. [2]","Cases fell from about 900 to about 200, then stayed low.","Cases fell because more children were vaccinated.","The graph shows measles cases.","Measles is caused by a virus.","Describe asks what the data do, with values. Giving a reason is explaining, which the question did not ask for."],
   ["Look at a drawing of a dividing cell. Identify what tells you it is in metaphase of mitosis. [1]","Single chromosomes are lined up along the middle of the cell.","Mitosis makes two cells that are genetically identical.","The cell has a cell membrane.","Mitosis happens in the skin and the bone marrow.","Identify from a diagram: point to something you can see in the picture, not a fact you have learned."],
   ["Choose the patient who is most likely to have kidney disease. Explain your choice. [2]","Patient 2, because their creatinine is above the normal range and higher than patient 1's.","Patient 2.","Patient 2 has kidney disease and needs dialysis.","Kidney disease means the kidneys do not filter the blood properly.","Choose needs one of the options. Explain needs a reason based on the evidence."],
   ["Calculate the magnification of an image 30 mm wide of a cell 60 µm wide. [2]","30 mm = 30 000 µm; ⟦30 000|60⟧ = ×500","30 × 60 = 1800","⟦60|30 000⟧ = 0.002","⟦30|60⟧ = 0.5","Put both lengths in the same unit, then divide image by actual size. Showing the working keeps a method mark even if the final answer slips."]
  ];
  if(level===1){var w=pick(words),others2=words.filter(function(x){return x!==w;}),wrong=[];
   while(wrong.length<3){var x2=pick(others2);if(wrong.indexOf(x2[1])<0)wrong.push(x2[1]);}
   q=choice("What does the command word "+w[0]+" ask you to do?",[w[1]].concat(wrong),w[0]+": "+w[1],"Command words tell you what kind of answer earns the marks.");
   q.hintCue="Think about whether the word asks for a fact, a summary, a reason, a comparison or a judgement.";
  }else{var tk=pick(tasks);
   if(level<4)q=choice("Which answer best fits this question? "+tk[0],tk.slice(1,5),tk[5],"An answer can be true but still not do what the command word asks.");
   else q=choice("A student answered: “"+tk[pick([2,3,4])]+"” to the question “"+tk[0]+"” Why might this not earn full marks?",[tk[5],"It is too short; longer answers always score more.","It uses scientific words, which examiners do not credit.","It should have been written as a list of single words."],tk[5],"Marks follow the command word and the science, not the length of the answer.");
   q.hintCue="Look at the command word first. Does it ask for a fact, a description, a reason, a comparison or a calculation?";
  }
 }else if(id==="reference"){
  var tests=[["haemoglobin","g/L",120,160,1],["fasting blood glucose","mmol/L",4.0,5.4,0.1],["creatinine","µmol/L",60,110,1],["white blood cell count","× 10⁹ per litre",4.0,11.0,0.1],["platelet count","× 10⁹ per litre",150,400,1],["sodium","mmol/L",135,145,1],["potassium","mmol/L",3.5,5.0,0.1],["C-reactive protein (CRP)","mg/L",0,5,1]];
  var tt=pick(tests),st=tt[4],sc=Math.round(1/st),loI=Math.round(tt[2]*sc),hiI=Math.round(tt[3]*sc),span=hiI-loI,where=tt[2]===0?1:pick([-1,1]);
  var val=function(d){return d>0?hiI+int(Math.max(1,Math.round(span*0.1)),Math.max(2,Math.round(span*0.6))):d<0?loI-int(Math.max(1,Math.round(span*0.1)),Math.max(2,Math.round(Math.min(span*0.6,loI*0.5)))):int(loI+1,hiI-1);};
  var show=function(i){return fmt(i/sc);},rng2=tt[0].charAt(0).toUpperCase()+tt[0].slice(1)+" normal range in this laboratory: "+show(loI)+"–"+show(hiI)+" "+tt[1]+".";
  if(level===1){var d1=pick([-1,0,1]);if(tt[2]===0&&d1<0)d1=1;var v1=val(d1);
   q=choice(rng2+" A patient's result is "+show(v1)+" "+tt[1]+". How does it compare with the normal range?",[d1>0?"Above the normal range":d1<0?"Below the normal range":"Within the normal range",d1>0?"Below the normal range":"Above the normal range",d1===0?"Below the normal range":"Within the normal range","Exactly at the limit of the normal range"],"The range runs from "+show(loI)+" to "+show(hiI)+" "+tt[1]+". "+show(v1)+" is "+(d1>0?"higher than the upper limit.":d1<0?"lower than the lower limit.":"between the two limits."),"Compare the result with both limits of the range.");
   q.hintCue="Is the result bigger than the top value, smaller than the bottom value, or between them?";
  }else if(level===2){var v2=val(where);out=where>0?(v2-hiI)/sc:(loI-v2)/sc;
   q=number(rng2+" A patient's result is "+show(v2)+" "+tt[1]+". By how much is it "+(where>0?"above the upper":"below the lower")+" limit?",round(out),tt[1],(where>0?show(v2)+" − "+show(hiI):show(loI)+" − "+show(v2))+" = "+fmt(round(out))+" "+tt[1]+". Quoting this difference makes a comparison precise.",[round(where>0?v2/sc-tt[2]:tt[3]-v2/sc),v2/sc,round(Math.abs(v2/sc-(tt[2]+tt[3])/2))]);
   q.hintCue="Subtract the nearest limit of the range from the result, or the result from the nearest limit.";
  }else if(level===3){var v3=val(where),word=where>0?"higher than the upper limit":"lower than the lower limit",lim=where>0?show(hiI):show(loI);
   q=choice(rng2+" Patient A's "+tt[0]+" is "+show(v3)+" "+tt[1]+". Which sentence is a comparison that would earn credit?",["Patient A's "+tt[0]+" is "+show(v3)+" "+tt[1]+", which is "+word+" of the normal range ("+lim+" "+tt[1]+").","Patient A's "+tt[0]+" is "+show(v3)+" "+tt[1]+".","Patient A's "+tt[0]+" is not normal.","The normal range for "+tt[0]+" is "+show(loI)+"–"+show(hiI)+" "+tt[1]+"."],"A creditworthy comparison uses a comparing word (higher, lower) and gives both values: the patient's result and the limit it is compared with.","Describing one value is not a comparison. Say what it is higher or lower than, with numbers.");
   q.hintCue="Look for a sentence that uses a comparing word and includes both numbers.";
  }else{var a4=val(where),b4=val(where);while(b4===a4)b4=val(where);var far=where>0?(a4>b4?"A":"B"):(a4<b4?"A":"B"),near=far==="A"?"B":"A",fv=far==="A"?a4:b4,nv=far==="A"?b4:a4;
   var cmp=where>0?"higher":"lower";
   q=choice(rng2+" Patient A: "+show(a4)+" "+tt[1]+". Patient B: "+show(b4)+" "+tt[1]+". Which answer best justifies which patient's result is further from the normal range?",["Patient "+far+", because "+show(fv)+" "+tt[1]+" is "+cmp+" than Patient "+near+"'s "+show(nv)+" "+tt[1]+", and further outside the "+(where>0?"upper":"lower")+" limit of "+(where>0?show(hiI):show(loI))+" "+tt[1]+".","Patient "+near+", because "+show(nv)+" "+tt[1]+" is outside the normal range.","Patient "+far+", because their result is abnormal.","Neither, because both results are outside the normal range."],"The best justification names the patient and compares the values with each other and with the limit of the range.","Use both patients' values and the range limit in one comparative sentence.");
   q.hintCue="Work out how far each result is from the nearest limit, then choose the answer that uses the numbers to compare.";
  }
 }else if(id==="precise"){
  var pairs2=[
   ["A patient takes several medicines. State a risk that arises specifically from taking them together.","One medicine can change the effect of another and increase the risk of harm.","There may be side effects.","The medicines cure each condition faster.","It is called polypharmacy.","A single medicine can cause side effects. The answer needs to explain what taking medicines together adds, such as a harmful interaction."],
   ["Explain why an antibiotic may stop working against some bacteria.","Some bacteria are resistant to the antibiotic, so they survive and multiply.","The bacteria become immune to the antibiotic.","The antibiotic kills the virus instead.","The patient becomes immune to the antibiotic.","Immunity belongs to the body's immune system. Bacteria become resistant, not immune."],
   ["State how an immunosuppressant drug affects the immune system.","It reduces the activity of the immune system.","It stops the immune system working.","It reduces pain.","It kills all white blood cells.","Immunosuppressants reduce or regulate immune activity. They do not switch it off completely."],
   ["Name the sign of tissue damage seen in the gut of someone with Crohn's disease.","Inflammation of the gut lining","Swelling","A rash","An infection","Inflammation is the precise term, and naming the gut says where the damage is."],
   ["A gardener has a forearm graze with spreading redness and pus, followed by fever. Suggest what is happening.","A probable bacterial wound infection needs assessment for possible sepsis.","The patient has an infection.","The wound is healing normally.","The patient is allergic to the dressing.","‘Infection’ alone is too vague. The signs point to a bacterial infection of the wound."],
   ["Give one precaution to stop a wound infection from spreading.","Change the dressing using sterile gloves and a sterile dressing.","Keep things clean.","Sterilise the environment.","Give the patient more food.","Precautions must say exactly what is done and with what. ‘Keep things clean’ could mean anything."],
   ["State the cause of rickets in children who rarely go outside.","A lack of vitamin D","A lack of vitamins","An inherited faulty gene","Too much calcium","The word vitamin D is needed. Rickets in this context is a nutritional deficiency, not a genetic disease."],
   ["Explain why current PKD treatments manage its effects rather than remove its inherited cause.","Current PKD treatments manage complications without correcting the inherited genetic change.","There is no medicine for it yet.","The kidneys are too damaged to fix.","It spreads too quickly.","The established treatments described manage PKD complications without removing its inherited cause. This is not a rule that DNA can never be changed or that all genetic diseases are incurable."],
   ["State what triggers the release of insulin.","A high blood glucose concentration detected by the pancreas","A low blood glucose concentration detected by the brain","A signal from the nervous system","Eating any food","Beta cells in the pancreas both detect the high glucose and release insulin. The brain is not involved."],
   ["State the role of mitochondria.","They release energy from glucose by aerobic respiration, making ATP.","They produce energy.","They make proteins.","They control the cell.","Energy cannot be produced or made. Mitochondria release energy (by making ATP)."],
   ["Explain what lifts the rib cage when a person breathes in.","The external intercostal muscles contract.","The ribs move up and out.","The diaphragm flattens.","The lungs push the ribs out.","The question asks how. The intercostal muscles between the ribs do this; the diaphragm does not move the ribs."],
   ["State the evidence that one side of a membrane is the outside of the cell.","Glycoproteins and glycolipids are on that side.","Phospholipids are on that side.","Cholesterol is on that side.","It has proteins.","Phospholipids form both layers, so they are on both sides. Carbohydrate chains on glycoproteins and glycolipids face outwards."]
  ];
  var pr=pick(pairs2);
  if(level<3)q=choice(pr[0]+" Which answer is precise enough to earn the mark?",pr.slice(1,5),pr[5],"A true but vague answer often does not earn the mark.");
  else q=choice(pr[0]+" A student wrote: “"+pr[2]+"” Why does this not earn the mark?",[pr[5],"It is too short; it needs more words.","It does not use a full sentence.","It should mention the patient's name."],pr[5],"Marks depend on precise science, not length.");
  if([0,4,7].includes(pairs2.indexOf(pr)))q.assessmentRevision=1;
  q.hintCue=level<3?"Several answers may sound right. Which one uses the exact scientific word and says exactly what happens?":"Compare the student's words with the precise term an examiner looks for.";

 }else if(id==="casestudy"){
  var cases=[
   {story:"A gardener grazes a forearm on a fence. Two days later redness spreads beyond the graze, pus appears, and they develop fever and a fast pulse.",clue:"Pus and spreading redness, followed by fever and a fast pulse",meaning:"A probable bacterial wound infection with signs of illness affecting the whole body",q:"What is the most precise interpretation?",ans:"A probable bacterial wound infection requires urgent assessment for possible sepsis",wrong:["A local skin change with no evidence of illness elsewhere","Normal healing explains all the findings","An allergy rules out infection"],why:"The local findings suggest bacterial infection; the later fever and fast pulse warrant urgent assessment. They do not by themselves confirm sepsis or bacteria in the blood."},
   {story:"A person records a fast pulse immediately after walking upstairs. After sitting quietly, their pulse returns to its usual resting value. They have no other symptoms.",clue:"The pulse changes with activity and returns to its resting value",meaning:"Physical activity is a plausible explanation for the temporary pulse rise",q:"What does this record establish?",ans:"The change is consistent with a normal response to activity; readings alone do not diagnose a heart disorder",wrong:["One fast reading proves a heart disorder","Only the highest reading describes the person at rest","Activity cannot affect pulse rate"],why:"Activity increases the demand for oxygen delivery, which can increase heart rate. Comparable resting measurements are more useful than treating a post-exercise value as a resting result."},
   {story:"Ben, 34, has had a cough for 6 weeks, night sweats and weight loss. He recently stayed in a crowded hostel.",clue:"Long-lasting cough, night sweats, weight loss and crowded living",meaning:"Signs consistent with pulmonary TB",q:"What is the best next step?",ans:"Test a sputum sample for TB bacteria",wrong:["Prescribe painkillers and wait","Give the measles vaccine","Measure his blood pressure only"],why:"The pattern fits TB but does not prove it; testing a sputum sample can confirm the cause."},
   {story:"Two patients have blood tests. Patient 1: creatinine 190 µmol/L. Patient 2: creatinine 95 µmol/L. The normal range is 60–110 µmol/L.",clue:"Patient 1's creatinine is above the upper limit",meaning:"Patient 1's kidneys are clearing waste less well",q:"Which patient is more likely to have kidney disease, and why?",ans:"Patient 1, because 190 µmol/L is above the upper limit of 110 µmol/L, while patient 2 is within the range",wrong:["Patient 1, because their result is high","Patient 2, because 95 is close to the limit","Neither, because creatinine is not linked to the kidneys"],why:"A comparative answer uses both values and the range."},
   {story:"Grace, 72, takes seven different medicines for heart disease, diabetes and arthritis. She has started to feel dizzy.",clue:"Seven medicines and a new symptom",meaning:"Possible side effects or interactions from polypharmacy",q:"What should her doctor consider first?",ans:"Whether her medicines are interacting or causing side effects, and review them",wrong:["Add another medicine for dizziness straight away","Stop all medicines at once","Dizziness is always caused by age"],why:"Taking many medicines increases the risk of side effects and interactions, so a review is the sensible first step."},
   {story:"Sam, 25, has a painless swollen lymph node in his neck and itchy skin. He has no sore throat or cold.",clue:"Painless swollen node with no sign of infection",meaning:"Could be lymphoma rather than infection",q:"Why is a biopsy needed?",ans:"The signs fit lymphoma but are not specific; examining tissue from the node confirms the cause",wrong:["Biopsies cure lymphoma","A swollen node always means cancer","Biopsies are only for infections"],why:"Evidence that fits a disease is not proof. Tissue examination confirms it."}
  ];
  var c=pick(cases);
  if(level===1){var wrongClues=["Their age","The time of day the story was written","Their name"];
   q=choice(c.story+" Which detail is the most important clue?",[c.clue].concat(wrongClues),c.clue+" is the information that points to the biology.","Not every detail in a case study matters. Find the one linked to the question.");
   q.hintCue="Underline the details that describe a change or an abnormal result.";
  }else if(level===2){var others=cases.filter(function(x){return x!==c;}).map(function(x){return x.meaning;});
   q=choice(c.story+" The key clue is: "+c.clue.toLowerCase()+". What does it suggest?",[c.meaning].concat(others.slice(0,3)),c.meaning+".","Turn the clue into biology before answering.");
   q.hintCue="What does that clue usually mean in the body?";
  }else{
   q=choice(c.story+" "+c.q,[c.ans].concat(c.wrong),c.why,"Use the clue from the story in your answer, not just general knowledge.");
   q.hintCue=level===3?"Find the clue, decide what it means, then choose the answer that uses it.":"Look for the answer that is precise and uses the evidence in the story.";
  }
  if(cases.indexOf(c)<2)q.assessmentRevision=1;
 }else if(id==="diagrams"){
  var dg=[
   {d:"A cross-section of the spinal cord shows a central butterfly-shaped region, an outer pale region and a tiny hole in the middle.",name:["What is the butterfly-shaped region?","Grey matter",["White matter","Meninges","Central canal"]],show:["What does the pale outer region contain?","Myelinated axons (white matter) carrying impulses up and down the cord",["Cell bodies only","Cerebrospinal fluid only","Blood vessels only"]],conclude:["A sample of cerebrospinal fluid is needed. Why can it be taken from the lower back?","The fluid space in the lower back, below the end of the spinal cord, contains CSF continuous with the fluid around the brain",["The spinal cord makes all the CSF","The brain has no CSF","CSF is only found in the lower back"]]},
   {d:"A diagram shows a Y-shaped antibody with two identical tips binding to two bacteria, which become stuck together.",name:["What are the two tips called?","Antigen-binding sites",["Constant regions","Receptors on the bacterium","Cell walls"]],show:["What does the diagram show the antibody doing?","Binding to antigens on two bacteria at once",["Digesting the bacteria","Making more antibodies","Entering the bacteria"]],conclude:["How does this help the body?","Clumped bacteria (agglutination) are easier for phagocytes to engulf",["It kills bacteria by itself instantly","It makes the bacteria divide faster","It stops phagocytes working"]]},
   {d:"A cell surface membrane diagram shows a phospholipid bilayer, proteins, cholesterol, and branched carbohydrate chains on one side only.",name:["What are the molecules with carbohydrate chains?","Glycoproteins and glycolipids",["Phospholipid tails","Cholesterol","Channel proteins"]],show:["Which side faces the outside of the cell?","The side with the carbohydrate chains",["The side with phospholipid heads","Either side, it cannot be told","The side with cholesterol"]],conclude:["Why might this side be important in a transplant?","Its glycoproteins act as antigens recognised by the immune system",["It stores glucose for the donor","It stops all water entering","It contains the cell's DNA"]]},
   {d:"A diagram of a cell in division shows chromosomes lined up in the middle of the cell in matching pairs, with spindle fibres attached.",name:["What are the fibres attached to the chromosomes?","Spindle fibres",["Microvilli","Cilia","Nuclear membrane"]],show:["What stage is shown?","Metaphase I of meiosis",["Metaphase of mitosis","Telophase","Interphase"]],conclude:["What will be in each cell produced at the end of meiosis I?","One chromosome from each pair (half the number)",["Both chromosomes of each pair","No chromosomes","Twice the number of chromosomes"]]},
   {d:"A heart diagram shows the SAN in the wall of the right atrium, the AVN between the atria and ventricles, and fibres running down the septum and around the ventricles.",name:["What are the fibres running down the septum?","The bundle of His (leading to Purkyne fibres)",["Coronary arteries","Valve tendons","Sensory neurones"]],show:["What does the diagram show the AVN doing?","Passing the impulse from the atria to the ventricles after a short delay",["Starting each heartbeat","Pumping blood","Closing the valves"]],conclude:["Why do the fibres carry the impulse to the bottom of the ventricles first?","So the ventricles contract from the bottom up, pushing blood out through the arteries",["So the atria contract first","So the valves open","So the heart rate slows"]]}
  ];
  var g=pick(dg),part=level===1?g.name:level===2?g.show:g.conclude;
  q=choice(g.d+" "+part[0],[part[1]].concat(part[2]),part[1]+".",level<3?"Name the part, then say what it shows.":"A conclusion goes beyond describing the picture: say what it means for the body.");
  if(g===dg[0]&&level>=3)q.assessmentRevision=1;
  q.hintCue=level===1?"Use the position and shape of the part.":level===2?"Describe what the diagram shows happening.":"Explain why this matters, using your own knowledge.";
 }else if(id==="extended"){
  var ex=[
   {task:"A fictional ward introduces a hand-cleaning routine. Recorded infections fall from 18 of 120 admissions to 9 of 120. Analyse what this comparison can establish.",best:"Recorded infections fell from 15% to 7.5%. Hand cleaning can reduce pathogen transfer, but changes in patients or other care could also contribute. This before-and-after comparison alone does not establish cause.",data:"There were fewer recorded infections after the routine was introduced.",copy:"The ward recorded infections before and after a new routine.",off:"Pathogens can cause infections in hospitals.",add:"Link reduced pathogen transfer to the change, while considering other differences between the two periods"},
   {task:"A public-health team wants to compare blood-pressure patterns by district. Discuss using district summaries rather than named patient records.",best:"Summaries allow comparisons while avoiding unnecessary disclosure of names. Very small groups can still identify individuals, so combine small groups and share only the detail needed. This balances useful evidence with confidentiality.",data:"Summaries contain fewer details than named records.",copy:"The team wants to compare districts.",off:"Blood pressure is measured using a cuff.",add:"Explain both the value of district comparisons and why small groups may still allow identification"},
   {task:"Two fictional groups matched for age and height have mean FEV1 values of 2.1 L for smokers and 3.4 L for never-smokers. Analyse the difference using knowledge of COPD.",best:"Smokers exhaled less air in the first second. Airway inflammation can narrow airways, and damaged alveolar walls reduce elastic recoil, limiting forced expiration. These are plausible mechanisms, but a group comparison alone does not prove smoking caused every individual difference.",data:"The smokers have a lower mean FEV1.",copy:"Two groups had their FEV1 measured.",off:"COPD stands for chronic obstructive pulmonary disease.",add:"Connect reduced first-second volume to airway narrowing and reduced elastic recoil, without claiming the comparison proves cause"}
  ];
  var e=pick(ex);
  if(level===1)q=choice(e.task+" Which sentence best links the data to biology?",[e.best,e.data,e.copy,e.off],"The best answer uses the data and explains it with biology, then links to a conclusion.","Describing the data or copying the stimulus is not enough at the higher levels.");
  else if(level===2)q=choice(e.task+" A student wrote: “"+e.data+"” Which addition would most improve it?",[e.add,"Repeat the sentence in different words","Add the title of the graph","Write that the topic is important"],"Adding relevant biology from your own knowledge turns a description into analysis.","Higher levels need your own knowledge as well as the stimulus.");
  else if(level===3)q=choice(e.task+" Which answer is copying the stimulus rather than analysing it?",[e.copy,e.best,e.data,e.add],"Restating what the stimulus says earns little; use it as evidence for a point.","Examiners noted that weaker answers repeated the stimulus.");
  else q=choice(e.task+" Which feature most separates a top-level answer from a middle-level one?",["Points are linked into a reasoned chain using the data and biology, ending in a justified conclusion","It is longer","It uses more technical words without explaining them","It lists many separate facts"],"Levels reward linked reasoning, use of evidence and a justified judgement, not length or a list of facts.","Quality of reasoning, not quantity, decides the level.");
  q.hintCue=level<4?"Look for the answer that uses the evidence AND explains it with biology.":"Think about what examiners reward in levels-marked questions.";
 }
 if(!q)throw new Error("Missing generator");
 q.id="skill-"+id+"-"+level+"-"+(seed>>>0);q.skillId=id;q.unit=sk.unit;q.area=sk.area;q.section=sk.section;
 if(id==="extended")q.assessmentRevision=1;
 q.level=["","warmup","core","apply","stretch"][level];q.skillLevel=level;q.generatedSeed=seed>>>0;
 q.hintCue=q.hintCue||"Identify what is given and what is needed. Check the worked example for the same method.";
 q.misconception=q.misconception||"Check the denominator, conversion, or equation before calculating.";
 if(level===1&&q.type==="number"){
  var answer=fmt(q.correct),opts=[q.correct].concat(q.slips||[]).map(round).filter(function(x,i,arr){return isFinite(x)&&arr.indexOf(x)===i;});
  [q.correct*10,q.correct/10,q.correct*100,q.correct/100,1,10].forEach(function(x){x=round(x);if(opts.indexOf(x)<0)opts.push(x);});
  q.numericAnswer=q.correct;q.type="single";q.options=opts.slice(0,4).map(function(x){return fmt(x)+(q.answerUnit?" "+q.answerUnit:"");});q.correct=0;
 }
 return q;
}
function esc(s){return String(s).replace(/[&<>"']/g,function(x){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x];});}
function graphHTML(g){
 if(!g)return "";var max=g.scaleMax||Math.ceil(Math.max.apply(null,g.values)/40)*40,top=32,bottom=248,left=g.pointLabels?120:78,right=g.pointLabels?448:430,step=max/4;
 function y(v){return bottom-v/max*(bottom-top);}function x(i){return left+(g.times[i]-g.times[0])/(g.times[g.times.length-1]-g.times[0])*(right-left);}
 var h='<figure class="k-skill-graph"><figcaption class="k-skill-axes"><span>Horizontal axis: '+esc(g.xLabel)+'</span><span>Vertical axis: '+esc(g.yLabel)+'</span></figcaption><svg viewBox="0 0 480 320" role="img" aria-label="'+esc(g.yLabel+' against '+g.xLabel+'. The following table gives the plotted values.')+'">';
 for(var i=0;i<=4;i++){var v=step*i;h+='<path d="M'+left+' '+y(v)+'H'+right+'" stroke="#ddd"/><path d="M'+(left-7)+' '+y(v)+'h7" stroke="currentColor" stroke-width="2"/><text x="'+(left-10)+'" y="'+(y(v)+5)+'" text-anchor="end">'+fmt(v)+'</text>';}
 h+='<path d="M'+left+' '+top+'V'+bottom+'H'+right+'" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="'+g.values.map(function(v,i){return x(i)+','+y(v);}).join(' ')+'" fill="none" stroke="#14796f" stroke-width="3"/>';
 g.values.forEach(function(v,i){
  h+='<path d="M'+x(i)+' '+bottom+'v7" stroke="currentColor" stroke-width="2"/><circle cx="'+x(i)+'" cy="'+y(v)+'" r="5" fill="#14796f"/><text x="'+x(i)+'" y="275" text-anchor="middle">'+g.times[i]+'</text>';
  if(g.pointLabels)h+='<text x="'+(i===0?x(i)+12:x(i))+'" y="'+(y(v)-14)+'" text-anchor="'+(i===0?'start':'middle')+'">'+fmt(v)+'</text>';
 });
 h+='<text x="'+((left+right)/2)+'" y="305" text-anchor="middle">'+esc(g.xLabel)+'</text>'+(g.yLines||[g.yLabel]).map(function(label,i){
  return '<text transform="translate('+(22+(i*24))+' 145) rotate(-90)" text-anchor="middle">'+esc(label)+'</text>';
 }).join('')+'</svg><details><summary>Graph values in a table</summary><div class="k-skill-table-scroll" role="region" tabindex="0" aria-label="'+esc(g.caption||"Antibody-response data")+'"><table><caption>'+esc(g.caption||"Antibody-response data")+'</caption><thead><tr><th scope="col">'+esc(g.xLabel)+'</th><th scope="col">'+esc(g.yLabel)+'</th></tr></thead><tbody>'+g.values.map(function(v,i){return '<tr><th scope="row">'+g.times[i]+'</th><td>'+v+'</td></tr>';}).join('')+'</tbody></table></div></details></figure>';
 return h;
}
window.KeystoneHumanSkills={definitions:definitions,get:get,generate:generate,graphHTML:graphHTML,version:1};
})();
