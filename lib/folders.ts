import { cookies } from "next/headers";
import { cache } from "react";
import { createClient } from "@/utils/supabase/server";
import type { Folder } from "./types";

export const getFolders = cache(async (): Promise<Folder[] | null> => {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("folders")
    .select("id, name")
    .order("id", { ascending: true });

  return error ? null : data;
});
