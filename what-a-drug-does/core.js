"use strict";

/* =============================================================== content */
const GROUPS = ["Nicotine", "Alcohol and sedatives", "Opioids", "Stimulants", "Cannabis", "Psychedelics and dissociatives"];
const STAGES = ["First days", "First weeks", "First months", "One year", "Two years"];

/* What each substance is called in a sentence. */
const SHORT = { nicotine: "nicotine", alcohol: "alcohol", benzos: "the medicine", ghb: "GHB", gabapentinoids: "the medicine", inhalants: "the solvent",
  heroin: "heroin", fentanyl: "fentanyl", rxopioids: "the painkiller", kratom: "kratom", cocaine: "cocaine", meth: "meth", rxstim: "the stimulant",
  mdma: "MDMA", cathinones: "the stimulant", cannabis: "cannabis", synthcann: "Spice", lsd: "LSD", psilocybin: "psilocybin", ketamine: "ketamine", nitrous: "the gas" };

/* The mind's side of recovery, stage by stage. It is broadly shared across substances, so it is written once. */
const MIND = [
  "Everything is about getting through the day. Fear, shame and doubt are loud, and the mind keeps offering one easy way to make it stop. Being near people who understand matters more now than at any other point.",
  "The body is quieter but the mind is not. Days feel long and empty, and small stresses feel enormous. Some people feel briefly wonderful and then crash. Cravings arrive suddenly, attached to places, people and times of day.",
  "Life has to be rebuilt without the thing it was organised around: new routines, repaired trust, and sometimes grief for what was lost. Mood is steadier but can still dip for no clear reason. Most relapses happen in the first weeks and months, and a relapse is a setback, not the end.",
  "The drug no longer runs the day. Confidence returns, and so do feelings that were being numbed, some welcome and some painful. Anniversaries, stress and old company can still bring a strong urge, usually a brief one.",
  "For most people this is simply life now. Urges are rare and pass quickly. Studies that follow people for years find that the longer someone stays stopped, the less likely a return becomes, though the risk never falls to zero.",
];
const MIND_AFTER = [
  "Most people spend the following days making sense of the experience. If it was frightening, anxiety or low mood can follow for a while.",
  "For nearly everyone, life is as it was. A difficult experience can keep returning in thought and is worth talking through with someone.",
  "Nothing further for most people. Anyone left with lasting anxiety, low mood or unusual thoughts should see a doctor.",
  "No ongoing effects for most people.",
  "No ongoing effects for most people.",
];
/* The other chemical messengers a substance changes, beyond the one in the picture. */
const ALSO = {
  nicotine: "It also releases noradrenaline (norepinephrine) and adrenaline, which is why heart rate and blood pressure rise with every cigarette.",
  alcohol: "It also raises dopamine and the body's own opioids. At higher amounts it shuts down the parts of the brain that lay down memories, which is what a blackout is.",
  benzos: "They act almost only on the brake system. They give less of a high than most drugs here, but they can still be misused and become addictive, and they are dangerous alongside alcohol or opioids.",
  gabapentinoids: "Despite the name, they do not act on the GABA brake system directly.",
  inhalants: "While they are being breathed they also starve the brain of oxygen, which adds to the damage.",
  heroin: "The same receptors slow the brainstem centres that drive breathing and shrink the pupils to pinpoints.",
  fentanyl: "Taken fast, it can also stiffen the muscles of the chest within a minute or two, which may make breathing harder still.",
  rxopioids: "Tramadol also raises serotonin and noradrenaline (norepinephrine). It can cause seizures, even at prescribed amounts, and is risky combined with some antidepressants.",
  kratom: "Its compounds also bind noradrenaline and serotonin receivers, which may explain the stimulant feel people report from small amounts.",
  cocaine: "It also blocks the clean-up of noradrenaline (norepinephrine) and serotonin. The noradrenaline is what races the heart and narrows the blood vessels.",
  meth: "It also floods noradrenaline (norepinephrine), which drives the racing heart, the high blood pressure and the days without sleep.",
  rxstim: "They raise noradrenaline (norepinephrine) as much as dopamine. That is where the focus comes from, and the fast pulse.",
  mdma: "It also releases noradrenaline (norepinephrine) and the bonding hormone oxytocin, which add the energy and the feeling of closeness.",
  cathinones: "They also raise noradrenaline (norepinephrine) and serotonin, which adds the racing heart and the overheating.",
  cannabis: "CBD, another compound in the plant, does not produce a high. Whether it softens the effects of THC is unproven.",
  lsd: "It also acts on dopamine receivers and on several other serotonin receivers.",
  ketamine: "One leading idea is that ketamine blocks receivers on the brain's brake cells, so the go signal (glutamate) briefly surges, and that this is why small medical doses can lift depression. It also slows the clean-up of noradrenaline (norepinephrine), so heart rate and blood pressure rise, unlike with most anaesthetics.",
};

