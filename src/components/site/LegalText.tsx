"use client";
import { useLang } from "@/lib/i18n/useLang";
import type { Lang } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";

type Section = { h: string; p?: string; ul?: string[] };
const E = BRAND.supportEmail;
const N = BRAND.name;

const PRIVACY: Record<Lang, Section[]> = {
  az: [
    {
      h: "Hansı məlumatları toplayırıq",
      ul: [
        "Hesab məlumatları: email ünvanınız və əlavə etsəniz, adınız.",
        "Öyrənmə məlumatları: başladığınız və bitirdiyiniz dərslər, tapşırıqlara verdiyiniz cavablar, təkrar cədvəliniz, saxladığınız sözlər və əlfəcinlər, gündəlik hədəf kimi parametrlər.",
        "Ödəniş məlumatları: planınız və onun statusu. Bu məlumatı ödəniş xidmətindən alırıq. Kartınızın tam məlumatlarını heç vaxt görmürük və saxlamırıq.",
        "Mükafatlar və oyunlar: XP, səviyyə, ardıcıl günlər, nişanlar, keçdiyiniz danışıq mövzuları və oyun nəticələri.",
        "Sinif məlumatları: sinfə qoşulsanız, müəlliminiz irəliləyişinizi, ev tapşırıqlarınızı, davamiyyətinizi və ödəniş qeydlərinizi görür.",
      ],
    },
    { h: "Hesab olmadan", p: `${N}-dən hesabsız istifadə etsəniz, irəliləyişiniz yalnız bu cihazdakı brauzerinizdə saxlanılır və bizə göndərilmir.` },
    {
      h: "Səs funksiyaları",
      p: `Dinləmə zamanı cihazınızın daxili səsləri işlənir. Danışıq məşqi brauzerinizin nitq tanıma funksiyası ilə işləyir. Brauzerdən asılı olaraq səs brauzer şirkəti (məsələn, Google və ya Apple) tərəfindən onların məxfilik qaydaları əsasında emal oluna bilər. ${N} səsinizi yükləmir və saxlamır. Danışıq məşqində özünüzü yazsanız, səs yazısı brauzerinizdə qalır və səhifədən çıxanda silinir.`,
    },
    {
      h: "Məlumatlardan necə istifadə edirik",
      p: "Kursun işləməsi, irəliləyişinizin saxlanması və cihazlar arasında sinxronlaşdırılması, təkrarların planlaşdırılması, statistikanızın göstərilməsi, ödənişlərin idarə olunması və müraciətlərinizə cavab vermək üçün. Məlumatlarınızı satmırıq.",
    },
    {
      h: "Xidmət təminatçıları",
      p: "Hesablar və məlumatların saxlanması üçün Supabase, saytın işləməsi üçün hostinq xidməti, ödənişlər üçün Epoint (epoint.az) istifadə olunur. Onlar məlumatları bizim adımızdan emal edir.",
    },
    {
      h: "Hüquqlarınız",
      p: `Parametrlərinizi istənilən vaxt görə və dəyişə, öyrənmə məlumatlarınızı parametrlər səhifəsindən silə bilərsiniz. Hesabınızı tamamilə silmək üçün ${E} ünvanına yazın.`,
    },
    { h: "Əlaqə", p: E },
  ],
  ru: [
    {
      h: "Какие данные мы собираем",
      ul: [
        "Данные аккаунта: ваш email и, если вы его укажете, имя.",
        "Учебные данные: начатые и пройденные уроки, ваши ответы, график повторения, сохранённые слова и закладки, настройки, например дневная цель.",
        "Данные об оплате: ваш план и его статус от платёжного провайдера. Полные данные карты мы никогда не видим и не храним.",
        "Награды и игры: XP, уровень, серия, значки, пройденные темы для говорения и результаты игр.",
        "Данные класса: если вы вступите в класс, учитель видит ваш прогресс, домашние задания, посещаемость и отметки об оплате.",
      ],
    },
    { h: "Без аккаунта", p: `Если вы пользуетесь ${N} без входа, прогресс хранится только в браузере на этом устройстве и нам не отправляется.` },
    {
      h: "Голосовые функции",
      p: `Озвучка использует встроенные голоса устройства. Практика речи работает через распознавание речи в браузере; в зависимости от браузера звук может обрабатываться его разработчиком (например, Google или Apple) по их правилам. ${N} не загружает и не хранит ваш голос. Если вы записываете себя, запись остаётся в браузере и удаляется, когда вы уходите со страницы.`,
    },
    {
      h: "Как мы используем данные",
      p: "Чтобы курс работал, прогресс сохранялся и синхронизировался, повторения планировались, статистика показывалась, оплата обрабатывалась, а на обращения можно было ответить. Мы не продаём ваши данные.",
    },
    {
      h: "Поставщики услуг",
      p: "Supabase — аккаунты и хранение данных, хостинг — работа сайта, Epoint (epoint.az) — платежи. Они обрабатывают данные от нашего имени.",
    },
    {
      h: "Ваши права",
      p: `Вы можете в любое время менять настройки и удалить учебные данные на странице настроек. Чтобы полностью удалить аккаунт, напишите на ${E}.`,
    },
    { h: "Контакты", p: E },
  ],
  en: [
    {
      h: "What we collect",
      ul: [
        "Account details: your email address and, if you add one, a display name.",
        "Learning data: lessons started and completed, your answers to exercises, review schedule, saved words and bookmarks, and settings such as your daily goal.",
        "Payment data: your plan and its status, received from our payment provider. We never see or store your full card details.",
        "Rewards and games: your XP, level, streak, badges, completed speaking topics and game results.",
        "Class data: if you join a class, your teacher sees your progress, homework, attendance and payment notes.",
      ],
    },
    { h: "Without an account", p: `If you use ${N} without signing in, your progress is stored only in your browser on this device. It is not sent to us.` },
    {
      h: "Speech features",
      p: `Listening uses your device's built-in voices. Speaking practice uses your browser's speech recognition; depending on your browser, the audio may be processed by the browser maker (for example Google or Apple) under their privacy terms. ${N} does not upload or store your voice. If you record yourself, the recording stays in your browser and disappears when you leave the page.`,
    },
    {
      h: "How we use your data",
      p: "To run the course, save and sync your progress, schedule reviews, show your statistics, handle payments and answer support requests. We do not sell your data.",
    },
    {
      h: "Service providers",
      p: "We use Supabase for accounts and data storage, a hosting provider to run the website, and Epoint (epoint.az) to process payments. They process data on our behalf.",
    },
    {
      h: "Your rights",
      p: `You can view and change your settings at any time, and delete your learning data from the settings page. To delete your account entirely, email ${E}.`,
    },
    { h: "Contact", p: E },
  ],
};

