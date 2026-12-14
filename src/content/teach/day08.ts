import type { Teach } from "./types";

export const TEACH_08: Teach = {
  day: 8,
  summary: { az: "İnsanı və ya əşyanı təsvir edən hissəni necə qoşuruq: who, whom, which, that. «Danışan oğlan» = the boy who talks; «haqqında danışdığın oğlan» = the boy (whom) you told me about.", ru: "Как присоединить описание к человеку или предмету: who, whom, which, that. «Мальчик, который говорит» = the boy who talks; «мальчик, о котором ты говорил» = the boy (whom) you told me about." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Who / whom insanlar üçün, which / that əşyalar üçün işlənir. İkinci hissədəki hərəkəti bu insanın özü edirsə, who / which lazımdır. Hərəkəti başqası edirsə, whom / that işlənir, danışıqda isə çox vaxt buraxılır.", ru: "Who / whom — для людей, which / that — для предметов. Если действие во второй части выполняет сам этот человек (он подлежащее) → who / which. Если действие делает кто-то другой, а он — дополнение → whom / that, в разговоре часто опускается." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "İSİM + WHO / WHICH + FEL", ru: "СУЩ. + WHO / WHICH + ГЛАГОЛ" }, parts: [{ text: "The boy", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "who", role: "connector", note: { az: "hərəkəti özü edir", ru: "сам выполняет действие" } }, { text: "talks", role: "verb", note: { az: "nə edir", ru: "что делает" } }, { text: "is my friend", role: "complement", note: { az: "cümlənin qalanı", ru: "остальная часть" } }], example: "The boy who talks is my friend." },
        { kind: "formula", label: { az: "İSİM + (WHOM / THAT) + BAŞQA ŞƏXS + FEL", ru: "СУЩ. + (WHOM / THAT) + ДРУГОЙ + ГЛАГОЛ" }, parts: [{ text: "The phone", role: "subject", note: { az: "nə", ru: "что" } }, { text: "(that)", role: "connector", note: { az: "buraxıla bilər", ru: "можно опустить" } }, { text: "you told me about", role: "verb", note: { az: "hərəkəti siz edirsiniz", ru: "действие делаешь ты" } }, { text: "is red", role: "complement", note: { az: "qalanı", ru: "остальное" } }], example: "The phone (that) you told me about is red." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Hərəkəti kim edir? Hansı sözü seçəcəyinizi bu sual göstərir:", ru: "Кто делает? Этот вопрос подскажет, какое слово выбрать:" } },
        { kind: "examples", items: [
            { en: "The boy who talks is my friend.", az: "Danışan oğlan dostumdur.", ru: "Мальчик, который говорит, — мой друг." },
            { en: "The boy (whom) you told me about is my friend.", az: "Haqqında danışdığın oğlan dostumdur.", ru: "Мальчик, о котором ты говорил, — мой друг." },
            { en: "The phone which is on the table is red.", az: "Stolun üstündəki telefon qırmızıdır.", ru: "Телефон, который на столе, красный." },
            { en: "The phone (that) you told me about is red.", az: "Haqqında danışdığın telefon qırmızıdır.", ru: "Телефон, о котором ты говорил, красный." },
            { en: "The woman who lives next door is a doctor.", az: "Qonşuda yaşayan qadın həkimdir.", ru: "Женщина, которая живёт по соседству, — врач." },
            { en: "The film (that) we watched was boring.", az: "İzlədiyimiz film darıxdırıcı idi.", ru: "Фильм, который мы смотрели, был скучным." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Kim / nə", ru: "Кто / что" }, { az: "Hərəkəti özü edir", ru: "Сам делает" }, { az: "Hərəkəti başqası edir", ru: "Делает другой" }], rows: [["person", "who", "whom / that / —"], ["thing", "which / that", "which / that / —"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I know a man who speaks five languages.", az: "Beş dildə danışan bir adam tanıyıram.", ru: "Я знаю человека, который говорит на пяти языках." },
            { en: "This is the book I bought yesterday.", az: "Bu, dünən aldığım kitabdır.", ru: "Это книга, которую я купил вчера." },
            { en: "The girl who won the prize is my sister.", az: "Mükafatı qazanan qız bacımdır.", ru: "Девочка, которая выиграла приз, — моя сестра." },
            { en: "The car that he drives is old.", az: "Onun sürdüyü maşın köhnədir.", ru: "Машина, на которой он ездит, старая." },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "The man which called you…", right: "The man who called you…", why: { az: "İnsan üçün who.", ru: "Человек → who." } }, { wrong: "The boy who you saw him…", right: "The boy who you saw…", why: { az: "Him artıqdır.", ru: "Him лишнее." } }, { wrong: "The phone who is on the table…", right: "The phone which is on the table…", why: { az: "Əşya üçün which / that.", ru: "Предмет → which / that." } }] },
      ],
    },
  ],
  recap: [
    { az: "İnsan üçün who / whom, əşya üçün which / that.", ru: "Человек → who / whom, предмет → which / that." },
    { az: "Hərəkəti özü edirsə: who / which.", ru: "Если действие делает сам → who / which." },
    { az: "Hərəkəti başqası edirsə: whom / that və ya heç nə.", ru: "Если действие делает другой → whom / that или ничего." },
  ],
};
