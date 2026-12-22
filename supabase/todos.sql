-- Optional demo for /todos. Run once in the SQL Editor only if public.todos is absent.
begin;

create table public.todos (
  id bigint generated always as identity primary key,
  name text not null,
  is_public boolean not null default false
);

alter table public.todos enable row level security;
revoke all on public.todos from public, anon, authenticated;
grant select (id, name) on public.todos to anon, authenticated;

create policy "Read public todos" on public.todos
  for select to anon, authenticated
  using (is_public);

insert into public.todos (name, is_public) values ('첫 번째 링크 저장하기', true);

commit;
