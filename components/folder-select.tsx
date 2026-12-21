"use client";

import { useLocalFolders } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";

type FolderSelectProps = {
  id: string;
  name: string;
  folders: Folder[];
};

export default function FolderSelect({ id, name, folders }: FolderSelectProps) {
  const localFolders = useLocalFolders() ?? [];

  return (
    <select
      id={id}
      name={name}
      required
      defaultValue=""
      className="input-field select-field w-full rounded-[6px] px-3 py-2 text-base"
    >
      <option value="" disabled>
        폴더를 선택하세요
      </option>
      {[...folders, ...localFolders].map((folder) => (
        <option key={folder.id} value={folder.id}>
          {folder.name}
        </option>
      ))}
    </select>
  );
}
