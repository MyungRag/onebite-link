type FolderSelectProps = {
  id: string;
  name: string;
  folders: { id: number | string; name: string }[];
  value: string;
  onChange: (id: string) => void;
};

export default function FolderSelect({ id, name, folders, value, onChange }: FolderSelectProps) {
  const hasSelection = folders.some((folder) => String(folder.id) === value);

  return (
    <select
      id={id}
      name={name}
      required
      value={hasSelection ? value : ""}
      onChange={(event) => onChange(event.target.value)}
      className="input-field select-field w-full rounded-[6px] px-3 py-2 text-base"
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
