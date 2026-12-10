/* Marking notes for written questions: for each mark point, wordings that earn it
   and common vague wordings that do not. They are written for students checking their
   own answers and are not OCR mark-scheme wording. Entries run in the same order as the
   question's markPoints; each entry is [accepted wordings, not enough on its own]. */
(function(){
"use strict";
var db=window.KeystoneHumanChallenges;if(!db)return;
var notes={
/* ---------- Six- and nine-mark questions ---------- */
"health-care-records":[
 [["staff in different services can see results quickly","less delay getting results or histories"],["it is better","it is more modern"]],
 [["fewer repeated tests","fewer mistakes when information is passed on"],["it saves time"]],
 [["expensive to set up","staff need time to learn the system and may be slower at first"],["it is difficult"]],
 [["hackers or unauthorised people could see patient data","a data breach would break confidentiality"],["it is not safe"]],
 [["staff cannot open records if the system is down","no internet means no access to results"],["it might break"]],
 [["patients without digital access or skills may be left out"],[]],
 [["only staff who need records can open them","backup copies","a log of who has viewed each record"],["make it secure"]],
 [["recommends adopting with stated conditions and gives reasons","recommends waiting until risks can be managed and gives reasons"],["it depends"]]],
"health-parkinsons-therapy":[
 [["levodopa or another dopamine-replacing drug reduces tremor, stiffness or slowness"],["medicine helps"]],
 [["people respond differently, so the benefit is not certain"],["it works for everyone"]],
 [["side effects such as nausea or dizziness","the effect wears off before the next dose"],["it has side effects (with no example)"]],
 [["physiotherapy for movement and balance; occupational therapy to adapt tasks, keeping independence"],["therapy helps"]],
 [["counselling or support groups can reduce worry about losing independence"],[]],
 [["uses more than one approach, fitted to the person, and reviews them over time"],["treatment is needed"]]],
"case-follow-up-response":[
 [["80% at A and 70% at B","64 out of 80 and 35 out of 50 attended"],["A was higher"]],
 [["10 percentage points higher","reminder clinic had better attendance, as expected if reminders help"],["reminders work"]],
 [["clinics might differ in appointment times or transport","other differences between the clinics"],["it is not fair"]],
 [["small groups, so chance could explain some of the gap"],[]],
 [["give some patients in the same clinic a reminder and others not, chosen at random"],["do more tests"]],
 [["record attendance over the same period with the same definition"],[]]],
"case-analytics-missing-records":[
 [["36/50 = 72% at A and 28/50 = 56% at B"],["A is better"]],
 [["B has 15 unknown records and A has 2"],["B has missing data"]],
 [["unknowns may have been returned, so B's rate could be higher than 56%"],["the data are wrong"]],
 [["B could have between 28 and 43 returns, so B could end up above A"],[]],
 [["check the original records and apply the same rules at both sites"],["check the data"]],
 [["show unknowns separately or give a range"],["ignore them"]]],
"case-sharing-service-data":[
 [["counts for each age band and location show patterns without individual details"],["it is anonymous"]],
 [["a group of one or two visits could point to a particular person"],[]],
 [["record-level data lets analysts look at causes in more detail"],[]],
 [["exact age, date and location together could be matched with other information to identify someone"],["names are removed so it is safe"]],
 [["merge small groups or hide very small counts"],[]],
 [["only authorised staff with a need can see detailed records","share only the fields needed"],["keep it secret"]],
 [["the aim is overall patterns, so grouped counts are likely to be enough"],[]],
 [["gives a recommendation, weighs detail against privacy and names safeguards"],["both have advantages"]]],
"case-visual-rested-pressure":[
 [["readings in each set are close together so the monitor is repeatable"],["the readings are consistent"]],
 [["about 148 mmHg after walking compared with about 123 mmHg at rest"],["readings are higher after walking"]],
 [["exercise raises blood pressure, so the change is expected"],["the monitor is fine"]],
 [["no reference reading, so accuracy cannot be judged"],[]],
 [["repeat readings from one person, same device, same conditions"],["do more readings"]],
 [["keep posture, arm position and rest time the same"],["be careful"]]],
"case-visual-cast-comparison":[
 [["90% for the cast and 86% for fixation"],["the cast was better"]],
 [["a 4-point gap is small and could be chance"],[]],
 [["15% of cast cases and 68% of fixation cases started unstable"],["fixation cases were harder"]],
 [["groups are not comparable, so the method may not explain the difference"],["the test is unfair"]],
 [["compare stable and unstable fractures separately, which the table does not allow"],[]],
 [["recovery time, pain and complications also matter"],[]],
 [["measure alignment the same way and at the same time in both groups"],[]],
 [["choose using the patient's fracture stability and comparable cases; these data do not decide it"],["it depends"]]],
"health-care-records-v2":[
 [["results from the hospital can be seen faster, so care is more joined up"],["it is quicker"]],
 [["no duplicate paper records and fewer repeated tests or messages"],["it saves paper"]],
 [["training costs time and money and may slow staff at first"],["staff do not like it"]],
 [["private information could be seen if access is not controlled"],["it is not safe"]],
 [["no internet means no access, so there needs to be a backup or offline copy"],["it might break"]],
 [["staff only see what they need to","backups","an audit trail of who has viewed records"],["secure it"]],
 [["compares how often outages happen with the delays in the current paper system"],[]],
 [["gives a clear recommendation with conditions"],["it depends"]]],
"health-care-records-v3":[
 [["records can be found and searched quickly, unlike paper files"],["it is faster"]],
 [["takes up less physical space and can be backed up"],[]],
 [["can be shared securely with other services"],[]],
 [["setup is expensive and staff must be trained"],["it costs money"]],
 [["poor connection could stop access, so offline use or a local copy is needed"],["the internet is bad"]],
 [["controlled access and secure storage protect confidentiality"],["keep it safe"]],
 [["recommends a choice and deals with connectivity as the main limitation"],["it depends"]]],
"health-parkinsons-therapy-v2":[
 [["less stiffness and slowness make cutting, stirring or carrying easier"],["medicine helps movement"]],
 [["can keep cooking independently for longer"],[]],
 [["physiotherapy improves flexibility, mobility and balance and so safer movement in the kitchen"],["exercise helps"]],
 [["better balance reduces falls, so daily tasks can continue"],[]],
 [["side effects such as dizziness","the benefit may wear off between doses"],["medicine has side effects (with no example)"]],
 [["the disease progresses, so treatment relieves symptoms but does not stop it and needs review"],["it is not a cure"]]],
"health-parkinsons-therapy-v3":[
 [["less stiffness and slowness make falls less likely"],["medicine helps movement"]],
 [["physiotherapy and exercise improve balance and strength"],["exercise helps"]],
 [["feeling steadier makes the person more willing to go out"],[]],
 [["group exercise or support groups give social contact"],["talking helps"]],
 [["dizziness from medication could increase falls"],["side effects"]],
 [["benefit depends on the person and stage; treatment manages symptoms and is not a cure"],["it is not a cure"]]],
"case-cast-choice":[
 [["holds the bone still and in position while it heals"],["supports the arm"]],
 [["a well-fitted cast supports the fracture, whereas a loose cast gives less support"],[]],
 [["light weight makes carrying the arm and travelling easier"],["fibreglass is better"]],
 [["lasts well, so less chance of damage and replacement"],[]],
 [["plaster is cheaper and moulds closely, so cost and fit are weighed against convenience"],[]],
 [["the padding or lining decides whether it can get wet"],["fibreglass is waterproof"]]],
"case-treatment-spread":[
 [["surgery can take out the main tumour or ease pressure"],["surgery works"]],
 [["surgery cannot reach the small deposits elsewhere"],[]],
 [["drugs in the blood can reach distant deposits"],["chemotherapy treats the whole body"]],
 [["response is uncertain and healthy tissue can be harmed, limiting use"],["it has side effects"]],
 [["recovery from surgery can delay chemotherapy"],[]],
 [["if pressure is urgent, surgery first; if it can be controlled, start drugs first"],[]],
 [["depends on how well the tumour is likely to respond and on the person's priorities"],[]],
 [["gives a conclusion that weighs local relief against distant disease"],["both are needed (with no weighing)"]]],
"case-screening-data":[
 [["15 of 45 confirmed, one third"],["15 had the condition"]],
 [["30 attendees were not confirmed"],[]],
 [["15 positive screens did not attend, so their outcome is not known"],["some did not turn up"]],
 [["one third applies only to the 45 who attended"],[]],
 [["cannot tell how many of the 440 screen-negative people had the condition"],["screening missed no one"]],
 [["needs follow-up of non-attenders and screen-negative people"],["more research"]]],
"case-home-monitoring":[
 [["readings over time show a trend between visits"],["more readings"]],
 [["the clinic can see who needs review sooner"],[]],
 [["wrong cuff position or size gives misleading readings"],["the monitor may be wrong"]],
 [["a missing reading may mean the person cannot use or send it, not that the pressure is fine"],[]],
 [["some who need review could be missed because they cannot use a monitor"],["not everyone can use it"]],
 [["teach technique, use validated monitors and offer phone or in-person checks"],[]],
 [["one reading should not decide treatment; patterns or very high readings prompt review"],["check the readings"]],
 [["says how to use the readings and names safeguards"],["it depends"]]],
/* ---------- Short written questions with points split into single ideas ---------- */
"health-therapy-eval":[
 [["benefit such as better mobility is set against side effects and how certain the evidence is"],["it has pros and cons"]],
 [["what the patient wants, and their informed consent, affect the decision"],["ask the patient"]],
 [["good evidence, the person's situation and monitoring after starting"],["check it works"]]],
"f170-gamete-contributions":[
 [["flagellum or tail drives the sperm; acrosome helps it enter the oocyte"],["sperm swim"]],
 [["the oocyte is large and supplies cytoplasm with organelles and stored molecules"],["the egg is bigger"]],
 [["both gametes have the same chromosome number but not the same cytoplasm"],[]]],
"f170-vesicle-directions":[
 [["surface membrane folds in and pinches off around the particle"],["it is taken in"]],
 [["vesicle joins the surface membrane and releases its contents outside"],["it leaves the cell"]],
 [["the protein is carried in a vesicle and never crosses the lipid tails"],["the protein goes through the membrane"]]],
"f170-tubule-liver-evidence":[
 [["microvilli give a large surface area for uptake"],[]],
 [["less ATP means pumps maintain a weaker gradient, so less glucose is reabsorbed"],["not enough energy"]],
 [["protein is still being made in the rough ER, so the ER does not show that the whole pathway works"],[]],
 [["protein builds up and less is released, which points to a later step such as transport or secretion"],["secretion is faulty (with no evidence)"]]],
"f170-fractionation-transfer":[
 [["organelles stayed in the liquid after the first spin and were carried into the second spin"],[]],
 [["the stronger spin made them sediment into pellet B"],[]],
 [["organelles found in A and C show B does not hold all of them"],[]],
 [["many in B does not prove nothing else is there, so purity needs more tests"],["B is pure"]]],
"f170-lung-diffusion-compare":[
 [["emphysema destroys alveolar walls, so surface area falls"],["lungs are damaged"]],
 [["fibrosis scarring thickens the barrier, so oxygen has further to diffuse"],[]],
 [["either less area or a longer path means less oxygen crosses each second"],["less oxygen gets in"]]],
"p-cell-organoid-challenge":[
 [["a liver organoid cannot show effects on other tissues such as the heart"],["it is only a model"]],
 [["safety depends on effects across the body at realistic doses"],[]],
 [["more evidence is needed before applying the result to patients"],["do more research"]]],
"p-phys-homeostasis-cross-challenge":[
 [["faster breathing brings in oxygen and removes carbon dioxide"],["breathing is faster"]],
 [["a higher cardiac output carries more oxygen to the muscles"],["the heart beats faster"]],
 [["blood removes carbon dioxide, so aerobic respiration can continue at a higher rate"],[]]],
"p-endo-insulin-loop-challenge":[
 [["high glucose triggers insulin release, so cells take up and store glucose"],[]],
 [["glucose falls, which reverses the original rise: negative feedback"],["insulin lowers glucose"]],
 [["as glucose falls, insulin release falls too"],[]]],
"p-endo-type1-challenge":[
 [["supplies the missing insulin, so glucose can be taken up and stored"],["insulin helps"]],
 [["doses need to match food and activity"],[]],
 [["too much risks low glucose and too little leaves glucose high, so monitoring is needed"],["monitor sugar"]]],
"p-micro-culture-phases-challenge":[
 [["more nutrients and less toxic waste remove the limits on growth"],[]],
 [["some viable cells are still needed"],[]],
 [["temperature and oxygen must also suit growth, so new medium alone is not enough"],["it depends"]]],
"p-micro-microbiota-challenge":[
 [["more of one bacterial group does not show better health"],[]],
 [["ten people is a small sample and people differ in diet and gut bacteria"],["not enough people"]],
 [["needs a controlled comparison of health outcomes"],["more tests"]]],
"p-health-sign-symptom-challenge":[
 [["breathlessness is what the patient feels; saturation is a measurement"],[]],
 [["normal saturation at rest does not rule out every cause"],["the reading is normal"]],
 [["it does not show what happens during exertion, so assessment is still needed"],[]]],
"p-f171-pkd-physiology-challenge":[
 [["some working tissue can still make urine"],[]],
 [["too little filtering means waste still builds up in the blood"],["kidneys do not work"]],
 [["the amount of urine does not show how well waste is removed"],[]]],
"p-f171-tb-transmission-challenge":[
 [["fresh air dilutes or removes infectious particles, so exposure falls"],["it helps"]],
 [["risk also depends on time spent, how infectious the person is and who is susceptible"],[]],
 [["exposure is not removed completely and other infection controls are still needed"],["it is not perfect"]]],
"p-health-parkinsons-therapy-challenge":[
 [["less stiffness helps with grip and fine movement when cooking"],[]],
 [["dizziness may cause falls or injury, especially when alone or with hot food"],["side effects"]],
 [["weigh the benefit to function against the risk"],[]],
 [["review and support are needed"],[]]],
"p-f171-vaccination-prevention-challenge":[
 [["immunity may not have developed after one day or one dose"],["it takes time"]],
 [["one person getting ill does not show the vaccine is ineffective, since protection is not complete"],[]],
 [["compare vaccinated and unvaccinated groups and allow time for protection to develop"],["do a study"]]],
"p-f171-transplant-immunosuppression-challenge":[
 [["less suppression may help fight infection but could cause rejection"],[]],
 [["infection risk and graft protection pull in opposite directions"],["both are risks"]],
 [["a clinician must assess and monitor the person"],[]]],
"p-f171-analytics-process-challenge":[
 [["high values may be real and important, so deleting them biases the sample"],[]],
 [["check suspected errors against source records"],["check the data"]],
 [["use a justified, consistent rule and record what was done"],[]]],
"f171-cast-selection-v3":[
 [["plaster moulds easily to the limb"],[]],
 [["fibreglass is lighter, so it is easier to wear for weeks"],["fibreglass is better"]]],
"p-f171-cast-selection-challenge":[
 [["lighter cast is easier to carry while still supporting the fracture"],[]],
 [["padding may soak up water even if the shell does not"],["fibreglass is waterproof"]],
 [["depends on how the cast is built and on clinician advice"],[]]],
"p-f171-local-systemic-challenge":[
 [["surgery can remove the tumour and help control the disease"],[]],
 [["surgery near the speech structure risks damaging it"],["surgery is risky"]],
 [["drug first could shrink the tumour so a later operation is smaller"],[]],
 [["side effects and different responses between people limit the drug"],[]],
 [["choice depends on the tumour and the person's priorities, with reassessment"],["it depends"]]],
"p-f171-treatment-prevention-challenge":[
 [["screening only finds possible cases"],[]],
 [["without follow-up, true cases stay undiagnosed and miss early treatment"],[]],
 [["positive screens can be false positives, so treating without confirmation could harm"],[]],
 [["benefit needs follow-up and access to care"],["screening is useful"]]]
};
db.markNotes=notes;
db.questions.forEach(function(q){
 var n=notes[q.id];
 if(n)q.markNotes=n.map(function(e){return {accept:e[0],notEnough:e[1]};});
});
})();
