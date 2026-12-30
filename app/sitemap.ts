import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/psychotraumatisme", "/perinatalite", "/sexologie", "/mentions-legales", "/politique-confidentialite"].map((p) => ({ url: `${siteConfig.url}${p}` }));
}
