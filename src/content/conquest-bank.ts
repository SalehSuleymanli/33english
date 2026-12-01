/**
 * Word Empires — harder questions for later rounds.
 * Tier 2: intermediate (perfect, past continuous, comparatives, gerund/infinitive, first conditional, simple passive…).
 * Tier 3: advanced (second/third conditional, past perfect, reported speech, wish, deduction, causative, perfect passive…).
 * Every item has exactly one correct option.
 */
export type Tier = 2 | 3;
export type HardGrammar = { tier: Tier; sentence: string; options: string[]; answer: string; tip: string };
export type HardFix = { tier: Tier; right: string; wrong: string; decoy: string; tip: string };
export type NaturalItem = { tier: Tier; sentence: string; options: string[]; answer: string; tip: string };

export const HARD_GRAMMAR: HardGrammar[] = [
  /* ---------- tier 2 ---------- */
  { tier: 2, sentence: "I ___ in Baku since 2019.", options: ["have lived", "live", "lived", "am living"], answer: "have lived", tip: "since + a starting point → present perfect: have lived." },
  { tier: 2, sentence: "She ___ her keys, so she can't get in.", options: ["has lost", "lost", "loses", "was losing"], answer: "has lost", tip: "A past action with a result now → present perfect." },
  { tier: 2, sentence: "We ___ dinner when the lights went out.", options: ["were having", "had", "have had", "are having"], answer: "were having", tip: "An action in progress, interrupted by another → past continuous." },
  { tier: 2, sentence: "___ you ever been to London?", options: ["Have", "Did", "Were", "Do"], answer: "Have", tip: "ever + experience → Have you ever been…?" },
  { tier: 2, sentence: "This test is ___ than the last one.", options: ["easier", "more easy", "easiest", "the easier"], answer: "easier", tip: "Short adjective ending in -y → -ier: easier." },
  { tier: 2, sentence: "It's the ___ film I've ever seen.", options: ["most boring", "more boring", "boringest", "boring"], answer: "most boring", tip: "Long adjective, superlative → the most boring." },
  { tier: 2, sentence: "He isn't as tall ___ his brother.", options: ["as", "than", "like", "so"], answer: "as", tip: "Comparison of equality: as … as." },
  { tier: 2, sentence: "I enjoy ___ early in the morning.", options: ["running", "to run", "run", "ran"], answer: "running", tip: "enjoy + -ing." },
  { tier: 2, sentence: "She decided ___ a new job.", options: ["to look for", "looking for", "look for", "looked for"], answer: "to look for", tip: "decide + to + verb." },
  { tier: 2, sentence: "If it ___ tomorrow, we'll stay at home.", options: ["rains", "will rain", "rained", "would rain"], answer: "rains", tip: "First conditional: if + present, will + verb." },
  { tier: 2, sentence: "The bridge ___ in 1932.", options: ["was built", "built", "is built", "has built"], answer: "was built", tip: "Past passive: was/were + past participle." },
  { tier: 2, sentence: "English ___ in many countries.", options: ["is spoken", "speaks", "is speaking", "spoke"], answer: "is spoken", tip: "Present passive: is + past participle." },
  { tier: 2, sentence: "I ___ play football a lot when I was a child.", options: ["used to", "use to", "was used to", "am used to"], answer: "used to", tip: "A past habit that has stopped → used to + verb." },
  { tier: 2, sentence: "The man ___ lives next door is a doctor.", options: ["who", "which", "whose", "what"], answer: "who", tip: "People → who." },
  { tier: 2, sentence: "That's the woman ___ car was stolen.", options: ["whose", "who", "which", "that"], answer: "whose", tip: "Possession in a relative clause → whose." },
  { tier: 2, sentence: "I'm looking forward to ___ you.", options: ["seeing", "see", "seen", "to see"], answer: "seeing", tip: "look forward to + -ing (to is a preposition here)." },
  { tier: 2, sentence: "You ___ wear a seatbelt. It's the law.", options: ["must", "might", "could", "would"], answer: "must", tip: "A rule or obligation → must." },
  { tier: 2, sentence: "You ___ bring food. We have plenty.", options: ["don't have to", "mustn't", "can't", "shouldn't to"], answer: "don't have to", tip: "Not necessary → don't have to (mustn't = forbidden)." },
  { tier: 2, sentence: "I've lived here ___ ten years.", options: ["for", "since", "during", "ago"], answer: "for", tip: "A length of time → for; a starting point → since." },
  { tier: 2, sentence: "Look at those clouds! It ___ rain.", options: ["is going to", "will", "would", "shall"], answer: "is going to", tip: "A prediction based on what you can see → be going to." },
  { tier: 2, sentence: "She has ___ finished her homework.", options: ["already", "yet", "still", "ever"], answer: "already", tip: "already = sooner than expected, in positive sentences." },
  { tier: 2, sentence: "Have you finished ___?", options: ["yet", "already", "still", "since"], answer: "yet", tip: "yet goes at the end of questions and negatives." },
  { tier: 2, sentence: "I'm not used to ___ on the left.", options: ["driving", "drive", "drove", "to drive"], answer: "driving", tip: "be used to + -ing = be familiar with." },
  { tier: 2, sentence: "There isn't ___ sugar left.", options: ["much", "many", "a few", "few"], answer: "much", tip: "Uncountable noun in a negative → much." },
  { tier: 2, sentence: "Only ___ people came to the meeting.", options: ["a few", "a little", "much", "less"], answer: "a few", tip: "Countable plural → a few." },
  { tier: 2, sentence: "She speaks English very ___.", options: ["well", "good", "goodly", "better"], answer: "well", tip: "Adverb of good → well." },
  { tier: 2, sentence: "He asked me where I ___.", options: ["lived", "do live", "did live", "live I"], answer: "lived", tip: "Indirect questions use statement word order: where I lived." },
  { tier: 2, sentence: "We arrived ___ the airport at six.", options: ["at", "to", "in", "on"], answer: "at", tip: "arrive at a place (a building/point), arrive in a city/country." },
  { tier: 2, sentence: "I'll call you when I ___ home.", options: ["get", "will get", "got", "am getting to"], answer: "get", tip: "After when/as soon as about the future → present simple." },

  /* ---------- tier 3 ---------- */
  { tier: 3, sentence: "If I ___ more time, I would learn Japanese.", options: ["had", "have", "would have", "will have"], answer: "had", tip: "Second conditional: if + past, would + verb." },
  { tier: 3, sentence: "If she had left earlier, she ___ the train.", options: ["would have caught", "would catch", "will catch", "had caught"], answer: "would have caught", tip: "Third conditional: if + had done, would have done." },
  { tier: 3, sentence: "When I got to the station, the train ___.", options: ["had already left", "already left", "has already left", "was already leaving"], answer: "had already left", tip: "Earlier of two past events → past perfect." },
  { tier: 3, sentence: "She said she ___ tired.", options: ["was", "is being", "has", "be"], answer: "was", tip: "Reported speech moves back a tense: am → was." },
  { tier: 3, sentence: "He told me he ___ the report the day before.", options: ["had finished", "has finished", "finishes", "finish"], answer: "had finished", tip: "Reported past simple → past perfect; yesterday → the day before." },
  { tier: 3, sentence: "I wish I ___ the answer.", options: ["knew", "know", "will know", "am knowing"], answer: "knew", tip: "wish about the present → past simple." },
  { tier: 3, sentence: "I wish I ___ so much last night.", options: ["hadn't eaten", "didn't eat", "don't eat", "wouldn't eat"], answer: "hadn't eaten", tip: "wish about the past → past perfect." },
  { tier: 3, sentence: "He ___ be at home — his car is outside.", options: ["must", "can't", "should", "would"], answer: "must", tip: "Strong logical certainty → must." },
  { tier: 3, sentence: "She ___ have seen us; she didn't wave.", options: ["can't", "must", "should", "would"], answer: "can't", tip: "Certain it's impossible (past) → can't have + participle." },
  { tier: 3, sentence: "I had my hair ___ yesterday.", options: ["cut", "cutting", "to cut", "cuts"], answer: "cut", tip: "Causative: have + object + past participle." },
  { tier: 3, sentence: "The documents ___ by the time we arrived.", options: ["had been signed", "had signed", "were signing", "have been signed"], answer: "had been signed", tip: "Past perfect passive: had been + past participle." },
  { tier: 3, sentence: "The road ___ at the moment.", options: ["is being repaired", "is repairing", "has repaired", "repairs"], answer: "is being repaired", tip: "Continuous passive: is being + past participle." },
  { tier: 3, sentence: "By next June, I ___ here for five years.", options: ["will have worked", "will work", "work", "am working"], answer: "will have worked", tip: "Finished by a future time → future perfect." },
  { tier: 3, sentence: "She's been working all day, ___?", options: ["hasn't she", "isn't she", "doesn't she", "wasn't she"], answer: "hasn't she", tip: "Tag question mirrors the auxiliary: has → hasn't she." },
  { tier: 3, sentence: "Not only ___ late, but he also forgot the tickets.", options: ["was he", "he was", "he is", "did he was"], answer: "was he", tip: "After 'Not only' at the start, invert: was he." },
  { tier: 3, sentence: "Hardly ___ arrived when it started to rain.", options: ["had we", "we had", "did we", "we have"], answer: "had we", tip: "Hardly … when: inversion with past perfect." },
  { tier: 3, sentence: "It's time we ___ home.", options: ["went", "go", "will go", "have gone"], answer: "went", tip: "It's time + subject + past simple." },
  { tier: 3, sentence: "I'd rather you ___ smoke in here.", options: ["didn't", "don't", "won't", "not"], answer: "didn't", tip: "would rather + another subject → past simple." },
  { tier: 3, sentence: "___ I known, I would have helped.", options: ["Had", "If", "Have", "Did"], answer: "Had", tip: "Inverted third conditional: Had I known = If I had known." },
  { tier: 3, sentence: "He denied ___ the window.", options: ["breaking", "to break", "break", "that broke"], answer: "breaking", tip: "deny + -ing." },
  { tier: 3, sentence: "She suggested ___ a taxi.", options: ["taking", "to take", "us to take", "take"], answer: "taking", tip: "suggest + -ing (or suggest that we take)." },
  { tier: 3, sentence: "The more you practise, ___ you get.", options: ["the better", "better", "the best", "more better"], answer: "the better", tip: "The more …, the better …" },
  { tier: 3, sentence: "He is said ___ very rich.", options: ["to be", "being", "that he is", "be"], answer: "to be", tip: "Impersonal passive: is said to be." },
  { tier: 3, sentence: "She asked me ___ I could help her.", options: ["whether", "that", "what", "do"], answer: "whether", tip: "Reported yes/no question → if/whether." },
  { tier: 3, sentence: "Unless you ___ now, you'll miss the bus.", options: ["leave", "don't leave", "will leave", "left"], answer: "leave", tip: "unless = if not, so the verb stays positive." },
  { tier: 3, sentence: "I'm used to ___ up early now.", options: ["getting", "get", "got", "have got"], answer: "getting", tip: "be used to + -ing." },
  { tier: 3, sentence: "If I were you, I ___ apply for that job.", options: ["would", "will", "am", "had"], answer: "would", tip: "Advice with If I were you → would." },
  { tier: 3, sentence: "The project, ___ started last year, is almost done.", options: ["which", "that", "what", "who"], answer: "which", tip: "Non-defining clause (with commas) → which, never that." },
  { tier: 3, sentence: "Despite ___ tired, she kept working.", options: ["being", "she was", "to be", "be"], answer: "being", tip: "despite + -ing or a noun (not a full clause)." },
  { tier: 3, sentence: "You ___ have told me! I would have come.", options: ["should", "must", "can", "will"], answer: "should", tip: "Criticism of the past → should have + participle." },
];

