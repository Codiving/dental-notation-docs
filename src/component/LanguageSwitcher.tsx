"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, text, setLocale } = useLanguage();
  return (
    <div
      className="languageSwitcher"
      role="group"
      aria-label={text.languageLabel}
    >
      <button
        type="button"
        lang="ko"
        aria-pressed={locale === "ko"}
        onClick={() => setLocale("ko")}
      >
        한국어
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        English
      </button>
    </div>
  );
}
