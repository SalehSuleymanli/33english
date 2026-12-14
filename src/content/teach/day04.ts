import type { Teach } from "./types";

export const TEACH_04: Teach = {
  day: 4,
  summary: { az: "Zərurət, məsləhət və bacarıq necə bildirilir: must, have to, gotta, should; can, could, be able to. Modal feldən sonra fel həmişə əsas formada olur.", ru: "Как сказать «нужно», дать совет и сказать «могу»: must, have to, gotta, should; can, could, be able to. После модального глагола — всегда начальная форма." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "«Etməliyəm» deyəndə must / have to / should, «edə bilirəm» deyəndə can, «edə bilirdim» deyəndə could, «edə biləcəyəm» deyəndə will be able to işlənir.", ru: "«Должен» — must / have to / should, «могу» — can, «мог» — could, «смогу» — will be able to." } },
        { kind: "tip", text: { az: "Can-ın gələcək forması yoxdur. Gələcəkdə will be able to deyirik: I will be able to speak English.", ru: "У can нет будущего времени. В будущем говорим will be able to: I will be able to speak English." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + MUST / HAVE TO / SHOULD + VERB", ru: "S + MUST / HAVE TO / SHOULD + VERB" }, parts: [{ text: "You", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "should", role: "modal", note: { az: "məsləhət: etməlisən", ru: "совет: стоит" } }, { text: "rest", role: "verb", note: { az: "fel, əsas formada", ru: "глагол в начальной форме" } }], example: "You should rest." },
        { kind: "formula", label: { az: "S + CAN / BE ABLE TO + VERB", ru: "S + CAN / BE ABLE TO + VERB" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "will be able to", role: "modal", note: { az: "edə biləcəyəm", ru: "смогу" } }, { text: "help", role: "verb", note: { az: "fel", ru: "глагол" } }], example: "I will be able to help you." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Öz dilinizdə nə demək istəyirsiniz?", ru: "Что вы хотите сказать?" } },
        { kind: "examples", items: [
            { en: "I must go.", az: "Getməliyəm (mütləq).", ru: "Я должен идти (обязательно)." },
            { en: "I have to work tomorrow.", az: "Sabah işləməliyəm (şərait belədir).", ru: "Мне завтра надо работать." },
            { en: "I gotta go.", az: "Getməliyəm (danışıq dilində).", ru: "Мне надо идти (разговорное)." },
            { en: "You should see a doctor.", az: "Həkimə getməlisən (məsləhət).", ru: "Тебе стоит сходить к врачу." },
            { en: "I can swim.", az: "Üzə bilirəm.", ru: "Я умею плавать." },
            { en: "I could swim when I was five.", az: "Beş yaşımda üzə bilirdim.", ru: "Я умел плавать в пять лет." },
            { en: "I was able to finish.", az: "Bitirə bildim.", ru: "Я смог закончить." },
            { en: "I will be able to help.", az: "Kömək edə biləcəyəm.", ru: "Я смогу помочь." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Fel", ru: "Глагол" }, { az: "+", ru: "+" }, { az: "?", ru: "?" }, { az: "−", ru: "−" }], rows: [["should", "He should buy it.", "Should he buy it?", "He shouldn't buy it."], ["can / could", "I can · I could", "Can you? · Could you?", "I can't · I couldn't"], ["be able to (present / past)", "I am able to · I was able to", "Are you able to? · Were you able to?", "I'm not able to · I wasn't able to"], ["be able to (future)", "I will be able to", "Will you be able to?", "I won't be able to"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "The boy you told me about has to buy a ticket.", az: "Danışdığın oğlan bilet almalıdır.", ru: "Мальчик, о котором ты говорил, должен купить билет." },
            { en: "Should he buy it?", az: "O, almalıdır?", ru: "Ему стоит это купить?" },
            { en: "You mustn't smoke here.", az: "Burada siqaret çəkmək olmaz.", ru: "Здесь нельзя курить." },
            { en: "We don't have to hurry.", az: "Tələsməyimizə ehtiyac yoxdur.", ru: "Нам не нужно спешить." },
            { en: "Can you help me?", az: "Mənə kömək edə bilərsən?", ru: "Можешь мне помочь?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I must to go.", right: "I must go.", why: { az: "Modal feldən sonra to işlənmir.", ru: "После модального нет to." } }, { wrong: "I will can help.", right: "I will be able to help.", why: { az: "Gələcəkdə will be able to işlənir.", ru: "В будущем will be able to." } }, { wrong: "He cans swim.", right: "He can swim.", why: { az: "Modal felə -s artırılmır.", ru: "К модальному не добавляют -s." } }, { wrong: "Do I should go?", right: "Should I go?", why: { az: "Sualda modal fel əvvələ keçir.", ru: "В вопросе модальный идёт первым." } }] },
      ],
    },
  ],
  recap: [
    { az: "Must / have to / gotta / should + fel = etməliyəm.", ru: "Must / have to / gotta / should + глагол = должен / надо." },
    { az: "Can = bacarıram, could = bacarırdım, will be able to = bacaracağam.", ru: "Can = могу, could = мог, will be able to = смогу." },
    { az: "Modal feldən sonra fel əsas formada olur, to olmadan.", ru: "После модального — начальная форма без to." },
  ],
};
