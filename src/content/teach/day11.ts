import type { Teach } from "./types";

export const TEACH_11: Teach = {
  day: 11,
  summary: { az: "Perfect zamanı qrammatika ilə yox, tərcümə ilə öyrənirik: «etmişəm» = have done, «etmişdim» = had done. Başqa qayda lazım deyil.", ru: "Perfect учим не через грамматику, а через перевод: «я сделал (уже)» = have done, «я сделал (ещё до того)» = had done." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycanca «etmişəm», «görmüşəm», «olmusan?» deyirsinizsə, ingiliscədə have / has + V3 işlənir. «Etmişdim» deyirsinizsə, had + V3. V3 felin üçüncü formasıdır: go → gone, eat → eaten, see → seen.", ru: "Если по-русски вы говорите «я уже сделал», «я видел (когда-нибудь)», «ты бывал?» → have / has + V3. «Я сделал до того» → had + V3. V3 — третья форма глагола: go → gone, eat → eaten, see → seen." } },
        { kind: "tip", text: { az: "Dünən, keçən il kimi konkret keçmiş vaxt göstərilirsə, «etmişəm» yox, «etdim» (I did) işlənir: I saw him yesterday.", ru: "Если есть точное время в прошлом (вчера, в прошлом году) — простое прошедшее (I did): I saw him yesterday." } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + HAVE / HAS + V3 = etmişəm", ru: "S + HAVE / HAS + V3" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "have", role: "aux", note: { az: "etmişəm / görmüşəm", ru: "уже / когда-нибудь" } }, { text: "seen", role: "verb", note: { az: "felin 3-cü forması", ru: "третья форма глагола" } }, { text: "this film", role: "object", note: { az: "nəyi", ru: "что" } }], example: "I have seen this film." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Bütün mövzu budur, tərcüməni tapın:", ru: "Вот и всё — найдите перевод:" } },
        { kind: "examples", items: [
            { en: "I have done it.", az: "Mən bunu etmişəm.", ru: "Я это сделал (уже)." },
            { en: "She has finished.", az: "O, bitirib.", ru: "Она закончила." },
            { en: "Have you done it?", az: "Bunu etmisən?", ru: "Ты это сделал?" },
            { en: "I haven't done it yet.", az: "Hələ etməmişəm.", ru: "Я ещё не сделал." },
            { en: "I had done it before he came.", az: "O gələnə qədər mən etmişdim.", ru: "Я сделал это до его прихода." },
            { en: "Have you ever been to India?", az: "Heç Hindistanda olmusan?", ru: "Ты когда-нибудь был в Индии?" },
            { en: "Have you ever eaten Tokyo pizza?", az: "Heç Tokio pizzası yemisən?", ru: "Ты когда-нибудь ел токийскую пиццу?" },
            { en: "This is the best phone I've ever seen in my life.", az: "Bu, həyatımda gördüyüm ən yaxşı telefondur.", ru: "Это лучший телефон, который я видел в жизни." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Söz", ru: "Слово" }, { az: "Tərcümə", ru: "Перевод" }, { az: "Nümunə", ru: "Пример" }], rows: [["already", "artıq / уже", "I have already done it."], ["yet", "hələ / ещё", "Have you done it yet? I haven't done it yet."], ["ever", "heç / когда-нибудь", "Have you ever been to Paris?"], ["never", "heç vaxt / никогда", "I have never seen snow."], ["since", "…-dan bəri / с", "I have lived here since 2020."], ["until", "…-a qədər / до", "I had worked until five."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "I have lost my keys.", az: "Açarlarımı itirmişəm.", ru: "Я потерял ключи." },
            { en: "We have lived here for ten years.", az: "On ildir burada yaşayırıq.", ru: "Мы живём здесь десять лет." },
            { en: "Has he called you?", az: "O, sənə zəng edib?", ru: "Он тебе звонил?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I have did it.", right: "I have done it.", why: { az: "Have-dan sonra V3: done.", ru: "После have — V3: done." } }, { wrong: "Have you ever went…?", right: "Have you ever been…?", why: { az: "Go → gone / been.", ru: "Go → gone / been." } }, { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: { az: "Dünən → etdim (did).", ru: "Вчера → простое прошедшее." } }, { wrong: "Have you done already?", right: "Have you already done it?", why: { az: "Already feldən əvvəl gəlir.", ru: "Already — перед глаголом." } }] },
      ],
    },
  ],
  recap: [
    { az: "Etmişəm → have / has done.", ru: "Сделал (уже, к этому моменту) → have / has done." },
    { az: "Etmişdim → had done.", ru: "Сделал (до того момента) → had done." },
    { az: "Already, yet, ever, since, until köməkçi sözlərdir.", ru: "Already, yet, ever, since, until — слова-помощники." },
  ],
};
