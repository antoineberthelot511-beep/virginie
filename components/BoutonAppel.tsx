import { Phone } from "lucide-react";
import { lienTel, siteConfig } from "@/config/site.config";

export default function BoutonAppel({ clair = false, className = "" }: { clair?: boolean; className?: string }) {
  return (
    <a
      href={lienTel}
      className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 font-semibold transition-colors ${
        clair ? "bg-papier text-nuit hover:bg-white" : "bg-sauge text-papier hover:bg-nuit"
      } ${className}`}
    >
      <Phone aria-hidden className="size-5" />
      <span className="whitespace-nowrap">Appeler le {siteConfig.telephone.affiche}</span>
    </a>
  );
}
