create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null,
  created_at timestamptz not null default now()
);

create table if not exists public.household_members (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  user_id uuid not null,
  role text not null check (role in ('owner', 'member')),
  created_at timestamptz not null default now()
);

create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  name text not null,
  category text not null,
  owner_scope text not null check (owner_scope in ('shared', 'private')),
  cadence text not null default 'monthly',
  limit_amount numeric not null default 0,
  spent_amount numeric not null default 0,
  alert_threshold integer not null default 80,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  account_id text,
  merchant text not null,
  category text not null,
  amount numeric not null,
  direction text not null check (direction in ('in', 'out')),
  status text not null default 'pending',
  shared boolean not null default true,
  occurred_on date not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.savings_goals (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  name text not null,
  owner_scope text not null check (owner_scope in ('shared', 'private')),
  target_amount numeric not null,
  current_amount numeric not null default 0,
  due_on date,
  monthly_contribution numeric not null default 0,
  created_at timestamptz not null default now()
);
