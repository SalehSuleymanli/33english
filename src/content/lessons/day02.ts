import type { Lesson } from "../types";

const day02: Lesson = {
  day: 2,
  stage: "foundation",
  frame: "states",
  title: "I am, I was, I will be",
  objective: "Say who, what, where and how someone or something is — now, before and later.",
  builds_on: "Day 1 said what exists. Today you say who or what someone is, where and how — still without an action verb.",
  outcome: "Introduce yourself and describe people and places in any time.",
  minutes: 30,
  explanation: [
    "**to be** = am / is / are now: I **am** tired. She **is** at home. They **are** students. I → am, he / she / it → is, you / we / they → are.",
    "Past: **was / were** (I, he, she, it → was; you, we, they → were): I **was** tired yesterday.",
    "Future: **will be** for everyone: I **will be** at work tomorrow.",
    "Question: be goes first — **Are** you tired? **Were** you at home? **Will** you **be** there? Negative: add **not** — I am **not**, she was**n't**, we **won't be**.",
  ],
  patterns: [
    {
      name: "Positive",
      slots: [
        { label: "Subject", role: "subject", text: "She" },
        { label: "am / is / are", role: "be", text: "is" },
        { label: "description", role: "complement", text: "a nurse" },
      ],
    },
    {
      name: "Negative",
      slots: [
        { label: "Subject", role: "subject", text: "They" },
        { label: "be", role: "be", text: "are" },
        { label: "not", role: "negation", text: "not" },
        { label: "description", role: "complement", text: "at home" },
      ],
    },
    {
      name: "Past",
      slots: [
        { label: "Subject", role: "subject", text: "The film" },
        { label: "was / were", role: "be", text: "was" },
        { label: "description", role: "complement", text: "boring" },
      ],
    },
  ],
  examples: [
    { en: "I'm a teacher.", note: "Jobs need **a / an**: a teacher, an engineer." },
    { en: "She's from Brazil, but she's in Madrid now.", note: "Be + from (origin), be + in (location)." },
    { en: "We aren't tired. We're hungry.", note: "**Aren't** = are not." },
    { en: "Is your brother married?", note: "Question: **Is** + subject + description." },
    { en: "I was tired after the trip.", note: "I → **was**." },
    { en: "We were at the beach all day.", note: "We → **were**." },
    { en: "The tickets weren't expensive.", note: "Tickets (plural) → **weren't**." },
    { en: "Was the hotel nice?", note: "Past question: **Was** + subject." },
  ],
  forms: [
    { label: "I", positive: "I'm ready.", negative: "I'm not ready.", question: "Am I late?", shortAnswers: "Yes, you are. / No, you aren't." },
    { label: "He / she / it", positive: "She's a doctor.", negative: "She isn't a doctor.", question: "Is she a doctor?", shortAnswers: "Yes, she is. / No, she isn't." },
    { label: "Past · I / he / she / it", positive: "He was at home.", negative: "He wasn't at home.", question: "Was he at home?", shortAnswers: "Yes, he was. / No, he wasn't." },
    { label: "Past · you / we / they", positive: "You were right.", negative: "You weren't right.", question: "Were you right?", shortAnswers: "Yes, you were. / No, you weren't." },
  ],
  mistakes: [
    { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree is a verb, not a description. Don't add be (that's Structure 3)." },
    { wrong: "She is teacher.", right: "She is a teacher.", why: "One person's job needs **a / an**." },
    { wrong: "He have 25 years.", right: "He is 25 (years old).", why: "Age uses **be** in English, not have." },
    { wrong: "They was very friendly.", right: "They were very friendly.", why: "They → **were**." },
    { wrong: "I born in 1998.", right: "I was born in 1998.", why: "Born needs **was / were**." },
  ],
  guided: {
    goal: "Build: Is your sister a doctor?",
    steps: [
      { label: "Start the question", role: "be", options: ["Does", "Is", "Are"], answer: 1, why: "Your sister = she → **Is**." },
      { label: "Add the subject", role: "subject", options: ["your sister", "she your sister", "sister"], answer: 0, why: "The subject comes right after be in a question." },
      { label: "Add the description", role: "complement", options: ["doctor?", "a doctor?", "the doctor job?"], answer: 1, why: "Jobs take **a / an**." },
    ],
    result: "Is your sister a doctor?",
  },
  practice: [
    { id: "d02-p01", type: "choice", prompt: "Choose the correct sentence.", options: ["My friends is from Turkey.", "My friends are from Turkey.", "My friends am from Turkey."], answer: 1, explanation: "My friends = they → **are**.", frame: "states", skill: "form" },
    { id: "d02-p02", type: "fill", prompt: "Complete with am, is or are.", sentence: "It ___ very hot in July.", accept: ["is"], explanation: "It → **is**.", frame: "states", skill: "form" },
    { id: "d02-p03", type: "fill", prompt: "Complete with the negative.", sentence: "I'm sorry, Ms. Lopez ___ in the office today.", accept: ["isn't", "is not"], traps: [{ text: "doesn't", feedback: "Structure 2 uses be: is not / isn't." }], explanation: "Negative of is: **isn't**.", frame: "states", skill: "negatives" },
    { id: "d02-p04", type: "order", prompt: "Make a question.", tiles: ["Are", "you", "from", "Canada?"], explanation: "**Be** first, then the subject.", frame: "states", skill: "questions" },
    { id: "d02-p05", type: "transform", prompt: "Make it a question.", source: "She is your manager.", instruction: "Ask about it.", accept: ["Is she your manager?"], explanation: "Swap: **Is she…?**", frame: "states", skill: "questions" },
    { id: "d02-p06", type: "transform", prompt: "Make it negative.", source: "We are ready to start.", instruction: "Use not.", accept: ["We are not ready to start.", "We aren't ready to start.", "We're not ready to start."], explanation: "**are + not**.", frame: "states", skill: "negatives" },
    { id: "d02-p07", type: "choice", prompt: "Choose the correct form.", options: ["My parents was in Rome last year.", "My parents were in Rome last year.", "My parents will in Rome last year."], answer: 1, explanation: "Parents = they → **were**.", frame: "states", skill: "tense" },
    { id: "d02-p08", type: "fill", prompt: "Complete with was or were.", sentence: "The exam ___ easier than I expected.", accept: ["was"], traps: [{ text: "were", feedback: "The exam is one thing → was." }], explanation: "One thing → **was**.", frame: "states", skill: "tense" },
    { id: "d02-p09", type: "fill", prompt: "Complete with the future.", sentence: "Don't call at seven — I ___ at the gym.", accept: ["will be", "'ll be"], traps: [{ text: "will", feedback: "You need be before at the gym: will be." }], explanation: "Future state: **will be**.", frame: "states", skill: "tense" },
    { id: "d02-p10", type: "transform", prompt: "Put it in the past.", source: "The shops are closed.", instruction: "Use yesterday.", accept: ["The shops were closed yesterday.", "Yesterday the shops were closed."], explanation: "are → **were**.", frame: "states", skill: "tense" },
    { id: "d02-p11", type: "transform", prompt: "Make it a question.", source: "The concert was good.", instruction: "Ask about it.", accept: ["Was the concert good?"], explanation: "**Was** + subject + description?", frame: "states", skill: "questions" },
    { id: "d02-p12", type: "order", prompt: "Make a sentence.", tiles: ["I", "won't", "be", "late", "again."], explanation: "Subject + **won't be** + description.", frame: "states", skill: "word-order" },
  ],
  vocabulary: [
    { term: "Nice to meet you.", meaning: "what you say when you meet someone for the first time", example: "Hi, I'm Ana. — Nice to meet you, Ana." },
    { term: "be from", meaning: "your home country or city", example: "Where are you from?" },
    { term: "be married / single", meaning: "have / not have a husband or wife", example: "Is your brother married?" },
    { term: "last night / last week", meaning: "the night / week before this one", example: "Where were you last night?" },
    { term: "two days ago", meaning: "two days before today", example: "I was in London two days ago." },
    { term: "the day after tomorrow", meaning: "in two days", example: "The shop will be closed the day after tomorrow." },
  ],
  dialogue: {
    title: "How was your weekend?",
    setting: "Two colleagues talk on Monday morning.",
    lines: [
      { speaker: "Rita", line: "Hi! How was your weekend?" },
      { speaker: "Arman", line: "It was great, thanks. We were at the lake." },
      { speaker: "Rita", line: "Lovely! Was the weather good?" },
      { speaker: "Arman", line: "It wasn't great on Saturday, but Sunday was perfect. What about you?" },
      { speaker: "Rita", line: "I was at home. I was too tired to go out." },
      { speaker: "Arman", line: "Well, next weekend will be better. It's a long weekend!" },
    ],
    focus: ["How was your weekend?", "We were at the lake", "Was the weather good?", "will be better"],
  },
  review: [
    { id: "d02-r01", type: "choice", prompt: "Choose the correct question.", options: ["Your parents are at home?", "Are your parents at home?", "Do your parents at home?"], answer: 1, explanation: "Be comes first: **Are** your parents…?", frame: "states", skill: "questions" },
    { id: "d02-r02", type: "fill", prompt: "Complete.", sentence: "I ___ not hungry, thanks.", accept: ["am"], traps: [{ text: "is", feedback: "I always takes am." }, { text: "are", feedback: "I always takes am." }], explanation: "**I am**.", frame: "states", skill: "form" },
    { id: "d02-r03", type: "transform", prompt: "Make it negative.", source: "The museum is open on Mondays.", instruction: "Use not.", accept: ["The museum is not open on Mondays.", "The museum isn't open on Mondays."], explanation: "**is not / isn't**.", frame: "states", skill: "negatives" },
    { id: "d02-r04", type: "choice", prompt: "Choose the correct question.", options: ["Did they be at the party?", "Were they at the party?", "Was they at the party?"], answer: 1, explanation: "They → **were**, at the front.", frame: "states", skill: "questions" },
    { id: "d02-r05", type: "fill", prompt: "Complete.", sentence: "The food ___ very good — I didn't like it.", accept: ["wasn't", "was not"], explanation: "Negative past: **wasn't**.", frame: "states", skill: "negatives" },
    { id: "d02-r06", type: "transform", prompt: "Put it in the future.", source: "The meeting is short.", instruction: "Use will.", accept: ["The meeting will be short."], explanation: "**will be**.", frame: "states", skill: "tense" },
  ],
};

export default day02;
