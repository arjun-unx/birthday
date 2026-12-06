-- ─────────────────────────────────────────────────────────────────────────────
-- For Bhavishya — shared bucket list, letter status and private notes.
-- Run this once in the Supabase SQL editor (or `supabase db push`).
-- Only the two members below can read or change shared data.
-- ─────────────────────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";

-- Members ---------------------------------------------------------------------
create table if not exists public.members (
  email text primary key check (email = lower(email)),
  name  text not null check (name in ('Arjun', 'Bhavishya')),
  role  text not null default 'member' check (role in ('owner', 'member'))
);

insert into public.members (email, name, role) values
  ('arjunramesh163@gmail.com', 'Arjun', 'owner'),
  ('bhavisan12@gmail.com',     'Bhavishya', 'member')
on conflict (email) do update set name = excluded.name, role = excluded.role;

alter table public.members enable row level security;

-- helpers (security definer so policies can consult members safely)
create or replace function public.member_name() returns text
language sql stable security definer set search_path = public as $$
  select name from public.members where email = lower(coalesce(auth.jwt() ->> 'email', ''))
$$;

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where email = lower(coalesce(auth.jwt() ->> 'email', '')))
$$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where email = lower(coalesce(auth.jwt() ->> 'email', '')) and role = 'owner')
$$;

drop policy if exists "members read own row" on public.members;
create policy "members read own row" on public.members
  for select to authenticated using (email = lower(auth.jwt() ->> 'email'));

-- Bucket list -----------------------------------------------------------------
create table if not exists public.bucket_items (
  id           uuid primary key default gen_random_uuid(),
  title        text not null check (char_length(btrim(title)) between 1 and 120),
  description  text not null default '' check (char_length(description) <= 600),
  category     text not null check (category in ('places','food','adventures','everyday','celebrate','home','travel','milestones','experiences','spontaneous')),
  target_date  date,
  sticker      text not null default 'star' check (char_length(sticker) <= 24),
  status       text not null default 'planned' check (status in ('planned','in_progress','completed')),
  favourite    boolean not null default false,
  created_by   text not null default 'Arjun' check (created_by in ('Arjun','Bhavishya')),
  completed_by text check (completed_by in ('Arjun','Bhavishya')),
  completed_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists bucket_items_created_at_idx on public.bucket_items (created_at desc);
create index if not exists bucket_items_category_idx on public.bucket_items (category);

-- identity is set by the server from the signed-in user, never by the client
create or replace function public.bucket_items_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := public.member_name();
    new.created_at := now();
  end if;
  new.updated_at := now();
  if new.status = 'completed' and (tg_op = 'INSERT' or old.status is distinct from 'completed') then
    new.completed_by := public.member_name();
    new.completed_at := now();
  elsif new.status = 'completed' then
    -- still completed: the original "who/when" can't be rewritten by a client
    new.completed_by := old.completed_by;
    new.completed_at := old.completed_at;
  elsif new.status <> 'completed' then
    new.completed_by := null;
    new.completed_at := null;
  end if;
  if tg_op = 'UPDATE' then
    new.created_by := old.created_by;
    new.created_at := old.created_at;
  end if;
  return new;
end $$;

drop trigger if exists bucket_items_stamp on public.bucket_items;
create trigger bucket_items_stamp before insert or update on public.bucket_items
  for each row execute function public.bucket_items_stamp();

alter table public.bucket_items enable row level security;
drop policy if exists "members read bucket" on public.bucket_items;
drop policy if exists "members insert bucket" on public.bucket_items;
drop policy if exists "members update bucket" on public.bucket_items;
drop policy if exists "members delete bucket" on public.bucket_items;
create policy "members read bucket"   on public.bucket_items for select to authenticated using (public.is_member());
create policy "members insert bucket" on public.bucket_items for insert to authenticated with check (public.is_member());
create policy "members update bucket" on public.bucket_items for update to authenticated using (public.is_member()) with check (public.is_member());
create policy "members delete bucket" on public.bucket_items for delete to authenticated using (public.is_member());

-- realtime
do $$ begin
  alter publication supabase_realtime add table public.bucket_items;
exception when duplicate_object then null; end $$;

-- Letter opening status (cross-device) ---------------------------------------
create table if not exists public.letter_opens (
  letter_id  int  not null check (letter_id between 1 and 8),
  member     text not null default 'Bhavishya',
  opened_at  timestamptz not null default now(),
  primary key (letter_id, member)
);
create or replace function public.letter_opens_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.member := public.member_name(); return new; end $$;
drop trigger if exists letter_opens_stamp on public.letter_opens;
create trigger letter_opens_stamp before insert on public.letter_opens for each row execute function public.letter_opens_stamp();

alter table public.letter_opens enable row level security;
drop policy if exists "members read opens" on public.letter_opens;
drop policy if exists "members write opens" on public.letter_opens;
create policy "members read opens"  on public.letter_opens for select to authenticated using (public.is_member());
create policy "members write opens" on public.letter_opens for insert to authenticated with check (public.is_member());

-- Private notes from Bhavishya -----------------------------------------------
-- Inserted only by the server (service role) through /api/feedback.
-- Readable only by the owner (Arjun). No public access at all.
create table if not exists public.feedback (
  id         uuid primary key default gen_random_uuid(),
  client_id  uuid unique,              -- idempotency key: a double-tap can't create two notes
  answers    jsonb not null default '{}'::jsonb,
  reactions  text[] not null default '{}',
  message    text not null default '' check (char_length(message) <= 5000),
  created_at timestamptz not null default now()
);
create index if not exists feedback_created_at_idx on public.feedback (created_at desc);
alter table public.feedback enable row level security;
drop policy if exists "owner reads feedback" on public.feedback;
create policy "owner reads feedback" on public.feedback for select to authenticated using (public.is_owner());
