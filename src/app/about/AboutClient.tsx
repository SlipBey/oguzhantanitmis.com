"use client";

import { Section } from "@/components/Section";
import Image from "next/image";
import { socials } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";

export default function AboutClient() {
  const { t } = useI18n();
  return (
    <main className="min-h-screen bg-white pb-20 pt-24 dark:bg-black">
      <Section
        kicker={t("about.kicker")}
        title={t("about.title")}
        subtitle={t("about.subtitle")}
      >
        <div className="grid items-start gap-10 md:grid-cols-3">
          <div className="md:col-span-2 max-w-3xl space-y-4 text-zinc-700 dark:text-zinc-300">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
            <div className="mt-6 flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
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
          <div className="space-y-4">
            <div className="relative mx-auto aspect-square w-72 overflow-hidden rounded-2xl border border-zinc-200/70 bg-linear-to-br from-indigo-500/15 via-transparent to-pink-500/15 p-1.5 shadow-[0_12px_50px_rgba(0,0,0,.08)] dark:border-white/10">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white/70 backdrop-blur dark:bg-zinc-900/50">
                <Image
                  src="/avatar.svg"
                  alt="Avatar"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
