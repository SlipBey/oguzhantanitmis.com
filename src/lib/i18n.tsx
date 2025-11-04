"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { dict, type Lang } from "@/lib/dict";

function translate(key: string, lang: Lang): string {
  return dict[key]?.[lang] ?? key;
}

type I18nValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const I18nCtx = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("tr");
  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    let initial: Lang | null = saved;
    if (!initial) {
      try {
        const nav = (navigator?.language || "").toLowerCase();
        initial = nav.startsWith("tr") ? "tr" : "en";
      } catch {}
    }
    const finalLang: Lang = initial || "en";
    setLangState(finalLang);
    document.documentElement.setAttribute("lang", finalLang);
    localStorage.setItem("lang", finalLang);
    try {
      document.cookie = `lang=${finalLang}; path=/; max-age=31536000; samesite=lax`;
    } catch {}
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.setAttribute("lang", l);
    try {
      document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    } catch {}
  }, []);
  const t = useCallback((key: string) => translate(key, lang), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
