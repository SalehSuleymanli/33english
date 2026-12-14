import type { Teach } from "./types";

export const TEACH_32: Teach = {
  day: 32,
  summary: { az: "Əsas bağlayıcı sözlər cümlələri hekayəyə və cavaba birləşdirir: əlavə, qarşılaşdırma, səbəb, nəticə, ardıcıllıq, nümunə, yekun.", ru: "Главные слова-связки: чтобы соединять предложения в рассказ и ответ. Добавление, противопоставление, причина, следствие, порядок, пример, вывод." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Hər qrupdan 2–3 söz öyrənin və hekayədə işlədin. Dərsin sonunda bu sözlərlə 5–6 cümləlik qısa hekayə danışacaqsınız.", ru: "Выучите по 2–3 слова из каждой группы и используйте в рассказе. В конце урока — короткий рассказ из 5–6 предложений с этими словами." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "CÜMLƏ 1. BAĞLAYICI, CÜMLƏ 2.", ru: "ПРЕДЛ. 1. СВЯЗКА, ПРЕДЛ. 2." }, parts: [{ text: "It was late.", role: "subject", note: { az: "birinci cümlə", ru: "первое предложение" } }, { text: "However,", role: "connector", note: { az: "amma / lakin", ru: "однако" } }, { text: "we stayed.", role: "subject", note: { az: "ikinci cümlə", ru: "второе предложение" } }], example: "It was late. However, we stayed." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Bağlayıcılar və tərcümələri:", ru: "Связки — через перевод:" } },
        { kind: "examples", items: [
            { en: "First, … Then, … After that, … Finally, …", az: "Əvvəlcə… Sonra… Ondan sonra… Nəhayət…", ru: "Сначала… Потом… После этого… Наконец…" },
            { en: "Moreover / In addition", az: "Üstəlik / Bundan əlavə", ru: "Кроме того / К тому же" },
            { en: "However / On the other hand", az: "Lakin / Digər tərəfdən", ru: "Однако / С другой стороны" },
            { en: "because / so / therefore", az: "çünki / ona görə / buna görə də", ru: "потому что / поэтому / следовательно" },
            { en: "For example / such as", az: "Məsələn / … kimi", ru: "Например / такие как" },
            { en: "In conclusion / Overall", az: "Nəticə olaraq / Ümumilikdə", ru: "В заключение / В целом" },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Məqsəd", ru: "Цель" }, { az: "Sözlər", ru: "Слова" }], rows: [["adding", "and, also, moreover, in addition"], ["contrast", "but, however, on the other hand"], ["reason / result", "because, so, therefore, that's why"], ["order", "first, then, after that, finally"], ["example", "for example, for instance, such as"], ["conclusion", "in conclusion, overall, to sum up"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I was late because the bus didn't come.", az: "Gecikdim, çünki avtobus gəlmədi.", ru: "Я опоздал, потому что не пришёл автобус." },
            { en: "It was raining, so we stayed home.", az: "Yağış yağırdı, ona görə evdə qaldıq.", ru: "Шёл дождь, поэтому мы остались дома." },
            { en: "The hotel was cheap. However, it was dirty.", az: "Otel ucuz idi. Lakin çirkli idi.", ru: "Отель был дешёвым. Однако грязным." },
            { en: "Because of the traffic, we were late.", az: "Tıxaca görə gecikdik.", ru: "Из-за пробок мы опоздали." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "However, but it was late.", right: "However, it was late. / But it was late.", why: { az: "İkisindən birini işlədin.", ru: "Одно из двух." } }, { wrong: "Because of I was late…", right: "Because I was late… / Because of the traffic…", why: { az: "Because + cümlə; because of + isim.", ru: "Because + предложение; because of + сущ." } }, { wrong: "In conclusion of…", right: "In conclusion, …", why: { az: "In conclusion + vergül.", ru: "In conclusion + запятая." } }] },
      ],
    },
  ],
  recap: [
    { az: "Sıra: first, then, after that, finally.", ru: "Порядок: first, then, after that, finally." },
    { az: "Qarşılaşdırma: but, however; səbəb / nəticə: because, so.", ru: "Противопоставление: but, however; причина / следствие: because, so." },
    { az: "Because + cümlə, because of + isim.", ru: "Because + предложение, because of + сущ." },
  ],
};
