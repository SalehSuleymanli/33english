import type { Lesson } from "../types";

const day24: Lesson = {
  day: 24,
  stage: "communication",
  title: "Whether, if · although, even though",
  objective: "Talk about two possibilities with whether / if, and contrast two sentences with although and even though.",
  builds_on: "Topic 24 of the syllabus. Yesterday despite took a noun; today although and even though take a whole sentence.",
  outcome: "Say what you don't know yet, and what happened even though something else was true.",
  minutes: 20,
  explanation: [
    "**whether** = if, when there are two possibilities: I don't know **whether** he'll come (**or not**). **Whether** you like it **or not**, the rules are the rules. Use **whether** (not if) after prepositions: It depends **on whether**…",
    "**if** can replace whether in questions about yes / no: I don't know **if** he'll come. Use **whether** before **or not** and after a preposition: It depends **on whether** it rains.",
    "**although / even though + full sentence** = contrast: **Although** it was raining, we went out. **Even though** is stronger: **Even though** I studied, I failed.",
    "Use **although** or **but** — not both: **Although** it was late, we continued (no but).",
  ],
  patterns: [
    {
      name: "Although + sentence",
      slots: [
        { label: "Although", role: "connector", text: "Although" },
        { label: "sentence 1", role: "subject", text: "it was cold," },
        { label: "sentence 2", role: "subject", text: "we swam" },
      ],
    },
    {
      name: "Whether … or not",
      slots: [
        { label: "I don't know", role: "subject", text: "I don't know" },
        { label: "whether", role: "connector", text: "whether" },
        { label: "sentence", role: "verb", text: "he will come" },
        { label: "or not", role: "other", text: "or not" },
      ],
    },
  ],
  examples: [
    { en: "Although the hotel was old, it was very clean.", note: "**Although** + subject + verb." },
    { en: "Even though she was ill, she came to work.", note: "**Even though** = stronger contrast." },
    { en: "I'm not sure whether I should accept the offer.", note: "**whether** = if (two options)." },
    { en: "I don't know whether he will come.", note: "**whether** = …-ıb-ımadığını." },
    { en: "I'll go whether you like it or not.", note: "**whether … or not** = in either case." },
    { en: "Can you check if the shop is open?", note: "**if** = whether in a yes/no question." },
  ],
  forms: [],
  mistakes: [
    { wrong: "Although the rain, we went out.", right: "Despite the rain, we went out.", why: "Although + **sentence**; despite + noun." },
    { wrong: "Although it was late, but we continued.", right: "Although it was late, we continued.", why: "Use although **or** but, not both." },
    { wrong: "Even I was tired, I finished.", right: "Even though I was tired, I finished.", why: "**Even though** (two words)." },
    { wrong: "I'm not sure whether or not he will come or not.", right: "I'm not sure whether he will come or not.", why: "Use **or not** once." },
  ],
  guided: {
    goal: "Build: Although it was cold, we swam.",
    steps: [
      { label: "Contrast word", role: "connector", options: ["Although", "Despite", "But"], answer: 0, why: "A whole sentence follows → **Although**." },
      { label: "Sentence 1", role: "subject", options: ["it was cold,", "the cold,", "being cold,"], answer: 0, why: "Although + subject + verb." },
      { label: "Sentence 2", role: "subject", options: ["we swam.", "but we swam.", "swam."], answer: 0, why: "No **but** after although." },
    ],
    result: "Although it was cold, we swam.",
  },
  practice: [
    { id: "d24-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["Despite he was tired, he kept working.", "Although he was tired, he kept working.", "Although being tired, he kept working."], answer: 1, explanation: "**Although** + sentence.", skill: "form" },
    { id: "d24-p02", type: "fill", prompt: "Complete with whether or although.", sentence: "I can't decide ___ to take the job or stay here.", accept: ["whether"], explanation: "Two options → **whether**.", skill: "form" },
    { id: "d24-p03", type: "order", prompt: "Put the words in order.", tiles: ["Even", "though", "I", "was", "tired,", "I", "finished", "it."], explanation: "**Even though** + sentence, main sentence.", skill: "word-order" },
    { id: "d24-p04", type: "correct", prompt: "Fix the mistake.", wrong: "Although she was nervous, but she gave a great speech.", accept: ["Although she was nervous, she gave a great speech.", "She was nervous, but she gave a great speech."], explanation: "Use **although** or **but** — not both.", skill: "form" },
    { id: "d24-p05", type: "choice", prompt: "Choose the correct sentence.", options: ["It depends on whether it rains.", "It depends on if it rains.", "It depends whether on it rains."], answer: 0, explanation: "After a preposition → **whether**.", skill: "form" },
    { id: "d24-p06", type: "fill", prompt: "Complete with one word.", sentence: "Even ___ she was nervous, she gave a great speech.", accept: ["though"], explanation: "**Even though**.", skill: "form" },
    { id: "d24-p07", type: "transform", prompt: "Rewrite with although.", source: "It was late, but the shop was open.", instruction: "Start with: Although", accept: ["Although it was late, the shop was open.", "Although it was late the shop was open."], explanation: "Although + sentence, no but.", skill: "form" },
    { id: "d24-p08", type: "translate", from: "az", prompt: "Translate into English.", source: "Onun gəlib-gəlməyəcəyini bilmirəm.", accept: ["I don't know whether he will come.", "I don't know if he will come.", "I don't know whether she will come.", "I don't know if she will come.", "I don't know whether he will come or not."], explanation: "'…-ıb-ımayacağını' → **whether / if**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "whether … or not", meaning: "in either case", example: "Whether you agree or not, we have to decide." },
    { term: "although", meaning: "baxmayaraq ki", example: "Although I was busy, I helped him." },
    { term: "even though", meaning: "hətta … olsa da", example: "Even though it was raining, we played." },
    { term: "whether", meaning: "…-ıb-ımadığını", example: "Ask her whether she's free." },
    { term: "I wonder whether…", meaning: "maraqlıdır, görəsən…", example: "I wonder whether he's home." },
  ],
  dialogue: {
    title: "A job offer",
    setting: "Leyla talks to her father about a new job.",
    lines: [
      { speaker: "Leyla", line: "I got an offer, but I don't know whether I should take it." },
      { speaker: "Father", line: "Is it a good company?" },
      { speaker: "Leyla", line: "Yes. Although the salary is lower, the work is more interesting." },
      { speaker: "Father", line: "Even though it pays less, you'll learn more." },
      { speaker: "Leyla", line: "True. It depends on whether they let me work from home." },
    ],
    focus: ["whether I should take it", "Although the salary is lower", "Even though it pays less", "depends on whether"],
  },
  review: [
    { id: "d24-r01", type: "fill", prompt: "Complete.", sentence: "___ though it was late, the shop was still open.", accept: ["Even"], explanation: "**Even though**.", skill: "form" },
    { id: "d24-r02", type: "transform", prompt: "Rewrite with although.", source: "Despite the cold, the children played outside.", instruction: "Start with: Although", accept: ["Although it was cold, the children played outside."], explanation: "Although + **sentence**.", skill: "form" },
    { id: "d24-r03", type: "correct", prompt: "Fix the mistake.", wrong: "Despite it was hot, he wore a jacket.", accept: ["Although it was hot, he wore a jacket.", "Even though it was hot, he wore a jacket.", "Despite the heat, he wore a jacket."], explanation: "Sentence → **although**; noun → despite.", skill: "form" },
    { id: "d24-r04", type: "choice", prompt: "Which sentence is correct?", options: ["Although it was late, but we stayed.", "Although it was late, we stayed."], answer: 1, explanation: "No **but** after although.", skill: "form" },
    { id: "d24-r05", type: "order", prompt: "Put the words in order.", tiles: ["I'm", "not", "sure", "whether", "it's", "true."], explanation: "**whether** + sentence.", skill: "word-order" },
  ],
};

export default day24;
