"use client";

import { useLocalFolders } from "@/lib/local-folders";
import LinkSection from "./link-section";

export default function LocalFolderSection({ id }: { id: string }) {
  const folders = useLocalFolders();
  if (!folders) return null;

  const folder = folders.find((folder) => folder.id === id);
  if (!folder) {
    return (
      <p className="text-sm text-[var(--text-sub)]">
        이 브라우저에서 폴더를 찾을 수 없습니다.
      </p>
    );
  }

  return <LinkSection title={folder.name} bookmarks={[]} />;
}
