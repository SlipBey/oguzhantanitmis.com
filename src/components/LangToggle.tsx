"use client";

import { useI18n } from "@/lib/i18n";

export function LangToggle() {
  const { lang, setLang } = useI18n();
  const toggle = () => setLang(lang === "tr" ? "en" : "tr");
  return (
    <button
      onClick={toggle}
      aria-label="Dili Değiştir"
      className="inline-flex h-8 items-center justify-center gap-1 rounded-full border border-zinc-200/70 bg-white/60 px-3 text-xs text-zinc-700 backdrop-blur transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-800/60 dark:text-zinc-200"
    >
      {lang.toUpperCase()}
    </button>
  );
}
