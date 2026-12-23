import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { isLinkMetadata } from "./link-metadata";
import type { Bookmark } from "./types";

export async function getLinks(): Promise<Bookmark[] | null> {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("links")
    .select("id, url, title, description, thumbnail_url, folder_id")
    .order("id", { ascending: false });
  if (error) return null;

  return data
    .map((link) => ({
      id: link.id,
      url: link.url,
      title: link.title ?? link.url,
      description: link.description ?? "",
      ...(link.thumbnail_url && { thumbnail: link.thumbnail_url }),
      folderId: link.folder_id,
    }))
    .filter((link): link is Bookmark => isLinkMetadata(link));
}
