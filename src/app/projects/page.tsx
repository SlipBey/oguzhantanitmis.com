import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { tServer } from "@/lib/i18nServer";
import ProjectsClient from "./ProjectsClient";

export async function generateMetadata(): Promise<Metadata> {
  const title = await tServer("projects.kicker");
  const description = await tServer("projects.title");
  return buildMetadata({
    title,
    description,
    alternates: { canonical: "/projects" },
  });
}

export default function ProjectsPage() {
  return <ProjectsClient />;
}
