"use client";

import { useCallback, useSyncExternalStore } from "react";

export function useStoredValue(key: string) {
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener(key, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(key, onChange);
    };
  }, [key]);

  function getSnapshot() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  return useSyncExternalStore(subscribe, getSnapshot, () => undefined);
}

export function saveStoredValue(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  // storage 이벤트는 변경이 일어난 탭에는 전달되지 않는다.
  window.dispatchEvent(new Event(key));
}
