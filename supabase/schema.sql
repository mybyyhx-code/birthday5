create extension if not exists pgcrypto;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  nickname text not null,
  content text not null,
  anonymous boolean not null default false,
  created_at timestamptz not null default now(),
  approved boolean not null default true
);

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

create index if not exists messages_approved_created_at_idx
  on public.messages (approved, created_at desc);

alter table public.messages enable row level security;
