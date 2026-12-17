"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";

const KEY = "mj-lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  try {
    current = window.localStorage.getItem(KEY) === "ta" ? "ta" : "en";
  } catch {
    // Storage is blocked in some private modes.
    current = "en";
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLanguage(next: Lang) {
  current = next;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {}
  listeners.forEach((listener) => listener());
}

export function useLanguage(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en");
}
