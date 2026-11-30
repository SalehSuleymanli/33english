import type { Lesson } from "../types";

const day22: Lesson = {
  day: 22,
  stage: "communication",
  title: "Each other · either … or · neither … nor",
  objective: "Say that people do something to each other, and choose between two options with either … or and neither … nor.",
  builds_on: "Topic 22 of the syllabus. Small words that join two people or two options inside any frame you know.",
  outcome: "Talk about relationships and choices between two things.",
  minutes: 20,
  explanation: [
    "**each other / one another** = a two-way action: They love **each other** (he loves her and she loves him). **One another** means the same and is slightly more formal; some speakers use it for groups of three or more.",
    "**either … or** = one of two options: We can **either** walk **or** take a taxi. **neither … nor** = not one and not the other: **Neither** Ali **nor** Sara came. (Formal; the verb is positive.)",
    "Short answers: **Me neither / Neither do I** (agreeing with a negative): I don't like coffee. — **Neither do I.** And **So do I** for a positive.",
  ],
  patterns: [
    {
      name: "Either … or",
      slots: [
        { label: "Subject", role: "subject", text: "We" },
        { label: "can", role: "modal", text: "can" },
        { label: "either A", role: "verb", text: "either walk" },
        { label: "or B", role: "other", text: "or take a taxi" },
      ],
    },
    {
      name: "Neither … nor",
      slots: [
        { label: "Neither A", role: "subject", text: "Neither Ali" },
        { label: "nor B", role: "subject", text: "nor Sara" },
        { label: "verb (positive)", role: "verb", text: "came" },
      ],
    },
  ],
  examples: [
    { en: "They help each other with homework.", note: "Two-way action → **each other**." },
    { en: "The team members respect one another.", note: "**one another** — same meaning, slightly formal." },
    { en: "You can either call me or send an email.", note: "**either … or** = one of two." },
    { en: "Neither my brother nor my sister lives here.", note: "**neither … nor** = not A and not B." },
    { en: "I don't eat meat. — Neither do I.", note: "Agreeing with a negative." },
    { en: "I don't like it either.", note: "**either** at the end of a negative = too." },
    { en: "Either is fine.", note: "**Either** alone = one of the two, I don't mind which." },
  ],
  forms: [],
  mistakes: [
    { wrong: "Ali and Sara love themselves. They're getting married!", right: "Ali and Sara love each other. They're getting married!", why: "A two-way feeling → **each other**. Themselves = each one loves himself or herself." },
    { wrong: "Neither Ali nor Sara didn't come.", right: "Neither Ali nor Sara came.", why: "Neither is already negative." },
    { wrong: "I don't like it. — Me too.", right: "I don't like it. — Me neither.", why: "Agreeing with a negative → **me neither / neither do I**." },
    { wrong: "Neither Ali or Sara came.", right: "Neither Ali nor Sara came.", why: "**neither … nor**, **either … or**." },
  ],
  guided: {
    goal: "Build: Neither Tofig nor Ahmad came.",
    steps: [
      { label: "First word", role: "subject", options: ["Neither", "Either", "Not"], answer: 0, why: "Not A and not B → **Neither**." },
      { label: "Person A", role: "subject", options: ["Tofig", "Tofig's", "to Tofig"], answer: 0, why: "A person." },
      { label: "Partner word", role: "connector", options: ["nor Ahmad", "or Ahmad", "and Ahmad"], answer: 0, why: "neither … **nor**." },
      { label: "Verb", role: "verb", options: ["came.", "didn't come.", "not came."], answer: 0, why: "Neither is already negative → positive verb." },
    ],
    result: "Neither Tofig nor Ahmad came.",
  },
  practice: [
    { id: "d22-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["We text each other every day.", "We text ourselves every day.", "We text us every day."], answer: 0, explanation: "Two-way → **each other**.", skill: "vocabulary" },
    { id: "d22-p02", type: "choice", prompt: "'I can't swim.' You can't either. You say:", options: ["Me too.", "Neither can I.", "So can I."], answer: 1, explanation: "Agreeing with a negative → **Neither can I**.", skill: "meaning" },
    { id: "d22-p03", type: "transform", prompt: "Combine with either … or.", source: "We can meet on Monday. We can meet on Tuesday.", instruction: "Start with: We can meet", accept: ["We can meet either on Monday or on Tuesday.", "We can meet on either Monday or Tuesday.", "We can either meet on Monday or on Tuesday.", "We can meet either on Monday or Tuesday."], explanation: "**either** A **or** B.", skill: "form" },
    { id: "d22-p04", type: "transform", prompt: "Combine with neither … nor.", source: "Tofig didn't call. Ahmad didn't call.", instruction: "Start with: Neither", accept: ["Neither Tofig nor Ahmad called."], explanation: "**Neither** A **nor** B + positive verb.", skill: "form" },
    { id: "d22-p05", type: "fill", prompt: "Complete.", sentence: "My parents call each ___ every evening.", accept: ["other"], traps: [{"text": "another", "feedback": "each **other** (one another is two words with one)."}], explanation: "**each other** = two-way.", skill: "vocabulary" },
    { id: "d22-p06", type: "correct", prompt: "Fix the mistake.", wrong: "Neither my phone nor my laptop doesn't work.", accept: ["Neither my phone nor my laptop works.", "Neither my phone nor my laptop is working."], explanation: "**Neither … nor** is already negative.", skill: "negatives" },
    { id: "d22-p07", type: "listen", prompt: "Listen and type.", audioText: "You can either stay here or come with us.", accept: ["You can either stay here or come with us."], explanation: "**either … or** = one of two.", skill: "listening" },
    { id: "d22-p08", type: "translate", from: "az", prompt: "Translate into English.", source: "Onlar bir-birini sevir.", accept: ["They love each other.", "They love one another."], explanation: "'bir-birini' → **each other**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "either / neither (alone)", meaning: "one of two / not one of two", example: "Which one? — Either is fine." },
    { term: "Me neither.", meaning: "agreeing with a negative (informal)", example: "I'm not hungry. — Me neither." },
    { term: "So do I.", meaning: "agreeing with a positive", example: "I love this song. — So do I." },
    { term: "each other", meaning: "bir-biri (two-way)", example: "We trust each other." },
    { term: "one another", meaning: "same as each other, a bit formal", example: "The players support one another." },
  ],
  dialogue: {
    title: "Old friends",
    setting: "Two friends meet after a long time.",
    lines: [
      { speaker: "Lala", line: "Do you and Murad still see each other?" },
      { speaker: "Rena", line: "Not often. We either text or call once a month." },
      { speaker: "Lala", line: "And your sisters? Do they visit you?" },
      { speaker: "Rena", line: "Neither Aysel nor Gunel has time these days." },
      { speaker: "Lala", line: "I don't see my sister much either." },
    ],
    focus: ["see each other", "either text or call", "Neither Aysel nor Gunel", "either"],
  },
  review: [
    { id: "d22-r01", type: "fill", prompt: "Complete.", sentence: "___ my phone nor my laptop is working.", accept: ["Neither"], explanation: "**Neither** … nor.", skill: "form" },
    { id: "d22-r02", type: "order", prompt: "Put the words in order.", tiles: ["They", "don't", "talk", "to", "each", "other."], explanation: "**each other** at the end.", skill: "word-order" },
    { id: "d22-r03", type: "correct", prompt: "Fix the mistake.", wrong: "I don't like horror films. — Me too.", accept: ["I don't like horror films. — Me neither.", "I don't like horror films. — Neither do I."], explanation: "Negative → **Me neither**.", skill: "meaning" },
    { id: "d22-r04", type: "choice", prompt: "Choose the correct sentence.", options: ["We can either go today or tomorrow.", "We can either go today nor tomorrow.", "We can neither go today or tomorrow."], answer: 0, explanation: "**either … or**.", skill: "form" },
    { id: "d22-r05", type: "transform", prompt: "Combine with neither … nor.", source: "Ali can't swim. Sara can't swim.", instruction: "Start with: Neither", accept: ["Neither Ali nor Sara can swim."], explanation: "Neither A nor B + positive verb.", skill: "form" },
  ],
};

export default day22;
