import type { Lesson } from "../types";

const day23: Lesson = {
  day: 23,
  stage: "communication",
  title: "Despite, in spite of, according to",
  objective: "Show contrast with despite / in spite of + noun or -ing, and quote a source with according to.",
  builds_on: "Topic 23 of the syllabus. Tomorrow (Day 24) you'll meet although and even though, which take a whole sentence.",
  outcome: "Say what happened in spite of a problem, and report what others say.",
  minutes: 20,
  explanation: [
    "**despite / in spite of + noun or -ing** (no full sentence): **Despite** the rain, we went out. **In spite of** feeling tired, she finished. To use a sentence, add **the fact that**: Despite **the fact that** it was raining…",
    "**according to** = as reported by: **According to** the forecast, it will snow.",
    "**Despite** and **in spite of** mean the same (…-a baxmayaraq). Never **despite of**. After them: a noun (the rain) or verb-**ing** (being tired) — not a full sentence.",
    "**According to** + a person or source = …-a görə: **According to** Tofig, the shop is closed. For your own opinion say **in my opinion**, not according to me.",
  ],
  patterns: [
    {
      name: "Despite + noun",
      slots: [
        { label: "Despite", role: "connector", text: "Despite" },
        { label: "noun", role: "object", text: "the rain," },
        { label: "sentence", role: "subject", text: "we went out" },
      ],
    },
    {
      name: "According to",
      slots: [
        { label: "According to", role: "connector", text: "According to" },
        { label: "source", role: "object", text: "the news," },
        { label: "sentence", role: "subject", text: "the road is closed" },
      ],
    },
  ],
  examples: [
    { en: "Despite the traffic, we arrived on time.", note: "**Despite** + noun." },
    { en: "In spite of studying hard, he didn't pass.", note: "**In spite of** + -ing." },
    { en: "According to the news, the bridge is closed.", note: "**According to** + source." },
    { en: "Despite being tired, she finished the report.", note: "**Despite** + -ing." },
    { en: "According to Tofig, the shop is closed.", note: "**According to** + person (original notes)." },
    { en: "In spite of the noise, the baby slept.", note: "**In spite of** + noun." },
  ],
  forms: [],
  mistakes: [
    { wrong: "Despite it was raining, we went out.", right: "Although it was raining, we went out.", why: "Despite + **noun / -ing**. For a sentence, use **although**." },
    { wrong: "In spite the rain…", right: "In spite of the rain…", why: "**In spite of** (three words)." },
    { wrong: "According to me, it's wrong.", right: "In my opinion, it's wrong.", why: "According to = what others say. For yourself: **in my opinion**." },
    { wrong: "Despite of the rain, we played.", right: "Despite the rain, we played.", why: "**Despite** has no of. (In spite **of** has.)" },
  ],
  guided: {
    goal: "Build: Despite the bad weather, the event was a success.",
    steps: [
      { label: "Contrast word", role: "connector", options: ["Although", "Despite", "Because"], answer: 1, why: "Followed by a noun phrase → **Despite**." },
      { label: "Noun phrase", role: "object", options: ["the bad weather,", "the weather was bad,", "of the bad weather,"], answer: 0, why: "Despite + **noun** (no of)." },
      { label: "Main sentence", role: "subject", options: ["the event was a success.", "but the event was a success.", "the event a success."], answer: 0, why: "No but — despite already shows contrast." },
    ],
    result: "Despite the bad weather, the event was a success.",
  },
  practice: [
    { id: "d23-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["In spite of the noise, I slept well.", "In spite the noise, I slept well.", "Although the noise, I slept well."], answer: 0, explanation: "**In spite of** + noun.", skill: "form" },
    { id: "d23-p02", type: "fill", prompt: "Complete.", sentence: "___ to the report, prices rose by 5%.", accept: ["According"], explanation: "Source → **According to**.", skill: "vocabulary" },
    { id: "d23-p03", type: "transform", prompt: "Rewrite with despite.", source: "Although it was expensive, we bought it.", instruction: "Start with: Despite", accept: ["Despite the price, we bought it.", "Despite the high price, we bought it.", "Despite it being expensive, we bought it.", "Despite being expensive, we bought it.", "Despite the fact that it was expensive, we bought it."], explanation: "Despite + **noun / -ing**.", skill: "form" },
    { id: "d23-p04", type: "correct", prompt: "Fix the mistake.", wrong: "Despite of the delay, we enjoyed the trip.", accept: ["Despite the delay, we enjoyed the trip.", "In spite of the delay, we enjoyed the trip."], explanation: "**Despite** (no of) or **in spite of**.", skill: "form" },
    { id: "d23-p05", type: "choice", prompt: "Which word fits: '___ the bad weather, the match went ahead.'", options: ["Despite", "Although", "Because"], answer: 0, explanation: "Before a noun → **Despite**.", skill: "form" },
    { id: "d23-p06", type: "fill", prompt: "Complete with one word.", sentence: "In spite ___ the price, they bought the car.", accept: ["of"], explanation: "**In spite of**.", skill: "form" },
    { id: "d23-p07", type: "order", prompt: "Put the words in order.", tiles: ["According", "to", "the", "forecast,", "it", "will", "rain."], explanation: "**According to** + source.", skill: "word-order" },
    { id: "d23-p08", type: "translate", from: "az", prompt: "Translate into English.", source: "Yağışa baxmayaraq, çölə çıxdıq.", accept: ["Despite the rain, we went out.", "In spite of the rain, we went out.", "Despite the rain we went out."], explanation: "'…-a baxmayaraq' + isim → **Despite** / **In spite of**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "Even so,…", meaning: "despite that", example: "It's expensive. Even so, I want it." },
    { term: "to be fair,…", meaning: "considering the other side", example: "To be fair, he did apologize." },
    { term: "according to", meaning: "…-a görə", example: "According to my teacher, I'm ready." },
    { term: "despite", meaning: "…-a baxmayaraq", example: "Despite the cold, we swam." },
    { term: "anyway", meaning: "in any case, despite that", example: "It was raining, but we went anyway." },
  ],
  dialogue: {
    title: "After the match",
    setting: "Two fans talk after a football match.",
    lines: [
      { speaker: "Elvin", line: "Despite the rain, the stadium was full!" },
      { speaker: "Toghrul", line: "I know. And in spite of playing with ten men, we won." },
      { speaker: "Elvin", line: "According to the coach, the team was very tired." },
      { speaker: "Toghrul", line: "Despite that, they ran for ninety minutes." },
      { speaker: "Elvin", line: "What a game!" },
    ],
    focus: ["Despite the rain", "in spite of playing", "According to the coach", "Despite that"],
  },
  review: [
    { id: "d23-r01", type: "choice", prompt: "Which word goes before 'the storm'?", options: ["Although", "Despite", "Even though"], answer: 1, explanation: "Noun → **Despite**.", skill: "form" },
    { id: "d23-r02", type: "fill", prompt: "Complete.", sentence: "___ to the news, the bridge is closed.", accept: ["According"], explanation: "Source → **According to**.", skill: "vocabulary" },
    { id: "d23-r03", type: "correct", prompt: "Fix the mistake.", wrong: "In spite the traffic, we arrived on time.", accept: ["In spite of the traffic, we arrived on time.", "Despite the traffic, we arrived on time."], explanation: "**In spite of** (three words).", skill: "form" },
    { id: "d23-r04", type: "transform", prompt: "Use despite + -ing.", source: "She was ill, but she came to work.", instruction: "Start with: Despite", accept: ["Despite being ill, she came to work."], explanation: "**Despite** + being.", skill: "form" },
    { id: "d23-r05", type: "choice", prompt: "How do you give your own opinion?", options: ["According to me, it's wrong.", "In my opinion, it's wrong."], answer: 1, explanation: "According to = what others say.", skill: "meaning" },
  ],
};

export default day23;
