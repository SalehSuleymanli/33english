import type { Teach } from "./types";

export const TEACH_19: Teach = {
  day: 19,
  summary: { az: "Xəyal və arzu: «Sənə müəllim olduğumu desəydim, nə edərdin?» = What if I told you I was a teacher? «Arzum səni başa düşməkdir» = My dream is to understand you.", ru: "Мечты и фантазии: «А что если бы я сказал, что я учитель?» = What if I told you I was a teacher? «Моя мечта — понимать тебя» = My dream is to understand you." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "What if + keçmiş zaman = «bəs … olsaydı / desəydim?» (xəyali). My dream is to + fel = «arzum …-maqdır». Bacarıq üçün: My dream is to be able to + fel.", ru: "What if + прошедшее = «а что если бы …?» (фантазия). My dream is to + глагол = «моя мечта — …». Про умение: My dream is to be able to + глагол." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "WHAT IF + S + KEÇMİŞ ZAMAN …?", ru: "WHAT IF + S + ПРОШЕДШЕЕ …?" }, parts: [{ text: "What if", role: "question", note: { az: "bəs əgər", ru: "а что если" } }, { text: "I", role: "subject", note: { az: "mən", ru: "я" } }, { text: "told you", role: "verb", note: { az: "desəydim", ru: "сказал бы" } }, { text: "I was a teacher?", role: "object", note: { az: "müəllim olduğumu", ru: "что я учитель" } }], example: "What if I told you I was a teacher?" },
        { kind: "formula", label: { az: "MY DREAM IS + TO + VERB", ru: "MY DREAM IS + TO + VERB" }, parts: [{ text: "My dream", role: "subject", note: { az: "arzum", ru: "моя мечта" } }, { text: "is", role: "be", note: { az: "-dır", ru: "—" } }, { text: "to understand", role: "verb", note: { az: "başa düşmək", ru: "понимать" } }, { text: "you", role: "object", note: { az: "səni", ru: "тебя" } }], example: "My dream is to understand you." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "What if I told you I was a teacher? What would you do?", az: "Sənə müəllim olduğumu desəydim, nə edərdin?", ru: "Что бы ты сделал, если бы я сказал, что я учитель?" },
            { en: "What if it rains?", az: "Bəs yağış yağsa?", ru: "А вдруг пойдёт дождь?" },
            { en: "What if we went to the cinema?", az: "Bəs kinoya getsək?", ru: "А что если нам пойти в кино?" },
            { en: "My dream is to understand you.", az: "Mənim arzum səni başa düşməkdir.", ru: "Моя мечта — понимать тебя." },
            { en: "My dream is to be able to understand you.", az: "Mənim arzum səni başa düşə bilməkdir.", ru: "Моя мечта — суметь понимать тебя." },
            { en: "I'd love to live in Japan.", az: "Yaponiyada yaşamaq çox istərdim.", ru: "Я бы очень хотел жить в Японии." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Qəlib", ru: "Конструкция" }, { az: "Nümunə", ru: "Пример" }], rows: [["What if + past?", "What if you lost your phone?"], ["What if + present?", "What if the shop is closed?"], ["My dream is to + V", "My dream is to travel."], ["I'd love to + V", "I'd love to fly."], ["I dream of + V-ing", "I dream of opening a café."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "What would you do if you won a million?", az: "Milyon udsaydın, nə edərdin?", ru: "Что бы ты сделал, если бы выиграл миллион?" },
            { en: "She dreams of becoming a doctor.", az: "O, həkim olmağı arzulayır.", ru: "Она мечтает стать врачом." },
            { en: "My dream job is a pilot.", az: "Arzuladığım iş pilotluqdur.", ru: "Работа моей мечты — пилот." },
            { en: "I hope your dream comes true.", az: "Ümid edirəm, arzun reallaşar.", ru: "Надеюсь, твоя мечта сбудется." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "My dream is understand you.", right: "My dream is to understand you.", why: { az: "Dream is + to.", ru: "Dream is + to." } }, { wrong: "My dream is to can speak English.", right: "My dream is to be able to speak English.", why: { az: "Can-ın to forması yoxdur, ona görə to be able to.", ru: "To can не бывает → to be able to." } }, { wrong: "What if I tell you I am teacher?", right: "What if I told you I was a teacher?", why: { az: "Xəyali vəziyyət üçün keçmiş zaman; peşədən əvvəl a.", ru: "Фантазия → прошедшее; перед профессией a." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Bəs … desəydim?» → What if I told you…?", ru: "А что если бы я сказал? → What if I told you…?" },
    { az: "«Arzum …» → My dream is to + fel.", ru: "Моя мечта … → My dream is to + глагол." },
    { az: "Bacarıq arzusu → to be able to.", ru: "Мечта уметь → to be able to." },
  ],
};
