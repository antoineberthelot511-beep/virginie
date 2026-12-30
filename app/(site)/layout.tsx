import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BarreAppel from "@/components/BarreAppel";
import StructuredData from "@/components/StructuredData";
import { getCabinet } from "@/lib/contenu";

export const revalidate = 3600;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const cabinet = await getCabinet();
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <StructuredData honoraires={cabinet.honoraires} />
      {cabinet.annonce && <p className="bg-nuit px-6 py-2.5 text-center text-sm text-papier">{cabinet.annonce}</p>}
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
      <BarreAppel />
    </>
  );
}
