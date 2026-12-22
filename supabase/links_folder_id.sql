-- Run after folders.sql and links.sql.
begin;

alter table public.links
  add column folder_id bigint references public.folders (id) on delete set null;

create index links_folder_id_idx on public.links (folder_id);

commit;
