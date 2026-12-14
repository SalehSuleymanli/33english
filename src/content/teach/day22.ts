import type { Teach } from "./types";

export const TEACH_22: Teach = {
  day: 22,
  summary: { az: "Each other / one another = bir-biri. Either … or = ya … ya da. Neither … nor = nə … nə də.", ru: "Each other / one another = друг друга. Either … or = или … или. Neither … nor = ни … ни." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Bir-birini sevirlər» → They love each other. «Ya zəng et, ya da yaz» → Either call or text. «Nə Tofiq gəldi, nə də Əhməd» → Neither Tofig nor Ahmad came (inkar artıq neither sözündədir, ona görə fel təsdiq formasındadır).", ru: "«Они любят друг друга» → They love each other. «Или позвони, или напиши» → Either call or text. «Не пришли ни Тофиг, ни Ахмед» → Neither Tofig nor Ahmad came (отрицание уже в neither, глагол утвердительный)." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "EITHER A OR B", ru: "EITHER A OR B" }, parts: [{ text: "You can", role: "subject", note: { az: "edə bilərsən", ru: "ты можешь" } }, { text: "either call me", role: "verb", note: { az: "ya zəng et", ru: "или позвонить" } }, { text: "or text me", role: "other", note: { az: "ya da yaz", ru: "или написать" } }], example: "You can either call me or text me." },
        { kind: "formula", label: { az: "NEITHER A NOR B + TƏSDİQ FORMASINDA FEL", ru: "NEITHER A NOR B + УТВЕРДИТ. ГЛАГОЛ" }, parts: [{ text: "Neither Tofig", role: "subject", note: { az: "nə Tofiq", ru: "ни Тофиг" } }, { text: "nor Ahmad", role: "subject", note: { az: "nə də Əhməd", ru: "ни Ахмед" } }, { text: "came", role: "verb", note: { az: "gəldi (inkar artıq var)", ru: "пришёл (отрицание уже есть)" } }], example: "Neither Tofig nor Ahmad came." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "They love each other.", az: "Onlar bir-birini sevir.", ru: "Они любят друг друга." },
            { en: "We help one another.", az: "Bir-birimizə kömək edirik.", ru: "Мы помогаем друг другу." },
            { en: "You can either call me or text me.", az: "Ya zəng edə, ya da yaza bilərsən.", ru: "Можешь или позвонить, или написать." },
            { en: "Neither Tofig nor Ahmad came.", az: "Nə Tofiq gəldi, nə də Əhməd.", ru: "Не пришли ни Тофиг, ни Ахмед." },
            { en: "I don't like it either.", az: "Mən də sevmirəm.", ru: "Мне тоже не нравится." },
            { en: "I don't eat meat. — Neither do I.", az: "Ət yemirəm. — Mən də.", ru: "Я не ем мясо. — Я тоже." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "İfadə", ru: "Выражение" }, { az: "Məna", ru: "Значение" }], rows: [["each other", "bir-biri / друг друга (2)"], ["one another", "bir-biri / друг друга (3+)"], ["either … or", "ya … ya da / или … или"], ["neither … nor", "nə … nə də / ни … ни"], ["Me neither.", "Mən də (inkar) / Я тоже нет"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "They don't talk to each other.", az: "Onlar bir-biri ilə danışmır.", ru: "Они не разговаривают друг с другом." },
            { en: "Either is fine.", az: "Hər ikisi olar.", ru: "Любой подойдёт." },
            { en: "Neither my phone nor my laptop works.", az: "Nə telefonum işləyir, nə də noutbukum.", ru: "Не работает ни телефон, ни ноутбук." },
            { en: "We can either stay or go.", az: "Ya qala, ya da gedə bilərik.", ru: "Мы можем или остаться, или уйти." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "Neither Tofig or Ahmad came.", right: "Neither Tofig nor Ahmad came.", why: { az: "Neither … nor; either … or.", ru: "Neither … nor; either … or." } }, { wrong: "Neither Tofig nor Ahmad didn't come.", right: "Neither Tofig nor Ahmad came.", why: { az: "İnkar artıq var, ona görə fel təsdiq formasında olur.", ru: "Отрицание уже есть — глагол утвердительный." } }, { wrong: "I don't like it. — Me too.", right: "I don't like it. — Me neither.", why: { az: "İnkar cümləyə razılıq: Me neither.", ru: "Согласие с отрицанием: Me neither." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Bir-biri» → each other / one another.", ru: "Друг друга → each other / one another." },
    { az: "«Ya … ya da» → either … or.", ru: "Или … или → either … or." },
    { az: "«Nə … nə də» → neither … nor + təsdiq formasında fel.", ru: "Ни … ни → neither … nor + утвердительный глагол." },
  ],
};
