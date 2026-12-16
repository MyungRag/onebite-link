import type { Folder } from "@/lib/types";

type FolderSelectProps = {
  id: string;
  name: string;
  folders: Folder[];
};

export default function FolderSelect({ id, name, folders }: FolderSelectProps) {
  return (
    <select
      id={id}
      name={name}
      required
      defaultValue=""
      className="input-field select-field rounded-[6px] px-3 py-2 text-base"
    >
      <option value="" disabled>
        폴더를 선택하세요
      </option>
      {folders.map((folder) => (
        <option key={folder.id} value={folder.id}>
          {folder.name}
        </option>
      ))}
    </select>
  );
}