/* What long use does: first as it is lived, then as it happens in the brain. */
const TIME = {
  nicotine: ["At first a cigarette adds something. After a while it only takes away the discomfort of not having one. The gaps between cigarettes get shorter and the day gets organised around them.",
    "The brain grows extra docking sites for nicotine. Craving rises as those sites empty, and without nicotine everyday rewards feel flatter for a while."],
  alcohol: ["The same amount stops working, so more is poured. Sleep gets worse, mornings turn shaky and anxious, and a drink becomes the thing that steadies them.",
    "To work against a constant brake, the brain turns its own brake down and its accelerator up. When the alcohol wears off, that leaves it over-excited: shaking, anxiety and, in severe cases, seizures."],
  benzos: ["The dose that once brought calm stops being enough. Between doses the anxiety or sleeplessness can come back stronger than it was before the medicine was started.",
    "The brain adapts to the medicine, in ways that are not fully understood, and comes to rely on it for ordinary calm."],
  ghb: ["Because it wears off in a few hours, some people end up taking it every few hours, day and night, simply to hold off the shaking and anxiety that follow.",
    "The brake system it switches on becomes less responsive. Without the drug the brain is left with too little braking, and withdrawal can be severe."],
  gabapentinoids: ["In people who take them for the effect, it fades fast and the amount creeps up, often far beyond what was prescribed. Most people who take them as prescribed do not do this.",
    "The brain adapts to the medicine; how is not well understood. If it is stopped suddenly the brain can become over-active."],
  inhalants: ["Most people stop; for some, use becomes daily. With long, heavy use thinking slows, memory slips, hands shake and balance worsens.",
    "With long, heavy use, solvents can strip away the insulation around nerve fibres, so messages travel slowly or not at all. This damage is physical, not only chemical."],
  heroin: ["The warmth fades and what replaces it is need. Within weeks the day becomes a cycle of avoiding withdrawal: using not to feel good, but to stop feeling terrible.",
    "The receivers the drug uses respond less and less, so more is needed. Without the drug, the body's alarm system overshoots: pain, anxiety and stress run unchecked."],
  fentanyl: ["It wears off quickly, so it is used many times a day, and the amount needed climbs fast. Missing a dose brings on sickness within hours.",
    "The same adaptation as with heroin, driven by very frequent dosing."],
  rxopioids: ["A prescription that once lasted a month runs out early. Pain returns sooner between doses and feels sharper than before.",
    "The body's own painkiller system turns itself down and its receivers respond less. Long use can even leave the body more sensitive to pain."],
  kratom: ["Daily use creeps up, and skipping a day brings aches, restlessness and a low mood.",
    "A milder version of what stronger opioids do: the body's own painkiller system turns itself down."],
  cocaine: ["The high gets shorter and the crash gets deeper. Things that used to feel good, food, music, company, stop registering, and the mind keeps circling back to the drug.",
    "Flooded again and again, the next cell removes some of its receivers for the reward signal. With fewer receivers, both the drug and ordinary life register less."],
  meth: ["Sleep and appetite collapse, weight falls, and suspicion and agitation grow. Pleasure from anything else disappears, so the drug is used simply to feel something.",
    "Meth is toxic to the very cells it acts on. Stores of the reward signal run dry, and the cells lose many of their clean-up doors and receivers. Brain scans of heavy users show these losses clearly, along with reduced activity in several regions. Scans also show that much of this can grow back: see the recovery pages."],
  rxstim: ["Used to stay awake or to study, the pills stop giving the same lift. Sleep falls apart, and days without them feel slow and foggy.",
    "The brain turns down its own reward and alertness signalling in response to the repeated boost."],
  mdma: ["The glow gets weaker each time, and the low days afterwards get longer and darker.",
    "Each use empties the stores of the mood signal, and they take days to refill. After heavy use, the cells that carry this signal show changes on brain scans."],
  cathinones: ["The high is brief, so it is taken again and again in one night. Paranoia and sleeplessness build with each session.",
    "The same wearing-down of the reward system as with cocaine and meth. Because batches differ, the effects are less predictable."],
  cannabis: ["A habit that began in the evenings spreads into the day. Motivation thins, memory gets patchy, and it takes more to feel the same.",
    "The brain removes some of the docking sites THC uses, so its own fine-tuning system works less well. In a small brain-scan study of men who smoked daily, these docking sites were back to normal in most brain regions after about four weeks without cannabis."],
  synthcann: ["The amount needed rises within days, and some people end up using every hour. Going without brings sweating, sickness and panic.",
    "The docking sites are switched fully on, far harder than cannabis can manage, and the brain pulls them back sharply in response."],
  lsd: ["Taking it again the next day does very little, so daily use is rare. People do not usually feel driven to take it.",
    "Tolerance builds within a day. Animal studies suggest the receivers turn themselves down. There is no withdrawal."],
  psilocybin: ["The same amount a day later has little effect, and people do not usually feel a pull to keep taking it.",
    "Tolerance builds after a single use. Animal studies suggest the receivers turn themselves down. There is no withdrawal."],
  ketamine: ["It takes more and more to get the same distance from the world. Bladder pain and needing the toilet constantly are common warnings, and memory gets patchy.",
    "The body adapts quickly, so the same amount does less; exactly how is not settled. Ketamine passing out in the urine is thought to inflame and scar the bladder, and the damage can reach the kidneys."],
  nitrous: ["One balloon becomes many. Tingling in the hands and feet, then numbness and unsteadiness, can appear after weeks of heavy use.",
    "The gas inactivates vitamin B12. Without it nerves cannot maintain their insulation, and the spinal cord itself can be damaged."],
};

