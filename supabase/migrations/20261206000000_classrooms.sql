-- Roles and classrooms: user / student / teacher / admin, teacher applications,
-- classes with join codes, members and homework. Safe to run more than once.

-- 1) Account status. Only the server (service role) can change it.
alter table public.profiles add column if not exists role text not null default 'user';
do $$ begin
  alter table public.profiles add constraint profiles_role_check check (role in ('user', 'student', 'teacher', 'admin'));
exception when duplicate_object then null; end $$;

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
as $$
begin
  -- only signed-in users and visitors are blocked; the server and the SQL editor may change roles
  if new.role is distinct from old.role and coalesce(auth.role(), '') in ('authenticated', 'anon') then
    raise exception 'role can only be changed by the server';
  end if;
  return new;
end;
$$;
drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role before update on public.profiles
  for each row execute function public.protect_profile_role();

create or replace function public.protect_profile_role_insert()
returns trigger
language plpgsql
as $$
begin
  if new.role <> 'user' and coalesce(auth.role(), '') in ('authenticated', 'anon') then
    new.role := 'user';
  end if;
  return new;
end;
$$;
drop trigger if exists protect_profile_role_insert on public.profiles;
create trigger protect_profile_role_insert before insert on public.profiles
  for each row execute function public.protect_profile_role_insert();

-- 2) Teacher applications (approved by the owner)
create table if not exists public.teacher_applications (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  organisation text not null default '' check (char_length(organisation) <= 160),
  contact text not null default '' check (char_length(contact) <= 120),
  message text not null default '' check (char_length(message) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
alter table public.teacher_applications enable row level security;
revoke all on public.teacher_applications from anon, authenticated;
drop policy if exists "read own application" on public.teacher_applications;
create policy "read own application" on public.teacher_applications for select to authenticated using (user_id = auth.uid());
grant select on public.teacher_applications to authenticated;

-- 3) Classes, members and homework. All writes go through the server.
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  code text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists classes_teacher on public.classes (teacher_id);

create table if not exists public.class_members (
  class_id uuid not null references public.classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists class_members_user on public.class_members (user_id);

create table if not exists public.class_assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  day smallint check (day between 1 and 33),
  due_on date,
  note text not null default '' check (char_length(note) <= 600),
  created_at timestamptz not null default now()
);
create index if not exists class_assignments_class on public.class_assignments (class_id, created_at desc);

alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.class_assignments enable row level security;
revoke all on public.classes, public.class_members, public.class_assignments from anon, authenticated;
-- the app reads these through the server; no direct client access is needed
