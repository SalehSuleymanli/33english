import type { Teach } from "./types";

export const TEACH_14: Teach = {
  day: 14,
  summary: { az: "Məchul növ sadə dillə: hərəkəti kimin etdiyi yox, əşya ilə nə baş verdiyi vacib olanda işlənir. «Telefon götürülür» = The phone is taken.", ru: "Пассив — просто: когда важно не кто сделал, а что сделали с предметом. «Телефон берут / взят» = The phone is taken." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycanca «tikildi», «götürülür», «göndəriləcək» kimi -ıl / -in şəkilçili fellər ingiliscə to be + V3 ilə deyilir. Zaman to be ilə dəyişir (is / was / will be), V3 isə eyni qalır.", ru: "Русские «построен», «взят», «будет отправлен» → по-английски to be + V3. Время меняется через to be (is / was / will be), V3 остаётся тем же." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "OBYEKT + TO BE + V3 (+ BY …)", ru: "ОБЪЕКТ + TO BE + V3 (+ BY …)" }, parts: [{ text: "The phone", role: "subject", note: { az: "nəyə edilir", ru: "с чем делают" } }, { text: "is", role: "be", note: { az: "zaman (is / was / will be)", ru: "время (is / was / will be)" } }, { text: "taken", role: "verb", note: { az: "felin 3-cü forması", ru: "третья форма глагола" } }, { text: "by me", role: "other", note: { az: "kim tərəfindən (vacib deyilsə, yazılmır)", ru: "кем (можно опустить)" } }], example: "The phone is taken by me." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Məlum və məchul növ yan-yana:", ru: "Актив и пассив рядом:" } },
        { kind: "examples", items: [
            { en: "I take the phone. → The phone is taken by me.", az: "Telefonu götürürəm. → Telefon (mənim tərəfimdən) götürülür.", ru: "Я беру телефон. → Телефон берётся мной." },
            { en: "This house was built in 1990.", az: "Bu ev 1990-cı ildə tikilib.", ru: "Этот дом построен в 1990 году." },
            { en: "The letter will be sent tomorrow.", az: "Məktub sabah göndəriləcək.", ru: "Письмо отправят завтра." },
            { en: "English is spoken here.", az: "Burada ingiliscə danışılır.", ru: "Здесь говорят по-английски." },
            { en: "My bike was stolen.", az: "Velosipedim oğurlanıb.", ru: "Мой велосипед украли." },
            { en: "The room is cleaned every day.", az: "Otaq hər gün təmizlənir.", ru: "Комнату убирают каждый день." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Zaman", ru: "Время" }, { az: "Məchul növ", ru: "Пассив" }], rows: [["Present", "It is made."], ["Past", "It was made."], ["Future", "It will be made."], ["Question", "Is it made? Was it made?"], ["Negative", "It isn't made. It wasn't made."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Cars are made in this factory.", az: "Bu zavodda maşınlar istehsal olunur.", ru: "На этом заводе делают машины." },
            { en: "The window was broken.", az: "Pəncərə sındırılıb.", ru: "Окно разбили." },
            { en: "Dinner will be served at seven.", az: "Şam yeməyi saat yeddidə veriləcək.", ru: "Ужин подадут в семь." },
            { en: "Was the email sent?", az: "E-poçt göndərildi?", ru: "Письмо отправили?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "The house built in 1990.", right: "The house was built in 1990.", why: { az: "To be-ni buraxmaq olmaz.", ru: "To be нельзя пропускать." } }, { wrong: "It was make in China.", right: "It was made in China.", why: { az: "V3: made.", ru: "V3: made." } }, { wrong: "The book was wrote by him.", right: "The book was written by him.", why: { az: "write → wrote → written.", ru: "write → wrote → written." } }] },
      ],
    },
  ],
  recap: [
    { az: "Məchul növ = to be + V3.", ru: "Пассив = to be + V3." },
    { az: "Zaman to be ilə göstərilir: is made, was made, will be made.", ru: "Время через to be: is made, was made, will be made." },
    { az: "By + icraçı yalnız vacib olanda yazılır.", ru: "By + кто — только если важно." },
  ],
};
