import type { Teach } from "./types";

export const TEACH_01: Teach = {
  day: 1,
  summary: { az: "Bir yerdə nəyinsə olduğunu necə deyirik: «stolun üstündə telefon var» = There is a phone on the table. İndiki, keçmiş və gələcək zamanda, sual və inkar formasında.", ru: "Как сказать, что где-то что-то есть: «на столе есть телефон» = There is a phone on the table. В настоящем, прошедшем и будущем, с вопросом и отрицанием." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycan dilində «var», «var idi», «olacaq» dediyimiz yerdə ingiliscə there is / there was / there will be işlənir. Bir əşya üçün is / was, bir neçə əşya üçün are / were deyilir. Gələcəkdə isə həmişə will be.", ru: "Когда по-русски мы говорим «есть», «был / было», «будет», по-английски используем there is / there was / there will be. Один предмет → is / was, много → are / were, в будущем всегда will be." } },
        { kind: "tip", text: { az: "«Bunu etməyə ehtiyac yoxdur», «futbol oynamağa səbəb yoxdur»: there is no need to do, there is no reason to play. Yəni there is-dən sonra to + fel də gələ bilər.", ru: "«Нет необходимости делать», «нет причины играть» — there is no need to do, there is no reason to play. То есть после there is может идти to + глагол." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "THERE IS / ARE + ƏŞYA + YER / ZAMAN", ru: "THERE IS / ARE + ПРЕДМЕТ + МЕСТО / ВРЕМЯ" }, parts: [{ text: "There is", role: "there", note: { az: "var (bir əşya)", ru: "есть (один предмет)" } }, { text: "a phone", role: "object", note: { az: "nə var", ru: "что есть" } }, { text: "on the table", role: "place", note: { az: "harada", ru: "где" } }], example: "There is a phone on the table." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Solda Azərbaycan dilində, sağda ingiliscə:", ru: "Что вы хотите сказать — и как это звучит по-английски:" } },
        { kind: "examples", items: [
            { en: "There is a phone on the table.", az: "Stolun üstündə telefon var.", ru: "На столе есть телефон." },
            { en: "There are two cafés here.", az: "Burada iki kafe var.", ru: "Здесь есть два кафе." },
            { en: "There was a party yesterday.", az: "Dünən qonaqlıq var idi.", ru: "Вчера была вечеринка." },
            { en: "There were many people.", az: "Çoxlu adam var idi.", ru: "Было много людей." },
            { en: "There will be a test tomorrow.", az: "Sabah test olacaq.", ru: "Завтра будет тест." },
            { en: "Is there a bank near here?", az: "Yaxınlıqda bank var?", ru: "Здесь рядом есть банк?" },
            { en: "There isn't any milk.", az: "Süd yoxdur.", ru: "Молока нет." },
            { en: "There won't be a meeting.", az: "İclas olmayacaq.", ru: "Совещания не будет." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Zaman", ru: "Время" }, { az: "+", ru: "+" }, { az: "?", ru: "?" }, { az: "−", ru: "−" }], rows: [["Present", "There is / are", "Is / Are there…?", "There is / are not"], ["Past", "There was / were", "Was / Were there…?", "There was / were not"], ["Future", "There will be", "Will there be…?", "There will not be"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "There is no need to do this.", az: "Bunu etməyə ehtiyac yoxdur.", ru: "Этого не нужно делать." },
            { en: "There is no reason to play football.", az: "Futbol oynamağa səbəb yoxdur.", ru: "Нет причины играть в футбол." },
            { en: "There are flying cars at the airport.", az: "Hava limanında uçan maşınlar var.", ru: "В аэропорту есть летающие машины." },
            { en: "There is a gift for you.", az: "Sənin üçün hədiyyə var.", ru: "Для тебя есть подарок." },
            { en: "There is a ball to play with.", az: "Oynamaq üçün top var.", ru: "Есть мяч, чтобы поиграть." },
            { en: "There is the boy you told me about.", az: "Haqqında danışdığın oğlan budur.", ru: "Вон тот мальчик, о котором ты рассказывал." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "There is phone on the table.", right: "There is a phone on the table.", why: { az: "Sayılan bir əşyadan əvvəl a işlənir.", ru: "Перед одним предметом — a." } }, { wrong: "There is not reason to play.", right: "There is no reason to play.", why: { az: "İsimdən əvvəl inkar no ilə düzəlir.", ru: "Перед существительным отрицание = no." } }, { wrong: "There are a phone here.", right: "There is a phone here.", why: { az: "Bir əşya olduğu üçün is.", ru: "Один предмет → is." } }, { wrong: "Will be there a test?", right: "Will there be a test?", why: { az: "Sualda söz sırası: Will + there + be.", ru: "Вопрос: Will + there + be." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Var» → there is / are; «var idi» → there was / were; «olacaq» → there will be.", ru: "Есть → there is / are; был → there was / were; будет → there will be." },
    { az: "Sual: Is there…? Was there…? Will there be…?", ru: "Вопрос: Is there…? Was there…? Will there be…?" },
    { az: "Flying car = fel-ing + isim; for you = sənin üçün; to play = oynamaq üçün.", ru: "Flying car = глагол-ing + сущ.; for you = для тебя; to play = чтобы играть." },
  ],
};
