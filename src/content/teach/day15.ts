import type { Teach } from "./types";

export const TEACH_15: Teach = {
  day: 15,
  summary: { az: "Hissləri soruşmaq və təsvir etmək: What does it feel like? It feels amazing. «Çempion olmaq necə hissdir?»", ru: "Как спрашивать о чувствах и описывать их: What does it feel like? It feels amazing. «Каково это — быть чемпионом?»" },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«… necə hissdir?» → What does it feel like to + fel? Cavab: It feels + sifət + to + fel. «Özünü necə hiss edirsən?» → How do you feel? «Könlüm … istəyir» → I feel like + -ing.", ru: "«Каково это — …?» → What does it feel like to + глагол? Ответ: It feels + прилагательное + to + глагол. «Как ты себя чувствуешь?» → How do you feel? «Хочется …» → I feel like + -ing." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "WHAT DOES IT FEEL LIKE + TO + VERB?", ru: "WHAT DOES IT FEEL LIKE + TO + VERB?" }, parts: [{ text: "What does it feel like", role: "question", note: { az: "necə hissdir", ru: "каково" } }, { text: "to be", role: "verb", note: { az: "olmaq", ru: "быть" } }, { text: "a champion?", role: "object", note: { az: "kim", ru: "кем" } }], example: "What does it feel like to be a champion?" },
        { kind: "formula", label: { az: "IT FEELS + SİFƏT + TO + VERB", ru: "IT FEELS + ПРИЛ. + TO + VERB" }, parts: [{ text: "It feels", role: "subject", note: { az: "hiss olunur", ru: "ощущается" } }, { text: "amazing", role: "complement", note: { az: "necə", ru: "как" } }, { text: "to be a champion", role: "verb", note: { az: "nə", ru: "что" } }], example: "It feels amazing to be a champion." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "What does it feel like to be a champion?", az: "Çempion olmaq necə hissdir?", ru: "Каково это — быть чемпионом?" },
            { en: "It feels amazing to be a champion.", az: "Çempion olmaq gözəl hissdir.", ru: "Быть чемпионом — потрясающее чувство." },
            { en: "How do you feel?", az: "Özünü necə hiss edirsən?", ru: "Как ты себя чувствуешь?" },
            { en: "I feel tired.", az: "Özümü yorğun hiss edirəm.", ru: "Я чувствую усталость." },
            { en: "I feel like a new person.", az: "Özümü yeni insan kimi hiss edirəm.", ru: "Я чувствую себя новым человеком." },
            { en: "I feel like eating pizza.", az: "Pizza yemək istəyirəm (könlüm istəyir).", ru: "Хочется пиццы." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Qəlib", ru: "Конструкция" }, { az: "Nümunə", ru: "Пример" }], rows: [["feel + adjective", "I feel happy."], ["feel like + noun", "It feels like home."], ["feel like + -ing", "I feel like dancing."], ["It feels + adj + to", "It feels good to be back."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "It feels strange to live alone.", az: "Tək yaşamaq qəribə hissdir.", ru: "Странно жить одному." },
            { en: "This town feels like home.", az: "Bu şəhər ev kimidir.", ru: "Этот город — как дом." },
            { en: "I don't feel like going out.", az: "Çölə çıxmaq istəmirəm.", ru: "Не хочется выходить." },
            { en: "How did it feel to win?", az: "Qalib gəlmək necə hiss idi?", ru: "Каково было победить?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "How does it feel like?", right: "What does it feel like? / How does it feel?", why: { az: "Ya What … like, ya da How. İkisi birlikdə işlənmir.", ru: "What … like или how — не вместе." } }, { wrong: "I feel like to eat.", right: "I feel like eating.", why: { az: "Feel like + -ing.", ru: "Feel like + -ing." } }, { wrong: "I am feel tired.", right: "I feel tired.", why: { az: "Feel feldir, am lazım deyil.", ru: "Feel — глагол, am не нужен." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Necə hissdir?» → What does it feel like to…?", ru: "Каково это? → What does it feel like to…?" },
    { az: "It feels + sifət + to + fel.", ru: "It feels + прил. + to + глагол." },
    { az: "«Könlüm istəyir» → I feel like + -ing.", ru: "Хочется → I feel like + -ing." },
  ],
};
