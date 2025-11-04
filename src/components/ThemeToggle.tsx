"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setMounted(true);
    const saved =
      (localStorage.getItem("theme") as "light" | "dark") || undefined;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const t = saved || (prefersDark ? "dark" : "light");
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label="Tema Değiştir"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/70 bg-white/60 text-zinc-700 backdrop-blur transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-800/60 dark:text-zinc-200"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
