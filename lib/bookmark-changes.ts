import type { Bookmark } from "./types";

type BookmarkChanges = Partial<Record<number, null>>;

// 링크 정보는 DB에서 관리하고, 여기서는 삭제한 링크(null)만 다룬다.
export function parseChanges(value: string | null | undefined): BookmarkChanges {
  const changes: BookmarkChanges = {};
  if (!value) return changes;

  try {
    for (const [key, change] of Object.entries(JSON.parse(value) ?? {})) {
      const id = Number(key);
      if (Number.isInteger(id) && change === null) changes[id] = null;
    }
  } catch {
    return {};
  }
  return changes;
}

export function getVisibleBookmarks(initial: Bookmark[], changes: BookmarkChanges, folderId?: number) {
  return initial.filter((item) =>
    changes[item.id] !== null && (folderId === undefined || item.folderId === folderId)
  );
}
