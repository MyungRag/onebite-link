"use client";

import { useEffect } from "react";
import { bookmarkFolderId } from "@/lib/local-bookmarks";
import type { Bookmark, Folder } from "@/lib/types";
import LinkSection from "./link-section";

type FolderSectionProps = {
  folder: Folder;
  bookmarks: Bookmark[];
};

export default function FolderSection({ folder, bookmarks }: FolderSectionProps) {
  const { name } = folder;

  useEffect(() => {
    if (name) document.title = `${name} | 한입 링크`;
  }, [name]);

  return <LinkSection title={name} bookmarks={bookmarks} folderId={bookmarkFolderId(folder.id)} />;
}
