import type { Metadata, Viewport } from "next";
import "./globals.css";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata();
export const viewport: Viewport = { themeColor: "#f7f4ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
