"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Locale, Messages, messages } from "./messages";

const storageKey = "dental-notation-language";
const isLocale = (value: unknown): value is Locale =>
  value === "ko" || value === "en";

const LanguageContext = createContext<{
  locale: Locale;
  text: Messages;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Match server rendering on the first client render before restoring a preference.
  const [locale, updateLocale] = useState<Locale>("ko");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (isLocale(stored)) updateLocale(stored);
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey && isLocale(event.newValue))
        updateLocale(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].pageTitle;
  }, [locale]);

  const setLocale = (next: Locale) => {
    updateLocale(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Keep the current page usable without persistent storage.
    }
  };

  return (
    <LanguageContext.Provider
      value={{ locale, text: messages[locale], setLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
