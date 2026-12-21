"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { useFolderChanges } from "@/lib/local-folders";
import LinkSection from "./link-section";

type FolderSectionProps = {
  id: number | string;
  children?: ReactNode;
};

export default function FolderSection({ id, children }: FolderSectionProps) {
  const changes = useFolderChanges();
  if (!changes) return children ?? null;

  if (typeof id === "number") {
    if (changes.deletedIds.includes(id)) redirect("/");
    return children;
  }

  const folder = changes.added.find((folder) => folder.id === id);
  if (!folder) redirect("/");

  return <LinkSection title={folder.name} bookmarks={[]} />;
}
