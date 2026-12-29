"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import FormField from "./form-field";
import Toast from "./toast";

type AuthFormProps = {
  // 이동한 뒤에도 이전 페이지가 숨겨진 채 남으므로 입력칸의 ID를 폼마다 구분한다.
  id: string;
  title: string;
  // 제출 버튼의 문구가 제목과 다를 때 지정한다.
  submitLabel?: string;
  fields: {
    name: string;
    label: string;
    type: "email" | "password";
    autoComplete: string;
    placeholder: string;
  }[];
  footer?: { text: string; label: string; href: "/login" | "/signup" | "/forgot-password" }[];
  // 실패하면 화면에 표시할 오류 메시지를, 성공하면 null을 반환한다.
  onSubmit: (data: FormData) => Promise<string | null>;
  // 성공하면 실행한다. 지정하지 않으면 인덱스 페이지로 이동한다.
  onSuccess?: () => void;
  // 제출 버튼 바로 아래에 표시한다.
  children?: ReactNode;
};

export default function AuthForm({
  id,
  title,
  submitLabel = title,
  fields,
  footer = [],
  onSubmit,
  onSuccess,
  children,
}: AuthFormProps) {
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const [filled, setFilled] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || submitting.current) return;

    submitting.current = true;
    setSaving(true);
    setToast(null);
    const error = await onSubmit(new FormData(event.currentTarget));
    if (!error && !onSuccess) {
      // 로그인 전에 미리 불러온 인덱스 페이지는 로그인 페이지로 리다이렉트된 결과라서 새로 불러온다.
      window.location.replace("/");
      return;
    }
    submitting.current = false;
    setSaving(false);
    if (error) setToast({ id: Date.now(), message: error });
    else onSuccess?.();
  }

  return (
    <>
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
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
          type="submit"
          disabled={!filled || saving}
          className="btn-primary mt-2 cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          {saving ? "처리 중…" : submitLabel}
        </button>
        {children}
      </form>
      {footer.map(({ text, label, href }) => (
        <p key={href} className="mt-4 text-center text-sm leading-[1.4] text-[var(--text-sub)]">
          {text}{" "}
          <Link href={href} className="link-accent font-medium">
            {label}
          </Link>
        </p>
      ))}
    </>
  );
}
