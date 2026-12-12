"use client";

import { useLanguage } from "@/components/LanguageContext";

/** First focusable element on every page: jumps past the header to <main>. */
export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-bold focus:text-cream focus:shadow-warm"
    >
      {t("a11y.skipToContent")}
    </a>
  );
}
