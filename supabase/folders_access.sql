-- Run after folders.sql. The app only lists folders and supplies a name on insert.
grant select (id, name), insert (name) on public.folders to anon, authenticated;
