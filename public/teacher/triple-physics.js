// Retrieval Questions: Triple-only topics, AQA GCSE Physics (8463).
// Shown only when a teacher chooses Triple for Years 9 to 11. Tiers follow the specification: HT = Higher tier only.
// Some wrong answers to watch for draw on AQA's reports on the examination (Papers 1 and 2, June 2023).
"use strict";
{
 const UNITS={
  energy:{name:"Triple · Energy",y:9,years:[9,10,11],after:["pe9","p1"]},
  elec:{name:"Triple · Electricity",y:10,years:[10,11],after:["el4","p2"]},
  particle:{name:"Triple · Particle model of matter",y:10,years:[10,11],after:"pm4"},
  atomic:{name:"Triple · Atomic structure",y:10,years:[10,11],after:"r6"},
  forces:{name:"Triple · Forces",y:11,years:[11],after:"fc6"},
  waves:{name:"Triple · Waves",y:11,years:[11],after:"wv4"},
  magnet:{name:"Triple · Magnetism and electromagnetism",y:11,years:[11],after:"p2"},
  space:{name:"Triple · Space physics",y:11,years:[11],after:"p2"}
 };
 const add=tripleBank("Physics",UNITS), steps=tripleSteps;

 // ---------- Energy ----------
 add("tp-insul","energy","Investigating thermal insulators",["pe2","p1"],
  "Today: how to test which material is the best thermal insulator.",
  {key:"The best insulator gives the smallest temperature drop in the same time.",vis:steps("Same volume of hot water in each beaker","Wrap each beaker in a different material; add a lid","Record the start temperature","Record the temperature after the same time","Compare the temperature drops"),say:"Ask what we change, what we measure and what we keep the same.",slip:"Pupils compare final temperatures when the start temperatures were different."},[
  ["R","short",1,"F","What does a thermal insulator do?","It reduces the rate of energy transfer by heating","“It keeps the cold out.”"],
  ["R","short",1,"F","In an investigation comparing different materials as insulators, what is the independent variable?","The type of material","The temperature."],
  ["R","short",2,"F","Name three control variables when comparing insulators.","Any three: volume of water; start temperature; time; size of beaker; thickness of material; same lid"],
  ["C","short",2,"F","Why is a lid put on each beaker?","To reduce energy transfer from the top; so the material makes the difference"],
  ["C","short",2,"F","How does the thickness of an insulator affect the rate of energy transfer?","Thicker material gives a lower rate of energy transfer"],
  ["A","calc",2,"F","In the same time, water starting at 80 °C cools to 66 °C in wool and to 67 °C in foam. Which is the better insulator?","Foam: it drops 13 °C, wool drops 14 °C","Wool – thinking a lower final temperature is better.","80 − 66 = 14 °C. 80 − 67 = 13 °C."],
  ["A","short",3,"F","How does a temperature probe and data logger improve this practical?","It takes many readings automatically; it removes the error in reading a thermometer"]
 ]);

 // ---------- Electricity ----------
 add("tp-static","elec","Static electricity and electric fields",["el1","p2","el8"],
  "Today: why rubbing two insulators together can charge them.",
  {key:"Only electrons move. Gaining electrons makes an object negative; losing them makes it positive.",vis:steps("Rub two insulators together","Electrons move from one to the other","Gains electrons → negative","Loses electrons → positive","Like charges repel, unlike charges attract"),say:"Ask which way the electrons went.",slip:"Pupils say positive charges move."},[
  ["R","short",1,"F","Which particles move when two insulators are rubbed together?","Electrons","Protons, or “positive charges”."],
  ["R","short",1,"F","What do two objects with the same type of charge do?","They repel"],
  ["R","short",2,"F","Where is the electric field around a charged object strongest?","Close to the object"],
  ["C","short",2,"F","A rod gains electrons when it is rubbed. What is its charge?","Negative","Positive – “gain” sounds positive."],
  ["C","error",2,"F","Find the error: “The cloth became positive because it gained protons.”","gained protons → lost electrons"],
  ["C","short",2,"F","Why can a copper rod held in the hand not be charged by rubbing?","Copper is a conductor; the charge flows away through the hand to earth"],
  ["C","short",3,"F","What causes a spark between a charged object and an earthed object?","There is a large potential difference; so electrons jump across the gap"],
  ["A","short",3,"F","After brushing, a child’s hairs stand apart. Explain why.","Electrons move between the brush and the hair; all the hairs have the same charge; like charges repel"]
 ]);

 // ---------- Particle model ----------
 add("tp-gas","particle","Pressure in gases",["pm4"],
  "Today: what happens to the pressure of a gas when its volume changes.",
  {key:"At constant temperature, pressure × volume = constant.",vis:steps("Smaller volume","Particles hit the walls more often","More force on each square metre","Higher pressure"),say:"The speed has not changed. Only how often they hit the walls.",slip:"Pupils say the particles vibrate more or move faster. At constant temperature their speed does not change."},[
  ["R","short",1,"F","What causes the pressure of a gas?","Particles colliding with the walls of the container","“Particles hitting each other.”"],
  ["R","short",2,"F","At what angle does gas pressure act on the walls of a container?","At right angles"],
  ["C","short",2,"F","A gas expands at constant temperature. What happens to its pressure?","It decreases","It increases."],
  ["C","short",3,"F","The temperature stays the same. Why does pressure rise when a gas is squeezed into a smaller volume?","Particles hit the walls more often; so there is more force on each square metre","“The particles vibrate faster” – no marks in the exam."],
  ["A","calc",2,"F","A gas at 100 kPa has a volume of 60 cm³. It is squeezed to 20 cm³ at constant temperature. Calculate the new pressure.","300 kPa","33 kPa – dividing by 3.","100 × 60 = 6000. 6000 ÷ 20 = 300 kPa."],
  ["A","calc",3,"F","A gas at 150 kPa has a volume of 40 cm³. At what volume is its pressure 100 kPa? (constant temperature)","60 cm³","26.7 cm³ – turning the ratio upside down.","150 × 40 = 6000. 6000 ÷ 100 = 60 cm³."],
  ["C","short",3,"HT","Why does a bicycle pump get warm when you pump up a tyre?","Work is done on the gas; its internal energy increases; so its temperature rises","“Friction” – this is not the main reason asked for."]
 ]);

 // ---------- Atomic structure ----------
 add("tp-background","atomic","Background radiation and uses of radiation",["r5","r6"],
  "Today: where background radiation comes from, and how radiation is used in medicine.",
  {key:"Background radiation is around us all the time.",vis:steps("Natural: rocks, cosmic rays from space","Man-made: fallout from weapons testing, nuclear accidents","Tracers: explore organs inside the body","Radiotherapy: destroys unwanted tissue"),say:"Sort each source: natural or man-made?",slip:"Pupils think all background radiation comes from nuclear power."},[
  ["R","short",1,"F","Give two natural sources of background radiation.","Rocks; cosmic rays from space"],
  ["R","short",1,"F","Give two man-made sources of background radiation.","Fallout from nuclear weapons testing; fallout from nuclear accidents"],
  ["R","short",2,"F","What unit is used for radiation dose?","Sieverts (Sv)","Becquerels – that is activity."],
  ["R","short",2,"F","Give two medical uses of radiation.","Exploring internal organs; controlling or destroying unwanted tissue"],
  ["C","short",2,"F","Give two things that can affect a person’s radiation dose.","Their occupation; where they live"],
  ["C","short",3,"F","Why does a medical tracer need a short half-life?","It decays quickly; so the patient receives a low dose of radiation","“So it works quickly.”"],
  ["A","calc",2,"F","Convert a dose of 2.5 mSv to Sv.","0.0025 Sv","2500 Sv – multiplying by 1000.","2.5 ÷ 1000 = 0.0025 Sv."],
  ["A","short",3,"F","Which would you use as a tracer inside the body, alpha or gamma? Why?","Gamma; it passes out of the body, so it can be detected; it is less ionising than alpha"]
 ]);
 add("tp-fission","atomic","Nuclear fission and fusion",["r2","r4"],
  "Today: how splitting and joining nuclei both release energy.",
  {key:"Fission splits a large nucleus. Fusion joins two light nuclei.",vis:steps("A large, unstable nucleus absorbs a neutron","It splits into two smaller nuclei","Two or three neutrons and gamma rays are emitted","Energy is released","The neutrons can cause more fission: a chain reaction"),say:"Fission: split. Fusion: fuse, or join.",slip:"Pupils swap fission and fusion."},[
  ["R","short",1,"F","What is nuclear fission?","The splitting of a large, unstable nucleus","The joining of two nuclei."],
  ["R","short",1,"F","What is nuclear fusion?","The joining of two light nuclei to form a heavier nucleus","The splitting of a nucleus."],
  ["R","short",2,"F","What must a nucleus usually absorb before fission happens?","A neutron","A proton or an electron."],
  ["R","short",2,"F","What is released in nuclear fission, besides two smaller nuclei?","Two or three neutrons; gamma rays; energy"],
  ["C","short",3,"F","How does a chain reaction happen?","Fission releases neutrons; other nuclei absorb them; these nuclei split and release more neutrons"],
  ["C","short",2,"F","What is the difference between the chain reactions in a nuclear reactor and in a nuclear weapon?","Reactor: controlled; weapon: uncontrolled"],
  ["C","tf",2,"F","True or false: in fusion, all the mass of the two nuclei stays as mass. Correct it if false.","False – some of the mass may be converted into the energy of radiation"],
  ["A","short",3,"F","Control rods absorb neutrons. What happens to the rate of energy release if they are lowered into a reactor?","It decreases; fewer neutrons cause further fissions each second"]
 ]);

 // ---------- Forces ----------
 add("tp-moments","forces","Moments",["fc3","mp4"],
  "Today: how to calculate the turning effect of a force.",
  {key:"Moment = force × perpendicular distance from the pivot",vis:steps("Clockwise: 300 N × 1.5 m = 450 N m","Anticlockwise: 450 N × d","Balanced: the two are equal","d = 450 ÷ 450 = 1.0 m"),say:"Balanced means the moments are equal, not the forces.",slip:"Pupils make the forces equal instead of the moments."},[
  ["R","short",1,"F","What is the turning effect of a force called?","A moment"],
  ["R","short",1,"F","Give the unit of a moment.","Newton-metre (N m)","N/m."],
  ["R","short",2,"F","An object is balanced. What can you say about the moments on it?","Total clockwise moment = total anticlockwise moment","“The forces are equal.”"],
  ["C","calc",2,"F","A 20 N force acts 0.30 m from a pivot, at right angles. Calculate the moment.","6.0 N m","67 – dividing.","20 × 0.30 = 6.0 N m."],
  ["C","short",2,"F","Why is a door handle placed far from the hinge?","The distance from the pivot is larger; so a smaller force gives the same moment"],
  ["A","calc",3,"F","A 300 N child sits 1.5 m from the pivot of a seesaw. How far from the pivot must a 450 N child sit to balance it?","1.0 m","2.25 m – turning the ratio upside down.","300 × 1.5 = 450 N m. 450 ÷ 450 = 1.0 m."],
  ["A","calc",3,"F","A spanner 25 cm long is pushed at its end with 40 N, at right angles. Calculate the moment in N m.","10 N m","1000 – not changing cm to m.","25 cm = 0.25 m. 40 × 0.25 = 10 N m."]
 ]);
 add("tp-levers","forces","Levers and gears",["tp-moments","fc5"],
  "Today: how levers and gears pass on a turning effect.",
  {key:"A lever lets a small force move a large load. Gears change the size of the moment.",vis:steps("Lever: effort far from the pivot, load close to it","Same moment, so the force on the load is bigger","Small gear driving a large gear: bigger moment, slower","Meshed gears turn in opposite directions"),say:"Always link distance from the pivot to force.",slip:"Pupils write “move further from the pivot” but do not mention the force."},[
  ["R","short",1,"F","Name two simple devices that transmit the turning effect of a force.","Levers; gears"],
  ["R","short",1,"F","Two gears are meshed. One turns clockwise. Which way does the other turn?","Anticlockwise","Clockwise."],
  ["C","short",3,"F","How does a lever help you to lift a heavy load?","The effort acts further from the pivot than the load; so a smaller force gives the same moment","Increasing the distance without mentioning force – a common exam error."],
  ["C","short",2,"F","A small gear drives a large gear. What happens to the speed and the moment?","The large gear turns more slowly; its moment is larger"],
  ["C","tf",2,"F","True or false: a lever gives you extra energy. Correct it if false.","False – it can give a bigger force, but the effort then moves a greater distance than the load"],
  ["A","calc",3,"F","A 50 N effort acts 0.60 m from the pivot of a lever. The load is 0.10 m from the pivot. What load can it balance?","300 N","8.3 N – turning the ratio upside down.","50 × 0.60 = 30 N m. 30 ÷ 0.10 = 300 N."],
  ["A","calc",3,"F","A gear with 10 teeth drives a gear with 30 teeth. The small gear turns 6 times. How many times does the large gear turn?","2","18 – multiplying by 3.","6 × 10 = 60 teeth pass. 60 ÷ 30 = 2 turns."]
 ]);
 add("tp-fluid","forces","Pressure in liquids",["mp2","pm1","tp-moments"],
  "Today: how force, area and depth affect pressure.",
  {key:"Pressure = force ÷ area. The force acts at right angles to the surface.",vis:steps("Force = 600 N","Area = 0.030 m²","600 ÷ 0.030 = 20 000 Pa"),say:"Ask which surface the force acts on. Use only that area.",slip:"Pupils use the total surface area or the volume of a block."},[
  ["R","short",1,"F","What is a fluid?","A liquid or a gas","A liquid only."],
  ["R","short",1,"F","Give the equation that links pressure, force and area.","Pressure = force ÷ area"],
  ["R","short",2,"F","At what angle does the pressure in a fluid act on a surface?","At right angles (normal to the surface)"],
  ["C","calc",2,"F","A force of 600 N acts on an area of 0.030 m². Calculate the pressure.","20 000 Pa","18 – multiplying.","600 ÷ 0.030 = 20 000 Pa."],
  ["A","calc",3,"F","A cube has sides of 0.20 m and weighs 80 N. Calculate its pressure on the floor.","2000 Pa","333 Pa – using all six faces, a common exam error.","Area of one face = 0.20 × 0.20 = 0.040 m². 80 ÷ 0.040 = 2000 Pa."],
  ["A","calc",3,"HT","Calculate the pressure due to 5.0 m of water. (density = 1000 kg/m³, g = 9.8 N/kg)","49 000 Pa","5000 Pa – leaving out g.","p = hρg = 5.0 × 1000 × 9.8 = 49 000 Pa."],
  ["C","short",3,"HT","What causes upthrust on an object in water?","The pressure is greater on the bottom than on the top; so there is a resultant force upwards"],
  ["C","short",2,"HT","How does the upthrust compare with the weight of an object floating at rest?","The upthrust equals its weight","“The upthrust is bigger.”"]
 ]);
 add("tp-atmos","forces","Atmospheric pressure",["tp-fluid","pm4"],
  "Today: why air pressure is lower at the top of a mountain.",
  {key:"Air molecules colliding with a surface create atmospheric pressure.",vis:steps("Go higher","Less air above you","The air is less dense","Fewer collisions, so lower pressure"),say:"Ask how much air is above you at each height.",slip:"Pupils say there is less gravity, or that air only pushes down."},[
  ["R","short",1,"F","What is the atmosphere?","A thin layer of air around the Earth"],
  ["R","short",1,"F","What happens to the density of air as height increases?","It decreases"],
  ["R","short",2,"F","What creates atmospheric pressure?","Air molecules colliding with a surface"],
  ["C","short",3,"F","Why does atmospheric pressure decrease with height?","There are fewer air molecules above a surface; so there is a smaller weight of air above it","“There is less gravity.”"],
  ["C","who",2,"F","Who is right? Isla: “Air pressure only pushes down.” Jay: “Air pressure pushes in all directions.”","Jay – air molecules collide with surfaces from every direction"],
  ["A","short",3,"F","A sealed crisp packet swells up on a mountain. Why?","Air pressure outside is lower; the pressure inside is now greater, so it pushes the packet out"],
  ["A","short",3,"F","The air is pumped out of a metal can and it collapses. Why?","Atmospheric pressure outside is greater than the pressure inside; so there is a resultant force inwards","“The vacuum sucks it in.”"]
 ]);
 add("tp-terminal","forces","Terminal velocity graphs",["fc10","fc11"],
  "Today: how to read the forces from a velocity–time graph of a falling object.",
  {key:"The gradient shows the acceleration. A flat line shows terminal velocity.",vis:steps("Start: steep line, only weight acts","Speed increases, so air resistance increases","Line curves: resultant force decreases","Flat: air resistance = weight, resultant force = 0"),say:"At each part of the graph, ask how the two forces compare.",slip:"Pupils say a flat line means the object has stopped."},[
  ["R","short",1,"F","Which part of a velocity–time graph shows the acceleration?","The gradient","The height of the line – that is the velocity."],
  ["R","short",1,"F","What is terminal velocity?","The constant velocity of a falling object when the resultant force is zero"],
  ["C","short",2,"F","Why does the line on the graph get less steep as an object falls?","Air resistance increases; so the resultant force and acceleration decrease"],
  ["C","error",2,"F","Find the error: “The line is flat, so the skydiver has stopped.”","has stopped → is moving at a constant velocity","Pupils read it as a distance–time graph."],
  ["C","who",2,"F","A skydiver opens a parachute. Who is right? Kim: “She moves upwards.” Lee: “She slows down but still falls.”","Lee – air resistance is greater than weight, so she decelerates"],
  ["A","short",3,"F","Describe the velocity–time graph from when a parachute opens to just before landing.","Velocity falls sharply; then it levels off; at a new, lower terminal velocity"],
  ["A","short",3,"F","Two balls are the same size. One is heavier. Which has the greater terminal velocity, and why?","The heavier ball; it needs more air resistance to balance its weight; so it must fall faster"]
 ]);
 add("tp-stop","forces","Estimating stopping distances",["fc16","fc17"],
  "Today: how speed changes thinking, braking and stopping distances.",
  {key:"Stopping distance = thinking distance + braking distance",vis:steps("Speed × 2","Thinking distance × 2","Braking distance × 4","Add the two for the stopping distance"),say:"Do the two distances separately, then add.",slip:"Pupils double the whole stopping distance."},[
  ["R","short",1,"F","Which two distances add to give the stopping distance?","Thinking distance; braking distance"],
  ["C","short",2,"F","Speed doubles and reaction time stays the same. What happens to the thinking distance?","It doubles"],
  ["C","short",3,"F","Speed doubles. What happens to the braking distance, if the braking force stays the same?","It becomes four times bigger","It doubles.","Kinetic energy depends on speed squared."],
  ["C","calc",2,"F","At 30 mph, the thinking distance is 9 m and the braking distance is 14 m. Calculate the stopping distance.","23 m","","9 + 14 = 23 m."],
  ["A","calc",3,"F","At 15 m/s, the thinking distance is 10 m and the braking distance is 16 m. Estimate the stopping distance at 30 m/s, with the same reaction time and braking force.","84 m","52 m – doubling both distances.","Thinking: 10 × 2 = 20 m. Braking: 16 × 4 = 64 m. 20 + 64 = 84 m."],
  ["C","error",2,"F","Find the error: “Braking distance is directly proportional to speed.”","It increases, but not in direct proportion – it increases faster than speed","“Directly proportional” – seen in the exam for a curved graph."],
  ["A","short",3,"F","On a graph of stopping distance against speed, a lorry’s line is above a car’s. What does this show?","The lorry has a longer stopping distance at the same speed"]
 ]);
 add("tp-impulse","forces","Collisions and changes in momentum",["fc18","fc13"],
  "Today: how to use momentum in collisions, and why air bags reduce injury.",
  {key:"Force = change in momentum ÷ time",vis:steps("Air bag: it takes longer to stop","Same change in momentum","Smaller rate of change of momentum","Smaller force on the person"),say:"The change in momentum is the same. Ask what has changed: the time.",slip:"Pupils say an air bag reduces the change in momentum."},[
  ["R","short",1,"HT","Give the equation that links force, change in momentum and time.","Force = change in momentum ÷ time","","","F = mΔv ÷ Δt"],
  ["R","short",2,"HT","Name three safety features that increase the time taken to stop.","Any three: air bags; seat belts; crash mats; cycle helmets; cushioned playground surfaces"],
  ["C","calc",2,"HT","A 1200 kg car slows from 15 m/s to 0 in 3.0 s. Calculate the braking force.","6000 N","54 000 N – multiplying by the time.","1200 × 15 = 18 000 kg m/s. 18 000 ÷ 3.0 = 6000 N."],
  ["C","short",3,"HT","How does an air bag reduce injury?","It increases the time taken to stop; so the rate of change of momentum is smaller; so the force is smaller","“It absorbs the impact” – no mention of time."],
  ["C","error",2,"HT","Find the error: “A crash mat makes the change in momentum smaller.”","change in momentum → rate of change of momentum (the force)"],
  ["A","calc",3,"HT","A 2.0 kg trolley at 3.0 m/s hits a stationary 1.0 kg trolley. They stick together. Calculate their velocity.","2.0 m/s","6.0 m/s – using only the mass of the second trolley.","Before: 2.0 × 3.0 = 6.0 kg m/s. After: total mass = 3.0 kg. 6.0 ÷ 3.0 = 2.0 m/s."],
  ["A","calc",3,"HT","A force of 200 N acts on a 0.40 kg ball for 0.050 s. The ball was at rest. Calculate its velocity.","25 m/s","","Change in momentum = 200 × 0.050 = 10 kg m/s. 10 ÷ 0.40 = 25 m/s."]
 ]);

 // ---------- Waves ----------
 add("tp-reflect","waves","Reflection of waves",["wv1","ls7"],
  "Today: what happens when a wave meets a boundary.",
  {key:"Angle of incidence = angle of reflection, both measured from the normal.",vis:steps("Draw the normal at 90° to the surface","Draw the incident ray","Measure its angle from the normal","Draw the reflected ray at the same angle on the other side"),say:"The normal is a guide line, not a mirror.",slip:"Pupils measure from the surface, or treat the normal as the mirror."},[
  ["R","short",1,"F","Name three things that can happen to a wave at a boundary.","It can be reflected; absorbed; transmitted"],
  ["R","short",1,"F","What is the normal?","A line at right angles to the surface, where the ray hits it"],
  ["R","short",2,"F","State the law of reflection.","Angle of incidence = angle of reflection","“As one goes up, the other goes up” – not enough."],
  ["C","calc",2,"F","A ray hits a mirror at 40° to the surface. What is the angle of reflection?","50°","40° – measuring from the surface.","90 − 40 = 50°. Both angles are measured from the normal."],
  ["C","short",2,"F","In the practical, why use a narrow ray of light?","So the angles can be measured more accurately","“Human error.”"],
  ["C","short",2,"F","A wave is absorbed by a material. What happens to its energy?","It is transferred to the material"],
  ["A","short",3,"F","You can see your reflection in calm water but not in rough water. Why?","Calm water is smooth, so parallel rays reflect in one direction; rough water scatters them in different directions"]
 ]);
 add("tp-sound","waves","Sound and hearing",["wv1","wv2"],
  "Today: how sound makes solids vibrate, and why hearing has limits.",
  {key:"Sound waves make the eardrum vibrate. This only works from 20 Hz to 20 kHz.",vis:steps("Sound wave in air","The eardrum vibrates","Other parts of the ear vibrate","We sense sound: 20 Hz to 20 kHz"),say:"Trace the vibration: air, eardrum, inner parts.",slip:"Pupils say the limit is about loudness. It is about frequency."},[
  ["R","short",1,"HT","What is the range of normal human hearing?","20 Hz to 20 kHz","20 Hz to 20 Hz, or missing the k."],
  ["R","short",1,"HT","Which part of the ear do sound waves cause to vibrate first?","The eardrum"],
  ["R","short",2,"HT","What type of wave is a sound wave in air?","Longitudinal","Transverse."],
  ["C","short",3,"HT","Why can humans not hear a sound of 30 kHz?","Parts of the ear only vibrate over a limited range of frequencies; 30 kHz is above that range","“It is too quiet.”"],
  ["C","short",2,"HT","Why can sound not travel through space?","There are no particles to vibrate"],
  ["A","calc",3,"HT","Sound with a frequency of 500 Hz travels at 1500 m/s in water. Calculate its wavelength.","3.0 m","750 000 – multiplying.","1500 ÷ 500 = 3.0 m."],
  ["A","short",3,"HT","Sound passes from air into water and speeds up. What happens to its frequency and its wavelength?","The frequency stays the same; the wavelength increases","Saying that the frequency changes."]
 ]);
 add("tp-detect","waves","Waves for detection",["tp-sound","wv3"],
  "Today: how echoes and earthquakes show us things we cannot see.",
  {key:"Distance = speed × time. For an echo, halve it.",vis:steps("Ultrasound is partly reflected at each boundary","Measure the time for the echo to return","Distance = speed × time","Halve it: the wave went there and back"),say:"Ask: is this the distance there, or there and back?",slip:"Pupils forget to halve the distance."},[
  ["R","short",1,"HT","What is ultrasound?","Sound with a frequency above 20 kHz (above human hearing)"],
  ["R","short",2,"HT","What happens to ultrasound at a boundary between two materials?","It is partly reflected"],
  ["R","short",2,"HT","Which seismic waves cannot travel through a liquid?","S-waves","P-waves."],
  ["C","short",2,"HT","Give two differences between P-waves and S-waves.","P-waves are longitudinal, S-waves are transverse; P-waves travel through solids and liquids, S-waves only through solids"],
  ["C","short",3,"HT","How do S-waves show that part of the Earth’s core is liquid?","S-waves do not reach the far side of the Earth; they cannot travel through a liquid"],
  ["A","calc",3,"HT","A ship’s echo returns after 0.40 s. Sound travels at 1500 m/s in water. Calculate the depth.","300 m","600 m – not halving.","1500 × 0.40 = 600 m there and back. 600 ÷ 2 = 300 m."],
  ["A","short",3,"HT","Why is ultrasound used for scanning an unborn baby, not X-rays?","Ultrasound is not ionising; X-rays can damage cells"]
 ]);
 add("tp-lenses","waves","Lenses",["tp-reflect","wv7"],
  "Today: how convex and concave lenses form images.",
  {key:"Magnification = image height ÷ object height",vis:steps("Convex: brings parallel rays to the principal focus","Convex image: real or virtual","Concave: spreads rays out","Concave image: always virtual"),say:"Real images can be shown on a screen. Virtual images cannot.",slip:"Pupils write “focus point” instead of “principal focus”."},[
  ["R","short",1,"F","Where does a convex lens bring rays parallel to its principal axis together?","At the principal focus","“Focus point” – seen in the exam."],
  ["R","short",1,"F","What is the focal length of a lens?","The distance from the lens to the principal focus"],
  ["R","short",2,"F","What type of image does a concave lens always make?","Virtual","Real."],
  ["R","short",2,"F","How does a lens form an image?","By refracting light","By reflecting light."],
  ["C","calc",2,"F","An object is 8 mm tall. Its image is 24 mm tall. Calculate the magnification.","3","0.33 – dividing the wrong way round.","24 ÷ 8 = 3. Magnification has no units."],
  ["A","calc",3,"F","A lens has a magnification of 2.5. The object is 4.0 cm tall. Calculate the image height.","10 cm","0.625 – dividing the magnification by the object height, a common exam error.","2.5 × 4.0 = 10 cm."],
  ["C","short",2,"F","What is the difference between a real image and a virtual image?","A real image can be shown on a screen; a virtual image cannot"],
  ["A","short",3,"F","A magnifying glass is held close to a stamp. Describe the image.","Virtual; upright; magnified"]
 ]);
 add("tp-colour","waves","Visible light and colour",["wv5","tp-reflect"],
  "Today: why objects look the colour they do.",
  {key:"An opaque object looks the colour of the light it reflects. The rest is absorbed.",vis:steps("White light shines on a red object","Red light is reflected","The other colours are absorbed","In green light: nothing to reflect, so it looks black"),say:"Ask two questions: what light arrives, and what is reflected?",slip:"Pupils say a filter adds colour. It absorbs the other colours."},[
  ["R","short",1,"F","What is different about each colour of light?","Its wavelength and frequency"],
  ["R","short",1,"F","What is reflection from a smooth surface in one direction called?","Specular reflection","Few students could name this in the exam."],
  ["R","short",1,"F","What is reflection from a rough surface called?","Diffuse reflection (scattering)"],
  ["C","short",2,"F","Why does a green leaf look green in white light?","It reflects green light; it absorbs the other colours","“It absorbs green light.”"],
  ["C","short",2,"F","What does a red filter do to white light?","It transmits red light; it absorbs the other colours","“It turns the light red.”"],
  ["C","short",2,"F","Why does an object look black?","It absorbs all wavelengths of visible light"],
  ["A","short",3,"F","What colour does a blue book look in red light? Why?","Black; it absorbs red light and there is no blue light to reflect","Purple."]
 ]);
 add("tp-blackbody","waves","Black body radiation",["wv6"],
  "Today: how temperature depends on radiation absorbed and emitted.",
  {key:"All objects emit and absorb infrared radiation. Hotter objects emit more each second.",vis:steps("A perfect black body absorbs all radiation that hits it","It reflects and transmits none","A good absorber is a good emitter","So it is also the best possible emitter"),say:"Absorb is in. Emit is out. Reflect is bounce off.",slip:"Pupils mix up emitting, reflecting and absorbing."},[
  ["R","short",1,"F","Which objects emit infrared radiation?","All objects, at any temperature","Only hot objects."],
  ["R","short",2,"F","What is a perfect black body?","An object that absorbs all the radiation that hits it; it does not reflect or transmit any"],
  ["C","short",2,"F","Two identical objects are at 20 °C and 80 °C. Which emits more infrared radiation each second?","The one at 80 °C"],
  ["C","short",2,"F","Why is a perfect black body the best possible emitter?","A good absorber is also a good emitter; it is the best absorber"],
  ["C","short",3,"F","An object gets hotter. How does the radiation it emits change?","Its intensity increases; more short-wavelength radiation is emitted"],
  ["A","short",3,"F","A camera shows a person as brighter than the wall behind them. What type of radiation does it detect, and why is the person brighter?","Infrared; the person is hotter, so emits more each second"],
  ["C","short",2,"HT","An object only gains and loses energy by radiation, and stays at a constant temperature. What does this tell you about the radiation it absorbs and emits?","It absorbs and emits radiation at the same rate","“It has stopped emitting.”"],
  ["A","short",3,"HT","More greenhouse gases are added to the atmosphere. Why does the Earth’s temperature rise?","Less radiation escapes to space; the Earth absorbs radiation faster than it is emitted to space"]
 ]);

 // ---------- Magnetism and electromagnetism ----------
 add("tp-devices","magnet","Electromagnetic devices",["el8"],
  "Today: how switching a current on and off can move something.",
  {key:"An electromagnet is only magnetic while a current flows.",vis:steps("Switch closes: current flows","The electromagnet becomes magnetic","It attracts the iron part","The iron part moves and does the job"),say:"Tell the story in order: current, magnetism, movement.",slip:"Pupils miss out a step, usually the current."},[
  ["R","short",1,"F","What is an electromagnet?","A coil of wire (solenoid) with an iron core; it is magnetic when a current flows"],
  ["R","short",2,"F","Name three devices that use an electromagnet.","Any three: relay; electric bell; circuit breaker; scrapyard crane; door lock"],
  ["R","short",2,"F","Give two ways to make an electromagnet stronger.","Any two: increase the current; add more turns to the coil; add an iron core"],
  ["C","short",2,"F","Why is the core of an electromagnet made of iron, not steel?","Iron loses its magnetism when the current stops; steel stays magnetic"],
  ["C","short",2,"F","What is the advantage of using a relay?","A small current in one circuit switches on a large current in another"],
  ["A","short",3,"F","Explain how an electromagnet in a scrapyard crane picks up and drops a car.","Current on: it is magnetic and attracts the car; current off: it loses its magnetism and drops the car"],
  ["A","short",3,"F","In an electric bell, the electromagnet pulls the hammer and this breaks the circuit. What happens next?","The electromagnet switches off; the hammer springs back; the circuit is complete again, so it repeats"]
 ]);
 add("tp-speaker","magnet","Loudspeakers and headphones",["tp-devices","wv1"],
  "Today: how a changing current becomes a sound.",
  {key:"A loudspeaker uses the motor effect to turn a changing current into sound.",vis:steps("Alternating current flows in the coil","The coil is in a magnetic field, so a force acts on it","The current reverses, so the force reverses","The coil and cone vibrate","The air vibrates: sound"),say:"Ask what reverses, and what that does to the force.",slip:"Pupils mix up a loudspeaker with a microphone."},[
  ["R","short",1,"HT","Which effect does a loudspeaker use?","The motor effect","The generator effect – that is a microphone."],
  ["R","short",1,"HT","What type of current is supplied to a loudspeaker?","Alternating current (a.c.)","Direct current."],
  ["C","short",3,"HT","Why does the coil in a loudspeaker move to and fro?","The current keeps changing direction; so the force on the coil keeps changing direction"],
  ["C","short",2,"HT","How does the moving cone make a sound?","It makes the air vibrate; this makes pressure variations (a sound wave)"],
  ["C","short",2,"HT","A battery (d.c.) is connected to a loudspeaker. Why is there no steady sound?","The force does not change direction; so the cone does not vibrate"],
  ["A","short",3,"HT","How does the sound change if the frequency of the current increases? What if the size of the current increases?","Higher frequency: higher pitch; larger current: louder sound"],
  ["R","short",2,"HT","Put in order: cone vibrates, force on coil, current in coil, sound wave.","1. Current in coil; 2. force on coil; 3. cone vibrates; 4. sound wave"]
 ]);
 add("tp-generator","magnet","The generator effect",["tp-devices","tp-speaker"],
  "Today: how movement and a magnet can make a current.",
  {key:"A potential difference is induced when a conductor moves in a magnetic field, or the field changes.",vis:steps("Move a magnet into a coil","A potential difference is induced","Complete circuit: a current flows","Move it faster: bigger p.d.","Reverse it: p.d. reverses"),say:"No change, no potential difference.",slip:"Pupils mix up a generator with a motor."},[
  ["R","short",1,"HT","What is induced when a wire moves across a magnetic field, cutting the field lines?","A potential difference","A current – only if the circuit is complete."],
  ["R","short",1,"HT","What type of current does an alternator generate, and what type does a dynamo generate?","Alternator: a.c.; dynamo: d.c.","The two swapped."],
  ["R","short",2,"HT","Give three ways to increase the induced potential difference in a coil.","Move the magnet faster; use a stronger magnet; add more turns to the coil"],
  ["C","short",2,"HT","A magnet is held still inside a coil. What is the induced potential difference, and why?","Zero; the magnetic field through the coil is not changing"],
  ["C","short",3,"HT","A magnet is pushed into a coil in a complete circuit. Why is it hard to push?","The induced current makes a magnetic field; this opposes the movement"],
  ["C","short",3,"HT","How does a moving-coil microphone work?","Sound makes a coil vibrate; the coil moves in a magnetic field; a changing potential difference is induced","Describing the motor effect."],
  ["C","short",3,"HT","Why does a dynamo give d.c.?","A commutator swaps the connections every half turn"],
  ["A","short",3,"HT","How is the graph of potential difference against time for a dynamo different from an alternator?","The dynamo’s graph stays on one side of zero; the alternator’s goes above and below zero","A sine wave for the dynamo – most students drew this or miscounted the half-cycles."]
 ]);
 add("tp-transformer","magnet","Transformers",["tp-generator","p2"],
  "Today: how a transformer changes the size of a potential difference.",
  {key:"Vp ÷ Vs = np ÷ ns",vis:steps("Alternating current in the primary coil","A changing magnetic field in the iron core","A potential difference is induced in the secondary coil","More turns on the secondary: step-up"),say:"No current passes through the core. The magnetic field links the coils.",slip:"Pupils say iron is used because it conducts electricity. It is easily magnetised."},[
  ["R","short",1,"HT","Name the three main parts of a transformer.","Primary coil; secondary coil; iron core"],
  ["R","short",2,"HT","Why is the core of a transformer made of iron?","Iron is easily magnetised","“It is a good conductor” – a very common exam error."],
  ["R","short",1,"HT","Which coil has more turns in a step-down transformer?","The primary coil","The secondary coil."],
  ["C","short",3,"HT","Why does a transformer not work with d.c.?","The magnetic field in the core does not change; so no potential difference is induced in the secondary coil"],
  ["C","calc",2,"HT","A transformer has 1000 primary turns and 50 secondary turns. The primary p.d. is 230 V. Calculate the secondary p.d.","11.5 V","4600 V – turning the ratio upside down.","50 ÷ 1000 × 230 = 11.5 V."],
  ["A","calc",3,"HT","A 100% efficient transformer has Vp = 230 V, Ip = 0.50 A and Vs = 11.5 V. Calculate the current in the secondary coil.","10 A","0.025 A – using the same ratio as for p.d.","230 × 0.50 = 115 W. 115 ÷ 11.5 = 10 A."],
  ["A","short",3,"HT","Why is electricity sent through the National Grid at a high potential difference?","The current is lower for the same power; so less energy is wasted by heating the cables"]
 ]);

 // ---------- Space physics ----------
 add("tp-solar","space","The solar system",["sp7","fc3"],
  "Today: what is in our solar system, and how the Sun formed.",
  {key:"A star is stable when gravity inwards balances the outward force from fusion.",vis:steps("Cloud of dust and gas (nebula)","Gravity pulls it together","It gets hot enough for fusion","Gravity in = fusion out: stable"),say:"Give both forces and both directions.",slip:"Pupils say the solar system contains many stars."},[
  ["R","short",1,"F","How many stars are in our solar system?","One, the Sun"],
  ["R","short",1,"F","Which galaxy is our solar system in?","The Milky Way"],
  ["R","short",2,"F","What is a nebula?","A cloud of dust and gas"],
  ["R","short",2,"F","Name four types of object in the solar system.","Any four: the Sun; planets; dwarf planets; moons","Galaxies."],
  ["C","short",2,"F","How did the Sun form from a nebula?","Gravity pulled the dust and gas together; fusion reactions started"],
  ["C","short",3,"F","Why is the Sun stable?","Gravity pulls inwards and is balanced by an outward force due to pressure from the hot gas"],
  ["C","who",2,"F","Who is right? Mia: “The solar system is bigger than a galaxy.” Noa: “The solar system is a small part of a galaxy.”","Noa – the Milky Way contains billions of stars"]
 ]);
 add("tp-stars","space","The life cycle of a star",["tp-solar"],
  "Today: how a star’s size decides what happens to it.",
  {key:"Every star starts the same way. Its size decides how it ends.",vis:steps("All: nebula → protostar → main sequence","Size of the Sun: red giant → white dwarf → black dwarf","Much bigger: red super giant → supernova","Then: neutron star or black hole"),say:"Ask first: is it about the size of the Sun, or much bigger?",slip:"Pupils mix up the two paths, or say the Sun will become a black hole."},[
  ["R","short",1,"F","What are the first three stages in the life of every star?","1. Nebula; 2. protostar; 3. main sequence star"],
  ["R","short",2,"F","Put in order what happens to the Sun after the main sequence.","1. Red giant; 2. white dwarf; 3. black dwarf","Fewer than one in five students ordered all three in one exam."],
  ["R","short",2,"F","What happens to a star much bigger than the Sun after the main sequence?","1. Red super giant; 2. supernova; 3. neutron star or black hole"],
  ["R","short",2,"F","Which process in stars makes new elements?","Fusion","Fission."],
  ["C","short",2,"F","How are elements heavier than iron made?","In a supernova","In the main sequence."],
  ["C","tf",2,"F","True or false: the Sun will become a black hole. Correct it if false.","False – it is too small; it will become a black dwarf"],
  ["A","short",3,"F","The Earth contains gold, which is heavier than iron. What does this tell you about the solar system?","It formed from the remains of an earlier supernova"]
 ]);
 add("tp-orbits","space","Orbits and satellites",["fc1","fc2"],
  "Today: what keeps planets, moons and satellites in orbit.",
  {key:"Gravity keeps objects in orbit.",vis:steps("Planets orbit the Sun","Moons orbit planets: natural satellites","Machines in orbit: artificial satellites","Gravity provides the force each time"),say:"Ask what it orbits, and whether people made it.",slip:"Pupils call every orbiting object a moon."},[
  ["R","short",1,"F","Which force keeps planets in orbit around the Sun?","Gravity"],
  ["R","short",1,"F","What is a natural satellite of a planet called?","A moon"],
  ["R","short",2,"F","What is an artificial satellite?","A satellite made by people","A moon."],
  ["C","short",2,"F","Give one similarity and one difference between the Moon and the Hubble Space Telescope.","Similarity: both orbit the Earth; difference: the Moon is natural, the telescope is artificial"],
  ["A","short",3,"F","What orbits a star, and what orbits a planet?","Planets orbit a star; moons orbit a planet"],
  ["C","short",3,"HT","A satellite moves in a circle at constant speed. Why does its velocity change?","Its direction changes; velocity has a direction","“Its speed changes.”"],
  ["C","short",3,"HT","Two satellites are in stable circular orbits around Earth. Which is faster: the one in the smaller orbit or the larger one?","The one in the smaller orbit","The one in the larger orbit.","Closer to Earth, gravity is stronger, so a faster speed is needed for a circular orbit."],
  ["R","short",2,"HT","In which direction does a satellite in a circular orbit accelerate?","Towards the centre of the orbit (towards the Earth)","Often left out in the exam."]
 ]);
 add("tp-redshift","space","Red-shift and the Big Bang",["wv2","tp-solar"],
  "Today: how light from galaxies shows that the universe is expanding.",
  {key:"Red-shift: the observed wavelength of light from distant galaxies is longer.",vis:steps("Light from distant galaxies has a longer wavelength","So the galaxies are moving away","Further away → faster → bigger red-shift","So the universe is expanding: evidence for the Big Bang"),say:"The galaxy does not emit redder light. We observe a longer wavelength.",slip:"Pupils say the galaxies emit light with a longer wavelength, or that they look red."},[
  ["R","short",1,"F","What is red-shift?","An increase in the observed wavelength of light from distant galaxies","“The light turns red.”"],
  ["R","short",1,"F","What does red-shift show about most distant galaxies?","They are moving away from us"],
  ["R","short",2,"F","What does the Big Bang theory suggest?","The universe began from a very small region; that was extremely hot and dense"],
  ["C","short",2,"F","Galaxy A has a bigger red-shift than galaxy B. Compare their speeds and distances from us.","A is moving away faster; A is further away"],
  ["C","short",3,"F","How is red-shift evidence for the Big Bang theory?","Distant galaxies are moving away; so the universe is expanding; so it was once much smaller"],
  ["C","error",2,"F","Find the error: “A distant galaxy emits light with a longer wavelength than the Sun.”","emits → we observe a longer wavelength, because the galaxy is moving away","Many Higher students made this error."],
  ["R","short",2,"F","What did observations of supernovae since 1998 suggest?","Distant galaxies are moving away faster and faster"],
  ["A","short",3,"F","Name two things about the universe that scientists do not yet understand.","Dark mass (dark matter); dark energy"]
 ]);
}
