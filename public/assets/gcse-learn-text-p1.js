// Learn text for unfinished GCSE Physics lessons, P1 Energy, P3 Particle model, P4 Atomic structure and P5 Forces. Text only: diagrams and questions are added later. Written to the AQA Combined Science: Trilogy (8464) specification.
export const gcseLearnTextP1 = {
 "p1-ke": {
  idea: "Kinetic energy is the energy stored in a moving object. The greater its mass and the faster it moves, the more kinetic energy it has.",
  parts: [
   ["What kinetic energy depends on", "Any moving object has energy in its kinetic energy store. The store gets bigger when the mass is bigger. It gets much bigger when the speed is bigger."],
   ["The equation", "kinetic energy = 0.5 × mass × speed². In symbols, Ek = ½ m v². Kinetic energy is in joules (J), mass is in kilograms (kg) and speed is in metres per second (m/s)."],
   ["Worked example", "A 2 kg ball moves at 3 m/s. Ek = 0.5 × 2 × 3² = 0.5 × 2 × 9 = 9 J."],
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
   ["What it depends on", "The gravitational potential energy depends on the mass of the object, the strength of gravity, and the height above the ground. The photo below shows water falling from a height."],
   ["The equation", "gravitational potential energy = mass × gravitational field strength × height. In symbols, Ep = m g h. Mass is in kg, height is in metres and energy is in joules. Gravitational field strength on Earth is about 9.8 N/kg. An exam question gives you the value to use. The examples here use 10 N/kg to keep the numbers simple."],
   ["Worked example", "A 3 kg book is lifted 2 m. Ep = 3 × 10 × 2 = 60 J."]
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
   ["Worked example", "A spring has a spring constant of 40 N/m and is stretched by 0.1 m. Ee = 0.5 × 40 × 0.1² = 0.5 × 40 × 0.01 = 0.2 J."]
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
   ["Worked example", "A 2 kg ball falls 5 m. Energy lost from the gravitational potential store = 2 × 10 × 5 = 100 J. This is transferred to the kinetic store, so 0.5 × 2 × v² = 100, so v² = 100 and v = 10 m/s."],
   ["Air resistance", "In real life, some energy is transferred to the thermal store of the air and the object. So the kinetic energy gained is a little less."]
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
   ["What it means", "Different materials need different amounts of energy to warm up. Water has a high specific heat capacity, so it needs a lot of energy to heat up."],
   ["The equation", "change in thermal energy = mass × specific heat capacity × temperature change. In symbols, ΔE = m c Δθ. Energy is in joules, mass in kg, specific heat capacity in J/kg °C and temperature change in °C."],
   ["Worked example", "How much energy heats 2 kg of water by 10 °C? The specific heat capacity of water is 4200 J/kg °C. ΔE = 2 × 4200 × 10 = 84 000 J."],
   ["Required practical", "In the practical, you heat a block or a liquid with an electric heater. Insulate it to reduce energy losses. Measure the temperature rise and the energy supplied. Then calculate the specific heat capacity. The photographs show a metal block on a balance (A), a dropper held over the smaller hole of the block (B), and the block in its insulation with a heater rod, a thermometer, meters and a stop-clock (C)."]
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
   ["Efficiency from energy", "You can calculate efficiency from the energy transferred: efficiency = useful output energy transfer ÷ total input energy transfer. For the motor in the diagram, efficiency = 400 ÷ 500 = 0.8. To change this to a percentage, multiply by 100. The efficiency is 80%. Efficiency has no unit."],
   ["Efficiency from power", "You can also calculate efficiency from power: efficiency = useful power output ÷ total power input. For example, a lamp has a total power input of 60 W and a useful power output of 15 W. Its efficiency = 15 ÷ 60 = 0.25, which is 25%."],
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
   ["Reliability", "Some renewable resources depend on the weather or the time of day. Wind turbines work only when there is wind, and solar cells work only in daylight. Tides are predictable, so they are reliable. The photo below shows solar panels."],
   ["Comparing", "When comparing, think about reliability, cost and how much pollution is caused. Also think about the effect on wildlife and the landscape, and how quickly the power can be turned on and off."]
  ],
  watch: "Do not say renewable resources have no environmental effects. For example, wind turbines can spoil views and harm birds.",
  take: [
   "Non-renewable resources, such as fossil fuels and nuclear fuel, will run out. Renewable resources will not.",
   "Burning fossil fuels releases carbon dioxide, which adds to global warming.",
   "Some renewable resources, such as wind and solar, are not always available, so they are less reliable."
  ]
 },
 "p2-power": {
  idea: "Electrical appliances transfer energy. The power of an appliance is the energy that it transfers each second.",
  parts: [
   ["Energy transfers in appliances", "Appliances transfer energy from the mains or from a battery. An electric motor transfers energy to a kinetic store. A heating device, such as the toaster in the photo below, transfers energy to a thermal store. The amount of energy depends on the power of the appliance and on how long it is switched on for."],
   ["Power from potential difference and current", "The equation is: power = potential difference × current. In symbols, P = V I. Power is in watts (W), potential difference is in volts (V) and current is in amps (A). For example, a kettle has a potential difference of 230 V across it and a current of 10 A. Its power is 230 × 10 = 2300 W."],
   ["Power from current and resistance", "The equation is: power = current² × resistance. In symbols, P = I² R. For example, the current in a 5 Ω resistor is 2 A. Square the current first: 2² = 4. The power is 4 × 5 = 20 W."],
   ["Energy from power and time", "The equation is: energy transferred = power × time. In symbols, E = P t. Energy is in joules (J), power is in watts and time is in seconds. For example, a 2000 W kettle is switched on for 3 minutes. The time is 3 × 60 = 180 s. The energy transferred is 2000 × 180 = 360 000 J."],
   ["Energy from charge", "When charge flows in a circuit, energy is transferred. The equation is: energy transferred = charge flow × potential difference. In symbols, E = Q V. Charge is in coulombs (C). For example, a charge of 30 C flows through a potential difference of 12 V. The energy transferred is 30 × 12 = 360 J."]
  ],
  watch: "Change kilowatts to watts, and minutes to seconds, before you use an equation. For example, 2.2 kW = 2200 W and 2 minutes = 120 s.",
  take: [
   "power = potential difference × current (P = V I), and power = current² × resistance (P = I² R).",
   "energy transferred = power × time (E = P t), and energy transferred = charge flow × potential difference (E = Q V).",
   "An appliance transfers more energy if its power is greater, or if it is switched on for longer."
  ]
 },
 "p3-density": {
  idea: "Density is the mass of each unit of volume of a material. The particle model explains why a gas is much less dense than a solid or a liquid.",
  parts: [
   ["The equation", "density = mass ÷ volume. In symbols, ρ = m ÷ V. Mass is in kilograms (kg) and volume is in cubic metres (m³), so density is in kilograms per cubic metre (kg/m³). If the mass is in grams and the volume is in cm³, the density is in g/cm³."],
   ["Worked example", "A steel block has a mass of 390 g and a volume of 50 cm³. To find its density, divide the mass by the volume: density = 390 ÷ 50 = 7.8 g/cm³. A larger block of the same steel has a larger mass, but it also has a larger volume. Its density is still 7.8 g/cm³, because density is a property of the material."],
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
   ["Calculating the energy", "The specific heat capacity of a substance is the energy needed to raise the temperature of 1 kg of the substance by 1 °C. Use this equation: change in thermal energy = mass × specific heat capacity × temperature change. In symbols, ΔE = m c Δθ. For example, 2 kg of water is heated from 20 °C to 60 °C. The specific heat capacity of water is 4200 J/kg °C. The temperature change is 40 °C, so ΔE = 2 × 4200 × 40 = 336 000 J."]
  ],
  watch: "Temperature and internal energy are not the same thing. While ice melts, its temperature stays the same but its internal energy increases.",
  take: [
   "Internal energy is the total kinetic energy and potential energy of all the particles in a system.",
   "When the temperature rises, the kinetic energy of the particles increases. When the state changes, their potential energy changes.",
   "ΔE = m c Δθ gives the energy needed to change the temperature of a substance."
  ]
 },
 "p4-atom": {
  idea: "An atom has a tiny nucleus of protons and neutrons, with electrons around it in energy levels. Atoms of the same element can have different numbers of neutrons. These are isotopes.",
  parts: [
   ["Size and structure", "Atoms are very small, with a radius of about 0.1 nanometres (1 × 10⁻¹⁰ m). The nucleus is much smaller, with a radius less than 1/10 000 of the atom. Almost all of the mass of an atom is in the nucleus. The image below shows real atoms."],
   ["Particles", "Protons have a relative charge of +1 and a relative mass of 1. Neutrons have a charge of 0 and a relative mass of 1. Electrons have a charge of −1 and a very small mass. In an atom, the number of protons equals the number of electrons, so the atom has no overall charge."],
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
   ["Worked example", "A 5 kg object on Earth has a weight of 5 × 10 = 50 N. On the Moon, g is smaller, so the weight is smaller but the mass is still 5 kg. The photo below shows an astronaut jumping on the Moon."],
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
   ["Worked example", "A force of 20 N pushes a box 3 m. Work done = 20 × 3 = 60 J."],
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
   ["Worked example", "A spring has a spring constant of 25 N/m. A force of 10 N gives an extension of ⟦10|25⟧ = 0.4 m."],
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
   ["Worked example", "A runner covers 100 m in 20 s. Speed = ⟦100|20⟧ = 5 m/s."]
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
   ["Worked example", "A car speeds up from 0 to 20 m/s in 5 s. Acceleration = ⟦20|5⟧ = 4 m/s²."],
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
   ["The law", "If the resultant force on an object is zero, a stationary object stays stationary. A moving object keeps moving at the same speed in a straight line."],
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
   ["Worked example", "A 1000 kg car has a resultant force of 3000 N. Acceleration = ⟦3000|1000⟧ = 3 m/s²."],
   ["Rearranging", "Acceleration = ⟦force|mass⟧. Mass = ⟦force|acceleration⟧."]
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
   ["Worked example", "A 2 kg trolley moves at 3 m/s. Momentum = 2 × 3 = 6 kg m/s."],
   ["Conservation", "In a closed system, the total momentum before an event is equal to the total momentum after the event. This is called conservation of momentum. The photo below shows an example."],
   ["Collisions", "A 1 kg trolley moving at 4 m/s hits a stationary 1 kg trolley and they stick together. Momentum before = 1 × 4 = 4 kg m/s. After, the combined mass is 2 kg, so 2 × v = 4, so v = 2 m/s."]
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
   ["The equation for charge flow", "The equation is: charge flow = current × time. In symbols, Q = I t. Charge flow is in coulombs (C), current is in amps (A) and time is in seconds (s). For example, a current of 2 A flows for 30 s. The charge flow is 2 × 30 = 60 C."],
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
 }
};
