-- Classrooms v2: richer homework, lessons & attendance, payments, announcements,
-- parent report links and class settings. Safe to run more than once. Server-only writes.

-- class settings
alter table public.classes add column if not exists fee numeric(10, 2) not null default 100;
alter table public.classes add column if not exists leaderboard boolean not null default true;

-- richer homework: course day, structure practice, speaking topic, test, or a custom task;
-- target_user = a personal task for one student (smart homework)
alter table public.class_assignments add column if not exists kind text not null default 'day';
alter table public.class_assignments add column if not exists frame text;
alter table public.class_assignments add column if not exists topic_id text;
alter table public.class_assignments add column if not exists test_id text;
alter table public.class_assignments add column if not exists min_correct smallint not null default 10;
alter table public.class_assignments add column if not exists target_user uuid references auth.users (id) on delete cascade;
do $$ begin
  alter table public.class_assignments add constraint class_assignments_kind_check check (kind in ('day', 'structure', 'speaking', 'test', 'custom'));
exception when duplicate_object then null; end $$;
create index if not exists class_assignments_target on public.class_assignments (target_user);

-- students tick off tasks that can't be checked automatically (custom tasks)
create table if not exists public.class_assignment_done (
  assignment_id uuid not null references public.class_assignments (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  done_at timestamptz not null default now(),
  primary key (assignment_id, user_id)
);

-- live lessons and attendance
create table if not exists public.class_sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  held_on date not null,
  topic text not null default '' check (char_length(topic) <= 160),
  notes text not null default '' check (char_length(notes) <= 2000),
  created_at timestamptz not null default now()
);
create index if not exists class_sessions_class on public.class_sessions (class_id, held_on desc);
create table if not exists public.class_attendance (
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  status text not null check (status in ('present', 'late', 'absent')),
  primary key (session_id, user_id)
);

-- tuition payments (tracked by the teacher; no money moves through the site)
create table if not exists public.class_payments (
  class_id uuid not null references public.classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  month date not null check (extract(day from month) = 1),
  amount numeric(10, 2) not null check (amount >= 0 and amount <= 100000),
  paid_on date not null default current_date,
  note text not null default '' check (char_length(note) <= 200),
  primary key (class_id, user_id, month)
);

-- announcements to the whole class
create table if not exists public.class_announcements (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists class_announcements_class on public.class_announcements (class_id, created_at desc);

-- read-only report links for parents
create table if not exists public.class_report_links (
  token text primary key check (char_length(token) between 20 and 64),
  class_id uuid not null references public.classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists class_report_links_student on public.class_report_links (class_id, user_id);

alter table public.class_assignment_done enable row level security;
alter table public.class_sessions enable row level security;
alter table public.class_attendance enable row level security;
alter table public.class_payments enable row level security;
alter table public.class_announcements enable row level security;
alter table public.class_report_links enable row level security;
revoke all on public.class_assignment_done, public.class_sessions, public.class_attendance, public.class_payments, public.class_announcements, public.class_report_links from anon, authenticated;
