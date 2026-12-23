import Link from "next/link";
import FormField from "./form-field";

type AuthFormProps = {
  // 이동한 뒤에도 이전 페이지가 숨겨진 채 남으므로 입력칸의 ID를 폼마다 구분한다.
  id: string;
  title: string;
  fields: {
    name: string;
    label: string;
    type: "email" | "password";
    autoComplete: string;
    placeholder: string;
  }[];
  footer: { text: string; label: string; href: "/login" | "/signup" };
};

export default function AuthForm({ id, title, fields, footer }: AuthFormProps) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <form className="flex flex-col gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6">
        {fields.map(({ name, label, ...input }) => (
          <FormField key={name} label={label} htmlFor={`${id}-${name}`}>
            <input
              id={`${id}-${name}`}
              name={name}
              required
              className="input-field min-w-0 rounded-[6px] px-3 py-2 text-base"
              {...input}
            />
          </FormField>
        ))}
        {/* 기능을 연결하기 전에 submit으로 두면 비밀번호가 URL에 노출된다. */}
        <button
          type="button"
          className="btn-primary mt-2 cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          {title}
        </button>
      </form>
      <p className="mt-4 text-center text-sm leading-[1.4] text-[var(--text-sub)]">
        {footer.text}{" "}
        <Link href={footer.href} className="link-accent font-medium">
          {footer.label}
        </Link>
      </p>
    </>
  );
}
