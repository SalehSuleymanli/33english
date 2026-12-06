"use client";
import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { useGameProgress, useRewards } from "@/lib/rewards/client";
import { STAGES, WORLDS } from "@/content/quest";
import { CAPS } from "@/lib/game/rewards";
import { EnemyArt, HeroArt } from "@/components/game/Creatures";
import { useLearner } from "@/lib/learner/store";
import type { HeroId } from "@/content/quest";
import { WorldMap } from "@/components/game/WorldMap";
import { DRILL_IDS } from "@/lib/game/drills";
import { DRILL_TEXT, DRILL_UI } from "@/content/l10n/drills";
import { useDrillStats } from "@/lib/game/drillStats";
import { useLang, useT } from "@/lib/i18n/useLang";

const G = {
  empKick: {
    en: "Live · 4 players · World conquest",
    az: "Canlı · 4 oyunçu · Dünya fəthi",
    ru: "Онлайн · 4 игрока · Завоевание мира",
  },
  empBody: {
    en: "Win English questions to claim land, attack your rivals and storm their capitals.",
    az: "İngilis dili suallarını qazanın, torpaq tutun, rəqiblərə hücum edin və paytaxtlarını alın.",
    ru: "Отвечайте на вопросы по английскому, захватывайте земли, атакуйте соперников и берите их столицы.",
  },
  empGo: { en: "Go to war", az: "Döyüşə başla", ru: "В бой" },
  questKick: {
    en: "Adventure · Battle",
    az: "Macəra · Döyüş",
    ru: "Приключение · Битва",
  },
  questBody: {
    en: "Lead your animal hero through four worlds. Correct answers attack; mistakes let the Muddles strike back.",
    az: "Qəhrəmanınızı dörd dünyadan keçirin. Düzgün cavab hücumdur; səhv etsəniz, Muddle-lar geri vurur.",
    ru: "Проведите героя через четыре мира. Верный ответ — атака; ошибка — и Маддлы бьют в ответ.",
  },
  stages: { en: "stages", az: "mərhələ", ru: "этапов" },
  next: { en: "Next", az: "Növbəti", ru: "Дальше" },
  questDone: {
    en: "Quest complete!",
    az: "Macəra bitdi!",
    ru: "Квест пройден!",
  },
  play: { en: "Play", az: "Oyna", ru: "Играть" },
  cwKick: {
    en: "Puzzle · Vocabulary",
    az: "Bulmaca · Söz ehtiyatı",
    ru: "Головоломка · Словарь",
  },
  cwBody: {
    en: "Definitions, synonyms and sentences with a gap. Three levels, new puzzles every time.",
    az: "Təriflər, sinonimlər və boşluqlu cümlələr. Üç səviyyə, hər dəfə yeni bulmaca.",
    ru: "Определения, синонимы и предложения с пропуском. Три уровня, каждый раз новая головоломка.",
  },
  solved: { en: "solved", az: "həll edilib", ru: "решено" },
  fair: {
    en: (cap: number, today?: number) =>
      `Fair play: games can earn up to ${cap} XP a day${today != null ? ` (${today} XP earned today across everything)` : ""}. Lessons and speaking practice always earn XP — they're the heart of the method.`,
    az: (cap: number, today?: number) =>
      `Ədalətli oyun: oyunlardan gündə ən çox ${cap} XP qazanmaq olar${today != null ? ` (bu gün ümumilikdə ${today} XP)` : ""}. Dərslər və danışıq məşqi həmişə XP verir — metodun əsası onlardır.`,
    ru: (cap: number, today?: number) =>
      `Честная игра: за игры можно получить до ${cap} XP в день${today != null ? ` (сегодня всего ${today} XP)` : ""}. Уроки и разговорная практика всегда приносят XP — это основа метода.`,
  },
} as const;

// a mid-war snapshot for the card: each region's owner (-1 = free)
const WAR_PREVIEW = [0, 0, -1, 1, 1, 2, 2, 2, 2, 1, -1, 3, 3, 3, 3, -1];

