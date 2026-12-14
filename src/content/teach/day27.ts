import type { Teach } from "./types";

export const TEACH_27: Teach = {
  day: 27,
  summary: { az: "Önlüklər: zaman və yer üçün at, on, in; həmçinin to, from, with, about, for.", ru: "Предлоги: at, on, in — для времени и места; а также to, from, with, about, for." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Sadə qayda: at dəqiq nöqtə üçün (saat, ünvan), on gün və ya səth üçün, in daha böyük müddət və ya məkan üçün (ay, il, şəhər, otaq).", ru: "Простое правило: at — точка (час, адрес), on — день или поверхность, in — большой отрезок или пространство (месяц, год, город, комната)." } },
        { kind: "tip", text: { az: "Arrive-dan sonra to işlənmir: arrive in Baku (şəhər), arrive at the airport (bina). Amma go to, come to deyilir.", ru: "После arrive нет to: arrive in Baku (город), arrive at the airport (здание). Но go to, come to." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + V + AT + SAAT + ON + GÜN", ru: "S + V + AT + ВРЕМЯ + ON + ДЕНЬ" }, parts: [{ text: "See you", role: "verb", note: { az: "görüşərik", ru: "увидимся" } }, { text: "on Monday", role: "time", note: { az: "gün → on", ru: "день → on" } }, { text: "at nine", role: "time", note: { az: "saat → at", ru: "час → at" } }], example: "See you on Monday at nine." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "See you on Monday at nine.", az: "Bazar ertəsi saat doqquzda görüşərik.", ru: "Увидимся в понедельник в девять." },
            { en: "I live in Baku.", az: "Bakıda yaşayıram.", ru: "Я живу в Баку." },
            { en: "I'm at home.", az: "Evdəyəm.", ru: "Я дома." },
            { en: "The keys are on the table.", az: "Açarlar stolun üstündədir.", ru: "Ключи на столе." },
            { en: "My birthday is in July.", az: "Ad günüm iyuldadır.", ru: "Мой день рождения в июле." },
            { en: "I talked to her about the trip.", az: "Səyahət barədə onunla danışdım.", ru: "Я поговорил с ней о поездке." },
            { en: "This gift is from my sister.", az: "Bu hədiyyə bacımdandır.", ru: "Этот подарок от сестры." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Önlük", ru: "Предлог" }, { az: "Zaman", ru: "Время" }, { az: "Yer", ru: "Место" }], rows: [["at", "at 6, at night, at the weekend", "at home, at work, at the station"], ["on", "on Monday, on 5 May", "on the table, on the wall, on the bus"], ["in", "in June, in 2025, in the morning", "in Baku, in the room, in the car"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "We arrived in London on Sunday.", az: "Bazar günü Londona çatdıq.", ru: "Мы приехали в Лондон в воскресенье." },
            { en: "The train leaves at nine in the morning.", az: "Qatar səhər saat doqquzda yola düşür.", ru: "Поезд отправляется в девять утра." },
            { en: "I'm going to the shop with my friend.", az: "Dostumla mağazaya gedirəm.", ru: "Я иду в магазин с другом." },
            { en: "This is for you.", az: "Bu, sənin üçündür.", ru: "Это для тебя." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "in Monday", right: "on Monday", why: { az: "Günlər: on.", ru: "Дни → on." } }, { wrong: "I arrived to Baku.", right: "I arrived in Baku.", why: { az: "Şəhər: arrive in.", ru: "Arrive in (город)." } }, { wrong: "I am in home.", right: "I am at home.", why: { az: "At home hazır ifadədir.", ru: "At home — устойчивое выражение." } }] },
      ],
    },
  ],
  recap: [
    { az: "At: saat və nöqtə; on: gün və səth; in: ay, il, şəhər, otaq.", ru: "At → час и точка; on → день и поверхность; in → месяц, год, город, комната." },
    { az: "Arrive in / at, arrive to yox.", ru: "Arrive in / at, не to." },
    { az: "To = -a, from = -dan, with = ilə, about = haqqında, for = üçün.", ru: "To = в / к, from = от / из, with = с, about = о, for = для." },
  ],
};
