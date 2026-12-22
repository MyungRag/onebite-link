"use client";

import { getVisibleBookmarks, parseDefaultChanges, type BookmarkFields } from "./bookmark-changes";
import { saveStoredValue, useStoredValue } from "./local-storage";
import type { Bookmark, LinkMetadata } from "./types";

const storageKey = "onebite-link:bookmarks";
const defaultChangesKey = "onebite-link:bookmark-changes";
const legacyDeletedIdsKey = "onebite-link:deleted-bookmark-ids";

// 기존 예시 폴더의 숫자 ID와 새 DB 폴더를 구분한다.
export function bookmarkFolderId(id: number) {
  return `folder-${id}`;
}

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

function saveDefaultChange(id: number, fields: BookmarkFields | null) {
  const changes = parseDefaultChanges(
    localStorage.getItem(defaultChangesKey) ?? localStorage.getItem(legacyDeletedIdsKey),
  );
  if (changes[id] === null) return;
  changes[id] = fields;
  saveStoredValue(defaultChangesKey, changes);
}

export function useBookmarks(initial: Bookmark[], folderId?: Bookmark["folderId"]) {
  const stored = parseBookmarks(useStoredValue(storageKey));
  const changes = useStoredValue(defaultChangesKey);
  const deletedIds = useStoredValue(legacyDeletedIdsKey);
  return getVisibleBookmarks(initial, stored, parseDefaultChanges(changes ?? deletedIds), folderId);
}

export function addBookmark(metadata: LinkMetadata, folderId: Bookmark["folderId"]) {
  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  bookmarks.unshift({ ...metadata, id: crypto.randomUUID(), folderId });
  saveStoredValue(storageKey, bookmarks);
}

export function updateBookmark(id: Bookmark["id"], { folderId, title, description }: BookmarkFields) {
  const fields = { folderId, title, description };
  if (typeof id === "number") return saveDefaultChange(id, fields);

  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  const bookmark = bookmarks.find((item) => item.id === id);
  if (!bookmark) return;
  Object.assign(bookmark, fields);
  saveStoredValue(storageKey, bookmarks);
}

export function deleteBookmark(id: Bookmark["id"]) {
  if (typeof id === "number") return saveDefaultChange(id, null);

  const bookmarks = parseBookmarks(localStorage.getItem(storageKey));
  saveStoredValue(storageKey, bookmarks.filter((bookmark) => bookmark.id !== id));
}
