import type { Teach } from "./types";

export const TEACH_31: Teach = {
  day: 31,
  summary: { az: "Vasitəli nitq başqasının sözlərini çatdırmaqdır: «O, yorğun olduğunu dedi» = She said she was tired. Zaman bir addım keçmişə keçir.", ru: "Косвенная речь — передать чужие слова: «Она сказала, что устала» = She said she was tired. Время сдвигается на шаг в прошлое." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Dedi ki …» → said (that) + cümlə; zaman bir addım geri keçir: am → was, will → would, can → could. Sualı çatdıranda sual sırası olmur: She asked where I lived. Əmr: He told me to + fel.", ru: "«Сказал, что …» → said (that) + предложение; время на шаг назад: am → was, will → would, can → could. При передаче вопроса порядок обычный: She asked where I lived. Просьба: He told me to + глагол." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + SAID (THAT) + S + KEÇMİŞ ZAMAN", ru: "S + SAID (THAT) + S + ПРОШЕДШЕЕ" }, parts: [{ text: "She", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "said", role: "verb", note: { az: "dedi", ru: "сказала" } }, { text: "(that)", role: "connector", note: { az: "ki (buraxıla bilər)", ru: "что (можно опустить)" } }, { text: "she was tired", role: "subject", note: { az: "bir addım keçmişə", ru: "на шаг в прошлое" } }], example: "She said she was tired." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Dedi → vasitəli nitq:", ru: "Сказал → косвенная речь:" } },
        { kind: "examples", items: [
            { en: "\"I am tired.\" → She said she was tired.", az: "«Yorğunam.» → Yorğun olduğunu dedi.", ru: "«Я устала.» → Она сказала, что устала." },
            { en: "\"I will come.\" → He said he would come.", az: "«Gələcəyəm.» → Gələcəyini dedi.", ru: "«Я приду.» → Он сказал, что придёт." },
            { en: "\"I can swim.\" → He said he could swim.", az: "«Üzə bilirəm.» → Üzə bildiyini dedi.", ru: "«Я умею плавать.» → Он сказал, что умеет плавать." },
            { en: "\"Where do you live?\" → She asked where I lived.", az: "«Harada yaşayırsan?» → Harada yaşadığımı soruşdu.", ru: "«Где ты живёшь?» → Она спросила, где я живу." },
            { en: "\"Are you OK?\" → He asked if I was OK.", az: "«Yaxşısan?» → Yaxşı olub-olmadığımı soruşdu.", ru: "«Ты в порядке?» → Он спросил, в порядке ли я." },
            { en: "\"Close the door.\" → He told me to close the door.", az: "«Qapını bağla.» → Qapını bağlamağı mənə dedi.", ru: "«Закрой дверь.» → Он сказал мне закрыть дверь." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Dedi", ru: "Сказал" }, { az: "Çatdırırıq", ru: "Передаём" }], rows: [["am / is", "was"], ["do / does", "did"], ["will", "would"], ["can", "could"], ["have done", "had done"], ["did", "had done / did"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "She told me (that) she was busy.", az: "Mənə məşğul olduğunu dedi.", ru: "Она сказала мне, что занята." },
            { en: "They asked when the train left.", az: "Qatarın nə vaxt yola düşdüyünü soruşdular.", ru: "Они спросили, когда уходит поезд." },
            { en: "He asked me not to be late.", az: "Gecikməməyimi xahiş etdi.", ru: "Он попросил меня не опаздывать." },
            { en: "She said she had lost her keys.", az: "Açarlarını itirdiyini dedi.", ru: "Она сказала, что потеряла ключи." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "She asked where do I live.", right: "She asked where I lived.", why: { az: "Çatdırılan sualda nəqli cümlə sırası olur.", ru: "В переданном вопросе — обычный порядок." } }, { wrong: "He said me that…", right: "He told me that… / He said to me that…", why: { az: "Said me yox, told me.", ru: "Не said me: told me." } }, { wrong: "He told to wait.", right: "He told me to wait.", why: { az: "Told + kimə + to.", ru: "Told + кому + to." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Dedi ki» → said (that) + bir addım keçmiş zaman.", ru: "Сказал, что → said (that) + на шаг в прошлое." },
    { az: "«Soruşdu» → asked + sual sözü / if + nəqli cümlə sırası.", ru: "Спросил → asked + вопр. слово / if + обычный порядок." },
    { az: "Əmr / xahiş → told / asked + kimə + to + fel.", ru: "Просьба → told / asked + кому + to + глагол." },
  ],
};
