"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-24 sm:grid-cols-2">
      <div>
        <motion.span
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-white/70 px-3 py-1 text-xs text-zinc-600 backdrop-blur dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-300"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          {t("hero.badge")}
        </motion.span>
        <motion.h1
          className="mt-4 text-balance text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("hero.title")}
        </motion.h1>
        <motion.p
          className="mt-4 max-w-xl text-pretty text-lg text-zinc-600 dark:text-zinc-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {t("hero.subtitle")}
        </motion.p>
        <motion.div
          className="mt-6 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white shadow transition hover:-translate-y-px hover:shadow-lg dark:bg-zinc-100 dark:text-black"
          >
            {t("hero.cta.featured")}
          </Link>
          <Link
            href="#iletisim"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200/70 bg-white/70 px-5 py-3 text-sm font-medium text-zinc-700 backdrop-blur transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-200"
          >
            {t("hero.cta.contact")}
          </Link>
        </motion.div>
      </div>
      <div className="relative">
        <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-4xl border border-zinc-200/70 bg-linear-to-br from-indigo-500/15 via-transparent to-pink-500/15 p-2 shadow-[0_20px_80px_rgba(0,0,0,.08)] dark:border-white/10 sm:w-80">
          <div className="relative h-full w-full overflow-hidden rounded-3xl bg-white/70 backdrop-blur dark:bg-zinc-900/50">
            <Image
              src="/avatar.svg"
              alt="Oğuzhan Tanıtmış"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute -left-10 -top-6 hidden h-24 w-24 animate-spin-slow rounded-full border-2 border-dashed border-indigo-400/40 sm:block" />
        <div className="pointer-events-none absolute -right-6 bottom-8 hidden h-14 w-14 animate-float rounded-xl bg-linear-to-br from-emerald-400/40 to-cyan-400/40 sm:block" />
      </div>
    </section>
  );
}
