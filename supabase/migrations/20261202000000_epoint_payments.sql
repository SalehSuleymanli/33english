-- Epoint payments: one row per checkout attempt. Server-only writes; learners can read their own.
-- Safe to run more than once.
create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('monthly', 'annual')),
  price numeric(10, 2) not null,
  orion_used int not null default 0 check (orion_used >= 0),
  amount numeric(10, 2) not null check (amount > 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'mismatch')),
  provider_transaction text,
  provider_payload jsonb,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists payment_orders_user on public.payment_orders (user_id, created_at desc);
alter table public.payment_orders enable row level security;
revoke all on public.payment_orders from anon, authenticated;
drop policy if exists "read own orders" on public.payment_orders;
create policy "read own orders" on public.payment_orders for select to authenticated using (user_id = auth.uid());
grant select on public.payment_orders to authenticated;
