import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { SupportedLang, LanguageOption } from "../types";
import { SUPPORTED_LANGUAGES } from "../data/content";
import { LocaleBundle } from "./types";
import { LOCALE_BUNDLES } from "./locales";

interface LanguageContextValue {
  lang: SupportedLang;
  langOption: LanguageOption;
  dir: "ltr" | "rtl";
  setLang: (next: SupportedLang) => void;
  t: LocaleBundle;
  formatKRW: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY_LANG = "connect_smart_flyer_lang";

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG) as SupportedLang | null;
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return "ko";
  });

  const langOption = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];
  const dir = langOption.dir;
  const t = LOCALE_BUNDLES[lang] || LOCALE_BUNDLES.ko;

  // Apply lang and dir (including RTL for Arabic) to <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, dir]);

  const setLang = useCallback((next: SupportedLang) => {
    setLangState(next);
  }, []);

  const formatKRW = useCallback(
    (amount: number) => {
      const formatted = amount.toLocaleString("en-US");
      if (lang === "ko" || lang === "ja" || lang === "zh") {
        return `${formatted}${t.currencyUnit}`;
      }
      return `${t.currencyUnit}${formatted}`;
    },
    [lang, t.currencyUnit]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        langOption,
        dir,
        setLang,
        t,
        formatKRW,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
