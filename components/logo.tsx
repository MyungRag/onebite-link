import Link from "next/link";

const sizes = {
  small: { text: "text-base", mark: "h-6 w-6 text-xs" },
  large: { text: "text-2xl", mark: "h-9 w-9 text-lg" },
};

export default function Logo({ size = "small" }: { size?: keyof typeof sizes }) {
  const { text, mark } = sizes[size];

  return (
    <Link href="/" className={`flex items-center gap-2 font-semibold text-[var(--text)] ${text}`}>
      <span
        aria-hidden="true"
        className={`flex items-center justify-center rounded-md bg-[var(--text)] font-bold text-[var(--surface)] ${mark}`}
      >
        한
      </span>
      한입 링크
    </Link>
  );
}
