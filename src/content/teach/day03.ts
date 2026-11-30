import type { Teach } from "./types";

export const TEACH_03: Teach = {
  day: 3,
  summary: { az: "Hərəkət haqqında danışmaq. Hərəkət ümumiyyətlə, adətən olursa → sadə forma (I play). Elə o anda davam edirsə → to be + feil-ing (I am playing). Hər ikisi indiki, keçmiş və gələcəkdə.", ru: "Как говорить о действиях. Если действие бывает вообще, обычно → простая форма (I play). Если идёт прямо сейчас → to be + глагол-ing (I am playing). Обе — в настоящем, прошедшем и будущем." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Bütün dərsi bir cədvəl izah edir: edirəm, hazırda edirəm, etdim, edirdim, edəcəm, etməkdə olacam. Hansını demək istədiyini tap — ingiliscəsi yanındadır.", ru: "Весь урок объясняет одна таблица: делаю, делаю сейчас, сделал, делал, сделаю, буду делать (в процессе). Найдите, что вы хотите сказать — английский рядом." } },
        { kind: "tip", text: { az: "He / she / it ilə indiki sadə zamanda feilə -s artırılır: he plays. Did, do, does-dan sonra feil sadə formada qalır: Did you play?", ru: "С he / she / it в настоящем простом к глаголу добавляется -s: he plays. После did, do, does глагол остаётся в начальной форме: Did you play?" } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + VERB (adətən)", ru: "S + VERB (обычно)" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "play", role: "verb", note: { az: "nə edir (adətən)", ru: "что делает (обычно)" } }, { text: "football", role: "object", note: { az: "nəyi", ru: "что" } }], example: "I play football every Sunday." },
        { kind: "formula", label: { az: "S + AM / IS / ARE + VERB-ING (hazırda)", ru: "S + AM / IS / ARE + VERB-ING (сейчас)" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am", role: "be", note: { az: "hazırda", ru: "сейчас" } }, { text: "playing", role: "verb", note: { az: "feil + ing", ru: "глагол + ing" } }, { text: "football", role: "object", note: { az: "nəyi", ru: "что" } }], example: "I am playing football now." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Bu cədvəli yadda saxla — bütün dərs budur:", ru: "Запомните эту таблицу — в ней весь урок:" } },
        { kind: "examples", items: [
            { en: "I do", az: "Mən edirəm (adətən)", ru: "Я делаю (обычно)" },
            { en: "I am doing", az: "Mən hazırda edirəm", ru: "Я делаю сейчас" },
            { en: "I did", az: "Mən etdim", ru: "Я сделал" },
            { en: "I was doing", az: "Mən edirdim (o vaxt)", ru: "Я делал (в тот момент)" },
            { en: "I will do", az: "Mən edəcəm", ru: "Я сделаю" },
            { en: "I will be doing", az: "Mən etməkdə olacam", ru: "Я буду делать (в процессе)" },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Zaman", ru: "Время" }, { az: "Sadə", ru: "Простое" }, { az: "Davamedici", ru: "Длительное" }], rows: [["Present +", "I play · he plays", "I am playing"], ["Present ? −", "Do you play? · I don't play", "Are you playing? · I'm not playing"], ["Past +", "I played", "I was playing"], ["Past ? −", "Did you play? · I didn't play", "Were you playing? · I wasn't playing"], ["Future +", "I will play", "I will be playing"], ["Future ? −", "Will you play? · I won't play", "Will you be playing? · I won't be playing"]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "She works at a bank.", az: "O, bankda işləyir.", ru: "Она работает в банке." },
            { en: "He is working now.", az: "O, hazırda işləyir.", ru: "Он сейчас работает." },
            { en: "I watched a film yesterday.", az: "Dünən film izlədim.", ru: "Вчера я посмотрел фильм." },
            { en: "The boy you told me about was playing outside.", az: "Dediyin oğlan çöldə oynayırdı.", ru: "Мальчик, о котором ты говорил, играл на улице." },
            { en: "Tomorrow at nine Tofig will be working.", az: "Sabah saat doqquzda Tofiq işləməkdə olacaq.", ru: "Завтра в девять Тофиг будет работать." },
            { en: "Do you play football?", az: "Futbol oynayırsan?", ru: "Ты играешь в футбол?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tipik səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "He play football.", right: "He plays football.", why: { az: "He / she / it → -s.", ru: "He / she / it → -s." } }, { wrong: "Did you played?", right: "Did you play?", why: { az: "Did-dən sonra sadə forma.", ru: "После did — начальная форма." } }, { wrong: "I am play now.", right: "I am playing now.", why: { az: "Hazırda → feil + ing.", ru: "Сейчас → глагол + ing." } }, { wrong: "I playing football.", right: "I am playing football.", why: { az: "-ing-dən əvvəl am / is / are lazımdır.", ru: "Перед -ing нужен am / is / are." } }] },
      ],
    },
  ],
  recap: [
    { az: "Adətən → I do; hazırda → I am doing.", ru: "Обычно → I do; сейчас → I am doing." },
    { az: "Etdim → I did; edirdim → I was doing.", ru: "Сделал → I did; делал (в процессе) → I was doing." },
    { az: "Edəcəm → I will do; etməkdə olacam → I will be doing.", ru: "Сделаю → I will do; буду делать → I will be doing." },
  ],
};
