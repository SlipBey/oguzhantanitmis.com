import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { tServer } from "@/lib/i18nServer";
import ContactClient from "./ContactClient";

export async function generateMetadata(): Promise<Metadata> {
  const title = await tServer("contact.kicker");
  const description = await tServer("contact.subtitle");
  return buildMetadata({
    title,
    description,
    alternates: { canonical: "/contact" },
  });
}

export default function ContactPage() {
  return <ContactClient />;
}