/* What the brain is doing at each stage of recovery, by the way the drug acted. */
const BRAIN_REC = {
  reward: ["The drug is gone, but the cells are still built for it: few receivers, little signal in storage. The reward signal sits far below normal, which is part of why little feels worth doing.",
    "Stores of signal begin to refill. The receivers have not come back yet, so ordinary pleasures still arrive muffled.",
    "Receivers are slowly being rebuilt. The reward signal starts to answer to ordinary things again, unevenly.",
    "Most of the machinery is back. The brain still remembers the drug, and reminders can set off a sharp response.",
    "In brain scans much of the change has reversed. How completely varies with the drug and with how heavily it was used."],
  opioid: ["The drug is gone, but the brain is still adjusted to it, which is why nothing feels good.",
    "The body's alarm system, which overshot during withdrawal, is settling. Sleep, energy and mood lag behind.",
    "Ordinary pleasures slowly begin to register again. How the brain's own painkiller system recovers in people has not been well measured.",
    "Much has recovered. Craving can outlast the physical changes.",
    "Much has recovered. How completely is not well measured for opioids, and craving can outlast the physical changes."],
  cannabinoid: ["The drug is gone, but the reward system still answers weakly, which is why things feel flat.",
    "The docking sites begin to return within days, but sleep and mood lag behind.",
    "The docking sites are largely back.",
    "Nothing further is known to be changing.",
    "Nothing further is known to be changing."],
  sedative: ["The brain's brake is still turned down from months of having it pressed for it. With the drug gone there is too little braking, so everything runs too fast and too loud.",
    "The brake is being turned back up, unevenly. That is why calm and panic can alternate without warning.",
    "Brake and accelerator approach their old balance. Sleep is usually the last thing to settle.",
    "For many people the balance is largely restored.",
    "For many people the balance is largely restored and stable."],
  solvent: ["No distinct withdrawal illness has been described. Irritability, anxiety and craving are reported.",
    "Mood and sleep even out. What the brain is doing at this point has not been well studied.",
    "Some thinking and coordination return as the brain repairs itself.",
    "Improvement can continue. After long, heavy use some damage to nerve insulation can be permanent.",
    "Improvement can continue. After long, heavy use some damage to nerve insulation can be permanent."],
  psychedelic: ["Tolerance from the last dose is still present; animal studies suggest the receivers have turned themselves down.", "Tolerance has faded.",
    "Nothing further is changing.", "Nothing further is changing.", "Nothing further is changing."],
  antagonist: ["The drug has gone. Craving, anxiety and poor sleep are reported; what the brain is doing at this point is not well studied.",
    "Mood and sleep settle. What is happening in the brain has not been well studied.",
    "Signalling is close to normal. Any lasting problems now come from physical damage, to the bladder or the nerves, which heals more slowly.",
    "Signalling is normal.", "Signalling is normal."],
  dampen: ["The brain had adapted to the medicine and is now without it, so it is over-active. How this works is not well understood.",
    "Release settles back toward normal.", "Signalling is normal.", "Signalling is normal.", "Signalling is normal."],
};
/* Where the research says something specific about one substance. */
const BRAIN_REC_OWN = {
  meth: { 2: "Repair is slower here, because cells were damaged and not only adapted. Stores of signal are refilling and the lost clean-up doors are starting to regrow.",
          3: "In a brain-scan study of people who had used heavily, the lost clean-up doors had partly grown back after 12 to 17 months without the drug.",
          4: "Brain scans show the reward system recovering substantially over one to two years. Recovery is real, but it is not always total: in that research, memory and coordination improved more slowly than the scans did." },
  nicotine: { 0: "The extra docking sites are still there and now sit empty, which is why the first days are so restless.",
              1: "The extra docking sites are still there. They begin to fall back over the coming weeks.",
              2: "In one small brain-scan study, the extra docking sites for nicotine had returned to a non-smoker's level after about six to twelve weeks." },
  cannabis: { 2: "In a small brain-scan study of men who smoked daily, these docking sites were back to normal in most brain regions after about four weeks without cannabis." },
};
function brainFamily(d) {
  if (d.id === "inhalants") return "solvent";
  if (d.kind === "antagonist" || d.kind === "dampen") return d.kind;
  if (d.kind === "potentiate" || d.nt === "GABA") return "sedative";
  if (d.kind === "agonist") return "psychedelic";
  if (d.g === 2) return "opioid";
  if (d.g === 4) return "cannabinoid";
  return "reward";
}

/* One line that names each stage. */
const STAGE_LEAD = [
  "The hardest days. Body and brain are both in open protest.",
  "The storm has passed. What is left is flat, tired and raw.",
  "Slow rebuilding. Good days begin to appear, and so do setbacks.",
  "A different life is taking shape.",
  "For many people, much of the brain's repair is done by now.",
];
const STAGE_LEAD_AFTER = ["The day or two afterwards.", "Weeks later.", "Months later.", "A year later.", "Two years later."];

/* Why stopping is hard: an explanation written for this page, by group. Real testimony lives in voices.js. */
const WHY_HARD = [
  "People rarely describe a craving for pleasure. They describe a restlessness that builds until nothing else can be thought about, and a cigarette that makes it stop for half an hour. Stopping means sitting inside that restlessness many times a day, in every place that used to hold a cigarette: the morning coffee, the car, the pause after a meal.",
  "People describe a nervous system with the volume stuck on high: shaking hands, a racing heart, dread with no object, nights without sleep. One drink or one pill switches it off within minutes, and they know it. Stopping means refusing the one thing that is certain to work.",
  "People describe being more ill than they have ever been and, at the same time, more afraid, knowing that one dose would end all of it within minutes. Long after the illness passes, ordinary life feels grey and effortful, because the system that makes things feel all right has been run by the drug.",
  "People describe the colour going out of everything. Food, music, friends and plans all register as flat, and the mind keeps returning to the one thing that still feels like anything. There is little physical illness to point to, which makes it harder for others to see how hard it is.",
  "People describe being irritable, unable to sleep or eat properly, and bored in a way that is hard to bear. Because it is seen as a mild drug, the difficulty often surprises them, and the people around them may not take it seriously.",
  "People describe missing the distance it put between them and their own thoughts and worries, and reaching for it again whenever life feels too close.",
];
/* The body's side at two years, by group. */
const BODY_TWO = [
  "The brain's response to nicotine has long since reset. The body is still repairing itself: the extra risk of heart disease keeps falling for years.",
  "Brake and accelerator are in a stable balance. Thinking, memory and sleep have usually recovered a great deal, and some improvement can continue. After very heavy, long use some damage can remain.",
  "For most people ordinary pleasures register again. Anyone no longer taking an opioid has lost their tolerance, which is exactly why returning to an old amount is so dangerous.",
  "The reward system has done most of its rebuilding. After very heavy use some changes can persist, but mood, sleep and concentration are close to the person's own normal.",
  "Nothing measurable remains for most people.",
  "For most people nothing lasting remains. After heavy ketamine or nitrous oxide use, bladder or nerve damage can persist.",
];
/* The messenger shown in the picture, in plain words first. */
const SIGNALS = {
  dopamine: "the reward and wanting signal (dopamine)", GABA: "the brake signal (GABA)",
  glutamate: "the go signal (glutamate)", serotonin: "a signal involved in mood and perception (serotonin)",
};
const OPIOID_WARN = "After any break, tolerance falls quickly. Returning to an earlier amount is a common cause of fatal overdose. Buprenorphine and methadone lower the risk of death for as long as they are taken, often for years; stopping them raises it again. Naloxone reverses an overdose but wears off in 30 to 90 minutes, so emergency services should still be called.";

