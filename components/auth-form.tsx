"use client";

import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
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
  // 성공하면 true를 반환한다. 없으면 버튼은 아무 동작도 하지 않는다.
  onSubmit?: (data: FormData) => Promise<boolean>;
};

export default function AuthForm({ id, title, fields, footer, onSubmit }: AuthFormProps) {
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const [filled, setFilled] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSubmit || !filled || submitting.current) return;

    const form = event.currentTarget;
    submitting.current = true;
    setSaving(true);
    const succeeded = await onSubmit(new FormData(form));
    submitting.current = false;
    setSaving(false);
    if (succeeded) {
      // 이동한 뒤에도 페이지가 숨겨진 채 남으므로 입력한 비밀번호를 지운다.
      form.reset();
      setFilled(false);
    }
  }

  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <form
        noValidate
        onSubmit={handleSubmit}
        onChange={(event) => {
          setFilled([...new FormData(event.currentTarget).values()].every((value) => value !== ""));
        }}
        className="flex flex-col gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6"
      >
        {fields.map(({ name, label, ...input }) => (
          <FormField key={name} label={label} htmlFor={`${id}-${name}`}>
            <input
              id={`${id}-${name}`}
              name={name}
              required
              readOnly={saving}
              className="input-field min-w-0 rounded-[6px] px-3 py-2 text-base"
              {...input}
            />
          </FormField>
        ))}
        <button
          type={onSubmit ? "submit" : "button"}
          disabled={!!onSubmit && (!filled || saving)}
          className="btn-primary mt-2 cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          {saving ? "처리 중…" : title}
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
