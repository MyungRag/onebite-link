-- Run after links_folder_id.sql. The app lists links, adds new ones, and edits their folder, title and description.
grant
  select (id, url, title, description, thumbnail_url, folder_id),
  insert (url, title, description, thumbnail_url, folder_id),
  update (title, description, folder_id)
on public.links to anon, authenticated;
