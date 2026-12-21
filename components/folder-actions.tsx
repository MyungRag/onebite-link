const actions = [
  {
    type: "edit",
    label: "폴더 수정",
    path: "M14.5 5.5l4 4M4 16 16.5 3.5a2.83 2.83 0 0 1 4 4L8 20l-5 1z",
  },
  {
    type: "delete",
    label: "폴더 삭제",
    path: "M3 6h18M9 6V3h6v3M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7",
  },
] as const;

export type FolderAction = (typeof actions)[number]["type"];

type FolderActionsProps = {
  name: string;
  onAction: (action: FolderAction) => void;
};

export default function FolderActions({ name, onAction }: FolderActionsProps) {
  return (
    <div className="folder-actions absolute top-1/2 right-1 flex -translate-y-1/2">
      {actions.map(({ type, label, path }) => (
        <button
          key={type}
          type="button"
          data-action={type}
          aria-label={`${name} ${label}`}
          aria-haspopup="dialog"
          title={label}
          onClick={() => onAction(type)}
          className="folder-action flex size-7 cursor-pointer items-center justify-center rounded-[6px]"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={path} />
          </svg>
        </button>
      ))}
    </div>
  );
}
