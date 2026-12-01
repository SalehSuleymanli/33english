import type { Lesson } from "../types";

const day30: Lesson = {
  day: 30,
  stage: "application",
  title: "As, like · so, such · -ing or to",
  objective: "Tell as from like and so from such, and know which verbs take -ing or to.",
  builds_on: "Small choices that make your English sound right: as or like, so or such, -ing or to.",
  outcome: "Describe things strongly and use verb + verb correctly.",
  minutes: 20,
  explanation: [
    "**like + noun** = similar to: She sings **like** a professional. **as + role** = in that role, really: She works **as** a nurse.",
    "**so + adjective**: It's **so** hot. **such (a) + adjective + noun**: It's **such a** hot day. Easy test: a noun after it → **such**.",
    "Some verbs take **-ing**: enjoy, finish, avoid, mind, keep. Some take **to**: want, decide, hope, plan, need. After a preposition always **-ing**: good **at** drawing. A few change meaning: **stop smoking** (quit) vs **stop to smoke** (pause in order to smoke).",
  ],
  patterns: [
    {
      name: "Such vs so",
      slots: [
        { label: "It's", role: "subject", text: "It's" },
        { label: "such a", role: "other", text: "such a" },
        { label: "adjective + noun", role: "complement", text: "long flight" },
      ],
    },
  ],
  examples: [
    { en: "It was such a long queue that we gave up.", note: "**such a** + adjective + noun." },
    { en: "The hotel was so expensive!", note: "**so** + adjective alone." },
    { en: "She speaks English like a native speaker.", note: "**like** + noun = similar to." },
    { en: "He worked as a guide for ten years.", note: "A real job → **as**." },
    { en: "I really enjoy travelling, but I hate waiting.", note: "enjoy / hate + **-ing**." },
    { en: "He works as a teacher.", note: "Real job → **as**." },
    { en: "He talks like a teacher.", note: "Similar to → **like**." },
  ],
  forms: [],
  mistakes: [
    { wrong: "It's so a beautiful day.", right: "It's such a beautiful day.", why: "**such a** + adjective + noun; **so** + adjective alone." },
    { wrong: "He works like a teacher.", right: "He works as a teacher.", why: "His job → **as**. (Like a teacher = similar to one.)" },
    { wrong: "I enjoy to travel.", right: "I enjoy travelling.", why: "enjoy + **-ing**." },
    { wrong: "I decided going home.", right: "I decided to go home.", why: "decide + **to**." },
  ],
  guided: {
    goal: "Build: It was such a long flight.",
    steps: [
      { label: "Subject + be", role: "subject", options: ["It was", "It", "Was it"], answer: 0, why: "Statement: **It was**." },
      { label: "Strong word", role: "other", options: ["such a", "so a", "so"], answer: 0, why: "A noun follows → **such a**." },
      { label: "Adjective", role: "complement", options: ["long", "longly", "length"], answer: 0, why: "Adjective before the noun: **long**." },
      { label: "Noun", role: "object", options: ["flight.", "flying.", "fly."], answer: 0, why: "such a + adjective + **noun**." },
    ],
    result: "It was such a long flight.",
  },
  practice: [
    { id: "d30-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["It was so a good film.", "It was such a good film.", "It was such good film."], answer: 1, explanation: "**such a** + adjective + noun.", skill: "form" },
    { id: "d30-p02", type: "fill", prompt: "Complete with as or like.", sentence: "He worked ___ a taxi driver for ten years.", accept: ["as"], traps: [{ text: "like", feedback: "A real job/role → as." }], explanation: "Role → **as**.", skill: "vocabulary" },
    { id: "d30-p03", type: "fill", prompt: "Complete with the correct form of pack.", sentence: "Have you finished ___ yet?", accept: ["packing"], traps: [{ text: "to pack", feedback: "finish + -ing." }], explanation: "finish + **-ing**.", skill: "form" },
    { id: "d30-p04", type: "transform", prompt: "Rewrite with so.", source: "It was such a hot day.", instruction: "Start with: The day was", accept: ["The day was so hot.", "The day was so hot!"], explanation: "No noun after it → **so** + adjective.", skill: "form" },
    { id: "d30-p05", type: "correct", prompt: "Fix the mistake.", wrong: "I decided going to bed early.", accept: ["I decided to go to bed early."], explanation: "decide + **to**.", skill: "form" },
    { id: "d30-p06", type: "translate", from: "az", prompt: "Translate into English.", source: "O, müəllim kimi işləyir.", accept: ["She works as a teacher.", "He works as a teacher."], explanation: "Real job → **as** a teacher.", skill: "writing" },
    { id: "d30-p07", type: "fill", prompt: "Complete with so or such.", sentence: "It was ___ a good film!", accept: ["such"], traps: [{"text": "so", "feedback": "A noun follows (a good film) → such."}], explanation: "**such a** + adjective + noun.", skill: "form" },
    { id: "d30-p08", type: "choice", prompt: "Choose the correct sentence.", options: ["I enjoy to cook.", "I enjoy cooking.", "I enjoy cook."], answer: 1, explanation: "enjoy + **-ing**.", skill: "form" },
  ],
  vocabulary: [
    { term: "book", meaning: "reserve a room, table or ticket", example: "I booked a room for three nights." },
    { term: "such a shame", meaning: "how sad / what a pity", example: "It's such a shame you can't come." },
    { term: "look like", meaning: "seem similar to", example: "It looks like rain." },
    { term: "be good at + -ing", meaning: "do something well", example: "She's good at organising trips." },
    { term: "such a shame", meaning: "çox heyif", example: "It's such a shame you can't come." },
  ],
  dialogue: {
    title: "Planning a weekend trip",
    setting: "Two colleagues plan a short trip to Sheki.",
    lines: [
      { speaker: "Ali", line: "So, when do we leave? On Friday evening?" },
      { speaker: "Sabina", line: "Yes, the bus leaves at seven, so we'll arrive in Sheki at about midnight." },
      { speaker: "Ali", line: "That's such a long journey! But the hotel looks so nice in the photos." },
      { speaker: "Sabina", line: "It does. My cousin worked there as a manager. He says it's like a small palace." },
      { speaker: "Ali", line: "Great. I've finished booking the tickets. Do you want to visit the old caravanserai?" },
      { speaker: "Sabina", line: "Of course! I really enjoy walking around old places." },
    ],
    focus: ["On Friday evening", "at seven", "arrive in Sheki", "such a long journey", "so nice", "as a manager", "like a small palace", "finished booking", "enjoy walking"],
  },
  review: [
    { id: "d30-r01", type: "transform", prompt: "Rewrite with such.", source: "The day was so beautiful.", instruction: "Start with: It was such", accept: ["It was such a beautiful day."], explanation: "**such a** + adjective + noun.", skill: "form" },
    { id: "d30-r02", type: "order", prompt: "Put the words in order.", tiles: ["I", "enjoy", "meeting", "new", "people."], explanation: "enjoy + **-ing**.", skill: "word-order" },
    { id: "d30-r03", type: "correct", prompt: "Fix the mistake.", wrong: "She sings as an angel.", accept: ["She sings like an angel."], explanation: "Similar to → **like**.", skill: "vocabulary" },
    { id: "d30-r04", type: "choice", prompt: "Choose the correct sentence.", options: ["She works like a nurse.", "She works as a nurse."], answer: 1, explanation: "Her real job → **as**.", skill: "vocabulary" },
    { id: "d30-r05", type: "fill", prompt: "Complete (want + verb).", sentence: "I want ___ learn English.", accept: ["to"], explanation: "want + **to**.", skill: "form" },
  ],
};

export default day30;