export const HARD_FIXES: HardFix[] = [
  /* ---------- tier 2 ---------- */
  { tier: 2, right: "I have known him for years.", wrong: "I know him for years.", decoy: "I am knowing him for years.", tip: "for + period up to now → present perfect." },
  { tier: 2, right: "I saw her yesterday.", wrong: "I have seen her yesterday.", decoy: "I have saw her yesterday.", tip: "A finished time (yesterday) → past simple." },
  { tier: 2, right: "She is better than me at maths.", wrong: "She is more better than me at maths.", decoy: "She is gooder than me at maths.", tip: "better is already comparative — no 'more'." },
  { tier: 2, right: "Can you tell me where the station is?", wrong: "Can you tell me where is the station?", decoy: "Can you tell me where does the station is?", tip: "Indirect question → statement order." },
  { tier: 2, right: "I'm interested in learning Spanish.", wrong: "I'm interesting in learning Spanish.", decoy: "I'm interested to learning Spanish.", tip: "Feelings: -ed (interested); in + -ing." },
  { tier: 2, right: "He made me laugh.", wrong: "He made me to laugh.", decoy: "He made me laughing.", tip: "make + person + base verb (no to)." },
  { tier: 2, right: "I didn't use to like coffee.", wrong: "I didn't used to like coffee.", decoy: "I wasn't use to like coffee.", tip: "After did/didn't → use to (no -d)." },
  { tier: 2, right: "The book was written by Nizami.", wrong: "The book was wrote by Nizami.", decoy: "The book written by Nizami was.", tip: "Passive needs the past participle: written." },
  { tier: 2, right: "If you heat ice, it melts.", wrong: "If you will heat ice, it melts.", decoy: "If you heated ice, it melts.", tip: "General truths: if + present, present." },
  { tier: 2, right: "Everybody knows the answer.", wrong: "Everybody know the answer.", decoy: "Everybody are knowing the answer.", tip: "everybody takes a singular verb: knows." },
  { tier: 2, right: "I've been waiting for an hour.", wrong: "I'm waiting for an hour.", decoy: "I wait since an hour.", tip: "Activity continuing up to now → present perfect continuous." },
  { tier: 2, right: "Let's discuss the plan.", wrong: "Let's discuss about the plan.", decoy: "Let's discussing the plan.", tip: "discuss takes no preposition." },

  /* ---------- tier 3 ---------- */
  { tier: 3, right: "If I had known, I would have told you.", wrong: "If I would have known, I would have told you.", decoy: "If I knew, I would have told you yesterday.", tip: "No 'would' in the if-clause: if I had known." },
  { tier: 3, right: "She said she would call me.", wrong: "She said she will call me yesterday.", decoy: "She said me she would call.", tip: "Reported speech: will → would; say (no person) / tell someone." },
  { tier: 3, right: "I wish I could swim.", wrong: "I wish I can swim.", decoy: "I wish I will swim.", tip: "wish + could for present ability." },
  { tier: 3, right: "He must have forgotten.", wrong: "He must forgot.", decoy: "He must had forgotten.", tip: "Past deduction → must have + past participle." },
  { tier: 3, right: "I'm having my car repaired.", wrong: "I'm having repaired my car.", decoy: "I'm having my car repair.", tip: "Causative: have + object + past participle." },
  { tier: 3, right: "Rarely have I seen such a mess.", wrong: "Rarely I have seen such a mess.", decoy: "Rarely have seen I such a mess.", tip: "Negative adverb first → invert: have I." },
  { tier: 3, right: "My sister, who lives in Paris, is a nurse.", wrong: "My sister, that lives in Paris, is a nurse.", decoy: "My sister who, lives in Paris, is a nurse.", tip: "Non-defining clauses use who/which, not that." },
  { tier: 3, right: "By the time we got there, the film had started.", wrong: "By the time we got there, the film has started.", decoy: "By the time we got there, the film starts.", tip: "Earlier past event → past perfect." },
  { tier: 3, right: "The house is being painted.", wrong: "The house is painting.", decoy: "The house is been painted.", tip: "Continuous passive: is being + participle." },
  { tier: 3, right: "It's high time we left.", wrong: "It's high time we leave.", decoy: "It's high time we will leave.", tip: "It's (high) time + past simple." },
  { tier: 3, right: "Although it rained, we went out.", wrong: "Although it rained, but we went out.", decoy: "Despite it rained, we went out.", tip: "although and but never together; despite + noun/-ing." },
  { tier: 3, right: "She avoided answering the question.", wrong: "She avoided to answer the question.", decoy: "She avoided answer the question.", tip: "avoid + -ing." },
];

