"use client";

import { useSyncExternalStore } from "react";

// One spring for everything that moves in response to a person, so the whole
// site shares a single physical feel.
export const SPRING = { type: "spring", bounce: 0, duration: 0.55 } as const;

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

// Motion's own useReducedMotion reads the real value on first client render,
// which mismatches the server's HTML wherever it changes markup or styles.
export function useCalm(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}
