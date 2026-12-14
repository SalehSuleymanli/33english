import type { Teach } from "./types";

export const TEACH_12: Teach = {
  day: 12,
  summary: { az: "Sual sözləri: what, who, where, when, why, how. Sualın iki növü var: mübtədaya verilən sual (Who came?) və qalan hissələrə verilən sual (What did you do?).", ru: "Вопросительные слова: what, who, where, when, why, how. Есть два вида вопросов: к подлежащему (Who came?) и ко всему остальному (What did you do?)." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Sual mübtədaya verilmirsə, belə qurulur: sual sözü + köməkçi fel + mübtəda + fel: What did you do? Sual mübtədanın özünə verilirsə (kim etdi? nə oldu?), cümlə nəqli cümlə kimi qalır, sual sözü mübtədanın yerində durur və köməkçi fel işlənmir: Who came?", ru: "Если вопрос не к подлежащему → вопросительное слово + вспомогательный глагол + подлежащее + глагол: What did you do? Если вопрос к самому подлежащему (кто сделал? что случилось?) → как обычное предложение, вопросительное слово встаёт на место подлежащего, без вспомогательного глагола: Who came?" } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "SUAL SÖZÜ + KÖMƏKÇİ FEL + S + V", ru: "ВОПР. СЛОВО + ВСПОМ. ГЛАГОЛ + S + V" }, parts: [{ text: "What", role: "question", note: { az: "nə", ru: "что" } }, { text: "did", role: "aux", note: { az: "köməkçi fel", ru: "вспомогательный" } }, { text: "you", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "do?", role: "verb", note: { az: "fel", ru: "глагол" } }], example: "What did you do?" },
        { kind: "formula", label: { az: "SUAL SÖZÜ (= MÜBTƏDA) + V", ru: "ВОПР. СЛОВО (= ПОДЛЕЖАЩЕЕ) + V" }, parts: [{ text: "Who", role: "question", note: { az: "kim (mübtəda)", ru: "кто (подлежащее)" } }, { text: "came?", role: "verb", note: { az: "fel, köməkçi fel yoxdur", ru: "глагол, без вспомогательного" } }], example: "Who came?" },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Öz dilinizdəki sualı tapın:", ru: "Найдите свой вопрос:" } },
        { kind: "examples", items: [
            { en: "What did you do?", az: "Nə etdin?", ru: "Что ты сделал?" },
            { en: "Where does she live?", az: "O, harada yaşayır?", ru: "Где она живёт?" },
            { en: "Why are you late?", az: "Niyə gecikdin?", ru: "Почему ты опоздал?" },
            { en: "Who came?", az: "Kim gəldi?", ru: "Кто пришёл?" },
            { en: "What is new?", az: "Nə yenilik var?", ru: "Что нового?" },
            { en: "Who is calling?", az: "Kim zəng edir?", ru: "Кто звонит?" },
            { en: "What happened?", az: "Nə oldu?", ru: "Что случилось?" },
            { en: "How much is it?", az: "Neçəyədir?", ru: "Сколько это стоит?" },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Söz", ru: "Слово" }, { az: "Tərcümə", ru: "Перевод" }], rows: [["what", "nə / что"], ["who", "kim / кто"], ["where", "harada / где"], ["when", "nə vaxt / когда"], ["why", "niyə / почему"], ["how", "necə / как"], ["which", "hansı / какой"], ["how much / how many", "nə qədər, neçə / сколько"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "When did you arrive?", az: "Nə vaxt gəldin?", ru: "Когда ты приехал?" },
            { en: "Who wants coffee?", az: "Kim qəhvə istəyir?", ru: "Кто хочет кофе?" },
            { en: "Which bus goes to the centre?", az: "Hansı avtobus mərkəzə gedir?", ru: "Какой автобус идёт в центр?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "Who did come?", right: "Who came?", why: { az: "Mübtədaya verilən sualda did işlənmir.", ru: "В вопросе к подлежащему нет did." } }, { wrong: "What you did?", right: "What did you do?", why: { az: "Digər suallarda köməkçi fel lazımdır.", ru: "В остальных вопросах нужен вспомогательный глагол." } }, { wrong: "Where she lives?", right: "Where does she live?", why: { az: "Does + felin əsas forması.", ru: "Does + начальная форма." } }] },
      ],
    },
  ],
  recap: [
    { az: "Mübtədaya sual: Who came? What happened? Köməkçi fel işlənmir.", ru: "Вопрос к подлежащему: Who came? What happened? — без вспомогательного." },
    { az: "Digər suallar: What did you do? Where does she live?", ru: "Остальные вопросы: What did you do? Where does she live?" },
    { az: "Köməkçi fel: do / does / did, am / is / are, will, can…", ru: "Вспомогательные: do / does / did, am / is / are, will, can…" },
  ],
};
