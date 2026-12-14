import type { Teach } from "./types";

export const TEACH_02: Teach = {
  day: 2,
  summary: { az: "Kim və ya nə olduğunu, harada və necə olduğunu necə deyirik: «mən yorğunam» = I am tired. Burada hərəkət yoxdur, yalnız to be.", ru: "Как сказать, кто или что это, где и какое: «я устал» = I am tired. Здесь нет действия — только to be." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycan dilində «-am, -san, -dır» şəkilçiləri ilə qurulan cümlələr ingiliscə to be ilə qurulur: I am, you are, he is. Keçmişdə was / were, gələcəkdə will be işlənir.", ru: "Русские предложения без глагола («я студент», «он дома») по-английски строятся с to be: I am, you are, he is. В прошлом — was / were, в будущем — will be." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + AM / IS / ARE + ______", ru: "S + AM / IS / ARE + ______" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am", role: "be", note: { az: "-am (indi)", ru: "есть (сейчас)" } }, { text: "tired", role: "complement", note: { az: "necə", ru: "какой" } }], example: "I am tired." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Hər cümləni əvvəlcə öz dilinizdə deyin, sonra ingiliscəsinə baxın:", ru: "Сначала скажите на своём языке, потом посмотрите английский:" } },
        { kind: "examples", items: [
            { en: "I am a student.", az: "Mən tələbəyəm.", ru: "Я студент." },
            { en: "She is at home.", az: "O, evdədir.", ru: "Она дома." },
            { en: "We were tired.", az: "Biz yorğun idik.", ru: "Мы устали (были уставшими)." },
            { en: "It was cold.", az: "Soyuq idi.", ru: "Было холодно." },
            { en: "I will be at work.", az: "Mən işdə olacağam.", ru: "Я буду на работе." },
            { en: "Are you ready?", az: "Hazırsan?", ru: "Ты готов?" },
            { en: "He wasn't at school.", az: "O, məktəbdə deyildi.", ru: "Его не было в школе." },
            { en: "They won't be late.", az: "Onlar gecikməyəcək.", ru: "Они не опоздают." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Zaman", ru: "Время" }, { az: "+", ru: "+" }, { az: "?", ru: "?" }, { az: "−", ru: "−" }], rows: [["Present", "I am · he is · they are", "Am I? Is he? Are they?", "I am not · he isn't · they aren't"], ["Past", "I was · they were", "Was I? Were they?", "I wasn't · they weren't"], ["Future", "I will be", "Will you be?", "I won't be"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "My name is Leyla.", az: "Mənim adım Leyladır.", ru: "Меня зовут Лейла." },
            { en: "The shop is closed.", az: "Mağaza bağlıdır.", ru: "Магазин закрыт." },
            { en: "Where were you yesterday?", az: "Dünən harada idin?", ru: "Где ты был вчера?" },
            { en: "It will be sunny tomorrow.", az: "Sabah günəşli olacaq.", ru: "Завтра будет солнечно." },
            { en: "We are not hungry.", az: "Biz ac deyilik.", ru: "Мы не голодны." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I tired.", right: "I am tired.", why: { az: "to be-ni buraxmaq olmaz.", ru: "to be нельзя пропускать." } }, { wrong: "She are happy.", right: "She is happy.", why: { az: "He / she / it ilə is.", ru: "He / she / it → is." } }, { wrong: "I am agree.", right: "I agree.", why: { az: "Agree feldir, ona görə am lazım deyil.", ru: "Agree — глагол, am не нужен." } }, { wrong: "I will tired.", right: "I will be tired.", why: { az: "Gələcəkdə will be işlənir.", ru: "В будущем will be." } }] },
      ],
    },
  ],
  recap: [
    { az: "I ilə am / was; he, she, it ilə is / was; you, we, they ilə are / were.", ru: "I → am / was; he, she, it → is / was; you, we, they → are / were." },
    { az: "Gələcəkdə hamı üçün will be.", ru: "Будущее для всех: will be." },
    { az: "Sualda be əvvələ keçir: Are you…? Was he…?", ru: "В вопросе be идёт первым: Are you…? Was he…?" },
  ],
};
