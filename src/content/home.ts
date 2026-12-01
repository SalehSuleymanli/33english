/** Landing-page copy in the three interface languages. English examples stay English. */
import type { Lang } from "@/lib/i18n";

type T = {
  kicker: string; h1: string; lead: string; start: string; method: string; noAccount: (n: number) => string;
  framesH: string; framesLead: string; day: string; readMethod: string;
  frameNames: Record<string, string>;
  dayH: string; dayLead: string; flow: [string, string][];
  outH: string; out: string[]; notH: string; notP: string;
  stickH: string; stick: [string, string][];
  ctaH: string; ctaP: string; ctaB: string;
};

export const HOME: Record<Lang, T> = {
  en: {
    kicker: "33 days. Six frames. Real English.",
    h1: "Six frames build almost every English sentence.",
    lead: "33English teaches you to construct sentences instead of memorizing rules. Learn six core frames, then change them — negative, question, past, future, perfect — in 33 short daily lessons.",
    start: "Start Day 1 free", method: "How the method works",
    noAccount: (n) => `No account needed to start. The first ${n} days are free.`,
    framesH: "The six frames",
    framesLead: "Each frame answers one kind of question. Learn the frame once, and you can say it in any time, as a statement, a negative or a question. Each frame has its own color, everywhere in the app.",
    day: "Day", readMethod: "Read the full method",
    frameNames: { existence: "Existence", states: "States", actions: "Actions", modals: "Modals", possession: "Possession", passive: "Passive" },
    dayH: "One frame at a time, twenty minutes a day",
    dayLead: "Every lesson follows the same rhythm, so you always know what comes next — and every day connects to the frames you already know.",
    flow: [
      ["See the frame", "A short explanation and a color-coded diagram of the structure."],
      ["Build it", "Assemble sentences step by step, then transform them: negative, question, past, future."],
      ["Practise", "Fill gaps, order words, correct mistakes, listen and speak — with instant explanations."],
      ["Use it", "Read a real conversation that uses the day's structure, and save the phrases you need."],
      ["Check it", "A short review. Anything you miss comes back later in your review queue."],
    ],
    outH: "What you can do after 33 days",
    out: [
      "Build and change sentences in all six frames, in past, present and future.",
      "Ask any question — and understand the answer.",
      "Use perfect, continuous and passive forms with confidence.",
      "Connect ideas: if, although, who, which, because, so.",
      "Handle everyday conversations: introductions, travel, food, work.",
    ],
    notH: "What we don't promise",
    notP: "Nobody becomes fluent in 33 days, and we won't tell you otherwise. What you get is a solid, usable structure for English — and a record of skills you have actually shown, not a guess. Fluency comes from using it; the course gets you ready to.",
    stickH: "Built so it stays with you",
    stick: [
      ["Review that adapts to you", "Mistakes return the same day. Things you know come back less often — every 1, 2, 4, 8, then 16 days."],
      ["Your own phrasebook", "Save words and expressions from any lesson. They join your review automatically."],
      ["Listening and speaking", "Hear every example read aloud. Practice speaking and see which words were recognized."],
      ["Miss a day? Carry on.", "Your progress never resets. Streaks are optional, and you can turn them off."],
    ],
    ctaH: "Start with There is / There are.", ctaP: "Day 1 takes about 20–30 minutes. No account needed.", ctaB: "Start Day 1",
  },
  az: {
    kicker: "33 gün. Altı çərçivə. Real ingilis dili.",
    h1: "Altı çərçivə demək olar ki, hər ingilis cümləsini qurur.",
    lead: "33English qaydaları əzbərlətmir — cümlə qurmağı öyrədir. Altı əsas çərçivəni öyrənin, sonra onları dəyişin: inkar, sual, keçmiş, gələcək, perfect — 33 qısa gündəlik dərsdə.",
    start: "1-ci günə pulsuz başla", method: "Metod necə işləyir",
    noAccount: (n) => `Başlamaq üçün hesab lazım deyil. İlk ${n} gün pulsuzdur.`,
    framesH: "Altı çərçivə",
    framesLead: "Hər çərçivə bir sual növünə cavab verir. Çərçivəni bir dəfə öyrənin — sonra onu istənilən zamanda, təsdiq, inkar və ya sual kimi deyə bilərsiniz. Hər çərçivənin tətbiqdə öz rəngi var.",
    day: "Gün", readMethod: "Metod haqqında ətraflı",
    frameNames: { existence: "Varlıq", states: "Vəziyyət", actions: "Hərəkət", modals: "Modal fellər", possession: "Sahiblik", passive: "Məchul növ" },
    dayH: "Gündə bir çərçivə, 20–30 dəqiqə",
    dayLead: "Hər dərs eyni ritmlə gedir, ona görə növbəti addımı həmişə bilirsiniz — və hər gün artıq bildiyiniz çərçivələrə bağlanır.",
    flow: [
      ["Çərçivəni gör", "Qısa izah və quruluşun rəngli sxemi — ana dilinizdə."],
      ["Qur", "Cümləni addım-addım yığın, sonra dəyişin: inkar, sual, keçmiş, gələcək."],
      ["Məşq et", "Boşluq doldurun, sözləri düzün, səhvləri düzəldin, dinləyin və danışın — dərhal izahla."],
      ["İstifadə et", "Günün quruluşu ilə real dialoq oxuyun və lazım olan ifadələri saxlayın."],
      ["Yoxla", "Qısa təkrar. Səhv etdikləriniz sonra təkrar növbənizə qayıdır."],
    ],
    outH: "33 gündən sonra nə edə biləcəksiniz",
    out: [
      "Altı çərçivənin hamısında keçmiş, indiki və gələcək zamanda cümlə qurub dəyişmək.",
      "İstənilən sualı vermək — və cavabı başa düşmək.",
      "Perfect, continuous və passive formalarından inamla istifadə etmək.",
      "Fikirləri bağlamaq: if, although, who, which, because, so.",
      "Gündəlik söhbətlərin öhdəsindən gəlmək: tanışlıq, səyahət, yemək, iş.",
    ],
    notH: "Nəyi vəd etmirik",
    notP: "Heç kim 33 gündə səlis danışmır və biz bunun əksini deməyəcəyik. Əldə etdiyiniz şey ingilis dili üçün möhkəm, işlək quruluşdur — və təxmin yox, real göstərdiyiniz bacarıqların qeydi. Səlislik istifadədən gəlir; kurs sizi buna hazırlayır.",
    stickH: "Yadda qalsın deyə qurulub",
    stick: [
      ["Sizə uyğunlaşan təkrar", "Səhvlər elə həmin gün qayıdır. Bildikləriniz daha seyrək gəlir — 1, 2, 4, 8, sonra 16 gündən bir."],
      ["Öz ifadə lüğətiniz", "İstənilən dərsdən söz və ifadələri saxlayın. Onlar avtomatik təkrara düşür."],
      ["Dinləmə və danışıq", "Hər nümunəni səsli eşidin. Danışın və hansı sözlərin tanındığını görün."],
      ["Bir gün buraxdınız? Davam edin.", "İrəliləyişiniz heç vaxt sıfırlanmır. Seriyalar isteğe bağlıdır, söndürə bilərsiniz."],
    ],
    ctaH: "There is / There are ilə başlayın.", ctaP: "1-ci gün təxminən 20–30 dəqiqə çəkir. Hesab lazım deyil.", ctaB: "1-ci günə başla",
  },
  ru: {
    kicker: "33 дня. Шесть рамок. Настоящий английский.",
    h1: "Шесть рамок строят почти любое английское предложение.",
    lead: "33English не заставляет зубрить правила — учит строить предложения. Освойте шесть основных рамок и меняйте их: отрицание, вопрос, прошлое, будущее, perfect — за 33 коротких ежедневных урока.",
    start: "Начать 1-й день бесплатно", method: "Как работает метод",
    noAccount: (n) => `Чтобы начать, аккаунт не нужен. Первые ${n} дней бесплатны.`,
    framesH: "Шесть рамок",
    framesLead: "Каждая рамка отвечает на один тип вопроса. Выучите рамку один раз — и сможете сказать это в любом времени, утверждением, отрицанием или вопросом. У каждой рамки свой цвет во всём приложении.",
    day: "День", readMethod: "Подробнее о методе",
    frameNames: { existence: "Наличие", states: "Состояние", actions: "Действие", modals: "Модальные глаголы", possession: "Обладание", passive: "Пассив" },
    dayH: "Одна рамка в день, 20–30 минут",
    dayLead: "Каждый урок идёт в одном ритме, поэтому вы всегда знаете, что дальше, — и каждый день опирается на рамки, которые вы уже знаете.",
    flow: [
      ["Увидеть рамку", "Короткое объяснение и цветная схема структуры — на вашем языке."],
      ["Построить", "Собирайте предложения шаг за шагом, затем меняйте: отрицание, вопрос, прошлое, будущее."],
      ["Потренироваться", "Заполняйте пропуски, расставляйте слова, исправляйте ошибки, слушайте и говорите — с мгновенными объяснениями."],
      ["Применить", "Прочитайте живой диалог со структурой дня и сохраните нужные фразы."],
      ["Проверить", "Короткое повторение. Всё, в чём ошиблись, вернётся позже в очередь повторения."],
    ],
    outH: "Что вы сможете через 33 дня",
    out: [
      "Строить и менять предложения во всех шести рамках — в прошлом, настоящем и будущем.",
      "Задавать любой вопрос — и понимать ответ.",
      "Уверенно использовать perfect, continuous и passive.",
      "Связывать мысли: if, although, who, which, because, so.",
      "Справляться с повседневными разговорами: знакомство, поездки, еда, работа.",
    ],
    notH: "Чего мы не обещаем",
    notP: "За 33 дня никто не начинает говорить свободно, и мы не скажем обратного. Вы получите прочную рабочую структуру английского — и запись навыков, которые вы реально показали, а не догадку. Беглость приходит с практикой; курс готовит вас к ней.",
    stickH: "Чтобы запомнилось надолго",
    stick: [
      ["Повторение под вас", "Ошибки возвращаются в тот же день. То, что вы знаете, — реже: через 1, 2, 4, 8, потом 16 дней."],
      ["Свой разговорник", "Сохраняйте слова и выражения из любого урока. Они сами попадают в повторение."],
      ["Аудирование и говорение", "Слушайте каждый пример вслух. Говорите и смотрите, какие слова распознаны."],
      ["Пропустили день? Продолжайте.", "Прогресс никогда не сбрасывается. Серии необязательны, их можно выключить."],
    ],
    ctaH: "Начните с There is / There are.", ctaP: "1-й день занимает около 20–30 минут. Аккаунт не нужен.", ctaB: "Начать 1-й день",
  },
};
