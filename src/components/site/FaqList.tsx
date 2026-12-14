"use client";
import { FREE_DAYS } from "@/content/curriculum";
import { useLang } from "@/lib/i18n/useLang";
import type { Lang } from "@/lib/i18n";

type QA = Record<Lang, [string, string]>;

const FAQ: QA[] = [
  {
    en: [
      "Will I speak English after 33 days?",
      "That is exactly what 33English is built for: getting you to speak as soon as possible. In 33 days you learn to build sentences in all six structures, ask and answer questions, connect your ideas and talk about everyday topics. From there, every conversation makes you more fluent.",
    ],
    az: [
      "33 gündən sonra ingiliscə danışa biləcəyəm?",
      "33English məhz bunun üçün yaradılıb: sizi mümkün qədər tez danışdırmaq. 33 gündə altı strukturun hamısı ilə cümlə qurmağı, sual verib cavab almağı, fikirlərinizi bir-birinə bağlamağı və gündəlik mövzularda danışmağı öyrənirsiniz. Bundan sonra hər yeni söhbət sizi daha sərbəst edəcək.",
    ],
    ru: [
      "Заговорю ли я по-английски через 33 дня?",
      "Именно для этого и создан 33English: чтобы вы заговорили как можно скорее. За 33 дня вы научитесь строить предложения во всех шести структурах, задавать вопросы и отвечать, связывать мысли и говорить на повседневные темы. Дальше каждый разговор будет делать вашу речь свободнее.",
    ],
  },
  {
    en: [
      "What level do I need?",
      "33English is for adults from beginner to intermediate. If you can read simple English, you can start. Beginners start at Day 1. If you already know the basics, the placement check suggests a later starting day.",
    ],
    az: [
      "Hansı səviyyədən başlamaq olar?",
      "33English sıfırdan orta səviyyəyə qədər olan böyüklər üçündür. Sadə ingiliscə mətni oxuya bilirsinizsə, başlaya bilərsiniz. Yeni başlayanlar 1-ci gündən başlayır. Əsasları artıq bilirsinizsə, səviyyə yoxlaması sizə uyğun başlanğıc günü təklif edəcək.",
    ],
    ru: [
      "Какой нужен уровень?",
      "33English рассчитан на взрослых — от начального до среднего уровня. Если вы можете читать простой английский текст, можно начинать. Новички начинают с 1-го дня. Если основы вы уже знаете, проверка уровня подскажет, с какого дня начать.",
    ],
  },
  {
    en: ["Is the placement check an official level test?", "No. It's a quick estimate that suggests where to start. It is not a CEFR or IELTS assessment."],
    az: ["Səviyyə yoxlaması rəsmi testdir?", "Xeyr. Bu, haradan başlamağınızı təklif edən qısa yoxlamadır. CEFR və ya IELTS qiymətləndirməsi deyil."],
    ru: ["Проверка уровня — официальный тест?", "Нет. Это быстрая оценка, которая подсказывает, с чего начать. Это не экзамен CEFR или IELTS."],
  },
  {
    en: [
      "Do I need an account?",
      "No. You can start right away, and your progress is saved on this device. Create a free account to keep your progress safe and use it on other devices.",
    ],
    az: [
      "Hesab yaratmaq lazımdır?",
      "Xeyr. Dərhal başlaya bilərsiniz, irəliləyişiniz bu cihazda saxlanılır. Pulsuz hesab yaratsanız, irəliləyişiniz itməyəcək və onu başqa cihazlarda da davam etdirə biləcəksiniz.",
    ],
    ru: [
      "Нужен ли аккаунт?",
      "Нет. Можно начать сразу — прогресс сохранится на этом устройстве. Создайте бесплатный аккаунт, чтобы не потерять прогресс и заниматься с других устройств.",
    ],
  },
  {
    en: [
      "What happens if I miss a day?",
      "Nothing bad. Your progress never resets, and the course waits for you. Streaks are optional — you can turn them off in settings.",
    ],
    az: [
      "Bir gün buraxsam, nə olar?",
      "Heç nə. İrəliləyişiniz sıfırlanmır, kurs sizi gözləyir. Ardıcıl günlər sayğacı istəyə bağlıdır, onu parametrlərdə söndürə bilərsiniz.",
    ],
    ru: [
      "Что будет, если пропустить день?",
      "Ничего страшного. Прогресс не сбрасывается, курс вас подождёт. Серии необязательны — их можно отключить в настройках.",
    ],
  },
  {
    en: [
      "How does review work?",
      "Anything you get wrong comes back the same day. Things you get right come back after 1, 2, 4, 8 and then 16 days. It's a simple, well-known system (Leitner boxes).",
    ],
    az: [
      "Təkrar necə işləyir?",
      "Səhv cavab verdiyiniz suallar həmin gün yenidən gəlir. Düz cavab verdikləriniz isə 1, 2, 4, 8, sonra 16 gündən bir qayıdır. Bu, sadə və tanınmış Leitner sistemidir.",
    ],
    ru: [
      "Как работает повторение?",
      "Всё, в чём вы ошиблись, возвращается в тот же день. То, что вы ответили правильно, возвращается через 1, 2, 4, 8 и затем 16 дней. Это простая и известная система (коробки Лейтнера).",
    ],
  },
  {
    en: [
      "Can it check my pronunciation?",
      "In browsers that support speech recognition, you can say a sentence and see which words were recognized. It's a great way to practise, though it isn't a detailed pronunciation score.",
    ],
    az: [
      "Tələffüzümü yoxlaya bilir?",
      "Səs tanımanı dəstəkləyən brauzerlərdə cümləni deyirsiniz və hansı sözlərin düzgün tanındığını görürsünüz. Bu, məşq üçün çox faydalıdır, amma ətraflı tələffüz qiyməti vermir.",
    ],
    ru: [
      "Можно ли проверить произношение?",
      "В браузерах с распознаванием речи вы произносите предложение и видите, какие слова распознаны. Это отличная практика, хотя и не подробная оценка произношения.",
    ],
  },
  {
    en: [
      "What's free?",
      `Days 1–${FREE_DAYS}, the Sentence Lab with all six structures, placement, review, your word collection and progress tracking. Premium unlocks the rest of the course.`,
    ],
    az: [
      "Nə pulsuzdur?",
      `1–${FREE_DAYS}-ci günlər, altı strukturun hamısı ilə Cümlə laboratoriyası, səviyyə yoxlaması, təkrar, söz kolleksiyanız və irəliləyişin izlənməsi. Premium kursun qalan hissəsini açır.`,
    ],
    ru: [
      "Что бесплатно?",
      `Дни 1–${FREE_DAYS}, Лаборатория предложений со всеми шестью структурами, проверка уровня, повторение, ваша коллекция слов и отслеживание прогресса. Premium открывает остальной курс.`,
    ],
  },
  {
    en: ["Does Premium renew automatically?", "No. The monthly plan gives 30 days of access and doesn't renew. Lifetime is paid once."],
    az: ["Premium avtomatik yenilənir?", "Xeyr. Aylıq plan 30 günlük giriş verir və avtomatik yenilənmir. Ömürlük plan isə bir dəfə ödənilir."],
    ru: ["Premium продлевается автоматически?", "Нет. Месячный план даёт доступ на 30 дней и не продлевается. Пожизненный оплачивается один раз."],
  },
  {
    en: [
      "Is it British or American English?",
      "Lessons use American spelling, and we point out British differences where they matter. The answer checker accepts both spellings (color / colour).",
    ],
    az: [
      "Britaniya, yoxsa Amerika ingiliscəsi?",
      "Dərslərdə Amerika yazılışı işlənir, vacib yerlərdə Britaniya variantı da göstərilir. Cavab yoxlayan sistem hər iki yazılışı qəbul edir (color / colour).",
    ],
    ru: [
      "Британский или американский английский?",
      "В уроках американское написание, а где важно — указаны британские отличия. Проверка ответов принимает оба варианта (color / colour).",
    ],
  },
];

export function FaqList() {
  const lang = useLang();
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="divide-y divide-line border-y border-line">
        {FAQ.map((x) => {
          const [q, a] = x[lang];
          return (
            <details key={x.en[0]} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-lg font-bold">
                {q}
                <span aria-hidden className="text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 text-ink-2">{a}</p>
            </details>
          );
        })}
      </div>
    </div>
  );
}