/* kind: how the drug acts in the picture. nt: the messenger shown. h: how far the cells have recovered at each stage (0 to 1). */
const DRUGS = [
  { id: "nicotine", g: 0, name: "Cigarettes and vapes", sub: "nicotine", nt: "dopamine", kind: "drive", power: 1.7, h: [.05, .35, .85, 1],
    gist: "Nicotine presses the brain's reward button, lightly, dozens of times a day.",
    brain: ["Nicotine reaches the brain within seconds of a puff. It attaches to the cells that send the reward signal and pushes them to fire.", "Each cigarette gives a small, fast pulse of reward, over and over."],
    person: ["A brief lift in alertness and calm, then a dip that the next cigarette relieves. Much of what feels like relief is the easing of withdrawal from the last one.", "Smoke damages the heart, blood vessels and lungs and is a leading cause of cancer."],
    course: ["The brain grows extra docking sites for nicotine. Without nicotine, everyday rewards feel flatter for a while.", "Without nicotine those sites sit empty. That is felt as irritability, restlessness and craving, often within hours."],
    rec: ["The first three days are usually the worst: irritability, anxiety, poor concentration, and urges that come in waves and pass within minutes.", "Sleep, mood and appetite are unsettled. Urges are less frequent but can still be sharp, especially in the moments once tied to smoking.", "In one small brain-scan study, the extra docking sites had returned to a non-smoker's level after about six to twelve weeks. Physical symptoms have mostly gone; habits and triggers remain.", "Cravings are occasional and brief. Risk to the heart and lungs keeps falling the longer you stay stopped."] },

  { id: "alcohol", g: 1, name: "Alcohol", sub: "beer, wine, spirits", nt: "GABA", kind: "potentiate", power: 1.6, h: [0, .3, .65, .9],
    gist: "Alcohol leans on the brain's brake and eases off its accelerator.",
    brain: ["Alcohol makes the brain's brake signal stronger and its go signal weaker, so everything slows down.", "It also sets off the reward signal and the body's own painkillers, which is where the warmth and ease come from."],
    person: ["Relaxation and lowered inhibition, then slowed reactions, poor judgement and gaps in memory.", "Over years it harms the liver, heart and brain and raises the risk of several cancers."],
    course: ["To keep working against a constant brake, the brain turns its own brake down and its accelerator up.", "More alcohol is needed for the same effect, and without it the brain is left over-excited."],
    rec: ["Withdrawal starts within hours: tremor, sweating, anxiety, no sleep. In heavy drinkers it can progress to seizures and delirium, usually within the first few days.", "The acute phase passes within about a week. Sleep stays poor, mood is low or flat, and anxiety and craving come and go.", "Brake and accelerator come back into balance. Thinking clears, sleep improves, and scans show lost brain volume beginning to return.", "Mood, memory and sleep are usually far better. Stress and old settings can still wake the craving."],
    warn: "Stopping heavy daily drinking suddenly can be life-threatening. Withdrawal should be planned with a doctor." },

  { id: "benzos", g: 1, name: "Benzodiazepines", sub: "Xanax, Valium, Rivotril", nt: "GABA", kind: "potentiate", power: 1.9, h: [0, .2, .55, .9],
    gist: "These pills make the brain's own brake press harder.",
    brain: ["They attach right beside the spot where the brake signal lands and make every brake signal count for more.", "Nothing extra is released. The brake that is already there is amplified."],
    person: ["Calm, drowsiness, relaxed muscles, relief from panic. Also slowed reactions and gaps in memory.", "Mixed with alcohol or opioids they can slow breathing dangerously."],
    course: ["With weeks of regular use the brain responds less, so the same dose stops working as well.", "The brain now depends on the drug to keep its normal amount of braking."],
    rec: ["As the drug leaves, the weakened brake is exposed: rebound anxiety, insomnia, tremor, a racing heart.", "With a slow reduction, symptoms come in waves: anxiety, broken sleep, sensitivity to light and noise, a feeling of unreality.", "For most people the waves get shorter and further apart as the brake recovers. For some they continue for many months.", "Sleep and anxiety usually settle to where they would have been without the drug. The original anxiety may still need its own treatment."],
    warn: "Never stop suddenly after more than a few weeks of regular use: abrupt withdrawal can cause seizures. Doses should be lowered gradually with a doctor." },

  { id: "ghb", g: 1, name: "GHB", sub: "also GBL", nt: "GABA", kind: "agonist", power: 1, h: [0, .3, .7, .95],
    gist: "GHB switches the brain's brake on directly.",
    brain: ["GHB lands on the same spots as the brain's brake signal and switches them on by itself, without the brain sending anything."],
    person: ["Euphoria and sociability, then sudden deep sedation.", "The gap between an amount that gives a high and an amount that stops breathing is small, and smaller still with alcohol."],
    course: ["It wears off within hours, which pulls some people into taking it around the clock.", "Dependence can then develop within a few months, sometimes faster."],
    rec: ["Withdrawal begins within hours of the last dose: anxiety, tremor, sweating, no sleep. It can escalate quickly to confusion, hallucinations and seizures.", "After medically managed withdrawal, anxiety, low mood and broken sleep usually continue for some weeks.", "Sleep and mood steady. Craving is tied closely to the settings where it was used.", "Those who stay off it usually feel like themselves again, but relapse in the first months is common."],
    warn: "Withdrawal after round-the-clock use is a medical emergency and needs hospital care." },

  { id: "gabapentinoids", g: 1, name: "Pregabalin and gabapentin", sub: "Lyrica, Neurontin", nt: "glutamate", kind: "dampen", power: 1, h: [0, .4, .85, 1],
    gist: "These medicines turn down how loudly brain cells speak.",
    brain: ["They sit at the point where a cell releases its signal and make it release less, quieting circuits that are over-active."],
    person: ["At prescribed doses: relief from nerve pain, seizures or anxiety. In large amounts: a drunken, floating calm.", "Combined with opioids they add to the slowing of breathing."],
    course: ["In people who take them for the effect, the pleasant effects fade quickly and amounts climb well beyond what is prescribed.", "The brain adapts to the medicine; how is not well understood."],
    rec: ["Without the drug the compensation is exposed: anxiety, sweating, nausea, pain and no sleep.", "Symptoms usually ease over one to several weeks with a gradual reduction; for some it takes longer. Sleep and anxiety are the slowest to settle.", "Signalling returns to normal. Whatever the medicine was treating may need another plan.", "No lasting changes are expected for most people."],
    warn: "Do not stop suddenly: seizures have been reported. Reduce gradually with a doctor." },

  { id: "inhalants", g: 1, name: "Inhalants", sub: "glue, solvents, lighter gas", nt: "GABA", kind: "potentiate", power: 1.5, h: [.05, .25, .5, .7],
    gist: "Solvent fumes act like a fast, crude dose of alcohol, and with long, heavy use they can wear away the brain's wiring.",
    brain: ["Solvents soak into the fatty coating of brain cells. They strengthen the brake, weaken the accelerator and set off the reward signal, as alcohol does but within seconds."],
    person: ["A brief rush of dizziness and euphoria, then slurred speech and stupor.", "The heart's rhythm can fail without warning, even the first time."],
    course: ["Long, heavy use can strip the insulation from nerve fibres, slowing thinking, movement and memory.", "Use often begins young. Most stop; for some it becomes daily."],
    rec: ["Headache, nausea, irritability, poor sleep and craving.", "Mood and sleep slowly even out. Problems with attention and memory become easier to notice once the fog lifts.", "Some thinking and coordination return as the brain repairs itself. Recovery is slower after years of heavy use.", "Many people keep improving. Damage to nerve insulation can be partly permanent."] },

  { id: "heroin", g: 2, name: "Heroin", sub: "an opioid", nt: "dopamine", kind: "drive", power: 2.4, h: [0, .2, .5, .85],
    gist: "Heroin switches off the cells that hold the reward system back, and the ones that keep you breathing.",
    brain: ["In the brain heroin becomes morphine and takes over the body's own painkiller system. That quietens the cells that normally hold the reward signal back. In animals the signal rises; in people this is less clear, and the drug's direct effect matters too.", "The same system controls breathing, which slows."],
    person: ["A rush of warmth and relief from every kind of pain, then hours of drowsiness.", "Breathing slows. In overdose it stops."],
    course: ["The brain responds less and less, so more is needed, and the body comes to rely on the drug simply to feel normal.", "Use shifts from seeking pleasure to avoiding withdrawal."],
    rec: ["Withdrawal begins within hours and peaks around the second or third day: aching, sweating, cramps, vomiting, no sleep, and dread. It feels unbearable. It is seldom fatal, but severe vomiting and diarrhoea can dangerously dehydrate, and the main danger is overdose on returning to use.", "The physical illness fades within about a week. What follows is flatness, poor sleep, little energy and strong craving.", "Pleasure in ordinary things returns slowly as the reward system recovers. This is the stretch in which many people relapse.", "Mood and sleep are far steadier. Craving can still be woken by stress, places or people."],
    warn: OPIOID_WARN },

  { id: "fentanyl", g: 2, name: "Fentanyl", sub: "a synthetic opioid", nt: "dopamine", kind: "drive", power: 2.8, h: [0, .2, .5, .85],
    gist: "Fentanyl does what heroin does, far more strongly and far faster.",
    brain: ["Fentanyl takes over the same painkiller system as heroin but is up to about fifty times stronger by weight, and it reaches the brain faster."],
    person: ["Intense, short-lived euphoria and sedation.", "So little is needed that a tiny difference in amount separates a high from stopped breathing. It is often present in other drugs without the person knowing."],
    course: ["The effect wears off quickly, so use becomes frequent and ever more is needed.", "Dependence can form within weeks."],
    rec: ["Withdrawal comes on fast and hard: pain, cramps, vomiting, sweating, panic, no sleep.", "The worst usually passes within one to two weeks, though fentanyl lingers in the body and withdrawal can drag on. Starting buprenorphine too soon can make it suddenly worse, so this needs medical guidance. Exhaustion, low mood, poor sleep and craving stay.", "The reward system slowly regains its response to ordinary pleasures. Support and medication make this stretch far safer.", "Life is steadier. Craving is less frequent but can return suddenly."],
    warn: OPIOID_WARN },

  { id: "rxopioids", g: 2, name: "Prescription opioids", sub: "oxycodone, tramadol, codeine", nt: "dopamine", kind: "drive", power: 2, h: [0, .25, .6, .9],
    gist: "Strong painkillers work on the same system as heroin.",
    brain: ["Painkillers such as oxycodone, codeine and tramadol dull pain through the body's own painkiller system, and, at least in animal studies, raise the reward signal by quietening the cells that hold it back."],
    person: ["Pain relief, calm and mild euphoria, with drowsiness, constipation and slowed breathing."],
    course: ["Taken for long enough, even as prescribed, the body adapts and needs the medicine to feel normal.", "Some people begin taking more than prescribed, or move on to stronger opioids."],
    rec: ["Flu-like withdrawal: aches, sweating, stomach cramps, restlessness, no sleep. Never stop suddenly; a gradual reduction planned with the prescriber is safer and milder.", "Physical symptoms settle within one to two weeks. Low mood, tiredness and the original pain can feel worse for a while.", "Energy and mood recover. Pain usually does not get worse in the long run and may improve, though the evidence for that is weak.", "Most people feel well. The risk is a return to use under stress or after an injury."],
    warn: OPIOID_WARN },

  { id: "kratom", g: 2, name: "Kratom", sub: "leaf, powder, capsules", nt: "dopamine", kind: "drive", power: 1.5, h: [.05, .4, .85, 1],
    gist: "Kratom is a plant that acts like a weak opioid.",
    brain: ["Compounds in the kratom leaf partly switch on the same system that opioid painkillers use. In small amounts it also behaves like a mild stimulant."],
    person: ["Small amounts bring energy and talkativeness; larger amounts bring pain relief and sedation. Nausea and constipation are common."],
    course: ["Daily use leads to needing more and to an opioid-like dependence, usually milder than with heroin or painkillers."],
    rec: ["Aches, a runny nose, restlessness, irritability and poor sleep, like a mild opioid withdrawal.", "Physical symptoms usually clear within a week or so. Low mood and craving can last longer.", "Mood and energy return to normal.", "Long-term effects have hardly been studied."],
    warn: "Kratom has been linked to liver injury and seizures. Concentrated \u20187-OH\u2019 products are far stronger than the leaf and behave like a strong opioid." },

  { id: "cocaine", g: 3, name: "Cocaine", sub: "powder and crack", nt: "dopamine", kind: "block", power: 1, h: [0, .2, .5, .85],
    gist: "Cocaine jams the brain's clean-up, so the reward signal piles up.",
    brain: ["Normally a brain cell takes its reward signal back within moments of sending it. Cocaine blocks the doors it uses to do that.", "The cell sends its usual amount, but nothing clears it away, so the signal builds and stays."],
    person: ["Confidence, energy and intense pleasure for minutes to an hour, then a crash into irritability and craving.", "It strains the heart and can cause a heart attack or stroke at any age."],
    course: ["The brain answers the repeated floods by listening less: the next cell removes some of its receivers.", "Ordinary pleasures register less and less, until the drug is the only thing that reaches the old level."],
    rec: ["The crash: exhaustion, long sleep, hunger, low mood and intense craving.", "Flat mood, little interest in anything, vivid dreams about using. There is no dangerous physical withdrawal, but the emptiness is hard.", "The receivers come back slowly and pleasure in ordinary things begins to return. Craving is set off by reminders: places, people, money.", "Mood and motivation are much closer to normal. Triggered craving can still appear years later."] },

  { id: "meth", g: 3, name: "Methamphetamine", sub: "crystal, ice", nt: "dopamine", kind: "release", power: 1, toxic: true, h: [0, .12, .4, .75],
    gist: "Meth forces the brain to empty its whole store of reward signal at once.",
    brain: ["Meth gets inside the cell, tips the reward signal out of storage and runs the cell's clean-up doors backwards.", "The signal is pumped out continuously, whether or not anything rewarding is happening."],
    person: ["Many hours of energy, focus and euphoria with no need for sleep or food. Then paranoia, agitation and a long crash.", "Heavy use can cause psychosis, severe damage to teeth and skin, and heart problems."],
    course: ["The stores run down, and the cell loses its own doors and the next cell its receivers.", "Use continues not for the high but to feel anything at all."],
    rec: ["Days of exhaustion and sleep, then hunger, anxiety and a deep low. Thoughts can turn dark. This is a brain running on empty.", "Pleasure is almost absent. Concentration is poor, sleep is broken and craving is strong. This stage commonly lasts for weeks to months.", "Mood and thinking slowly improve. Brain scans show the reward system beginning to rebuild.", "Mood, sleep and concentration are far better, though not always back to where they once were. Energy and interest return in stages, with flat days in between."] },

  { id: "rxstim", g: 3, name: "Prescription stimulants", sub: "Adderall, Ritalin, used without a prescription", nt: "dopamine", kind: "release", power: .3, h: [.05, .4, .85, 1],
    gist: "ADHD medicines raise the reward and alertness signals: gently when prescribed, steeply when misused.",
    brain: ["Some of these medicines push the reward signal out of the cell; others block its clean-up.", "Swallowed at prescribed doses the rise is slow and modest. Crushed, snorted or taken in large amounts it is fast and steep."],
    person: ["Wakefulness, focus and suppressed appetite.", "In large amounts: anxiety, a racing heart, insomnia and sometimes paranoia."],
    course: ["Used to stay awake or to get high, amounts climb and sleep falls apart.", "The pattern starts to resemble dependence on other stimulants."],
    rec: ["A crash of tiredness, long sleep, low mood and hunger.", "Low energy and motivation, and trouble concentrating without the drug.", "Energy and focus return to their natural level.", "No lasting changes are expected for most people."] },

  { id: "mdma", g: 3, name: "MDMA", sub: "ecstasy, molly", nt: "serotonin", kind: "release", power: .8, h: [.1, .5, .85, .95],
    gist: "MDMA empties the brain's store of its mood signal in one go.",
    brain: ["MDMA runs the cell's clean-up doors backwards, tipping its mood signal out into the gap all at once."],
    person: ["Warmth, closeness to others and heightened senses for a few hours.", "Body temperature can rise dangerously, especially with exertion and heat."],
    course: ["The store takes days to refill, which is felt as a low or anxious few days afterwards.", "With frequent use the highs shrink and the lows deepen."],
    rec: ["The comedown: low mood, irritability, tiredness and poor sleep while the store is rebuilt.", "Mood usually steadies within a week or two. After heavy use, anxiety and low mood can last longer.", "Brain scans suggest the cells recover, at least in part, over months without the drug.", "Most people are back at their own baseline. Some heavy users report lasting problems with memory or mood."] },

  { id: "cathinones", g: 3, name: "Synthetic cathinones", sub: "mephedrone, 'bath salts'", nt: "dopamine", kind: "block", power: 1, h: [0, .25, .6, .9],
    gist: "Laboratory-made stimulants that flood the reward signal, with unpredictable contents.",
    brain: ["Some of these block the clean-up of the reward signal as cocaine does; others force it out of the cell as meth does.", "What a given batch contains is uncertain."],
    person: ["A short, intense high with strong urges to take more.", "Agitation, overheating, paranoia and violent confusion are reported more often than with other stimulants."],
    course: ["Because the effect is brief, it is taken again and again in one session.", "Compulsive use can develop quickly."],
    rec: ["A hard crash: exhaustion, low mood, anxiety and sometimes lingering paranoia.", "Sleep and mood stay disturbed, and craving is strong.", "Mood and thinking improve as the reward system recovers.", "Most people recover well. Long-term effects are poorly studied."] },

  { id: "cannabis", g: 4, name: "Cannabis", sub: "marijuana, hashish", nt: "dopamine", kind: "drive", power: 1.4, h: [.1, .55, .95, 1],
    gist: "Cannabis loosens the brain's fine-tuning, and the reward signal rises a little.",
    brain: ["The brain has its own cannabis-like chemicals that fine-tune how strongly cells talk. THC swamps that system.", "One result is that the cells holding the reward system back go quiet, so the reward signal rises modestly."],
    person: ["Relaxation, an altered sense of time, heightened senses and appetite.", "Also slower reactions, weaker short-term memory and, in some people, anxiety or paranoia.", "High doses can trigger a short psychotic episode in some people."],
    course: ["With daily use the brain removes some of the docking sites THC uses. The effect weakens, more is needed, and motivation and memory can dull.", "Roughly one in four users, and about one in three who use weekly or daily, develop a problem with it; the risk is higher when use starts young."],
    rec: ["Irritability, restlessness, poor appetite and trouble falling asleep.", "Sleep is the hardest part: broken nights and vivid, strange dreams. Mood swings and craving peak in the first week and ease over the next two or three.", "In a small brain-scan study of men who smoked daily, these docking sites were back to normal in most brain regions after about four weeks without cannabis. Memory and motivation sharpen.", "For most people nothing lasting remains. Heavy use that began in adolescence may leave subtler effects."] },

  { id: "synthcann", g: 4, name: "Synthetic cannabinoids", sub: "Spice, K2, bonzai", nt: "dopamine", kind: "drive", power: 2.2, h: [0, .3, .7, .95],
    gist: "These hit the same system as cannabis, many times harder.",
    brain: ["Laboratory-made chemicals sprayed onto plant material. They use the same docking sites as THC but switch them fully on.", "The compounds and their strength vary from batch to batch."],
    person: ["Sometimes a cannabis-like high. Often a racing heart, vomiting or panic; sometimes seizures or hours of psychosis.", "Kidney injury and deaths have been reported."],
    course: ["More is needed very quickly, and use can become hourly.", "Case reports describe stronger dependence and harsher withdrawal than with cannabis."],
    rec: ["Anxiety, sweating, nausea, no sleep and strong craving. Seizures or psychotic symptoms are possible.", "Mood swings, poor sleep and craving continue for several weeks.", "The brain's own system and mood recover, and thinking clears.", "Most people recover. Some who experienced psychosis need longer treatment."] },

  { id: "lsd", g: 5, name: "LSD", sub: "acid", nt: "serotonin", kind: "agonist", power: 1, h: [.6, 1, 1, 1], after: true,
    gist: "LSD imitates the brain's mood signal and holds its receivers on for hours.",
    brain: ["LSD fits the receivers meant for the brain's mood signal and stays attached for hours, so the next cell is switched on without anything being sent.", "This changes how parts of the brain talk to each other."],
    person: ["Altered perception, thought and sense of self for eight to twelve hours.", "The experience can be profound or terrifying, and judgement is impaired throughout."],
    course: ["The brain adjusts almost at once: the same amount the next day does little.", "LSD does not cause physical dependence or withdrawal and is not considered addictive."],
    rec: ["Tiredness, and either an afterglow or unease. The receivers return to normal within days.", "Most people notice nothing further. A few have brief visual echoes or anxiety.", "Rarely, visual disturbances persist. In people prone to psychosis, an episode can be triggered.", "No lasting brain changes are expected for most people."] },

  { id: "psilocybin", g: 5, name: "Psilocybin", sub: "magic mushrooms", nt: "serotonin", kind: "agonist", power: 1, h: [.7, 1, 1, 1], after: true,
    gist: "Mushrooms imitate the brain's mood signal for a few hours.",
    brain: ["The body turns psilocybin into a chemical that fits the receivers for the brain's mood signal and switches them on directly, as LSD does but for a shorter time."],
    person: ["Altered perception, emotion and sense of self for four to six hours.", "Fear and confusion are possible, and judgement is impaired."],
    course: ["The brain adjusts after a single use, and the adjustment fades within days.", "It does not cause physical dependence and is not considered addictive."],
    rec: ["Tiredness and a reflective or unsettled mood for a day or two.", "Most people notice nothing further.", "Rarely, anxiety or visual disturbances persist. In people prone to psychosis, an episode can be triggered.", "No lasting brain changes are expected for most people."] },

  { id: "ketamine", g: 5, name: "Ketamine", sub: "an anaesthetic", nt: "glutamate", kind: "antagonist", power: 1, h: [.1, .45, .8, .95],
    gist: "Ketamine plugs the receivers for the brain's go signal, cutting parts of the brain off from each other.",
    brain: ["Ketamine blocks one of the main receivers for the brain's go signal.", "Messages between parts of the brain are interrupted, which is felt as detachment from the body and the surroundings."],
    person: ["Floating, numbness and distorted time; in larger amounts, complete detachment.", "Vomiting while sedated and accidents are the immediate dangers."],
    course: ["More is needed quickly. Regular heavy use damages the bladder, sometimes permanently, and dulls memory.", "Dependence is mostly psychological but can be strong."],
    rec: ["Craving, low mood, anxiety and poor sleep. Physical withdrawal is usually mild.", "Mood and sleep even out. Bladder pain may ease if use stopped early enough.", "Memory and concentration improve.", "Thinking usually recovers. Severe bladder damage may not fully heal."] },

  { id: "nitrous", g: 5, name: "Nitrous oxide", sub: "laughing gas", nt: "glutamate", kind: "antagonist", power: .7, h: [.3, .5, .75, .9],
    gist: "Laughing gas briefly blocks the brain's go signal, and heavy use starves the nerves.",
    brain: ["The gas blocks receivers for the brain's go signal and sets off the body's own painkillers. The effect lasts a minute or two."],
    person: ["Brief euphoria, laughter and dizziness.", "Breathed straight from a canister or in a closed space, it can starve the brain of oxygen."],
    course: ["Heavy, repeated use switches off the body's vitamin B12, even when blood levels look normal. Nerves need it to keep their insulation.", "Numbness, tingling and trouble walking can follow."],
    rec: ["There is little withdrawal. Craving and low mood are possible after heavy use.", "With treatment and vitamin B12, numbness and weakness often begin to improve.", "Nerves repair slowly. Walking and sensation continue to recover.", "Many people recover, but some are left with lasting numbness or weakness."] },
];
const BY_ID = Object.fromEntries(DRUGS.map((d) => [d.id, d]));

