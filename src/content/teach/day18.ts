import type { Teach } from "./types";

export const TEACH_18: Teach = {
  day: 18,
  summary: { az: "Şərt cümlələri tərcümə ilə: «gəlsən, gedəcəyəm» = If you come, I will go; «gəlsəydin, gedərdim» = If you came, I would go.", ru: "Условные предложения через перевод: «если придёшь, я пойду» = If you come, I will go; «если бы ты пришёл, я бы пошёл» = If you came, I would go." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«…-sa / -sə, …-acaq» (real) → if + indiki zaman, will + fel. «…-saydı, …-ardı» (xəyali) → if + keçmiş zaman, would + fel.", ru: "«Если …, то …» (реально) → if + настоящее, will + глагол. «Если бы …, то бы …» (воображаемо) → if + прошедшее, would + глагол." } },
        { kind: "tip", text: { az: "If-dən sonra will işlənmir: If you come (if you will come yox).", ru: "После if не ставится will: If you come (не if you will come)." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "IF + İNDİKİ ZAMAN, WILL + VERB", ru: "IF + НАСТОЯЩЕЕ, WILL + VERB" }, parts: [{ text: "If you come,", role: "connector", note: { az: "gəlsən", ru: "если придёшь" } }, { text: "I", role: "subject", note: { az: "mən", ru: "я" } }, { text: "will go", role: "verb", note: { az: "gedəcəyəm", ru: "пойду" } }], example: "If you come, I will go." },
        { kind: "formula", label: { az: "IF + KEÇMİŞ ZAMAN, WOULD + VERB", ru: "IF + ПРОШЕДШЕЕ, WOULD + VERB" }, parts: [{ text: "If you came,", role: "connector", note: { az: "gəlsəydin", ru: "если бы ты пришёл" } }, { text: "I", role: "subject", note: { az: "mən", ru: "я" } }, { text: "would go", role: "verb", note: { az: "gedərdim", ru: "пошёл бы" } }], example: "If you came, I would go." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "If you come, I will go.", az: "Gəlsən, gedəcəyəm.", ru: "Если ты придёшь, я пойду." },
            { en: "If you came, I would go.", az: "Gəlsəydin, gedərdim.", ru: "Если бы ты пришёл, я бы пошёл." },
            { en: "If it rains, we will stay home.", az: "Yağış yağsa, evdə qalacağıq.", ru: "Если пойдёт дождь, мы останемся дома." },
            { en: "If I had money, I would buy a car.", az: "Pulum olsaydı, maşın alardım.", ru: "Если бы у меня были деньги, я бы купил машину." },
            { en: "If I were you, I would call her.", az: "Sənin yerində olsaydım, ona zəng edərdim.", ru: "На твоём месте я бы ей позвонил." },
            { en: "If you hadn't come, I wouldn't have gone.", az: "Gəlməsəydin, getməzdim (keçmişdə).", ru: "Если бы ты не пришёл, я бы не пошёл (тогда)." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Növ", ru: "Тип" }, { az: "If hissəsi", ru: "Часть с if" }, { az: "Nəticə", ru: "Результат" }], rows: [["real", "If you come,", "I will go."], ["imaginary", "If you came,", "I would go."], ["past", "If you had come,", "I would have gone."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "If you study, you will pass.", az: "Oxusan, keçəcəksən.", ru: "Если будешь учиться, сдашь." },
            { en: "What would you do if you won?", az: "Qalib gəlsəydin, nə edərdin?", ru: "Что бы ты сделал, если бы выиграл?" },
            { en: "I'll call you when I arrive.", az: "Çatanda sənə zəng edəcəyəm.", ru: "Я позвоню, когда приеду." },
            { en: "We'll go unless it rains.", az: "Yağış yağmasa, gedəcəyik.", ru: "Мы пойдём, если не будет дождя." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "If you will come, I will go.", right: "If you come, I will go.", why: { az: "If-dən sonra will işlənmir.", ru: "После if нет will." } }, { wrong: "If I would have money…", right: "If I had money…", why: { az: "Xəyali: if + keçmiş zaman.", ru: "Воображение: if + прошедшее." } }, { wrong: "If I was you…", right: "If I were you…", why: { az: "Məsləhətdə were işlənir.", ru: "В совете — were." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Gəlsən, gedəcəyəm» → If you come, I will go.", ru: "Если придёшь, пойду → If you come, I will go." },
    { az: "«Gəlsəydin, gedərdim» → If you came, I would go.", ru: "Если бы пришёл, пошёл бы → If you came, I would go." },
    { az: "If-dən sonra will işlənmir.", ru: "После if нет will." },
  ],
};
