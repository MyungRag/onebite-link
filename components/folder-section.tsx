"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";
import { useFolderChanges } from "@/lib/local-folders";
import type { Bookmark } from "@/lib/types";
import LinkSection from "./link-section";

type FolderSectionProps = {
  id: number | string;
  initialName?: string;
  bookmarks?: Bookmark[];
};

export default function FolderSection({ id, initialName, bookmarks = [] }: FolderSectionProps) {
  const changes = useFolderChanges();
  const name = typeof id === "number"
    ? changes?.renamed[id] ?? initialName
    : changes?.added.find((folder) => folder.id === id)?.name;

  useEffect(() => {
    if (name) document.title = `${name} | 한입 링크`;
  }, [name]);

  if (!changes && !name) return null;
  if (!name || (typeof id === "number" && changes?.deletedIds.includes(id))) {
    redirect("/");
  }

  return <LinkSection title={name} bookmarks={bookmarks} folderId={id} />;
}
