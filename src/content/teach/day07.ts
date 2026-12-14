import type { Teach } from "./types";

export const TEACH_07: Teach = {
  day: 7,
  summary: { az: "Necə müqayisə edirik: «Tofiqdən ağıllıyam» = I am smarter than Tofig; «ən ağıllı» = the smartest. Sadə qayda: qısa sifətə -er / -est, uzun sifətə more / the most.", ru: "Сравнение: «я умнее Тофига» = I am smarter than Tofig; «самый умный» = the smartest. Простое правило: короткому слову -er / -est, длинному — more / the most." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Daha …» → -er + than və ya more + than. «Ən …» → the + -est və ya the most.", ru: "«Более …» → -er + than или more + than. «Самый …» → the + -est или the most." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + TO BE + SİFƏT-ER / MORE + SİFƏT + THAN", ru: "S + TO BE + ПРИЛ.-ER / MORE + ПРИЛ. + THAN" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am", role: "be", note: { az: "-am", ru: "есть" } }, { text: "smarter", role: "complement", note: { az: "daha ağıllı", ru: "умнее" } }, { text: "than Tofig", role: "other", note: { az: "Tofiqdən", ru: "чем Тофиг" } }], example: "I am smarter than Tofig." },
        { kind: "formula", label: { az: "S + TO BE + THE + SİFƏT-EST / THE MOST + SİFƏT", ru: "S + TO BE + THE + ПРИЛ.-EST / THE MOST + ПРИЛ." }, parts: [{ text: "He", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "is", role: "be", note: { az: "-dır", ru: "есть" } }, { text: "the smartest", role: "complement", note: { az: "ən ağıllı", ru: "самый умный" } }, { text: "student", role: "object", note: { az: "kim", ru: "кто" } }], example: "He is the smartest student I have ever seen." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Nə demək istəyirsiniz?", ru: "Что вы хотите сказать?" } },
        { kind: "examples", items: [
            { en: "I am smarter than Tofig.", az: "Tofiqdən ağıllıyam.", ru: "Я умнее Тофига." },
            { en: "I am more handsome than Tofig.", az: "Tofiqdən yaraşıqlıyam.", ru: "Я красивее Тофига." },
            { en: "I am eight times more handsome than Tofig.", az: "Tofiqdən səkkiz dəfə yaraşıqlıyam.", ru: "Я в восемь раз красивее Тофига." },
            { en: "I am smarter than he thinks.", az: "Onun düşündüyündən ağıllıyam.", ru: "Я умнее, чем он думает." },
            { en: "I am the smartest student.", az: "Ən ağıllı tələbəyəm.", ru: "Я самый умный студент." },
            { en: "I am the most beautiful student.", az: "Ən gözəl tələbəyəm.", ru: "Я самая красивая студентка." },
            { en: "He is the smartest student I have ever seen in my life.", az: "O, həyatımda gördüyüm ən ağıllı tələbədir.", ru: "Он самый умный студент, которого я видел в жизни." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Sifət", ru: "Слово" }, { az: "Daha", ru: "Более" }, { az: "Ən", ru: "Самый" }], rows: [["smart", "smarter", "the smartest"], ["big", "bigger", "the biggest"], ["easy", "easier", "the easiest"], ["beautiful", "more beautiful", "the most beautiful"], ["good", "better", "the best"], ["bad", "worse", "the worst"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Baku is bigger than Ganja.", az: "Bakı Gəncədən böyükdür.", ru: "Баку больше Гянджи." },
            { en: "This is the best day of my life.", az: "Bu, həyatımın ən yaxşı günüdür.", ru: "Это лучший день в моей жизни." },
            { en: "English is easier than Russian.", az: "İngilis dili rus dilindən asandır.", ru: "Английский легче русского." },
            { en: "Today is worse than yesterday.", az: "Bu gün dünəndən pisdir.", ru: "Сегодня хуже, чем вчера." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "more smarter", right: "smarter", why: { az: "-er ilə more birlikdə işlənmir.", ru: "-er и more вместе не бывают." } }, { wrong: "the most smartest", right: "the smartest", why: { az: "-est ilə most birlikdə işlənmir.", ru: "-est и most вместе не бывают." } }, { wrong: "better then you", right: "better than you", why: { az: "Müqayisədə than işlənir.", ru: "В сравнении — than." } }, { wrong: "gooder", right: "better", why: { az: "good → better → the best.", ru: "good → better → the best." } }] },
      ],
    },
  ],
  recap: [
    { az: "Qısa sifət: -er than / the -est.", ru: "Короткое слово: -er than / the -est." },
    { az: "Uzun sifət: more … than / the most ….", ru: "Длинное слово: more … than / the most …." },
    { az: "İstisnalar: good → better → the best; bad → worse → the worst.", ru: "Исключения: good → better → the best; bad → worse → the worst." },
  ],
};
