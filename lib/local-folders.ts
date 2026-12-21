"use client";

import { useSyncExternalStore } from "react";
import type { Folder } from "./types";

type LocalFolder = {
  id: string;
  name: string;
};

type FolderChanges = {
  added: LocalFolder[];
  deletedIds: number[];
};

const storageKey = "onebite-link:folders";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(storageKey, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(storageKey, onChange);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function parseChanges(value: string | null): FolderChanges {
  const empty = { added: [], deletedIds: [] };
  if (!value) return empty;

  try {
    const data = JSON.parse(value);
    // 이전 버전은 직접 만든 폴더 배열만 저장했다.
    const added = Array.isArray(data) ? data : data?.added;
    return {
      added: Array.isArray(added)
        ? added.filter(
            (folder) =>
              typeof folder?.id === "string" &&
              folder.id.startsWith("local-") &&
              typeof folder.name === "string",
          )
        : [],
      deletedIds: Array.isArray(data?.deletedIds)
        ? data.deletedIds.filter(Number.isInteger)
        : [],
    };
  } catch {
    return empty;
  }
}

export function useFolderChanges() {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => undefined);
  return value === undefined ? undefined : parseChanges(value);
}

export function useFolders(defaultFolders: Folder[]) {
  const changes = useFolderChanges();
  if (!changes) return defaultFolders;

  return [
    ...defaultFolders.filter((folder) => !changes.deletedIds.includes(folder.id)),
    ...changes.added,
  ];
}

function saveChanges(changes: FolderChanges) {
  localStorage.setItem(storageKey, JSON.stringify(changes));
  // storage 이벤트는 변경이 일어난 탭에는 전달되지 않는다.
  window.dispatchEvent(new Event(storageKey));
}

export function addFolder(name: string) {
  const changes = parseChanges(localStorage.getItem(storageKey));
  changes.added.push({ id: `local-${crypto.randomUUID()}`, name });
  saveChanges(changes);
}

export function deleteFolder(id: number | string) {
  const changes = parseChanges(localStorage.getItem(storageKey));
  if (typeof id === "number") {
    if (!changes.deletedIds.includes(id)) changes.deletedIds.push(id);
  } else {
    changes.added = changes.added.filter((folder) => folder.id !== id);
  }
  saveChanges(changes);
}
