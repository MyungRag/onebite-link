"use client";

import { saveStoredValue, useStoredValue } from "./local-storage";
import type { Bookmark, LinkMetadata } from "./types";

const storageKey = "onebite-link:bookmarks";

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

export function useBookmarks(initial: Bookmark[], folderId?: Bookmark["folderId"]) {
  const stored = parseBookmarks(useStoredValue(storageKey));
  const added = folderId === undefined ? stored : stored.filter((item) => item.folderId === folderId);
  return [...added, ...initial];
}

export function addBookmark(metadata: LinkMetadata, folderId: Bookmark["folderId"]) {
  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  bookmarks.unshift({ ...metadata, id: crypto.randomUUID(), folderId });
  saveStoredValue(storageKey, bookmarks);
}
