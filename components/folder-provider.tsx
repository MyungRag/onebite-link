"use client";

import { createContext, use, type ReactNode } from "react";
import { useFolderChanges } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";

type FolderList = Promise<Folder[] | null>;
const FolderContext = createContext<FolderList | null>(null);

export default function FolderProvider({
  folders,
  children,
}: {
  folders: FolderList;
  children: ReactNode;
}) {
  return <FolderContext value={folders}>{children}</FolderContext>;
}

export function useFolders() {
  const folders = use(FolderContext);
  if (!folders) throw new Error("FolderProvider가 필요합니다.");
  const rows = use(folders);
  const changes = useFolderChanges();
  if (!rows) return null;

  return rows
    .filter(({ id }) => changes[id] !== null)
    .map((folder) => ({ ...folder, name: changes[folder.id] ?? folder.name }));
}
