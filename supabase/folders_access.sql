-- Run after folders.sql. The app lists and deletes folders, and supplies a name on insert and update.
grant select (id, name), insert (name), update (name), delete on public.folders to anon, authenticated;
