"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";
import { bookmarkFolderId } from "@/lib/local-bookmarks";
import { useFolderChanges } from "@/lib/local-folders";
import type { Bookmark, Folder } from "@/lib/types";
import LinkSection from "./link-section";

type FolderSectionProps = {
  folder: Folder;
  bookmarks: Bookmark[];
};

export default function FolderSection({ folder, bookmarks }: FolderSectionProps) {
  const changes = useFolderChanges();
  const name = changes[folder.id] ?? folder.name;

  useEffect(() => {
    if (name) document.title = `${name} | 한입 링크`;
  }, [name]);

  if (changes[folder.id] === null) redirect("/");

  return <LinkSection title={name} bookmarks={bookmarks} folderId={bookmarkFolderId(folder.id)} />;
}
