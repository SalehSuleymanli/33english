import type { Teach } from "./types";

export const TEACH_25: Teach = {
  day: 25,
  summary: { az: "Prefer = üstün tutmaq. Would rather = üstün tutardım, … daha yaxşı olardı.", ru: "Prefer = предпочитать. Would rather = я бы лучше, я бы предпочёл." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Çayı qəhvədən üstün tuturam» → I prefer tea to coffee (prefer A to B). «Evdə qalmağı üstün tutardım» → I'd rather stay home (would rather + fel, to işlənmir; müqayisədə than).", ru: "«Я предпочитаю чай кофе» → I prefer tea to coffee (prefer A to B). «Я бы лучше остался дома» → I'd rather stay home (would rather + глагол без to; при сравнении — than)." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + PREFER + A + TO + B", ru: "S + PREFER + A + TO + B" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "prefer", role: "verb", note: { az: "üstün tuturam", ru: "предпочитаю" } }, { text: "tea", role: "object", note: { az: "nəyi", ru: "что" } }, { text: "to coffee", role: "other", note: { az: "nədən", ru: "чему" } }], example: "I prefer tea to coffee." },
        { kind: "formula", label: { az: "S + WOULD RATHER + V + THAN + V", ru: "S + WOULD RATHER + V + THAN + V" }, parts: [{ text: "I'd rather", role: "modal", note: { az: "üstün tutardım", ru: "я бы лучше" } }, { text: "walk", role: "verb", note: { az: "fel (to-suz)", ru: "глагол без to" } }, { text: "than drive", role: "other", note: { az: "maşın sürməkdənsə", ru: "чем ехать" } }], example: "I'd rather walk than drive." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I prefer tea to coffee.", az: "Çayı qəhvədən üstün tuturam.", ru: "Я предпочитаю чай кофе." },
            { en: "I prefer walking to driving.", az: "Piyada getməyi maşın sürməkdən üstün tuturam.", ru: "Я предпочитаю ходить пешком, а не ездить." },
            { en: "I would rather stay home.", az: "Evdə qalmağı üstün tutardım.", ru: "Я бы лучше остался дома." },
            { en: "I'd rather walk than drive.", az: "Maşın sürməkdənsə piyada getməyi üstün tutardım.", ru: "Я бы лучше пошёл пешком, чем поехал." },
            { en: "Would you rather stay or go?", az: "Qalmaq istərdin, yoxsa getmək?", ru: "Ты бы лучше остался или ушёл?" },
            { en: "I'd rather not say.", az: "Deməməyi üstün tutardım.", ru: "Я бы предпочёл не говорить." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Qəlib", ru: "Конструкция" }, { az: "Nümunə", ru: "Пример" }], rows: [["prefer A to B", "I prefer summer to winter."], ["prefer V-ing to V-ing", "I prefer reading to watching TV."], ["prefer to + V", "I prefer to work alone."], ["would rather + V", "I'd rather go now."], ["would rather + V + than + V", "I'd rather walk than wait."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Which do you prefer?", az: "Hansını üstün tutursan?", ru: "Что ты предпочитаешь?" },
            { en: "She prefers trains to planes.", az: "O, qatarı təyyarədən üstün tutur.", ru: "Она предпочитает поезда самолётам." },
            { en: "I'd rather cook at home than eat out.", az: "Çöldə yeməkdənsə evdə bişirməyi üstün tutardım.", ru: "Я бы лучше приготовил дома, чем ел в кафе." },
            { en: "Tea or coffee? — I don't mind.", az: "Çay, yoxsa qəhvə? — Fərq etmir.", ru: "Чай или кофе? — Без разницы." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I prefer tea than coffee.", right: "I prefer tea to coffee.", why: { az: "Prefer A to B.", ru: "Prefer A to B." } }, { wrong: "I'd rather to stay.", right: "I'd rather stay.", why: { az: "Would rather-dan sonra to işlənmir.", ru: "После would rather нет to." } }, { wrong: "I prefer more coffee than tea.", right: "I prefer coffee to tea.", why: { az: "Prefer onsuz da «daha çox bəyənmək» deməkdir.", ru: "Prefer уже значит «больше»." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Üstün tuturam» → I prefer A to B.", ru: "Предпочитаю → I prefer A to B." },
    { az: "«Üstün tutardım» → I'd rather + fel (to olmadan).", ru: "Я бы лучше → I'd rather + глагол без to." },
    { az: "Prefer … to, would rather … than.", ru: "Prefer … to, would rather … than." },
  ],
};
