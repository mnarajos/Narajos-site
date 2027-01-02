// Retrieval Questions: harder Triple calculations. Each needs a unit change, a step from mass to weight, or both, before the main equation.
// Each question: [tier, question, answer, wrong answer to watch for, working]
"use strict";
// ---------- Physics ----------
tripleMore("tp-moments",[
 ["F","A child has a mass of 25 kg and sits 2.0 m from the pivot of a seesaw. Calculate the moment. (g = 9.8 N/kg)","490 N m","50 – using the mass instead of the weight.","Weight = 25 × 9.8 = 245 N. 245 × 2.0 = 490 N m."],
 ["F","A 500 g mass hangs 40 cm from a pivot. Calculate the moment in N m. (g = 9.8 N/kg)","1.96 N m","196 000 – not changing g to kg or cm to m.","500 g = 0.500 kg and 40 cm = 0.40 m. Weight = 0.500 × 9.8 = 4.9 N. 4.9 × 0.40 = 1.96 N m."],
 ["F","A 60 N force acts at the end of a spanner 150 mm long, at right angles. Calculate the moment in N m.","9.0 N m","9000 – not changing mm to m.","150 mm = 0.150 m. 60 × 0.150 = 9.0 N m."],
 ["F","A 40 kg child sits 1.5 m from the pivot of a seesaw. How far from the pivot must a 50 kg child sit to balance it? (g = 9.8 N/kg)","1.2 m","1.9 m – turning the ratio upside down.","Weights: 40 × 9.8 = 392 N and 50 × 9.8 = 490 N. 392 × 1.5 = 588 N m. 588 ÷ 490 = 1.2 m."],
 ["F","A 45 kg child sits 160 cm from the pivot of a balanced seesaw. Another child sits 1.2 m from the pivot, on the other side. Calculate the mass of the other child. (g = 9.8 N/kg)","60 kg","588 kg – giving the weight as the mass.","45 × 9.8 = 441 N. 160 cm = 1.60 m. 441 × 1.60 = 705.6 N m. 705.6 ÷ 1.2 = 588 N. 588 ÷ 9.8 = 60 kg."]
]);
tripleMore("tp-levers",[
 ["F","A 20 kg load is 30 cm from the pivot of a lever. The effort acts 1.5 m from the pivot. Calculate the effort needed to balance the load. (g = 9.8 N/kg)","39.2 N","4 – using the mass instead of the weight.","Weight = 20 × 9.8 = 196 N. 30 cm = 0.30 m. 196 × 0.30 = 58.8 N m. 58.8 ÷ 1.5 = 39.2 N."]
]);
tripleMore("tp-fluid",[
 ["F","A 12 kg block rests on a face that is 20 cm by 30 cm. Calculate the pressure in Pa. (g = 9.8 N/kg)","1960 Pa","200 – using the mass instead of the weight.","Weight = 12 × 9.8 = 117.6 N. Area = 0.20 × 0.30 = 0.060 m². 117.6 ÷ 0.060 = 1960 Pa."],
 ["F","A 60 kg person stands on one heel. The area of the heel is 2.0 cm². Calculate the pressure in Pa. (g = 9.8 N/kg; 1 cm² = 0.0001 m²)","2 940 000 Pa","29 400 – dividing cm² by 100 to get m².","Weight = 60 × 9.8 = 588 N. Area = 2.0 × 0.0001 = 0.00020 m². 588 ÷ 0.00020 = 2 940 000 Pa."],
 ["HT","Calculate the pressure due to 250 cm of oil. (density = 800 kg/m³, g = 9.8 N/kg)","19 600 Pa","1 960 000 – not changing cm to m.","250 cm = 2.50 m. 2.50 × 800 × 9.8 = 19 600 Pa."],
 ["HT","At what depth is the pressure due to water 98 kPa? (density = 1000 kg/m³, g = 9.8 N/kg)","10 m","0.01 m – not changing kPa to Pa.","98 kPa = 98 000 Pa. 1000 × 9.8 = 9800. 98 000 ÷ 9800 = 10 m."]
]);
tripleMore("tp-gas",[
 ["F","A gas at 120 kPa has a volume of 500 cm³. It expands to 2.0 dm³ at constant temperature. Calculate the new pressure. (1 dm³ = 1000 cm³)","30 kPa","30 000 – mixing cm³ and dm³.","2.0 dm³ = 2000 cm³. 120 × 500 = 60 000. 60 000 ÷ 2000 = 30 kPa."]
]);
tripleMore("tp-terminal",[
 ["F","A skydiver and parachute have a total mass of 80 kg. Calculate the air resistance at terminal velocity. (g = 9.8 N/kg)","784 N","0 N – this is the resultant force, not the air resistance.","At terminal velocity, air resistance = weight. 80 × 9.8 = 784 N."]
]);
tripleMore("tp-stop",[
 ["F","A car travels at 54 km/h. The driver’s reaction time is 0.80 s and the braking distance is 14 m. Calculate the stopping distance.","26 m","57.2 m – not changing km/h to m/s.","54 km/h = 54 000 m in 3600 s. 54 000 ÷ 3600 = 15 m/s. Thinking distance: 15 × 0.80 = 12 m. 12 + 14 = 26 m."]
]);
tripleMore("tp-impulse",[
 ["HT","A 160 g cricket ball moving at 25 m/s is stopped in 0.10 s. Calculate the force on the ball.","40 N","40 000 – not changing g to kg.","160 g = 0.160 kg. 0.160 × 25 = 4.0 kg m/s. 4.0 ÷ 0.10 = 40 N."],
 ["HT","A 60 g tennis ball at rest is hit and leaves at 20 m/s. The racket touches it for 4.0 ms. Calculate the force on the ball.","300 N","0.3 N – not changing ms to s.","60 g = 0.060 kg. 0.060 × 20 = 1.2 kg m/s. 4.0 ms = 0.0040 s. 1.2 ÷ 0.0040 = 300 N."],
 ["HT","A 1500 kg car slows from 72 km/h to rest in 5.0 s. Calculate the braking force.","6000 N","21 600 N – not changing km/h to m/s.","72 km/h = 72 000 m in 3600 s. 72 000 ÷ 3600 = 20 m/s. 1500 × 20 = 30 000 kg m/s. 30 000 ÷ 5.0 = 6000 N."],
 ["HT","A 200 g trolley at 0.60 m/s hits a stationary 300 g trolley. They stick together. Calculate their velocity.","0.24 m/s","0.40 m/s – leaving out the mass of the first trolley.","0.200 × 0.60 = 0.12 kg m/s. Total mass = 0.200 + 0.300 = 0.500 kg. 0.12 ÷ 0.500 = 0.24 m/s."]
]);
tripleMore("tp-sound",[
 ["HT","Sound travels at 340 m/s in air. Calculate the wavelength of a 20 kHz sound, in m.","0.017 m","17 m – not changing kHz to Hz.","20 kHz = 20 000 Hz. 340 ÷ 20 000 = 0.017 m."]
]);
tripleMore("tp-detect",[
 ["HT","An ultrasound echo returns after 0.080 ms. Ultrasound travels at 1500 m/s in the body. Calculate the depth of the boundary, in cm.","6.0 cm","12 cm – not halving.","0.080 ms = 0.000080 s. 1500 × 0.000080 = 0.12 m there and back. 0.12 ÷ 2 = 0.060 m = 6.0 cm."],
 ["HT","The sea is 2.1 km deep. Sound travels at 1500 m/s in water. How long does an echo take to return to the ship?","2.8 s","1.4 s – only one way.","2.1 km = 2100 m. There and back: 2100 × 2 = 4200 m. 4200 ÷ 1500 = 2.8 s."]
]);
tripleMore("tp-lenses",[
 ["F","An object is 1.5 cm tall. Its image is 45 mm tall. Calculate the magnification.","3","30 – mixing mm and cm.","1.5 cm = 15 mm. 45 ÷ 15 = 3."],
 ["F","A lens has a magnification of 4. The image is 6.0 cm tall. Calculate the height of the object, in mm.","15 mm","240 mm – multiplying.","6.0 ÷ 4 = 1.5 cm. 1.5 cm = 15 mm."]
]);
tripleMore("tp-transformer",[
 ["HT","A step-up transformer changes 25 kV to 400 kV. The primary coil has 1000 turns. How many turns are on the secondary coil?","16 000","62.5 – turning the ratio upside down.","400 ÷ 25 = 16. 16 × 1000 = 16 000 turns."],
 ["HT","A 100% efficient transformer has an output of 12 V and 2.0 A. The primary p.d. is 240 V. Calculate the primary current, in mA.","100 mA","0.10 mA – not changing A to mA.","12 × 2.0 = 24 W. 24 ÷ 240 = 0.10 A = 100 mA."]
]);
// ---------- Chemistry ----------
tripleMore("tc-nano",[
 ["F","A nanoparticle is 0.000 000 02 m across. What is this in nm?","20 nm","2 nm – losing a zero.","1 nm = 0.000 000 001 m, so 0.000 000 02 m = 20 nm."],
 ["F","A hair is 0.10 mm wide. A nanoparticle is 20 nm wide. How many times wider is the hair? (1 mm = 1 000 000 nm)","5000","0.005 – not changing mm to nm.","0.10 mm = 100 000 nm. 100 000 ÷ 20 = 5000."]
]);
tripleMore("tc-yield",[
 ["F","The maximum theoretical mass of a product is 2.5 kg. A factory makes 1900 g. Calculate the percentage yield.","76%","76 000% – not changing kg to g.","2.5 kg = 2500 g. 1900 ÷ 2500 × 100% = 76%."],
 ["HT","CaCO₃ → CaO + CO₂. 20 g of CaCO₃ makes 8.4 g of CaO. Calculate the percentage yield. (Ar: Ca = 40, C = 12, O = 16)","75%","42% – dividing by the mass of CaCO₃.","Mr of CaCO₃ = 40 + 12 + (3 × 16) = 100. 20 ÷ 100 = 0.20 mol. Mr of CaO = 40 + 16 = 56. 0.20 × 56 = 11.2 g. 8.4 ÷ 11.2 × 100% = 75%."]
]);
tripleMore("tc-atomec",[
 ["F","CaCO₃ → CaO + CO₂. Calculate the atom economy for making CaO. (Ar: Ca = 40, C = 12, O = 16)","56%","82% – using one oxygen atom in CaCO₃, not three.","Mr of CaO = 40 + 16 = 56. Mr of CaCO₃ = 40 + 12 + (3 × 16) = 100. 56 ÷ 100 × 100% = 56%."],
 ["F","2CuO + C → 2Cu + CO₂. Calculate the atom economy for making copper. (Ar: Cu = 63.5, O = 16, C = 12)","74.3%","69.4% – leaving out the balancing numbers.","2 × 63.5 = 127. 2 × (63.5 + 16) + 12 = 171. 127 ÷ 171 × 100% = 74.3%."]
]);
tripleMore("tc-molar",[
 ["HT","5.85 g of NaCl is dissolved in 250 cm³ of solution. Calculate the concentration in mol/dm³. (Ar: Na = 23, Cl = 35.5)","0.40 mol/dm³","0.0004 – not changing cm³ to dm³.","Mr = 23 + 35.5 = 58.5. 5.85 ÷ 58.5 = 0.10 mol. 0.10 ÷ 0.250 = 0.40 mol/dm³."]
]);
tripleMore("tc-gasvol",[
 ["HT","Calculate the volume, in cm³, of 0.22 g of CO₂ at room temperature and pressure. (Ar: C = 12, O = 16)","120 cm³","0.12 cm³ – not changing dm³ to cm³.","Mr = 12 + (2 × 16) = 44. 0.22 ÷ 44 = 0.0050 mol. 0.0050 × 24 = 0.12 dm³. 0.12 × 1000 = 120 cm³."],
 ["HT","How many moles are in 480 cm³ of hydrogen at room temperature and pressure?","0.020 mol","20 mol – not changing cm³ to dm³.","480 cm³ = 0.480 dm³. 0.480 ÷ 24 = 0.020 mol."]
]);
tripleMore("tc-titrcalc",[
 ["HT","H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. 25.0 cm³ of 0.200 mol/dm³ NaOH reacts with 20.0 cm³ of H₂SO₄. Calculate the concentration of the H₂SO₄.","0.125 mol/dm³","0.250 – ignoring the 1 : 2 ratio.","0.200 × 0.0250 = 0.00500 mol NaOH. 0.00500 ÷ 2 = 0.00250 mol H₂SO₄. 0.00250 ÷ 0.0200 = 0.125 mol/dm³."]
]);
tripleMore("tc-alloys",[
 ["F","A 9 carat gold ring has a mass of 0.0080 kg. 9 carat gold is 37.5% gold. Calculate the mass of gold in the ring, in g.","3.0 g","0.0030 g – not changing kg to g.","0.0080 kg = 8.0 g. 8.0 × 37.5 ÷ 100 = 3.0 g."]
]);
// ---------- Biology ----------
tripleMore("tb-culture",[
 ["F","A clear zone has a diameter of 1.6 cm. Calculate its area in mm². Use π = 3.14.","200.96 mm² (201 mm² if rounded)","804 mm² – using the diameter instead of the radius.","1.6 cm = 16 mm. r = 16 ÷ 2 = 8 mm. 3.14 × 8 × 8 = 200.96 mm²."]
]);
tripleMore("tb-biomass",[
 ["F","A field has 1.5 tonnes of grass. Cows eating it gain 120 kg of biomass. Calculate the efficiency of the transfer. (1 tonne = 1000 kg)","8%","8000% – not changing tonnes to kg.","1.5 tonnes = 1500 kg. 120 ÷ 1500 × 100% = 8%."]
]);
