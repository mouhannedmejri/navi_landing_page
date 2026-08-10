import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en, fr, type Translation } from "./translations";

export type Lang = "en" | "fr";

const DICTS: Record<Lang, Translation> = { en, fr };
const STORAGE_KEY = "navi-lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Translation };

const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Shorthand: the active dictionary. */
export function useT(): Translation {
  return useContext(LanguageContext).t;
}
