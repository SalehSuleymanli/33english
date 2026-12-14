import type { Teach } from "./types";

export const TEACH_23: Teach = {
  day: 23,
  summary: { az: "Despite / in spite of = …-a baxmayaraq. According to = …-a görə.", ru: "Despite / in spite of = несмотря на. According to = по словам / согласно." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Yağışa baxmayaraq» → despite the rain / in spite of the rain. Ardınca isim və ya fel-ing gəlir, tam cümlə yox. «Tofiqin dediyinə görə» → according to Tofig.", ru: "«Несмотря на дождь» → despite the rain / in spite of the rain. Дальше — существительное или глагол-ing, не целое предложение. «По словам Тофига» → according to Tofig." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "DESPITE / IN SPITE OF + İSİM / V-ING, CÜMLƏ", ru: "DESPITE / IN SPITE OF + СУЩ. / V-ING, ПРЕДЛОЖЕНИЕ" }, parts: [{ text: "Despite", role: "connector", note: { az: "baxmayaraq", ru: "несмотря на" } }, { text: "the rain,", role: "object", note: { az: "nəyə", ru: "что" } }, { text: "we went out", role: "subject", note: { az: "cümlə", ru: "предложение" } }], example: "Despite the rain, we went out." },
        { kind: "formula", label: { az: "ACCORDING TO + MƏNBƏ, CÜMLƏ", ru: "ACCORDING TO + ИСТОЧНИК, ПРЕДЛОЖЕНИЕ" }, parts: [{ text: "According to", role: "connector", note: { az: "…-a görə", ru: "по словам / согласно" } }, { text: "Tofig,", role: "object", note: { az: "kimin sözünə", ru: "чьим словам" } }, { text: "the shop is closed", role: "subject", note: { az: "cümlə", ru: "предложение" } }], example: "According to Tofig, the shop is closed." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "Despite the rain, we went out.", az: "Yağışa baxmayaraq, çölə çıxdıq.", ru: "Несмотря на дождь, мы вышли." },
            { en: "In spite of being tired, he worked.", az: "Yorğun olmasına baxmayaraq, işlədi.", ru: "Несмотря на усталость, он работал." },
            { en: "According to Tofig, the shop is closed.", az: "Tofiqin dediyinə görə, mağaza bağlıdır.", ru: "По словам Тофига, магазин закрыт." },
            { en: "According to the news, the road is closed.", az: "Xəbərlərə görə, yol bağlıdır.", ru: "Согласно новостям, дорога закрыта." },
            { en: "Despite the traffic, we arrived on time.", az: "Tıxaca baxmayaraq, vaxtında çatdıq.", ru: "Несмотря на пробки, мы приехали вовремя." },
            { en: "In spite of the noise, the baby slept.", az: "Səs-küyə baxmayaraq, körpə yatdı.", ru: "Несмотря на шум, малыш спал." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Söz", ru: "Слово" }, { az: "Ardınca nə gəlir", ru: "Что идёт после" }, { az: "Nümunə", ru: "Пример" }], rows: [["despite", "noun / V-ing", "despite the cold"], ["in spite of", "noun / V-ing", "in spite of being ill"], ["according to", "person / source", "according to the forecast"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "Despite feeling ill, she came to work.", az: "Xəstə olmasına baxmayaraq, işə gəldi.", ru: "Несмотря на болезнь, она пришла на работу." },
            { en: "According to my teacher, I'm ready.", az: "Müəllimimə görə, mən hazıram.", ru: "По мнению учителя, я готов." },
            { en: "In my opinion, it's too expensive.", az: "Məncə, bu çox bahadır.", ru: "По-моему, это слишком дорого." },
            { en: "Despite everything, we're still friends.", az: "Hər şeyə baxmayaraq, hələ də dostuq.", ru: "Несмотря ни на что, мы всё ещё друзья." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "Despite of the rain…", right: "Despite the rain…", why: { az: "Despite-dən sonra of işlənmir.", ru: "После despite нет of." } }, { wrong: "Despite it was raining…", right: "Despite the rain… / Although it was raining…", why: { az: "Despite + isim; cümlə üçün although (24-cü gün).", ru: "Despite + сущ.; для предложения — although (день 24)." } }, { wrong: "According to me, it's wrong.", right: "In my opinion, it's wrong.", why: { az: "Öz fikriniz üçün in my opinion.", ru: "Для своего мнения — in my opinion." } }] },
      ],
    },
  ],
  recap: [
    { az: "«…-a baxmayaraq» → despite / in spite of + isim / -ing.", ru: "Несмотря на → despite / in spite of + сущ. / -ing." },
    { az: "Despite of deyilmir; in spite of deyilir.", ru: "Нет despite of; есть in spite of." },
    { az: "«…-a görə» → according to + şəxs / mənbə.", ru: "По словам / согласно → according to + человек / источник." },
  ],
};
