"use client";
import { Section } from "@/components/Section";
import { ProjectCard, ProjectCardInner } from "@/components/ProjectCard";
import { projects } from "@/lib/content";
import { useI18n } from "@/lib/i18n";

export default function ProjectsClient() {
  const { t } = useI18n();
  const localized = projects.map((p) => ({
    ...p,
    title: t(`projects.${p.id}.title`),
    description: t(`projects.${p.id}.desc`),
  }));

  return (
    <main className="min-h-screen bg-white pb-20 pt-24 dark:bg-black">
      <Section kicker={t("projects.kicker")} title={t("projects.title")}>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localized.map((p) => (
            <ProjectCard key={p.title} p={p}>
              <ProjectCardInner p={p} />
            </ProjectCard>
          ))}
        </div>
      </Section>
    </main>
  );
}
