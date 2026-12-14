import type { Teach } from "./types";

export const TEACH_03: Teach = {
  day: 3,
  summary: { az: "Hərəkətlərdən necə danışırıq. Hərəkət ümumiyyətlə, adətən baş verirsə, sadə forma işlənir (I play). Elə o anda davam edirsə, to be + fel-ing (I am playing). Hər ikisi indiki, keçmiş və gələcək zamanda olur.", ru: "Как говорить о действиях. Если действие бывает вообще, обычно → простая форма (I play). Если идёт прямо сейчас → to be + глагол-ing (I am playing). Обе — в настоящем, прошедшем и будущем." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Bütün dərsi bir cədvəl izah edir: edirəm, hazırda edirəm, etdim, edirdim, edəcəyəm, edirəm olacağam. Demək istədiyinizi cədvəldə tapın, ingiliscəsi yanında yazılıb.", ru: "Весь урок объясняет одна таблица: делаю, делаю сейчас, сделал, делал, сделаю, буду делать (в процессе). Найдите, что вы хотите сказать — английский рядом." } },
        { kind: "tip", text: { az: "İndiki sadə zamanda he / she / it ilə felə -s artırılır: he plays. Did, do, does-dan sonra fel əsas formada qalır: Did you play?", ru: "С he / she / it в настоящем простом к глаголу добавляется -s: he plays. После did, do, does глагол остаётся в начальной форме: Did you play?" } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + VERB (adətən)", ru: "S + VERB (обычно)" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "play", role: "verb", note: { az: "nə edir (adətən)", ru: "что делает (обычно)" } }, { text: "football", role: "object", note: { az: "nəyi", ru: "что" } }], example: "I play football every Sunday." },
        { kind: "formula", label: { az: "S + AM / IS / ARE + VERB-ING (hazırda)", ru: "S + AM / IS / ARE + VERB-ING (сейчас)" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "am", role: "be", note: { az: "hazırda", ru: "сейчас" } }, { text: "playing", role: "verb", note: { az: "fel + ing", ru: "глагол + ing" } }, { text: "football", role: "object", note: { az: "nəyi", ru: "что" } }], example: "I am playing football now." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Bu cədvəli yadda saxlayın, bütün dərs bundan ibarətdir:", ru: "Запомните эту таблицу — в ней весь урок:" } },
        { kind: "examples", items: [
            { en: "I do", az: "Mən edirəm (adətən)", ru: "Я делаю (обычно)" },
            { en: "I am doing", az: "Mən hazırda edirəm", ru: "Я делаю сейчас" },
            { en: "I did", az: "Mən etdim", ru: "Я сделал" },
            { en: "I was doing", az: "Mən edirdim (o vaxt)", ru: "Я делал (в тот момент)" },
            { en: "I will do", az: "Mən edəcəyəm", ru: "Я сделаю" },
            { en: "I will be doing", az: "Mən (o vaxt) edirəm olacağam", ru: "Я буду делать (в процессе)" },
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
            { en: "The boy you told me about was playing outside.", az: "Danışdığın oğlan çöldə oynayırdı.", ru: "Мальчик, о котором ты говорил, играл на улице." },
            { en: "Tomorrow at nine Tofig will be working.", az: "Sabah saat doqquzda Tofiq işdə olacaq (işləyəcək).", ru: "Завтра в девять Тофиг будет работать." },
            { en: "Do you play football?", az: "Futbol oynayırsan?", ru: "Ты играешь в футбол?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "He play football.", right: "He plays football.", why: { az: "He / she / it ilə fel -s qəbul edir.", ru: "He / she / it → -s." } }, { wrong: "Did you played?", right: "Did you play?", why: { az: "Did-dən sonra fel əsas formada olur.", ru: "После did — начальная форма." } }, { wrong: "I am play now.", right: "I am playing now.", why: { az: "Hazırda baş verirsə: fel + ing.", ru: "Сейчас → глагол + ing." } }, { wrong: "I playing football.", right: "I am playing football.", why: { az: "-ing-dən əvvəl am / is / are lazımdır.", ru: "Перед -ing нужен am / is / are." } }] },
      ],
    },
  ],
  recap: [
    { az: "Adətən: I do; hazırda: I am doing.", ru: "Обычно → I do; сейчас → I am doing." },
    { az: "Etdim: I did; edirdim: I was doing.", ru: "Сделал → I did; делал (в процессе) → I was doing." },
    { az: "Edəcəyəm: I will do; (o vaxt) edirəm olacağam: I will be doing.", ru: "Сделаю → I will do; буду делать → I will be doing." },
  ],
};