const TERMS: Record<Lang, Section[]> = {
  az: [
    {
      h: "Xidmət",
      p: `${N} onlayn ingilis dili dərsləri və məşqləri təqdim edir. Məzmunun dəqiq olması üçün çalışırıq. Nəticə hər kəsin öz səyindən asılıdır.`,
    },
    { h: "Hesabınız", p: "Giriş məlumatlarınızı qoruyun. Hesabınızda baş verən fəaliyyətə görə siz cavabdehsiniz." },
    {
      h: "Ödənişlər",
      p: "Aylıq plan 30 günlük giriş verir və avtomatik yenilənmir. Ömürlük plan bir dəfə ödənilir. Ödənişlər Epoint vasitəsilə qəbul olunur. Geri qaytarma qaydaları «Geri qaytarma» səhifəsində yazılıb.",
    },
    {
      h: "İstifadə qaydaları",
      p: "Kursun məzmununu kopyalamaq və satmaq, xidmətin işinə müdaxilə etmək və başqalarının məlumatlarına giriş əldə etməyə çalışmaq qadağandır.",
    },
    { h: "Məzmun", p: `Kursun məzmunu və 33English metodu ${N}-ə və onun təsisçisinə məxsusdur. Ondan şəxsi öyrənmə üçün istifadə edə bilərsiniz.` },
    { h: "Dəyişikliklər", p: "Bu şərtləri yeniləyə bilərik. Əhəmiyyətli dəyişiklik olsa, qüvvəyə minməzdən əvvəl sizə xəbər verəcəyik." },
    { h: "Əlaqə", p: E },
  ],
  ru: [
    {
      h: "Сервис",
      p: `${N} предоставляет онлайн-уроки и практику английского языка. Мы стараемся, чтобы материалы были точными. Результат зависит от ваших собственных усилий.`,
    },
    { h: "Ваш аккаунт", p: "Берегите данные для входа. Вы отвечаете за действия в своём аккаунте." },
    {
      h: "Оплата",
      p: "Месячный план даёт доступ на 30 дней и не продлевается автоматически. Пожизненный оплачивается один раз. Платежи принимаются через Epoint. Правила возврата описаны на странице «Возврат».",
    },
    { h: "Правила использования", p: "Запрещено копировать и перепродавать материалы курса, мешать работе сервиса и пытаться получить доступ к чужим данным." },
    { h: "Материалы", p: `Материалы курса и метод 33English принадлежат ${N} и его основателю. Вы можете использовать их для собственного обучения.` },
    { h: "Изменения", p: "Мы можем обновлять эти условия. О значительных изменениях сообщим заранее." },
    { h: "Контакты", p: E },
  ],
  en: [
    { h: "The service", p: `${N} provides online English lessons and practice. We work to keep the content accurate. Results depend on your own effort.` },
    { h: "Your account", p: "Keep your login details safe. You are responsible for activity on your account." },
    {
      h: "Payments",
      p: "The monthly plan gives 30 days of access and does not renew automatically. Lifetime is paid once. Payments are processed by Epoint. Refunds are covered on the Refund policy page.",
    },
    { h: "Acceptable use", p: "Don't copy or resell the course content, interfere with the service, or try to access other people's data." },
    { h: "Content", p: `The course content and the 33English method belong to ${N} and its founder. You may use them for your own learning.` },
    { h: "Changes", p: "We may update these terms. If changes are significant, we will tell you before they take effect." },
    { h: "Contact", p: E },
  ],
};