export function GamesView() {
  const gp = useGameProgress();
  const { snapshot } = useRewards();
  const { state } = useLearner();
  const lang = useLang();
  const t = useT();
  const { stats } = useDrillStats();
  const hero = (state.profile.avatar ?? "fox") as HeroId;
  const nextStage = STAGES.find((s) => !gp.cleared.has(s.id));
  const worldNow = WORLDS.find((w) => w.id === (nextStage?.world ?? 4))!;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.02em]">{t("nav.games")}</h1>
        <p className="mt-1 text-ink-2">{t("games.lead")}</p>
      </div>

      <Link
        href="/play/conquest"
        className="group relative block overflow-hidden rounded-[1.75rem] border border-line text-white shadow-lift transition-transform hover:-translate-y-1"
        style={{
          background: "linear-gradient(160deg, #0f1d3d, #2a1a4a 60%, #5a1e3a)",
        }}
      >
        <div className="relative p-6 pb-2 sm:p-8 sm:pb-2">
          <p className="text-xs font-black uppercase tracking-[0.16em] opacity-80">{G.empKick[lang]}</p>
          <h2 className="mt-1 text-[2rem] font-black leading-tight">
            <Tr>{"Word Empires"}</Tr>
          </h2>
          <p className="mt-1 max-w-md opacity-90">{G.empBody[lang]}</p>
          <span className="mt-4 inline-flex rounded-full bg-[#e84a5f] px-6 py-3 font-black text-white shadow-[0_5px_0_#9c2438] transition group-hover:-translate-y-0.5">
            ⚔️ {G.empGo[lang]}
          </span>
        </div>
        <div aria-hidden className="px-3 pb-3 opacity-90 sm:px-5 sm:pb-5">
          <WorldMap owner={WAR_PREVIEW} towers={[3, 3, 3, 3]} />
        </div>
      </Link>

      <Link
        href="/play/quest"
        className="group relative block overflow-hidden rounded-[1.75rem] border border-line p-6 shadow-lift transition-transform hover:-translate-y-1 sm:p-8"
        style={{
          background: `linear-gradient(160deg, ${worldNow.sky[0]}, ${worldNow.sky[1]})`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-20"
          style={{
            background: worldNow.ground,
            borderRadius: "50% 50% 0 0 / 30px 30px 0 0",
          }}
        />
        <div className={`relative z-10 max-w-sm ${worldNow.id === 4 ? "text-white" : "text-[#1d2340]"}`}>
          <p className="text-xs font-black uppercase tracking-[0.16em] opacity-70">{G.questKick[lang]}</p>
          <h2 className="mt-1 text-[2rem] font-black leading-tight">
            <Tr>{"Word Quest"}</Tr>
          </h2>
          <p className="mt-1 opacity-85">{G.questBody[lang]}</p>
          <p className="mt-3 text-sm font-bold">
            {gp.cleared.size} / {STAGES.length} {G.stages[lang]} · {gp.totalStars} ★{" "}
            {nextStage ? `· ${G.next[lang]}: ${worldNow.name}` : `· ${G.questDone[lang]}`}
          </p>
          <span className="mt-4 inline-flex rounded-full bg-[#1d2340] px-6 py-3 font-black text-white transition group-hover:brightness-125">
            {G.play[lang]}
            <Tr>{": Word Quest"}</Tr>
          </span>
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-3 right-3 flex items-end sm:right-8">
          <HeroArt id={hero} size={120} className="anim-bob" mood="happy" />
          <EnemyArt art={nextStage?.enemies[0].art ?? "muddle"} size={100} className="-ml-3" />
        </div>
      </Link>

      <Link
        href="/play/crossword"
        className="structure-existence group relative block overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 shadow-lift transition-transform hover:-translate-y-1 sm:p-8"
      >
        <div aria-hidden className="absolute -right-6 -top-6 grid rotate-12 grid-cols-5 gap-1.5 opacity-90">
          {"WORDSCLUESPLAY·GRIDS".split("").map((ch, i) => (
            <span
              key={i}
              className={`grid size-10 place-items-center rounded-lg text-lg font-black ${ch === "·" ? "" : i % 3 === 0 ? "bg-f text-white dark:text-paper" : "bg-f-tint text-f"}`}
            >
              {ch === "·" ? "" : ch}
            </span>
          ))}
        </div>
        <div className="relative max-w-sm">
          <p className="text-f text-xs font-black uppercase tracking-[0.16em]">{G.cwKick[lang]}</p>
          <h2 className="mt-1 text-[2rem] font-black leading-tight">
            <Tr>{"Crossword"}</Tr>
          </h2>
          <p className="mt-1 text-ink-2">{G.cwBody[lang]}</p>
          <p className="mt-3 text-sm font-bold">
            {gp.crosswordCount} {G.solved[lang]}
          </p>
          <span className="bg-f mt-4 inline-flex rounded-full px-6 py-3 font-black text-white transition group-hover:brightness-110 dark:text-paper">
            {G.play[lang]}
            <Tr>{": Crossword"}</Tr>
          </span>
        </div>
      </Link>

      <section aria-labelledby="practice-games">
        <h2 id="practice-games" className="text-xl font-bold">
          {DRILL_UI.practiceGames[lang]}
        </h2>
        <p className="mt-0.5 text-sm text-ink-2">{DRILL_UI.practiceGamesBody[lang]}</p>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {DRILL_IDS.map((id) => {
            const d = DRILL_TEXT[id];
            const st = stats[id];
            return (
              <li key={id}>
                <Link
                  href={`/play/drill/${id}`}
                  className="flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-line-strong"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-2xl" aria-hidden>
                    {d.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{d.name[lang]}</span>
                    <span className="block text-sm text-ink-2">{d.short[lang]}</span>
                    <span className="mt-1 block text-xs font-bold text-muted">
                      {st ? `${DRILL_UI.best[lang]}: ${st.best}% · ${DRILL_UI.plays[lang]}: ${st.plays}` : DRILL_UI.never[lang]}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="text-sm text-muted">{G.fair[lang](CAPS.games, snapshot?.todayXp)}</p>
    </div>
  );
}
