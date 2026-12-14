import type { Teach } from "./types";

export const TEACH_21: Teach = {
  day: 21,
  summary: { az: "To be used to = nəyəsə öyrəşmiş olmaq (vəziyyət). To get used to = nəyəsə öyrəşmək (proses). Hər ikisindən sonra -ing gəlir.", ru: "To be used to — быть привыкшим (действия нет). To get used to — привыкать (есть действие). После обоих — -ing." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Futbol oynamağa öyrəşmişəm» → I am used to playing football (2-ci struktur, to be ilə). «Öyrəşirəm» → I get used to (ümumiyyətlə) / I am getting used to (hazırda).", ru: "«Я привык играть в футбол» → I am used to playing football (второй тип, to be). «Привыкаю» → I get used to (простое) / I am getting used to (длительное)." } },
        { kind: "tip", text: { az: "Dünənki used to + fel (əvvəllər edirdim) ilə qarışdırmamaq üçün: əvvəldə be və ya get varsa, ardınca -ing gəlir.", ru: "Чтобы не путать со вчерашним used to + глагол (раньше делал): если перед ним есть be или get → -ing." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + TO BE + USED TO + VERB-ING", ru: "S + TO BE + USED TO + VERB-ING" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am", role: "be", note: { az: "-am (vəziyyət)", ru: "состояние" } }, { text: "used to", role: "complement", note: { az: "öyrəşmiş", ru: "привыкший" } }, { text: "playing football", role: "verb", note: { az: "nəyə", ru: "к чему" } }], example: "I am used to playing football." },
        { kind: "formula", label: { az: "S + GET / AM GETTING + USED TO + VERB-ING", ru: "S + GET / AM GETTING + USED TO + VERB-ING" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am getting", role: "aux", note: { az: "öyrəşirəm (proses)", ru: "привыкаю (процесс)" } }, { text: "used to", role: "complement", note: { az: "…-a", ru: "к" } }, { text: "playing football", role: "verb", note: { az: "nəyə", ru: "к чему" } }], example: "I am getting used to playing football." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I am used to playing football.", az: "Mən futbol oynamağa öyrəşmişəm.", ru: "Я привык играть в футбол." },
            { en: "I get used to playing football.", az: "Mən futbol oynamağa öyrəşirəm (ümumiyyətlə).", ru: "Я привыкаю играть в футбол (вообще)." },
            { en: "I am getting used to playing football.", az: "Mən futbol oynamağa öyrəşirəm (hazırda).", ru: "Я привыкаю играть в футбол (сейчас)." },
            { en: "I got used to the cold.", az: "Soyuğa öyrəşdim.", ru: "Я привык к холоду." },
            { en: "You'll get used to it.", az: "Öyrəşəcəksən.", ru: "Привыкнешь." },
            { en: "She isn't used to working at night.", az: "O, gecə işləməyə öyrəşməyib.", ru: "Она не привыкла работать ночью." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "İfadə", ru: "Выражение" }, { az: "Məna", ru: "Значение" }, { az: "Nümunə", ru: "Пример" }], rows: [["used to + V", "əvvəllər / раньше", "I used to smoke."], ["be used to + V-ing", "öyrəşikliyəm / привык", "I'm used to the noise."], ["get used to + V-ing", "öyrəşirəm / привыкаю", "I'm getting used to it."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "It took me a month to get used to the new job.", az: "Yeni işə öyrəşməyim bir ay çəkdi.", ru: "Мне понадобился месяц, чтобы привыкнуть к новой работе." },
            { en: "Are you used to driving in Baku?", az: "Bakıda maşın sürməyə öyrəşmisən?", ru: "Ты привык водить в Баку?" },
            { en: "I can't get used to waking up early.", az: "Tezdən oyanmağa öyrəşə bilmirəm.", ru: "Не могу привыкнуть рано вставать." },
            { en: "We were used to the noise.", az: "Biz səs-küyə öyrəşmişdik.", ru: "Мы привыкли к шуму." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I am used to play football.", right: "I am used to playing football.", why: { az: "Be used to + -ing.", ru: "Be used to + -ing." } }, { wrong: "I can't used to the food.", right: "I can't get used to the food.", why: { az: "Proses üçün get used to.", ru: "Процесс → get used to." } }, { wrong: "I used to living here.", right: "I am used to living here.", why: { az: "Vəziyyət üçün be lazımdır.", ru: "Для состояния нужен be." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Öyrəşmişəm» → I am used to + -ing.", ru: "Привык → I am used to + -ing." },
    { az: "«Öyrəşirəm» → I get used to / I am getting used to + -ing.", ru: "Привыкаю → I get used to / I am getting used to + -ing." },
    { az: "Be və ya get varsa, ardınca -ing.", ru: "Есть be или get → -ing." },
  ],
};
