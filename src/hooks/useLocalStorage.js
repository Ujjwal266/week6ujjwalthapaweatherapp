import { useEffect, useState } from "react";

function readValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    // Storage blocked, or the stored JSON is corrupted: use the default.
    return fallback;
  }
}

/**
 * useState that persists to localStorage.
 * - Lazy initialiser reads storage once on mount (no effect-driven re-render loop).
 * - The write effect depends only on [key, value], so it runs only on real changes.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [key, value]);

  return [value, setValue];
}
