"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "id" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Import translations
import { translations } from "../lib/translations";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lotus_language") as Language;
    if (saved === "id" || saved === "en") {
      setLanguageState(saved);
    }
    setMounted(true);
  }, []);

  // Keep <html lang> in step so screen readers pronounce the text correctly.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lotus_language", lang);
  };

  // Looks the key up in the active language, then in Indonesian. A key that
  // exists in neither returns undefined (never the key itself), so
  // an `||` fallback after a lookup works; scripts/check-i18n.mjs catches such keys in lint.
  const t = (key: string) => {
    const lookup = (lang: Language) =>
      key.split(".").reduce<any>(
        (acc, k) => (acc && typeof acc === "object" && k in acc ? acc[k] : undefined),
        translations[lang]
      );
    const value = lookup(language) ?? lookup("id");
    if (value === undefined && process.env.NODE_ENV !== "production") {
      console.warn(`[i18n] missing translation key: ${key}`);
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
