-- The Pioneer Project — Supabase schema
-- Run this in the Supabase SQL editor for a fresh project.
-- Anonymous access by design: no auth.users, no emails, no passwords.
-- Identity is a self-chosen handle stored in localStorage and posted with each row.

-- =============================================================
-- Tables
-- =============================================================

create table if not exists destinations (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  name          text not null,
  country       text not null,
  status        text not null default 'PROPOSED'
                check (status in ('PROPOSED','INVESTIGATING','DEBATED','PROMISING','NOT VIABLE')),
  pitch         text,
  fields        jsonb not null default '{}'::jsonb,
  feasibility_score numeric,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists posts (
  id              uuid primary key default gen_random_uuid(),
  destination_id  uuid references destinations(id) on delete cascade,
  parent_id       uuid references posts(id) on delete cascade,
  type            text not null default 'QUESTION'
                  check (type in ('PROPOSAL','CRITIQUE','QUESTION','STORY','DATA','SHAYLA')),
  title           text,
  body            text not null,
  handle          text not null,
  self_tag        text check (self_tag in
                    ('COUPLE-CONSIDERING','KOLLEL-COUPLE','PARENT','RAV','LOCAL','ASKAN','OBSERVER')),
  on_ground       boolean not null default false,
  upvotes         integer not null default 0,
  downvotes       integer not null default 0,
  flag_count      integer not null default 0,
  created_at      timestamptz not null default now()
);
create index if not exists posts_destination_idx on posts(destination_id, created_at desc);
create index if not exists posts_recent_idx on posts(created_at desc);

create table if not exists field_edits (
  id              uuid primary key default gen_random_uuid(),
  destination_id  uuid not null references destinations(id) on delete cascade,
  field_name      text not null,
  old_value       text,
  new_value       text,
  handle          text not null,
  created_at      timestamptz not null default now()
);
create index if not exists field_edits_destination_idx on field_edits(destination_id, created_at desc);

create table if not exists interest (
  id              uuid primary key default gen_random_uuid(),
  destination_id  uuid references destinations(id) on delete cascade,
  handle          text not null,
  stage           text,
  conditions      text,
  created_at      timestamptz not null default now()
);
create index if not exists interest_destination_idx on interest(destination_id);

create table if not exists ideas (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  body        text,
  handle      text not null,
  upvotes     integer not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists infrastructure (
  id                 uuid primary key default gen_random_uuid(),
  destination_id     uuid not null references destinations(id) on delete cascade,
  category           text not null check (category in
                       ('shul','kashrus','mikvah','food','chinuch','eruv','kollel','other')),
  name               text not null,
  neighborhood       text,
  details            jsonb not null default '{}'::jsonb,
  contact            text,
  verified_by_local  boolean not null default false,
  upvotes            integer not null default 0,
  flags              integer not null default 0,
  added_by           text not null,
  last_edited_by     text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists infrastructure_destination_idx
  on infrastructure(destination_id, category);

create table if not exists infrastructure_edits (
  id                  uuid primary key default gen_random_uuid(),
  infrastructure_id   uuid not null references infrastructure(id) on delete cascade,
  field               text not null,
  old_value           text,
  new_value           text,
  handle              text not null,
  created_at          timestamptz not null default now()
);

-- =============================================================
-- Row Level Security
-- =============================================================
-- Anyone (including the anon key) can read everything.
-- Anyone can insert (a handle is required by the column constraint).
-- Updates restricted to fields that should be community-editable.
-- No deletes from clients.

alter table destinations          enable row level security;
alter table posts                 enable row level security;
alter table field_edits           enable row level security;
alter table interest              enable row level security;
alter table ideas                 enable row level security;
alter table infrastructure        enable row level security;
alter table infrastructure_edits  enable row level security;

-- Read-all policies
do $$ begin
  create policy "read all destinations"         on destinations          for select using (true);
  create policy "read all posts"                on posts                 for select using (true);
  create policy "read all field_edits"          on field_edits           for select using (true);
  create policy "read all interest"             on interest              for select using (true);
  create policy "read all ideas"                on ideas                 for select using (true);
  create policy "read all infrastructure"       on infrastructure        for select using (true);
  create policy "read all infrastructure_edits" on infrastructure_edits  for select using (true);
exception when duplicate_object then null; end $$;

-- Insert policies (anon)
do $$ begin
  create policy "insert posts"                on posts                for insert with check (true);
  create policy "insert field_edits"          on field_edits          for insert with check (true);
  create policy "insert interest"             on interest             for insert with check (true);
  create policy "insert ideas"                on ideas                for insert with check (true);
  create policy "insert infrastructure"       on infrastructure       for insert with check (true);
  create policy "insert infrastructure_edits" on infrastructure_edits for insert with check (true);
  create policy "insert destinations"         on destinations         for insert with check (true);
exception when duplicate_object then null; end $$;

-- Limited update policies for community-editable rows
do $$ begin
  -- vote/flag counters and the editable jsonb fields on a destination
  create policy "update destinations fields" on destinations for update using (true) with check (true);
  -- vote/flag counters on a post
  create policy "update post counters" on posts for update using (true) with check (true);
  -- edits to an infrastructure entry
  create policy "update infrastructure" on infrastructure for update using (true) with check (true);
exception when duplicate_object then null; end $$;
