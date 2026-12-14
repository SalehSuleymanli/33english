import type { Teach } from "./types";

export const TEACH_05: Teach = {
  day: 5,
  summary: { az: "Nəyinsə kimə məxsus olduğunu necə deyirik: «mənim maşınım var» = I have a car. İndiki və keçmiş zamanda, sual və inkar formasında.", ru: "Как сказать, что у кого-то что-то есть: «у меня есть машина» = I have a car. В настоящем и прошедшем, с вопросом и отрицанием." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycan dilində «mənim … var» deyirik. İngiliscədə isə sahib cümlənin əvvəlində durur: I have. He / she / it ilə has. Keçmişdə hamı üçün had.", ru: "По-русски говорим «у меня есть», по-английски владелец идёт первым: I have. He / she / it → has. В прошлом для всех — had." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + HAVE / HAS + ƏŞYA", ru: "S + HAVE / HAS + ПРЕДМЕТ" }, parts: [{ text: "She", role: "subject", note: { az: "kimin", ru: "у кого" } }, { text: "has", role: "verb", note: { az: "var (he / she / it)", ru: "есть (he / she / it)" } }, { text: "a car", role: "object", note: { az: "nə", ru: "что" } }], example: "She has a car." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "«Var» və «yoxdur» ingiliscə necə deyilir:", ru: "Как «есть» и «нет» звучат по-английски:" } },
        { kind: "examples", items: [
            { en: "I have a car.", az: "Mənim maşınım var.", ru: "У меня есть машина." },
            { en: "She has two brothers.", az: "Onun iki qardaşı var.", ru: "У неё два брата." },
            { en: "Do you have a pen?", az: "Qələmin var?", ru: "У тебя есть ручка?" },
            { en: "Does he have time?", az: "Onun vaxtı var?", ru: "У него есть время?" },
            { en: "I don't have money.", az: "Pulum yoxdur.", ru: "У меня нет денег." },
            { en: "I had a dog.", az: "Mənim itim var idi.", ru: "У меня была собака." },
            { en: "Did you have breakfast?", az: "Səhər yeməyi yedin?", ru: "Ты завтракал?" },
            { en: "We didn't have a choice.", az: "Seçimimiz yox idi.", ru: "У нас не было выбора." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Zaman", ru: "Время" }, { az: "+", ru: "+" }, { az: "?", ru: "?" }, { az: "−", ru: "−" }], rows: [["Present", "I have · she has", "Do you have? · Does she have?", "I don't have · she doesn't have"], ["Past", "I had", "Did you have?", "I didn't have"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "They have a big house.", az: "Onların böyük evi var.", ru: "У них большой дом." },
            { en: "He doesn't have a phone.", az: "Onun telefonu yoxdur.", ru: "У него нет телефона." },
            { en: "I have a headache.", az: "Başım ağrıyır.", ru: "У меня болит голова." },
            { en: "Let's have lunch.", az: "Gəl nahar edək.", ru: "Давай пообедаем." },
            { en: "We had a great time.", az: "Çox yaxşı vaxt keçirdik.", ru: "Мы отлично провели время." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "She have a car.", right: "She has a car.", why: { az: "He / she / it ilə has.", ru: "He / she / it → has." } }, { wrong: "Does she has a car?", right: "Does she have a car?", why: { az: "Does-dan sonra have.", ru: "После does — have." } }, { wrong: "I have not car.", right: "I don't have a car.", why: { az: "İnkar: don't have.", ru: "Отрицание: don't have." } }, { wrong: "I had not money.", right: "I didn't have money.", why: { az: "Keçmiş zamanda inkar: didn't have.", ru: "В прошлом отрицание: didn't have." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Mənim var» → I have; «onun var» → she has.", ru: "У меня есть → I have; у неё есть → she has." },
    { az: "Sual: Do you have? Does he have? Did you have?", ru: "Вопрос: Do you have? Does he have? Did you have?" },
    { az: "Keçmişdə hamı üçün: had / didn't have.", ru: "Прошлое для всех: had / didn't have." },
  ],
};
