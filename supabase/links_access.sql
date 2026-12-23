-- Run after links_folder_id.sql. The app only lists links and adds new ones.
grant
  select (id, url, title, description, thumbnail_url, folder_id),
  insert (url, title, description, thumbnail_url, folder_id)
on public.links to anon, authenticated;
