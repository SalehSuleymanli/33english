import type { Teach } from "./types";

export const TEACH_13: Teach = {
  day: 13,
  summary: { az: "Perfect continuous-u da tərcümə ilə öyrənirik: \"etməkdəyəm\" (bir vaxtdan bəri) = have been doing. Üstəlik danışıq dilindən gonna və wanna.", ru: "Perfect continuous тоже учим через перевод: «делаю (уже какое-то время)» = have been doing. Плюс разговорные gonna и wanna." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "\"Uşaqlıqdan bəri etməkdəyəm\", \"iki saatdır gözləyirəm\" → have / has been + feil-ing. Bu cümlələrdə adətən since (…-dan bəri) və ya for (… müddətdir) olur.", ru: "«Делаю это с детства», «жду уже два часа» → have / has been + глагол-ing. В таких предложениях обычно есть since (с) или for (в течение)." } },
        { kind: "tip", text: { az: "Gonna = going to (edəcəyəm, plan), wanna = want to (istəyirəm). Bunlar danışıqdadır; yazıda və imtahanda tam formasını yazırıq.", ru: "Gonna = going to (собираюсь), wanna = want to (хочу). Это разговорные формы; в письме и на экзамене пишем полностью." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + HAVE / HAS BEEN + VERB-ING", ru: "S + HAVE / HAS BEEN + VERB-ING" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "have been", role: "aux", note: { az: "…-dır, …-dan bəri", ru: "уже (какое-то время)" } }, { text: "doing this", role: "verb", note: { az: "edirəm (davam edir)", ru: "делаю (продолжается)" } }, { text: "since my childhood", role: "time", note: { az: "uşaqlıqdan bəri", ru: "с детства" } }], example: "I have been doing this since my childhood." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümə ilə:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I have been doing this since my childhood.", az: "Uşaqlıqdan bəri bunu etməkdəyəm.", ru: "Я делаю это с детства." },
            { en: "I have been waiting for two hours.", az: "İki saatdır gözləyirəm.", ru: "Я жду уже два часа." },
            { en: "How long have you been learning English?", az: "Nə vaxtdan ingiliscə öyrənirsən?", ru: "Сколько ты уже учишь английский?" },
            { en: "She has been working here since 2020.", az: "O, 2020-dən bəri burada işləyir.", ru: "Она работает здесь с 2020 года." },
            { en: "I had been learning for a year.", az: "Bir il idi ki, öyrənirdim.", ru: "Я учил уже год (к тому моменту)." },
            { en: "I'm gonna call him.", az: "Ona zəng edəcəyəm.", ru: "Я ему позвоню (собираюсь)." },
            { en: "I wanna go home.", az: "Evə getmək istəyirəm.", ru: "Я хочу домой." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Danışıq", ru: "Разговорное" }, { az: "Tam forma", ru: "Полная форма" }], rows: [["gonna", "going to"], ["wanna", "want to"], ["gotta", "have got to"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "It has been raining all day.", az: "Bütün günü yağış yağır.", ru: "Весь день идёт дождь." },
            { en: "We have been living here for five years.", az: "Beş ildir burada yaşayırıq.", ru: "Мы живём здесь пять лет." },
            { en: "What are you gonna do tomorrow?", az: "Sabah nə edəcəksən?", ru: "Что ты собираешься делать завтра?" },
            { en: "Do you wanna come?", az: "Gəlmək istəyirsən?", ru: "Хочешь пойти?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tipik səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I am waiting for two hours.", right: "I have been waiting for two hours.", why: { az: "\"… saatdır\" → have been + -ing.", ru: "«уже … часов» → have been + -ing." } }, { wrong: "I have been knowing him for years.", right: "I have known him for years.", why: { az: "Know, like -ing ilə işlənmir.", ru: "Know, like не используются с -ing." } }, { wrong: "I'm gonna to call.", right: "I'm gonna call.", why: { az: "Gonna-dan sonra to yoxdur.", ru: "После gonna нет to." } }] },
      ],
    },
  ],
  recap: [
    { az: "Etməkdəyəm (…-dan bəri) → have been doing.", ru: "Делаю (уже какое-то время) → have been doing." },
    { az: "Since = …-dan bəri, for = … müddətdir.", ru: "Since = с (момента), for = в течение." },
    { az: "Gonna = going to, wanna = want to (danışıqda).", ru: "Gonna = going to, wanna = want to (в разговоре)." },
  ],
};
