import type { Teach } from "./types";

export const TEACH_29: Teach = {
  day: 29,
  summary: { az: "Perfect + məchul növ tərcümə ilə: «edilib» = has been done. 11-ci gün (have done) və 14-cü gün (is done) birləşir.", ru: "Perfect + пассив через перевод: «сделано (уже)» = has been done. День 11 (have done) + день 14 (is done)." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycanca «görülüb», «satılıb», «göndərilmişdi» kimi fellər ingiliscə has / have been + V3, had been + V3 ilə deyilir.", ru: "«Сделано», «продано», «было отправлено (до того)» → has / have been + V3, had been + V3." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "OBYEKT + HAS / HAVE BEEN + V3", ru: "ОБЪЕКТ + HAS / HAVE BEEN + V3" }, parts: [{ text: "The work", role: "subject", note: { az: "nə", ru: "что" } }, { text: "has been", role: "aux", note: { az: "-ıb (indiyədək)", ru: "уже" } }, { text: "done", role: "verb", note: { az: "V3", ru: "V3" } }], example: "The work has been done." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "The work has been done.", az: "İş görülüb.", ru: "Работа сделана." },
            { en: "The house has been sold.", az: "Ev satılıb.", ru: "Дом продан." },
            { en: "My car has been repaired.", az: "Maşınım təmir olunub.", ru: "Мою машину починили." },
            { en: "The order had been sent.", az: "Sifariş göndərilmişdi.", ru: "Заказ был отправлен (до того)." },
            { en: "It could have been done.", az: "Görülə bilərdi.", ru: "Это можно было сделать." },
            { en: "The room is being cleaned.", az: "Otaq hazırda təmizlənir.", ru: "Комнату сейчас убирают." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Forma", ru: "Форма" }, { az: "Nümunə", ru: "Пример" }], rows: [["has / have been + V3", "It has been done."], ["had been + V3", "It had been done."], ["is being + V3", "It is being done."], ["could / must have been + V3", "It must have been done."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Has the email been sent?", az: "E-poçt göndərilib?", ru: "Письмо отправлено?" },
            { en: "The bridge has been closed.", az: "Körpü bağlanıb.", ru: "Мост закрыт." },
            { en: "Nothing has been decided yet.", az: "Hələ heç nə qərara alınmayıb.", ru: "Пока ничего не решено." },
            { en: "The keys must have been lost.", az: "Yəqin ki, açarlar itib.", ru: "Наверное, ключи потеряны." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "It has done. (passiv mənasında)", right: "It has been done.", why: { az: "Been-i buraxmaq olmaz.", ru: "Been нельзя пропускать." } }, { wrong: "The house has been sell.", right: "The house has been sold.", why: { az: "V3: sold.", ru: "V3: sold." } }, { wrong: "It has being done.", right: "It has been done.", why: { az: "Has been, being yox.", ru: "Has been, а не being." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Edilib» → has / have been + V3.", ru: "Сделано → has / have been + V3." },
    { az: "«Edilmişdi» → had been + V3.", ru: "Было сделано (до того) → had been + V3." },
    { az: "«Hazırda edilir» → is being + V3.", ru: "Сейчас делают → is being + V3." },
  ],
};
