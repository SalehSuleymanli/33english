import type { Teach } from "./types";

export const TEACH_20: Teach = {
  day: 20,
  summary: { az: "Used to keçmişdə vərdiş olan, indi olmayan şeyi bildirir: «əvvəllər tennis oynayırdım» = I used to play tennis.", ru: "Used to — то, что было привычкой в прошлом, а сейчас нет: «раньше я играл в теннис» = I used to play tennis." },
  sections: [
    {
      id: "goal",
      title: { az: "1. Məqsəd", ru: "1. Цель" },
      blocks: [
        { kind: "p", text: { az: "Azərbaycanca «əvvəllər …-ırdım» deyəndə ingiliscə used to + fel işlənir. Sual və inkarda did gəlir, used sözünün «d»-si düşür: Did you use to…? I didn't use to…", ru: "Когда по-русски «раньше делал» → used to + глагол. В вопросе и отрицании — did, а в used пропадает «d»: Did you use to…? I didn't use to…" } },
      ],
    },
    {
      id: "formula",
      title: { az: "2. Formula", ru: "2. Формула" },
      blocks: [
        { kind: "formula", label: { az: "S + USED TO + VERB", ru: "S + USED TO + VERB" }, parts: [{ text: "I", role: "subject", note: { az: "kim", ru: "кто" } }, { text: "used to", role: "modal", note: { az: "əvvəllər", ru: "раньше" } }, { text: "play", role: "verb", note: { az: "oynayırdım", ru: "играл" } }, { text: "tennis", role: "object", note: { az: "nəyi", ru: "во что" } }], example: "I used to play tennis." },
      ],
    },
    {
      id: "translate",
      title: { az: "3. Tərcümə ilə öyrənək", ru: "3. Через перевод" },
      blocks: [
        { kind: "p", text: { az: "Tərcümələr:", ru: "Через перевод:" } },
        { kind: "examples", items: [
            { en: "I used to play tennis.", az: "Mən əvvəllər tennis oynayırdım.", ru: "Раньше я играл в теннис." },
            { en: "I used to speak Spanish.", az: "Mən əvvəllər ispanca danışırdım.", ru: "Раньше я говорил по-испански." },
            { en: "I used to have blonde hair.", az: "Mənim əvvəllər sarı saçlarım var idi.", ru: "Раньше у меня были светлые волосы." },
            { en: "Did you use to live here?", az: "Əvvəllər burada yaşayırdın?", ru: "Ты раньше жил здесь?" },
            { en: "I didn't use to like coffee.", az: "Əvvəllər qəhvəni sevmirdim.", ru: "Раньше я не любил кофе." },
            { en: "There used to be a cinema here.", az: "Burada əvvəllər kinoteatr var idi.", ru: "Здесь раньше был кинотеатр." },
          ] },
      ],
    },
    {
      id: "forms",
      title: { az: "4. Bütün formalar", ru: "4. Все формы" },
      blocks: [
        { kind: "table", head: [{ az: "Forma", ru: "Форма" }, { az: "Nümunə", ru: "Пример" }], rows: [["+", "I used to play."], ["?", "Did you use to play?"], ["−", "I didn't use to play."], ["there", "There used to be a park here."]] },
      ],
    },
    {
      id: "examples",
      title: { az: "5. Nümunələr", ru: "5. Примеры" },
      blocks: [
        { kind: "examples", items: [
            { en: "We used to go to the village every summer.", az: "Hər yay kəndə gedirdik.", ru: "Каждое лето мы ездили в деревню." },
            { en: "He used to smoke, but not anymore.", az: "Əvvəllər siqaret çəkirdi, indi yox.", ru: "Раньше он курил, а теперь нет." },
            { en: "I usually get up at seven.", az: "Adətən saat yeddidə oyanıram (indi).", ru: "Обычно я встаю в семь (сейчас)." },
            { en: "Where did you use to work?", az: "Əvvəllər harada işləyirdin?", ru: "Где ты раньше работал?" },
          ] },
      ],
    },
    {
      id: "mistakes",
      title: { az: "6. Tez-tez edilən səhvlər", ru: "6. Типичные ошибки" },
      blocks: [
        { kind: "mistakes", items: [{ wrong: "I use to play tennis (keçmiş).", right: "I used to play tennis.", why: { az: "Təsdiqdə used (d ilə).", ru: "В утверждении — used (с d)." } }, { wrong: "Did you used to work here?", right: "Did you use to work here?", why: { az: "Did-dən sonra use (d-siz).", ru: "После did — use (без d)." } }, { wrong: "I use to get up at 7 every day (indi).", right: "I usually get up at 7 every day.", why: { az: "İndiki vərdiş üçün usually.", ru: "Для настоящего — usually." } }] },
      ],
    },
  ],
  recap: [
    { az: "«Əvvəllər …-ırdım» → I used to + fel.", ru: "Раньше делал → I used to + глагол." },
    { az: "Sual / inkar: Did you use to…? I didn't use to…", ru: "Вопрос / отрицание: Did you use to…? I didn't use to…" },
    { az: "İndiki vərdiş → usually + present simple.", ru: "Привычка сейчас → usually + Present Simple." },
  ],
};
