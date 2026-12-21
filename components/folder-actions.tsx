import ItemActionButton from "./item-action-button";

const actions = [
  { type: "edit", label: "폴더 수정" },
  { type: "delete", label: "폴더 삭제" },
] as const;

export type FolderAction = (typeof actions)[number]["type"];

type FolderActionsProps = {
  name: string;
  onAction: (action: FolderAction) => void;
};

export default function FolderActions({ name, onAction }: FolderActionsProps) {
  return (
    <div className="folder-actions absolute top-1/2 right-1 flex -translate-y-1/2">
      {actions.map(({ type, label }) => (
        <ItemActionButton
          key={type}
          action={type}
          name={name}
          label={label}
          onClick={() => onAction(type)}
          className="size-7"
        />
      ))}
    </div>
  );
}
