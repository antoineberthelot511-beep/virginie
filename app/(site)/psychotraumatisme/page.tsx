import type { Metadata } from "next";
import PageSpecialite from "@/components/PageSpecialite";
import QuitterSite from "@/components/QuitterSite";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Psychotraumatisme à Dormans",
  description: "Consultations pour un traumatisme récent ou ancien, avec une psychologue formée en psychotraumatologie, à Dormans ou en visio.",
  path: "/psychotraumatisme",
});

export default function Page() {
  return (
    <PageSpecialite
      avant={<QuitterSite />}
      titre="Quand un événement continue de vous hanter"
      intro="Je suis psychologue clinicienne, diplômée en psychotraumatologie. Je vous reçois que les faits soient récents ou très anciens."
      blocs={[
        { titre: "Pour quelles situations", liste: ["Un état de stress post-traumatique récent", "Un traumatisme ancien", "Des violences subies dans la famille", "Des violences sexuelles"] },
        { titre: "En consultation", texte: "Vous disposez d'un espace de parole neutre et bienveillant, centré sur vous. Nous partons de ce que vous vivez aujourd'hui." },
        { titre: "Si vous êtes en danger", texte: "Appelez le 17, ou envoyez un SMS au 114 si vous ne pouvez pas parler. Le 3919 écoute et oriente les femmes victimes de violences, 24h/24." },
      ]}
    />
  );
}
