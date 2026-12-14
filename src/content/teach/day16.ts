import type { Teach } from "./types";

export const TEACH_16: Teach = {
  day: 16,
  summary: { az: "Fərqi soruşmaq və izah etmək: What is the difference between A and B? What makes A different?", ru: "Как спросить о разнице и объяснить её: What is the difference between A and B? What makes A different?" },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«A ilə B arasındakı fərq nədir?» → What is the difference between A and B? «A-nı fərqli edən nədir?» → What makes A different? Cavab: The main difference is that…", ru: "«В чём разница между A и B?» → What is the difference between A and B? «Что делает A особенным?» → What makes A different? Ответ: The main difference is that…" } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "WHAT IS THE DIFFERENCE BETWEEN A AND B?", ru: "WHAT IS THE DIFFERENCE BETWEEN A AND B?" }, parts: [{ text: "What is", role: "question", note: { az: "nədir", ru: "что / в чём" } }, { text: "the difference", role: "object", note: { az: "fərq", ru: "разница" } }, { text: "between Tofig", role: "other", note: { az: "Tofiq", ru: "между Тофигом" } }, { text: "and Ahmad?", role: "other", note: { az: "və Əhməd arasında", ru: "и Ахмедом" } }], example: "What is the difference between Tofig and Ahmad?" },
        { kind: "formula", label: { az: "WHAT MAKES + ŞƏXS + DIFFERENT?", ru: "WHAT MAKES + ЧЕЛОВЕК + DIFFERENT?" }, parts: [{ text: "What", role: "question", note: { az: "nə", ru: "что" } }, { text: "makes", role: "verb", note: { az: "edir", ru: "делает" } }, { text: "Ahmad", role: "object", note: { az: "kimi", ru: "кого" } }, { text: "different?", role: "complement", note: { az: "fərqli", ru: "особенным" } }], example: "What makes Ahmad different?" },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "What is the difference between Tofig and Ahmad?", az: "Tofiq və Əhməd arasındakı fərq nədir?", ru: "В чём разница между Тофигом и Ахмедом?" },
            { en: "What makes Ahmad different?", az: "Əhmədi fərqli edən nədir?", ru: "Что отличает Ахмеда?" },
            { en: "The main difference is that he is older.", az: "Əsas fərq ondadır ki, o, böyükdür.", ru: "Главное отличие в том, что он старше." },
            { en: "Ahmad is different from Tofig.", az: "Əhməd Tofiqdən fərqlidir.", ru: "Ахмед отличается от Тофига." },
            { en: "There is no difference.", az: "Fərq yoxdur.", ru: "Разницы нет." },
            { en: "They are the same.", az: "Onlar eynidir.", ru: "Они одинаковые." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Sual", ru: "Вопрос" }, { az: "Cavab", ru: "Ответ" }], rows: [["What's the difference between A and B?", "The main difference is that…"], ["What makes A different?", "What makes A different is…"], ["Are they the same?", "No, A is different from B."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "What's the difference between a lake and a pond?", az: "Göl ilə gölməçə arasında fərq nədir?", ru: "Чем озеро отличается от пруда?" },
            { en: "What makes this café so special?", az: "Bu kafeni bu qədər xüsusi edən nədir?", ru: "Что делает это кафе особенным?" },
            { en: "In my opinion, the train is better because it's faster.", az: "Məncə, qatar daha yaxşıdır, çünki daha sürətlidir.", ru: "По-моему, поезд лучше, потому что быстрее." },
            { en: "Our jobs are very similar.", az: "İşlərimiz çox oxşardır.", ru: "Наши работы очень похожи." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "What is the difference of A and B?", right: "What is the difference between A and B?", why: { az: "Between … and.", ru: "Between … and." } }, { wrong: "What makes he different?", right: "What makes him different?", why: { az: "Makes-dən sonra him / her.", ru: "После makes — him / her." } }, { wrong: "He is different than his brother.", right: "He is different from his brother.", why: { az: "Different from.", ru: "Different from." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Fərq nədir?» → What is the difference between A and B?", ru: "В чём разница? → What is the difference between A and B?" },
    { az: "«Fərqli edən nədir?» → What makes A different?", ru: "Что отличает? → What makes A different?" },
    { az: "Cavab: The main difference is that… / A is different from B.", ru: "Ответ: The main difference is that… / A is different from B." },
  ],
};
