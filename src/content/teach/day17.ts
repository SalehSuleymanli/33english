import type { Teach } from "./types";

export const TEACH_17: Teach = {
  day: 17,
  summary: { az: "To be about to = etmək üzrə olmaq, indicə etmək. Out of = içindən, off = üstündən.", ru: "To be about to = вот-вот, как раз собираюсь. Out of = изнутри, off = с поверхности." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Etmək üzrəyəm», «indicə başlayır» → be about to + fel. «Çantanın içindən götür» → out of the bag; «çantanın üstündən götür» → off the bag.", ru: "«Как раз собираюсь сделать», «вот-вот начнётся» → be about to + глагол. «Достань из сумки» → out of the bag; «сними с сумки» → off the bag." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + AM / IS / ARE + ABOUT TO + VERB", ru: "S + AM / IS / ARE + ABOUT TO + VERB" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am about to", role: "be", note: { az: "üzrəyəm", ru: "вот-вот / собираюсь" } }, { text: "do", role: "verb", note: { az: "fel", ru: "глагол" } }, { text: "the thing you told me about", role: "object", note: { az: "dediyin iş", ru: "то, о чём ты говорил" } }], example: "I am about to do the thing you told me about." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I am about to do the thing you told me about.", az: "Dediyin işi etmək üzrəyəm.", ru: "Я как раз собираюсь сделать то, о чём ты говорил." },
            { en: "The film is about to start.", az: "Film indicə başlayır.", ru: "Фильм вот-вот начнётся." },
            { en: "I was about to call you.", az: "Sənə zəng etmək üzrəydim.", ru: "Я как раз собирался тебе позвонить." },
            { en: "Take the phone out of the bag.", az: "Telefonu çantanın içindən götür.", ru: "Достань телефон из сумки." },
            { en: "Take the phone off the bag.", az: "Telefonu çantanın üstündən götür.", ru: "Сними телефон с сумки." },
            { en: "Get out of the car.", az: "Maşından düş.", ru: "Выйди из машины." },
            { en: "Get off the bus.", az: "Avtobusdan düş.", ru: "Выйди из автобуса." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "İçində", ru: "Внутри" }, { az: "Üstündə", ru: "На поверхности" }], rows: [["out of the bag", "off the table"], ["into the box", "onto the shelf"], ["get in / out of a car, taxi", "get on / off a bus, train, plane"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Hurry! The doors are about to close.", az: "Tələs! Qapılar indicə bağlanır.", ru: "Быстрее! Двери вот-вот закроются." },
            { en: "Take your shoes off the sofa.", az: "Ayaqqabılarını divanın üstündən götür.", ru: "Убери обувь с дивана." },
            { en: "We've run out of milk.", az: "Südümüz qurtarıb.", ru: "У нас закончилось молоко." },
            { en: "I was about to leave when it started to rain.", az: "Çıxmaq üzrəydim ki, yağış başladı.", ru: "Я уже собирался уходить, когда пошёл дождь." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I am about leaving.", right: "I am about to leave.", why: { az: "About to + fel.", ru: "About to + глагол." } }, { wrong: "Take the keys off the box. (qutunun içindədir)", right: "Take the keys out of the box.", why: { az: "«İçindən» → out of.", ru: "Изнутри → out of." } }, { wrong: "Get off the car.", right: "Get out of the car.", why: { az: "Maşından düşmək → get out of.", ru: "Машина → get out of." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Etmək üzrəyəm» → I'm about to + fel.", ru: "Вот-вот / собираюсь → I'm about to + глагол." },
    { az: "«İçindən» → out of; «üstündən» → off.", ru: "Изнутри → out of; с поверхности → off." },
    { az: "Maşın: get in / out of; avtobus: get on / off.", ru: "Машина → get in / out of; автобус → get on / off." },
  ],
};
