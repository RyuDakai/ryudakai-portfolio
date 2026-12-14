"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { PORTFOLIO_DATA, type Language, type PortfolioDictionary } from "@/lib/portfolio-data";

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: PortfolioDictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("es");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bm-portfolio-lang");
      if (saved === "es" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("bm-portfolio-lang", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "es" ? "en" : "es");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: PORTFOLIO_DATA[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
