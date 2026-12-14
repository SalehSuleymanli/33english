import type { Teach } from "./types";

export const TEACH_33: Teach = {
  day: 33,
  summary: { az: "IELTS: yeni qrammatika yoxdur. 32 gündə öyrəndiklərimizi imtahan formatına uyğunlaşdırırıq: Speaking, Writing, Reading.", ru: "IELTS: новой грамматики нет. Всё, что выучили за 32 дня, применяем к формату экзамена — Speaking, Writing, Reading." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "İmtahan verən müxtəlif strukturlar və bağlayıcılar görmək istəyir. Bu gün hər hissə üçün hazır qəlibləri toplayırıq və saytdakı Pre-IELTS bölməsinə keçirik.", ru: "Экзаменатор хочет видеть разные конструкции и связки. Сегодня собираем готовые шаблоны для каждой части и переходим в раздел Pre-IELTS на сайте." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "FİKİR + SƏBƏB + NÜMUNƏ", ru: "МНЕНИЕ + ПРИЧИНА + ПРИМЕР" }, parts: [{ text: "I think", role: "subject", note: { az: "fikir", ru: "мнение" } }, { text: "working from home is better", role: "verb", note: { az: "nə düşünürsünüz", ru: "что думаете" } }, { text: "because", role: "connector", note: { az: "səbəb", ru: "причина" } }, { text: "for example, I save two hours a day", role: "other", note: { az: "nümunə", ru: "пример" } }], example: "I think working from home is better because, for example, I save two hours a day." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Speaking üçün hazır başlanğıclar:", ru: "Готовые начала для Speaking:" } },
        { kind: "examples", items: [
            { en: "To be honest, …", az: "Düzünü desəm, …", ru: "Честно говоря, …" },
            { en: "In my opinion, …", az: "Məncə, …", ru: "По-моему, …" },
            { en: "The thing is, …", az: "Məsələ ondadır ki, …", ru: "Дело в том, что …" },
            { en: "I'd rather … than …", az: "…-dansa … üstün tutardım", ru: "Я бы лучше …, чем …" },
            { en: "If I had more time, I would …", az: "Daha çox vaxtım olsaydı, … edərdim", ru: "Если бы у меня было больше времени, я бы …" },
            { en: "I used to …, but now …", az: "Əvvəllər …, amma indi …", ru: "Раньше я …, а теперь …" },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Hissə", ru: "Часть" }, { az: "Nə lazımdır", ru: "Что нужно" }], rows: [["Speaking Part 1", "short answers + one reason"], ["Speaking Part 2", "2 minutes, cue card, past tenses + linking words"], ["Speaking Part 3", "opinions, comparisons, conditionals"], ["Writing", "plan: intro, 2 paragraphs, conclusion"], ["Reading", "True / False / Not Given, headings, gaps"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I have been learning English for a year.", az: "Bir ildir ingiliscə öyrənirəm.", ru: "Я учу английский уже год." },
            { en: "It's not as easy as it looks.", az: "Göründüyü qədər asan deyil.", ru: "Это не так просто, как кажется." },
            { en: "What makes my city different is the sea.", az: "Şəhərimi fərqli edən dənizdir.", ru: "Мой город отличает море." },
            { en: "Although it's expensive, it's worth it.", az: "6. Tez-tez edilən səhvlər", ru: "Хотя это дорого, оно того стоит." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tipik səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I am agree.", right: "I agree.", why: { az: "Agree feldir.", ru: "Agree — глагол." } }, { wrong: "Yes. (və susmaq)", right: "Yes, because …", why: { az: "Hər cavaba səbəb əlavə edin.", ru: "К каждому ответу добавляйте причину." } }, { wrong: "People is…", right: "People are…", why: { az: "People cəmdir.", ru: "People — множественное число." } }] },
      ],
    },
  ],
  recap: [
    { az: "Hər cavab: fikir + səbəb + nümunə.", ru: "Каждый ответ: мнение + причина + пример." },
    { az: "Müxtəlif strukturlar işlədin: perfect, if, used to, as … as.", ru: "Используйте разные конструкции: perfect, if, used to, as … as." },
    { az: "Məşq üçün saytdakı Pre-IELTS bölməsinə keçin.", ru: "Для практики: раздел Pre-IELTS на сайте." },
  ],
};
