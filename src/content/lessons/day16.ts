import type { Lesson } from "../types";

const day16: Lesson = {
  day: 16,
  stage: "combination",
  title: "What is the difference? What makes it different?",
  objective: "Ask about and explain differences between people, things and ideas.",
  builds_on: "Topic 16 of the syllabus. You can already compare (Days 7 and 9); now you ask what the difference is and what makes something different.",
  outcome: "Ask and answer 'What's the difference?' and give your opinion.",
  minutes: 20,
  explanation: [
    "**What is the difference between** A **and** B? = A ilə B arasındakı fərq nədir? Always **between … and**.",
    "**What makes** A **different**? = A-nı fərqli edən nədir? After makes, use the object form: what makes **him / her / them** different.",
    "Answer with **The main difference is that** + sentence, or **A is different from B**.",
    "Give opinions with **I think / In my opinion** + sentence, and support them with **because**.",
  ],
  patterns: [
    {
      name: "Asking about a difference",
      slots: [
        { label: "What is", role: "question", text: "What's" },
        { label: "the difference", role: "object", text: "the difference" },
        { label: "between A", role: "other", text: "between tea" },
        { label: "and B?", role: "other", text: "and coffee?" },
      ],
    },
    {
      name: "What makes … different?",
      slots: [
        { label: "What", role: "question", text: "What" },
        { label: "makes", role: "verb", text: "makes" },
        { label: "object", role: "object", text: "Ahmad" },
        { label: "adjective", role: "complement", text: "different?" },
      ],
    },
  ],
  examples: [
    { en: "What's the difference between Tofig and Ahmad?", note: "Original notes: asking about the difference." },
    { en: "What makes Ahmad different?", note: "**What makes** + object + adjective." },
    { en: "In my opinion, living alone isn't as easy as it looks.", note: "Opinion + not as … as + clause." },
    { en: "The main difference is that the train is faster.", note: "**The main difference is that** + sentence." },
    { en: "Ahmad is very different from Tofig.", note: "different **from**." },
    { en: "What makes this café so special?", note: "**What makes** + thing + adjective." },
    { en: "There's no difference between them.", note: "**no difference** = the same." },
  ],
  forms: [],
  mistakes: [
    { wrong: "What is the difference of A and B?", right: "What is the difference between A and B?", why: "Difference **between** A **and** B." },
    { wrong: "What makes he different?", right: "What makes him different?", why: "Object pronoun after makes: **him**." },
    { wrong: "What is difference between A and B?", right: "What is the difference between A and B?", why: "**the** difference." },
    { wrong: "He is different than his brother.", right: "He is different from his brother.", why: "different **from**." },
  ],
  guided: {
    goal: "Build: What makes Ahmad different?",
    steps: [
      { label: "Question word", role: "question", options: ["What", "Who", "How"], answer: 0, why: "Asking about a reason → **What**." },
      { label: "Verb", role: "verb", options: ["makes", "does make", "make"], answer: 0, why: "What + **makes** (no do)." },
      { label: "Person", role: "object", options: ["Ahmad", "Ahmad's", "to Ahmad"], answer: 0, why: "makes + person." },
      { label: "Adjective", role: "complement", options: ["different?", "difference?", "differently?"], answer: 0, why: "makes someone **different**." },
    ],
    result: "What makes Ahmad different?",
  },
  practice: [
    { id: "d16-p01", type: "fill", prompt: "Complete.", sentence: "What's the difference ___ a lake and a pond?", accept: ["between"], traps: [{ text: "of", feedback: "difference between A and B." }], explanation: "difference **between**.", frame: "states", skill: "form" },
    { id: "d16-p02", type: "fill", prompt: "Complete with a pronoun.", sentence: "What makes ___ so special? (she)", accept: ["her"], traps: [{ text: "she", feedback: "After makes, use the object pronoun: her." }], explanation: "Object → **her**.", frame: "states", skill: "form" },
    { id: "d16-p03", type: "listen", prompt: "Listen and type.", audioText: "In my opinion, the second option isn't as risky as the first.", accept: ["In my opinion, the second option isn't as risky as the first.", "In my opinion the second option isn't as risky as the first.", "In my opinion, the second option is not as risky as the first."], explanation: "Opinion + not as … as.", frame: "states", skill: "listening" },
    { id: "d16-p04", type: "choice", prompt: "Choose the correct question.", options: ["What is the difference of tea and coffee?", "What is the difference between tea and coffee?", "What is difference between tea and coffee?"], answer: 1, explanation: "the difference **between** A **and** B.", skill: "questions" },
    { id: "d16-p05", type: "choice", prompt: "Choose the correct sentence.", options: ["She is different from her sister.", "She is different than her sister.", "She is difference from her sister."], answer: 0, explanation: "different **from**.", skill: "form" },
    { id: "d16-p06", type: "transform", prompt: "Ask about the difference.", source: "A lake. A pond.", instruction: "Start with: What is the difference", accept: ["What is the difference between a lake and a pond?", "What's the difference between a lake and a pond?"], explanation: "the difference **between** … **and** …", skill: "questions" },
    { id: "d16-p07", type: "order", prompt: "Put the words in order.", tiles: ["The", "main", "difference", "is", "that", "it's", "cheaper."], explanation: "**The main difference is that** + sentence.", skill: "word-order" },
    { id: "d16-p08", type: "correct", prompt: "Fix the mistake.", wrong: "What makes he so popular?", accept: ["What makes him so popular?"], explanation: "After makes → **him**.", skill: "form" },
    { id: "d16-p09", type: "speak", prompt: "Answer: What makes your city different?", target: "What makes my city different is the old town and the sea.", explanation: "**What makes … different is** …", skill: "speaking" },
    { id: "d16-p10", type: "translate", from: "az", prompt: "Translate into English.", source: "Əhmədi fərqli edən nədir?", accept: ["What makes Ahmad different?", "What makes Ahmed different?"], explanation: "'fərqli edən' → **What makes … different** (original notes).", skill: "writing" },
  ],
  vocabulary: [
    { term: "In my opinion…", meaning: "I think…", example: "In my opinion, it's too expensive." },
    { term: "on the other hand", meaning: "introduces the opposite view", example: "It's fast. On the other hand, it's expensive." },
    { term: "It depends.", meaning: "The answer changes with the situation.", example: "Which is better? — It depends on your budget." },
    { term: "the main difference", meaning: "the most important difference", example: "The main difference is the price." },
    { term: "similar", meaning: "almost the same", example: "Our jobs are very similar." },
  ],
  dialogue: {
    title: "Which city should I live in?",
    setting: "Nigar is choosing between two cities for her studies. She asks her cousin.",
    lines: [
      { speaker: "Nigar", line: "What's the difference between Istanbul and Ankara for students?" },
      { speaker: "Elvin", line: "Ankara isn't as exciting as Istanbul, but it's much quieter." },
      { speaker: "Nigar", line: "Is it as expensive as Istanbul?" },
      { speaker: "Elvin", line: "No, not nearly as expensive. Rent is almost half." },
      { speaker: "Nigar", line: "So what makes Istanbul different?" },
      { speaker: "Elvin", line: "The energy! In my opinion, no city is as interesting as Istanbul. But it depends on what you want." },
    ],
    focus: ["What's the difference between", "isn't as exciting as", "as expensive as", "what makes Istanbul different", "In my opinion", "it depends"],
  },
  review: [
    { id: "d16-r01", type: "choice", prompt: "Choose the correct question.", options: ["What is the difference between tea and coffee?", "What is the difference of tea and coffee?", "What difference tea and coffee?"], answer: 0, explanation: "difference **between** A **and** B.", frame: "states", skill: "questions" },
    { id: "d16-r02", type: "order", prompt: "Put the words in order.", tiles: ["What", "makes", "him", "different?"], explanation: "What makes + object + adjective?", frame: "states", skill: "word-order" },
    { id: "d16-r03", type: "fill", prompt: "Complete.", sentence: "What's the difference ___ a lake and a sea?", accept: ["between"], traps: [{"text": "of", "feedback": "the difference **between** A and B."}], explanation: "**between** … and …", skill: "form" },
    { id: "d16-r04", type: "correct", prompt: "Fix the mistake.", wrong: "My phone is different than yours.", accept: ["My phone is different from yours."], explanation: "different **from**.", skill: "form" },
    { id: "d16-r05", type: "choice", prompt: "Which answer fits: 'What makes this hotel special?'", options: ["The view from every room.", "Yes, it is.", "Between the hotels."], answer: 0, explanation: "Answer with the thing that makes it special.", skill: "meaning" },
  ],
};

export default day16;
