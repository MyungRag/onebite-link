begin;

create table public.links (
  id bigint generated always as identity primary key,
  url text not null,
  title text,
  description text,
  thumbnail_url text,
  created_at timestamptz not null default now()
);

-- Keep the table private from client roles while RLS is disabled.
revoke all on public.links from public, anon, authenticated;
revoke all on sequence public.links_id_seq from public, anon, authenticated;
alter table public.links disable row level security;

commit;
