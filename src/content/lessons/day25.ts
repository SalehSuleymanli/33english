import type { Lesson } from "../types";

const day25: Lesson = {
  day: 25,
  stage: "communication",
  title: "Prefer, would rather",
  objective: "Say what you like more with prefer, and what you'd choose with would rather.",
  builds_on: "Topic 25 of the syllabus. Would comes from Day 18 (if I came, I would go); here it makes polite choices.",
  outcome: "Choose between options politely and say what you like more.",
  minutes: 20,
  explanation: [
    "**prefer + noun / -ing + to + noun / -ing**: I **prefer** tea **to** coffee. I **prefer** walk**ing to** driv**ing**. Or **prefer to + verb**: I prefer to stay home.",
    "**would rather + base verb (+ than + base verb)**: I**'d rather stay** home **than go** out. Negative: I**'d rather not** say. Asking: **Would you rather** walk or take the bus?",
    "Quick check: **prefer** A **to** B, but would rather A **than** B.",
  ],
  patterns: [
    {
      name: "Prefer A to B",
      slots: [
        { label: "Subject", role: "subject", text: "I" },
        { label: "prefer", role: "verb", text: "prefer" },
        { label: "A", role: "object", text: "tea" },
        { label: "to B", role: "other", text: "to coffee" },
      ],
    },
    {
      name: "Would rather … than",
      slots: [
        { label: "I'd rather", role: "modal", text: "I'd rather" },
        { label: "base verb", role: "verb", text: "walk" },
        { label: "than + base verb", role: "other", text: "than drive" },
      ],
    },
  ],
  examples: [
    { en: "I prefer trains to planes.", note: "**prefer** A **to** B." },
    { en: "I'd rather walk than take the bus.", note: "**would rather** + base verb + **than** + base verb." },
    { en: "I'd rather not talk about it.", note: "**would rather not** = polite refusal." },
    { en: "I prefer walking to driving.", note: "prefer + -ing + **to** + -ing." },
    { en: "Would you rather stay in or go out?", note: "Question: **Would you rather** A **or** B?" },
    { en: "I prefer to work in the morning.", note: "**prefer to** + verb." },
  ],
  forms: [],
  mistakes: [
    { wrong: "I'd rather to stay home.", right: "I'd rather stay home.", why: "would rather + **base verb** (no to)." },
    { wrong: "I prefer tea than coffee.", right: "I prefer tea to coffee.", why: "prefer A **to** B." },
    { wrong: "I would rather to have tea.", right: "I would rather have tea.", why: "would rather + base verb, no to." },
    { wrong: "I prefer more coffee than tea.", right: "I prefer coffee to tea.", why: "prefer already means 'like more'." },
  ],
  guided: {
    goal: "Build: I'd rather cook at home than eat out.",
    steps: [
      { label: "Preference", role: "modal", options: ["I'd rather", "I'd prefer", "I rather"], answer: 0, why: "**I'd rather** + base verb." },
      { label: "Base verb", role: "verb", options: ["cook at home", "to cook at home", "cooking at home"], answer: 0, why: "No to after would rather." },
      { label: "Comparison", role: "connector", options: ["than", "to", "then"], answer: 0, why: "would rather … **than**." },
      { label: "Second option", role: "verb", options: ["eat out.", "eating out.", "to eat out."], answer: 0, why: "Base verb again." },
    ],
    result: "I'd rather cook at home than eat out.",
  },
  practice: [
    { id: "d25-p01", type: "fill", prompt: "Complete with to or than.", sentence: "I prefer summer ___ winter.", accept: ["to"], traps: [{ text: "than", feedback: "prefer A to B." }], explanation: "prefer A **to** B.", skill: "form" },
    { id: "d25-p02", type: "fill", prompt: "Complete with to or than.", sentence: "I'd rather walk ___ wait for the bus.", accept: ["than"], traps: [{ text: "to", feedback: "would rather A than B." }], explanation: "would rather A **than** B.", skill: "form" },
    { id: "d25-p03", type: "order", prompt: "Put the words in order.", tiles: ["I'd", "rather", "not", "talk", "about", "it."], explanation: "**would rather not** + verb.", skill: "word-order" },
    { id: "d25-p04", type: "correct", prompt: "Fix the mistake.", wrong: "I'd rather to go by train.", accept: ["I'd rather go by train.", "I would rather go by train."], explanation: "No **to**.", skill: "form" },
    { id: "d25-p05", type: "correct", prompt: "Fix the mistake.", wrong: "She prefers reading than watching TV.", accept: ["She prefers reading to watching TV."], explanation: "prefer A **to** B.", skill: "form" },
    { id: "d25-p06", type: "listen", prompt: "Listen and type.", audioText: "Would you rather live by the sea or in the mountains?", accept: ["Would you rather live by the sea or in the mountains?"], explanation: "A classic conversation question.", skill: "listening" },
    { id: "d25-p07", type: "speak", prompt: "Answer: Would you rather work from home or in an office?", target: "I'd rather work from home, but I prefer meeting people in person.", explanation: "would rather + prefer together.", skill: "speaking" },
    { id: "d25-p08", type: "translate", from: "az", prompt: "Translate into English.", source: "Evdə qalmağı üstün tuturam.", accept: ["I'd rather stay home.", "I would rather stay home.", "I prefer to stay home.", "I prefer staying home.", "I'd rather stay at home.", "I prefer to stay at home."], explanation: "'üstün tuturam' → **I'd rather** / **I prefer**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "I don't mind.", meaning: "both options are OK", example: "Tea or coffee? — I don't mind." },
    { term: "It's up to you.", meaning: "you choose", example: "Pizza or sushi? It's up to you." },
    { term: "on second thought", meaning: "after thinking again", example: "On second thought, I'd rather stay." },
    { term: "prefer", meaning: "üstün tutmaq", example: "Which do you prefer?" },
    { term: "would rather", meaning: "… daha yaxşı olardı / üstün tutardım", example: "I'd rather not say." },
  ],
  dialogue: {
    title: "Planning the weekend",
    setting: "A couple decides what to do on Saturday.",
    lines: [
      { speaker: "Eli", line: "We can either go hiking or see a film. Which would you rather do?" },
      { speaker: "Nora", line: "I'd rather go hiking than sit in a cinema all afternoon." },
      { speaker: "Eli", line: "Really? I don't like hiking in the cold." },
      { speaker: "Nora", line: "Neither do I, but the forecast says it'll be warm." },
      { speaker: "Eli", line: "OK. I prefer short walks to long ones, though." },
      { speaker: "Nora", line: "Fine — a short walk, then a film. We'll both be happy, and we won't argue with each other!" },
    ],
    focus: ["either go hiking or see a film", "Which would you rather do?", "I'd rather go hiking than", "Neither do I", "I prefer short walks to long ones", "with each other"],
  },
  review: [
    { id: "d25-r01", type: "choice", prompt: "Choose the correct sentence.", options: ["I prefer coffee than tea.", "I prefer coffee to tea.", "I prefer coffee for tea."], answer: 1, explanation: "prefer A **to** B.", skill: "form" },
    { id: "d25-r02", type: "transform", prompt: "Rewrite with would rather.", source: "I prefer to stay in tonight.", instruction: "Start with: I'd rather", accept: ["I'd rather stay in tonight.", "I would rather stay in tonight."], explanation: "**would rather** + base verb.", skill: "form" },
    { id: "d25-r03", type: "fill", prompt: "Complete with to or than.", sentence: "She prefers swimming ___ running.", accept: ["to"], traps: [{"text": "than", "feedback": "prefer A **to** B."}], explanation: "prefer … **to** …", skill: "form" },
    { id: "d25-r04", type: "order", prompt: "Put the words in order.", tiles: ["I'd", "rather", "walk", "than", "drive."], explanation: "would rather + verb + than + verb.", skill: "word-order" },
    { id: "d25-r05", type: "choice", prompt: "Choose the correct sentence.", options: ["Would you rather to come?", "Would you rather come?", "Would you rather coming?"], answer: 1, explanation: "would rather + base verb.", skill: "form" },
  ],
};

export default day25;
