begin;

create table public.folders (
  id bigint generated always as identity primary key,
  name text not null,
  created_at timestamptz not null default now()
);

-- Keep the table private from client roles while RLS is disabled.
revoke all on public.folders from public, anon, authenticated;
revoke all on sequence public.folders_id_seq from public, anon, authenticated;
alter table public.folders disable row level security;

commit;
