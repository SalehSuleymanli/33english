-- Simple fixed-window rate limits for public API routes. Server-only.
create table if not exists public.rate_hits (
  key text not null,
  bucket timestamptz not null,
  n int not null default 0,
  primary key (key, bucket)
);
alter table public.rate_hits enable row level security;
revoke all on public.rate_hits from anon, authenticated;

-- Counts one hit for p_key in the current window; true while the count is within p_max.
create or replace function public.rate_hit(p_key text, p_window_seconds int, p_max int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  b timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  c int;
begin
  insert into public.rate_hits (key, bucket, n) values (p_key, b, 1)
    on conflict (key, bucket) do update set n = public.rate_hits.n + 1
    returning n into c;
  if random() < 0.01 then
    delete from public.rate_hits where bucket < now() - interval '2 days';
  end if;
  return c <= p_max;
end;
$$;
revoke all on function public.rate_hit(text, int, int) from public, anon, authenticated;
grant execute on function public.rate_hit(text, int, int) to service_role;
