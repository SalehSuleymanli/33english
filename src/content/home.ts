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
    kicker: "33 days. Six structures. Real English.",
    h1: "Master six core structures — speak English sooner.",
    lead: "33English teaches you to construct sentences instead of memorizing rules. Learn six core structures, then change them — negative, question, past, future, perfect — in 33 short daily lessons.",
    start: "Start Day 1 free", method: "How the method works",
    noAccount: (n) => `No account needed to start. The first ${n} days are free.`,
    framesH: "The six structures",
    framesLead: "Each structure answers one kind of question. Learn the structure once, and you can say it in any time, as a statement, a negative or a question. Each structure has its own color, everywhere in the app.",
    day: "Day", readMethod: "Read the full method",
    frameNames: { existence: "Existence", states: "States", actions: "Actions", modals: "Modals", possession: "Possession", passive: "Passive" },
    dayH: "One structure at a time, twenty minutes a day",
    dayLead: "Every lesson follows the same rhythm, so you always know what comes next — and every day connects to the structures you already know.",
    flow: [
      ["See the structure", "A short explanation and a color-coded diagram of the structure."],
      ["Build it", "Assemble sentences step by step, then transform them: negative, question, past, future."],
      ["Practise", "Fill gaps, order words, correct mistakes, listen and speak — with instant explanations."],
      ["Use it", "Read a real conversation that uses the day's structure, and save the phrases you need."],
      ["Check it", "A short review. Anything you miss comes back later in your review queue."],
    ],
    outH: "What you can do after 33 days",
    out: [
      "Build and change sentences in all six structures, in past, present and future.",
      "Ask any question — and understand the answer.",
      "Use perfect, continuous and passive forms with confidence.",
      "Connect ideas: if, although, who, which, because, so.",
      "Handle everyday conversations: introductions, travel, food, work.",
    ],
    notH: "What we don't promise",
    notP: "33 days won't make you perfectly fluent — fluency comes from constant use, not from studying alone. The course teaches you the structures; using them is up to you 😊",
    stickH: "What you learn stays with you",
    stick: [
      ["Review that adapts to you", "Mistakes return the same day. Things you know come back less often — every 1, 2, 4, 8, then 16 days."],
      ["Your own phrasebook", "Save words and expressions from any lesson. They join your review automatically."],
      ["Listening and speaking", "Hear every example read aloud. Practice speaking and see which words were recognized."],
      ["Miss a day? Carry on.", "Your progress never resets. Streaks are optional, and you can turn them off."],
    ],
    ctaH: "Start with There is / There are.", ctaP: "Day 1 takes about 20–30 minutes. No account needed.", ctaB: "Start Day 1",
  },
  az: {
    kicker: "33 gün. Altı struktur. Real ingilis dili.",
    h1: "Altı əsas strukturu mənimsəyin — ingiliscə daha qısa zamanda danışın.",
    lead: "33English qaydaları əzbərlətmir, cümlə qurmağı öyrədir. Əvvəlcə altı əsas strukturu öyrənirsiniz, sonra onlardan inkar, sual, keçmiş və gələcək zaman cümlələri düzəltməyi. Hamısı 33 qısa gündəlik dərs vasitəsilə.",
    start: "1-ci günə pulsuz başla", method: "Metod necə işləyir",
    noAccount: (n) => `Başlamaq üçün hesab lazım deyil. İlk ${n} gün pulsuzdur.`,
    framesH: "Altı struktur",
    framesLead: "Hər struktur bir sual növünə cavab verir. Strukturu bir dəfə öyrəndikdən sonra onu istənilən zamanda işlədə, təsdiq, inkar və ya sual cümləsinə çevirə bilərsiniz. Tətbiqdə hər strukturun öz rəngi var.",
    day: "Gün", readMethod: "Metod haqqında ətraflı",
    frameNames: { existence: "Varlıq", states: "Vəziyyət", actions: "Hərəkət", modals: "Modal fellər", possession: "Sahiblik", passive: "Məchul növ" },
    dayH: "Gündə bir struktur, 20–30 dəqiqə",
    dayLead: "Bütün dərslər eyni ardıcıllıqla qurulub, ona görə növbəti addımın nə olacağını həmişə bilirsiniz. Hər yeni gün əvvəl öyrəndiklərinizin üzərinə gəlir.",
    flow: [
      ["Strukturu tanı", "Ana dilinizdə qısa izah və strukturun rəngli sxemi."],
      ["Cümlə qur", "Cümləni addım-addım yığın, sonra onu inkara, suala, keçmiş və gələcək zamana çevirin."],
      ["Məşq et", "Boşluqları doldurun, sözləri sıraya düzün, səhvləri düzəldin, dinləyin və danışın. Hər cavabın izahını dərhal görürsünüz."],
      ["İşlət", "Günün strukturu ilə qurulmuş real dialoqu oxuyun və lazım olan ifadələri yadda saxlayın."],
      ["Yoxla", "Qısa təkrar. Səhv etdiyiniz suallar sonra yenidən qarşınıza çıxır."],
    ],
    outH: "33 gündən sonra nə edə biləcəksiniz",
    out: [
      "Altı strukturun hamısı ilə keçmiş, indiki və gələcək zamanda cümlə qurmaq.",
      "İstənilən sualı vermək və cavabı başa düşmək.",
      "Perfect, continuous və passive formalarını inamla işlətmək.",
      "Fikirləri bağlamaq: if, although, who, which, because, so.",
      "Gündəlik mövzularda danışmaq: tanışlıq, səyahət, yemək, iş.",
    ],
    notH: "Nəyi vəd etmirik",
    notP: "33 gün sizi mükəmməl danışıq səviyyəsinə çatdırmır, çünki səlislik öyrənmə prosesində yox, daimi istifadədə formalaşır. Təlim sizə strukturları öyrədir — onlardan istifadə isə sizdən asılıdır 😊",
    stickH: "Öyrəndikləriniz unudulmur",
    stick: [
      ["Sizə uyğun təkrar", "Səhv etdiyiniz suallar həmin gün yenidən gəlir. Bildikləriniz isə getdikcə seyrəkləşir: 1, 2, 4, 8, sonra 16 gündən bir."],
      ["Şəxsi lüğətiniz", "İstənilən dərsdən söz və ifadələri yadda saxlayın. Onlar avtomatik olaraq təkrara əlavə olunur."],
      ["Dinləmə və danışıq", "Hər nümunəni səsli dinləyin. Özünüz danışın və hansı sözlərin düzgün tanındığını görün."],
      ["Bir gün buraxdınız? Problem deyil.", "İrəliləyişiniz heç vaxt sıfırlanmır. Ardıcıl günlər sayğacı istəyə bağlıdır, onu söndürə bilərsiniz."],
    ],
    ctaH: "İlk dərs: There is / There are.", ctaP: "1-ci gün təxminən 20–30 dəqiqə çəkir. Hesab lazım deyil.", ctaB: "1-ci günə başla",
  },
  ru: {
    kicker: "33 дня. Шесть структур. Настоящий английский.",
    h1: "Освойте шесть основных структур — заговорите по-английски быстрее.",
    lead: "33English не заставляет зубрить правила — учит строить предложения. Освойте шесть основных структур и меняйте их: отрицание, вопрос, прошлое, будущее, perfect — за 33 коротких ежедневных урока.",
    start: "Начать 1-й день бесплатно", method: "Как работает метод",
    noAccount: (n) => `Чтобы начать, аккаунт не нужен. Первые ${n} дней бесплатны.`,
    framesH: "Шесть структур",
    framesLead: "Каждая структура отвечает на один тип вопроса. Выучите структуру один раз — и сможете сказать это в любом времени, утверждением, отрицанием или вопросом. У каждой структуры свой цвет во всём приложении.",
    day: "День", readMethod: "Подробнее о методе",
    frameNames: { existence: "Наличие", states: "Состояние", actions: "Действие", modals: "Модальные глаголы", possession: "Обладание", passive: "Пассив" },
    dayH: "Одна структура в день, 20–30 минут",
    dayLead: "Каждый урок идёт в одном ритме, поэтому вы всегда знаете, что дальше, — и каждый день опирается на структуры, которые вы уже знаете.",
    flow: [
      ["Увидеть структуру", "Короткое объяснение и цветная схема структуры — на вашем языке."],
      ["Построить", "Собирайте предложения шаг за шагом, затем меняйте: отрицание, вопрос, прошлое, будущее."],
      ["Потренироваться", "Заполняйте пропуски, расставляйте слова, исправляйте ошибки, слушайте и говорите — с мгновенными объяснениями."],
      ["Применить", "Прочитайте живой диалог со структурой дня и сохраните нужные фразы."],
      ["Проверить", "Короткое повторение. Всё, в чём ошиблись, вернётся позже в очередь повторения."],
    ],
    outH: "Что вы сможете через 33 дня",
    out: [
      "Строить и менять предложения во всех шести структурах — в прошлом, настоящем и будущем.",
      "Задавать любой вопрос — и понимать ответ.",
      "Уверенно использовать perfect, continuous и passive.",
      "Связывать мысли: if, although, who, which, because, so.",
      "Справляться с повседневными разговорами: знакомство, поездки, еда, работа.",
    ],
    notH: "Чего мы не обещаем",
    notP: "33 дня не сделают вашу речь идеально беглой — беглость появляется от постоянной практики, а не от учёбы. Курс учит вас структурам, а пользоваться ими — уже ваша задача 😊",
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
