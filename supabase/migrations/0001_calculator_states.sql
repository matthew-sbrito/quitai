create table calculator_states (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  slot text not null check (slot in ('A', 'B')),
  input jsonb not null,
  updated_at timestamptz not null default now(),
  unique (user_id, slot)
);

alter table calculator_states enable row level security;

create policy "select own calculator state" on calculator_states
  for select using (auth.uid() = user_id);
create policy "insert own calculator state" on calculator_states
  for insert with check (auth.uid() = user_id);
create policy "update own calculator state" on calculator_states
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own calculator state" on calculator_states
  for delete using (auth.uid() = user_id);
