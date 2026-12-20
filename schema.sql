-- VoteSphere database starter schema (PostgreSQL / Supabase)
-- IMPORTANT: This is a schema foundation, not a complete production deployment.
-- Never expose the service_role key in browser JavaScript.

create extension if not exists pgcrypto;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  student_code text not null unique,
  full_name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.admin_accounts (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  role text not null check (role in ('super_admin','teacher_admin')),
  auth_user_id uuid not null unique,
  created_at timestamptz not null default now()
);
-- Enforce one account per administrative role.
create unique index one_super_admin on public.admin_accounts(role) where role='super_admin';
create unique index one_teacher_admin on public.admin_accounts(role) where role='teacher_admin';

create table public.elections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  opens_at timestamptz not null,
  closes_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled','open','closed','archived')),
  created_by uuid references public.admin_accounts(id),
  created_at timestamptz not null default now(),
  check (closes_at > opens_at)
);

create table public.candidates (
  id uuid primary key default gen_random_uuid(),
  election_id uuid not null references public.elections(id) on delete cascade,
  display_name text not null,
  photo_url text,
  achievements jsonb not null default '[]'::jsonb,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.votes (
  id uuid primary key default gen_random_uuid(),
  election_id uuid not null references public.elections(id) on delete restrict,
  student_id uuid not null references public.students(id) on delete restrict,
  candidate_id uuid not null references public.candidates(id) on delete restrict,
  cast_at timestamptz not null default now(),
  unique (election_id, student_id)
);
-- The unique constraint enforces one vote per student per election round.
-- A new election_id gives each new round a fresh voting entitlement.

alter table public.students enable row level security;
alter table public.admin_accounts enable row level security;
alter table public.elections enable row level security;
alter table public.candidates enable row level security;
alter table public.votes enable row level security;

-- Intentionally no permissive client policies are created here.
-- Add narrowly scoped policies and SECURITY DEFINER RPC functions after
-- deciding the authentication flow. Student vote submission must be server-side:
-- 1) verify the student identity,
-- 2) verify the election is currently open,
-- 3) verify candidate belongs to that election,
-- 4) insert one vote (unique constraint rejects duplicates).
--
-- Teacher reporting access is intentionally privileged. The requested feature
-- lets the teacher account see voter-to-candidate details, so this is NOT a
-- secret ballot from the teacher. Students must be clearly told before voting.
-- Students must never receive SELECT access to the votes table.
