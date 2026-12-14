import type { Teach } from "./types";

export const TEACH_26: Teach = {
  day: 26,
  summary: { az: "Danışığı təbii edən ifadələr: not only … but also (təkcə … deyil, həm də), the thing is (məsələ ondadır ki), the main question is (əsas sual budur ki…).", ru: "Фразы, которые делают речь естественной: not only … but also (не только …, но и), the thing is (дело в том, что), the main question is (главный вопрос — …)." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Bu ifadələr fikir bildirəndə və mübahisədə lazım olur, IELTS danışığında da çox işə yarayır. Hər birini hazır qəlib kimi öyrənin.", ru: "Эти фразы нужны, когда высказываешь мнение и споришь, и очень полезны на устной части IELTS. Учите их как готовые шаблоны." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "NOT ONLY A BUT ALSO B", ru: "NOT ONLY A BUT ALSO B" }, parts: [{ text: "He is", role: "subject", note: { az: "o, …-dır", ru: "он" } }, { text: "not only smart", role: "complement", note: { az: "təkcə ağıllı deyil", ru: "не только умный" } }, { text: "but also kind", role: "complement", note: { az: "həm də mehriban", ru: "но и добрый" } }], example: "He is not only smart but also kind." },
        { kind: "formula", label: { az: "THE MAIN QUESTION IS + SUAL SÖZÜ + CÜMLƏ", ru: "THE MAIN QUESTION IS + ВОПР. СЛОВО + ПРЕДЛ." }, parts: [{ text: "The main question is", role: "subject", note: { az: "əsas sual", ru: "главный вопрос" } }, { text: "how", role: "question", note: { az: "necə", ru: "как" } }, { text: "we pay for it", role: "verb", note: { az: "nəqli cümlə sırası", ru: "обычный порядок слов" } }], example: "The main question is how we pay for it." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "He is not only smart but also kind.", az: "O, təkcə ağıllı deyil, həm də mehribandır.", ru: "Он не только умный, но и добрый." },
            { en: "The thing is, I don't have time.", az: "Məsələ ondadır ki, vaxtım yoxdur.", ru: "Дело в том, что у меня нет времени." },
            { en: "The main question is how we pay for it.", az: "Əsas sual budur ki, bunun pulunu necə ödəyəcəyik.", ru: "Главный вопрос — как мы за это заплатим." },
            { en: "The problem is that we're late.", az: "Problem ondadır ki, gecikirik.", ru: "Проблема в том, что мы опаздываем." },
            { en: "The point is that we need help.", az: "Əsas fikir budur ki, köməyə ehtiyacımız var.", ru: "Суть в том, что нам нужна помощь." },
            { en: "To be honest, I didn't like it.", az: "Düzünü desəm, xoşuma gəlmədi.", ru: "Честно говоря, мне не понравилось." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "İfadə", ru: "Выражение" }, { az: "Nə üçün", ru: "Для чего" }], rows: [["not only … but also", "ikinci, daha güclü fikir / второй, более сильный довод"], ["The thing is, …", "əsl problem / настоящая проблема"], ["The main question is …", "diqqəti əsas suala yönəlt / главный вопрос"], ["The point is that …", "əsas fikir / суть"], ["I see your point, but …", "nəzakətli etiraz / вежливое несогласие"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "The plan is not only cheaper but also faster.", az: "Plan təkcə ucuz deyil, həm də sürətlidir.", ru: "План не только дешевле, но и быстрее." },
            { en: "I see your point, but the thing is, it's too expensive.", az: "Fikrini başa düşürəm, amma məsələ ondadır ki, çox bahadır.", ru: "Понимаю тебя, но дело в том, что это слишком дорого." },
            { en: "The main question is who will do the work.", az: "Əsas sual budur ki, işi kim görəcək.", ru: "Главный вопрос — кто будет делать работу." },
            { en: "She speaks not only English but also French.", az: "O, təkcə ingiliscə yox, həm də fransızca danışır.", ru: "Она говорит не только по-английски, но и по-французски." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "He is not only smart but kind.", right: "He is not only smart but also kind.", why: { az: "But also: also-nu buraxmaq olmaz.", ru: "But also — also не пропускается." } }, { wrong: "The main question is who will pay for it?", right: "The main question is who will pay for it.", why: { az: "Nəqli cümlə sırası, sual işarəsi qoyulmur.", ru: "Обычный порядок, без вопросительного знака." } }, { wrong: "The thing is that, I'm busy.", right: "The thing is, I'm busy.", why: { az: "Danışıqda: The thing is, + cümlə.", ru: "В речи: The thing is, + предложение." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Təkcə … deyil, həm də» → not only … but also.", ru: "Не только …, но и → not only … but also." },
    { az: "«Məsələ ondadır ki» → The thing is, …", ru: "Дело в том, что → The thing is, …" },
    { az: "«Əsas sual budur ki» → The main question is + nəqli cümlə sırası.", ru: "Главный вопрос → The main question is + обычный порядок." },
  ],
};
