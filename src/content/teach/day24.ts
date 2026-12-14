import type { Teach } from "./types";

export const TEACH_24: Teach = {
  day: 24,
  summary: { az: "Whether / if = …-ıb-ımadığını. Although = baxmayaraq ki. Even though = hətta … olsa da. Bunlardan sonra tam cümlə gəlir.", ru: "Whether / if = ли. Although = хотя. Even though = даже хотя. После них идёт целое предложение." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Gəlib-gəlməyəcəyini bilmirəm» → I don't know whether (if) he will come. «Soyuq olmasına baxmayaraq, üzdük» → Although it was cold, we swam. Dünənki despite-dən fərqi budur: burada ardınca tam cümlə gəlir.", ru: "«Не знаю, придёт ли он» → I don't know whether (if) he will come. «Хотя было холодно, мы плавали» → Although it was cold, we swam. Отличие от вчерашнего despite: здесь целое предложение." } },
        { kind: "tip", text: { az: "Although və but birlikdə işlənmir: Although it was late, we continued (but yoxdur).", ru: "Although и but вместе не используются: Although it was late, we continued (без but)." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "ALTHOUGH / EVEN THOUGH + CÜMLƏ, CÜMLƏ", ru: "ALTHOUGH / EVEN THOUGH + ПРЕДЛ., ПРЕДЛ." }, parts: [{ text: "Although", role: "connector", note: { az: "baxmayaraq ki", ru: "хотя" } }, { text: "it was cold,", role: "subject", note: { az: "tam cümlə", ru: "целое предложение" } }, { text: "we swam", role: "subject", note: { az: "ikinci cümlə", ru: "второе предложение" } }], example: "Although it was cold, we swam." },
        { kind: "formula", label: { az: "S + V + WHETHER / IF + CÜMLƏ", ru: "S + V + WHETHER / IF + ПРЕДЛ." }, parts: [{ text: "I don't know", role: "subject", note: { az: "bilmirəm", ru: "не знаю" } }, { text: "whether", role: "connector", note: { az: "…-ıb-ımadığını", ru: "ли" } }, { text: "he will come", role: "verb", note: { az: "cümlə", ru: "предложение" } }], example: "I don't know whether he will come." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I don't know whether he will come.", az: "Gəlib-gəlməyəcəyini bilmirəm.", ru: "Не знаю, придёт ли он." },
            { en: "Can you check if the shop is open?", az: "Mağazanın açıq olub-olmadığını yoxlaya bilərsən?", ru: "Можешь проверить, открыт ли магазин?" },
            { en: "I'll go whether you like it or not.", az: "İstər xoşuna gəlsin, istər gəlməsin, gedəcəyəm.", ru: "Я пойду, нравится тебе это или нет." },
            { en: "Although it was cold, we swam.", az: "Soyuq olmasına baxmayaraq, üzdük.", ru: "Хотя было холодно, мы плавали." },
            { en: "Even though I was tired, I finished.", az: "Yorğun olsam da, bitirdim.", ru: "Даже хотя я устал, я закончил." },
            { en: "It depends on whether it rains.", az: "Yağış yağıb-yağmamasından asılıdır.", ru: "Зависит от того, будет ли дождь." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Söz", ru: "Слово" }, { az: "Məna", ru: "Значение" }, { az: "Nümunə", ru: "Пример" }], rows: [["whether / if", "…-ıb-ımadığını / ли", "Ask whether she's free."], ["whether … or not", "istə …, istə yox / или нет", "Whether you agree or not, …"], ["although", "baxmayaraq ki / хотя", "Although it rained, we played."], ["even though", "hətta … olsa da / даже хотя", "Even though he's rich, he's unhappy."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I'm not sure whether I should accept.", az: "Qəbul edib-etməməkdə tərəddüd edirəm.", ru: "Не уверен, стоит ли соглашаться." },
            { en: "Although the hotel was old, it was clean.", az: "Otel köhnə olsa da, təmiz idi.", ru: "Хотя отель был старым, он был чистым." },
            { en: "Even though she was ill, she came.", az: "Xəstə olsa da, gəldi.", ru: "Хотя она болела, она пришла." },
            { en: "I wonder whether he's home.", az: "Görəsən, evdədir?", ru: "Интересно, он дома?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "Although it was late, but we continued.", right: "Although it was late, we continued.", why: { az: "Although və but birlikdə işlənmir.", ru: "Although и but не вместе." } }, { wrong: "Even I was tired, I finished.", right: "Even though I was tired, I finished.", why: { az: "Even though iki sözdür.", ru: "Even though — два слова." } }, { wrong: "Although the rain, we went out.", right: "Despite the rain, we went out.", why: { az: "Although + cümlə; despite + isim.", ru: "Although + предложение; despite + сущ." } }] },
      ],
    },
  ],
  recap: [
    { az: "«…-ıb-ımadığını» → whether / if + cümlə.", ru: "Ли → whether / if + предложение." },
    { az: "«Baxmayaraq ki» → although; «hətta … olsa da» → even though.", ru: "Хотя → although; даже хотя → even though." },
    { az: "Although + cümlə, despite + isim; but əlavə olunmur.", ru: "Although + предложение, despite + сущ.; but не добавляется." },
  ],
};
