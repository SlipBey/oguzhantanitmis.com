import type { Metadata } from "next";

export const siteConfig = {
  name: "Oğuzhan Tanıtmış",
  titleTemplate: "%s ・ Oğuzhan Tanıtmış",
  description:
    "Girişimci, ürün geliştirici ve teknoloji meraklısı. Projelerim, yazılarım ve benimle iletişim için kişisel sayfam.",
  url: "https://oguzhantanitmis.com",
  locale: "tr_TR",
  twitter: "oguzhantanitmis",
  image: "/og-image.svg",
};

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  generator: "Next.js",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Oğuzhan Tanıtmış",
    "girişimci",
    "yazılım",
    "ürün geliştirme",
    "portfolyo",
    "slipyme",
    "ender",
    "enderbot",
    "enderrise",
    "discord",
    "bot",
    "discord-bot",
    "blog",
    "react",
    "next",
    "reactjs",
    "nextjs",
    "slipbey",
    "slipy",
    "personalpage",
    "personal",
    "webpage",
    "websource",
    "tailwindcss",
    "sass",
    "scss",
    "portfolyo",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.image,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: `@${siteConfig.twitter}`,
    creator: `@${siteConfig.twitter}`,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.image],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function buildMetadata(meta?: Partial<Metadata>): Metadata {
  return {
    ...baseMetadata,
    ...meta,
    title: meta?.title || baseMetadata.title,
    description: meta?.description || baseMetadata.description,
  } as Metadata;
}