/* ================================================================= model */
const W = 720, H = 500, PRE_Y = 236, POST_Y = 344, LEFT = 130, RIGHT = 590, STEP = 6.5;
const X0 = 96, X1 = 624;                                 // the part of the scene that is shown
const T_SLOTS = [158, 204, 250, 470, 516, 562];
const R_SLOTS = Array.from({ length: 10 }, (_, i) => 176 + i * 40.9);
const T_DROP = [1, 4], R_DROP = [4, 1, 8, 6];          // which ones disappear first as the cell adapts

/**
 * State of the two cells for a drug at a moment in its story.
 * phase: "first" (first use), "chronic" (after long use, drug present), "recovery" (drug absent; h = how far recovered).
 */
function condition(drug, phase, h = 0) {
  const p = { nT: 6, nR: 10, quantum: 5, fireEvery: 54, blocked: 0, reverse: false, efflux: 0, vesicle: 1,
              agonist: 0, plugged: 0, gain: 1, upstream: false, atRelease: false, drug: false };
  if (!drug) return p;
  const a = phase === "first" ? 0 : phase === "chronic" ? 1 : 1 - h;       // how adapted the cells are
  const on = phase !== "recovery"; p.drug = on;
  const k = drug.kind, pw = drug.power;
  if (k === "block" || k === "release" || k === "drive") {                  // reward-type adaptation
    p.nR = Math.round(10 - 3 * a); p.quantum = 5 - 1.5 * a; p.vesicle = 1 - .45 * a;
    if (drug.toxic) p.nT = Math.round(6 - 2 * a);
  }
  if (k === "block" && on) p.blocked = p.nT;
  if (k === "release" && on) {
    p.reverse = true; p.efflux = pw * (.06 - .028 * a);
    p.vesicle = Math.min(p.vesicle, 1 - .7 * Math.min(1, pw)); p.quantum *= 1 - .6 * Math.min(1, pw);
  }
  if (k === "drive" && on) { p.fireEvery = Math.round(54 / pw); p.upstream = true; }
  if (k === "potentiate") { p.nR = Math.round(10 - 3 * a); if (on) p.gain = pw; }
  if (k === "agonist") { p.nR = Math.round(10 - 3 * a); if (on) p.agonist = Math.round(.5 * p.nR); }
  if (k === "antagonist") { p.quantum = 5 + 1.2 * a; if (on) p.plugged = Math.round(6 * pw * (1 - .25 * a)); }
  if (k === "dampen") { p.quantum = 5 + 2.2 * a; if (on) { p.quantum *= .5; p.atRelease = true; } }
  return p;
}

