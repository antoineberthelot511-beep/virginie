import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";

export function buildMetadata(page: { title?: string; description?: string; path?: string } = {}): Metadata {
  const title = page.title
    ? `${page.title} | ${siteConfig.name}`
    : `${siteConfig.name}, psychologue et sexologue à ${siteConfig.ville}`;
  const description = page.description ?? siteConfig.description;
  const path = page.path ?? "/";
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: { canonical: path },
    robots: siteConfig.enLigne ? undefined : { index: false, follow: false },
    openGraph: { title, description, url: path, siteName: siteConfig.name, locale: "fr_FR", type: "website" },
  };
}
