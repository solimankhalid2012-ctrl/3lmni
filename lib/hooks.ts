"use client";

import { useCallback, useSyncExternalStore } from "react";

/** React 19 store for a single localStorage-backed value. */
function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/** Read a localStorage key on the client (null on failure). */
export function readStoredString(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Write a localStorage key and notify subscribers in the same tab. */
export function writeStoredString(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    window.dispatchEvent(new StorageEvent("storage", { key }));
  } catch {
    /* private mode — ignore */
  }
}

/**
 * Subscribe to a localStorage value. Returns `serverValue` during SSR /
 * hydration so server and client HTML always match.
 */
export function useStoredString(key: string, serverValue: string | null) {
  return useSyncExternalStore(
    subscribeToStorage,
    useCallback(() => readStoredString(key), [key]),
    () => serverValue,
  );
}
