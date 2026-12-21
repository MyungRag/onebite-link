"use client";

import { saveStoredValue, useStoredValue } from "./local-storage";
import type { Bookmark, LinkMetadata } from "./types";

const storageKey = "onebite-link:bookmarks";
const deletedIdsKey = "onebite-link:deleted-bookmark-ids";

function isWebUrl(value: unknown) {
  return typeof value === "string" && /^https?:\/\//i.test(value) && URL.canParse(value);
}

export function isLinkMetadata(value: unknown): value is LinkMetadata {
  if (!value || typeof value !== "object") return false;
  return (
    "title" in value && typeof value.title === "string" &&
    "description" in value && typeof value.description === "string" &&
    "url" in value && isWebUrl(value.url) &&
    (!("thumbnail" in value) || isWebUrl(value.thumbnail))
  );
}

function parseBookmarks(value: string | null | undefined): Bookmark[] {
  if (!value) return [];
  try {
    const data = JSON.parse(value);
    if (!Array.isArray(data)) return [];
    return data.filter((item) =>
      typeof item?.id === "string" &&
      (typeof item.folderId === "string" || Number.isInteger(item.folderId)) &&
      isLinkMetadata(item)
    );
  } catch {
    return [];
  }
}

// 기본 링크는 정적 데이터이므로 삭제한 ID만 별도로 보관한다.
function parseDeletedIds(value: string | null | undefined): number[] {
  if (!value) return [];
  try {
    const ids = JSON.parse(value);
    return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

export function useBookmarks(initial: Bookmark[], folderId?: Bookmark["folderId"]) {
  const stored = parseBookmarks(useStoredValue(storageKey));
  const deletedIds = parseDeletedIds(useStoredValue(deletedIdsKey));
  const added = folderId === undefined ? stored : stored.filter((item) => item.folderId === folderId);
  const remaining = initial.filter(({ id }) => typeof id !== "number" || !deletedIds.includes(id));
  return [...added, ...remaining];
}

export function addBookmark(metadata: LinkMetadata, folderId: Bookmark["folderId"]) {
  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  bookmarks.unshift({ ...metadata, id: crypto.randomUUID(), folderId });
  saveStoredValue(storageKey, bookmarks);
}

export function deleteBookmark(id: Bookmark["id"]) {
  if (typeof id === "number") {
    const deletedIds = parseDeletedIds(localStorage.getItem(deletedIdsKey));
    if (!deletedIds.includes(id)) saveStoredValue(deletedIdsKey, [...deletedIds, id]);
    return;
  }

  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  saveStoredValue(storageKey, bookmarks.filter((bookmark) => bookmark.id !== id));
}
