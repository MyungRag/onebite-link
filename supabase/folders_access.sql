-- Run after folders.sql. The app only lists folders and supplies a name on insert and update.
grant select (id, name), insert (name), update (name) on public.folders to anon, authenticated;
