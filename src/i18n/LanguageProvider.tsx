"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Locale } from "@/config/kindergarten";
import { dictionaries, type Dictionary } from "./translations";

/**
 * Language store.
 * - Default is ALWAYS Kazakh ("kz").
 * - Russian is enabled only by an explicit user choice, which is remembered in localStorage.
 * - We never look at navigator.language, geolocation, IP, region or OS settings.
 */
const STORAGE_KEY = "ayaru-lang";
const DEFAULT_LOCALE: Locale = "kz";
const listeners = new Set<() => void>();
/** In-memory value so switching works even when localStorage is blocked. */
let current: Locale | null = null;

function readStorage(): Locale {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "ru" || v === "kz" ? v : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

function readStored(): Locale {
  if (current === null) current = readStorage();
  return current;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      current = readStorage();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type Ctx = { locale: Locale; t: Dictionary; setLocale: (l: Locale) => void };
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readStored, () => DEFAULT_LOCALE);

  const setLocale = useCallback((l: Locale) => {
    current = l;
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage may be unavailable (private mode) — ignore */
    }
    listeners.forEach((cb) => cb());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "kz" ? "kk" : "ru";
  }, [locale]);

  const value = useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used inside <LanguageProvider>");
  return ctx;
}
