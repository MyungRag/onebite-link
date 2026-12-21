"use client";

import { useSyncExternalStore } from "react";

type LocalFolder = {
  id: string;
  name: string;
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

function parseFolders(value: string | null): LocalFolder[] {
  if (!value) return [];

  try {
    const folders = JSON.parse(value);
    if (!Array.isArray(folders)) return [];
    return folders.filter(
      (folder) =>
        typeof folder?.id === "string" &&
        folder.id.startsWith("local-") &&
        typeof folder.name === "string",
    );
  } catch {
    return [];
  }
}

export function useLocalFolders() {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => undefined);
  return value === undefined ? undefined : parseFolders(value);
}

export function addFolder(name: string) {
  const folders = parseFolders(localStorage.getItem(storageKey));
  const folder = { id: `local-${crypto.randomUUID()}`, name };
  localStorage.setItem(storageKey, JSON.stringify([...folders, folder]));
  // storage 이벤트는 변경이 일어난 탭에는 전달되지 않는다.
  window.dispatchEvent(new Event(storageKey));
}
