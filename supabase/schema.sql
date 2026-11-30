-- Run this in the Supabase SQL editor to enable per-user saved apartments.
create table if not exists public.saved_homes (
  user_id uuid not null references auth.users(id) on delete cascade,
  listing_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

alter table public.saved_homes enable row level security;

create policy "Users can view their saved homes"
  on public.saved_homes for select using (auth.uid() = user_id);
create policy "Users can save homes for themselves"
  on public.saved_homes for insert with check (auth.uid() = user_id);
create policy "Users can remove their saved homes"
  on public.saved_homes for delete using (auth.uid() = user_id);
