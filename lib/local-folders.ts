"use client";

import { saveStoredValue, useStoredValue } from "./local-storage";

// 폴더 이름은 DB에서 관리하고, 여기에는 삭제 내역(null)만 저장한다.
// 예시 폴더의 ID와 DB의 ID가 겹쳐도 이전 수정·삭제 내역이 적용되지 않도록 분리한다.
const storageKey = "onebite-link:folder-overrides";
type FolderChanges = Partial<Record<number, null>>;

function parseChanges(value: string | null | undefined): FolderChanges {
  const changes: FolderChanges = {};
  if (!value) return changes;

  try {
    for (const [id, name] of Object.entries(JSON.parse(value))) {
      if (Number.isInteger(Number(id)) && name === null) {
        changes[Number(id)] = name;
      }
    }
  } catch {
    return {};
  }
  return changes;
}

export function useFolderChanges() {
  return parseChanges(useStoredValue(storageKey));
}

export function deleteFolder(id: number) {
  const changes = parseChanges(localStorage.getItem(storageKey));
  changes[id] = null;
  saveStoredValue(storageKey, changes);
}
