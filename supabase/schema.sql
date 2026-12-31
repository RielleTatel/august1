-- ============================================================================
-- Cozy 3D Picnic Lunchbox — Supabase / Postgres Schema
-- ============================================================================
-- Run this SQL in your Supabase SQL Editor to set up:
--   1. `boxes` table (shared box settings, PIN hash, lid pin, date countdown)
--   2. `memories` table (Mains, Sides, Dessert, time-locks, snacks, stashed drafts)
--   3. `picnic-memories` Storage bucket for compressed photos & thumbnails
--   4. Row Level Security (RLS) policies + helpful indexes
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Boxes table
-- ----------------------------------------------------------------------------
create table if not exists public.boxes (
  id uuid primary key default gen_random_uuid(),
  pin_hash text not null,
  pinned_photo_id uuid,
  countdown_label text default 'Next picnic date',
  countdown_date timestamptz,
  -- Optional: list of up to 2 emails allowed via Supabase Magic Link auth
  member_emails text[] default '{}',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. Memories table
-- ----------------------------------------------------------------------------
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  box_id uuid not null references public.boxes(id) on delete cascade,
  compartment text not null check (compartment in ('mains', 'sides', 'dessert')),
  image_url text,
  thumb_url text,
  caption text not null default '',
  back_note text not null default '',
  taken_at date,
  unlock_at timestamptz,
  is_stashed boolean not null default false,
  opened_at timestamptz,
  created_at timestamptz not null default now()
);

-- Link boxes.pinned_photo_id -> memories.id (nullable, clears cleanly on delete)
alter table public.boxes
  drop constraint if exists boxes_pinned_photo_id_fkey;

alter table public.boxes
  add constraint boxes_pinned_photo_id_fkey
  foreign key (pinned_photo_id)
  references public.memories(id)
  on delete set null;

-- Helpful indexes for fast mobile queries
create index if not exists idx_memories_box_compartment
  on public.memories (box_id, compartment, is_stashed, created_at desc);

create index if not exists idx_memories_box_stashed
  on public.memories (box_id, is_stashed, created_at desc);

create index if not exists idx_memories_box_unopened
  on public.memories (box_id, opened_at)
  where opened_at is null and is_stashed = false;

-- ----------------------------------------------------------------------------
-- 3. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
-- Note:
-- - When using Shared PIN auth via the Next.js API routes (/api/auth/pin, /api/box),
--   the server verifies the signed HttpOnly PIN cookie and queries using the
--   SUPABASE_SERVICE_ROLE_KEY (which bypasses RLS while keeping `pin_hash` private).
-- - When using Supabase Magic Link auth directly from the browser, these policies
--   restrict access strictly to the 2 emails listed in `boxes.member_emails`.
alter table public.boxes enable row level security;
alter table public.memories enable row level security;

drop policy if exists "Box members can read their box" on public.boxes;
create policy "Box members can read their box"
  on public.boxes
  for select
  to authenticated
  using (auth.jwt() ->> 'email' = any(member_emails));

drop policy if exists "Box members can update their box" on public.boxes;
create policy "Box members can update their box"
  on public.boxes
  for update
  to authenticated
  using (auth.jwt() ->> 'email' = any(member_emails))
  with check (auth.jwt() ->> 'email' = any(member_emails));

drop policy if exists "Box members can read their memories" on public.memories;
create policy "Box members can read their memories"
  on public.memories
  for select
  to authenticated
  using (
    exists (
      select 1 from public.boxes b
      where b.id = memories.box_id
        and auth.jwt() ->> 'email' = any(b.member_emails)
    )
  );

drop policy if exists "Box members can insert memories" on public.memories;
create policy "Box members can insert memories"
  on public.memories
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.boxes b
      where b.id = memories.box_id
        and auth.jwt() ->> 'email' = any(b.member_emails)
    )
  );

drop policy if exists "Box members can update memories" on public.memories;
create policy "Box members can update memories"
  on public.memories
  for update
  to authenticated
  using (
    exists (
      select 1 from public.boxes b
      where b.id = memories.box_id
        and auth.jwt() ->> 'email' = any(b.member_emails)
    )
  );

drop policy if exists "Box members can delete memories" on public.memories;
create policy "Box members can delete memories"
  on public.memories
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.boxes b
      where b.id = memories.box_id
        and auth.jwt() ->> 'email' = any(b.member_emails)
    )
  );

-- ----------------------------------------------------------------------------
-- 4. Storage Bucket for compressed photos & thumbnails
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'picnic-memories',
  'picnic-memories',
  true,
  5242880, -- 5 MB ceiling (client compresses to ~150-350 KB)
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Public read picnic memories" on storage.objects;
create policy "Public read picnic memories"
  on storage.objects
  for select
  using (bucket_id = 'picnic-memories');

drop policy if exists "Authenticated upload picnic memories" on storage.objects;
create policy "Authenticated upload picnic memories"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'picnic-memories');

drop policy if exists "Authenticated delete picnic memories" on storage.objects;
create policy "Authenticated delete picnic memories"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'picnic-memories');

-- ----------------------------------------------------------------------------
-- 5. Optional: Seed an initial box
-- ----------------------------------------------------------------------------
-- Tip: When running the app with Supabase configured, you can also create your
-- first shared box + PIN directly from the app's setup screen (via /api/auth/pin).
-- Or uncomment below to seed with a placeholder PIN hash:
--
-- insert into public.boxes (pin_hash, countdown_label, countdown_date)
-- values (
--   'replace-via-app-setup',
--   'Autumn Kyoto Train Trip',
--   now() + interval '18 days'
-- );
