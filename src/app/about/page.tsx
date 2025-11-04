import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { tServer } from "@/lib/i18nServer";
import AboutClient from "./AboutClient";

export async function generateMetadata(): Promise<Metadata> {
  const title = await tServer("about.kicker");
  const description = await tServer("about.subtitle");
  return buildMetadata({
    title,
    description,
    alternates: { canonical: "/about" },
  });
}

export default function AboutPage() {
  return <AboutClient />;
}
