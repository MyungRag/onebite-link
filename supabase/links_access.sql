-- Run after links_folder_id.sql. The app lists, adds and deletes links, and edits their folder, title and description.
grant
  select (id, url, title, description, thumbnail_url, folder_id),
  insert (url, title, description, thumbnail_url, folder_id),
  update (title, description, folder_id),
  delete
on public.links to anon, authenticated;
