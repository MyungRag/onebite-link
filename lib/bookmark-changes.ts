import type { Bookmark } from "./types";

export type BookmarkFields = Pick<Bookmark, "folderId" | "title" | "description">;
type DefaultChanges = Partial<Record<number, BookmarkFields | null>>;

// 기본 링크는 수정 가능한 필드만 저장하고 삭제한 링크는 null로 표시한다.
export function parseDefaultChanges(value: string | null | undefined): DefaultChanges {
  const changes: DefaultChanges = {};
  if (!value) return changes;

  try {
    const data = JSON.parse(value);
    // 이전 버전은 삭제한 기본 링크의 ID 배열만 저장했다.
    if (Array.isArray(data)) {
      for (const id of data) {
        if (Number.isInteger(id)) changes[id] = null;
      }
      return changes;
    }

    for (const [key, fields] of Object.entries(data ?? {})) {
      const id = Number(key);
      if (!Number.isInteger(id)) continue;
      if (fields === null) {
        changes[id] = null;
      } else if (
        typeof fields === "object" &&
        "title" in fields && typeof fields.title === "string" &&
        "description" in fields && typeof fields.description === "string" &&
        "folderId" in fields && (typeof fields.folderId === "string" || typeof fields.folderId === "number")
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

export function getVisibleBookmarks(
  initial: Bookmark[],
  added: Bookmark[],
  changes: DefaultChanges,
  folderId?: Bookmark["folderId"],
) {
  // 폴더를 옮긴 기본 링크도 새 위치에서 보이도록 수정 사항을 먼저 반영한다.
  const bookmarks = [...added];
  for (const item of initial) {
    const edit = typeof item.id === "number" ? changes[item.id] : undefined;
    if (edit !== null) bookmarks.push(edit ? { ...item, ...edit } : item);
  }
  return folderId === undefined ? bookmarks : bookmarks.filter((item) => item.folderId === folderId);
}
