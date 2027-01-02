/* GCSE Milestones: Biology (AQA Combined Science: Trilogy 8464).
   A Milestone is a timed 30-mark test on one block of lessons. Sets never share a question.
   Questions run from easier to harder. Each wrong option carries its own reason (fb).
   Question: {id, l: lesson id, stem, fig, tip, parts:[...], f: Foundation replacement for a Higher-only question}
   Part types: mcq {opts,a,fb}, multi {pick,opts,a:[..],fb}, num {a,slips,work,unit; a slip may earn part marks: {m,why}},
   gap {text with [0] [1], a:[..], alt:{answer:[other accepted spellings]}, swap:[i,j], link:true = every gap right for the marks}.
   Gaps are typed and the spelling must be right. In a gap text, a line break keeps each side of an equation together.
   word {a:[accepted answers]} is one typed answer.
   skill: recall | practical | calc | graph | apply
   ao: AQA assessment objective. 1 recall, 2 apply, 3 analyse and evaluate. Each set is about 40% : 40% : 20%, as in the GCSE papers.
   Sources: AQA 8464 specification 4.4.1; rate-calculation slips from the report on Paper 1H, November 2021, question 01. */
window.GcseMilestoneData=Object.assign(window.GcseMilestoneData||{},{
"b4-photo":{
 title:"Photosynthesis",topic:"b4",
 stretch:[["#lesson-b4-ctxp1","New contexts: Biology Paper 1","ideas you know, in situations you have not met"],["#lesson-b4-traps","Exam traps: Bioenergetics","where marks are often lost"],["#practical-5","Required practical: photosynthesis","the method, the variables and the results"]],
 lessons:[["photo","Photosynthesis"],["rate","Rate of photosynthesis"],["limitht","Interacting factors, light, and greenhouses"],["glucose","Uses of glucose"]],
 sets:[{id:"A",q:[
 {id:"a1",l:"photo",tip:"Chloroplasts for photosynthesis. Mitochondria for respiration.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"In which part of a plant cell does photosynthesis happen?",
   opts:["Chloroplasts","Mitochondria","Nucleus","Cell wall"],a:0,
   fb:[null,"Mitochondria are where aerobic respiration happens.","The nucleus contains the genetic material and controls the cell.","The cell wall strengthens the cell."]}]},
 {id:"a2",l:"photo",tip:"Learn the word equation, and learn to spell each word.",parts:[
  {t:"gap",skill:"recall",ao:1,marks:3,q:"Complete the word equation for photosynthesis.",
   text:"carbon dioxide + [0]\n→ [1] + [2]",arrow:"light",a:["water","glucose","oxygen"],swap:[1,2],
   why:"Carbon dioxide and water are the reactants. Glucose and oxygen are the products."}]},
 {id:"a3",l:"photo",tip:"Endothermic: energy is taken in. Exothermic: energy is given out.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"Photosynthesis is an endothermic reaction. What does this tell you?",
   opts:["Energy is transferred to the chloroplasts by light","Energy is transferred to the environment as heat","The plant makes energy from carbon dioxide","The reaction only happens in warm conditions"],a:0,
   fb:[null,"That describes an exothermic reaction, such as respiration.","Energy cannot be made. Light transfers energy to the chloroplasts.","Endothermic is about energy being taken in, not about how warm it is."]}]},
 {id:"a4",l:"glucose",tip:"Starch is insoluble, so it is used for storage.",parts:[
  {t:"gap",skill:"recall",ao:1,marks:1,q:"Complete the sentence.",text:"Plants store glucose as starch because starch is [0] in water.",
   a:["insoluble"],alt:{insoluble:["not soluble"]},why:"Glucose is converted into insoluble starch for storage."}]},
 {id:"a6",l:"rate",stem:"A student investigates photosynthesis in pondweed. The student moves a lamp from 10 cm away to 30 cm away from the pondweed.",
  tip:"Further from the lamp means lower light intensity, so a lower rate.",parts:[
  {t:"mcq",skill:"practical",ao:2,q:"What happens to the number of bubbles produced each minute?",fixed:true,
   opts:["It decreases","It increases","It stays the same"],setOk:true,a:0,
   fb:[null,"Further away means lower light intensity, so photosynthesis is slower.","Light intensity changes with distance, so the rate changes."]},
  {t:"mcq",skill:"practical",ao:2,q:"What is the reason?",
   opts:["Light intensity is lower, so photosynthesis is slower","The water is colder, so the enzymes are denatured","Less carbon dioxide can reach the pondweed","The pondweed respires faster in dim light"],a:0,
   fb:[null,"Cold does not denature enzymes. The change here is the light intensity.","Moving the lamp does not change the carbon dioxide in the water.","Respiration does not speed up in dim light. Photosynthesis slows because light intensity is lower."]}]},
 {id:"a7",l:"rate",stem:"The student counts the bubbles produced in one minute. The student does this four times with the lamp at the same distance.",
  fig:{type:"table",head:["Count","1","2","3","4"],rows:[["Bubbles in one minute","31","30","12","32"]]},
  tip:"Leave out an anomalous result before you calculate a mean.",parts:[
  {t:"mcq",skill:"practical",ao:2,q:"Which result is anomalous?",fixed:true,opts:["31","30","12","32"],a:2,
   fb:["An anomalous result does not fit the pattern. 12 is far lower than the others.","An anomalous result does not fit the pattern. 12 is far lower than the others.",null,"An anomalous result does not fit the pattern. 12 is far lower than the others."]},
  {t:"num",skill:"calc",ao:2,q:"Calculate the mean number of bubbles in one minute. Do not include the anomalous result.",a:31,
   slips:{"26.25":"You included the anomalous result.","26.3":"You included the anomalous result.","26":"You included the anomalous result.","93":"You added the three results but did not divide by 3."},
   work:"(31 + 30 + 32) ÷ 3 = 31"}]},
 {id:"a8",l:"rate",tip:"In this practical, only light intensity should change. Keep the temperature the same.",parts:[
  {t:"mcq",skill:"practical",ao:3,q:"The lamp gets hot. The student puts a beaker of water between the lamp and the pondweed. Why?",
   opts:["To stop the temperature of the pondweed changing","To give the pondweed more carbon dioxide","To make the light brighter for the pondweed","To stop oxygen escaping from the pondweed"],a:0,
   fb:[null,"The beaker of water does not add carbon dioxide. It absorbs heat from the lamp.","The water does not make the light brighter. It absorbs heat from the lamp.","The beaker is outside the tube of pondweed. It absorbs heat from the lamp."]}]},
 {id:"a10",l:"glucose",tip:"Cellulose strengthens the cell wall. Learn the spelling of cellulose.",parts:[
  {t:"gap",skill:"recall",ao:1,marks:1,link:true,q:"Complete the sentence. Both words must be right for the mark.",
   text:"Glucose is used to make [0], which strengthens the cell [1].",a:["cellulose","wall"],alt:{wall:["walls"]},
   why:"Glucose is used to produce cellulose, which strengthens the cell wall."}]},
 {id:"a11",l:"glucose",stem:"Plants use glucose to make amino acids for protein synthesis.",
  tip:"Proteins need nitrate ions, absorbed from the soil.",parts:[
  {t:"word",skill:"recall",ao:1,q:"Which ions do plants need, as well as glucose, to make amino acids?",unit:"ions",
   a:["nitrate","nitrates","nitrate ions","nitrate ion"],why:"To produce proteins, plants also use nitrate ions."},
  {t:"mcq",skill:"recall",ao:1,q:"How do these ions get into the plant?",
   opts:["They are absorbed from the soil","They are made in photosynthesis","They diffuse in through the stomata","They are made from stored starch"],a:0,
   fb:[null,"Photosynthesis makes glucose and oxygen only.","Gases such as carbon dioxide enter through the stomata. Nitrate ions are absorbed from the soil.","Starch is a store of glucose. Nitrate ions come from the soil."]}]},
 {id:"a9",l:"rate",tip:"Rate = number of bubbles ÷ time. The distance is not part of the sum.",parts:[
  {t:"num",skill:"calc",ao:2,marks:2,q:"With the lamp 20 cm away, the pondweed produced 60 bubbles in 5 minutes. Calculate the rate of photosynthesis in bubbles per minute.",a:12,unit:"bubbles per minute",
   slips:{"4":"You divided the distance by the time.","3":"You divided the bubbles by the distance.","0.33":"You divided the distance by the number of bubbles.","0.3":"You divided the distance by the number of bubbles.","300":"You multiplied. Divide the bubbles by the time."},
   work:"60 ÷ 5 = 12 bubbles per minute"}]},
 {id:"a12",l:"rate",stem:"The graph shows how light intensity affects the rate of photosynthesis in a plant.",
  fig:{type:"graph",x:"Light intensity",y:"Rate of photosynthesis",curves:[{kind:"sat",max:72,k:0.07}],points:[{x:14,c:0,label:"A"},{x:82,c:0,label:"B"}],
   alt:"Line graph. The line rises steeply from the origin through point A, then curves and becomes level. Point B is on the level part."},
  tip:"Rising line: the factor on the x-axis is limiting. Level line: something else is limiting.",parts:[
  {t:"mcq",skill:"graph",ao:2,q:"Describe the pattern shown by the graph.",
   opts:["The rate increases, then stays the same","The rate increases all the way along","The rate increases, then decreases","The rate stays the same all the way along"],a:0,
   fb:[null,"Look at the right of the graph. The line becomes level.","The line becomes level. It does not go down.","Look at the left of the graph. The line rises."]},
  {t:"mcq",skill:"graph",ao:3,q:"At point A, which factor is limiting the rate of photosynthesis?",
   opts:["Light intensity","Carbon dioxide concentration","Temperature","Amount of chlorophyll"],a:0,
   fb:[null,"At A the line is still rising: more light gives a faster rate. So light intensity is limiting.","At A the line is still rising: more light gives a faster rate. So light intensity is limiting.","At A the line is still rising: more light gives a faster rate. So light intensity is limiting."]},
  {t:"mcq",skill:"graph",ao:3,q:"At point B, more light does not increase the rate. Suggest why.",
   opts:["Another factor, such as carbon dioxide, is limiting","The bright light has damaged the chloroplasts","The plant has stopped photosynthesising","All of the light is now being reflected"],a:0,
   fb:[null,"The rate stays level. It does not fall, so nothing has been damaged.","The rate is level and high. Photosynthesis is still happening.","The graph gives no evidence of this. The level line shows another factor is limiting."]}]},
 {id:"a13",l:"photo",stem:"A plant is kept in the dark for 48 hours. A leaf is then tested with iodine solution.",
  tip:"No light, no photosynthesis. The plant then uses up its stored starch.",parts:[
  {t:"mcq",skill:"practical",ao:2,q:"What happens to the colour of the iodine solution on the leaf?",
   opts:["It stays orange-brown","It turns blue-black","It turns brick-red","It turns purple"],a:0,
   fb:[null,"Blue-black shows starch. This leaf has no starch left.","Brick-red is a result for Benedict's solution, not iodine solution.","Purple is a result for the biuret test, not iodine solution."]},
  {t:"mcq",skill:"practical",ao:2,q:"What is the reason?",
   opts:["No photosynthesis, so the stored starch was used up","Iodine solution only works when the leaf is in light","Plants only make starch during the hours of darkness","Darkness changes the starch in a leaf to chlorophyll"],a:0,
   fb:[null,"Iodine solution works in any light. The leaf has no starch left.","Starch is made from glucose, which needs light for photosynthesis.","Starch is not changed into chlorophyll. It is used up in respiration."]}]},
 {id:"a5",l:"photo",stem:"A student puts green algae into three tubes of an indicator solution. The indicator is red at the start. It turns purple when carbon dioxide is removed from the solution. It turns yellow when carbon dioxide is added to the solution.",
  fig:{type:"table",head:["Tube","Where the tube is kept","Colour after 1 hour"],rows:[["A","10 cm from a lamp","purple"],["B","40 cm from a lamp","red"],["C","wrapped in foil","yellow"]]},
  tip:"Photosynthesis takes carbon dioxide in. Respiration gives carbon dioxide out, in the light and in the dark.",parts:[
  {t:"mcq",skill:"apply",ao:3,q:"In which tube did the algae photosynthesise fastest?",fixed:true,
   opts:["Tube A","Tube B","Tube C","All three were the same"],a:0,
   fb:[null,"Tube B stayed red, so the carbon dioxide in it did not change overall. Tube A turned purple: carbon dioxide was removed.","Tube C turned yellow: carbon dioxide was added, not removed.","The three colours are different, so the rates were different."]},
  {t:"mcq",skill:"apply",ao:3,q:"Tube C turned yellow. What is the best explanation?",
   opts:["The algae respired but could not photosynthesise","The algae photosynthesised faster in the dark","The foil added carbon dioxide to the solution","The algae died, so the indicator stopped working"],a:0,
   fb:[null,"Photosynthesis needs light. In the foil there was none.","Foil does not give out carbon dioxide. The algae released it in respiration.","The colour changed, so carbon dioxide was still being added. The algae were alive and respiring."]}]},
 {id:"a17",l:"glucose",stem:"A scientist gives a plant carbon dioxide that contains radioactive carbon atoms. A few days later, radioactive carbon is found in the plant's cell walls.",
  tip:"In a new context, ask which idea it is about. Here: carbon dioxide → glucose → cellulose.",parts:[
  {t:"mcq",skill:"apply",ao:2,q:"How did the radioactive carbon get into the cell walls?",
   opts:["It was used to make glucose, then cellulose","It was absorbed from the soil by the roots","Cell walls take in carbon dioxide to respire","Carbon dioxide strengthens cell walls itself"],a:0,
   fb:[null,"The radioactive carbon was in carbon dioxide, which enters through the leaves, not the roots.","Respiration releases carbon dioxide. It does not build it into cell walls.","Cellulose strengthens cell walls. The plant makes it from glucose."]}]},
 {id:"a14",l:"limitht",tier:"H",stem:"Light intensity is inversely proportional to the square of the distance from the lamp.",
  tip:"Double the distance: divide the light intensity by 2², which is 4.",parts:[
  {t:"num",skill:"calc",ao:2,marks:2,q:"At 10 cm from a lamp, the light intensity is 400 units. Calculate the light intensity at 20 cm.",a:100,unit:"units",
   slips:{"200":{m:1,why:"1 mark: you knew the light intensity falls as the distance rises. But doubling the distance does not halve it. It divides it by 2², which is 4."},"1600":"Further away means lower light intensity. Divide by 4.","800":"Further away means lower light intensity. Divide by 4."},
   work:"The distance doubles, so the light intensity is divided by 2² = 4. 400 ÷ 4 = 100 units"}],
  f:{id:"a14f",l:"photo",stem:"A leaf has green parts and white parts. The white parts contain no chlorophyll. The plant is left in bright light for a day. The leaf is then tested with iodine solution.",
   tip:"No chlorophyll means no photosynthesis, so no starch.",parts:[
   {t:"mcq",skill:"practical",ao:2,q:"Which parts of the leaf turn blue-black?",fixed:true,
    opts:["Only the green parts","Only the white parts","The whole leaf","None of the leaf"],a:0,
    fb:[null,"The white parts have no chlorophyll, so they make no starch.","The white parts have no chlorophyll, so they make no starch.","The green parts photosynthesise in the light, so they contain starch."]},
   {t:"mcq",skill:"practical",ao:2,q:"What is the reason?",
    opts:["Chlorophyll absorbs the light needed for photosynthesis","White parts of a leaf reflect the iodine solution","Only the white parts can take in carbon dioxide","Green parts store water but white parts do not"],a:0,
    fb:[null,"Iodine solution is not reflected. The white parts contain no starch to react with it.","All parts of the leaf can take in carbon dioxide. The white parts have no chlorophyll.","This is not about water. The white parts have no chlorophyll."]}]}},
 {id:"a15",l:"limitht",tier:"H",stem:"The graph shows the rate of photosynthesis at two concentrations of carbon dioxide. The temperature is the same for both lines.",
  fig:{type:"graph",x:"Light intensity",y:"Rate of photosynthesis",curves:[{kind:"sat",max:78,k:0.05,label:"0.4% carbon dioxide"},{kind:"sat",max:40,k:0.0975,label:"0.04% carbon dioxide",dash:true}],points:[{x:5,c:1,label:"X"},{x:80,c:1,label:"Y"}],
   alt:"Line graph with two lines. Both rise together from the origin, where point X is. The line for 0.04% carbon dioxide becomes level at a low rate; point Y is on this level part. The line for 0.4% carbon dioxide carries on rising and becomes level at about twice the rate."},
  tip:"Find the point. Rising line: light is limiting. Level line: compare with the other line to see what raises the rate.",parts:[
  {t:"mcq",skill:"graph",ao:3,q:"At point X, which factor is limiting the rate of photosynthesis?",
   opts:["Light intensity","Carbon dioxide concentration","Temperature","Amount of chlorophyll"],a:0,
   fb:[null,"At X the two lines are together, so extra carbon dioxide makes no difference. Both are rising, so light intensity is limiting.","The graph gives no evidence about temperature. Both lines are rising at X, so light intensity is limiting.","The graph gives no evidence about chlorophyll. Both lines are rising at X, so light intensity is limiting."]},
  {t:"mcq",skill:"graph",ao:3,q:"At point Y, which factor is limiting the rate of photosynthesis?",
   opts:["Carbon dioxide concentration","Light intensity","Temperature","Amount of chlorophyll"],a:0,
   fb:[null,"At Y the line is level, so more light makes no difference. The rate is higher with 0.4% carbon dioxide.","The graph gives no evidence about temperature. At the same light intensity, the rate is higher with 0.4% carbon dioxide.","The graph gives no evidence about chlorophyll. At the same light intensity, the rate is higher with 0.4% carbon dioxide."]}],
  f:{id:"a15f",l:"rate",stem:"The graph shows how temperature affects the rate of photosynthesis in a plant.",
   fig:{type:"graph",x:"Temperature in °C",y:"Rate of photosynthesis",xt:[0,10,20,30,40,50],curves:[{kind:"peak",max:76,p:30,w:14,w2:7}],
    alt:"Line graph. Temperature runs from 0 to 50 degrees Celsius. The rate rises from a low value at 0 degrees to its highest value at 30 degrees, then falls steeply to almost zero at 50 degrees."},
   tip:"High temperatures denature enzymes. Never write that enzymes are killed.",parts:[
   {t:"mcq",skill:"graph",ao:2,q:"At which temperature is the rate of photosynthesis highest?",fixed:true,
    opts:["10 °C","30 °C","40 °C","50 °C"],a:1,
    fb:["Find the highest point of the line, then read down to the temperature axis.",null,"Find the highest point of the line, then read down to the temperature axis.","Find the highest point of the line, then read down to the temperature axis."]},
   {t:"mcq",skill:"graph",ao:1,q:"Why is the rate very low at 50 °C?",
    opts:["The enzymes are denatured","The enzymes have been killed","There is not enough light","The plant has no chlorophyll"],a:0,
    fb:[null,"Enzymes are not alive, so they cannot be killed. They are denatured.","The graph is about temperature. Light is not what changed.","High temperature does not remove chlorophyll. It denatures the enzymes."]}]}},
 {id:"a16",l:"limitht",tier:"H",stem:"A grower burns paraffin in heaters inside a greenhouse to make tomato plants grow faster.",
  tip:"A grower only pays for a factor while it is the limiting factor.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"Burning paraffin increases the rate of photosynthesis in two ways. Which two factors does it increase?",
   opts:["Temperature and carbon dioxide concentration","Temperature and oxygen concentration","Light intensity and amount of chlorophyll","Carbon dioxide and amount of chlorophyll"],a:0,
   fb:[null,"Burning uses oxygen. It releases carbon dioxide.","Burning paraffin releases heat and carbon dioxide. It does not change the chlorophyll.","Burning paraffin does not change the chlorophyll. It releases heat and carbon dioxide."]},
  {t:"mcq",skill:"graph",ao:3,q:"The grower finds that above a certain light intensity, the rate of photosynthesis stays the same. Why should the grower not pay for brighter lamps than this?",
   opts:["The cost rises but the yield does not, so profit falls","Brighter lamps always denature the plant's enzymes","Plants stop photosynthesising in very bright light","Extra light uses up the carbon dioxide in the air"],a:0,
   fb:[null,"The rate stays the same, so nothing has been denatured. The extra light is wasted money.","The rate stays the same. It does not stop. The extra light is wasted money.","Light does not use up carbon dioxide. The extra light gives no extra growth, so it is wasted money."]}],
  f:{id:"a16f",l:"glucose",stem:"Sunflower seeds contain a store of oil.",
   tip:"Glucose can be turned into fat or oil for storage, and it is used in respiration.",parts:[
   {t:"word",skill:"recall",ao:1,q:"Which substance, made in photosynthesis, does the plant make the oil from?",
    a:["glucose"],why:"Glucose is used to produce fat or oil for storage."},
   {t:"mcq",skill:"recall",ao:1,q:"The cells in the seed need energy. Which process releases energy from glucose?",
    opts:["Respiration","Photosynthesis","Osmosis","Diffusion"],a:0,
    fb:[null,"Photosynthesis takes energy in. Respiration releases it.","Osmosis is the movement of water. Respiration releases energy.","Diffusion is the movement of particles. Respiration releases energy."]}]}}
 ]}]
}
});
