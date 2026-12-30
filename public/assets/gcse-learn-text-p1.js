// Learn text for unfinished GCSE Physics lessons, P1 Energy, P3 Particle model, P4 Atomic structure and P5 Forces. Text only: diagrams and questions are added later. Written to the AQA Combined Science: Trilogy (8464) specification.
export const gcseLearnTextP1 = {
 "p1-insulators": {"idea":"A good insulator slows the transfer of energy, so the water stays hot for longer.","parts":[["Setting up","Wrap identical beakers in different materials, such as cotton wool, bubble wrap and newspaper. Keep one beaker bare for comparison. Pour the same volume of hot water into each, add a lid with a thermometer through it, and record the starting temperature."],["Collecting results","Start a stop clock and record each temperature every few minutes. Plot temperature against time for each material. The steepest curve cools fastest."],["Making it fair","Use the same volume of water, the same starting temperature, the same size beaker, the same lid and the same time. To investigate thickness, keep the material the same and change the number of layers. Take care with hot water."]],"watch":"Name the independent, dependent and control variables.","take":["Same water, different wrapping.","Record temperature against time.","Smallest drop: best insulator."]},
 "p1-ke": {
  idea: "Kinetic energy is the energy stored in a moving object. The greater its mass and the faster it moves, the more kinetic energy it has.",
  parts: [
   ["What kinetic energy depends on", "Any moving object has energy in its kinetic energy store. The store gets bigger when the mass is bigger. It gets much bigger when the speed is bigger."],
   ["The equation", "kinetic energy = 0.5 × mass × speed². In symbols, Ek = ½ m v². Kinetic energy is in joules (J), mass is in kilograms (kg) and speed is in metres per second (m/s)."],
   ["Worked example", "A 6 kg ball moves at 2 m/s. What is its kinetic energy?\nEk = ½ m v²\nEk = 0.5 × 6 × 2²\nEk = 0.5 × 6 × 4 = 12 J"],
   ["Why speed matters most", "The speed is squared. If the speed doubles, the kinetic energy becomes four times bigger. The photo below shows a crater made by a meteorite. The meteorite was moving very fast, so it had a very large kinetic energy store."]
  ],
  watch: "Square the speed first, then multiply. Do not multiply the mass by the speed and then square.",
  take: [
   "Kinetic energy is the energy in the kinetic store of a moving object.",
   "kinetic energy = 0.5 × mass × speed², with energy in joules, mass in kg and speed in m/s.",
   "Doubling the speed makes the kinetic energy four times bigger."
  ]
 },
 "p1-gpe": {
  idea: "An object lifted above the ground gains energy in its gravitational potential store. The higher it is and the greater its mass, the bigger the store.",
  parts: [
   ["What it depends on", "The gravitational potential energy depends on the mass of the object, the strength of gravity, and the height above the ground. The photo below shows a person who has climbed up some stone columns."],
   ["The equation", "gravitational potential energy = mass × gravitational field strength × height. In symbols:\nEp = m g h\nEp is gravitational potential energy, in joules (J)\nm is mass, in kilograms (kg)\ng is gravitational field strength, in newtons per kilogram (N/kg)\nh is height, in metres (m)\nOn Earth, g is about 9.8 N/kg. An exam question gives you the value to use. The examples here use 10 N/kg to keep the numbers simple."],
   ["Worked example", "A 2 kg book is lifted 4 m. How much gravitational potential energy does it gain?\nEp = m g h\nmass (m) = 2 kg\ngravitational field strength (g) = 10 N/kg\nheight (h) = 4 m\nEp = 2 × 10 × 4\nEp = 80 J"],
   ["Using real data", "The chart below shows the flights of stairs that one person climbed each day for a week. On Saturday he climbed 109 flights. The phone counts one flight for about every 3 m of height gained. Use a mass of 60 kg. How much energy was transferred to his gravitational potential store by all the climbs on Saturday?\nEp = m g h\nheight gained (h) = 109 × 3 = 327 m\nEp = 60 × 10 × 327\nEp = 196 200 J\nThis is the total for all the climbs. Each time he came back down, his gravitational potential store decreased again."]
  ],
  watch: "Use the height above the starting level, in metres. Do not use the distance travelled along a slope.",
  take: [
   "Gravitational potential energy is the energy stored in an object because of its height above the ground.",
   "gravitational potential energy = mass × gravitational field strength × height.",
   "The energy rises if the mass or the height rises."
  ]
 },
 "p1-epe": {
  idea: "A stretched or squashed spring stores energy in its elastic potential store. The bigger the extension, the more energy is stored.",
  parts: [
   ["Stretching a spring", "When you stretch or compress an elastic object, you do work on it. The work done is stored as elastic potential energy, as long as the object is not stretched too far. The photo below shows a stretched spring."],
   ["The equation", "elastic potential energy = 0.5 × spring constant × extension². In symbols, Ee = ½ k e². The spring constant is in N/m and the extension is in metres."],
   ["Worked example", "A spring has a spring constant of 200 N/m and is stretched by 10 cm. How much energy does it store?\nEe = ½ k e²\nExtension = ⟦10|100⟧ = 0.1 m\nEe = 0.5 × 200 × 0.1²\nEe = 0.5 × 200 × 0.01 = 1 J"]
  ],
  watch: "Extension is the change in length, not the total length. Change centimetres into metres before using the equation.",
  take: [
   "Stretching or squashing an elastic object stores energy in its elastic potential store.",
   "elastic potential energy = 0.5 × spring constant × extension².",
   "Extension is the new length minus the original length, in metres."
  ]
 },
 "p1-kegpe": {
  idea: "As an object falls or rises, energy is transferred between the gravitational potential store and the kinetic store. The total energy is conserved.",
  parts: [
   ["Falling", "When an object falls, energy is transferred from its gravitational potential store to its kinetic store. So the object speeds up as it loses height. In the video below, a person on a zip wire speeds up as they lose height. Near the end of the wire they slow down."],
   ["Rising", "When an object is thrown upwards, energy is transferred from its kinetic store to its gravitational potential store. So the object slows down as it gains height. In the video below, a person swings on a rope into a net. As they swing upwards, energy is transferred from their kinetic store to their gravitational potential store. When they swing back down, energy is transferred back to their kinetic store."],
   ["Conservation of energy", "Energy cannot be created or destroyed. It is only transferred. If we ignore air resistance, the energy lost from one store equals the energy gained by the other."],
   ["Worked example", "A 3 kg ball falls 20 m. How fast is it moving when it lands?\nEp = m g h\nEp = 3 × 10 × 20 = 600 J\nThis energy is transferred to the kinetic store.\nEk = ½ m v²\nRearrange: v² = ⟦2 × Ek|m⟧\nv² = ⟦2 × 600|3⟧ = 400\nv = 20 m/s"],
   ["Air resistance", "In real life, some energy is transferred to the thermal store of the air and the object. So the kinetic energy gained is a little less."],
   ["Values from a photo", "The photo below shows a waterfall. The labels give the height of the top and of the pool. 2 kg of water falls from the top to the pool. How much energy is transferred to its kinetic store, if air resistance is ignored?\nEp = m g h\nmass (m) = 2 kg\ngravitational field strength (g) = 10 N/kg\nheight fallen (h) = start height − end height\nh = 10 − 0 = 10 m\nEp = 2 × 10 × 10\nEp = 200 J\nSo 200 J is transferred to the kinetic store."]
  ],
  watch: "Energy is not 'used up'. It is transferred to other stores, and the total stays the same.",
  take: [
   "A falling object transfers energy from the gravitational potential store to the kinetic store.",
   "Energy is conserved. It is transferred, not created or destroyed.",
   "With air resistance, some energy is transferred to the thermal store of the surroundings."
  ]
 },
 "p1-shc": {
  idea: "Specific heat capacity is the amount of energy needed to raise the temperature of 1 kg of a substance by 1 °C.",
  parts: [
   ["What it means", "Different materials need different amounts of energy to warm up. Water has a high specific heat capacity, so it needs a lot of energy to heat up. The graph below shows what happens when 1 kg of water and 1 kg of aluminium get the same energy."],
   ["The equation", "change in thermal energy = mass × specific heat capacity × temperature change. In symbols:\nΔE = m c Δθ\nΔE is change in thermal energy, in joules (J)\nm is mass, in kilograms (kg)\nc is specific heat capacity, in joules per kilogram per degree Celsius (J/kg °C)\nΔθ is temperature change, in degrees Celsius (°C)\nThe symbol Δ means a change."],
   ["Worked example", "How much energy heats 3 kg of water by 20 °C? The specific heat capacity of water is 4200 J/kg °C.\nΔE = m c Δθ\nΔE = 3 × 4200 × 20\nΔE = 252 000 J"],
   ["Required practical", "In the practical, you heat a block or a liquid with an electric heater. Insulate it to reduce energy losses. Measure the temperature rise and the energy supplied. Then calculate the specific heat capacity. The diagram below shows the apparatus. The photographs show a metal block on a balance (A), a dropper held over the smaller hole of the block (B), and the block in its insulation with a heater rod, a thermometer, meters and a stop-clock (C)."],
   ["Values from a photo", "The photo below shows a boulder on a sunny day. The labels give its mass and its temperature in the morning and in the afternoon. The specific heat capacity of the rock is 800 J/kg °C. Assume that all of the boulder warms up by the same amount. What is the change in its thermal energy?\nΔE = m c Δθ\nmass (m) = 1000 kg\nspecific heat capacity (c) = 800 J/kg °C\ntemperature change (Δθ) = end temperature − start temperature\nΔθ = 25 − 10 = 15 °C\nΔE = 1000 × 800 × 15\nΔE = 12 000 000 J"]
  ],
  watch: "The temperature change is the final temperature minus the starting temperature. Do not use the final temperature on its own.",
  take: [
   "Specific heat capacity is the energy needed to raise 1 kg of a substance by 1 °C.",
   "change in thermal energy = mass × specific heat capacity × temperature change.",
   "Insulation reduces energy losses and makes the practical results more accurate."
  ]
 },
 "p1-efficiency": {
  idea: "Efficiency tells you what proportion of the energy supplied to a device is transferred usefully.",
  parts: [
   ["Useful and wasted energy", "No device transfers all of its input energy usefully. An electric motor is designed to transfer energy to a kinetic store. It also transfers some energy to the thermal store of the surroundings. This energy is wasted. It is dissipated, which means that it spreads out and becomes less useful. The diagram below shows an example."],
   ["Efficiency from energy", "You can calculate efficiency from the energy transferred. For the motor in the diagram:\nefficiency = ⟦useful output energy transfer|total input energy transfer⟧\nefficiency = ⟦400|500⟧\nefficiency = 0.8\nTo change this to a percentage, multiply by 100. The efficiency is 80%. Efficiency has no unit."],
   ["Efficiency from power", "You can also calculate efficiency from power. For example, a lamp has a total power input of 60 W and a useful power output of 15 W.\nefficiency = ⟦useful power output|total power input⟧\nefficiency = ⟦15|60⟧\nefficiency = 0.25, which is 25%"],
   ["Never more than 1", "Energy cannot be created. So the useful output cannot be more than the total input, and efficiency cannot be more than 1 (100%). If your answer is more than 1, you have probably divided the numbers the wrong way round."],
   ["Higher tier: increasing efficiency", "To increase the efficiency of a device, reduce the energy that it wastes. Lubrication reduces friction between moving parts. Thermal insulation reduces unwanted energy transfer to the surroundings. A streamlined shape reduces air resistance. The photo below shows a lorry being tested."]
  ],
  watch: "‘More efficient’ does not mean faster. It means that a greater proportion of the energy is transferred usefully, so less energy is wasted.",
  take: [
   "efficiency = useful output energy transfer ÷ total input energy transfer. You can also use power: efficiency = useful power output ÷ total power input.",
   "Efficiency is a decimal or a percentage. It has no unit, and it is never more than 1 (100%).",
   "Higher tier: lubrication, thermal insulation and a streamlined shape all reduce the energy that is wasted."
  ]
 },
 "p1-resources": {
  idea: "Energy resources are renewable or non-renewable. Each has advantages and disadvantages, such as cost, reliability and effects on the environment.",
  parts: [
   ["Non-renewable", "Fossil fuels (coal, oil and gas) and nuclear fuel will run out. Burning fossil fuels releases carbon dioxide, and coal and oil also release sulfur dioxide. Nuclear power does not release carbon dioxide, but it makes radioactive waste."],
   ["Renewable", "Renewable resources are replenished (replaced) as they are used, so they will not run out. They include the Sun (solar), wind, water waves, tides, hydroelectricity, geothermal energy, and biofuel. Most do not release carbon dioxide when they generate electricity. The photo below shows a wind farm at sea."],
   ["Reliability", "Some renewable resources depend on the weather or the time of day. Wind turbines work only when there is wind, and solar cells work only in daylight. Tides are predictable, so they are reliable. The graphs below compare the three. The photo shows solar panels."],
   ["Comparing", "When comparing, think about reliability, cost and how much pollution is caused. Also think about the effect on wildlife and the landscape, and how quickly the power can be turned on and off."]
  ],
  watch: "Do not say renewable resources have no environmental effects. For example, wind turbines can spoil views and harm birds.",
  take: [
   "Non-renewable resources, such as fossil fuels and nuclear fuel, will run out. Renewable resources will not.",
   "Burning fossil fuels releases carbon dioxide, which adds to global warming.",
   "Some renewable resources, such as wind and solar, are not always available, so they are less reliable."
  ]
 },
 "p2-static": {"idea":"Charging by friction is just electrons moving from one material to another.","parts":[["Charging by rubbing","When two insulating materials are rubbed together, electrons move from one to the other. The one that gains electrons becomes negatively charged. The one that loses them has an equal positive charge."],["Forces between charges","Two objects with the same type of charge repel each other. Opposite charges attract. These are non-contact forces."],["Fields and sparks","An electric field is the region around a charged object where another charged object feels a force. The force is bigger when they are closer. Around a charged sphere the field lines are radial: outwards from positive, inwards to negative. If the potential difference is large enough, charge jumps across the air as a spark."]],"watch":"Describe charging in terms of electrons moving, from which material to which.","take":["Friction moves electrons.","Like repel, unlike attract.","Fields are radial round a sphere; sparks when big enough."]},
 "p2-power": {
  idea: "Electrical appliances transfer energy. The power of an appliance is the energy that it transfers each second.",
  parts: [
   ["Energy transfers in appliances", "Appliances transfer energy from the mains or from a battery. An electric motor transfers energy to a kinetic store. A heating device, such as the toaster in the photo below, transfers energy to a thermal store. The amount of energy depends on the power of the appliance and on how long it is switched on for."],
   ["Power from potential difference and current", "The equation is: power = potential difference × current. In symbols, P = V I. Power is in watts (W), potential difference is in volts (V) and current is in amps (A). For example, a kettle has a potential difference of 230 V across it and a current of 10 A.\nP = V I\nP = 230 × 10\nP = 2300 W"],
   ["Power from current and resistance", "The equation is: power = current² × resistance. In symbols, P = I² R. For example, the current in a 5 Ω resistor is 2 A.\nP = I² R\nP = 2² × 5\nSquare the current first: P = 4 × 5 = 20 W"],
   ["Energy from power and time", "The equation is: energy transferred = power × time. In symbols, E = P t. Energy is in joules (J), power is in watts and time is in seconds. For example, a 2000 W kettle is switched on for 3 minutes.\nE = P t\nTime = 3 × 60 = 180 s\nE = 2000 × 180\nE = 360 000 J"],
   ["Energy from charge", "When charge flows in a circuit, energy is transferred. The equation is: energy transferred = charge flow × potential difference. In symbols, E = Q V. Charge is in coulombs (C). For example, a charge of 30 C flows through a potential difference of 12 V.\nE = Q V\nE = 30 × 12\nE = 360 J"]
  ],
  watch: "Change kilowatts to watts, and minutes to seconds, before you use an equation. For example, 2.2 kW = 2200 W and 2 minutes = 120 s.",
  take: [
   "power = potential difference × current (P = V I), and power = current² × resistance (P = I² R).",
   "energy transferred = power × time (E = P t), and energy transferred = charge flow × potential difference (E = Q V).",
   "An appliance transfers more energy if its power is greater, or if it is switched on for longer."
  ]
 },
 "p3-pressuregas": {"idea":"Squash a gas and its particles hit the walls more often.","parts":[["Pressure and volume","A gas can be compressed or expanded. If the volume is made smaller at constant temperature, the particles hit the walls more frequently, so the pressure goes up. The force of the pressure acts at right angles to the wall."],["The equation","For a fixed mass of gas at constant temperature, pV = constant. So halving the volume doubles the pressure. Use the same units on both sides: p₁V₁ = p₂V₂."],["Doing work on a gas (Higher)","Pumping transfers energy to the gas by doing work on it. Its internal energy rises, so its temperature can rise. A bicycle pump gets warm when used quickly."]],"watch":"Say 'more frequent collisions', not 'particles hit harder', for a volume change.","take":["Collisions cause pressure.","pV = constant at fixed temperature.","Higher: work raises internal energy."]},
 "p3-density": {
  idea: "Density is the mass of each unit of volume of a material. The particle model explains why a gas is much less dense than a solid or a liquid.",
  parts: [
   ["The equation", "density = mass ÷ volume. In symbols, ρ = m ÷ V. Mass is in kilograms (kg) and volume is in cubic metres (m³), so density is in kilograms per cubic metre (kg/m³). If the mass is in grams and the volume is in cm³, the density is in g/cm³."],
   ["Worked example", "A steel block has a mass of 390 g and a volume of 50 cm³.\ndensity = ⟦mass|volume⟧\ndensity = ⟦390|50⟧\ndensity = 7.8 g/cm³\nA larger block of the same steel has a larger mass, but it also has a larger volume. Its density is still 7.8 g/cm³, because density is a property of the material."],
   ["Finding mass or volume", "You can rearrange the equation. To find the mass, multiply the density by the volume. To find the volume, divide the mass by the density.\nmass = density × volume\nvolume = ⟦mass|density⟧"],
   ["Density and particles", "In a solid, the particles are close together in a regular pattern. In a liquid, they are close together but randomly arranged. In a gas, they are far apart. The diagram below shows the same volume of each. The gas has far fewer particles in this volume. So its mass is much smaller, and its density is much lower."],
   ["Measuring a regular solid or a liquid", "Use a balance to measure the mass. If the solid is regular, such as a cube, use a ruler to measure its length, width and height. Multiply them to find the volume. For a liquid, find the mass of an empty measuring cylinder. Pour in the liquid, read its volume and find the new mass. The mass of the liquid is the difference between the two masses."],
   ["Measuring an irregular solid", "You cannot find the volume of a stone with a ruler. Fill a displacement can with water up to the spout. Lower the stone into the water. The volume of water that is pushed out is equal to the volume of the stone. Collect this water and measure its volume in a measuring cylinder. A beaker is not accurate enough. The photos below show the method with a rubber stopper."]
  ],
  watch: "The water pushed out tells you the volume of the object, not its density. You also need its mass, so include a balance in your method.",
  take: [
   "density = mass ÷ volume. It is a property of the material, so it does not depend on the size of the object.",
   "A gas has a low density because its particles are far apart.",
   "Measure a regular solid with a ruler. For an irregular solid, measure the volume of water that it displaces."
  ]
 },
 "p3-states": {
  idea: "Heating or cooling a substance can change its state. The particles are arranged in a new way, but they are the same particles, so the mass does not change.",
  parts: [
   ["The names of the changes", "When a solid is heated, it can melt to make a liquid. When a liquid is heated, it can boil or evaporate to make a gas. Cooling has the opposite effect. A gas condenses to make a liquid, and a liquid freezes to make a solid. Some solids turn straight into a gas. This is called sublimating."],
   ["What the particles do", "In a solid, the particles vibrate about fixed positions in a regular pattern. When the solid melts, the regular pattern is lost. The particles are still close together, but they are randomly arranged and they can move past each other. When the liquid boils, the particles move far apart. They then move quickly in all directions."],
   ["Why the temperature stays the same", "At the melting point, the energy supplied is used to overcome the forces between the particles. It does not make the particles move faster. So the temperature stays the same until all of the solid has melted. The internal energy still increases, because energy is still being supplied. The same thing happens while a liquid boils."],
   ["Mass is conserved", "The number of particles does not change when a substance changes state, so the mass does not change. When 100 g of ice melts, it makes 100 g of water. If a dish of water is left in a warm room, the mass of the water in the dish decreases. The missing particles have not been destroyed. They are now a gas in the air."],
   ["A physical change", "Changes of state are physical changes. No new substance is made. If the change is reversed, the material gets its original properties back. The photo below shows water that has frozen. If it melts, it will be liquid water again. Burning is different. It is a chemical change, because it makes new substances."]
  ],
  watch: "If a question asks you to explain a change of state, do not only name the change. Write about how the particles are arranged, how they move and what happens to the forces between them.",
  take: [
   "Melting, boiling, evaporating and sublimating need energy to be supplied. Condensing and freezing release energy.",
   "While a pure substance melts or boils, its temperature stays the same.",
   "The number of particles stays the same, so mass is conserved. Changes of state are physical changes."
  ]
 },
 "p3-internal": {
  idea: "Internal energy is the total kinetic energy and potential energy of all the particles in a system. Heating a system increases its internal energy.",
  parts: [
   ["What internal energy is", "The particles in a system store energy. They have kinetic energy because they move. They have potential energy because of their positions and the forces between them. Internal energy is the total kinetic energy and potential energy of all the particles that make up the system."],
   ["What heating does", "Heating transfers energy to the particles, so the internal energy increases. This either raises the temperature or changes the state of the substance. The photo below shows ice in a warm room. Energy is being transferred to the ice, but the thermometer stays at 0 °C while the ice melts."],
   ["When the temperature rises", "The particles move faster, so their kinetic energy increases. The rise in temperature depends on three things: the mass that is heated, the type of material and the energy supplied. If two beakers of water are given the same amount of energy, the beaker with less water has the larger rise in temperature."],
   ["When the state changes", "The temperature stays the same, so the kinetic energy of the particles stays the same. The energy supplied overcomes the forces between the particles, so their potential energy increases. This means that the internal energy still increases. The graph below shows this for ice."],
   ["Calculating the energy", "The specific heat capacity of a substance is the energy needed to raise the temperature of 1 kg of the substance by 1 °C. Use this equation: change in thermal energy = mass × specific heat capacity × temperature change. In symbols, ΔE = m c Δθ. For example, 2 kg of water is heated from 20 °C to 60 °C. The specific heat capacity of water is 4200 J/kg °C. \nΔE = m c Δθ\nTemperature change = 60 − 20 = 40 °C\nΔE = 2 × 4200 × 40\nΔE = 336 000 J"]
  ],
  watch: "Temperature and internal energy are not the same thing. While ice melts, its temperature stays the same but its internal energy increases.",
  take: [
   "Internal energy is the total kinetic energy and potential energy of all the particles in a system.",
   "When the temperature rises, the kinetic energy of the particles increases. When the state changes, their potential energy changes.",
   "ΔE = m c Δθ gives the energy needed to change the temperature of a substance."
  ]
 },
 "p4-fission": {"idea":"Both release energy from the nucleus, in opposite ways.","parts":[["Fission","Fission is the splitting of a large, unstable nucleus such as uranium or plutonium. It usually happens after the nucleus absorbs a neutron. It gives two smaller nuclei of similar size, two or three neutrons, gamma rays and a lot of energy."],["Chain reactions","Each fission releases neutrons that can split more nuclei. In a reactor, control rods absorb some neutrons so the energy is released steadily. In a nuclear weapon the reaction is uncontrolled."],["Fusion","Fusion is the joining of two light nuclei, such as hydrogen, to make a heavier one. Some of the mass is converted into energy of radiation. Fusion powers the Sun. It needs very high temperatures and pressures."]],"watch":"Draw chain reactions with arrows showing neutrons.","take":["Fission: split, neutrons, energy.","Chain reaction, controlled or not.","Fusion: join, needs extreme conditions."]},
 "p4-background": {"idea":"Radiation is always around us, and it can be useful when the risk is weighed against the benefit.","parts":[["Background radiation","Background radiation comes from natural sources, such as rocks and cosmic rays from space, and from man-made sources, such as fallout from weapons testing and nuclear accidents. The dose depends on where you live and what job you do. 1000 millisieverts make 1 sievert."],["Half-life and hazard","A source with a short half-life gives out a lot of radiation quickly, but soon becomes less active. A source with a long half-life stays radioactive for many years, so it stays a hazard and is harder to store safely."],["Uses in medicine","A tracer is swallowed or injected and followed from outside, to study an organ. It needs gamma radiation, which leaves the body, and a short half-life. In radiotherapy, radiation controls or destroys unwanted tissue such as tumours. Doses are aimed carefully to spare healthy cells."]],"watch":"Weigh the benefit against the risk.","take":["Natural and man-made sources.","Half-life affects the hazard.","Tracers and radiotherapy."]},
 "p4-atom": {
  idea: "An atom has a tiny nucleus of protons and neutrons, with electrons around it in energy levels. Atoms of the same element can have different numbers of neutrons. These are isotopes.",
  parts: [
   ["Size and structure", "Atoms are very small, with a radius of about 0.1 nanometres (1 × 10⁻¹⁰ m). The nucleus is much smaller, with a radius less than 1/10 000 of the atom. Almost all of the mass of an atom is in the nucleus. The image below shows real atoms."],
   ["Particles", "Protons have a relative charge of +1 and a relative mass of 1. Neutrons have a charge of 0 and a relative mass of 1. Electrons have a charge of −1 and a very small mass. In an atom, the number of protons equals the number of electrons, so the atom has no overall charge. The diagram below shows a lithium atom."],
   ["Atomic number and mass number", "The atomic number is the number of protons. The mass number is the number of protons plus neutrons. Number of neutrons = mass number − atomic number."],
   ["Isotopes and ions", "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Electrons can be lost from the outer shell when an atom absorbs electromagnetic radiation. The atom then becomes a positive ion."]
  ],
  watch: "The number of protons decides the element. Isotopes have the same number of protons, not the same number of neutrons.",
  take: [
   "An atom has a small nucleus of protons and neutrons, with electrons around it. Most of the mass is in the nucleus.",
   "Atomic number is the number of protons. Mass number is protons plus neutrons.",
   "Isotopes have the same number of protons but different numbers of neutrons."
  ]
 },
 "p4-model": {
  idea: "The model of the atom changed as new evidence was found. The plum pudding model was replaced by the nuclear model after the alpha scattering experiment.",
  parts: [
   ["Early ideas", "Before the electron was discovered, atoms were thought to be tiny spheres that could not be divided."],
   ["Plum pudding model", "The discovery of the electron led to the plum pudding model. It said that the atom is a ball of positive charge with negative electrons embedded in it."],
   ["Alpha scattering", "In the alpha particle scattering experiment, most alpha particles went straight through a thin gold foil. A few were deflected and a very few bounced back. This showed that the mass of the atom is concentrated at the centre, in a small nucleus, and that the nucleus is positively charged. This nuclear model replaced the plum pudding model. The photo below shows evidence of alpha particles."],
   ["Later changes", "Niels Bohr suggested that electrons orbit the nucleus at specific distances. Later experiments showed that the nucleus contains protons. James Chadwick provided evidence for neutrons in the nucleus."],
   ["Why models change", "Scientists change a model when new evidence does not fit it. New models are tested by experiments."]
  ],
  watch: "Most alpha particles went straight through because the atom is mostly empty space. A few were deflected because they came near the small, positive nucleus.",
  take: [
   "The plum pudding model was a ball of positive charge with electrons embedded in it.",
   "The alpha scattering experiment showed a small, dense, positive nucleus, so the nuclear model replaced the plum pudding model.",
   "Bohr added electron orbits at specific distances, and Chadwick provided evidence for neutrons."
  ]
 },
 "p4-contam": {
  idea: "An object is irradiated when it is exposed to nuclear radiation from a source. It is contaminated when unwanted radioactive atoms are on it or inside it.",
  parts: [
   ["Irradiation", "Irradiation means exposing an object to nuclear radiation. The radioactive atoms stay in the source. The object does not become radioactive. For example, fruit can be irradiated with gamma rays to kill bacteria. The fruit is safe to eat, because no radioactive atoms get into it."],
   ["Contamination", "Radioactive contamination is the unwanted presence of materials containing radioactive atoms on or in other materials. These atoms keep decaying and emitting radiation. So the exposure goes on until the atoms have decayed or have been removed. The diagram below compares irradiation and contamination."],
   ["How the type of radiation matters", "Nuclear radiation can damage cells, and this increases the risk of cancer. Outside the body, alpha is the least dangerous, because it is stopped by the skin. Gamma can pass through the body, so it can reach the organs. Inside the body, alpha is the most dangerous. It is the most ionising, and nearby cells absorb its energy."],
   ["Lowering the risk", "Put a shield, such as a lead-lined box, around the source. Stay further away from the source, for example by using long tongs. Limit the time that the source is in use. These three precautions reduce irradiation. Gloves and protective clothing keep radioactive atoms off the skin, so they reduce the risk of contamination."],
   ["Checking the evidence", "Scientists study the effects of radiation on humans. They publish their findings so that other scientists can check them. This is called peer review. It matters because the findings are used to decide how much exposure is safe."]
  ],
  watch: "‘Dirty’ does not explain contamination. Write that radioactive atoms are on or in the object. Also remember that standing further from a source reduces the exposure, but does not stop it.",
  take: [
   "An irradiated object is exposed to radiation, but it does not become radioactive.",
   "A contaminated object has unwanted radioactive atoms on it or in it, so the exposure continues.",
   "To reduce exposure to a source, use a shield, stay further away and limit the time."
  ]
 },
 "p5-impulse": {"idea":"Stopping more slowly means being pushed less hard.","parts":[["Force and momentum","When a force acts on an object that is moving or able to move, its momentum changes. The force equals the change in momentum divided by the time taken: F = mΔv ÷ Δt."],["Safety features","In a crash the change in momentum is fixed by the mass and speed. An air bag or crumple zone makes the change take longer, so the rate of change, and the force, are smaller."],["Collision calculations","In a closed system total momentum before equals total momentum after. A 1000 kg car at 6 m/s that hits and sticks to a still 500 kg car: 6000 = 1500 v, so v = 4 m/s."]],"watch":"Give the three links: longer time, lower rate of change, smaller force.","take":["F = mΔv ÷ Δt.","More time, less force.","Momentum is conserved in collisions."]},
 "p5-stopgraphs": {"idea":"Stopping distance grows much faster than speed.","parts":[["Typical values","Typical emergency stopping distances are about 12 m at 20 mph, 23 m at 30 mph, 53 m at 50 mph and 96 m at 70 mph. 30 mph is about 13 m/s."],["Two parts","Thinking distance is speed × reaction time, so it is proportional to speed. Braking distance depends on kinetic energy, which depends on speed squared."],["Reading graphs","On a graph of distance against speed, thinking distance is a straight line through zero and braking distance is a curve that gets steeper. Add the two for stopping distance."]],"watch":"Quote units: metres and metres per second.","take":["Stopping = thinking + braking.","Know a sense of typical values.","Braking distance grows with speed squared."]},
 "p5-terminalgraphs": {"idea":"The shape of the graph tells the story of the forces.","parts":[["The first fall","At the start, weight is much bigger than air resistance, so the graph is steep. As speed rises, air resistance grows, the resultant force falls and the curve becomes less steep."],["Terminal velocity","When air resistance equals weight, the resultant force is zero, acceleration is zero and the graph is horizontal."],["Opening a parachute","Air resistance suddenly becomes much larger than weight, so the skydiver decelerates. As speed falls, air resistance falls until it equals weight again, at a lower terminal velocity."]],"watch":"The skydiver keeps moving down when decelerating.","take":["Gradient = acceleration.","Curve then flat.","Parachute: lower terminal velocity."]},
 "p5-atmosphere": {"idea":"We live at the bottom of an ocean of air, and its weight presses on us.","parts":[["The atmosphere","The atmosphere is thin compared with the size of the Earth. It becomes less dense as altitude increases, and there is no sharp edge."],["Where the pressure comes from","Air molecules move and collide with surfaces. Each collision gives a small force, and together they make atmospheric pressure, about 100 kPa at sea level."],["Height","At greater height there are fewer air molecules above a surface, so the weight of air above is smaller and the pressure is lower."]],"watch":"Link height to the weight of air above.","take":["Air thins with height.","Collisions make pressure.","Less air above: lower pressure."]},
 "p5-fluidpressure": {"idea":"A fluid pushes on everything in it, harder the deeper you go.","parts":[["Force and area","The pressure at the surface of a fluid is the force at right angles to the surface divided by the area: p = F ÷ A. The unit is the pascal, which is one newton per square metre."],["Depth and density (Higher)","Pressure due to a column of liquid is height × density × gravitational field strength. More depth means a taller, heavier column above, and a denser liquid weighs more."],["Upthrust (Higher)","The bottom of a submerged object is deeper than the top, so the pressure on it is larger. The resultant force upwards is the upthrust. An object floats when upthrust equals weight. An object denser than the fluid sinks."]],"watch":"Say 'greater pressure at greater depth' and why.","take":["p = F ÷ A.","Higher: p = hρg.","Higher: upthrust from the pressure difference."]},
 "p5-levers": {"idea":"Levers and gears change the size of a turning force.","parts":[["Levers","A lever turns about a pivot. If the effort is further from the pivot than the load, a small effort can balance a large load. The effort moves further than the load."],["Gear directions","Gears have teeth that mesh. When one turns clockwise, the gear it touches turns anticlockwise, because the teeth of the first gear push on the teeth of the second."],["Gear sizes","The force at the teeth is the same for both gears. A larger gear has its teeth further from its axle, so it has a larger moment, but it turns more slowly."]],"watch":"Explain using moment = force × distance.","take":["Levers: effort far from the pivot.","Gears reverse direction.","Bigger driven gear: more moment, less speed."]},
 "p5-moments": {"idea":"A moment is the turning effect of a force, and balance means the turning effects cancel.","parts":[["Turning effect","A force or a system of forces can cause an object to rotate. The size of the turning effect is the moment. Moment = force × perpendicular distance from the pivot, in newton-metres."],["Balance","If an object is balanced, the total clockwise moment about a pivot equals the total anticlockwise moment about the same pivot."],["Finding an unknown","Write clockwise moment = anticlockwise moment, fill in what you know and solve. A 300 N child 2 m from the pivot balances a 400 N child 1.5 m away: 300 × 2 = 400 × 1.5."]],"watch":"State the unit: Nm.","take":["M = Fd.","Perpendicular distance.","Balanced: clockwise equals anticlockwise."]},
 "p5-vectors": {
  idea: "A scalar has only size. A vector has size and direction. A force is a vector, and can be a contact force or a non-contact force.",
  parts: [
   ["Scalars and vectors", "Scalar quantities have only a size, such as speed, distance, mass and energy. Vector quantities have a size and a direction, such as velocity, displacement, force and acceleration. A vector is drawn as an arrow. The length shows the size and the direction of the arrow shows the direction."],
   ["Contact forces", "Contact forces happen when objects touch. Examples are friction, air resistance, tension and normal contact force. The photo below shows a tug of war team."],
   ["Non-contact forces", "Non-contact forces act without touching. Examples are gravity, magnetic force and electrostatic force."],
   ["Interactions", "A force is a push or pull that acts on an object because of an interaction with another object."]
  ],
  watch: "Speed is a scalar and velocity is a vector. Velocity needs a direction.",
  take: [
   "Scalars have size only. Vectors have size and direction.",
   "Contact forces need the objects to touch. Non-contact forces act at a distance.",
   "Forces are vectors, so they are drawn as arrows."
  ]
 },
 "p5-weight": {
  idea: "Weight is the force of gravity on an object. It depends on the mass and on the gravitational field strength.",
  parts: [
   ["Mass and weight", "Mass is the amount of matter in an object. It is measured in kilograms and does not change. Weight is a force, measured in newtons (N). It is the force of gravity on the object and it acts towards the centre of the Earth."],
   ["The equation", "weight = mass × gravitational field strength. In symbols, W = m g. On Earth, g is about 10 N/kg."],
   ["Worked example", "What is the weight of an 8 kg object on Earth?\nW = m g\nW = 8 × 10\nW = 80 N\nOn the Moon, g is smaller, so the weight is smaller but the mass is still 8 kg. The photo below shows an astronaut jumping on the Moon."],
   ["Measuring weight", "Weight is measured with a newtonmeter. Weight and mass are directly proportional."],
   ["Centre of mass", "The weight of an object acts as if it is all at one point, called the centre of mass."]
  ],
  watch: "Weight and mass are different. Mass is in kg and does not change with place. Weight is in newtons and does change.",
  take: [
   "Weight is the force of gravity on an object, in newtons. Mass is the amount of matter, in kilograms.",
   "weight = mass × gravitational field strength.",
   "Weight is directly proportional to mass."
  ]
 },
 "p5-resultant": {
  idea: "The resultant force is the single force that has the same effect as all the forces acting on an object. It decides how the object moves.",
  parts: [
   ["Adding forces", "If forces act in the same direction, add them. If forces act in opposite directions, subtract the smaller from the larger. The result is the resultant force."],
   ["Balanced and unbalanced", "If the resultant force is zero, the forces are balanced. If the resultant force is not zero, the forces are unbalanced, and the object's motion changes. The video below shows a Slinky let go from a balcony. At first the bottom of the Slinky stays where it is, because its weight acts down and the pull of the stretched coils above it acts up. These forces are balanced, so the resultant force on the bottom is zero and it does not move. It falls only when the coils above have collapsed down onto it. A hovering drone is another example. Its weight acts down and the upward force from its propellers acts up. While these forces are equal, the drone stays at the same height."],
   ["Worked example", "A car has a driving force of 800 N forward and a resistive force of 300 N backward. The resultant force is 800 − 300 = 500 N forward."],
   ["Work and moving objects", "A resultant force on an object in one direction can make it speed up in that direction. A resultant force in the opposite direction to its motion makes it slow down."]
  ],
  watch: "Give the direction as well as the size of the resultant force.",
  take: [
   "The resultant force is the single force that has the same effect as all the forces acting.",
   "For forces in a line, add forces in the same direction and subtract forces in opposite directions.",
   "A zero resultant force means the forces are balanced."
  ]
 },
 "p5-freebody": {
  idea: "A free body diagram shows all the forces on one object as arrows. This is Higher tier content for resolving a force into components.",
  parts: [
   ["Drawing the diagram", "Draw the object as a box or dot. Draw each force as an arrow starting from the object. Make longer arrows for bigger forces. Label each arrow, such as weight, normal contact force, drive and friction. Try it for the aircraft in the photo below."],
   ["Finding the resultant", "In a straight line, add and subtract the forces. If the forces are at an angle, you can draw a scale diagram to find the resultant force."],
   ["Higher tier: resolving a force", "This is Higher tier content. A single force can be resolved into two components at right angles to each other. The two components together have the same effect as the original force."],
   ["Higher tier: vector diagrams", "Use a vector diagram, drawn to scale, to find the resultant force when forces act at right angles. Draw the forces head to tail and measure the resultant."]
  ],
  watch: "Draw the arrow from the object, and make sure the arrow length matches the size of the force.",
  take: [
   "A free body diagram shows all the forces on one object as labelled arrows.",
   "Longer arrows show bigger forces.",
   "Higher tier: a force can be resolved into two components at right angles, and vector diagrams can find the resultant."
  ]
 },
 "p5-work": {
  idea: "Work is done when a force moves an object through a distance. Work done is the energy transferred.",
  parts: [
   ["The idea", "When a force makes an object move, energy is transferred. The work done is equal to the energy transferred."],
   ["The equation", "work done = force × distance moved along the line of action of the force. In symbols, W = F s. Work is in joules (J), force is in newtons (N) and distance is in metres (m). One joule is the work done when a force of one newton moves an object one metre."],
   ["Worked example", "A force of 30 N pushes a box 5 m. How much work is done?\nwork done = force × distance\nwork done = 30 × 5\nwork done = 150 J"],
   ["Friction", "When you do work against friction, the energy is transferred to the thermal store of the object and the surroundings. This is why surfaces get warm when they rub together. The photo below shows how hot brakes can get."]
  ],
  watch: "Use the distance moved in the direction of the force. If the object does not move, no work is done.",
  take: [
   "Work done is the energy transferred when a force moves an object.",
   "work done = force × distance moved along the line of action of the force.",
   "Work done against friction makes the object and surroundings warmer."
  ]
 },
 "p5-springs": {
  idea: "Stretching a spring needs a force. For a spring within its limit of proportionality, the extension is directly proportional to the force.",
  parts: [
   ["Elastic and inelastic", "An elastic object goes back to its original shape when the force is removed. If it is stretched too far, it does not go back to its original shape when the force is removed. This is inelastic deformation."],
   ["The equation", "force = spring constant × extension. In symbols, F = k e. Force is in newtons, extension is in metres and the spring constant is in N/m. A stiffer spring has a bigger spring constant."],
   ["Worked example", "A spring has a spring constant of 20 N/m. A force of 6 N is applied. What is its extension?\nF = k e\nRearrange: e = ⟦F|k⟧\ne = ⟦6|20⟧\ne = 0.3 m"],
   ["Limit of proportionality", "On a force–extension graph, the line is straight while the extension is directly proportional to the force. After the limit of proportionality, the graph curves."],
   ["Required practical", "Hang masses on a spring. Measure the extension for each weight and plot a graph of force against extension. The photographs show the apparatus, with the spring, pointer and rule (A), and a close view of masses hanging from the spring (B)."]
  ],
  watch: "Extension is the change in length, not the total length.",
  take: [
   "For a spring within its limit of proportionality, force = spring constant × extension.",
   "A straight line on a force–extension graph shows direct proportion.",
   "Extension is the new length minus the original length."
  ]
 },
 "p5-speed": {
  idea: "Speed is how fast something moves. Velocity is speed in a given direction. Displacement is distance in a straight line in a given direction.",
  parts: [
   ["Speed", "speed = ⟦distance|time⟧, using metres, seconds and metres per second. Typical speeds are walking about 1.5 m/s, running about 3 m/s, cycling about 6 m/s, a car about 25 m/s, and sound about 330 m/s."],
   ["Distance and displacement", "Distance is how far an object moves and is a scalar. Displacement includes the direction, so it is a vector. If you walk round a track and end where you started, your distance is large but your displacement is zero."],
   ["Velocity", "Velocity is speed in a given direction. Two objects can have the same speed but different velocities if they move in different directions, like the carousel horses in the photo below."],
   ["Distance–time graphs", "On a distance–time graph, a horizontal line means the object is stationary. A straight sloping line means constant speed. A steeper line means a faster speed. The gradient of the line is the speed."],
   ["Worked example", "A runner covers 200 m in 25 s. What is the average speed?\ndistance = speed × time\nRearrange: speed = ⟦distance|time⟧\nspeed = ⟦200|25⟧\nspeed = 8 m/s"],
   ["Values from a photo", "The photo below shows a path up a hill. The labels give the distance along the path. A walker has an average speed of 1.5 m/s. How long does it take to walk from the start to the end?\ns = v t\nspeed (v) = 1.5 m/s\ndistance (s) = end distance − start distance\ns = 450 − 0 = 450 m\nRearrange: t = ⟦s|v⟧\nt = ⟦450|1.5⟧\nt = 300 s\nThis is 5 minutes."]
  ],
  watch: "Speed is a scalar and velocity is a vector. A change of direction is a change of velocity, even at constant speed.",
  take: [
   "speed = ⟦distance|time⟧. Velocity is speed in a given direction.",
   "Distance is a scalar. Displacement is a vector.",
   "On a distance–time graph, the gradient is the speed."
  ]
 },
 "p5-accel": {
  idea: "Acceleration is the rate of change of velocity. A negative acceleration is a deceleration.",
  parts: [
   ["The equation", "acceleration = ⟦change in velocity|time taken⟧. In symbols, a = ⟦Δv|t⟧. Acceleration is in metres per second squared (m/s²). The photo below shows a rocket sled, which was built to give a person a very large acceleration."],
   ["Worked example", "A car speeds up from 5 m/s to 25 m/s in 4 s. What is its acceleration?\nacceleration = ⟦change in velocity|time taken⟧\nChange in velocity = 25 − 5 = 20 m/s\nacceleration = ⟦20|4⟧\nacceleration = 5 m/s²"],
   ["Slowing down", "When an object slows down, its final velocity is smaller than its starting velocity. So the change in velocity is negative, and the acceleration is negative. This is called deceleration. The video below shows a car decelerating."],
   ["Constant acceleration", "For an object with constant acceleration, final speed² − initial speed² = 2 × acceleration × distance. In symbols, v² − u² = 2 a s."],
   ["Velocity–time graphs", "On a velocity–time graph, the gradient is the acceleration. A horizontal line means constant velocity. A straight sloping line means constant acceleration."],
   ["Higher tier", "This is Higher tier content. The area under a velocity–time graph is the distance travelled. Also, you can measure the gradient of a curved graph with a tangent to find the acceleration at one moment."]
  ],
  watch: "Use change in velocity, which is final velocity minus starting velocity. A negative answer means slowing down.",
  take: [
   "acceleration = ⟦change in velocity|time taken⟧, in m/s².",
   "On a velocity–time graph, the gradient is the acceleration.",
   "Higher tier: the area under a velocity–time graph is the distance travelled."
  ]
 },
 "p5-terminal": {
  idea: "A falling object speeds up until air resistance equals its weight. Then the resultant force is zero and it falls at terminal velocity.",
  parts: [
   ["Starting to fall", "At first, the only big force is weight, so the object accelerates downwards at about 9.8 m/s²."],
   ["Air resistance increases", "As the object speeds up, the air resistance increases. So the resultant force gets smaller, and the acceleration gets smaller."],
   ["Terminal velocity", "Eventually, the air resistance equals the weight. The resultant force is zero, so the object stops accelerating and falls at a constant speed. This is terminal velocity. The photo below shows skydivers falling before their parachutes open."],
   ["Parachutes", "When a parachute opens, the air resistance becomes much bigger than the weight. The skydiver slows down. As the speed falls, so does air resistance, until the forces balance again at a smaller terminal velocity. The photo below shows a spacecraft under three parachutes."]
  ],
  watch: "At terminal velocity the object is still falling. It has stopped accelerating, not stopped moving.",
  take: [
   "A falling object speeds up because its weight is bigger than the air resistance.",
   "Air resistance rises with speed until it equals the weight. The resultant force is then zero and the speed is constant.",
   "A parachute increases air resistance, so the terminal velocity is smaller."
  ]
 },
 "p5-newton1": {
  idea: "Newton's first law says that an object stays at rest or keeps moving at a constant velocity unless a resultant force acts on it.",
  parts: [
   ["The law", "If the resultant force on an object is zero, a stationary object stays stationary. A moving object keeps moving at the same speed in a straight line. The photo below shows a stationary object."],
   ["Inertia", "This tendency to keep the same motion is called inertia. A bigger mass has more inertia, so it is harder to change its motion."],
   ["Everyday examples", "A car travelling at a steady speed has a driving force equal to the resistive forces. A passenger moves forward when the car brakes suddenly because their body tends to keep moving. The photo below shows this in a crash test."],
   ["Higher tier", "This is Higher tier content. Inertia is a measure of how difficult it is to change the velocity of an object. The mass of an object is a measure of its inertia."]
  ],
  watch: "A constant speed does not need a resultant force. A resultant force is needed to change the speed or direction.",
  take: [
   "With a zero resultant force, a stationary object stays still and a moving object keeps a constant velocity.",
   "Inertia is the tendency of an object to keep its motion.",
   "A force is needed to change speed or direction, not to keep moving."
  ]
 },
 "p5-newton": {
  idea: "Newton's second law says the acceleration of an object is proportional to the resultant force and inversely proportional to its mass.",
  parts: [
   ["The law", "A bigger resultant force gives a bigger acceleration. A bigger mass gives a smaller acceleration for the same force."],
   ["The equation", "resultant force = mass × acceleration. In symbols, F = m a. Force is in newtons, mass in kilograms and acceleration in m/s²."],
   ["Worked example", "A 1200 kg car has a resultant force of 2400 N. What is its acceleration?\nF = m a\nRearrange: a = ⟦F|m⟧\na = ⟦2400|1200⟧\na = 2 m/s²"],
   ["Rearranging", "Acceleration = ⟦force|mass⟧. Mass = ⟦force|acceleration⟧."],
   ["Why riders wear a helmet", "In a crash, a rider's head can hit the road and stop in a very short time. The padding inside a helmet squashes, so the head takes longer to stop. The change in velocity is the same but the time is longer, so the deceleration is smaller. F = m a, so the force on the head is smaller too."]
  ],
  watch: "Use the resultant force, not just one force.",
  take: [
   "resultant force = mass × acceleration.",
   "For the same force, a bigger mass has a smaller acceleration.",
   "For the same mass, a bigger force gives a bigger acceleration."
  ]
 },
 "p5-accelrp": {
  idea: "In the required practical, you investigate how the acceleration of an object depends on the resultant force and on its mass.",
  parts: [
   ["The set-up", "A trolley on a runway is pulled by a string over a pulley, with a hanging weight on the end. The weight on the string provides the force. A light gate or a ticker timer measures the acceleration."],
   ["Changing the force", "To investigate force, keep the mass of the whole system the same by moving masses from the trolley to the hanging weight. Measure the acceleration for each force."],
   ["Changing the mass", "To investigate mass, keep the force the same and add masses to the trolley. Measure the acceleration for each mass."],
   ["Results", "Acceleration is directly proportional to force when the mass is constant. Acceleration is inversely proportional to mass when the force is constant."],
   ["Improving accuracy", "Repeat the measurements and calculate a mean. Reduce friction by tilting the runway slightly. Use light gates instead of a stopwatch, so that reaction time does not affect the timing."]
  ],
  watch: "Only change one variable at a time, and keep the other the same.",
  take: [
   "Acceleration is directly proportional to the resultant force when mass is constant.",
   "Acceleration is inversely proportional to mass when the force is constant.",
   "Repeat the readings and use light gates to improve accuracy."
  ]
 },
 "p5-newton3": {
  idea: "Newton's third law says that when two objects interact, the forces they exert on each other are equal in size and opposite in direction.",
  parts: [
   ["The law", "Whenever two objects interact, the forces they exert on each other are equal and opposite."],
   ["Examples", "If you push a wall, the wall pushes back on you with the same size of force. A book on a table pushes down on the table, and the table pushes up on the book. The photo below shows another example: a rocket pushes gases down, and the gases push the rocket up."],
   ["Why objects still move", "The two forces act on different objects. This is why they do not cancel out. Forces cancel only when they act on the same object."],
   ["Pairs of forces", "Equal and opposite forces in a pair are the same type of force. For example, the Earth pulls on you with gravity, and you pull on the Earth with gravity."]
  ],
  watch: "A third-law pair acts on two different objects. Balanced forces act on the same object.",
  take: [
   "When two objects interact, they exert equal and opposite forces on each other.",
   "The forces in a pair act on different objects, so they do not cancel.",
   "The two forces in a pair are the same type, such as both gravity."
  ]
 },
 "p5-stopping": {
  idea: "The stopping distance is the thinking distance plus the braking distance. Many factors can make it longer.",
  parts: [
   ["Two parts", "Stopping distance = thinking distance + braking distance. The thinking distance is how far the car travels while the driver reacts. The braking distance is how far it travels while the brakes slow it down."],
   ["Thinking distance", "Thinking distance depends on the speed and on the reaction time. A typical reaction time is 0.2 to 0.9 seconds. It is longer if the driver is tired, has taken drugs or alcohol, or is distracted."],
   ["Measuring reaction time", "You can measure reaction time with the ruler drop test. A person catches a ruler dropped by someone else. The shorter the distance the ruler falls, the faster the reaction time."],
   ["Speed", "At a higher speed, a car travels further in the same reaction time, so the thinking distance is greater. Snow and ice also make stopping harder, because there is less friction between the tyres and the road. The video shows snow settling on a road at dusk."]
  ],
  watch: "Reaction time changes the thinking distance, not the braking distance.",
  take: [
   "Stopping distance = thinking distance + braking distance.",
   "Tiredness, drugs, alcohol and distractions increase reaction time and so the thinking distance.",
   "A higher speed makes the thinking distance bigger."
  ]
 },
 "p5-braking": {
  idea: "Braking distance depends on speed, the condition of the brakes and tyres, and the road surface. Braking transfers kinetic energy to thermal energy.",
  parts: [
   ["Braking distance", "When the brakes are applied, a force is applied to the wheels. Friction between the brakes and wheels transfers kinetic energy to the thermal store of the brakes. The temperature of the brakes rises."],
   ["Factors", "The braking distance is longer if the car is going faster or if the brakes or tyres are worn. It is also longer if the road is wet or icy, because there is less friction. The first photo shows a parked motorbike on a snowy street. The rider had to stop because the ice made the road too slippery to ride on. The second photo shows tyre tracks on a snowy drive. A car with a greater mass also needs a larger braking force."],
   ["Large decelerations", "A large braking force produces a large deceleration. This can cause brakes to overheat and the car to skid. It can also be dangerous for the people in the car."],
   ["Speed", "If the speed doubles, the braking distance is about four times bigger, because kinetic energy depends on speed squared."],
   ["Higher tier", "This is Higher tier content. You can estimate the forces involved in the deceleration of road vehicles in typical situations."]
  ],
  watch: "Braking distance is not the same as stopping distance. It does not include the reaction time.",
  take: [
   "Braking transfers kinetic energy to thermal energy in the brakes by friction.",
   "Braking distance increases with speed, worn brakes or tyres, and wet or icy roads.",
   "Doubling the speed makes the braking distance about four times bigger."
  ]
 },
 "p5-momentum": {
  idea: "This is Higher tier content. Momentum is mass × velocity. In a closed system the total momentum before an event equals the total momentum after it.",
  parts: [
   ["What momentum is", "This is Higher tier content. Momentum is a property of moving objects. momentum = mass × velocity. In symbols, p = m v. It is measured in kilogram metres per second (kg m/s). Momentum is a vector, so it has a direction."],
   ["Worked example", "A 5 kg trolley moves at 2 m/s. What is its momentum?\nmomentum = mass × velocity\nmomentum = 5 × 2\nmomentum = 10 kg m/s"],
   ["Conservation", "In a closed system, the total momentum before an event is equal to the total momentum after the event. This is called conservation of momentum. The photo below shows an example."],
   ["Collisions", "A 2 kg trolley moving at 6 m/s hits a stationary 1 kg trolley and they stick together. What is their velocity?\np = m v\nMomentum before = 2 × 6 = 12 kg m/s\nMomentum is conserved, so momentum after = 12 kg m/s\nRearrange: v = ⟦p|m⟧\nThe combined mass is 3 kg, so v = ⟦12|3⟧\nv = 4 m/s"]
  ],
  watch: "Momentum has a direction. Choose one direction as positive, and give the other direction a negative sign.",
  take: [
   "Higher tier: momentum = mass × velocity, in kg m/s.",
   "In a closed system, total momentum before an event equals total momentum after.",
   "Momentum is a vector, so direction matters."
  ]
 },
 "p2-current": {
  idea: "An electric current is a flow of electrical charge around a closed circuit.",
  parts: [
   ["What a circuit needs", "Charge flows only in a closed circuit. A closed circuit is a complete loop with no gaps. The circuit must also include a source of potential difference, such as a cell or a battery. A battery is two or more cells that are joined together."],
   ["What current is", "An electric current is a flow of electrical charge. The size of the current is the rate of flow of charge. This is the charge that passes a point each second. Current is measured in amps (A). Charge is measured in coulombs (C)."],
   ["The equation for charge flow", "The equation is: charge flow = current × time. In symbols, Q = I t. Charge flow is in coulombs (C), current is in amps (A) and time is in seconds (s). For example, a current of 2 A flows for 30 s.\nQ = I t\nQ = 2 × 30\nQ = 60 C"],
   ["Measuring current", "An ammeter measures current. Connect it in series, so that all of the current flows through it. In the photo below, the ammeter is in the same loop as the lamp. The voltmeter is different. It measures potential difference, so it is connected across the lamp."],
   ["The same all the way round", "In a single closed loop, the current is the same at every point. The lamp does not use up the charge. So an ammeter before the lamp and an ammeter after the lamp have the same reading. The diagram below shows this."]
  ],
  watch: "Current is not used up by a component. The component transfers energy, but the charge flows on around the circuit. Also check the time before you use Q = I t. Change minutes to seconds.",
  take: [
   "Electric current is the rate of flow of electrical charge. It needs a closed circuit and a source of potential difference.",
   "charge flow = current × time (Q = I t). The time must be in seconds.",
   "In a single closed loop, the current is the same at every point."
  ]
 },
 "p1-stores": {
  idea: "Energy is stored in different ways. When a system changes, energy is transferred from one store to another.",
  parts: [
   ["Systems and energy stores", "A system is an object or a group of objects. A moving object has energy in its kinetic store. A raised object has energy in its gravitational potential store. A stretched spring has energy in its elastic potential store. A hot object has energy in its thermal store. Fuels, food and batteries have energy in their chemical store."],
   ["Three ways to transfer energy", "Energy can be transferred by heating, such as when a flame warms a pan. It can be transferred by a force that does work, such as when you push a trolley. It can also be transferred by a current that does work, such as when a motor is switched on."],
   ["Up and down", "When you throw a ball up, energy is transferred from its kinetic store to its gravitational potential store. The ball slows down as it rises. When it falls, energy is transferred back to its kinetic store, and it speeds up. The diagram below shows this."],
   ["Slowing down", "When a car brakes, the friction force between the brakes and the wheels does work. Energy is transferred from the kinetic store of the car to the thermal store of the brakes. Then the surroundings get warmer too. The photo below shows brakes that are hot enough to glow."],
   ["Boiling water", "A kettle transfers energy in two steps. The current does work, and energy is transferred to the thermal store of the heating element. Then energy is transferred by heating to the thermal store of the water, so the water gets hotter."]
  ],
  watch: "Do not write that ‘electrical energy turns into heat energy’. Name the store at the start and the store at the end. Then say how the energy was transferred: by heating, by a force or by a current.",
  take: [
   "The main energy stores are kinetic, gravitational potential, elastic potential, thermal and chemical. There are also magnetic, electrostatic and nuclear stores.",
   "Energy is transferred by heating, by a force that does work, or by a current that does work.",
   "To describe a change, name the store that loses energy and the store that gains it."
  ]
 },
 "p2-resistance": {
  idea: "The current in a component depends on the potential difference across it and on its resistance.",
  parts: [
   ["What resistance does", "A potential difference across a component makes charge flow through it. Resistance opposes the flow of charge. For the same potential difference, a greater resistance gives a smaller current. Potential difference is measured in volts (V). Resistance is measured in ohms (Ω)."],
   ["The equation", "potential difference = current × resistance. In symbols, V = I R. For example, the potential difference across a resistor is 6 V and the current is 300 mA. What is its resistance?\nV = I R\nRearrange: R = ⟦V|I⟧\nCurrent = ⟦300|1000⟧ = 0.3 A\nR = ⟦6|0.3⟧\nR = 20 Ω"],
   ["Using a voltmeter", "A voltmeter measures potential difference. Connect it in parallel with the component, which means across it. An ammeter is different. It is connected in series with the component. The diagram below shows both meters."],
   ["The length of a wire", "In the required practical, you find how the length of a wire affects its resistance. Connect the wire in a circuit with an ammeter and a voltmeter. Move a crocodile clip to change the length. For each length, record the current and the potential difference, and calculate the resistance."],
   ["Results and accuracy", "The resistance of the wire is directly proportional to its length. So if the length doubles, the resistance doubles. A current heats the wire, and this changes its resistance. So use a small current, and switch off the circuit between readings. This keeps the temperature of the wire constant. The graph below shows some results."]
  ],
  watch: "A voltmeter goes in parallel and an ammeter goes in series. Also check the unit of current. Change milliamps to amps before you use V = I R: 480 mA is 0.48 A.",
  take: [
   "potential difference = current × resistance (V = I R)",
   "A voltmeter is connected in parallel with a component. An ammeter is connected in series.",
   "The resistance of a wire is directly proportional to its length, at a constant temperature."
  ]
 },
 "p2-components": {
  idea: "A graph of current against potential difference shows how the resistance of a component behaves.",
  parts: [
   ["A resistor at constant temperature", "For a resistor at a constant temperature, the current is directly proportional to the potential difference. The graph is a straight line through the origin. The resistance stays constant. A component like this is called an ohmic conductor."],
   ["A filament lamp", "A current heats the filament of a lamp. As the temperature of the filament increases, its resistance increases. So the graph is a curve. It gets less steep as the potential difference increases. The graphs below compare a resistor, a filament lamp and a diode."],
   ["A diode", "In a diode, the current flows in one direction only. The diode has a very high resistance in the reverse direction. So the graph is flat at zero on one side, and it rises steeply on the other side."],
   ["A thermistor", "The resistance of a thermistor decreases as the temperature increases. So the current in it increases when it gets warmer. A thermistor is used in a thermostat, which can switch a heater on or off."],
   ["A light-dependent resistor", "The resistance of a light-dependent resistor (LDR) decreases as the light intensity increases. In the dark, its resistance is high. An LDR is used to switch lights on when it gets dark. The graphs below show a thermistor and an LDR."]
  ],
  watch: "For a filament lamp, say that the temperature increases, so the resistance increases. Do not write only that the lamp ‘gets hot’. And write ‘light intensity’, not ‘the amount of light’.",
  take: [
   "Ohmic conductor: current is directly proportional to potential difference, so the resistance is constant.",
   "Filament lamp: the resistance increases as the temperature increases. Diode: current flows in one direction only.",
   "Thermistor: resistance decreases as temperature increases. LDR: resistance decreases as light intensity increases."
  ]
 },
 "p2-series": {
  idea: "Components can be connected in series, in one loop, or in parallel, on separate branches.",
  parts: [
   ["Series circuits", "In a series circuit, the components are in one loop. The current is the same in every component. The potential difference of the supply is shared between the components. For example, a 12 V battery is connected to two lamps. If there is 4 V across one lamp, there is 8 V across the other."],
   ["Resistance in series", "The total resistance of components in series is the sum of their resistances. The equation is R total = R₁ + R₂. For example, a 4 Ω resistor and a 6 Ω resistor in series have a total resistance of 10 Ω."],
   ["Parallel circuits", "In a parallel circuit, the components are on separate branches. The potential difference across each branch is the same. The total current from the supply is the sum of the currents in the branches. The diagram below compares the two types of circuit. The photo shows an extension lead, which is a parallel circuit that many people use."],
   ["Resistance in parallel", "When you add a resistor in parallel, the total resistance decreases. The total resistance of two resistors in parallel is less than the resistance of the smaller resistor. This is because there is another path for the current. The diagram below shows the same two resistors connected in both ways."],
   ["Why resistance changes", "In series, the current has to pass through every resistor, one after the other. So each resistor adds to the total resistance. In parallel, each new branch gives the charge another path. So more current can flow for the same potential difference."]
  ],
  watch: "Do not add the resistances of resistors in parallel. The total is less than the smallest one. You do not need to calculate it.",
  take: [
   "Series: the current is the same in each component, and the potential difference is shared. R total = R₁ + R₂",
   "Parallel: the potential difference across each branch is the same, and the currents in the branches add up.",
   "Adding a resistor in series increases the total resistance. Adding one in parallel decreases it."
  ]
 },
 "p4-decay": {
  idea: "Some atomic nuclei are unstable. They give out radiation as they change to become more stable.",
  parts: [
   ["Unstable nuclei", "Some atomic nuclei are unstable. An unstable nucleus gives out radiation as it changes to become more stable. This is called radioactive decay. It is a random process. This means that you cannot predict which nucleus will decay next, or when it will decay."],
   ["Activity and count rate", "Activity is the rate at which a source of unstable nuclei decays. It is measured in becquerels (Bq). One becquerel is one decay each second. Count rate is the number of decays that a detector records each second. A Geiger–Müller tube is one type of detector. The photo below shows one in use."],
   ["Three types of radiation", "An alpha particle (α) is two protons and two neutrons. It is the same as a helium nucleus. A beta particle (β) is a high-speed electron. It is ejected from the nucleus when a neutron turns into a proton. A gamma ray (γ) is electromagnetic radiation from the nucleus. A nucleus can also emit a neutron (n)."],
   ["Penetrating power", "Alpha particles are absorbed by a sheet of paper, or by a few centimetres of air. Beta particles are absorbed by a thin sheet of aluminium. Gamma rays pass through both. Thick lead or thick concrete is needed to reduce them. The diagram below shows this."],
   ["Ionising power", "Radiation can ionise atoms, which means that it can knock electrons out of them. Alpha particles are the most ionising. Gamma rays are the least ionising. Alpha has the shortest range in air, and gamma has the longest."]
  ],
  watch: "A beta particle is an electron, but it does not come from the shells. It comes from the nucleus, when a neutron turns into a proton.",
  take: [
   "Radioactive decay is random. Activity is the rate of decay, in becquerels (Bq).",
   "Alpha: a helium nucleus. Beta: a high-speed electron from the nucleus. Gamma: an electromagnetic wave.",
   "Alpha is the most ionising and the least penetrating. Gamma is the least ionising and the most penetrating."
  ]
 },
 "p4-equations": {
  idea: "A nuclear equation shows how a nucleus changes when it emits radiation.",
  parts: [
   ["Nuclear symbols", "A nucleus is written with two numbers. The top number is the mass number. The bottom number is the atomic number. For example, carbon-14 has a mass number of 14 and an atomic number of 6. The photo below shows another example, americium-241."],
   ["Alpha and beta particles", "An alpha particle is a helium nucleus. Its mass number is 4 and its atomic number is 2. A beta particle is an electron. Its mass number is 0, and it is given the number −1 in place of an atomic number."],
   ["Alpha decay", "When a nucleus emits an alpha particle, its mass number decreases by 4 and its atomic number decreases by 2. For example, radon-219 has an atomic number of 86. It decays to polonium-215, which has an atomic number of 84. The diagram below shows this equation."],
   ["Beta decay", "When a nucleus emits a beta particle, a neutron turns into a proton. So the atomic number increases by 1. The mass number does not change. For example, carbon-14 has an atomic number of 6. It decays to nitrogen-14, which has an atomic number of 7."],
   ["Gamma rays and balancing", "When a nucleus emits a gamma ray, its mass number and its atomic number do not change. Every nuclear equation must balance. The mass numbers have the same total on both sides. So do the atomic numbers."]
  ],
  watch: "In beta decay, the atomic number goes up by 1. It does not go down. A neutron turns into a proton, so there is one more proton.",
  take: [
   "Alpha decay: the mass number decreases by 4 and the atomic number decreases by 2.",
   "Beta decay: the mass number stays the same and the atomic number increases by 1.",
   "In a nuclear equation, the mass numbers and the atomic numbers balance on both sides."
  ]
 },
 "p5-dtgraph": {
  idea: "A distance–time graph shows how far an object has travelled at each time. Its gradient is the speed.",
  parts: [
   ["Reading the graph", "On a distance–time graph, time is on the horizontal axis and distance is on the vertical axis. The line shows how far the object has travelled at each time. The graph below shows a journey in three parts."],
   ["What the line shows", "A straight line that slopes up shows a constant speed. A steeper line shows a faster speed. A horizontal line shows that the object is stationary, because the distance does not change."],
   ["Calculating speed", "The speed is the gradient of the line. For example, an object travels 40 m in the first 10 s.\nspeed = ⟦change in distance|change in time⟧\nspeed = ⟦40|10⟧\nspeed = 4 m/s"],
   ["Average speed", "The average speed is for a whole journey. Include the time when the object was stationary. For example, an object travels 60 m in 30 s.\naverage speed = ⟦total distance|total time⟧\naverage speed = ⟦60|30⟧\naverage speed = 2 m/s\nThe photo below shows the dashboard of a car that is stationary."],
   ["Higher tier: curves", "If the line is a curve, the speed is changing. A curve that gets steeper shows that the object is accelerating. To find the speed at one time, draw a tangent to the curve at that time. Then calculate the gradient of the tangent."]
  ],
  watch: "A horizontal line means that the object is not moving. It does not mean a constant speed. And use the change in distance, not just the reading at the end of the section.",
  take: [
   "The gradient of a distance–time graph is the speed. A steeper line means a faster speed.",
   "A horizontal line means that the object is stationary.",
   "Higher tier: for a curve, the speed is the gradient of the tangent."
  ]
 },
 "p5-vtgraph": {
  idea: "A velocity–time graph shows how the velocity of an object changes with time. Its gradient is the acceleration.",
  parts: [
   ["Reading the graph", "On a velocity–time graph, time is on the horizontal axis and velocity is on the vertical axis. The line shows the velocity of the object at each time. The graph below shows a journey in three parts."],
   ["What the line shows", "A line that slopes up shows that the object is accelerating. A line that slopes down shows that it is decelerating. A horizontal line shows a constant velocity. The object is still moving. The photo below shows the speed of a car at one moment."],
   ["Calculating acceleration", "The acceleration is the gradient of the line. For example, the velocity increases from 0 m/s to 8 m/s in 4 s.\nacceleration = ⟦change in velocity|time taken⟧\nacceleration = ⟦8 − 0|4⟧\nacceleration = 2 m/s²"],
   ["Deceleration", "If the velocity decreases, the change in velocity is negative. For example, the velocity falls from 8 m/s to 0 m/s in 2 s.\nacceleration = ⟦change in velocity|time taken⟧\nacceleration = ⟦0 − 8|2⟧\nacceleration = −4 m/s²\nSo the deceleration is 4 m/s²."],
   ["Higher tier: distance travelled", "The area under a velocity–time graph is the distance travelled. Split the area into rectangles and triangles. A rectangle is base × height. A triangle is ½ × base × height. For example, a triangle with a base of 4 s and a height of 8 m/s.\ndistance = ½ × base × height\ndistance = 0.5 × 4 × 8\ndistance = 16 m"]
  ],
  watch: "On a velocity–time graph, a horizontal line means a constant velocity. It does not mean that the object has stopped. Check which type of graph you have been given.",
  take: [
   "The gradient of a velocity–time graph is the acceleration.",
   "A horizontal line means a constant velocity. A line that slopes down means deceleration.",
   "Higher tier: the area under the graph is the distance travelled."
  ]
 },
 "p4-halflife": {
  idea: "The half-life of a radioactive isotope is the time taken for half of its nuclei to decay.",
  parts: [
   ["Random but predictable", "Radioactive decay is random. You cannot say when one nucleus will decay. But a sample contains a very large number of nuclei. So the pattern for the whole sample can be predicted."],
   ["What half-life means", "The half-life of a radioactive isotope is the time it takes for the number of nuclei of the isotope in a sample to halve. It is also the time it takes for the count rate, or the activity, to fall to half of its starting value. The photo below shows one place where half-life matters."],
   ["Half-life from a graph", "Read the count rate at the start. Halve it. Find this value on the vertical axis. Go across to the curve, and then down to the time axis. This time is the half-life. The graph below shows an example."],
   ["Counting half-lives", "After one half-life, half of the nuclei are left. After two half-lives, a quarter are left. For example, a source has an activity of 800 Bq and a half-life of 2 days. After 2 days, the activity is 400 Bq. After 4 days, it is 200 Bq. After 6 days, it is 100 Bq."],
   ["Higher tier: the decline as a ratio", "After three half-lives, the activity is ½ × ½ × ½ = ⅛ of its starting value. You can write this net decline as a ratio. The activity at the end and the activity at the start are in the ratio 1 : 8."]
  ],
  watch: "After two half-lives, a quarter is left. It is not zero. The activity halves each time, so it never falls by the same number twice.",
  take: [
   "Half-life is the time for the number of nuclei of the isotope, or the count rate, to halve.",
   "On a graph, halve the starting count rate and read the time from the curve.",
   "After one half-life, ½ is left. After two, ¼. After three, ⅛."
  ]
 },
 "p1-conserve": {
  idea: "Energy cannot be created or destroyed. It can only be transferred, stored or dissipated.",
  parts: [
   ["Energy is conserved", "Energy can be transferred usefully, stored or dissipated. It cannot be created or destroyed. So in a closed system, the total energy does not change. A closed system is one that no energy enters or leaves."],
   ["Dissipated energy", "Whenever a system changes, some energy is dissipated. Dissipated means spread out into energy stores where it is less useful. Usually it heats the surroundings. This is often called wasted energy. The energy still exists, but it is hard to use."],
   ["Useful and wasted energy", "The energy supplied equals the useful energy plus the wasted energy. For example, a motor is supplied with 100 J. It transfers 70 J usefully. So the wasted energy is 100 − 70 = 30 J. The diagram below shows this."],
   ["Reducing unwanted transfers", "Friction between moving parts heats them, and this wastes energy. Lubrication, such as oil, reduces the friction. So less energy is transferred to the thermal store of the surroundings. Thermal insulation reduces the rate at which energy is transferred by heating. The photo below shows moving parts that need oil."],
   ["Thermal conductivity", "A material with a higher thermal conductivity transfers energy by conduction at a higher rate. So a building cools down more slowly if its walls are thick and have a low thermal conductivity."]
  ],
  watch: "Do not write that energy is lost or used up. Write that it is dissipated to the surroundings, or transferred to the thermal store of the surroundings.",
  take: [
   "Energy can be transferred, stored or dissipated, but it cannot be created or destroyed.",
   "Wasted energy is dissipated to the thermal store of the surroundings.",
   "Lubrication and thermal insulation reduce unwanted energy transfers."
  ]
 },
 "p1-power": {
  idea: "Power is the rate at which energy is transferred.",
  parts: [
   ["What power is", "Power is the rate at which energy is transferred. It is also the rate at which work is done. A more powerful device transfers the same energy in less time."],
   ["The unit of power", "Power is measured in watts (W). A power of 1 watt is an energy transfer of 1 joule per second. So a 40 W lamp transfers 40 J every second. 1 kW is 1000 W. The photo below shows the marking on another lamp."],
   ["Calculating power", "power = energy transferred ÷ time, or P = E ÷ t. Also power = work done ÷ time, or P = W ÷ t. Both equations are on the equation sheet. For example, a motor transfers 1200 J in 60 s.\nP = ⟦E|t⟧\nP = ⟦1200|60⟧\nP = 20 W"],
   ["Comparing two motors", "Two motors lift the same load to the same height. So they do the same work. The motor that takes less time has the greater power. The bar chart below shows two motors that each do 1000 J of work."],
   ["Calculating the energy", "You can also find the energy transferred. For example, a 2000 W kettle is switched on for 90 s. The time must be in seconds.\nP = ⟦E|t⟧\nRearrange: E = P t\nE = 2000 × 90\nE = 180 000 J"],
   ["Power to climb", "The photo below shows a bay. The labels give two heights above sea level. A walker of mass 50 kg climbs from the beach to the cliff-top path in 500 s. What is the useful power of the walker?\nEp = m g h\nmass (m) = 50 kg\ngravitational field strength (g) = 10 N/kg\nheight gained (h) = end height − start height\nh = 90 − 5 = 85 m\nEp = 50 × 10 × 85 = 42 500 J\nP = ⟦E|t⟧\nP = ⟦42 500|500⟧\nP = 85 W"]
  ],
  watch: "Change minutes to seconds, and kilowatts to watts, before you calculate. A motor with more power does not do more work. It does the work in less time.",
  take: [
   "Power is the rate at which energy is transferred, or the rate at which work is done.",
   "P = E ÷ t and P = W ÷ t",
   "1 watt is 1 joule per second."
  ]
 },
 "p2-mains": {
  idea: "UK mains electricity is an alternating supply of about 230 V at 50 Hz.",
  parts: [
   ["Direct and alternating", "A cell gives a direct potential difference (dc). It stays in one direction. Mains electricity gives an alternating potential difference (ac). It keeps changing direction. The graphs below show both."],
   ["The UK mains supply", "Mains electricity in the UK is an ac supply. It has a frequency of 50 Hz and a potential difference of about 230 V. A frequency of 50 Hz means 50 cycles every second."],
   ["Three-core cable", "Most appliances are connected to the mains by three-core cable. It has three wires. The live wire is brown. The neutral wire is blue. The earth wire has green and yellow stripes. The diagram below shows them. The photo shows them inside a plug."],
   ["The job of each wire", "The live wire carries the alternating potential difference from the supply. The neutral wire completes the circuit. The earth wire is a safety wire. It stops the appliance becoming live. It carries a current only if there is a fault."],
   ["Why the live wire is dangerous", "The live wire is at about 230 V. The neutral wire and the earth wire are at, or close to, 0 V. If you touch the live wire, there is a large potential difference between the wire and the earth. So a current passes through your body to the earth. The live wire is dangerous even when a switch in the circuit is open."]
  ],
  watch: "Do not write that the earth wire carries the current to the appliance. It carries a current only when there is a fault.",
  take: [
   "UK mains is ac, at about 230 V and 50 Hz.",
   "Live is brown, neutral is blue, earth is green and yellow stripes.",
   "The earth wire is a safety wire. It carries a current only if there is a fault."
  ]
 },
 "p2-grid": {
  idea: "The National Grid uses a very high potential difference so that less energy is wasted in the cables.",
  parts: [
   ["What the National Grid is", "The National Grid is a system of cables and transformers. It links power stations to consumers, such as homes and factories. The flow chart below shows the parts in order."],
   ["Step-up transformers", "A step-up transformer increases the potential difference. Step-up transformers are used between the power station and the transmission cables. So the potential difference in the cables is very high."],
   ["Why the current is low", "power = potential difference × current. For the same power, a higher potential difference means a lower current. So the current in the transmission cables is low."],
   ["Less energy is wasted", "A current heats the cable it flows through. A lower current heats the cables less. So less energy is dissipated to the surroundings. This makes the National Grid an efficient way to transfer energy. The photo below shows some of the cables."],
   ["Step-down transformers", "A very high potential difference is dangerous in a home. A step-down transformer decreases the potential difference. Step-down transformers are used between the transmission cables and the consumers. They decrease the potential difference to a much lower and safer value. The photo below shows a transformer."]
  ],
  watch: "Do not write that a high potential difference makes the electricity travel faster. Write that the current is lower, so less energy is wasted in heating the cables.",
  take: [
   "The National Grid is a system of cables and transformers that links power stations to consumers.",
   "Step-up transformers increase the potential difference. Step-down transformers decrease it.",
   "A high potential difference means a low current, so less energy is wasted in heating the cables."
  ]
 },
 "p3-latent": {
  idea: "During a change of state, the energy supplied changes the state and the temperature stays the same.",
  parts: [
   ["Flat parts of a heating graph", "Heat a solid at a steady rate and plot its temperature against time. The graph below shows the result. The line rises, then goes flat, then rises again. On each flat part, the substance is changing state. The temperature does not change."],
   ["Where the energy goes", "During a change of state, energy is still supplied. The energy changes the internal energy of the substance, but not its temperature. It increases the potential energy of the particles as they move apart. Their kinetic energy does not change. The photo below shows water as it changes state."],
   ["What specific latent heat means", "The specific latent heat of a substance is the energy needed to change the state of 1 kg of the substance with no change in temperature. Its unit is J/kg."],
   ["Fusion and vaporisation", "The specific latent heat of fusion is for the change between solid and liquid. The specific latent heat of vaporisation is for the change between liquid and vapour."],
   ["Calculating the energy", "energy for a change of state = mass × specific latent heat, or E = m L. This equation is on the equation sheet. For example, the specific latent heat of fusion of ice is 334 000 J/kg. How much energy melts 2 kg of ice? The mass must be in kilograms.\nE = m L\nE = 2 × 334 000\nE = 668 000 J"]
  ],
  watch: "Do not use specific heat capacity for a change of state. Specific heat capacity is for a change in temperature. Specific latent heat is for a change of state.",
  take: [
   "During a change of state, the temperature stays the same.",
   "Specific latent heat is the energy needed to change the state of 1 kg with no change in temperature.",
   "E = m L"
  ]
 },
 "p3-gas": {
  idea: "Gas pressure is caused by molecules colliding with the walls of the container.",
  parts: [
   ["How gas molecules move", "The molecules of a gas are in constant random motion. They move in all directions and at a range of speeds. They collide with each other and with the walls of the container."],
   ["Temperature and kinetic energy", "The temperature of a gas is related to the average kinetic energy of its molecules. At a higher temperature, the average kinetic energy is greater. So the molecules move faster."],
   ["What causes the pressure", "Each time a molecule collides with a wall, it exerts a force on the wall. The force from all of the collisions, on each square metre of wall, is the pressure of the gas."],
   ["Heating a gas at constant volume", "Heat a gas in a sealed container that cannot change its volume. The molecules move faster. So they collide with the walls more often, and with more force. So the pressure increases. The diagram below shows the molecules of a cooler gas and a hotter gas. The photo shows a warning on a spray can."],
   ["Cooling a gas at constant volume", "Cool the gas, and the opposite happens. The molecules move more slowly. They collide with the walls less often, and with less force. So the pressure decreases."]
  ],
  watch: "Write that the molecules collide with the walls of the container. Collisions between the molecules do not cause the pressure on the walls. And the molecules do not get bigger when a gas is heated.",
  take: [
   "Gas molecules are in constant random motion.",
   "Temperature is related to the average kinetic energy of the molecules.",
   "At constant volume, a higher temperature gives a higher pressure."
  ]
 }
};
