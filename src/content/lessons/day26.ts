import type { Lesson } from "../types";

const day26: Lesson = {
  day: 26,
  stage: "communication",
  title: "Not only … but also · the thing is · the main question is",
  objective: "Add a stronger second point, and lead into the real problem or question in a discussion.",
  builds_on: "Topic 26 of the syllabus. Phrases that make your speaking sound natural and organised — very useful for IELTS Speaking (Day 33).",
  outcome: "Give opinions and disagree politely in a discussion.",
  minutes: 20,
  explanation: [
    "**not only … but also** adds a stronger second point: She's **not only** smart **but also** kind. Useful opinion openers: **The thing is…** / **The main question is…** / **I see your point, but…**",
    "**not only … but also** joins two good (or bad) points: The plan is **not only** cheaper **but also** faster.",
    "**The thing is, …** introduces the real problem (informal): **The thing is**, I don't have time.",
    "**The main question is** + question word + sentence: **The main question is how** we pay for it. Also: **The problem is that…**, **The point is that…**",
  ],
  patterns: [
    {
      name: "Not only … but also",
      slots: [
        { label: "Subject + be", role: "subject", text: "She is" },
        { label: "not only A", role: "complement", text: "not only smart" },
        { label: "but also B", role: "complement", text: "but also kind" },
      ],
    },
    {
      name: "The main question is",
      slots: [
        { label: "The main question is", role: "subject", text: "The main question is" },
        { label: "question word", role: "question", text: "who" },
        { label: "sentence", role: "verb", text: "will pay" },
      ],
    },
  ],
  examples: [
    { en: "The plan is not only cheaper but also faster.", note: "**not only … but also**." },
    { en: "I see your point, but the thing is, we don't have the budget.", note: "Polite disagreement." },
    { en: "He is not only smart but also kind.", note: "**not only** A **but also** B." },
    { en: "The thing is, I don't have enough time.", note: "**The thing is** = the real problem." },
    { en: "The main question is who will pay for it.", note: "**The main question is** + who/how/whether…" },
    { en: "The point is that we need a decision today.", note: "**The point is that** + sentence." },
  ],
  forms: [],
  mistakes: [
    { wrong: "She is not only smart but kind.", right: "She is not only smart but also kind.", why: "not only … but **also**." },
    { wrong: "The main question is who will pay for it?", right: "The main question is who will pay for it.", why: "Statement word order, no question mark." },
    { wrong: "The thing is that, I'm busy.", right: "The thing is, I'm busy.", why: "Spoken: **The thing is,** + sentence." },
    { wrong: "Not only he is rich, but also famous.", right: "He is not only rich but also famous.", why: "Put not only before the first point." },
  ],
  guided: {
    goal: "Build: The plan is not only cheaper but also faster.",
    steps: [
      { label: "Subject + be", role: "subject", options: ["The plan is", "The plan", "Is the plan"], answer: 0, why: "Statement: **The plan is**." },
      { label: "First point", role: "complement", options: ["not only cheaper", "not cheaper only", "only not cheaper"], answer: 0, why: "**not only** + point." },
      { label: "Second point", role: "complement", options: ["but also faster.", "but faster also.", "also but faster."], answer: 0, why: "**but also** + point." },
    ],
    result: "The plan is not only cheaper but also faster.",
  },
  practice: [
    { id: "d26-p01", type: "transform", prompt: "Combine with not only … but also.", source: "The app is free. It is easy to use.", instruction: "Start with: The app is not only", accept: ["The app is not only free but also easy to use.", "The app is not only free, but also easy to use."], explanation: "**not only** A **but also** B.", skill: "form" },
    { id: "d26-p02", type: "listen", prompt: "Listen and type.", audioText: "I see your point, but the main question is whether we can afford it.", accept: ["I see your point, but the main question is whether we can afford it.", "I see your point but the main question is whether we can afford it."], explanation: "Polite disagreement + whether.", skill: "listening" },
    { id: "d26-p03", type: "speak", prompt: "Disagree politely.", target: "I see what you mean, but I'm not sure it's the best option.", explanation: "Acknowledge first, then disagree.", skill: "speaking" },
    { id: "d26-p04", type: "choice", prompt: "Choose the correct sentence.", options: ["He's not only funny but also clever.", "He's not only funny but clever also.", "He's only not funny but also clever."], answer: 0, explanation: "**not only** … **but also** …", skill: "form" },
    { id: "d26-p05", type: "fill", prompt: "Complete.", sentence: "The ___ is, I can't afford it.", accept: ["thing"], explanation: "**The thing is**, …", skill: "vocabulary" },
    { id: "d26-p06", type: "transform", prompt: "Make it a main question.", source: "Who will do the work?", instruction: "Start with: The main question is", accept: ["The main question is who will do the work.", "The main question is who will do the work"], explanation: "Statement order after **The main question is**.", skill: "questions" },
    { id: "d26-p07", type: "order", prompt: "Put the words in order.", tiles: ["The", "problem", "is", "that", "we", "are", "late."], explanation: "**The problem is that** + sentence.", skill: "word-order" },
    { id: "d26-p08", type: "correct", prompt: "Fix the mistake.", wrong: "This phone is not only cheap but good.", accept: ["This phone is not only cheap but also good."], explanation: "but **also**.", skill: "form" },
    { id: "d26-p09", type: "translate", from: "az", prompt: "Translate into English.", source: "Məsələ ondadır ki, vaxtım yoxdur.", accept: ["The thing is, I don't have time.", "The thing is I don't have time.", "The problem is that I don't have time.", "The thing is, I have no time."], explanation: "'Məsələ ondadır ki' → **The thing is**.", skill: "writing" },
  ],
  vocabulary: [
    { term: "I see your point, but…", meaning: "polite disagreement", example: "I see your point, but it's too risky." },
    { term: "The thing is…", meaning: "introduces the real problem (informal)", example: "The thing is, I don't have time." },
    { term: "The main question is…", meaning: "focuses the discussion", example: "The main question is who will pay." },
    { term: "The point is…", meaning: "əsas fikir budur ki", example: "The point is, we need help." },
    { term: "To be honest,…", meaning: "düzünü desəm", example: "To be honest, I didn't like it." },
  ],
  dialogue: {
    title: "A team decision",
    setting: "Two colleagues disagree about how to launch a product.",
    lines: [
      { speaker: "Aidan", line: "I think we should launch next month. According to our survey, customers are ready." },
      { speaker: "Fidan", line: "I see your point, but the thing is, the app still has bugs." },
      { speaker: "Aidan", line: "Although there are some bugs, they're small." },
      { speaker: "Fidan", line: "Even so, the main question is whether users will trust us after a bad first week." },
      { speaker: "Aidan", line: "Fair enough. Despite the risk, I still think speed matters." },
      { speaker: "Fidan", line: "Then let's do a small launch. It's not only safer but also cheaper." },
    ],
    focus: ["According to", "I see your point, but", "the thing is", "Although there are", "whether users will trust us", "Despite the risk", "not only safer but also cheaper"],
  },
  review: [
    { id: "d26-r01", type: "choice", prompt: "Which phrase introduces the real problem?", options: ["The thing is,", "For example,", "As usual,"], answer: 0, explanation: "**The thing is** = the real problem.", skill: "meaning" },
    { id: "d26-r02", type: "fill", prompt: "Complete.", sentence: "She speaks not only English ___ also French.", accept: ["but"], explanation: "not only … **but** also.", skill: "form" },
    { id: "d26-r03", type: "order", prompt: "Put the words in order.", tiles: ["The", "main", "question", "is", "how", "we", "pay."], explanation: "Statement order after the main question is.", skill: "word-order" },
    { id: "d26-r04", type: "correct", prompt: "Fix the mistake.", wrong: "The main question is where are we going?", accept: ["The main question is where we are going.", "The main question is where we're going."], explanation: "Statement word order.", skill: "questions" },
    { id: "d26-r05", type: "transform", prompt: "Disagree politely.", source: "It's too expensive.", instruction: "Start with: The thing is,", accept: ["The thing is, it's too expensive.", "The thing is, it is too expensive.", "The thing is it's too expensive."], explanation: "**The thing is**, + the real problem.", skill: "speaking" },
  ],
};

export default day26;
