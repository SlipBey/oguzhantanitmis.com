"use client";

import { Section } from "@/components/Section";
import { motion } from "framer-motion";
import { email, socials } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import React from "react";
import Link from "next/link";

export default function ContactClient() {
  const { t } = useI18n();
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const subject = `İletişim: ${name ?? ""}`;
    const body = `Merhaba Oğuzhan,\n\n${fd.get("message")}\n\nİsim: ${name}\nE‑posta: ${fd.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="min-h-screen bg-white pb-20 pt-24 dark:bg-black">
      <Section
        kicker={t("contact.kicker")}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
      >
        <div className="grid grid-cols-1 gap-8">
          <motion.form
            onSubmit={onSubmit}
            className="rounded-2xl border border-zinc-200/60 bg-white/70 p-6 backdrop-blur dark:border-white/10 dark:bg-zinc-900/50"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid gap-4">
              <div>
                <label className="mb-1 block text-sm text-zinc-600 dark:text-zinc-300">
                  {t("contact.name")}
                </label>
                <input
                  name="name"
                  className="w-full rounded-xl border border-zinc-200/70 bg-white/80 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-400 dark:border-white/10 dark:bg-zinc-800/60"
                  placeholder={t("contact.placeholder.name")}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-zinc-600 dark:text-zinc-300">
                  {t("contact.email")}
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-zinc-200/70 bg-white/80 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-400 dark:border-white/10 dark:bg-zinc-800/60"
                  placeholder={t("contact.placeholder.email")}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-zinc-600 dark:text-zinc-300">
                  {t("contact.message")}
                </label>
                <textarea
                  name="message"
                  rows={6}
                  required
                  className="w-full resize-none rounded-xl border border-zinc-200/70 bg-white/80 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-400 dark:border-white/10 dark:bg-zinc-800/60"
                  placeholder={t("contact.placeholder.message")}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow transition hover:-translate-y-px hover:shadow-lg dark:bg-zinc-100 dark:text-black"
                >
                  {t("contact.submit")}
                </button>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t("contact.note")}
                </span>
              </div>
              <div className="mt-6 h-px w-full bg-zinc-200 dark:bg-white/10" />
              <div className="flex flex-wrap items-center gap-3 text-zinc-600 dark:text-zinc-300">
                {socials.map((s, idx) => (
                  <Link
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/70 bg-white/70 backdrop-blur transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/60"
                  >
                    <s.icon />
                  </Link>
                ))}
              </div>
            </div>
          </motion.form>
        </div>
      </Section>
    </main>
  );
}
