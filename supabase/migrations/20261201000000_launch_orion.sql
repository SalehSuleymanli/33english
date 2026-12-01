-- Launch batch: Premium waitlist, anonymous funnel counts, Orion loyalty points.
-- Safe to run more than once.

-- 1) Waitlist: emails of people who want Premium before payments open. Server-only.
create table if not exists public.waitlist (
  email text primary key,
  plan text not null check (plan in ('monthly', 'annual')),
  lang text,
  created_at timestamptz not null default now()
);
alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;

-- 2) Funnel: one row per anonymous device + event (+ day). No names, no emails.
create table if not exists public.funnel_events (
  anon_id uuid not null,
  event text not null check (event in ('visit', 'signup', 'day_start', 'day_complete', 'waitlist')),
  day int not null default 0 check (day between 0 and 33),
  created_at timestamptz not null default now(),
  primary key (anon_id, event, day)
);
alter table public.funnel_events enable row level security;
revoke all on public.funnel_events from anon, authenticated;

-- Owner view: how many devices reached each step.
create or replace view public.funnel_summary with (security_invoker = true) as
select event, day, count(*) as devices, min(created_at) as first_seen, max(created_at) as last_seen
from public.funnel_events
group by event, day
order by event, day;
revoke all on public.funnel_summary from anon, authenticated;

-- 3) Orion loyalty points. No cash value: 1 Orion = 1 AZN discount, max 50% of a price.
--    Only the server (service role) can grant or spend.
create table if not exists public.orion_ledger (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null,            -- active | active_plus | streak | stage | spend | adjust
  ref text not null,
  amount int not null check (amount between -1000 and 100),
  local_date date not null,
  capped boolean not null default false, -- counts toward the daily cap
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref)
);
create index if not exists orion_ledger_user_date on public.orion_ledger (user_id, local_date);
alter table public.orion_ledger enable row level security;
revoke all on public.orion_ledger from anon, authenticated;
drop policy if exists "read own orion" on public.orion_ledger;
create policy "read own orion" on public.orion_ledger for select to authenticated using (user_id = auth.uid());
grant select on public.orion_ledger to authenticated;

-- Grants once per (user, kind, ref). With p_daily_cap, capped grants on one local day never exceed the cap.
-- Returns the amount actually granted (0 when already granted or capped).
create or replace function public.grant_orion(p_user uuid, p_kind text, p_ref text, p_amount int, p_local_date date, p_daily_cap int default null)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  used int;
  amt int := p_amount;
  n int;
begin
  if p_amount <= 0 or p_amount > 10 then
    raise exception 'grant_orion: bad amount %', p_amount;
  end if;
  if p_local_date > (now() at time zone 'utc')::date + 1 or p_local_date < (now() at time zone 'utc')::date - 1 then
    raise exception 'grant_orion: date out of range';
  end if;
  perform pg_advisory_xact_lock(hashtext('orion:' || p_user::text));
  if p_daily_cap is not null then
    select coalesce(sum(amount), 0) into used from public.orion_ledger
      where user_id = p_user and local_date = p_local_date and capped;
    amt := least(p_amount, p_daily_cap - used);
    if amt <= 0 then
      return 0;
    end if;
  end if;
  insert into public.orion_ledger (user_id, kind, ref, amount, local_date, capped)
    values (p_user, p_kind, p_ref, amt, p_local_date, p_daily_cap is not null)
    on conflict (user_id, kind, ref) do nothing;
  get diagnostics n = row_count;
  return case when n > 0 then amt else 0 end;
end;
$$;
revoke all on function public.grant_orion(uuid, text, text, int, date, int) from public, anon, authenticated;
grant execute on function public.grant_orion(uuid, text, text, int, date, int) to service_role;
