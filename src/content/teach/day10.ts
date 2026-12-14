import type { Teach } from "./types";

export const TEACH_10: Teach = {
  day: 10,
  summary: { az: "Hər gün lazım olan hazır qəliblər: it is important to, enough to, know how to, what he says, whatever. Hər birini tərcümə ilə öyrənirik.", ru: "Готовые конструкции на каждый день: it is important to, enough to, know how to, what he says, whatever. Каждую учим через перевод." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Bu gün yeni qayda yoxdur, sadəcə tez-tez işlənən qəliblər var. Azərbaycanca cümləni tapın, ingiliscəsini hazır qəlib kimi yadda saxlayın.", ru: "Сегодня нет нового правила — только частые конструкции. Найдите русскую фразу и запомните английскую как шаблон." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "IT IS + SİFƏT + TO + VERB", ru: "IT IS + ПРИЛ. + TO + VERB" }, parts: [{ text: "It is", role: "subject", note: { az: "-dır", ru: "это" } }, { text: "important", role: "complement", note: { az: "vacib", ru: "важно" } }, { text: "to do this", role: "verb", note: { az: "bunu etmək", ru: "сделать это" } }], example: "It is important to do this." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Qəliblər və tərcümələri:", ru: "Конструкции — через перевод:" } },
        { kind: "examples", items: [
            { en: "It is important to do this.", az: "Bunu etmək vacibdir.", ru: "Это важно сделать." },
            { en: "Doing this is important.", az: "Bunu etmək vacibdir.", ru: "Делать это важно." },
            { en: "You have to be smart to do this.", az: "Bunu etmək üçün ağıllı olmalısan.", ru: "Чтобы это сделать, нужно быть умным." },
            { en: "He doesn't have enough courage to do this.", az: "Bunu etməyə kifayət qədər cəsarəti yoxdur.", ru: "Ему не хватает смелости это сделать." },
            { en: "I know what to do.", az: "Nə edəcəyimi bilirəm.", ru: "Я знаю, что делать." },
            { en: "I know how to play football.", az: "Futbol oynamağı bacarıram.", ru: "Я умею играть в футбол." },
            { en: "I don't know how he does it.", az: "Bunu necə etdiyini bilmirəm.", ru: "Не знаю, как он это делает." },
            { en: "I will do what he says.", az: "Onun dediyini edəcəyəm.", ru: "Я сделаю то, что он скажет." },
            { en: "I will do whatever he says.", az: "O, nə desə, edəcəyəm.", ru: "Я сделаю всё, что он скажет." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Qəlib", ru: "Конструкция" }, { az: "Nümunə", ru: "Пример" }], rows: [["it is + adj + to", "It's easy to learn."], ["enough + noun + to", "We have enough time to finish."], ["adj + enough + to", "She is old enough to drive."], ["know how to", "I know how to cook."], ["what / the thing + S + V", "Do what he says."], ["whatever", "Take whatever you want."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "It is easy to make mistakes.", az: "Səhv etmək asandır.", ru: "Ошибиться легко." },
            { en: "I don't know where to go.", az: "Hara gedəcəyimi bilmirəm.", ru: "Не знаю, куда идти." },
            { en: "I will do the thing he says.", az: "Onun dediyi şeyi edəcəyəm.", ru: "Я сделаю то, что он говорит." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "It is important do this.", right: "It is important to do this.", why: { az: "Sifətdən sonra to gəlir.", ru: "После прилагательного — to." } }, { wrong: "I know how play.", right: "I know how to play.", why: { az: "How to + fel.", ru: "How to + глагол." } }, { wrong: "I don't know how does he do it.", right: "I don't know how he does it.", why: { az: "Cümlənin içində sual sırası işlənmir.", ru: "Внутри предложения нет вопросительного порядка." } }, { wrong: "He has not enough money.", right: "He doesn't have enough money.", why: { az: "İnkar: doesn't have.", ru: "Отрицание: doesn't have." } }] },
      ],
    },
  ],
  recap: [
    { az: "It is + sifət + to + fel = «… etmək …-dır».", ru: "It is + прил. + to + глагол = … делать … ." },
    { az: "Know how to = bacarmaq; know what to do = nə edəcəyini bilmək.", ru: "Know how to = уметь; know what to do = знать, что делать." },
    { az: "What he says = onun dediyi; whatever = nə olursa olsun.", ru: "What he says = то, что он говорит; whatever = что угодно." },
  ],
};
