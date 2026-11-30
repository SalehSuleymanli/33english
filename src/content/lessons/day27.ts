import type { Lesson } from "../types";

const day27: Lesson = {
  day: 27,
  stage: "communication",
  title: "Prepositions: at, on, in and more",
  objective: "Choose the right preposition for time and place, and use to, from, with, about, for.",
  builds_on: "Topic 27 of the syllabus. Small words that sit inside every sentence you build.",
  outcome: "Say when and where things happen precisely.",
  minutes: 20,
  explanation: [
    "Time: **at** + clock time (at 6, at noon, at night), **on** + day or date (on Monday, on 5 May), **in** + month, year, season or part of the day (in June, in 2024, in the morning).",
    "Place: **at** a point (at the gate, at home, at work), **in** an area or container (in Baku, in the room), **on** a surface or line (on the table, on the wall, on the train). **arrive at** a building / **arrive in** a city or country — never arrive to.",
    "Other key prepositions: **to** (direction, -a), **from** (-dan), **with** (ilə), **about** (haqqında), **for** (üçün).",
    "**arrive in** a city / country, **arrive at** a building — never arrive to. But **go to**, **come to**.",
  ],
  patterns: [
    {
      name: "Time preposition",
      slots: [
        { label: "Subject + verb", role: "subject", text: "My flight leaves" },
        { label: "at + time", role: "time", text: "at 6:40" },
        { label: "on + day", role: "time", text: "on Friday" },
      ],
    },
    {
      name: "Place",
      slots: [
        { label: "Subject + be", role: "subject", text: "The keys are" },
        { label: "preposition", role: "other", text: "on" },
        { label: "place", role: "place", text: "the table" },
      ],
    },
  ],
  examples: [
    { en: "My flight leaves at 6:40 on Friday.", note: "**at** + time, **on** + day." },
    { en: "We arrived in Rome in the morning.", note: "City → **arrive in**; part of the day → **in**." },
    { en: "Meet me at the main entrance.", note: "A point → **at**." },
    { en: "I'm at home now.", note: "**at** home, **at** work, **at** school." },
    { en: "The picture is on the wall.", note: "A surface → **on**." },
    { en: "I talked to her about the trip.", note: "talk **to** someone **about** something." },
    { en: "This gift is from my sister.", note: "**from** = -dan." },
  ],
  forms: [],
  mistakes: [
    { wrong: "The meeting is in Monday at 9.", right: "The meeting is on Monday at 9.", why: "Days → **on**." },
    { wrong: "We arrived to Baku at night.", right: "We arrived in Baku at night.", why: "arrive **in** a city, **at** a building — never arrive to." },
    { wrong: "I am in home.", right: "I am at home.", why: "Fixed: **at** home." },
    { wrong: "We met in the morning on 9 o'clock.", right: "We met in the morning at 9 o'clock.", why: "Clock time → **at**." },
  ],
  guided: {
    goal: "Build: See you on Monday at nine.",
    steps: [
      { label: "Greeting", role: "verb", options: ["See you", "Seeing you", "See"], answer: 0, why: "Fixed phrase: **See you**." },
      { label: "Day", role: "time", options: ["on Monday", "in Monday", "at Monday"], answer: 0, why: "Days → **on**." },
      { label: "Time", role: "time", options: ["at nine.", "in nine.", "on nine."], answer: 0, why: "Clock time → **at**." },
    ],
    result: "See you on Monday at nine.",
  },
  practice: [
    { id: "d27-p01", type: "choice", prompt: "Choose the correct preposition.", options: ["My birthday is in 12 May.", "My birthday is on 12 May.", "My birthday is at 12 May."], answer: 1, explanation: "Dates → **on**.", skill: "vocabulary" },
    { id: "d27-p02", type: "fill", prompt: "Complete with at, on or in.", sentence: "The museum opens ___ 10 o'clock.", accept: ["at"], traps: [{ text: "in", feedback: "Clock time → at." }, { text: "on", feedback: "Clock time → at." }], explanation: "Clock time → **at**.", skill: "vocabulary" },
    { id: "d27-p03", type: "order", prompt: "Put the words in order.", tiles: ["We", "arrived", "in", "London", "on", "Sunday."], explanation: "arrive **in** a city, **on** a day.", skill: "word-order" },
    { id: "d27-p04", type: "correct", prompt: "Fix the mistake.", wrong: "We arrived to the airport at 5.", accept: ["We arrived at the airport at 5.", "We got to the airport at 5."], explanation: "arrive **at** a place (in a city/country).", skill: "vocabulary" },
    { id: "d27-p05", type: "listen", prompt: "Listen and type.", audioText: "Our train leaves at nine in the morning on Monday.", accept: ["Our train leaves at nine in the morning on Monday.", "Our train leaves at 9 in the morning on Monday."], explanation: "**at** + time, **in** the morning, **on** + day.", skill: "listening" },
    { id: "d27-p06", type: "speak", prompt: "Book a table by phone.", target: "Can I book a table for two at eight on Saturday?", explanation: "**at** + time, **on** + day.", skill: "speaking" },
    { id: "d27-p07", type: "choice", prompt: "Choose the correct sentence.", options: ["The keys are on the table.", "The keys are at the table.", "The keys are in the table."], answer: 0, explanation: "A surface → **on**.", skill: "vocabulary" },
    { id: "d27-p08", type: "translate", from: "az", prompt: "Translate into English.", source: "Mən 2020-ci ildə Bakıda yaşayırdım.", accept: ["I lived in Baku in 2020.", "In 2020 I lived in Baku.", "I was living in Baku in 2020.", "In 2020, I lived in Baku."], explanation: "City and year → **in**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "at the weekend / on the weekend", meaning: "Saturday and Sunday (UK / US)", example: "What are you doing at the weekend?" },
    { term: "on time / in time", meaning: "exactly at the planned time / early enough", example: "The train left on time. We arrived just in time." },
    { term: "at home / at work", meaning: "evdə / işdə", example: "I'm at work until six." },
    { term: "on time", meaning: "vaxtında", example: "The train was on time." },
    { term: "in the morning", meaning: "səhər", example: "I study in the morning." },
  ],
  dialogue: {
    title: "Meeting up",
    setting: "Two friends arrange to meet.",
    lines: [
      { speaker: "Nijat", line: "Are you free on Saturday?" },
      { speaker: "Aysu", line: "Yes, but only in the afternoon. I'm at work in the morning." },
      { speaker: "Nijat", line: "Let's meet at four, then. At the café on Nizami Street?" },
      { speaker: "Aysu", line: "Great. I'll come from the office by metro." },
      { speaker: "Nijat", line: "Perfect. See you on Saturday at four!" },
    ],
    focus: ["on Saturday", "in the afternoon", "at work", "at four", "on Nizami Street", "from the office"],
  },
  review: [
    { id: "d27-r01", type: "choice", prompt: "Choose the correct sentence.", options: ["See you in Monday.", "See you on Monday.", "See you at Monday."], answer: 1, explanation: "Days → **on**.", skill: "vocabulary" },
    { id: "d27-r02", type: "fill", prompt: "Complete with at, on or in.", sentence: "I usually go running ___ the morning.", accept: ["in"], explanation: "Part of day → **in** the morning.", skill: "vocabulary" },
    { id: "d27-r03", type: "fill", prompt: "Complete with at, on or in.", sentence: "My birthday is ___ July.", accept: ["in"], explanation: "Months → **in**.", skill: "vocabulary" },
    { id: "d27-r04", type: "correct", prompt: "Fix the mistake.", wrong: "We arrived to London at night.", accept: ["We arrived in London at night."], explanation: "arrive **in** a city.", skill: "vocabulary" },
    { id: "d27-r05", type: "order", prompt: "Put the words in order.", tiles: ["The", "phone", "is", "on", "the", "table."], explanation: "Surface → **on**.", skill: "word-order" },
  ],
};

export default day27;
