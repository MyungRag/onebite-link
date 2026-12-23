import type { Bookmark } from "./types";

export type BookmarkFields = Pick<Bookmark, "folderId" | "title" | "description">;
type BookmarkChanges = Partial<Record<number, BookmarkFields | null>>;

// 수정 가능한 필드만 저장하고 삭제한 링크는 null로 표시한다.
export function parseChanges(value: string | null | undefined): BookmarkChanges {
  const changes: BookmarkChanges = {};
  if (!value) return changes;

  try {
    for (const [key, fields] of Object.entries(JSON.parse(value) ?? {})) {
      const id = Number(key);
      if (!Number.isInteger(id)) continue;
      if (fields === null) {
        changes[id] = null;
      } else if (
        typeof fields === "object" &&
        "title" in fields && typeof fields.title === "string" &&
        "description" in fields && typeof fields.description === "string" &&
        "folderId" in fields && (fields.folderId === null || typeof fields.folderId === "number")
      ) {
        const { folderId, title, description } = fields;
        changes[id] = { folderId, title, description };
      }
    }
  } catch {
    return {};
  }
  return changes;
}

export function getVisibleBookmarks(initial: Bookmark[], changes: BookmarkChanges, folderId?: number) {
  // 폴더를 옮긴 링크도 새 위치에서 보이도록 수정 사항을 먼저 반영한다.
  const bookmarks: Bookmark[] = [];
  for (const item of initial) {
    const edit = changes[item.id];
    if (edit !== null) bookmarks.push(edit ? { ...item, ...edit } : item);
  }
  return folderId === undefined ? bookmarks : bookmarks.filter((item) => item.folderId === folderId);
}