const PHONE = "+994 55 656 87 98";
const OWNER = { az: "Fərdi sahibkar Saleh Süleymanlı", ru: "Индивидуальный предприниматель Салех Сулейманлы", en: "Sole proprietor Saleh Suleymanli" };
const VOEN = "1004376982";

const ABOUT: Record<Lang, Section[]> = {
  az: [
    {
      h: "33English nədir",
      p: "33English ingilis dilində cümlə qurmağı 33 gündə öyrədən onlayn platformadır. Metod altı əsas struktura əsaslanır: qaydaları əzbərləmək əvəzinə, istənilən cümləni bu strukturlarla qurmağı öyrənirsiniz.",
    },
    {
      h: "Nə təklif edirik",
      ul: [
        "33 günlük interaktiv kurs: izahlar, tapşırıqlar, dinləmə və danışıq məşqləri.",
        "Vaxtaşırı təkrar sistemi, söz kolleksiyası, oyunlar və irəliləyişin izlənməsi.",
        "Müəllimlər üçün siniflər: ev tapşırıqları, davamiyyət və valideyn hesabatları.",
        "Fərdi və qrup şəklində canlı dərslər.",
      ],
    },
    { h: "Kim üçündür", p: "Sıfırdan orta səviyyəyə qədər ingilis dilini öyrənən böyüklər üçün. Dərslər Azərbaycan, rus və ingilis dillərində izah olunur." },
    { h: "Haqqımızda", p: `33English ${OWNER.az} tərəfindən yaradılıb və idarə olunur (VÖEN ${VOEN}, Bakı, Azərbaycan).` },
  ],
  ru: [
    {
      h: "Что такое 33English",
      p: "33English — онлайн-платформа, которая за 33 дня учит строить предложения на английском. Метод основан на шести базовых структурах: вместо заучивания правил вы учитесь строить любое предложение с их помощью.",
    },
    {
      h: "Что мы предлагаем",
      ul: [
        "33-дневный интерактивный курс: объяснения, упражнения, аудирование и практика речи.",
        "Интервальное повторение, коллекция слов, игры и отслеживание прогресса.",
        "Классы для учителей: домашние задания, посещаемость и отчёты для родителей.",
        "Индивидуальные и групповые живые уроки.",
      ],
    },
    { h: "Для кого", p: "Для взрослых, изучающих английский с нуля до среднего уровня. Объяснения на азербайджанском, русском и английском." },
    { h: "О нас", p: `33English создан и управляется: ${OWNER.ru} (VÖEN ${VOEN}, Баку, Азербайджан).` },
  ],
  en: [
    {
      h: "What 33English is",
      p: "33English is an online platform that teaches you to build English sentences in 33 days. The method is based on six core structures: instead of memorising rules, you learn to build any sentence with them.",
    },
    {
      h: "What we offer",
      ul: [
        "A 33-day interactive course: explanations, exercises, listening and speaking practice.",
        "Spaced review, a word collection, games and progress tracking.",
        "Classes for teachers: homework, attendance and parent reports.",
        "Live one-to-one and group lessons.",
      ],
    },
    { h: "Who it's for", p: "Adults learning English from beginner to intermediate level. Explanations are in Azerbaijani, Russian and English." },
    { h: "About us", p: `33English is created and run by ${OWNER.en} (VÖEN ${VOEN}, Baku, Azerbaijan).` },
  ],
};

