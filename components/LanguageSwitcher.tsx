"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (
          options: { pageLanguage: string; autoDisplay: boolean },
          elementId: string
        ) => void;
      };
    };
  }
}

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "mr", label: "मराठी (Marathi)" },
  { code: "bn", label: "বাংলা (Bengali)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "te", label: "తెలుగు (Telugu)" },
  { code: "gu", label: "ગુજરાતી (Gujarati)" },
];

export function LanguageSwitcher({ idSuffix = "header" }: { idSuffix?: string }) {
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    const saved = sessionStorage.getItem("koffee_lang");
    if (saved) {
      setSelectedLang(saved);
    }

    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en", autoDisplay: false },
          "google_translate_element"
        );
      }
    };
  }, []);

  function handleChange(langCode: string) {
    setSelectedLang(langCode);
    sessionStorage.setItem("koffee_lang", langCode);

    if (langCode === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
      window.location.reload();
      return;
    }

    const cookieVal = `/en/${langCode}`;
    document.cookie = `googtrans=${cookieVal}; path=/;`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=.${window.location.hostname};`;

    const selectEl = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (selectEl) {
      selectEl.value = langCode;
      selectEl.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  }

  return (
    <div className="inline-flex flex-col gap-1">
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      {idSuffix === "header" && (
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      )}
      <div className="inline-flex items-center gap-2">
        <label
          htmlFor={`lang-select-${idSuffix}`}
          className="text-sm text-[var(--text-muted)]"
        >
          Language:
        </label>
        <select
          id={`lang-select-${idSuffix}`}
          value={selectedLang}
          onChange={(e) => handleChange(e.target.value)}
          className="min-h-[44px] rounded-lg border border-[var(--border-paper)] bg-[var(--bg-raised)] px-2.5 py-1 text-sm text-[var(--text-ink)]"
          aria-label="Choose language"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
      {selectedLang !== "en" && (
        <p className="text-xs text-[var(--text-muted)]">
          Translated automatically by Google. Some wording may differ.
        </p>
      )}
    </div>
  );
}
