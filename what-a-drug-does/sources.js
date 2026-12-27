"use strict";
/* Sources the page's factual claims were checked against, grouped. Each entry: [what it supports, source name, url]. */
const SOURCES = [
  ["In general", [
    ["How drugs interfere with sending, receiving and clearing signals; tolerance; that addiction is treatable and relapse is not failure", "NIDA, Drugs, Brains, and Behavior: The Science of Addiction", "https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/drugs-brain"],
    ["The blunted reward response in addiction, and that the brain's changes are not immediately reversed", "Volkow, Koob and McLellan, New England Journal of Medicine, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6135257/"],
    ["That most relapses happen in the first weeks and months", "Sinha, Current Psychiatry Reports, 2011", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3674771/"],
    ["That longer abstinence makes sustained abstinence more likely", "Dennis, Foss and Scott, Evaluation Review, 2007", "https://pubmed.ncbi.nlm.nih.gov/17986709/"],
  ]],
  ["Nicotine", [
    ["Speed of nicotine reaching the brain; withdrawal within hours", "NIDA, Tobacco, Nicotine, and E-Cigarettes", "https://nida.nih.gov/publications/research-reports/tobacco-nicotine-e-cigarettes/nicotine-addictive"],
    ["Extra nicotine receptors returning to non-smoker levels after 6 to 12 weeks (19 smokers)", "Cosgrove and colleagues, Archives of General Psychiatry, 2009", "https://pubmed.ncbi.nlm.nih.gov/19487632/"],
    ["Course of withdrawal symptoms", "US National Cancer Institute", "https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet"],
    ["Health benefits that continue for years after quitting", "CDC", "https://www.cdc.gov/tobacco/about/benefits-of-quitting.html"],
  ]],
  ["Alcohol and sedatives", [
    ["Alcohol's effects on the brain and recovery with abstinence", "NIAAA", "https://www.niaaa.nih.gov/health-professionals-communities/core-resource-on-alcohol/neuroscience-brain-addiction-and-recovery"],
    ["Timing and dangers of alcohol withdrawal", "American Family Physician, 2021", "https://www.aafp.org/pubs/afp/issues/2021/0900/p253.html"],
    ["Alcohol blackouts", "NIAAA", "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/interrupted-memories-alcohol-induced-blackouts"],
    ["Benzodiazepine dependence, withdrawal seizures and danger with opioids or alcohol", "US FDA boxed warning", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-requiring-boxed-warning-updated-improve-safe-use-benzodiazepine-drug-class"],
    ["That benzodiazepine tolerance is not simply a loss of receptors", "Vinkers and Olivier, 2012", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276"],
    ["GHB: action, narrow safety margin with other sedatives, severe withdrawal", "Merck Manual", "https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/gamma-hydroxybutyrate"],
    ["GHB relapse after detoxification", "Dijkstra and colleagues, 2017", "https://pubmed.ncbi.nlm.nih.gov/27923198/"],
    ["Pregabalin: site of action, breathing risk with opioids, withdrawal", "Lyrica prescribing information (DailyMed)", "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=d4734e7d-5079-455e-8ff5-8f4539c998a9"],
    ["Inhalants: sudden death, lasting effects", "NIDA", "https://nida.nih.gov/research-topics/inhalants"],
    ["Solvents: oxygen starvation, nerve damage with chronic heavy use", "Merck Manual", "https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/volatile-solvents"],
  ]],
  ["Opioids", [
    ["Heroin's effects and long-term changes", "NIDA, Heroin Research Report", "https://nida.nih.gov/publications/research-reports/heroin/what-are-long-term-effects-heroin-use"],
    ["Fentanyl potency and its presence in other drugs", "CDC, Fentanyl Facts", "https://www.cdc.gov/stop-overdose/caring/fentanyl-facts.html"],
    ["Tolerance, dependence and the withdrawal overshoot", "Kosten and George, 2002", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2851054/"],
    ["Withdrawal timing; treatment with buprenorphine and methadone", "SAMHSA TIP 63", "https://nida.nih.gov/sites/default/files/tip-63.pdf"],
    ["Risk of death in and out of treatment", "Sordo and colleagues, BMJ, 2017", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5421454/"],
    ["Loss of tolerance and overdose after a break", "World Health Organization", "https://www.who.int/news-room/fact-sheets/detail/opioid-overdose"],
    ["Naloxone", "NIDA", "https://nida.nih.gov/publications/drugfacts/naloxone"],
    ["Fentanyl lingering in the body; difficulty starting buprenorphine", "Review, 2023", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10593981/"],
    ["Kratom", "NIDA", "https://nida.nih.gov/research-topics/kratom"],
    ["Kratom safety warnings", "US FDA", "https://www.fda.gov/news-events/public-health-focus/fda-and-kratom"],
  ]],
  ["Stimulants", [
    ["Loss of dopamine transporters in methamphetamine users and partial recovery after 12 to 17 months (5 people rescanned)", "Volkow and colleagues, Journal of Neuroscience, 2001", "https://pubmed.ncbi.nlm.nih.gov/11229977/"],
  ]],
  ["Cannabis", [
    ["Cannabis effects, problem use, psychosis", "NIDA", "https://nida.nih.gov/research-topics/cannabis-marijuana"],
    ["Receptor loss and recovery after about four weeks (14 men rescanned)", "Hirvonen and colleagues, Molecular Psychiatry, 2012", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3223558/"],
    ["Blunted dopamine response in heavy users", "Volkow and colleagues, PNAS, 2014", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4121778/"],
    ["Cannabis withdrawal", "Bonnet and Preuss, 2017", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5414724/"],
    ["That CBD has not been shown to soften THC's effects", "Englund and colleagues, 2023", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10156730/"],
    ["Synthetic cannabinoids: strength, harms, withdrawal", "Cooper, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923337/"],
  ]],
  ["Psychedelics and dissociatives", [
    ["LSD and psilocybin: action, tolerance, risks", "NIDA", "https://nida.nih.gov/research-topics/psychedelic-dissociative-drugs"],
    ["Pharmacology of psychedelics", "Nichols, Pharmacological Reviews, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4813425/"],
    ["Ketamine: effects on heart rate and blood pressure, bladder damage, tolerance", "Ketalar prescribing information (US FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/016812s051lbl.pdf"],
    ["Ketamine's antidepressant mechanisms", "Zanos and Gould, 2018", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5999402/"],
    ["Ketamine bladder damage", "Review, 2022", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9476224/"],
    ["Nitrous oxide, vitamin B12 and nerve damage", "Review, 2022", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9015005/"],
  ]],
];