/** Collocations, phrasal verbs and natural word choice. */
export const NATURAL: NaturalItem[] = [
  /* ---------- tier 2 ---------- */
  { tier: 2, sentence: "Could you ___ me a favour?", options: ["do", "make", "give", "have"], answer: "do", tip: "do someone a favour." },
  { tier: 2, sentence: "I need to ___ a decision today.", options: ["make", "do", "take on", "get"], answer: "make", tip: "make a decision." },
  { tier: 2, sentence: "Please ___ attention to the screen.", options: ["pay", "give", "make", "take"], answer: "pay", tip: "pay attention." },
  { tier: 2, sentence: "Can you ___ after my cat this weekend?", options: ["look", "see", "watch", "care"], answer: "look", tip: "look after = take care of." },
  { tier: 2, sentence: "I ___ up smoking last year.", options: ["gave", "put", "took", "got"], answer: "gave", tip: "give up = stop doing a habit." },
  { tier: 2, sentence: "Turn ___ the TV, please. It's too loud.", options: ["down", "off the", "up", "over"], answer: "down", tip: "turn down = make quieter." },
  { tier: 2, sentence: "Let's ___ a break.", options: ["take", "do", "make", "get"], answer: "take", tip: "take a break." },
  { tier: 2, sentence: "I ___ a mistake in the email.", options: ["made", "did", "took", "had"], answer: "made", tip: "make a mistake." },
  { tier: 2, sentence: "We ran ___ of milk.", options: ["out", "off", "away", "over"], answer: "out", tip: "run out of = have none left." },
  { tier: 2, sentence: "She's very good ___ languages.", options: ["at", "in", "on", "for"], answer: "at", tip: "good at something." },
  { tier: 2, sentence: "It depends ___ the weather.", options: ["on", "of", "from", "at"], answer: "on", tip: "depend on." },
  { tier: 2, sentence: "I'm afraid ___ spiders.", options: ["of", "from", "by", "with"], answer: "of", tip: "afraid of." },
  { tier: 2, sentence: "Can you ___ the form, please?", options: ["fill in", "fill", "fill on", "full in"], answer: "fill in", tip: "fill in a form." },
  { tier: 2, sentence: "He ___ his exam. He got 95%.", options: ["passed", "past", "succeeded", "won"], answer: "passed", tip: "pass an exam (past = time, not a verb)." },
  /* ---------- tier 3 ---------- */
  { tier: 3, sentence: "We need to ___ up with a better idea.", options: ["come", "make", "bring", "take"], answer: "come", tip: "come up with = think of." },
  { tier: 3, sentence: "I can't ___ up with this noise any more.", options: ["put", "keep", "catch", "stand"], answer: "put", tip: "put up with = tolerate." },
  { tier: 3, sentence: "The meeting was ___ off until Friday.", options: ["put", "called", "taken", "set"], answer: "put", tip: "put off = postpone (call off = cancel)." },
  { tier: 3, sentence: "She ___ a lot of progress this month.", options: ["made", "did", "got", "took"], answer: "made", tip: "make progress." },
  { tier: 3, sentence: "It's a ___ chance — don't miss it.", options: ["golden", "gold", "big golden", "goldy"], answer: "golden", tip: "a golden opportunity/chance." },
  { tier: 3, sentence: "He's in ___ of the whole project.", options: ["charge", "control of", "head", "lead"], answer: "charge", tip: "be in charge of." },
  { tier: 3, sentence: "We ___ the risk of losing everything.", options: ["ran", "made", "did", "got"], answer: "ran", tip: "run a risk / run the risk of." },
  { tier: 3, sentence: "Let's ___ into account the cost.", options: ["take", "put", "bring", "make"], answer: "take", tip: "take into account." },
  { tier: 3, sentence: "That ___ sense now.", options: ["makes", "does", "has", "gives"], answer: "makes", tip: "make sense." },
  { tier: 3, sentence: "She ___ her temper and shouted.", options: ["lost", "missed", "broke", "dropped"], answer: "lost", tip: "lose your temper." },
  { tier: 3, sentence: "Our team ___ through a difficult period.", options: ["went", "passed by", "made", "got on"], answer: "went", tip: "go through = experience something hard." },
  { tier: 3, sentence: "I'll ___ into the problem and call you.", options: ["look", "see", "watch", "search"], answer: "look", tip: "look into = investigate." },
  { tier: 3, sentence: "The plane ___ off on time.", options: ["took", "went", "got", "set"], answer: "took", tip: "take off (planes)." },
];
