"use client";

import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ProjectCard, ProjectCardInner } from "@/components/ProjectCard";
import { email, projects, socials } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";

export default function HomeClient() {
  const { t } = useI18n();
  return (
    <div className="relative min-h-screen bg-white font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <AnimatedBackground />
      <main>
        <Hero />

        <Section
          id="one-cikanlar"
          kicker={t("home.kicker.featured")}
          title={t("home.title.featured")}
          subtitle={t("home.subtitle.featured")}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => {
              const pLoc = {
                ...p,
                title: t(`projects.${p.id}.title`),
                description: t(`projects.${p.id}.desc`),
              };
              return (
                <ProjectCard key={p.id} p={pLoc}>
                  <ProjectCardInner p={pLoc} />
                </ProjectCard>
              );
            })}
          </div>
        </Section>

        <Section
          id="hakkimda"
          kicker={t("home.kicker.about")}
          title={t("home.title.about")}
          subtitle={t("home.subtitle.about")}
        >
          <div className="grid items-start gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <ul className="space-y-3 text-zinc-700 dark:text-zinc-300">
                <li>• {t("home.about.b1")}</li>
                <li>• {t("home.about.b2")}</li>
                <li>• {t("home.about.b3")}</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-zinc-200/60 bg-white/70 p-5 text-sm backdrop-blur dark:border-white/10 dark:bg-zinc-900/40">
              <p className="font-medium">{t("home.about.focus")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Mikro SaaS",
                  "Büyüme",
                  "No-code/Low-code",
                  "Yapay Zekâ",
                  "İçerik",
                ].map((tkn) => (
                  <span
                    key={tkn}
                    className="rounded-full border border-zinc-200/70 bg-white/60 px-3 py-1 text-xs text-zinc-600 backdrop-blur dark:border-white/10 dark:bg-zinc-800/60 dark:text-zinc-300"
                  >
                    {tkn}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="iletisim"
          kicker={t("home.kicker.contact")}
          title={t("home.title.contact")}
          subtitle={t("home.subtitle.contact")}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`mailto:${email}`}
              className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white shadow transition hover:-translate-y-px hover:shadow-lg dark:bg-zinc-100 dark:text-black"
            >
              {t("home.contact.emailCta")}
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-zinc-200/70 bg-white/70 px-5 py-3 text-sm font-medium text-zinc-700 backdrop-blur transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-200"
            >
              {t("home.contact.pageCta")}
            </Link>
          </div>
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
        </Section>
      </main>
    </div>
  );
}