const CONTACT: Record<Lang, Section[]> = {
  az: [
    {
      h: "Bizimlə əlaqə",
      ul: [`Email: ${E}`, `Telefon və WhatsApp: ${PHONE}`, "Ünvan: Bakı, Azərbaycan", "Cavab vaxtı: iş günləri 10:00–19:00, adətən 24 saat ərzində."],
    },
    { h: "Rekvizitlər", ul: [OWNER.az, `VÖEN: ${VOEN}`] },
    { h: "Ödəniş və hesab məsələləri", p: "Ödəniş, giriş və ya hesabla bağlı sualınız varsa, emailinizi və ödəniş tarixini yazın, tez yoxlayaq." },
  ],
  ru: [
    {
      h: "Связаться с нами",
      ul: [`Email: ${E}`, `Телефон и WhatsApp: ${PHONE}`, "Адрес: Баку, Азербайджан", "Время ответа: будни 10:00–19:00, обычно в течение 24 часов."],
    },
    { h: "Реквизиты", ul: [OWNER.ru, `VÖEN: ${VOEN}`] },
    { h: "Оплата и аккаунт", p: "Если вопрос об оплате, входе или аккаунте — укажите свой email и дату оплаты, чтобы мы быстро проверили." },
  ],
  en: [
    {
      h: "Get in touch",
      ul: [`Email: ${E}`, `Phone and WhatsApp: ${PHONE}`, "Address: Baku, Azerbaijan", "Reply time: weekdays 10:00–19:00, usually within 24 hours."],
    },
    { h: "Business details", ul: [OWNER.en, `VÖEN: ${VOEN}`] },
    {
      h: "Payments and accounts",
      p: "For questions about a payment, signing in or your account, include your email and the payment date so we can check quickly.",
    },
  ],
};

const REFUND: Record<Lang, Section[]> = {
  az: [
    { h: "Nə alırsınız", p: "Premium rəqəmsal xidmətdir: ödənişdən dərhal sonra kursun bütün 33 günü hesabınızda açılır. Fiziki məhsul göndərilmir." },
    {
      h: "Geri qaytarma",
      p: "Rəqəmsal məzmun ödənişdən dərhal sonra açıldığı üçün alınmış planlar üzrə pul geri qaytarılmır. Almadan əvvəl ilk 7 günü pulsuz sınaya bilərsiniz.",
    },
    {
      h: "Texniki xətalar",
      p: `Ödəniş iki dəfə tutulubsa və ya pul tutulub, amma Premium açılmayıbsa, ${E} ünvanına hesabınızın emailini və ödəniş tarixini yazın. Yoxlayıb ya Premium-u açacağıq, ya da artıq tutulan məbləği 5 iş günü ərzində kartınıza qaytaracağıq.`,
    },
    { h: "Avtomatik ödəniş yoxdur", p: "Aylıq plan 30 gün üçündür və avtomatik yenilənmir, kartınızdan özbaşına heç nə tutulmur." },
  ],
  ru: [
    { h: "Что вы покупаете", p: "Premium — цифровая услуга: сразу после оплаты в аккаунте открываются все 33 дня курса. Физические товары не отправляются." },
    {
      h: "Возврат",
      p: "Цифровой контент открывается сразу после оплаты, поэтому деньги за купленные планы не возвращаются. До покупки первые 7 дней можно попробовать бесплатно.",
    },
    {
      h: "Технические ошибки",
      p: `Если оплата списалась дважды или деньги списаны, а Premium не открылся, напишите на ${E} с email аккаунта и датой оплаты. Мы проверим и либо откроем Premium, либо вернём лишнюю сумму на карту в течение 5 рабочих дней.`,
    },
    { h: "Без автоплатежей", p: "Месячный план действует 30 дней и не продлевается автоматически, с карты ничего не списывается без вашего ведома." },
  ],
  en: [
    {
      h: "What you buy",
      p: "Premium is a digital service: all 33 days of the course unlock in your account right after payment. Nothing physical is shipped.",
    },
    {
      h: "Refunds",
      p: "Because the digital content unlocks immediately after payment, purchased plans are not refundable. You can try the first 7 days free before you buy.",
    },
    {
      h: "Technical errors",
      p: `If you were charged twice, or charged but Premium didn't unlock, email ${E} with your account email and the payment date. We'll check and either unlock Premium or refund the extra charge to your card within 5 business days.`,
    },
    { h: "No automatic charges", p: "The monthly plan lasts 30 days and doesn't renew; nothing is charged to your card without you." },
  ],
};

const TITLE = {
  about: { az: "Haqqımızda", ru: "О нас", en: "About us" },
  contact: { az: "Əlaqə", ru: "Контакты", en: "Contact" },
  refund: { az: "Geri qaytarma qaydaları", ru: "Правила возврата", en: "Refund policy" },
  privacy: { az: "Məxfilik siyasəti", ru: "Политика конфиденциальности", en: "Privacy policy" },
  terms: { az: "İstifadə şərtləri", ru: "Условия использования", en: "Terms of service" },
};

const DOCS = { privacy: PRIVACY, terms: TERMS, about: ABOUT, contact: CONTACT, refund: REFUND };

export function LegalText({ doc }: { doc: keyof typeof DOCS }) {
  const lang = useLang();
  const body = DOCS[doc][lang];
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 md:pt-16">
        <h1 className="max-w-3xl text-[2.4rem] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[3rem]">{TITLE[doc][lang]}</h1>
      </div>
      <article className="mx-auto max-w-3xl px-4 text-ink-2 sm:px-6 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {body.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p && <p>{s.p}</p>}
            {s.ul && (
              <ul>
                {s.ul.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </>
  );
}