class Synapse {
  constructor(p, rng = Math.random) {
    this.p = p; this.rng = rng; this.t = 0; this.particles = []; this.burst = 0; this.flash = 0;
    const tKeep = T_SLOTS.map((_, i) => i).filter((i) => !T_DROP.slice(0, 6 - p.nT).includes(i));
    this.transporters = tKeep.map((i, n) => ({ x: T_SLOTS[i], blocked: n < p.blocked, pulse: 0 }));
    const rKeep = R_SLOTS.map((_, i) => i).filter((i) => !R_DROP.slice(0, 10 - p.nR).includes(i));
    this.receptors = rKeep.map((i) => ({ x: R_SLOTS[i], busy: 0, drug: null }));
    const order = this.receptors.map((_, i) => i).sort((x, y) => ((x * 7) % 10) - ((y * 7) % 10));   // spread drug-held receivers out
    order.slice(0, p.agonist).forEach((i) => { this.receptors[i].drug = "on"; });
    order.slice(0, p.plugged).forEach((i) => { this.receptors[i].drug = "off"; });
  }
  gauss() { return (this.rng() + this.rng() + this.rng() + this.rng() - 2) * 1.2; }
  release(n) {
    n = Math.floor(n) + (this.rng() < n % 1 ? 1 : 0);
    for (let i = 0; i < n; i++) this.particles.push({ x: 310 + this.rng() * 100, y: PRE_Y + 4 + this.rng() * 6, bound: null });
    this.flash = 10;
  }
  triggerBurst() { this.burst = 6; }
  step() {
    const p = this.p; this.t++;
    if (this.flash) this.flash--;
    if (this.t % (this.burst > 0 ? 9 : p.fireEvery) === 0) { this.release(p.quantum); if (this.burst > 0) this.burst--; }
    for (const tr of this.transporters) {
      if (tr.pulse) tr.pulse--;
      if (p.reverse && this.rng() < p.efflux) { this.particles.push({ x: tr.x + this.gauss() * 3, y: PRE_Y + 5, bound: null }); tr.pulse = 8; }
    }
    for (const r of this.receptors) if (r.busy) r.busy--;
    const next = [];
    for (const q of this.particles) {
      if (q.bound) { if (q.bound.busy > 0) { next.push(q); continue; } q.bound = null; q.y = POST_Y - 12; }
      q.x += this.gauss() * STEP; q.y += this.gauss() * STEP;
      if (q.x < LEFT || q.x > RIGHT) { if (this.rng() < .07) continue; q.x = q.x < LEFT ? 2 * LEFT - q.x : 2 * RIGHT - q.x; }
      if (this.rng() < .0006) continue;
      if (q.y < PRE_Y + 3) {
        const tr = this.transporters.find((k) => Math.abs(k.x - q.x) < 21);
        if (tr && !tr.blocked && !p.reverse && this.rng() < .9) { tr.pulse = 8; continue; }
        q.y = 2 * (PRE_Y + 3) - q.y;
      }
      if (q.y > POST_Y - 4) {
        const r = this.receptors.find((k) => !k.busy && !k.drug && Math.abs(k.x - q.x) < 12);
        if (r && this.rng() < .45) { r.busy = 22 + Math.floor(this.rng() * 26); q.bound = r; q.x = r.x; q.y = POST_Y - 7; }
        else q.y = 2 * (POST_Y - 4) - q.y;
      }
      next.push(q);
    }
    this.particles = next;
  }
  level() { return this.particles.length; }
  signal() { return this.receptors.filter((r) => r.busy || r.drug === "on").length * this.p.gain; }
}

function calibrate() {                                   // long-run averages of the healthy cells: the 1x reference
  let seed = 7; const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const s = new Synapse(condition(null), rng); let level = 0, sig = 0, n = 0;
  for (let i = 0; i < 9000; i++) { s.step(); if (i > 1000) { level += s.level(); sig += s.signal(); n++; } }
  return { level: level / n, signal: sig / n };
}
