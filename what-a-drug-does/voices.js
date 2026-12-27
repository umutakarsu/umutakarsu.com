"use strict";
/* Real testimony. Every quotation here was copied from the page named beside it; none is paraphrased or reconstructed.
   Slots: A = what dependence is like or why stopping is hard, B = withdrawal and the first days or weeks,
   C = later recovery. Each entry: [slot, quotation, speaker, source, url]. */
const QUOTES = {
  nicotine: [
    ["A", "Everything revolved around the ability to smoke. I was a prisoner to my addiction.", "Elizabeth B.", "CDC, Tips From Former Smokers", "https://www.cdc.gov/tobacco/campaign/tips/stories/elizabeth-b.html"],
    ["A", "It was the first thing. I would get less food. I would not pay my bills. I'd be late with my rent. Cigarettes came first.", "“Ash”, research participant", "Roennfeldt and colleagues, Health Expectations, 2025", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12335851/"],
    ["B", "…I started to cry because of little things, although I am usually not someone who starts crying, that was bad, tragic…and the irritability, I could not bear anything, I had to cry the entire time and was furious…", "A woman with ADHD, research participant", "Liebrenz and colleagues, BMC Psychiatry, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4932755/"],
    ["B", "…and stopping is so tedious, it fills your mind all day and all night, that you are always thinking about it…", "A research participant", "Liebrenz and colleagues, BMC Psychiatry, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4932755/"],
    ["C", "I could watch a movie without leaving and fly on a plane. I couldn't do these things before because I had to leave to smoke.", "“Cameron”, research participant", "Roennfeldt and colleagues, Health Expectations, 2025", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12335851/"],
    ["C", "When I have a bad day or feel a little stressed out, I just go for a run and I’m back on track.", "Rebecca M.", "CDC, Tips From Former Smokers", "https://www.cdc.gov/tobacco/campaign/tips/stories/rebecca.html"],
  ],
  alcohol: [
    ["A", "Well, what made me come [to substance use treatment] was I was at the point where I was having to have a drink first thing in the morning just to stop the shakes…I got tired of it.", "A US military veteran, research participant", "Pomales and colleagues, Journal of Behavioral Medicine, 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13675151/"],
    ["A", "I would just keep saying I would quit and I didn’t.", "Sarah Hepola, author of Blackout", "Salon, 2015", "https://www.salon.com/2015/06/21/the_drunkards_loop_how_one_writer_fought_her_way_back_from_blackout_alcoholism"],
    ["B", "I get super shaky. I get really sweaty. Like really nauseous. I’ve had a history of seizures. …I have tactile hallucinations.", "A US military veteran, research participant", "Pomales and colleagues, Journal of Behavioral Medicine, 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13675151/"],
    ["B", "I didn’t want to quit, I really, really didn’t — I felt like I was losing my social circle, and the happiness I had known. I was deeply unhappy for that year, and probably into the second year.", "Sarah Hepola, on her first year sober", "Salon, 2015", "https://www.salon.com/2015/06/21/the_drunkards_loop_how_one_writer_fought_her_way_back_from_blackout_alcoholism"],
    ["C", "A big part of the word recovering had to do with ongoingness. It’s never fully finished and I wanted to ponder that.", "Leslie Jamison, author of The Recovering", "Harvard Gazette, 2018", "https://news.harvard.edu/gazette/story/2018/04/qa-with-harvard-grad-leslie-jamison-on-her-new-book-the-recovering"],
    ["C", "She [daughter] might have forgiven me but I won’t forgive myself. And that drives me not to drink again.", "A UK Army veteran, research participant", "Barrington and colleagues, BMJ Military Health, 2023", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11877041/"],
  ],
  cannabis: [
    ["A", "Honestly, I was relieved because I’d wanted to stop for ages and didn’t even enjoy it anymore. I just couldn’t break the habit.", "Tom, 34", "VICE, 2018", "https://www.vice.com/en/article/how-quitting-weed-changed-my-life"],
    ["B", "The loss of appetite combined with vomiting has caused me to lose huge amounts of weight, and the fever dreams have been disrupting my sleep schedule tremendously.", "“Sebastian”, 22, two weeks after stopping", "MEL Magazine, 2022", "https://melmagazine.com/en-us/story/marijuana-withdrawal-symptoms"],
    ["C", "Had I known of the devastating effects weed would have on me I would have never taken that first hit.", "“Jake”, about ten months after stopping", "Scientific American, 2012", "https://www.scientificamerican.com/blog/white-noise/letter-from-a-marijuana-addict/"],
  ],
  synthcann: [
    ["A", "Spice scares the shit out of me but when I get the urge to score some more, it’s not that I forget about the scary signs, I just make the effort to forget them.", "A man of 35, writing from prison", "Corazza and colleagues, Frontiers in Psychiatry, 2020", "https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2020.00460/full"],
    ["B", "But then you wake up and rattle [withdraw] off it, so you take more.", "“Shaun”, 24, sleeping rough in Manchester", "Big Issue North, 2017", "https://www.bigissuenorth.com/features/2017/06/racked-by-spice/"],
    ["C", "...since moving in with my new padmate, I feel more encouraged to stay away from it, I’m back in the gym, I’ve got myself a job on the wing and I’m doing much better.", "A man of 35, writing from prison", "Corazza and colleagues, Frontiers in Psychiatry, 2020", "https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2020.00460/full"],
  ],
  ketamine: [
    ["A", "The cravings feel like you have someone else in your brain controlling everything you do and there’s nothing you can do about it", "Dahlia, 28", "Dazed, 2024", "https://www.dazeddigital.com/life-culture/article/62722/1/the-dark-reality-of-ketamine-addiction-drugs-harm-reduction"],
    ["C", "I have to wear incontinence pads, I have an incontinence sheet on my bed. I can’t work because of the physical pain and I have to take a bath every day to help soothe the pain for a minimum of three hours", "Amber, 26, more than eight months after stopping", "Dazed, 2024", "https://www.dazeddigital.com/life-culture/article/62722/1/the-dark-reality-of-ketamine-addiction-drugs-harm-reduction"],
  ],
  nitrous: [
    ["A", "I kept saying to myself: this is my last balloon, this is the last balloon, this is…. Nitrous oxide makes everything shit. It makes you reckless. But what did I have to lose?", "A woman of 19, research participant", "Nabben and colleagues, Int. J. Environ. Res. Public Health, 2021", "https://www.mdpi.com/1660-4601/18/11/5574/htm"],
    ["C", "My spine is so depleted. I got lesions all up and down my spine", "David Warwick, two months after stopping, using a wheelchair", "KPTV, 2025", "https://www.kptv.com/2025/11/04/its-not-whipped-cream-culinary-product-causing-paralysis/"],
    ["C", "They (the Jellinek addiction facility) really helped me and gave me an insight into how it works for me when I crave nitrous oxide. It helped me get to know my behaviour better.", "A man of 29, research participant", "Nabben and colleagues, Int. J. Environ. Res. Public Health, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8197142/"],
  ],
  lsd: [
    ["A", "As I looked away, I immediately realized that the light from the digital clock was streaking.", "A man describing the morning after taking LSD in 1987; the disturbance lasted for years", "The New Yorker, 2013", "https://www.newyorker.com/tech/annals-of-technology/a-trip-that-doesnt-end"],
  ],
  psilocybin: [
    ["A", "I always see static. It never goes away.", "“Heather”, diagnosed with a lasting visual disturbance after psilocybin in a clinical trial", "UC Berkeley Center for the Science of Psychedelics, 2024", "https://psychedelics.berkeley.edu/altered-states-the-longest-trip/"],
  ],
  heroin: [
    ["A", "Quitting heroin was my plan every night when I went to sleep. But when morning came, I’d rarely last an hour, let alone the day, before finding a way to get heroin.", "Brian Rinker", "KFF Health News, 2019", "https://kffhealthnews.org/news/what-dope-sick-really-feels-like/"],
    ["A", "When you're using heroin there's a point where you are either sick because you don't have it, or you do enough to feel okay like a normal human being", "“Rachel”, 31, research participant", "Krowka and Aller, Public Health Nursing, 2025", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11895412/"],
    ["B", "I spent the next three days shut up in a room as my body and mind began to unravel. I barely slept and there was plenty of diarrhea and vomiting.", "Brian Rinker", "KFF Health News, 2019", "https://kffhealthnews.org/news/what-dope-sick-really-feels-like/"],
    ["C", "I don't have to wake up and break the law in order to get enough money to do what I have to do. I make good money and I get to keep it", "“Mike”, 33, research participant", "Krowka and Aller, Public Health Nursing, 2025", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11895412/"],
  ],
  fentanyl: [
    ["A", "I would wake up in the morning, and my legs would be shaking. I would be sweating, and I realized that I need this every day now, and I just never put it down.", "Marisa Delles", "CNN, 2025", "https://krdo.com/news/2025/04/01/a-way-out-life-after-fentanyl-is-full-of-hope-and-heartbreak-for-these-four-women-2/"],
    ["B", "[Withdrawal] is the number one reason that I never stopped using. … I would beg God to help me get through it. I wanted to be clean so bad, but … it’s too hard.", "Marisa Delles", "CNN, 2025", "https://krdo.com/news/2025/04/01/a-way-out-life-after-fentanyl-is-full-of-hope-and-heartbreak-for-these-four-women-2/"],
    ["B", "Think of the worst flu that you have ever had and amplify that times 100,", "Jen Gauthier", "CNN, 2025", "https://krdo.com/news/2025/04/01/a-way-out-life-after-fentanyl-is-full-of-hope-and-heartbreak-for-these-four-women-2/"],
    ["C", "It is still there. I have accepted that whatever I have to do to be sober and be here for my baby and myself, I’m going to do it.", "Jen Gauthier, nearly three years into treatment", "CNN, 2025", "https://krdo.com/news/2025/04/01/a-way-out-life-after-fentanyl-is-full-of-hope-and-heartbreak-for-these-four-women-2/"],
  ],
  rxopioids: [
    ["A", "It went well for a week or two. But then, the smallest thing happening could cause me to take an extra pill.", "A man in his sixties, research participant", "Davies and colleagues, BMJ Open, 2023", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10729188/"],
    ["B", "It got worse over the first few days, and so we start to get really freaked out, because I feel like I've got the worst flu I've ever had multiplied by some order of magnitude.", "Travis Rieder, bioethicist, on stopping prescribed opioids after an accident", "NPR Fresh Air, 2019", "https://www.wlrn.org/npr-breaking-news/2019-07-08/motorcycle-crash-shows-bioethicist-the-dark-side-of-quitting-opioids-alone"],
    ["C", "I think it was kind of a combination of all those different things, the GP and the counselling, the time off work, everything sort of came together.", "A woman who had been dependent on codeine, research participant", "Kinnaird and colleagues, BMJ Open, 2019", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6500317/"],
  ],
  kratom: [
    ["A", "After a few years my personality began to fade, I became a shell of a person, and all I could think about was having my next dose of kratom.", "Christina Galindo", "Written testimony to the North Dakota Legislative Assembly, 2025", "https://ndlegis.gov/assembly/69-2025/testimony/HJUD-1101-20250113-28471-F-GALINDO_CHRISTINA.pdf"],
    ["B", "Once the physical withdrawals subsided is when the mental aspect kicked in. A mix of debilitating anxiety, crippling depression and hours of crying.", "Kelly Rinaldi", "Written testimony to the North Dakota Legislative Assembly, 2025", "https://ndlegis.gov/assembly/69-2025/testimony/HJUD-1101-20250113-28473-F-RINALDI_KELLY.pdf"],
    ["C", "It changed everything for me to hear other people telling my story for the first time.", "Hilary Tesluck", "Fox News Digital, 2026", "https://www.foxnews.com/health/woman-kratom-addiction-spiraled-capsules-100-day-zombie-shell-myself"],
  ],
  meth: [
    ["A", "The fact was, I couldn't just stop. That sounds like a cop-out, but it's the truth. It's like I'm being held captive by some insatiable monster that will not let me stop.", "Nic Sheff", "Tweak, 2008", "https://www.bookreporter.com/reviews/tweak-growing-up-on-methamphetamines/excerpt"],
    ["A", "Whenever he was late or failed to call, I assumed catastrophe. He was dead. Always dead.", "David Sheff, Nic’s father", "Beautiful Boy, 2008", "https://www.npr.org/2010/01/01/175612119/excerpt-beautiful-boy"],
    ["B", "They put you down. You just want to sleep for weeks, and you don't even have energy to get up and try to get life back together…", "A participant stopping opioids and methamphetamine together", "Teadt and Newman, University of Washington ADAI, 2021", "https://adai.uw.edu/wordpress/wp-content/uploads/MethInterviewsReport2021.pdf"],
    ["C", "I always thought that getting sober was gonna mean having to live this second-tier, consolation prize life … and 15 years later, I can say that that’s not the case at all.", "Nic Sheff", "The Tufts Daily, 2024", "https://www.tuftsdaily.com/article/2024/10/nic-scheff-author-of-tweak-discusses-addiction-recovery-during-tisch-college-event"],
    ["C", "I mean, all these other things are great, but the main thing is that he's alive. There were so many times when I didn't think he was going to make it.", "David Sheff, Nic’s father", "NPR Fresh Air, 2018", "https://www.npr.org/transcripts/658781285"],
  ],
  cocaine: [
    ["A", "Even if it was the first call of the night, we would say, \"You got any more?\" because there would always be more — more need, more coke, more calls.", "David Carr", "The Night of the Gun, 2008", "https://www.npr.org/93514461"],
    ["A", "I couldn't imagine a life without the drugs and I couldn't - and I knew that there was no manageable life with drugs.", "Bill Clegg", "NPR All Things Considered, 2010", "https://www.npr.org/transcripts/128133233"],
    ["B", "...every morning I would just feel so down and depressed and everything would just seem a thousand times worse, but then I’d go out and do it again and that’s all I wanted to do...", "Mary Ann, 20", "University of Oxford, Health Experiences Insights", "https://hexi.ox.ac.uk/drugs-and-alcohol/cocaine"],
    ["C", "It's very difficult for me to remember the pleasure in the drug because it was so despairing and paranoid and frightened and panicked and horrible, which is a gift that that is my only memory of it now.", "Bill Clegg", "NPR All Things Considered, 2010", "https://www.npr.org/transcripts/128133233"],
  ],
  rxstim: [
    ["A", "I feel like I cannot remember who I was, or how it felt, to go one minute of the day not on Adderall.", "A mother writing anonymously on a forum for people quitting Adderall", "Quoted in “Generation Adderall”, The New York Times Magazine, 2016, as excerpted in The Week", "https://theweek.com/articles/663667/confessions-former-adderall-addict"],
    ["B", "During my first weeks of finally giving up Adderall, the fatigue was as real as it had been before, the effort required to run even a tiny errand momentous, the gym unthinkable.", "Casey Schwartz", "“Generation Adderall”, The New York Times Magazine, 2016, as excerpted in The Week", "https://theweek.com/articles/663667/confessions-former-adderall-addict"],
    ["C", "I was 30 by the time I got off Adderall for good. This statement horrifies me even now, more than three years later, recognizing the amount of precious time I gave away to that drug.", "Casey Schwartz", "“Generation Adderall”, The New York Times Magazine, 2016, as excerpted in The Week", "https://theweek.com/articles/663667/confessions-former-adderall-addict"],
  ],
  mdma: [
    ["A", "Over a period of time just completely smashing out drugs like in general but mainly ecstasy that’s the main thing that ruins, that ruined me at the stage in my life...", "Harry", "University of Oxford, Health Experiences Insights", "https://hexi.ox.ac.uk/drugs-and-alcohol/ecstasy"],
    ["B", "...I became seriously worried that like ecstasy which is the drug I took, had kind of done some serious permanent damage.", "Rio, 21", "University of Oxford, Health Experiences Insights", "https://hexi.ox.ac.uk/depression-and-low-mood/rio-interview-37"],
  ],
  cathinones: [
    ["A", "Mood swings, you know, in a state of anxiety at times when I couldn't get any gear [mephedrone].", "An interviewee in Scotland", "Scottish Government report on new psychoactive substances, 2016", "https://www.gov.scot/publications/understanding-patterns-use-motives-harms-new-psychoactive-substances-scotland/pages/10/"],
    ["B", "It was the worst comedown I've ever had in my life.... I felt so disgusting.", "An interviewee in Scotland", "Scottish Government report on new psychoactive substances, 2016", "https://www.gov.scot/publications/understanding-patterns-use-motives-harms-new-psychoactive-substances-scotland/pages/10/"],
    ["C", "Losing my son. They were gonna take him off me. And I just couldn't, I wouldn't have been able to live with myself.", "An interviewee in Scotland, on what made them stop", "Scottish Government report on new psychoactive substances, 2016", "https://www.gov.scot/publications/understanding-patterns-use-motives-harms-new-psychoactive-substances-scotland/pages/10/"],
  ],
  benzos: [
    ["A", "It is the same like being heroin addicted, I build my own prison, I can not spontaneously decide what I want to do, where I want to go… I always have to check that I have enough drugs on me…", "A research participant", "Liebrenz and colleagues, BMC Psychiatry, 2015", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4443548/"],
    ["B", "When I did the withdrawal at home, there were days when you could not leave the house because you were shaking so strongly, so you just stayed in.", "A research participant", "Liebrenz and colleagues, BMC Psychiatry, 2015", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4443548/"],
    ["C", "That's eight years that I could have. God knows, maybe I would have met someone, maybe I would have had a baby. That was my prime eight years.", "Stevie Nicks, on Klonopin", "Fox News, 2011", "https://www.foxnews.com/entertainment/exclusive-stevie-nicks-says-doc-almost-killed-her-ruined-chance-of-becoming-a-mom"],
    ["C", "There have been a few nights where I've thought about it: 'Maybe I should just take one pill anyways?'", "A research participant, after stopping", "Burmester and colleagues, BMC Psychiatry, 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13651171/"],
  ],
  ghb: [
    ["A", "When it came to Monday morning, I'd have to go to work so I'd do a shot just to kind of level me out and stop the shakes.", "“Olivia”", "TheJournal.ie, 2020", "https://www.thejournal.ie/ghb-drug-addiction-ireland-5024577-Mar2020/"],
    ["B", "Now, I've heard people talk about DT and all the rest of it. It's the most horrific thing I've ever been through in my life.", "“Olivia”", "TheJournal.ie, 2020", "https://www.thejournal.ie/ghb-drug-addiction-ireland-5024577-Mar2020/"],
    ["B", "If you have to use at night, you never reach REM sleep, so my head was a mess. What's real, what's true? It drove me mad. I felt like a zombie.", "Maryvonne", "VICE, 2018", "https://www.vice.com/en/article/people-are-taking-a-date-rape-drug-recreationally-and-getting-addicted/"],
    ["C", "The craving is still there now, but it's getting weaker and weaker.", "Maryvonne", "VICE, 2018", "https://www.vice.com/en/article/people-are-taking-a-date-rape-drug-recreationally-and-getting-addicted/"],
    ["C", "My life is very simple – no drama, no hassle, no nothing. Everything's really good.", "“Olivia”", "TheJournal.ie, 2020", "https://www.thejournal.ie/ghb-drug-addiction-ireland-5024577-Mar2020/"],
  ],
  gabapentinoids: [
    ["A", "They're ruling my life like. They are ruling my life. I won't go anywhere without…", "A woman, research participant", "Brennan and Van Hout, Heroin Addiction and Related Clinical Problems, 2020", "https://researchonline.ljmu.ac.uk/id/eprint/11980/"],
    ["B", "It wasn't a slight... withdrawal. It was horrible. I couldn't hold anything in my body. If I wasn't crying, I was throwing up. I had no energy at all.", "A man, research participant", "Brennan and Van Hout, Heroin Addiction and Related Clinical Problems, 2020", "https://researchonline.ljmu.ac.uk/id/eprint/11980/"],
    ["B", "Even so, the final reduction to zero was tough; for about a week my body was craving the drug as many of the original withdrawal symptoms returned.", "Dr Muiris Houston, on stopping prescribed pregabalin", "The Irish Times, 2016", "https://www.irishtimes.com/life-and-style/health-family/coming-off-a-prescribed-painkiller-was-a-struggle-1.2834207"],
  ],
  inhalants: [
    ["A", "I care and I have tried to stop using it but in vain. I have tried to stop using it but it has been so hard.", "A boy aged 15 to 19 living on the street in Kenya, research participant", "Embleton and colleagues, PLoS ONE, 2013", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3541137/"],
    ["B", "When someone is used to taking that glue all the time, stopping is hard…. If that stuff enters your blood… and you stop using it, you get headaches and become sick. It's an ongoing cycle.", "A girl aged 15 to 19 living on the street in Kenya, research participant", "Embleton and colleagues, PLoS ONE, 2013", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3541137/"],
  ],
};
