"use client";

import { getVisibleBookmarks, parseChanges, type BookmarkFields } from "./bookmark-changes";
import { saveStoredValue, useStoredValue } from "./local-storage";
import type { Bookmark } from "./types";

// 예시 링크의 ID와 DB의 ID가 겹쳐도 이전 수정·삭제 내역이 적용되지 않도록 분리한다.
const storageKey = "onebite-link:link-overrides";

function saveChange(id: number, fields: BookmarkFields | null) {
  const changes = parseChanges(localStorage.getItem(storageKey));
  if (changes[id] === null) return;
  changes[id] = fields;
  saveStoredValue(storageKey, changes);
}

export function useBookmarks(initial: Bookmark[], folderId?: number) {
  return getVisibleBookmarks(initial, parseChanges(useStoredValue(storageKey)), folderId);
}

export function updateBookmark(id: number, { folderId, title, description }: BookmarkFields) {
  saveChange(id, { folderId, title, description });
}

export function deleteBookmark(id: number) {
  saveChange(id, null);
}
