-- Events: one row per invitation (a wedding, a birthday, a party...).
-- Run this in the Supabase SQL editor, or with `supabase db push` if you use the CLI.

create extension if not exists "pgcrypto";

create table if not exists public.events (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status          text not null default 'draft' check (status in ('draft', 'active', 'archived')),

  -- what the invitation says
  occasion        text not null default 'wedding'
                  check (occasion in ('wedding', 'homecoming', 'engagement', 'birthday', 'party', 'corporate')),
  template        text not null default 'poruwa-gold',
  language        text not null default 'en' check (language in ('en', 'si', 'ta')),
  title           text not null,                 -- "Nimesha & Kavindu"
  intro_line      text default 'Together with our families',
  invite_line     text default 'invite you to celebrate our wedding',
  starts_at       timestamptz not null,          -- nekath time, stored with time zone
  ceremony_label  text default 'Poruwa ceremony',
  venue_name      text not null,
  venue_address   text,
  map_url         text,                          -- Google Maps share link
  rsvp_by         date,
  cover_image_url text,
  music_url       text,

  -- the customer and the order
  package         text not null default 'classic' check (package in ('celebration', 'classic', 'signature')),
  price_lkr       integer not null default 6900 check (price_lkr >= 0),
  customer_name   text,
  customer_phone  text,

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists events_status_idx on public.events (status);

-- keep updated_at current
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
  before update on public.events
  for each row execute function public.set_updated_at();

-- Row Level Security on, with no public policies:
-- the browser can't read or write this table directly.
-- Our server code uses the service role key, which bypasses RLS.
alter table public.events enable row level security;
