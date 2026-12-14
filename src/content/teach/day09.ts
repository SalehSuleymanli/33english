import type { Teach } from "./types";

export const TEACH_09: Teach = {
  day: 9,
  summary: { az: "İki tərəfin eyni olduğunu necə deyirik: «o, Tofiq qədər ağıllıdır» = He is as smart as Tofig. Birinci hissədə xüsusiyyət, ikinci hissədə müqayisə etdiyimiz insan və ya əşya olur.", ru: "Как сказать, что двое одинаковые: «он такой же умный, как Тофиг» = He is as smart as Tofig. В первой части — качество, во второй — с кем или с чем сравниваем." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«… qədər» deyəndə as + sifət + as, «… qədər deyil» deyəndə not as … as işlənir.", ru: "«Такой же …, как» → as + прилагательное + as. «Не такой …, как» → not as … as." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + TO BE + AS + SİFƏT + AS + …", ru: "S + TO BE + AS + ПРИЛ. + AS + …" }, parts: [{ text: "He", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "is", role: "be", note: { az: "-dır", ru: "есть" } }, { text: "as smart", role: "complement", note: { az: "o qədər ağıllı", ru: "такой же умный" } }, { text: "as Tofig", role: "other", note: { az: "Tofiq qədər", ru: "как Тофиг" } }], example: "He is as smart as Tofig." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Öz dilinizdə müqayisəni tapın:", ru: "Найдите своё сравнение:" } },
        { kind: "examples", items: [
            { en: "He is as smart as Tofig.", az: "O, Tofiq qədər ağıllıdır.", ru: "Он такой же умный, как Тофиг." },
            { en: "It is as expensive as a pen.", az: "O, qələm qədər bahadır.", ru: "Это стоит столько же, сколько ручка." },
            { en: "He is as smart as Tofig thinks.", az: "O, Tofiqin düşündüyü qədər ağıllıdır.", ru: "Он такой умный, как думает Тофиг." },
            { en: "He is not as tall as me.", az: "O, mənim qədər hündür deyil.", ru: "Он не такой высокий, как я." },
            { en: "This bag is twice as expensive as that one.", az: "Bu çanta o birindən iki dəfə bahadır.", ru: "Эта сумка в два раза дороже той." },
            { en: "She is almost as tall as her mother.", az: "O, demək olar ki, anası qədər hündürdür.", ru: "Она почти такого же роста, как мама." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Məna", ru: "Значение" }, { az: "Nümunə", ru: "Пример" }], rows: [["=", "as fast as"], ["<", "not as fast as"], ["exactly =", "just as fast as"], ["≈", "almost as fast as"], ["× 2", "twice as fast as"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Call me as soon as possible.", az: "Mənə mümkün qədər tez zəng et.", ru: "Позвони мне как можно скорее." },
            { en: "My English isn't as good as yours.", az: "İngiliscəm səninki qədər yaxşı deyil.", ru: "Мой английский не такой хороший, как твой." },
            { en: "The film wasn't as good as the book.", az: "Film kitab qədər yaxşı deyildi.", ru: "Фильм был не таким хорошим, как книга." },
            { en: "Our flat is twice as big as our old one.", az: "Mənzilimiz köhnəsindən iki dəfə böyükdür.", ru: "Наша квартира в два раза больше старой." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "as smart than Tofig", right: "as smart as Tofig", why: { az: "as … as, than yox.", ru: "as … as, а не than." } }, { wrong: "as more smart as", right: "as smart as", why: { az: "Ortada sifət əsas formada olur.", ru: "Между ними — простая форма." } }, { wrong: "as expensive as pen", right: "as expensive as a pen", why: { az: "Tək əşyadan əvvəl a.", ru: "Один предмет → a." } }] },
      ],
    },
  ],
  recap: [
    { az: "«… qədər» → as … as.", ru: "Такой же …, как → as … as." },
    { az: "«… qədər deyil» → not as … as.", ru: "Не такой …, как → not as … as." },
    { az: "Dəqiqləşdirmək üçün: just, almost, twice.", ru: "Уточнение: just, almost, twice." },
  ],
};
