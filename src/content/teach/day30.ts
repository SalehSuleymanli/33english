import type { Teach } from "./types";

export const TEACH_30: Teach = {
  day: 30,
  summary: { az: "As və like (kimi), so və such (o qədər, elə), feldən sonra -ing və ya to.", ru: "As и like (как), so и such (такой), -ing или to после глагола." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "As «həqiqətən odur» deməkdir (He works as a teacher, müəllim işləyir). Like «ona oxşayır» deməkdir (He talks like a teacher, müəllim kimi danışır). So + sifət, such a + sifət + isim. Enjoy, finish, mind + -ing; want, decide, hope + to.", ru: "As = так и есть (He works as a teacher — он учитель). Like = похоже на (He talks like a teacher). So + прилагательное, such a + прилагательное + существительное. Enjoy, finish, mind + -ing; want, decide, hope + to." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "SUCH A + SİFƏT + İSİM / SO + SİFƏT", ru: "SUCH A + ПРИЛ. + СУЩ. / SO + ПРИЛ." }, parts: [{ text: "It's", role: "subject", note: { az: "-dır", ru: "это" } }, { text: "such a", role: "other", note: { az: "elə bir", ru: "такой" } }, { text: "hot day", role: "complement", note: { az: "sifət + isim", ru: "прил. + сущ." } }], example: "It's such a hot day." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "He works as a teacher.", az: "O, müəllim kimi işləyir (müəllimdir).", ru: "Он работает учителем." },
            { en: "He talks like a teacher.", az: "O, müəllim kimi danışır (oxşayır).", ru: "Он говорит как учитель." },
            { en: "It is so hot.", az: "Çox istidir.", ru: "Так жарко." },
            { en: "It's such a hot day.", az: "Elə isti gündür ki!", ru: "Такой жаркий день." },
            { en: "I enjoy swimming.", az: "Üzməyi sevirəm.", ru: "Я люблю плавать." },
            { en: "I decided to go.", az: "Getməyə qərar verdim.", ru: "Я решил пойти." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Seçim", ru: "Выбор" }, { az: "Qayda", ru: "Правило" }, { az: "Nümunə", ru: "Пример" }], rows: [["as / like", "role / similar", "as a nurse / like a nurse"], ["so / such", "adj / a + adj + noun", "so nice / such a nice day"], ["+ -ing", "enjoy, finish, mind, avoid", "I finished packing."], ["+ to", "want, decide, hope, plan", "I hope to see you."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "She sings like an angel.", az: "O, mələk kimi oxuyur.", ru: "Она поёт как ангел." },
            { en: "The exam was so difficult!", az: "İmtahan o qədər çətin idi ki!", ru: "Экзамен был таким трудным!" },
            { en: "It's such a shame you can't come.", az: "Çox heyif ki, gələ bilmirsən.", ru: "Как жаль, что ты не можешь прийти." },
            { en: "Would you mind closing the window?", az: "Pəncərəni bağlaya bilərsiniz?", ru: "Не могли бы вы закрыть окно?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "It's so a nice day.", right: "It's such a nice day.", why: { az: "İsim varsa, such a.", ru: "Есть существительное → such a." } }, { wrong: "He works like a teacher. (müəllimdir)", right: "He works as a teacher.", why: { az: "Həqiqi peşə: as.", ru: "Настоящая профессия → as." } }, { wrong: "I enjoy to swim.", right: "I enjoy swimming.", why: { az: "Enjoy + -ing.", ru: "Enjoy + -ing." } }] },
      ],
    },
  ],
  recap: [
    { az: "As = həqiqətən odur; like = oxşayır.", ru: "As = так и есть; like = похоже на." },
    { az: "So + sifət; such a + sifət + isim.", ru: "So + прил.; such a + прил. + сущ." },
    { az: "Enjoy / finish + -ing; want / decide + to.", ru: "Enjoy / finish + -ing; want / decide + to." },
  ],
};
