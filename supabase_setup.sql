-- ============================================
-- GD GLOBAL — Supabase Database Setup
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  email text,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. LEVEL REQUESTS TABLE
create table if not exists public.level_requests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  level_name text not null,
  level_id text not null,
  difficulty text not null default 'Normal',
  note text default '',
  created_at timestamp with time zone default timezone('utc', now())
);

-- 3. NEWS POSTS TABLE
create table if not exists public.news_posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  tag text not null default 'Update',
  author text not null default 'thebestall',
  created_at timestamp with time zone default timezone('utc', now())
);

-- 4. CHAT MESSAGES TABLE
create table if not exists public.chat_messages (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  username text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc', now())
);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.level_requests enable row level security;
alter table public.news_posts enable row level security;
alter table public.chat_messages enable row level security;

-- PROFILES: Anyone can read, only owner can update their own
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- LEVEL REQUESTS: Anyone can read, logged-in users can insert, own user or owner can delete
create policy "Requests viewable by everyone" on public.level_requests for select using (true);
create policy "Logged in users can insert requests" on public.level_requests for insert with check (auth.role() = 'authenticated');
create policy "Users can delete own requests" on public.level_requests for delete using (auth.uid() = user_id);

-- NEWS POSTS: Anyone can read, only owner account can write (enforced in app)
create policy "News viewable by everyone" on public.news_posts for select using (true);
create policy "Only owner can insert news" on public.news_posts for insert with check (auth.role() = 'authenticated');
create policy "Only owner can delete news" on public.news_posts for delete using (auth.role() = 'authenticated');

-- CHAT: Anyone logged in can read and write
create policy "Chat viewable by everyone" on public.chat_messages for select using (true);
create policy "Logged in users can chat" on public.chat_messages for insert with check (auth.role() = 'authenticated');

-- ============================================
-- REALTIME: Enable for live updates
-- ============================================
-- In Supabase Dashboard → Database → Replication
-- Enable realtime for: level_requests, news_posts, chat_messages
