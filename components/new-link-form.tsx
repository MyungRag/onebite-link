"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { addBookmark, isLinkMetadata } from "@/lib/local-bookmarks";
import { useFolders } from "@/lib/local-folders";
import type { Folder, LinkMetadata } from "@/lib/types";
import FolderSelect from "./folder-select";
import FormField from "./form-field";
import UrlInput from "./url-input";

type NewLinkFormProps = {
  folders: Folder[];
};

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

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  const router = useRouter();
  const availableFolders = useFolders(folders);
  const [request, setRequest] = useState<AbortController | null>(null);
  const [folderId, setFolderId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => () => request?.abort(), [request]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request) return;

    const form = event.currentTarget;
    const url = new FormData(form).get("url");
    const folder = availableFolders.find((item) => String(item.id) === folderId);
    if (typeof url !== "string" || !url || !folder) return;

    setError("");
    const controller = new AbortController();
    setRequest(controller);
    const metadata = await fetchMetadata(url, controller.signal);
    setRequest(null);
    if (controller.signal.aborted) return;
    if ("error" in metadata) {
      setError(metadata.error);
      return;
    }

    const select = form.elements.namedItem("folderId");
    if (!(select instanceof HTMLSelectElement) || select.value !== folderId) {
      setError("선택한 폴더가 삭제되었습니다. 다른 폴더를 선택해 주세요.");
      return;
    }
    try {
      addBookmark(metadata, folder.id);
    } catch {
      setError("링크를 저장하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.");
      return;
    }
    form.reset();
    setFolderId("");
    router.replace(`/folder/${encodeURIComponent(folderId)}`);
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
