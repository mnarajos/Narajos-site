const destinations = {
 filtration:"/ks3/lesson/?topic=separating-techniques#activity-filtration",
 circuits:"/ks3/lesson/?topic=electricity#activity-circuits",
 syringe:"/ks3/particles/#activity-syringe",
 refraction:"/ks3/lesson/?topic=light-and-sound#activity-refraction",
 "iv-circuit":"/science-catch-up/lesson/?topic=current-potential-difference&from=gcse#activity-iv-circuit",
 electrolysis:"/science-catch-up/lesson/?topic=salt-electrolysis&from=gcse#activity-electrolysis",
 leaf:"/science-catch-up/lesson/?generic=1&topic=b2-ptissues&title=Plant%20tissues&code=4.2&year=10&from=gcse#activity-leaf",
 distillation:"/science-catch-up/lesson/?generic=1&topic=c1-mixtures&title=Mixtures%20and%20separation&code=5.1&year=10&from=gcse#activity-distillation",
 inheritance:"/science-catch-up/lesson/?topic=inheritance-cross&from=gcse#activity-inheritance",
 phloem:"/alevel/#catchup-a3-phloem",
 nephron:"/alevel/#catchup-a6-kidney",
 sarcomere:"/alevel/#catchup-a6-sliding",
 synapse:"/alevel/#catchup-a6-synapse",
 breathing:"/human-biology/#catchup/f170/2.2.2",
 airway:"/human-biology/#catchup/f170/1.2.2",
 thermoregulation:"/human-biology/#catchup/f170/3.1.1",
 cycle:"/human-biology/#catchup/f170/3.3.2",
 cuff:"/human-biology/#catchup/f171/4.2.2",
 cast:"/human-biology/#catchup/f171/2.1",
 antibody:"/human-biology/#catchup/f171/a3",
 screening:"/human-biology/#catchup/f171/4.2.1",
 insulation:"/teaching/focused-writing/gcse/compare-insulation/#activity-insulation",
 quadrats:"/teaching/focused-writing/gcse/meadow-biodiversity/#activity-quadrats",
 trolley:"/teaching/focused-writing/gcse/trolley-acceleration/#activity-trolley"
};
const target = destinations[location.hash.slice(1)];
if (typeof target === "string") location.replace(target);
