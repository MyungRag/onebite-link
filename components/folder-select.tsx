"use client";

import { useState } from "react";
import { useFolders } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";

type FolderSelectProps = {
  id: string;
  name: string;
  folders: Folder[];
};

export default function FolderSelect({ id, name, folders }: FolderSelectProps) {
  const availableFolders = useFolders(folders);
  const [selectedId, setSelectedId] = useState("");
  const hasSelection = availableFolders.some((folder) => String(folder.id) === selectedId);

  return (
    <select
      id={id}
      name={name}
      required
      value={hasSelection ? selectedId : ""}
      onChange={(event) => setSelectedId(event.target.value)}
      className="input-field select-field w-full rounded-[6px] px-3 py-2 text-base"
    >
      <option value="" disabled>
        폴더를 선택하세요
      </option>
      {availableFolders.map((folder) => (
        <option key={folder.id} value={folder.id}>
          {folder.name}
        </option>
      ))}
    </select>
  );
}
