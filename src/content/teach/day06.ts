import type { Teach } from "./types";

export const TEACH_06: Teach = {
  day: 6,
  summary: { az: "Başqasının nəsə etməsini istədiyinizi necə deyirsiniz: «Tofiqin mənimlə gəlməsini istəyirəm» = I want Tofig to come with me.", ru: "Как сказать, что вы хотите, чтобы кто-то что-то сделал: «я хочу, чтобы Тофиг пошёл со мной» = I want Tofig to come with me." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycan dilində «onun gəlməsini istəyirəm» deyirik. İngiliscədə «ki» (that) işlənmir, sadəcə şəxs + to + fel: I want him to come.", ru: "По-русски «хочу, чтобы он пришёл». По-английски никакого «that» — просто человек + to + глагол: I want him to come." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + VERB + ŞƏXS + TO + VERB", ru: "S + VERB + ЧЕЛОВЕК + TO + VERB" }, parts: [{ text: "I", role: "subject", note: { az: "kim istəyir", ru: "кто хочет" } }, { text: "want", role: "verb", note: { az: "istəyirəm", ru: "хочу" } }, { text: "Tofig", role: "object", note: { az: "kimin", ru: "кто должен" } }, { text: "to come", role: "verb", note: { az: "nə etməsini", ru: "что сделать" } }], example: "I want Tofig to come with me." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Öz dilinizdəki cümləni tapın:", ru: "Найдите свою фразу:" } },
        { kind: "examples", items: [
            { en: "I want Tofig to come with me.", az: "Tofiqin mənimlə gəlməsini istəyirəm.", ru: "Я хочу, чтобы Тофиг пошёл со мной." },
            { en: "I would like Tofig to come with me.", az: "Tofiqin mənimlə gəlməsini istərdim.", ru: "Я бы хотел, чтобы Тофиг пошёл со мной." },
            { en: "She asked me to help her.", az: "Ondan kömək etməyimi xahiş etdi.", ru: "Она попросила меня помочь ей." },
            { en: "Do you want me to call you?", az: "Sənə zəng etməyimi istəyirsən?", ru: "Хочешь, чтобы я тебе позвонил?" },
            { en: "He told us to wait.", az: "Bizə gözləməyi dedi.", ru: "Он сказал нам подождать." },
            { en: "My parents want me to study.", az: "Valideynlərim oxumağımı istəyir.", ru: "Родители хотят, чтобы я учился." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Fel", ru: "Глагол" }, { az: "Nümunə", ru: "Пример" }], rows: [["want", "I want you to come."], ["would like", "I'd like you to meet my sister."], ["ask", "She asked him to wait."], ["tell", "He told me to sit down."], ["need", "I need you to sign here."], ["expect", "They expect us to win."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I don't want you to worry.", az: "Narahat olmağını istəmirəm.", ru: "Я не хочу, чтобы ты волновался." },
            { en: "The teacher wants us to read this book.", az: "Müəllim bu kitabı oxumağımızı istəyir.", ru: "Учитель хочет, чтобы мы прочитали эту книгу." },
            { en: "Would you like me to help?", az: "Kömək etməyimi istərdin?", ru: "Хочешь, чтобы я помог?" },
            { en: "I need you to listen.", az: "Qulaq asmağın lazımdır.", ru: "Мне нужно, чтобы ты послушал." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I want that you come.", right: "I want you to come.", why: { az: "That işlənmir: şəxs + to + fel.", ru: "Без that: человек + to + глагол." } }, { wrong: "I want him come.", right: "I want him to come.", why: { az: "To-nu buraxmaq olmaz.", ru: "To нельзя пропускать." } }, { wrong: "She wants I help her.", right: "She wants me to help her.", why: { az: "Şəxs obyekt formasında olur: me, him, her.", ru: "Человек в форме дополнения: me, him, her." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Onun gəlməsini istəyirəm» → I want him to come.", ru: "Хочу, чтобы он пришёл → I want him to come." },
    { az: "Daha nəzakətli: I would like him to come.", ru: "Вежливее: I would like him to come." },
    { az: "Şəxs: me, you, him, her, us, them.", ru: "Человек: me, you, him, her, us, them." },
  ],
};
