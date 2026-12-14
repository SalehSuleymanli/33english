import type { Teach } from "./types";

export const TEACH_28: Teach = {
  day: 28,
  summary: { az: "Modal fel + perfect tərcümə ilə: «etməli idim (amma etmədim)» = should have done; «edə bilərdim» = could have done; «yəqin ki, edib» = must have done.", ru: "Perfect + модальный через перевод: «надо было сделать (но не сделал)» = should have done; «мог бы сделать» = could have done; «наверное, сделал» = must have done." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Modal fel + have + V3 keçmişdən danışır. Demək istədiyinizi tapın, ingiliscəsi yanında yazılıb.", ru: "Модальный + have + V3 говорит о прошлом. Найдите, что хотите сказать — английский рядом." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + SHOULD / COULD / MUST + HAVE + V3", ru: "S + SHOULD / COULD / MUST + HAVE + V3" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "should have", role: "modal", note: { az: "…-malı idim", ru: "надо было" } }, { text: "called", role: "verb", note: { az: "V3", ru: "V3" } }, { text: "you", role: "object", note: { az: "kimə", ru: "кому" } }], example: "I should have called you." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Bütün mövzu budur, tərcümələrlə:", ru: "Вот и всё — через перевод:" } },
        { kind: "examples", items: [
            { en: "I should have done it.", az: "Bunu etməli idim (amma etmədim).", ru: "Мне надо было это сделать (но я не сделал)." },
            { en: "I could have done it.", az: "Bunu edə bilərdim (amma etmədim).", ru: "Я мог бы это сделать (но не сделал)." },
            { en: "He must have done it.", az: "Yəqin ki, o bunu edib.", ru: "Наверное, он это сделал." },
            { en: "He might have done it.", az: "Ola bilər ki, o bunu edib.", ru: "Может быть, он это сделал." },
            { en: "I should have called you.", az: "Sənə zəng etməli idim.", ru: "Мне надо было тебе позвонить." },
            { en: "You could have told me.", az: "Mənə deyə bilərdin.", ru: "Ты мог бы мне сказать." },
            { en: "He must have forgotten.", az: "Yəqin ki, unudub.", ru: "Наверное, он забыл." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Forma", ru: "Форма" }, { az: "Tərcümə", ru: "Перевод" }], rows: [["should have + V3", "…-malı idim / надо было"], ["shouldn't have + V3", "…-mamalı idim / не надо было"], ["could have + V3", "edə bilərdim / мог бы"], ["must have + V3", "yəqin ki edib / наверное"], ["might have + V3", "ola bilər edib / возможно"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "You shouldn't have said that.", az: "Bunu deməməli idin.", ru: "Тебе не стоило это говорить." },
            { en: "We could have won.", az: "Qalib gələ bilərdik.", ru: "Мы могли бы выиграть." },
            { en: "She must have been tired.", az: "Yəqin ki, yorğun idi.", ru: "Наверное, она устала." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I should have call you.", right: "I should have called you.", why: { az: "Have-dan sonra V3.", ru: "После have — V3." } }, { wrong: "I should of called.", right: "I should have called.", why: { az: "Should have, «should of» yox.", ru: "Should have, не of." } }, { wrong: "He must had forgotten.", right: "He must have forgotten.", why: { az: "Modal feldən sonra have.", ru: "После модального — have." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Etməli idim» → should have + V3.", ru: "Надо было → should have + V3." },
    { az: "«Edə bilərdim» → could have + V3.", ru: "Мог бы → could have + V3." },
    { az: "«Yəqin ki, edib» → must have + V3.", ru: "Наверное, сделал → must have + V3." },
  ],
};
