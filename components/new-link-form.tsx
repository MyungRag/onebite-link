"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { isLinkMetadata } from "@/lib/link-metadata";
import type { LinkMetadata } from "@/lib/types";
import { createClient } from "@/utils/supabase/client";
import { useFolders } from "./folder-provider";
import FolderSelect from "./folder-select";
import FormField from "./form-field";
import UrlInput from "./url-input";

async function fetchMetadata(url: string, signal: AbortSignal): Promise<LinkMetadata | { error: string }> {
  try {
    const response = await fetch("/api/og", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
      signal,
    });
    const result = await response.json();
    if (response.ok && isLinkMetadata(result)) return result;
    if (typeof result?.error === "string") return { error: result.error };
  } catch {
    // 네트워크 오류와 JSON이 아닌 응답은 동일하게 처리한다.
  }
  return { error: "링크 정보를 가져오지 못했습니다. 다시 시도해 주세요." };
}

async function saveLink({ url, title, description, thumbnail }: LinkMetadata, folderId: number) {
  const { error } = await createClient().from("links").insert({
    url,
    title,
    description,
    thumbnail_url: thumbnail ?? null,
    folder_id: folderId,
  });
  if (!error) return null;
  // 외래 키 위반은 저장하는 사이에 폴더가 삭제된 경우다.
  return error.code === "23503"
    ? "선택한 폴더가 삭제되었습니다. 다른 폴더를 선택해 주세요."
    : "링크를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}

export default function NewLinkForm() {
  const router = useRouter();
  const availableFolders = useFolders() ?? [];
  const submitting = useRef(false);
  const [request, setRequest] = useState<AbortController | null>(null);
  const [folderId, setFolderId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => () => request?.abort(), [request]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const url = new FormData(form).get("url");
    const folder = availableFolders.find((item) => String(item.id) === folderId);
    if (typeof url !== "string" || !url || !folder) return;

    submitting.current = true;
    setError("");
    const controller = new AbortController();
    setRequest(controller);
    const metadata = await fetchMetadata(url, controller.signal);
    // 정보를 가져오는 중에 다른 페이지로 이동했다면 저장하지 않는다.
    const cancelled = controller.signal.aborted;
    let saveError: string | null = null;
    if (!cancelled) {
      saveError = "error" in metadata ? metadata.error : await saveLink(metadata, folder.id);
    }
    // 저장하는 중에 이동했다면 이동한 페이지에 머무른다.
    const left = controller.signal.aborted;
    submitting.current = false;
    setRequest(null);
    if (cancelled) return;
    if (saveError) {
      setError(saveError);
      return;
    }

    form.reset();
    setFolderId("");
    if (!left) router.replace(`/folder/${folder.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6">
      <fieldset disabled={!!request} className="flex min-w-0 flex-col gap-4">
        <FormField label="링크" htmlFor="url">
          <UrlInput id="url" name="url" />
        </FormField>
        <FormField label="폴더" htmlFor="folderId">
          <FolderSelect
            id="folderId"
            name="folderId"
            folders={availableFolders}
            value={folderId}
            onChange={setFolderId}
          />
        </FormField>
        {error && <p role="alert" className="text-sm text-[var(--danger)]">{error}</p>}
        <button
          type="submit"
          className="btn-primary mt-2 cursor-pointer self-end rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          {request ? "저장 중…" : "확인"}
        </button>
      </fieldset>
    </form>
  );
}
