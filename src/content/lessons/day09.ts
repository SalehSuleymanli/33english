import type { Lesson } from "../types";

const day09: Lesson = {
  day: 9,
  stage: "expansion",
  frame: "states",
  title: "As … as",
  objective: "Say that two people or things are equal — or not — with as … as.",
  builds_on: "Topic 9 of the syllabus. Day 7 compared with -er and the most; today you show that two things are the same.",
  outcome: "Compare people, prices and places as equal or not equal.",
  minutes: 20,
  explanation: [
    "**as + adjective + as** = equal: He is **as smart as** Tofig. The first part is the quality, the second part is who or what you compare with.",
    "The second part can be a whole sentence: He is **as smart as Tofig thinks**.",
    "**not as … as** = less: The bus is**n't as fast as** the train (= the train is faster).",
    "Make it precise with **just** (exactly), **almost / nearly**, or **twice / three times**: It's **twice as expensive as** the other one.",
  ],
  patterns: [
    {
      name: "As … as",
      slots: [
        { label: "Subject", role: "subject", text: "He" },
        { label: "be", role: "be", text: "is" },
        { label: "as + adjective + as", role: "complement", text: "as smart as" },
        { label: "other", role: "object", text: "Tofig" },
      ],
    },
    {
      name: "The difference",
      slots: [
        { label: "What is", role: "question", text: "What's" },
        { label: "the difference between", role: "complement", text: "the difference between" },
        { label: "A and B", role: "object", text: "Tofig and Ahmad?" },
      ],
    },
  ],
  examples: [
    { en: "He is as smart as Tofig.", note: "Equal (original notes)." },
    { en: "It is as expensive as a pen.", note: "Original notes, corrected: **a** pen." },
    { en: "The film wasn't as good as the book.", note: "**not as … as** = less good." },
    { en: "My brother is almost as tall as my father.", note: "**almost** = nearly equal." },
    { en: "This flat is twice as big as our old one.", note: "**twice as … as**." },
    { en: "He is as smart as Tofig thinks.", note: "as … as + a sentence (original notes)." },
    { en: "I'm not as tall as my brother.", note: "**not as … as** = less tall." },
    { en: "Please call me as soon as possible.", note: "Fixed phrase: **as soon as possible**." },
  ],
  forms: [],
  mistakes: [
    { wrong: "He is as tall like his brother.", right: "He is as tall as his brother.", why: "**as … as** (not like)." },
    { wrong: "It's as expensive as pen.", right: "It's as expensive as a pen.", why: "Singular countable noun needs **a**." },
    { wrong: "She isn't as older as me.", right: "She isn't as old as me.", why: "Base adjective between as … as (not -er)." },
    { wrong: "He is as smart than Tofig.", right: "He is as smart as Tofig.", why: "**as … as**, never as … than." },
  ],
  guided: {
    goal: "Build: The bus isn't as fast as the train.",
    steps: [
      { label: "Subject", role: "subject", options: ["The bus", "Bus", "The bus it"], answer: 0, why: "One subject with **the**." },
      { label: "Be + not", role: "be", options: ["isn't", "doesn't", "not"], answer: 0, why: "Frame 2 negative → **isn't**." },
      { label: "As … as", role: "complement", options: ["as fast as", "as faster as", "so fast than"], answer: 0, why: "**as** + base adjective + **as**." },
      { label: "Other thing", role: "object", options: ["the train.", "train.", "than the train."], answer: 0, why: "The other thing after as." },
    ],
    result: "The bus isn't as fast as the train.",
  },
  practice: [
    { id: "d09-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["My car is as old like yours.", "My car is as old as yours.", "My car is as older as yours."], answer: 1, explanation: "**as old as**.", frame: "states", skill: "form" },
    { id: "d09-p02", type: "choice", prompt: "'The book isn't as long as the film.' Which is longer?", options: ["The book", "The film", "They're the same."], answer: 1, explanation: "not as long as → the film is **longer**.", frame: "states", skill: "meaning" },
    { id: "d09-p03", type: "transform", prompt: "Rewrite with not as … as.", source: "London is more expensive than Baku.", instruction: "Start with: Baku isn't", accept: ["Baku isn't as expensive as London.", "Baku is not as expensive as London."], explanation: "**isn't as expensive as**.", frame: "states", skill: "form" },
    { id: "d09-p04", type: "transform", prompt: "Make it twice as.", source: "This bag costs $100. That bag costs $50.", instruction: "Start with: This bag is", accept: ["This bag is twice as expensive as that bag.", "This bag is twice as expensive as that one."], explanation: "**twice as** + adjective + **as**.", frame: "states", skill: "form" },
    { id: "d09-p05", type: "order", prompt: "Put the words in order.", tiles: ["He", "is", "as", "smart", "as", "Tofig", "thinks."], explanation: "as … as + clause (original notes).", frame: "states", skill: "word-order" },
    { id: "d09-p06", type: "correct", prompt: "Fix the mistake.", wrong: "This phone is as good like the expensive one.", accept: ["This phone is as good as the expensive one."], explanation: "**as good as**.", frame: "states", skill: "form" },
    { id: "d09-p07", type: "correct", prompt: "Fix the mistake.", wrong: "My English isn't as better as yours.", accept: ["My English isn't as good as yours.", "My English is not as good as yours."], explanation: "Base adjective: **as good as**.", frame: "states", skill: "form" },
    { id: "d09-p08", type: "speak", prompt: "Give an opinion.", target: "I think working from home is just as productive as working in an office.", explanation: "Opinion + just as … as.", frame: "states", skill: "speaking" },
    { id: "d09-p09", type: "fill", prompt: "Complete.", sentence: "This phone is as cheap ___ a pen.", accept: ["as"], traps: [{"text": "than", "feedback": "as … as, not as … than."}], explanation: "**as** cheap **as**.", skill: "form" },
    { id: "d09-p10", type: "translate", from: "az", prompt: "Translate into English.", source: "O, Tofiq qədər ağıllıdır.", accept: ["He is as smart as Tofig.", "He is as smart as Tofiq.", "She is as smart as Tofig.", "She is as smart as Tofiq."], explanation: "'qədər' → **as … as**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "just as … as", meaning: "exactly as", example: "It's just as good as the original." },
    { term: "not nearly as … as", meaning: "much less", example: "It's not nearly as cold as last year." },
    { term: "similar to", meaning: "almost the same as", example: "Your idea is similar to mine." },
    { term: "as soon as possible", meaning: "very quickly, at the first chance", example: "Reply as soon as possible." },
    { term: "as usual", meaning: "like always", example: "As usual, he was late." },
  ],
  dialogue: {
    title: "Two phones",
    setting: "Kamran helps his mum choose a new phone.",
    lines: [
      { speaker: "Mum", line: "Is this phone as good as the expensive one?" },
      { speaker: "Kamran", line: "Almost. The camera isn't as good, but the battery is just as strong." },
      { speaker: "Mum", line: "And is it as fast?" },
      { speaker: "Kamran", line: "Nearly as fast. And the other one is twice as expensive." },
      { speaker: "Mum", line: "Then this one is good enough for me." },
    ],
    focus: ["as good as", "isn't as good", "just as strong", "as fast", "Nearly as fast", "twice as expensive"],
  },
  review: [
    { id: "d09-r01", type: "fill", prompt: "Complete.", sentence: "My new job isn't ___ stressful as my old one.", accept: ["as"], explanation: "not **as** … as.", frame: "states", skill: "form" },
    { id: "d09-r02", type: "transform", prompt: "Rewrite with as … as.", source: "Ali and Sara are the same height.", instruction: "Start with: Ali is", accept: ["Ali is as tall as Sara.", "Ali's as tall as Sara."], explanation: "**as tall as**.", frame: "states", skill: "form" },
    { id: "d09-r03", type: "correct", prompt: "Fix the mistake.", wrong: "It's as cheap as bottle of water.", accept: ["It's as cheap as a bottle of water.", "It is as cheap as a bottle of water."], explanation: "**a** bottle.", frame: "states", skill: "form" },
    { id: "d09-r04", type: "choice", prompt: "'The bus isn't as fast as the train.' Which is faster?", options: ["The bus", "The train", "They are the same"], answer: 1, explanation: "**not as … as** = less. The train is faster.", skill: "meaning" },
    { id: "d09-r05", type: "order", prompt: "Put the words in order.", tiles: ["She", "is", "as", "tall", "as", "her", "mother."], explanation: "as + adjective + as.", skill: "word-order" },
  ],
};

export default day09;
