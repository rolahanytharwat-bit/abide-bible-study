-- ABIDE — optional Supabase schema
-- ---------------------------------------------------------------------------
-- ABIDE runs local-first and does not require Supabase. This schema is for a
-- future, user-controlled cloud sync. Every table is protected by row-level
-- security so that a signed-in user can only ever read and write their own
-- rows. No table is publicly readable, and there are no anonymous policies.
--
-- Run this in the Supabase SQL editor after enabling Email (or another)
-- authentication. The web client is not wired to Supabase in this build.
-- ---------------------------------------------------------------------------

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profile and preferences
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  goals text[] not null default '{}',
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- One generic, typed-by-collection store for every private record.
-- `collection` mirrors the local CollectionName union, e.g. 'journal',
-- 'prayers', 'studies', 'plans', 'readingLog', 'quiet', 'learning',
-- 'teaching', 'notes', 'highlights', 'bookmarks', 'wordNotes',
-- 'savedResources', 'assistantThreads'.
-- `payload` is the exact JSON object used by the local-first client.
-- ---------------------------------------------------------------------------
create table if not exists public.user_data (
  user_id uuid not null references auth.users (id) on delete cascade,
  collection text not null check (
    collection in (
      'notes', 'highlights', 'bookmarks', 'readingLog', 'plans', 'studies',
      'journal', 'prayers', 'quiet', 'learning', 'teaching', 'wordNotes',
      'savedResources', 'assistantThreads'
    )
  ),
  item_id text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, collection, item_id)
);

create index if not exists user_data_collection_idx
  on public.user_data (user_id, collection);

create index if not exists user_data_updated_idx
  on public.user_data (user_id, updated_at desc);

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.user_data enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = id);

drop policy if exists "settings_select_own" on public.user_settings;
create policy "settings_select_own" on public.user_settings
  for select using (auth.uid() = user_id);

drop policy if exists "settings_insert_own" on public.user_settings;
create policy "settings_insert_own" on public.user_settings
  for insert with check (auth.uid() = user_id);

drop policy if exists "settings_update_own" on public.user_settings;
create policy "settings_update_own" on public.user_settings
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "settings_delete_own" on public.user_settings;
create policy "settings_delete_own" on public.user_settings
  for delete using (auth.uid() = user_id);

drop policy if exists "data_select_own" on public.user_data;
create policy "data_select_own" on public.user_data
  for select using (auth.uid() = user_id);

drop policy if exists "data_insert_own" on public.user_data;
create policy "data_insert_own" on public.user_data
  for insert with check (auth.uid() = user_id);

drop policy if exists "data_update_own" on public.user_data;
create policy "data_update_own" on public.user_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "data_delete_own" on public.user_data;
create policy "data_delete_own" on public.user_data
  for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Keep updated_at honest
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists settings_touch on public.user_settings;
create trigger settings_touch before update on public.user_settings
  for each row execute function public.touch_updated_at();

drop trigger if exists data_touch on public.user_data;
create trigger data_touch before update on public.user_data
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Create a private profile and settings row for every new auth user.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id)
    on conflict (id) do nothing;
  insert into public.user_settings (user_id) values (new.id)
    on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
