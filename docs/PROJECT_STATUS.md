# Project status

## 30 November 2026 — Day N = syllabus topic N (course rebuild v3)

Approved by the founder in the plan doc "33English — yeni dərs planı". Every day now teaches exactly topic N of the founder's list (STRUCTURES, 1–33).

- Days 1–4 merge what used to take 9 days: there is (all tenses + no need to / flying car / for you / the boy you told me about), to be, S + V simple and continuous (one 6-row translation table), modals with can / be able to.
- New split days: 16 the difference, 22 each other / either / neither, 23 despite / according to, 24 whether / although, 25 prefer / would rather, 26 not only / the thing is, 27 prepositions, 30 as / like, so / such, -ing or to.
- All 33 AZ/RU explanations rewritten translation-first (formula → translation table → forms → examples → mistakes); perfect tenses are taught only through translation (etmişəm = have done, etmişdim = had done). Source data: `scripts/teach_v3/*.py`, generator `scripts/teach_v3/gen.py`; lessons rebuilt by `scripts/rebuild_v3.py` with `scripts/lessonkit.py`.
- Stages: Foundation 1–5, Expansion 6–10, Combination 11–16, Communication 17–27, Application 28–33. Exams: 1–5, 6–16, 17–33. Placement: builder → Day 6, connector → Day 17. Free days stay 1–7.
- Progress migration: browser state v3 (`src/lib/learner/reorder.ts`, exact exercise-id map in `reorder-v3-ids.ts`); Supabase `supabase/migrations/20261130000000_course_rebuild_v3.sql` (run once by the owner before release). A merged day counts as completed only if all its source lessons were completed.

## November 2026 — course follows the syllabus order

The 33 days now follow the order of the founder's original syllabus (STRUCTURES PDF, topics 1–33).

- Days 1–10 unchanged. Then: 11 want you to · 12 comparatives · 13 who/whom/which/that · 14 as…as, the difference · 15 it's important to · 16 present perfect · 17 question words · 18 perfect continuous, gonna/wanna · 19 passive · 20 feelings · 21 about to, out of/off · 22 conditionals · 23 what if, my dream is · 24 used to · 25 be/get used to · 26 either/neither, would rather · 27 although, despite, whether · 28 prepositions, as/like, so/such, -ing/to · 29 perfect + modals · 30 perfect + passive · 31 reported speech · 32 linking words · 33 IELTS.
- Three combined lessons were split into two full lessons each (21/28, 22/23, 24/25), with new Azerbaijani/Russian explanations. The two checkpoint reviews (old 12, 21) and the graduation day (old 33) were removed to make room.
- Titles now name the tense where there is one (Present Perfect, Passive voice, Conditionals…).
- Stages, exams (Foundation 1–10, Expansion 11–19, Communication 20–33), placement start days, scenarios and XP stage badges follow the new numbering.
- Saved progress is moved automatically: in the browser (state version 2, `src/lib/learner/reorder.ts`) and in Supabase (`supabase/migrations/20261126000000_course_reorder.sql`, run once by the owner before this release goes live).

## November 2026 upgrade — games, rewards, speaking
- **Brand:** 33English (storage keys still use `structa:` so nobody loses progress).
- **Auth:** sign-up with email confirmation, sign-in, sign-out, password reset (`/forgot-password` → email → `/reset-password`), `token_hash` email links.
- **Rewards (server-verified):** `supabase/migrations/20261104000000_gamification.sql` adds `xp_events`, `user_progress`, `user_badges`, `game_records`, `speaking_progress` (read-own RLS, no client writes) and server-only functions `grant_xp`, `record_game`, `record_speaking`, `reward_facts`. All XP goes through `POST /api/rewards`, which re-grades lesson reviews, re-checks crossword grids and replays Word Quest battles before granting. Needs `SUPABASE_SERVICE_ROLE_KEY` on the server.
- **XP rules** (`src/lib/game/rewards.ts`): lesson 100 (+25 for ≥80%, +50 first perfect), level tests 150, stage 250, crossword 40/60/90 (+20 speed, −5 per hint), battles 50–140 first clear / 15 replay, speaking 40 / 10, word 5, daily challenge 30 (+50 for all three), weekly 150, streak milestones. Daily caps: games 400, words 50. Level curve in `levels.ts` = `level_for_xp` in SQL.
- **Games:** `/play/crossword` (deterministic generator, 3 levels), `/play/quest` (4 worlds × 5 stages, 5 heroes, 5 question types, potions, shields, Power Strike, bosses). `/games` hub.
- **Speaking:** `/speaking` — 20 topics with speaking card, natural answer, grammar-rich answer with frame highlighting and breakdown, vocabulary, timed practice with optional local recording.
- **Dashboard:** Today shows level/XP/streak, daily + weekly challenges, play tiles with a recommended next step, course stage and frames learned, badges. `/profile` has stats, weekly XP chart, hero choice and all 27 badges.
- **Tests:** 222 unit tests (incl. server reward logic with forged-claim cases), SQL tests for gamification security, 50 browser tests.
- **Decision open:** games and speaking are currently free for everyone. Gating them behind Premium is a product decision.


