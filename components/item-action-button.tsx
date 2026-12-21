const icons = {
  edit: "M14.5 5.5l4 4M4 16 16.5 3.5a2.83 2.83 0 0 1 4 4L8 20l-5 1z",
  delete: "M3 6h18M9 6V3h6v3M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7",
};

type ItemActionButtonProps = {
  action: keyof typeof icons;
  name: string;
  label: string;
  className: string;
  onClick: () => void;
};

export default function ItemActionButton({ action, name, label, className, onClick }: ItemActionButtonProps) {
  return (
    <button
      type="button"
      data-action={action}
      aria-label={`${name} ${label}`}
      aria-haspopup="dialog"
      title={label}
      onClick={onClick}
      className={`item-action flex cursor-pointer items-center justify-center rounded-[6px] ${className}`}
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
        <path d={icons[action]} />
      </svg>
    </button>
  );
}
