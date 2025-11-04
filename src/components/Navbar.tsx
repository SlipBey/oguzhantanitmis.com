"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { pages } from "@/lib/content";

export function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 dark:border-white/10 bg-white/60 backdrop-blur supports-backdrop-filter:bg-white/60 dark:bg-black/40">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Oğuzhan Tanıtmış
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setOpen((v) => !v)}
            className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/70 bg-white/70 text-zinc-700 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-200"
            aria-label="Menü"
          >
            ☰
          </button>
          {pages.map((p) => (
            <Link
              key={p.key}
              href={p.href}
              className="hidden rounded-full border border-transparent px-3 py-1.5 text-sm text-zinc-700 transition hover:border-zinc-200 hover:bg-white/70 dark:text-zinc-300 dark:hover:border-white/10 dark:hover:bg-zinc-900/60 sm:inline"
            >
              {t(`nav.${p.key}`)}
            </Link>
          ))}
          <div className="mx-2 h-6 w-px bg-zinc-200 dark:bg-white/10" />
          <LangToggle />
          <ThemeToggle />
        </nav>
      </div>
      {open && (
        <div className="sm:hidden border-t border-zinc-200/70 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-zinc-900/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-3 text-sm">
            {pages.map((p) => (
              <Link
                key={p.key}
                href={p.href}
                className="rounded-lg px-3 py-2 text-zinc-700 hover:bg-white/70 dark:text-zinc-300 dark:hover:bg-zinc-800/60"
                onClick={() => setOpen(false)}
              >
                {t(`nav.${p.key}`)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