_Last updated: 27 October 2026._ This file is the hand-over point between work sessions: read it first, then continue from the code.

## Summary
All six phases are implemented. The product runs end to end without any external keys (device-only mode). Accounts/sync and payments are fully coded and switch on with credentials; they have **not** been exercised against a live Supabase project or Paddle account, because none exist yet.

## Phase by phase

| Phase | Status | Tested how |
|---|---|---|
| 1 Blueprint & curriculum | Done — `docs/BLUEPRINT.md` | Reviewed |
| 2 Design system, site, foundation | Done — brand, light/dark, 10 public pages, auth pages, Supabase clients, session proxy, migrations | E2E: every route renders with no console errors; mobile overflow check |
| 3 Engine, exercises, 33 lessons | Done — rule-based engine (6 frames × tense/aspect/polarity/mood/modal/voice/contractions), Sentence Lab + challenges, 9 exercise types, 33 complete lessons | Unit: 2,000+ engine combinations, exact-sentence assertions per frame; content validation for all 33 days; **E2E: every lesson completed in the browser at 100% with authored answers** |
| 4 Retention & communication | Done — Leitner review, mistakes practice, per-day review, vocabulary, bookmarks, progress by frame/skill, achievements, optional streaks, 13 scenarios, TTS, speech recognition (transcript match), placement | Unit (scheduler, reducers, achievements, placement); E2E (mistake → review → rescheduled, resume, settings, words, scenario, placement) |
| 5 Monetization & security | Done — free Days 1–7, server-side gating of lessons/scenarios/exercise API, Paddle checkout, verified webhook, customer portal, RLS | Unit (signature, event mapping); E2E (paywall, no premium content in HTML/API, unsigned webhook rejected, open redirect blocked); **RLS tested on real Postgres** |
| 6 Testing & launch | Done — 199 unit tests, 38 E2E tests, 33-lesson playthrough, RLS suite, deployment guide, launch checklist | — |

## Not yet verified (needs credentials)
- Real sign-up / sign-in / email links against a Supabase project
- Sync of progress to the database and guest → account merge in a live browser (logic is unit-tested)
- Paddle sandbox checkout → webhook → unlock → portal cancellation

## Decisions needed from the founder
1. Payment provider: Paddle is integrated (merchant of record; Azerbaijan not excluded). Confirm eligibility with Paddle.
2. Prices ($9.99/month, $59.99/year are placeholders) and free tier (Days 1–7).
3. Brand name "Structa" — trademark/domain check.
4. Approve the flagged method changes (BLUEPRINT §2) and review Days 27–33 and Azerbaijani translations.

## Suggested next work
- Azerbaijani explanations (`l10n` fields exist in the content model) — high value for your audience
- Recorded native audio to replace device voices for dialogues
- A pronunciation-assessment service behind the existing speaking interface
- Analytics (privacy-friendly) and error monitoring
- More scenarios and an "after 33 days" advanced path

## Launch batch (December 2026)

