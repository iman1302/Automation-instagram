-- Apply in Supabase SQL Editor. RLS ensures each signed-in user sees only their own workspace data.
create extension if not exists pgcrypto;
create table if not exists public.niches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  keyword text not null check (char_length(keyword) between 2 and 120),
  created_at timestamptz not null default now(),
  unique(user_id, keyword)
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null default 'instagram',
  username text,
  profile_url text,
  source text not null default 'manual_import',
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.comment_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  post_url text,
  post_description text not null,
  draft text not null,
  status text not null default 'draft' check(status in ('draft','approved','discarded')),
  created_at timestamptz not null default now()
);
alter table public.niches enable row level security;
alter table public.leads enable row level security;
alter table public.comment_drafts enable row level security;
create policy "Users manage own niches" on public.niches for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own leads" on public.leads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own comment drafts" on public.comment_drafts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