- **Free launch:** everything is open until 15 December 2026 (Asia/Baku). `src/lib/launch.ts`; the server decides in `getViewer` (`LAUNCH_FREE=off` disables it, used by e2e).
- **Prices:** 49 AZN / month or 120 AZN once (lifetime; internal key `annual` — its Paddle price must be one-time). Until Paddle is configured, pricing and billing show a waitlist form (`/api/waitlist` → `waitlist` table).
- **Orion points:** no cash value; 1 Orion = 1 AZN off, max 50% of a price. Earned server-side only (`src/lib/rewards/orion.ts`, `grant_orion`): +1 lesson today, +1 for 120 XP today (cap 2/day), +3 per 7-day streak, +5 per stage. Redemption comes with payments.
- **Funnel:** anonymous device id, events visit / signup / day_start / day_complete / waitlist → `funnel_events`; read `select * from funnel_summary` in Supabase.
- **Languages:** landing page, site header, Today, pricing and waitlist in AZ / RU / EN (`src/content/home.ts`). First visit follows the browser language.
- **Lessons:** 30+ minute lessons have a save point after practice. Today is reduced to the lesson card and placement check for brand-new learners.
- **Word Empires:** questions get harder by round (`tierOfStep`): basic → intermediate → advanced, with a new "Natural English" type (`src/content/conquest-bank.ts`).
- **Emails:** branded AZ/RU/EN auth templates in `supabase/templates/` (built by `scripts/email_templates.py`); language comes from sign-up metadata `lang`. Sending from noreply@33english.com needs Resend SMTP (see setup steps).
- **SQL:** `supabase/migrations/20261201000000_launch_orion.sql`.

## Epoint payments (December 2026)

- Provider: Epoint (epoint.az), AZN. Monthly = 30 days of access, no auto-renewal (buying again extends). Lifetime = one payment.
- Flow: `/api/pay/create` (server prices the order, applies Orion up to 50%) → Epoint page → Epoint POSTs `/api/pay/epoint/result` (signature checked, amount must match) → `fulfilOrder` sets `subscriptions` and records the Orion spend. The browser redirect never grants access.
- Switch on: Vercel env `EPOINT_PUBLIC_KEY`, `EPOINT_PRIVATE_KEY` (server only) and `NEXT_PUBLIC_PAYMENTS=epoint`; result URL in the Epoint cabinet: `https://33english.com/api/pay/epoint/result`.
- SQL: `supabase/migrations/20261202000000_epoint_payments.sql`.

## Roles, classrooms and polish (December 2026)

- **Roles:** `profiles.role` = user | student | teacher | admin. A trigger lets only the service role change it. Joining a class makes a user a student; leaving all classes makes them a user again. Teachers apply on /classes and the admin approves them on /classes/admin.
- **Classrooms:** teachers create classes (6-character join code), see each student's current day, days done, average score, accuracy, weak structure and last activity, give homework (a course day + due date) and remove students. Students see their classes and homework on /classes. All writes go through `/api/classroom` (checked and rate-limited); tables have RLS with no direct client access.
- **Orion:** discount per product = min(balance, 50% of price, 50 AZN). Earning: +1 for a new lesson (a replay only counts with 150+ XP that day), +1 for 200+ XP; at most 2 a day and 40 a month; +3 per 7-day streak; +5 per stage. An "i" button explains the rules.
- **Word Quest:** 4 regular enemies per world (16 in total), a different line-up every stage, elite and champion versions (crowns, glow) and abilities: armor (−25% damage taken), regen (heals on your mistakes), fury (×1.5 damage below half health).
- **Lab:** the sentence picker shows real present-simple sentences built by the engine.
- **Wording:** "frame" is now "structure" (struktur / структура) everywhere; new home headline and "what we don't promise" text; Today's rings are now "Today's progress" with explanations.
- SQL: `supabase/migrations/20261206000000_classrooms.sql`. Make yourself admin: `update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'YOUR_EMAIL');`

## Classroom v2 (December 2026)

- **Teacher class screen** has tabs: Students, Structure map, Homework, Lessons & attendance, Payments, Announcements, Settings.
- **Structure map:** accuracy per structure × skill (statement, negative, question, tense, word order) for the class and for each student (last 90 days).
- **Homework types:** course day, structure practice (done after N correct answers on that structure), speaking topic, test, own task (student ticks it). Can target the whole class or one student; overdue is flagged.
- **Smart homework:** one click gives each student practice on their own weakest structure (≥5 answers, <75%). Students open it at `/practice?frame=…`.
- **Student page** `/classes/student?class=&id=`: stats, 5-week activity, structure map, recent mistakes (their answer vs the model answer), homework, attendance, payments, parent report link.
- **Lessons & attendance:** log a lesson with topic, notes and present / late / absent per student.
- **Payments:** monthly fee per class; mark each student paid / unpaid per month (tracking only, no money moves).
- **Announcements** shown to students on /classes. **Weekly XP leaderboard** for students (can be switched off).
- **Parent report** `/report?t=…`: read-only, no sign-in, revocable, rate-limited.
- SQL: `supabase/migrations/20261207000000_classrooms_v2.sql`.

